// Các thành phần giao diện dùng chung.
import { t, L, getLang } from './i18n.js';
import { generate, hasKey, AIError } from './ai.js';
import { translatePrompt } from './prompts.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Markdown ---------- */
let mdLib = null;
async function loadMd() {
  if (!mdLib) {
    const [{ marked }, purify] = await Promise.all([
      import('../vendor/marked.esm.js'),
      import('../vendor/purify.es.mjs'),
    ]);
    marked.setOptions({ gfm: true, breaks: false });
    mdLib = { marked, DOMPurify: purify.default };
  }
  return mdLib;
}
loadMd().catch(() => {});
export function mdToHtml(md) {
  if (!mdLib) return `<pre>${esc(md)}</pre>`;
  return mdLib.DOMPurify.sanitize(mdLib.marked.parse(md || ''));
}
export async function ensureMd() { try { await loadMd(); } catch { /* offline: plain text */ } }

/* ---------- Toast ---------- */
let toastTimer;
export function toast(msg, isError = false) {
  const el = $('#toast');
  el.textContent = msg;
  el.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = 'toast'; }, isError ? 6000 : 2500);
}

/* ---------- Download / copy ---------- */
export function download(name, content, mime = 'text/plain;charset=utf-8') {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
export function mdToWordHtml(md, title = 'Document') {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.5}h1{font-size:16pt}h2{font-size:14pt}h3{font-size:12pt}
table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 6px}blockquote{color:#333;border-left:3px solid #999;padding-left:8px}</style>
</head><body>${mdToHtml(md)}</body></html>`;
}
export function downloadDoc(name, md, title) {
  download(name, '﻿' + mdToWordHtml(md, title), 'application/msword');
}
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); toast(t('copied'));
  }
}
export const slug = (s) => (s || 'document').toString().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'document';

/* ---------- Dropzone ---------- */
export function dropzone(el, { accept = '', multiple = false, onFiles, label }) {
  el.classList.add('dropzone');
  el.innerHTML = `<div class="big">📄</div><div><b>${esc(label || t('drop_here'))}</b></div>
    <div class="small muted">${esc(accept.replaceAll(',', ', '))}</div>
    <input type="file" class="hidden" ${multiple ? 'multiple' : ''} accept="${esc(accept)}">`;
  const input = $('input', el);
  el.addEventListener('click', (e) => { if (e.target !== input) input.click(); });
  input.addEventListener('change', () => { if (input.files.length) onFiles([...input.files]); input.value = ''; });
  el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('drag'); });
  el.addEventListener('dragleave', () => el.classList.remove('drag'));
  el.addEventListener('drop', (e) => {
    e.preventDefault(); el.classList.remove('drag');
    const files = [...e.dataTransfer.files];
    if (files.length) onFiles(multiple ? files : [files[0]]);
  });
}

/* ---------- AI runner with streaming output panel ---------- */
export function requireKey() {
  if (hasKey()) return true;
  toast(t('need_key'), true);
  location.hash = '#/settings';
  return false;
}

export function errorText(e) {
  if (e instanceof AIError) {
    if (e.kind === 'nokey') return t('need_key');
    if (e.kind === 'abort') return L('Đã dừng.', 'Stopped.');
    if (e.kind === 'auth') return L('Khóa API không hợp lệ hoặc không có quyền: ', 'Invalid API key or no permission: ') + e.message;
    if (e.kind === 'rate') return L('Vượt hạn mức (gói miễn phí giới hạn số lượt/phút) – chờ 1 phút rồi thử lại. ', 'Rate/quota limit (free tier has per-minute limits) – wait a minute and retry. ') + e.message;
    return e.message;
  }
  return String(e?.message || e);
}

/**
 * Chạy AI và hiển thị kết quả dạng stream trong `container`.
 * opts: {system, messages, title, fileName, onDone(text), toolbar:true, translatable:true, maxTokens}
 */
export async function runAI(container, opts) {
  if (!requireKey()) return null;
  await ensureMd();
  container.innerHTML = `<div class="output">
      <div class="output-toolbar hidden"></div>
      <div class="status-line"><span class="spinner"></span><span>${t('running')}</span>
        <button class="btn ghost small stop-btn">⏹ ${t('stop')}</button></div>
      <div class="md body"></div>
      <div class="sub"></div>
    </div>`;
  const body = $('.body', container);
  const status = $('.status-line', container);
  const ctrl = new AbortController();
  $('.stop-btn', container).onclick = () => ctrl.abort();
  let raf = 0;
  const paint = (full) => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; body.innerHTML = mdToHtml(full); });
  };
  let result;
  try {
    result = await generate({ system: opts.system, messages: opts.messages, onText: (_d, full) => paint(full), signal: ctrl.signal, maxTokens: opts.maxTokens });
  } catch (e) {
    cancelAnimationFrame(raf);
    status.innerHTML = e instanceof AIError && e.kind === 'abort'
      ? `<span>⏹ ${esc(errorText(e))}</span>`
      : `<div class="callout danger" style="width:100%">❌ ${esc(errorText(e))}</div>`;
    return null;
  }
  cancelAnimationFrame(raf);
  const text = result.text;
  body.innerHTML = mdToHtml(text);
  status.innerHTML = result.truncated
    ? `<div class="callout warn" style="width:100%">⚠️ ${t('truncated')}</div>`
    : `<span>✅ ${t('done')}</span>`;
  if (opts.toolbar !== false) outputToolbar($('.output-toolbar', container), text, $('.sub', container), opts);
  opts.onDone?.(text, result);
  return text;
}

export function outputToolbar(bar, text, subEl, opts = {}) {
  bar.classList.remove('hidden');
  const name = opts.fileName || slug(opts.title || 'ket-qua');
  bar.innerHTML = `
    <button class="btn ghost small" data-a="copy">📋 ${t('copy')}</button>
    <button class="btn ghost small" data-a="md">⬇️ ${t('download_md')}</button>
    <button class="btn ghost small" data-a="doc">📝 ${t('download_doc')}</button>
    ${opts.translatable === false ? '' : `
    <button class="btn ghost small" data-a="vi">🇻🇳 ${t('to_vi')}</button>
    <button class="btn ghost small" data-a="en">🇬🇧 ${t('to_en')}</button>`}
    <button class="btn ghost small" data-a="print">🖨️ ${t('print')}</button>`;
  bar.onclick = async (e) => {
    const a = e.target.closest('button')?.dataset.a;
    if (!a) return;
    if (a === 'copy') copyText(text);
    if (a === 'md') download(name + '.md', text);
    if (a === 'doc') downloadDoc(name + '.doc', text, opts.title);
    if (a === 'print') printMd(text, opts.title);
    if (a === 'vi' || a === 'en') {
      subEl.innerHTML = `<h3>${a === 'vi' ? '🇻🇳 Bản dịch Tiếng Việt' : '🇬🇧 English version'}</h3><div></div>`;
      await runAI(subEl.lastElementChild, {
        system: translatePrompt(a === 'vi' ? 'en2vi' : 'vi2en', 'academic'),
        messages: [{ role: 'user', parts: [{ type: 'text', text }] }],
        title: (opts.title || 'ban-dich') + '-' + a,
      });
    }
  };
}

export function printMd(md, title = '') {
  const w = window.open('', '_blank');
  if (!w) return toast(L('Trình duyệt chặn cửa sổ bật lên.', 'Pop-up blocked.'), true);
  w.document.write(mdToWordHtml(md, title));
  w.document.close();
  setTimeout(() => w.print(), 400);
}

/* ---------- Tabs ---------- */
export function tabs(container, items, active, onChange) {
  container.className = 'tabs';
  container.innerHTML = items.map((it) => `<button class="tab ${it.id === active ? 'active' : ''}" data-id="${it.id}">${esc(it.label)}</button>`).join('');
  container.onclick = (e) => {
    const b = e.target.closest('.tab');
    if (!b) return;
    $$('.tab', container).forEach((x) => x.classList.toggle('active', x === b));
    onChange(b.dataset.id);
  };
}

export const outLangSelect = (id, def = 'vi') => `
  <label for="${id}">${t('out_lang')}</label>
  <select id="${id}">
    <option value="vi" ${def === 'vi' ? 'selected' : ''}>${t('lang_vi')}</option>
    <option value="en" ${def === 'en' ? 'selected' : ''}>${t('lang_en')}</option>
    <option value="bi" ${def === 'bi' ? 'selected' : ''}>${t('lang_bi')}</option>
  </select>`;

export const uiLang = () => getLang();
