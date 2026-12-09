// Lớp gọi AI: Google Gemini (có gói miễn phí) hoặc Anthropic Claude.
// Khóa API chỉ lưu trong trình duyệt và được gửi thẳng tới nhà cung cấp.
import { store } from './store.js';

export const PROVIDERS = {
  gemini: { name: 'Google Gemini', defaultModel: 'gemini-2.5-flash', free: true },
  claude: { name: 'Anthropic Claude', defaultModel: 'claude-opus-5-5', free: false },
};
export const CLAUDE_MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 (chất lượng cao nhất / best quality)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 (nhanh, rẻ hơn / faster, cheaper)' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (rẻ nhất / cheapest)' },
];

export function getSettings() {
  const s = store.get('ai', {});
  const provider = s.provider === 'claude' ? 'claude' : 'gemini';
  return {
    provider,
    keys: s.keys || {},
    model: (s.models || {})[provider] || PROVIDERS[provider].defaultModel,
    models: s.models || {},
    effort: s.effort || 'medium',
  };
}
export function saveSettings(patch) {
  const cur = store.get('ai', {});
  store.set('ai', { ...cur, ...patch });
}
export function hasKey() {
  const s = getSettings();
  return !!(s.keys[s.provider] || '').trim();
}
export function aiLabel() {
  const s = getSettings();
  return `${PROVIDERS[s.provider].name} · ${s.model}`;
}

export class AIError extends Error {
  constructor(message, kind = 'other') { super(message); this.kind = kind; }
}

/**
 * Gọi AI có stream.
 * @param {object} o
 * @param {string} o.system  - chỉ dẫn hệ thống
 * @param {Array}  o.messages - [{role:'user'|'assistant', parts:[{type:'text',text}|{type:'pdf',data,name}]}]
 * @param {(delta:string, full:string)=>void} [o.onText]
 * @param {AbortSignal} [o.signal]
 * @returns {Promise<{text:string, truncated:boolean}>}
 */
export async function generate(o) {
  const s = getSettings();
  const key = (s.keys[s.provider] || '').trim();
  if (!key) throw new AIError('NO_KEY', 'nokey');
  return s.provider === 'claude' ? claudeGenerate(o, key, s) : geminiGenerate(o, key, s);
}

/* ---------------- Google Gemini (REST, SSE) ---------------- */
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';

function geminiContents(messages) {
  return messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: m.parts.map((p) =>
      p.type === 'pdf'
        ? { inline_data: { mime_type: 'application/pdf', data: p.data } }
        : { text: p.text }
    ),
  }));
}

async function geminiGenerate({ system, messages, onText, signal, maxTokens = 32768 }, key, s) {
  const url = `${GEMINI_BASE}/models/${encodeURIComponent(s.model)}:streamGenerateContent?alt=sse`;
  const body = {
    contents: geminiContents(messages),
    generationConfig: { temperature: 0.4, maxOutputTokens: maxTokens },
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal,
    });
  } catch (e) {
    if (e.name === 'AbortError') throw new AIError('ABORTED', 'abort');
    throw new AIError('Không kết nối được tới Google Gemini / Network error: ' + e.message, 'network');
  }
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try { const j = await res.json(); msg = j.error?.message || msg; } catch { /* ignore */ }
    const kind = res.status === 400 && /API key/i.test(msg) ? 'auth'
      : res.status === 401 || res.status === 403 ? 'auth'
      : res.status === 429 ? 'rate' : 'other';
    throw new AIError(msg, kind);
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = '', full = '', finish = '', blocked = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, idx).trim();
        buf = buf.slice(idx + 1);
        if (!line.startsWith('data:')) continue;
        const json = line.slice(5).trim();
        if (!json) continue;
        let chunk;
        try { chunk = JSON.parse(json); } catch { continue; }
        if (chunk.promptFeedback?.blockReason) blocked = chunk.promptFeedback.blockReason;
        const cand = chunk.candidates?.[0];
        if (cand?.finishReason) finish = cand.finishReason;
        const parts = cand?.content?.parts || [];
        for (const p of parts) {
          if (p.text && !p.thought) { full += p.text; onText?.(p.text, full); }
        }
      }
    }
  } catch (e) {
    if (e.name === 'AbortError') throw new AIError('ABORTED', 'abort');
    throw e;
  }
  if (blocked) throw new AIError('Gemini đã chặn yêu cầu / request blocked: ' + blocked, 'refusal');
  if (!full && finish && finish !== 'STOP') throw new AIError('Gemini dừng / stopped: ' + finish, 'refusal');
  return { text: full, truncated: finish === 'MAX_TOKENS' };
}

export async function listGeminiModels(key) {
  const res = await fetch(`${GEMINI_BASE}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try { const j = await res.json(); msg = j.error?.message || msg; } catch { /* ignore */ }
    throw new AIError(msg, 'auth');
  }
  const j = await res.json();
  return (j.models || [])
    .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map((m) => m.name.replace(/^models\//, ''))
    .filter((n) => /^gemini/.test(n) && !/(embedding|image|tts|audio|live|vision)/.test(n));
}

/* ---------------- Anthropic Claude (official SDK) ---------------- */
let anthropicModule = null;
async function loadAnthropic() {
  if (!anthropicModule) anthropicModule = await import('../vendor/anthropic-sdk.mjs');
  return anthropicModule.default;
}

function claudeMessages(messages) {
  return messages.map((m) => ({
    role: m.role,
    content: m.parts.map((p) =>
      p.type === 'pdf'
        ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: p.data }, title: p.name }
        : { type: 'text', text: p.text }
    ),
  }));
}

async function claudeGenerate({ system, messages, onText, signal, maxTokens = 32000 }, key, s) {
  const Anthropic = await loadAnthropic();
  const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
  const params = {
    model: s.model,
    max_tokens: maxTokens,
    system,
    messages: claudeMessages(messages),
    output_config: { effort: s.effort || 'medium' },
  };
  // Opus 5.5 / Sonnet 5.5: nếu bộ lọc an toàn từ chối nhầm, máy chủ tự chạy lại bằng mô hình dự phòng.
  const supportsFallback = /^claude-(opus-5-5|sonnet-5-5|opus-5|fable)/.test(s.model);
  if (supportsFallback) {
    params.betas = ['server-side-fallback-2026-07-01'];
    params.fallbacks = 'default';
  }
  let full = '';
  try {
    const stream = supportsFallback
      ? client.beta.messages.stream(params, { signal })
      : client.messages.stream(params, { signal });
    stream.on('text', (d) => { full += d; onText?.(d, full); });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') {
      throw new AIError('Claude từ chối yêu cầu / request declined' +
        (msg.stop_details?.explanation ? ': ' + msg.stop_details.explanation : ''), 'refusal');
    }
    return { text: full, truncated: msg.stop_reason === 'max_tokens' };
  } catch (e) {
    if (e instanceof AIError) throw e;
    if (signal?.aborted || e.name === 'AbortError' || e instanceof Anthropic.APIUserAbortError) {
      throw new AIError('ABORTED', 'abort');
    }
    if (e instanceof Anthropic.AuthenticationError) throw new AIError('Khóa API Claude không hợp lệ / invalid API key', 'auth');
    if (e instanceof Anthropic.PermissionDeniedError) throw new AIError('Không có quyền dùng mô hình này / permission denied: ' + e.message, 'auth');
    if (e instanceof Anthropic.RateLimitError) throw new AIError('Vượt giới hạn tốc độ – thử lại sau / rate limited', 'rate');
    if (e instanceof Anthropic.BadRequestError) throw new AIError('Yêu cầu không hợp lệ / bad request: ' + e.message, 'other');
    if (e instanceof Anthropic.APIError) throw new AIError(`Claude API ${e.status ?? ''}: ${e.message}`, 'other');
    throw new AIError('Lỗi kết nối / connection error: ' + e.message, 'network');
  }
}

/** Kiểm tra khóa nhanh. */
export async function testConnection() {
  const r = await generate({
    system: 'Reply with exactly: OK',
    messages: [{ role: 'user', parts: [{ type: 'text', text: 'Say OK' }] }],
    maxTokens: 4096,
  });
  return r.text.trim();
}
