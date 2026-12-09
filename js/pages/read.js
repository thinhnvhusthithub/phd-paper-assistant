import { L, t, tr } from '../i18n.js';
import { store } from '../store.js';
import { $, esc, dropzone, runAI, tabs, outLangSelect, requireKey, mdToHtml, ensureMd, outputToolbar, toast } from '../ui.js';
import { readPrompt, readChatPrompt, multiPaperPrompt, READ_MODES } from '../prompts.js';
import { fileToBase64, fileKind, anyToText, pdfToText, MB } from '../files.js';

const INLINE_PDF_LIMIT = 15 * MB; // trên mức này chuyển sang trích văn bản
const PER_PAPER_CHARS = 45000;
const TOTAL_CHARS = 600000;

let state = { tab: 'single', file: null, part: null, history: [], analysis: '' };

export function render(root) {
  root.innerHTML = `
    <h1>📖 ${L('Đọc báo quốc tế', 'Read international papers')}</h1>
    <p class="muted">${L('Tải bài báo (PDF/Word) lên – AI phân tích bằng tiếng Việt theo phương pháp đọc 3 lượt của S. Keshav. Sau đó bạn có thể hỏi đáp trực tiếp về bài báo.',
      'Upload a paper (PDF/Word) – the AI analyzes it using S. Keshav\'s three-pass method. Then chat with the paper.')}</p>
    <div id="readTabs"></div>
    <div id="readBody"></div>`;
  tabs($('#readTabs'), [
    { id: 'single', label: L('📄 Phân tích 1 bài báo', '📄 Analyze one paper') },
    { id: 'multi', label: L('📚 So sánh nhiều bài (tổng quan)', '📚 Compare papers (review)') },
    { id: 'history', label: L('🕘 Đã phân tích', '🕘 History') },
    { id: 'guide', label: L('🧭 Hướng dẫn đọc 3 lượt', '🧭 Three-pass guide') },
  ], state.tab, (id) => { state.tab = id; show(); });
  show();
}

function show() {
  const body = $('#readBody');
  ({ single, multi, history, guide })[state.tab](body);
}

/* ---------------- Một bài ---------------- */
function single(body) {
  const topic = store.get('myTopic', '');
  body.innerHTML = `
    <div class="card">
      <div id="dz"></div>
      <ul class="file-list" id="fileInfo"></ul>
      <div class="row">
        <div><label for="mode">${L('Mức độ đọc', 'Reading depth')}</label>
          <select id="mode">${Object.entries(READ_MODES).map(([k, v]) => `<option value="${k}" ${k === 'standard' ? 'selected' : ''}>${esc(tr(v))}</option>`).join('')}</select></div>
        <div>${outLangSelect('outLang', 'vi')}</div>
        <div><label for="style">${L('Kiểu trích dẫn', 'Citation style')}</label>
          <select id="style">${['APA 7', 'IEEE', 'Vancouver', 'Harvard', 'Chicago (author-date)', 'MLA'].map((s) => `<option>${s}</option>`).join('')}</select></div>
      </div>
      <label for="topic">${L('Đề tài nghiên cứu của bạn', 'Your research topic')} <span class="hint">${L('(tuỳ chọn – AI sẽ chỉ ra bài này dùng được gì cho đề tài của bạn)', '(optional – the AI explains how this paper helps your topic)')}</span></label>
      <input type="text" id="topic" value="${esc(topic)}" placeholder="${L('VD: Ứng dụng học sâu dự báo phụ tải điện ngắn hạn tại Việt Nam', 'e.g. Deep learning for short-term load forecasting in Vietnam')}">
      <div class="btn-row"><button class="btn" id="go">🔍 ${L('Phân tích bài báo', 'Analyze paper')}</button></div>
    </div>
    <div id="out"></div>
    <div id="chat" class="card hidden">
      <h3>💬 ${L('Hỏi đáp về bài báo này', 'Ask about this paper')}</h3>
      <p class="small muted">${L('Ví dụ: "Giải thích công thức (3) đơn giản hơn", "Mô hình này khác LSTM thế nào?", "Tóm tắt Bảng 2", "Tôi có thể áp dụng phương pháp này cho dữ liệu Việt Nam không?"',
        'E.g. "Explain equation (3) simply", "How does this differ from LSTM?", "Summarize Table 2".')}</p>
      <div id="chatLog"></div>
      <div class="row"><textarea id="q" style="min-height:60px" placeholder="${L('Nhập câu hỏi…', 'Type your question…')}"></textarea></div>
      <div class="btn-row"><button class="btn" id="askBtn">➤ ${t('ask')}</button></div>
    </div>`;

  const setFile = async (f) => {
    const k = fileKind(f);
    if (k === 'other') return toast(L('Chỉ hỗ trợ PDF, DOCX, TXT', 'Only PDF, DOCX, TXT are supported'), true);
    state.file = f; state.part = null; state.history = []; state.analysis = '';
    $('#fileInfo').innerHTML = `<li>📄 ${esc(f.name)} <span class="muted">${(f.size / MB).toFixed(2)} MB</span></li>`;
    $('#chat').classList.add('hidden');
  };
  dropzone($('#dz'), { accept: '.pdf,.docx,.txt,.md', onFiles: (fs) => setFile(fs[0]), label: L('Kéo thả bài báo (PDF/DOCX) vào đây hoặc bấm để chọn', 'Drop the paper (PDF/DOCX) here or click to choose') });
  if (state.file) setFile(state.file);

  $('#go').onclick = async () => {
    if (!requireKey()) return;
    if (!state.file) return toast(L('Hãy chọn tệp bài báo trước.', 'Choose a paper file first.'), true);
    const topicV = $('#topic').value.trim();
    store.set('myTopic', topicV);
    const out = $('#out');
    out.innerHTML = `<div class="status-line"><span class="spinner"></span>${L('Đang đọc tệp…', 'Reading file…')}</div>`;
    try {
      state.part = await paperPart(state.file);
    } catch (e) {
      out.innerHTML = `<div class="callout danger">❌ ${esc(e.message)}</div>`; return;
    }
    const outLang = $('#outLang').value;
    const system = readPrompt({ mode: $('#mode').value, out: outLang, topic: topicV, style: $('#style').value });
    const ask = { type: 'text', text: L('Hãy phân tích bài báo đính kèm theo đúng cấu trúc yêu cầu.', 'Analyze the attached paper following the required structure.') };
    const text = await runAI(out, {
      system, messages: [{ role: 'user', parts: [state.part, ask] }],
      title: 'phan-tich-' + state.file.name.replace(/\.[^.]+$/, ''),
    });
    if (text) {
      state.analysis = text;
      state.history = [{ role: 'user', parts: [state.part, ask] }, { role: 'assistant', parts: [{ type: 'text', text }] }];
      state.outLang = outLang;
      saveHistory(state.file.name, text);
      $('#chat').classList.remove('hidden');
      $('#chatLog').innerHTML = '';
    }
  };

  $('#askBtn').onclick = async () => {
    const q = $('#q').value.trim();
    if (!q || !state.history.length) return;
    const log = $('#chatLog');
    log.insertAdjacentHTML('beforeend', `<div class="chat-msg user">${esc(q)}</div><div class="chat-msg ai"></div>`);
    const slot = log.lastElementChild;
    $('#q').value = '';
    const msgs = [...state.history, { role: 'user', parts: [{ type: 'text', text: q }] }];
    const ans = await runAI(slot, { system: readChatPrompt(state.outLang || 'vi'), messages: msgs, title: 'hoi-dap' });
    if (ans) state.history = [...msgs, { role: 'assistant', parts: [{ type: 'text', text: ans }] }];
  };
  $('#q')?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('#askBtn').click(); });
}

async function paperPart(file) {
  const k = fileKind(file);
  if (k === 'pdf' && file.size <= INLINE_PDF_LIMIT) {
    return { type: 'pdf', data: await fileToBase64(file), name: file.name };
  }
  let text;
  if (k === 'pdf') {
    toast(L('Tệp lớn hơn 15 MB – chuyển sang đọc phần chữ (không gồm hình ảnh).', 'File over 15 MB – using extracted text only (no images).'));
    text = (await pdfToText(file)).text;
  } else {
    text = await anyToText(file);
  }
  if (!text.trim()) throw new Error(L('Không trích được chữ từ tệp (có thể là bản scan ảnh). Hãy dùng bản PDF gốc của nhà xuất bản.', 'No text could be extracted (scanned image?). Use the publisher PDF.'));
  return { type: 'text', text: `=== PAPER: ${file.name} ===\n${text}` };
}

function saveHistory(name, text) {
  const h = store.get('readHistory', []);
  h.unshift({ name, text, date: new Date().toISOString() });
  while (h.length > 30) h.pop();
  if (!store.set('readHistory', h)) { h.length = Math.max(1, h.length - 10); store.set('readHistory', h); }
}

/* ---------------- Nhiều bài ---------------- */
let multiFiles = [];
function multi(body) {
  body.innerHTML = `
    <div class="card">
      <p>${L('Tải lên 2–30 bài báo về cùng chủ đề. AI lập <b>ma trận tổng quan</b>, nhóm chủ đề, điểm đồng thuận/mâu thuẫn, <b>khoảng trống nghiên cứu</b>, gợi ý câu hỏi nghiên cứu và đoạn tổng quan mẫu.',
        'Upload 2–30 papers on the same topic. The AI builds a <b>literature matrix</b>, themes, agreements/conflicts, <b>research gaps</b>, research questions and a sample review paragraph.')}</p>
      <div id="dzm"></div>
      <ul class="file-list" id="mlist"></ul>
      <div class="row"><div>${outLangSelect('mOut', 'vi')}</div>
        <div><label for="mTopic">${L('Đề tài của bạn (tuỳ chọn)', 'Your topic (optional)')}</label><input id="mTopic" type="text" value="${esc(store.get('myTopic', ''))}"></div></div>
      <div class="btn-row"><button class="btn" id="mgo">🧩 ${L('Tổng hợp & tìm khoảng trống', 'Synthesize & find gaps')}</button></div>
      <p class="small muted">${L(`Để vừa giới hạn của AI, mỗi bài dùng tối đa ~${PER_PAPER_CHARS.toLocaleString()} ký tự đầu (thường gồm abstract → kết luận); app sẽ báo nếu bài nào bị cắt.`, `To fit AI limits, each paper uses at most ~${PER_PAPER_CHARS.toLocaleString()} characters; the app tells you which were truncated.`)}</p>
    </div>
    <div id="mnote"></div>
    <div id="mout"></div>`;
  const draw = () => {
    $('#mlist').innerHTML = multiFiles.map((f, i) => `<li>📄 ${esc(f.name)} <button data-i="${i}" title="remove">✕</button></li>`).join('');
  };
  $('#mlist').onclick = (e) => { const i = e.target.dataset.i; if (i != null) { multiFiles.splice(+i, 1); draw(); } };
  dropzone($('#dzm'), { accept: '.pdf,.docx,.txt', multiple: true, onFiles: (fs) => { multiFiles.push(...fs.filter((f) => fileKind(f) !== 'other')); draw(); } });
  draw();
  $('#mgo').onclick = async () => {
    if (!requireKey()) return;
    if (multiFiles.length < 2) return toast(L('Cần ít nhất 2 bài.', 'Need at least 2 papers.'), true);
    const note = $('#mnote');
    note.innerHTML = `<div class="status-line"><span class="spinner"></span>${L('Đang trích văn bản…', 'Extracting text…')}</div>`;
    const parts = []; const cut = []; let total = 0;
    for (const [i, f] of multiFiles.entries()) {
      try {
        let txt = await anyToText(f);
        if (txt.length > PER_PAPER_CHARS) { txt = txt.slice(0, PER_PAPER_CHARS); cut.push(f.name); }
        if (total + txt.length > TOTAL_CHARS) { cut.push(f.name + L(' (bỏ qua – vượt tổng giới hạn)', ' (skipped – total limit)')); continue; }
        total += txt.length;
        parts.push(`=== PAPER ${i + 1}: ${f.name} ===\n${txt}`);
      } catch (e) { cut.push(f.name + ': ' + e.message); }
    }
    note.innerHTML = cut.length ? `<div class="callout warn">⚠️ ${L('Lưu ý – các bài bị cắt bớt hoặc bỏ qua:', 'Note – truncated or skipped:')}<br>${cut.map(esc).join('<br>')}</div>` : '';
    const tp = $('#mTopic').value.trim();
    if (tp) store.set('myTopic', tp);
    const text = await runAI($('#mout'), {
      system: multiPaperPrompt({ out: $('#mOut').value, topic: tp }),
      messages: [{ role: 'user', parts: [{ type: 'text', text: parts.join('\n\n') }] }],
      title: 'ma-tran-tong-quan',
    });
    if (text) saveHistory(L('Tổng quan ', 'Review of ') + multiFiles.length + L(' bài', ' papers'), text);
  };
}

/* ---------------- Lịch sử ---------------- */
async function history(body) {
  await ensureMd();
  const h = store.get('readHistory', []);
  if (!h.length) { body.innerHTML = `<p class="muted">${L('Chưa có bài nào được phân tích.', 'Nothing analyzed yet.')}</p>`; return; }
  body.innerHTML = h.map((x, i) => `
    <details class="step"><summary>📄 ${esc(x.name)} <span class="step-progress">${new Date(x.date).toLocaleString()}</span></summary>
      <div class="step-body"><div class="output"><div class="output-toolbar" id="hb${i}"></div><div class="md">${mdToHtml(x.text)}</div><div id="hs${i}"></div></div>
      <button class="btn danger small" data-del="${i}">🗑 ${t('clear')}</button></div></details>`).join('');
  h.forEach((x, i) => outputToolbar($('#hb' + i), x.text, $('#hs' + i), { title: x.name }));
  body.onclick = (e) => {
    const d = e.target.dataset.del;
    if (d != null) { h.splice(+d, 1); store.set('readHistory', h); history(body); }
  };
}

/* ---------------- Hướng dẫn ---------------- */
function guide(body) {
  body.innerHTML = `
  <div class="card">
    <h2>${L('Phương pháp đọc 3 lượt (S. Keshav, "How to Read a Paper")', 'The three-pass method (S. Keshav)')}</h2>
    <p>${L('Đừng đọc bài báo từ đầu đến cuối một lần. Hãy đọc tối đa 3 lượt, mỗi lượt có mục tiêu riêng:', 'Do not read a paper start-to-end once. Read in up to three passes, each with its own goal:')}</p>
    <table class="simple">
      <tr><th>${L('Lượt', 'Pass')}</th><th>${L('Thời gian', 'Time')}</th><th>${L('Làm gì', 'What to do')}</th><th>${L('Kết quả', 'Outcome')}</th></tr>
      <tr><td><b>1</b></td><td>5–10 ${L('phút', 'min')}</td><td>${L('Đọc kỹ tiêu đề, abstract, introduction; đọc các tiêu đề mục; đọc kết luận; lướt danh mục tài liệu tham khảo.', 'Read title, abstract, introduction; section headings; conclusions; glance at references.')}</td><td>${L('Trả lời được 5C; quyết định có đọc tiếp không.', 'Answer the 5 Cs; decide whether to continue.')}</td></tr>
      <tr><td><b>2</b></td><td>≤ 1 ${L('giờ', 'hour')}</td><td>${L('Đọc kỹ nhưng bỏ qua chứng minh/chi tiết; xem kỹ hình, bảng, trục, thanh sai số; ghi chú lề; đánh dấu tài liệu tham khảo cần đọc.', 'Read carefully, skip proofs; study figures, axes, error bars; take notes; mark references to read.')}</td><td>${L('Tóm tắt được ý chính kèm bằng chứng cho người khác.', 'Summarize the main thrust with evidence to someone else.')}</td></tr>
      <tr><td><b>3</b></td><td>1–5 ${L('giờ', 'hours')}</td><td>${L('"Tái hiện" nghiên cứu: với cùng giả định, bạn sẽ làm thế nào? Thách thức mọi giả định; ghi ý tưởng cho nghiên cứu tương lai.', '"Virtually re-implement" the work; challenge every assumption; note future-work ideas.')}</td><td>${L('Nắm toàn bộ cấu trúc, chỉ ra điểm mạnh/yếu, giả định ngầm, trích dẫn còn thiếu.', 'Reconstruct the paper; identify strengths, weaknesses, hidden assumptions, missing citations.')}</td></tr>
    </table>
    <h3>${L('5 chữ C cần trả lời sau lượt 1', 'The five Cs after pass 1')}</h3>
    <ul>
      <li><b>Category</b> – ${L('Loại bài: đo lường, phân tích hệ thống, đề xuất mô hình/nguyên mẫu, tổng quan…?', 'Type of paper: measurement, analysis, prototype, review…?')}</li>
      <li><b>Context</b> – ${L('Liên quan tới những bài nào? Dựa trên cơ sở lý thuyết nào?', 'Related papers? Theoretical bases?')}</li>
      <li><b>Correctness</b> – ${L('Các giả định có hợp lý không?', 'Do the assumptions appear valid?')}</li>
      <li><b>Contributions</b> – ${L('Đóng góp chính là gì?', 'Main contributions?')}</li>
      <li><b>Clarity</b> – ${L('Bài có viết rõ ràng không?', 'Is it well written?')}</li>
    </ul>
    <div class="callout info">💡 ${L('Bài học khi VIẾT: phần lớn reviewer chỉ đọc lượt 1. Nếu họ không hiểu ý chính sau 5 phút, bài dễ bị từ chối → hãy đầu tư cho tiêu đề, abstract, tiêu đề mục và kết luận.', 'Lesson for WRITING: most reviewers make only one pass. If they cannot get the gist in five minutes the paper will likely be rejected → invest in the title, abstract, headings and conclusion.')}</div>
  </div>
  <div class="card">
    <h2>${L('Cách làm tổng quan tài liệu (literature survey)', 'Doing a literature survey')}</h2>
    <ol>
      <li>${L('Tìm 3–5 bài gần đây bằng Google Scholar, Scopus, Web of Science, Semantic Scholar với từ khóa chọn lọc.', 'Find 3–5 recent papers on Google Scholar/Scopus/WoS/Semantic Scholar.')}</li>
      <li>${L('Đọc lượt 1 từng bài, rồi đọc phần Related work → tìm bài tổng quan (review/survey) nếu có.', 'Pass 1 on each, read their related-work sections → look for a survey paper.')}</li>
      <li>${L('Tìm các tài liệu và tác giả được trích dẫn chung nhiều lần → đó là bài và nhà nghiên cứu chủ chốt. Xem họ đăng ở tạp chí/hội nghị nào.', 'Find shared citations and repeated authors → key papers and researchers; see where they publish.')}</li>
      <li>${L('Vào các tạp chí/hội nghị hàng đầu đó, lướt các số gần đây để tìm thêm bài chất lượng.', 'Scan recent issues/proceedings of those top venues.')}</li>
      <li>${L('Đọc 2 lượt toàn bộ tập bài; lặp lại nếu tất cả cùng trích dẫn một bài bạn chưa có. Dùng tab "So sánh nhiều bài" để lập ma trận.', 'Make two passes over all; iterate if they all cite a paper you missed. Use "Compare papers".')}</li>
    </ol>
    <h3>${L('Mẫu ghi chú mỗi bài (tự làm khi không dùng AI)', 'Note template per paper (manual)')}</h3>
    <table class="simple"><tr><th>${L('Mục', 'Field')}</th><th>${L('Ghi chú', 'Note')}</th></tr>
      ${[L('Trích dẫn đầy đủ', 'Full citation'), L('Câu hỏi / mục tiêu', 'Question / aim'), L('Dữ liệu & phương pháp', 'Data & method'), L('Kết quả chính (có số liệu)', 'Key results (numbers)'), L('Hạn chế', 'Limitations'), L('Liên quan đề tài của tôi', 'Relevance to my topic'), L('Câu/cụm từ hay', 'Useful phrases')].map((x) => `<tr><td>${x}</td><td></td></tr>`).join('')}
    </table>
  </div>`;
}

