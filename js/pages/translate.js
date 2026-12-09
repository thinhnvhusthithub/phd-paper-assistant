import { L } from '../i18n.js';
import { store } from '../store.js';
import { $, dropzone, runAI, toast } from '../ui.js';
import { translatePrompt } from '../prompts.js';
import { anyToText } from '../files.js';

const MAX = 60000;

export function render(root) {
  const last = store.get('translate', { dir: 'en2vi', mode: 'academic', gloss: true });
  root.innerHTML = `
  <h1>🌐 ${L('Dịch Anh ⇄ Việt chuyên ngành', 'Academic English ⇄ Vietnamese translation')}</h1>
  <p class="muted">${L('Dịch học thuật giữ nguyên số liệu, công thức, trích dẫn và định dạng; tùy chọn kèm bảng thuật ngữ. Dùng để hiểu bài báo, hoặc chuyển ý tưởng viết bằng tiếng Việt sang tiếng Anh học thuật.',
    'Academic translation preserving numbers, equations, citations and formatting, with an optional glossary.')}</p>
  <div class="card">
    <div class="row">
      <div><label for="dir">${L('Chiều dịch', 'Direction')}</label>
        <select id="dir"><option value="en2vi">English → Tiếng Việt</option><option value="vi2en">Tiếng Việt → English</option></select></div>
      <div><label for="mode">${L('Văn phong', 'Register')}</label>
        <select id="mode"><option value="academic">${L('Học thuật (bài báo, luận án)', 'Academic (papers, thesis)')}</option><option value="plain">${L('Dễ hiểu (giải thích cho người ngoài ngành)', 'Plain (for non-specialists)')}</option></select></div>
    </div>
    <label class="checkbox"><input type="checkbox" id="gloss"> ${L('Kèm bảng thuật ngữ Anh – Việt', 'Add an EN–VI glossary')}</label>
    <div id="tDz" style="margin-top:10px"></div>
    <label for="src">${L('Văn bản cần dịch', 'Text to translate')} <span class="hint" id="cnt"></span></label>
    <textarea id="src" class="tall" placeholder="${L('Dán văn bản hoặc tải tệp PDF/DOCX/TXT ở trên…', 'Paste text or upload a PDF/DOCX/TXT above…')}"></textarea>
    <div class="btn-row"><button class="btn" id="go">🌐 ${L('Dịch', 'Translate')}</button>
      <button class="btn ghost" id="swap">⇄ ${L('Đổi chiều', 'Swap')}</button></div>
  </div>
  <div id="out"></div>`;
  $('#dir').value = last.dir; $('#mode').value = last.mode; $('#gloss').checked = last.gloss;
  const count = () => { $('#cnt').textContent = `(${$('#src').value.length.toLocaleString()} / ${MAX.toLocaleString()} ${L('ký tự', 'chars')})`; };
  $('#src').addEventListener('input', count); count();
  dropzone($('#tDz'), {
    accept: '.pdf,.docx,.txt,.md', label: L('Tải tệp để dịch (PDF/DOCX/TXT)', 'Upload a file to translate'),
    onFiles: async ([f]) => {
      try {
        const txt = await anyToText(f);
        $('#src').value = txt.slice(0, MAX);
        if (txt.length > MAX) toast(L(`Tệp dài – chỉ lấy ${MAX.toLocaleString()} ký tự đầu. Hãy dịch từng phần.`, `Long file – only the first ${MAX.toLocaleString()} chars. Translate in parts.`), true);
        count();
      } catch (e) { toast(e.message, true); }
    },
  });
  $('#swap').onclick = () => { $('#dir').value = $('#dir').value === 'en2vi' ? 'vi2en' : 'en2vi'; };
  $('#go').onclick = () => {
    const text = $('#src').value.trim();
    if (!text) return;
    const s = { dir: $('#dir').value, mode: $('#mode').value, gloss: $('#gloss').checked };
    store.set('translate', s);
    runAI($('#out'), {
      system: translatePrompt(s.dir, s.mode, s.gloss),
      messages: [{ role: 'user', parts: [{ type: 'text', text: text.slice(0, MAX) }] }],
      title: 'ban-dich', translatable: false,
    });
  };
}
