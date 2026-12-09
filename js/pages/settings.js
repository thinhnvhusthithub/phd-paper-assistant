import { L, t } from '../i18n.js';
import { store } from '../store.js';
import { $, esc, toast, errorText, download } from '../ui.js';
import { getSettings, saveSettings, PROVIDERS, CLAUDE_MODELS, testConnection, listGeminiModels } from '../ai.js';

export function render(root) {
  const s = getSettings();
  root.innerHTML = `
  <h1>⚙️ ${L('Cài đặt AI', 'AI settings')}</h1>
  <p class="muted">${L('App không có máy chủ riêng: khóa API của bạn chỉ lưu trong trình duyệt này và được gửi thẳng tới Google hoặc Anthropic. Không ai khác (kể cả người lập app) nhìn thấy khóa hay tài liệu của bạn.',
    'There is no app server: your API key stays in this browser and is sent directly to Google or Anthropic. Nobody else sees your key or documents.')}</p>

  <div class="card">
    <h3>1️⃣ ${L('Chọn nhà cung cấp AI', 'Choose the AI provider')}</h3>
    <label class="checkbox"><input type="radio" name="prov" value="gemini" ${s.provider === 'gemini' ? 'checked' : ''}> <b>Google Gemini</b> – ${L('MIỄN PHÍ (giới hạn số lượt/phút và /ngày), đọc PDF tốt, khuyên dùng để bắt đầu', 'FREE tier (per-minute/day limits), reads PDFs well, recommended to start')}</label>
    <label class="checkbox"><input type="radio" name="prov" value="claude" ${s.provider === 'claude' ? 'checked' : ''}> <b>Anthropic Claude</b> – ${L('trả phí theo lượng dùng (cần nạp tiền tại console.anthropic.com), văn phong học thuật rất tốt, không dùng dữ liệu API để huấn luyện', 'pay-as-you-go (add credit at console.anthropic.com), excellent academic writing, API data not used for training')}</label>
  </div>

  <div class="card" id="geminiBox">
    <h3>2️⃣ ${L('Khóa Google Gemini (miễn phí)', 'Google Gemini key (free)')}</h3>
    <ol class="small">
      <li>${L('Mở', 'Open')} <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> ${L('và đăng nhập bằng tài khoản Google (Gmail).', 'and sign in with your Google account.')}</li>
      <li>${L('Bấm <b>"Create API key"</b> (Tạo khóa API) → chọn/tạo một dự án → sao chép khóa (bắt đầu bằng <code>AIza…</code>).', 'Click <b>"Create API key"</b> → pick/create a project → copy the key (starts with <code>AIza…</code>).')}</li>
      <li>${L('Dán vào ô dưới, bấm <b>Lưu</b> rồi <b>Kiểm tra kết nối</b>.', 'Paste below, click <b>Save</b> then <b>Test connection</b>.')}</li>
    </ol>
    <label for="kGemini">API key</label>
    <div class="row"><input type="password" id="kGemini" value="${esc(s.keys.gemini || '')}" placeholder="AIza..." autocomplete="off"></div>
    <label for="mGemini">${L('Mô hình', 'Model')} <span class="hint">${L('(bấm "Tải danh sách" để xem các mô hình khóa của bạn dùng được)', '(click "Load list" to see models available to your key)')}</span></label>
    <div class="row"><select id="mGemini"><option>${esc(s.models.gemini || PROVIDERS.gemini.defaultModel)}</option></select>
      <button class="btn ghost" id="loadModels" style="flex:0 0 auto">↻ ${L('Tải danh sách', 'Load list')}</button></div>
    <div class="callout warn small">⚠️ ${L('Gói miễn phí của Gemini: Google có thể dùng nội dung bạn gửi để cải thiện sản phẩm. Với dữ liệu chưa công bố/nhạy cảm, hãy bật thanh toán (gói trả phí) trong Google AI Studio hoặc dùng Claude.',
      'Gemini free tier: Google may use your inputs to improve its products. For unpublished/sensitive data enable billing (paid tier) or use Claude.')}</div>
  </div>

  <div class="card" id="claudeBox">
    <h3>2️⃣ ${L('Khóa Anthropic Claude', 'Anthropic Claude key')}</h3>
    <ol class="small">
      <li>${L('Mở', 'Open')} <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a>, ${L('đăng ký, nạp tiền (Billing, tối thiểu ~5 USD).', 'sign up and add credit (Billing, ~USD 5 minimum).')}</li>
      <li>${L('Vào <b>API Keys → Create Key</b>, sao chép khóa (bắt đầu bằng <code>sk-ant-</code>).', 'Go to <b>API Keys → Create Key</b>, copy it (starts with <code>sk-ant-</code>).')}</li>
      <li>${L('Nên đặt giới hạn chi tiêu (Spend limit) trong Console để kiểm soát chi phí.', 'Set a spend limit in the Console to control costs.')}</li>
    </ol>
    <label for="kClaude">API key</label>
    <input type="password" id="kClaude" value="${esc(s.keys.claude || '')}" placeholder="sk-ant-..." autocomplete="off">
    <div class="row">
      <div><label for="mClaude">${L('Mô hình', 'Model')}</label><select id="mClaude">${CLAUDE_MODELS.map((m) => `<option value="${m.id}" ${m.id === (s.models.claude || PROVIDERS.claude.defaultModel) ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select></div>
      <div><label for="effort">${L('Mức suy luận (effort)', 'Effort')}</label><select id="effort">
        ${[['low', L('Thấp – nhanh, rẻ', 'Low – fast, cheap')], ['medium', L('Trung bình (mặc định)', 'Medium (default)')], ['high', L('Cao – viết/phản biện kỹ hơn', 'High – more thorough')]].map(([v, l]) => `<option value="${v}" ${s.effort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    </div>
    <p class="small muted">${L('Ước tính: phân tích 1 bài báo 20 trang với Opus 5.5 khoảng 0,1–0,3 USD; Sonnet 5.5 rẻ hơn ~2 lần, Haiku 5.5 rẻ hơn nhiều.', 'Estimate: one 20-page paper with Opus 5.5 ≈ USD 0.1–0.3; Sonnet 5.5 about half; Haiku 5.5 much cheaper.')}</p>
  </div>

  <div class="btn-row">
    <button class="btn" id="save">💾 ${t('save')}</button>
    <button class="btn secondary" id="test">🔌 ${L('Kiểm tra kết nối', 'Test connection')}</button>
    <span id="testRes"></span>
  </div>

  <div class="card">
    <h3>🗂️ ${L('Dữ liệu của bạn', 'Your data')}</h3>
    <p class="small muted">${L('Dự án, các phần đã viết, lịch sử đọc, checklist được lưu trong trình duyệt (localStorage). Xóa dữ liệu trình duyệt sẽ mất – hãy sao lưu định kỳ.', 'Projects, sections, reading history and checklists live in browser storage. Back up regularly.')}</p>
    <div class="btn-row">
      <button class="btn ghost" id="backup">⬇️ ${L('Sao lưu toàn bộ (.json)', 'Back up everything (.json)')}</button>
      <label class="btn ghost" style="margin:0">⬆️ ${L('Khôi phục', 'Restore')}<input type="file" id="restore" accept=".json" class="hidden"></label>
      <button class="btn danger" id="wipe">🗑 ${L('Xóa toàn bộ dữ liệu', 'Delete all data')}</button>
    </div>
  </div>`;

  const sync = () => {
    const p = root.querySelector('input[name=prov]:checked').value;
    $('#geminiBox').classList.toggle('hidden', p !== 'gemini');
    $('#claudeBox').classList.toggle('hidden', p !== 'claude');
  };
  root.querySelectorAll('input[name=prov]').forEach((r) => r.addEventListener('change', sync));
  sync();

  const save = () => {
    const provider = root.querySelector('input[name=prov]:checked').value;
    saveSettings({
      provider,
      keys: { gemini: $('#kGemini').value.trim(), claude: $('#kClaude').value.trim() },
      models: { gemini: $('#mGemini').value, claude: $('#mClaude').value },
      effort: $('#effort').value,
    });
    window.dispatchEvent(new Event('ai-settings-changed'));
  };
  $('#save').onclick = () => { save(); toast(t('saved')); };
  $('#test').onclick = async () => {
    save();
    $('#testRes').innerHTML = '<span class="spinner"></span>';
    try {
      const r = await testConnection();
      $('#testRes').innerHTML = `<span class="badge ok">✅ ${L('Kết nối thành công', 'Connected')} (${esc(r.slice(0, 20))})</span>`;
    } catch (e) {
      $('#testRes').innerHTML = `<div class="callout danger">❌ ${esc(errorText(e))}</div>`;
    }
  };
  $('#loadModels').onclick = async () => {
    const key = $('#kGemini').value.trim();
    if (!key) return toast(L('Dán khóa trước.', 'Paste the key first.'), true);
    try {
      const list = await listGeminiModels(key);
      if (!list.length) throw new Error('No models');
      const cur = $('#mGemini').value;
      const sorted = list.sort((a, b) => (/flash/.test(b) - /flash/.test(a)) || b.localeCompare(a));
      $('#mGemini').innerHTML = sorted.map((m) => `<option ${m === cur ? 'selected' : ''}>${esc(m)}</option>`).join('');
      toast(L(`Có ${list.length} mô hình. Khuyên dùng loại "flash" (miễn phí, nhanh) hoặc "pro" (tốt hơn, hạn mức thấp hơn).`, `${list.length} models. "flash" = free & fast; "pro" = better, lower quota.`));
    } catch (e) { toast(errorText(e), true); }
  };

  $('#backup').onclick = () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith('phdpa:') && k !== 'phdpa:ai') data[k] = localStorage.getItem(k);
    }
    download('phd-paper-assistant-backup.json', JSON.stringify(data, null, 1), 'application/json');
  };
  $('#restore').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      Object.entries(d).forEach(([k, v]) => { if (k.startsWith('phdpa:') && k !== 'phdpa:ai') localStorage.setItem(k, v); });
      toast(L('Đã khôi phục.', 'Restored.'));
    } catch (err) { toast(err.message, true); }
  };
  $('#wipe').onclick = () => {
    if (!confirm(L('Xóa TOÀN BỘ dữ liệu của app trên trình duyệt này (kể cả khóa API)?', 'Delete ALL app data in this browser (including API keys)?'))) return;
    Object.keys(localStorage).filter((k) => k.startsWith('phdpa:')).forEach((k) => localStorage.removeItem(k));
    store.set('lang', 'vi');
    location.reload();
  };
}
