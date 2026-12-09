import { L, t, tr } from '../i18n.js';
import { store } from '../store.js';
import { $, $$, esc, dropzone, runAI, tabs, requireKey, mdToHtml, ensureMd, outputToolbar, toast, download, downloadDoc, copyText, slug } from '../ui.js';
import { SECTIONS, writeSystemPrompt, projectContext, polishPrompt, multiPaperPrompt } from '../prompts.js';
import { anyToText, fileKind } from '../files.js';
import { PHRASES, TENSES } from '../data/phrases.js';

const REF_HEAD = 10000;   // ký tự đầu mỗi tài liệu tham khảo
const REF_TAIL = 3000;    // đoạn kết luận
const PREV_LIMIT = 40000; // ngữ cảnh các phần đã viết

const DEFAULT_PROJECT = {
  title: '', field: '', type: 'Original research article', journal: '', style: 'APA 7th', absLimit: 250,
  journalReq: '', questions: '', novelty: '', methods: '', data: '', findings: '', limits: '', authors: '', out: 'bi',
};
const getProject = () => ({ ...DEFAULT_PROJECT, ...store.get('project', {}) });
const getRefs = () => store.get('refs', []);
const getSections = () => store.get('sections', {});
let curTab = 'project';

export function render(root) {
  root.innerHTML = `
    <h1>✍️ ${L('Viết bài báo quốc tế', 'Write an international paper')}</h1>
    <p class="muted">${L('Làm lần lượt theo các tab: (1) nhập thông tin đề tài & dữ liệu → (2) tải tài liệu tham khảo → (3) bấm "AI viết" từng phần (bắt đầu từ Dàn ý) → (4) chỉnh câu chữ → (6) xuất bản thảo Word. Mọi thứ tự động lưu trên trình duyệt.',
      'Work through the tabs: (1) project & data → (2) upload references → (3) "AI write" each section (start with the Outline) → (4) polish → (6) export to Word. Everything autosaves in your browser.')}</p>
    <div id="wTabs"></div><div id="wBody"></div>`;
  tabs($('#wTabs'), [
    { id: 'project', label: L('1. Thông tin đề tài & dữ liệu', '1. Project & data') },
    { id: 'refs', label: L('2. Tài liệu tham khảo', '2. References') + ` (${getRefs().length})` },
    { id: 'sections', label: L('3. Viết từng phần', '3. Write sections') },
    { id: 'tools', label: L('4. Công cụ câu chữ', '4. Text tools') },
    { id: 'phrases', label: L('5. Câu mẫu học thuật', '5. Academic phrases') },
    { id: 'export', label: L('6. Xuất bản thảo', '6. Export manuscript') },
  ], curTab, (id) => { curTab = id; show(); });
  show();
}
function show() { ({ project, refs, sections, tools, phrases, exportTab })[curTab === 'export' ? 'exportTab' : curTab]($('#wBody')); }

/* ---------------- 1. Dự án ---------------- */
function project(body) {
  const p = getProject();
  const f = (id, label, hint, ph, tall = false, type = 'textarea') => `
    <label for="p_${id}">${label} ${hint ? `<span class="hint">${hint}</span>` : ''}</label>
    ${type === 'input' ? `<input type="text" id="p_${id}" value="${esc(p[id])}" placeholder="${esc(ph)}">`
      : `<textarea id="p_${id}" class="${tall ? 'tall' : ''}" placeholder="${esc(ph)}">${esc(p[id])}</textarea>`}`;
  body.innerHTML = `
  <div class="callout info">💡 ${L('Có thể viết ghi chú bằng TIẾNG VIỆT – AI sẽ viết thành tiếng Anh học thuật. Càng cụ thể (số liệu, đơn vị, tên phương pháp) thì bài viết càng tốt. Mục nào chưa có thì để trống, AI sẽ đánh dấu [CẦN DỮ LIỆU].',
    'You may write notes in VIETNAMESE – the AI writes academic English. The more specific (numbers, units, method names) the better. Leave unknown fields empty; the AI will insert [NEED DATA].')}</div>
  <div class="card">
    <h3>📌 ${L('Thông tin chung', 'General')}</h3>
    ${f('title', L('Tên đề tài / tiêu đề dự kiến *', 'Topic / working title *'), '', L('VD: Dự báo phụ tải điện ngắn hạn bằng mô hình LSTM kết hợp dữ liệu thời tiết tại Hà Nội', 'e.g. Short-term load forecasting with LSTM and weather data in Hanoi'), false, 'input')}
    <div class="row">
      <div>${f('field', L('Lĩnh vực', 'Field'), '', L('VD: Kỹ thuật điện / Kinh tế / Y sinh', 'e.g. Electrical engineering'), false, 'input')}</div>
      <div><label for="p_type">${L('Loại bài', 'Article type')}</label><select id="p_type">${['Original research article', 'Review article', 'Systematic review / meta-analysis', 'Short communication / Letter', 'Conference paper', 'Case study'].map((x) => `<option ${x === p.type ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
    </div>
    <div class="row">
      <div>${f('journal', L('Tạp chí mục tiêu', 'Target journal'), '', 'e.g. Energy Reports (Elsevier)', false, 'input')}</div>
      <div><label for="p_style">${L('Kiểu trích dẫn', 'Citation style')}</label><select id="p_style">${['APA 7th', 'IEEE', 'Vancouver', 'Harvard', 'Chicago author-date', 'Elsevier numbered', 'Springer Basic (author-year)', 'Nature'].map((x) => `<option ${x === p.style ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      <div><label for="p_absLimit">${L('Giới hạn từ của Abstract', 'Abstract word limit')}</label><input type="number" id="p_absLimit" value="${esc(p.absLimit)}" min="50" max="500"></div>
    </div>
    <label for="p_out">${L('Ngôn ngữ bản viết', 'Draft language')}</label>
    <select id="p_out">
      <option value="bi" ${p.out === 'bi' ? 'selected' : ''}>${L('Tiếng Anh + dịch & giải thích tiếng Việt dưới mỗi đoạn (khuyên dùng)', 'English + Vietnamese translation under each paragraph (recommended)')}</option>
      <option value="en" ${p.out === 'en' ? 'selected' : ''}>${L('Chỉ tiếng Anh (bản nộp tạp chí)', 'English only (for submission)')}</option>
      <option value="vi" ${p.out === 'vi' ? 'selected' : ''}>${L('Tiếng Việt (cho tạp chí trong nước / luận án)', 'Vietnamese (domestic journal / thesis)')}</option>
    </select>
    ${f('journalReq', L('Yêu cầu của tạp chí', 'Journal requirements'), L('(dán phần quan trọng của Guide for Authors: số từ, cấu trúc, kiểu tiêu đề…)', '(paste key parts of the Guide for Authors)'), L('VD: ≤ 8000 từ; Highlights 3–5 ý; cấu trúc 1. Introduction 2. Materials and methods…', 'e.g. ≤ 8000 words; 3–5 highlights; numbered sections…'))}
  </div>
  <div class="card">
    <h3>🔬 ${L('Nội dung nghiên cứu', 'Research content')}</h3>
    ${f('questions', L('Câu hỏi / mục tiêu / giả thuyết nghiên cứu', 'Research questions / aims / hypotheses'), '', L('VD: RQ1: Mô hình LSTM có chính xác hơn ARIMA không? …', 'e.g. RQ1: Is LSTM more accurate than ARIMA? …'))}
    ${f('novelty', L('Điểm mới / đóng góp dự kiến', 'Novelty / expected contributions'), '', L('VD: Lần đầu kết hợp … cho dữ liệu Việt Nam; đề xuất …', 'e.g. First to combine … for Vietnamese data; propose …'))}
    ${f('methods', L('Mô tả phương pháp (ghi chú thô cũng được)', 'Methods description (rough notes OK)'), L('(thiết kế, dữ liệu/mẫu, thiết bị, mô hình, phần mềm, thống kê, đạo đức)', '(design, data/sample, equipment, model, software, statistics, ethics)'), L('VD: Dữ liệu phụ tải 30 phút từ EVN Hà Nội 2019–2023 (87.648 điểm); chia 70/15/15; LSTM 2 lớp 64 nơ-ron, Adam, lr=0.001; Python 3.10, TensorFlow 2.15; so sánh ARIMA, SVR; chỉ số MAPE, RMSE…', 'e.g. 30-min load data 2019–2023; 70/15/15 split; 2-layer LSTM…'), true)}
  </div>
  <div class="card">
    <h3>📊 ${L('Dữ liệu thực nghiệm & kết quả', 'Experimental data & results')} <span class="badge">${L('nguồn số liệu duy nhất AI được dùng', 'the only numbers the AI may use')}</span></h3>
    <div id="dataDz"></div>
    ${f('data', L('Dữ liệu / bảng kết quả', 'Data / result tables'), L('(dán bảng từ Excel, CSV, kết quả thống kê… hoặc tải tệp CSV/TXT/DOCX ở trên)', '(paste tables from Excel, CSV, statistics… or upload CSV/TXT/DOCX above)'), 'Model\tMAPE (%)\tRMSE (MW)\nARIMA\t5.21\t48.3\nSVR\t4.10\t39.7\nLSTM (proposed)\t2.87\t28.4', true)}
    ${f('findings', L('Nhận xét của bạn về kết quả', 'Your interpretation of the results'), '', L('VD: LSTM giảm MAPE 45% so với ARIMA; sai số tăng vào ngày lễ; nhiệt độ là biến quan trọng nhất…', 'e.g. LSTM cuts MAPE by 45% vs ARIMA; errors rise on holidays…'))}
    ${f('limits', L('Hạn chế đã biết', 'Known limitations'), '', L('VD: chỉ dữ liệu một thành phố; chưa xét COVID-19…', 'e.g. single city; COVID-19 not modelled…'))}
    ${f('authors', L('Tác giả, đơn vị, tài trợ, thông tin khác', 'Authors, affiliations, funding, other'), L('(dùng cho cover letter & tuyên bố)', '(for cover letter & declarations)'), L('VD: Nguyễn Văn A¹, Trần Thị B² – ¹ĐH Bách khoa Hà Nội…; Đề tài NAFOSTED mã số …', 'e.g. Authors, affiliations, grant numbers'))}
  </div>
  <div class="btn-row">
    <button class="btn" id="saveP">💾 ${t('save')}</button>
    <button class="btn secondary" id="toRefs">➡️ ${L('Tiếp: Tài liệu tham khảo', 'Next: References')}</button>
    <button class="btn ghost" id="expP">⬇️ ${L('Sao lưu dự án (.json)', 'Back up project (.json)')}</button>
    <label class="btn ghost" style="margin:0">⬆️ ${L('Mở dự án (.json)', 'Open project (.json)')}<input type="file" id="impP" accept=".json" class="hidden"></label>
    <button class="btn danger" id="newP">🆕 ${L('Dự án mới', 'New project')}</button>
  </div>`;

  const collect = () => {
    const np = { ...getProject() };
    Object.keys(DEFAULT_PROJECT).forEach((k) => { const el = $('#p_' + k); if (el) np[k] = el.value; });
    store.set('project', np);
    return np;
  };
  body.addEventListener('input', debounce(collect, 600));
  body.addEventListener('change', collect);
  dropzone($('#dataDz'), {
    accept: '.csv,.tsv,.txt,.docx,.md', label: L('Tải tệp dữ liệu (CSV/TXT/DOCX) – nội dung sẽ được thêm vào ô bên dưới', 'Upload a data file (CSV/TXT/DOCX) – appended below'),
    onFiles: async ([file]) => {
      try {
        const txt = await anyToText(file);
        const ta = $('#p_data');
        ta.value = (ta.value ? ta.value + '\n\n' : '') + `# ${file.name}\n` + txt.slice(0, 60000);
        if (txt.length > 60000) toast(L('Tệp dài – chỉ thêm 60.000 ký tự đầu. Hãy tóm tắt bảng kết quả chính.', 'Long file – only first 60,000 chars added. Summarize the key tables.'), true);
        collect();
      } catch (e) { toast(e.message, true); }
    },
  });
  $('#saveP').onclick = () => { collect(); toast(t('saved')); };
  $('#toRefs').onclick = () => { collect(); curTab = 'refs'; render($('#app')); };
  $('#expP').onclick = () => {
    const data = { project: collect(), refs: getRefs(), sections: getSections(), app: 'phd-paper-assistant', v: 1 };
    download(slug(data.project.title || 'du-an') + '.json', JSON.stringify(data, null, 2), 'application/json');
  };
  $('#impP').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const d = JSON.parse(await file.text());
      if (!d.project) throw new Error('Invalid file');
      store.set('project', d.project); store.set('refs', d.refs || []); store.set('sections', d.sections || {});
      toast(L('Đã mở dự án.', 'Project opened.')); render($('#app'));
    } catch (err) { toast(err.message, true); }
  };
  $('#newP').onclick = () => {
    if (!confirm(L('Xóa toàn bộ dự án hiện tại (thông tin, tài liệu, các phần đã viết)? Hãy sao lưu trước nếu cần.', 'Delete the current project (info, references, sections)? Back up first if needed.'))) return;
    store.remove('project'); store.remove('refs'); store.remove('sections'); render($('#app'));
  };
}

/* ---------------- 2. Tài liệu tham khảo ---------------- */
function excerpt(text) {
  if (text.length <= REF_HEAD + REF_TAIL) return { text, cut: false };
  const head = text.slice(0, REF_HEAD);
  const m = /\n\s*(\d+\.?\s*)?(conclusions?|concluding remarks|summary and conclusions?)\s*\n/i.exec(text.slice(REF_HEAD));
  const tail = m ? text.slice(REF_HEAD + m.index, REF_HEAD + m.index + REF_TAIL) : '';
  return { text: head + (tail ? '\n[…]\n' + tail : '') + '\n[… phần còn lại đã lược bỏ / rest omitted …]', cut: true };
}

function refs(body) {
  const list = getRefs();
  body.innerHTML = `
  <div class="card">
    <p>${L('Tải lên các bài báo tham khảo (PDF/DOCX/TXT) – AI <b>chỉ được trích dẫn những tài liệu này</b>. Bạn cũng có thể dán thủ công trích dẫn + tóm tắt của tài liệu không có bản PDF.',
      'Upload reference papers (PDF/DOCX/TXT) – the AI may <b>only cite these</b>. You can also paste a citation + abstract manually.')}</p>
    <div id="refDz"></div>
    <p class="small muted">${L(`Mỗi tài liệu lưu ~${(REF_HEAD / 1000).toFixed(0)}.000 ký tự đầu (tiêu đề, tác giả, abstract, giới thiệu, phần đầu phương pháp) + đoạn Kết luận nếu tìm thấy. Tài liệu nào bị lược bớt sẽ được đánh dấu ✂️; hãy thêm ghi chú về kết quả chính nếu cần.`,
      `Each reference keeps the first ~${(REF_HEAD / 1000).toFixed(0)},000 characters (title, authors, abstract, introduction) + the Conclusion if found. Truncated ones are marked ✂️; add notes on key findings if needed.`)}</p>
    <div id="refStatus"></div>
    <ul class="file-list" id="refList"></ul>
    <details><summary class="btn ghost small">➕ ${L('Thêm tài liệu thủ công (dán trích dẫn + tóm tắt)', 'Add a reference manually (citation + abstract)')}</summary>
      <textarea id="manualRef" placeholder="Nguyen, A., & Tran, B. (2023). Title… Journal, 12(3), 45–67. https://doi.org/…\nAbstract: …"></textarea>
      <button class="btn small" id="addManual">${L('Thêm', 'Add')}</button></details>
  </div>
  <div class="card">
    <h3>🧩 ${L('Phân tích tổng quan các tài liệu đã tải', 'Analyze the uploaded references')}</h3>
    <p class="small muted">${L('Tạo ma trận tổng quan, nhóm chủ đề và khoảng trống nghiên cứu – rất hữu ích trước khi viết Introduction và Literature review.', 'Literature matrix, themes and research gaps – useful before writing the Introduction and Literature review.')}</p>
    <button class="btn secondary" id="matrix">🧩 ${L('Lập ma trận & tìm khoảng trống', 'Build matrix & find gaps')}</button>
    <div id="matrixOut"></div>
  </div>`;
  const draw = () => {
    const l = getRefs();
    $('#refList').innerHTML = l.length ? l.map((r, i) => `<li><span>${i + 1}. ${r.cut ? '✂️ ' : ''}${esc(r.name)} <span class="muted small">${(r.text.length / 1000).toFixed(1)}k</span></span><button data-i="${i}" title="remove">✕</button></li>`).join('')
      : `<li class="muted">${L('Chưa có tài liệu nào.', 'No references yet.')}</li>`;
    $$('#wTabs .tab')[1].textContent = L('2. Tài liệu tham khảo', '2. References') + ` (${l.length})`;
  };
  draw();
  $('#refList').onclick = (e) => {
    const i = e.target.dataset.i; if (i == null) return;
    const l = getRefs(); l.splice(+i, 1); store.set('refs', l); draw();
  };
  dropzone($('#refDz'), {
    accept: '.pdf,.docx,.txt,.md,.bib,.ris', multiple: true, label: L('Kéo thả nhiều bài báo tham khảo vào đây', 'Drop reference papers here'),
    onFiles: async (files) => {
      const st = $('#refStatus');
      for (const f of files) {
        if (fileKind(f) === 'other') { toast(L('Bỏ qua: ', 'Skipped: ') + f.name, true); continue; }
        st.innerHTML = `<div class="status-line"><span class="spinner"></span>${L('Đang đọc', 'Reading')} ${esc(f.name)}…</div>`;
        try {
          const raw = await anyToText(f);
          if (!raw.trim()) { toast(L('Không trích được chữ: ', 'No text extracted: ') + f.name, true); continue; }
          const ex = excerpt(raw);
          const l = getRefs();
          l.push({ name: f.name, text: ex.text, cut: ex.cut });
          if (!store.set('refs', l)) { toast(L('Bộ nhớ trình duyệt đầy – hãy xóa bớt tài liệu.', 'Browser storage full – remove some references.'), true); break; }
          draw();
        } catch (e) { toast(f.name + ': ' + e.message, true); }
      }
      st.innerHTML = '';
    },
  });
  $('#addManual').onclick = () => {
    const v = $('#manualRef').value.trim(); if (!v) return;
    const l = getRefs(); l.push({ name: v.split('\n')[0].slice(0, 90), text: v, cut: false }); store.set('refs', l);
    $('#manualRef').value = ''; draw();
  };
  $('#matrix').onclick = async () => {
    const l = getRefs();
    if (l.length < 2) return toast(L('Cần ít nhất 2 tài liệu.', 'Need at least 2 references.'), true);
    const p = getProject();
    const txt = l.map((r, i) => `=== PAPER ${i + 1}: ${r.name} ===\n${r.text}`).join('\n\n');
    await runAI($('#matrixOut'), {
      system: multiPaperPrompt({ out: p.out === 'en' ? 'en' : 'vi', topic: p.title }),
      messages: [{ role: 'user', parts: [{ type: 'text', text: txt }] }], title: 'ma-tran-tai-lieu',
    });
  };
}

function refsBlock() {
  return getRefs().map((r, i) => `--- [Ref ${i + 1}] ${r.name} ---\n${r.text}`).join('\n\n');
}

/* ---------------- 3. Viết từng phần ---------------- */
export function stripVi(md) {
  const out = []; let skip = false;
  for (const line of (md || '').split('\n')) {
    if (/^>\s*🇻🇳/.test(line)) { skip = true; continue; }
    if (skip && /^>/.test(line)) continue;
    skip = false; out.push(line);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function previousContext(exceptId) {
  const secs = getSections();
  const order = ['outline', ...SECTIONS.map((s) => s.id).filter((id) => id !== 'outline')];
  let acc = '';
  for (const id of order) {
    if (id === exceptId || ['cover', 'references', 'title'].includes(id) || !secs[id]) continue;
    const chunk = `\n\n<<${id.toUpperCase()}>>\n${stripVi(secs[id])}`;
    if (acc.length + chunk.length > PREV_LIMIT) break;
    acc += chunk;
  }
  return acc.trim();
}

async function sections(body) {
  await ensureMd();
  const p = getProject();
  const secs = getSections();
  const warn = !p.title.trim()
    ? `<div class="callout warn">⚠️ ${L('Bạn chưa nhập tên đề tài ở tab 1.', 'You have not entered the topic in tab 1.')}</div>` : '';
  const refWarn = !getRefs().length
    ? `<div class="callout warn">⚠️ ${L('Chưa có tài liệu tham khảo – AI sẽ để chỗ trống [CẦN TRÍCH DẪN] thay vì trích dẫn.', 'No references yet – the AI will leave [CITATION NEEDED] placeholders.')}</div>` : '';
  const done = SECTIONS.filter((s) => secs[s.id]).length;
  body.innerHTML = `${warn}${refWarn}
    <div class="card"><b>${L('Tiến độ', 'Progress')}: ${done}/${SECTIONS.length}</b>
      <div class="progress"><div style="width:${(done / SECTIONS.length) * 100}%"></div></div>
      <p class="small muted">${L('Thứ tự khuyên dùng: Dàn ý → Phương pháp → Kết quả → Introduction → Tổng quan → Thảo luận → Kết luận → Abstract → Tiêu đề → Tuyên bố → TLTK → Cover letter. Các phần viết sau sẽ bám theo nội dung các phần đã viết.',
      'Recommended order: Outline → Methods → Results → Introduction → Literature → Discussion → Conclusion → Abstract → Title → Declarations → References → Cover letter. Later sections follow earlier ones.')}</p>
      <div class="pill-list">${SECTIONS.map((s) => `<a class="pill" href="#sec-${s.id}" onclick="event.preventDefault();document.getElementById('sec-${s.id}').scrollIntoView({behavior:'smooth'})">${s.icon} ${esc(tr(s.label))}${secs[s.id] ? ' ✓' : ''}</a>`).join('')}</div>
    </div>
    ${SECTIONS.map((s) => `
    <div class="card section-card ${secs[s.id] ? 'done' : ''}" id="sec-${s.id}">
      <div class="section-head"><h3>${s.icon} ${esc(tr(s.label))}</h3>${secs[s.id] ? `<span class="badge ok">✓ ${L('đã viết', 'written')}</span>` : ''}</div>
      <p class="small muted">📘 ${esc(tr(s.guide))}</p>
      <label for="ex-${s.id}" class="small">${L('Yêu cầu thêm cho AI (tuỳ chọn)', 'Extra instructions (optional)')}</label>
      <input type="text" id="ex-${s.id}" placeholder="${L('VD: viết ngắn hơn, nhấn mạnh tính mới về dữ liệu Việt Nam, chia 3 tiểu mục…', 'e.g. shorter, stress novelty, 3 sub-sections…')}">
      <div class="btn-row">
        <button class="btn" data-gen="${s.id}">✨ ${secs[s.id] ? t('regenerate') : L('AI viết phần này', 'AI write this section')}</button>
        ${secs[s.id] ? `<button class="btn ghost small" data-edit="${s.id}">✏️ ${L('Sửa trực tiếp', 'Edit text')}</button>
        <button class="btn ghost small" data-polish="${s.id}">🪄 ${L('Kiểm tra & cải thiện', 'Review & improve')}</button>
        <button class="btn danger small" data-del="${s.id}">🗑</button>` : ''}
      </div>
      <div id="out-${s.id}">${secs[s.id] ? `<div class="output"><div class="output-toolbar"></div><div class="md">${mdToHtml(secs[s.id])}</div><div class="sub"></div></div>` : ''}</div>
      <div id="edit-${s.id}" class="hidden"><textarea class="editor tall">${esc(secs[s.id] || '')}</textarea>
        <div class="btn-row"><button class="btn small" data-saveedit="${s.id}">💾 ${t('save')}</button></div></div>
      <div id="pol-${s.id}"></div>
    </div>`).join('')}`;

  SECTIONS.forEach((s) => {
    if (!secs[s.id]) return;
    const box = $('#out-' + s.id);
    outputToolbar($('.output-toolbar', box), secs[s.id], $('.sub', box), { title: tr(s.label), fileName: slug(s.id) });
  });

  body.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.gen) return generateSection(d.gen);
    if (d.edit) { $('#edit-' + d.edit).classList.toggle('hidden'); return; }
    if (d.saveedit) {
      const v = $('#edit-' + d.saveedit + ' textarea').value;
      const all = getSections(); all[d.saveedit] = v; store.set('sections', all); toast(t('saved')); sections(body); return;
    }
    if (d.del) {
      if (!confirm(L('Xóa nội dung phần này?', 'Delete this section text?'))) return;
      const all = getSections(); delete all[d.del]; store.set('sections', all); sections(body); return;
    }
    if (d.polish) {
      await runAI($('#pol-' + d.polish), {
        system: polishPrompt('check'),
        messages: [{ role: 'user', parts: [{ type: 'text', text: stripVi(getSections()[d.polish]) }] }],
        title: 'kiem-tra-' + d.polish,
      });
    }
  };
}

async function generateSection(id) {
  if (!requireKey()) return;
  const s = SECTIONS.find((x) => x.id === id);
  const p = getProject();
  const extra = $('#ex-' + id).value.trim();
  const ctx = projectContext(p, refsBlock(), previousContext(id));
  const ask = `${ctx}\n\n# TASK: write the section "${s.label.en}"\n${s.ask}${extra ? `\n\nAdditional instructions from the author: ${extra}` : ''}`;
  const text = await runAI($('#out-' + id), {
    system: writeSystemPrompt(p.out),
    messages: [{ role: 'user', parts: [{ type: 'text', text: ask }] }],
    title: tr(s.label), fileName: slug(id),
  });
  if (text) {
    const all = getSections(); all[id] = text; store.set('sections', all);
    toast(L('Đã lưu phần ', 'Saved: ') + tr(s.label));
    await sections($('#wBody'));
    $('#sec-' + id)?.scrollIntoView();
  }
}

/* ---------------- 4. Công cụ câu chữ ---------------- */
function tools(body) {
  body.innerHTML = `
  <div class="card">
    <p>${L('Dán một đoạn văn tiếng Anh (của bạn hoặc do AI viết) để cải thiện. AI giữ nguyên số liệu và trích dẫn.', 'Paste an English paragraph (yours or AI-written) to improve it. Numbers and citations are preserved.')}</p>
    <label for="toolKind">${L('Chọn công cụ', 'Tool')}</label>
    <select id="toolKind">
      <option value="polish">🪄 ${L('Cải thiện tiếng Anh học thuật (kèm bảng giải thích lỗi bằng tiếng Việt)', 'Polish academic English (with explanations)')}</option>
      <option value="check">🔍 ${L('Phản biện đoạn văn như reviewer', 'Critique like a reviewer')}</option>
      <option value="shorten">✂️ ${L('Rút gọn 25–30% (khi vượt số từ)', 'Shorten by 25–30%')}</option>
      <option value="paraphrase">🔁 ${L('Diễn đạt lại (giảm trùng lặp/đạo văn)', 'Paraphrase (reduce similarity)')}</option>
    </select>
    <label for="toolIn">${L('Văn bản', 'Text')}</label>
    <textarea id="toolIn" class="tall"></textarea>
    <div class="btn-row"><button class="btn" id="toolGo">▶ ${L('Thực hiện', 'Run')}</button>
      <span class="small muted" id="wc"></span></div>
  </div>
  <div id="toolOut"></div>`;
  const wc = () => { const n = ($('#toolIn').value.match(/\S+/g) || []).length; $('#wc').textContent = `${n} ${L('từ', 'words')}`; };
  $('#toolIn').addEventListener('input', wc);
  $('#toolGo').onclick = () => {
    const txt = $('#toolIn').value.trim(); if (!txt) return;
    runAI($('#toolOut'), { system: polishPrompt($('#toolKind').value), messages: [{ role: 'user', parts: [{ type: 'text', text: txt }] }], title: 'chinh-sua' });
  };
}

/* ---------------- 5. Câu mẫu ---------------- */
function phrases(body) {
  body.innerHTML = `
  <div class="card"><h3>⏱️ ${L('Dùng thì (tense) trong bài báo', 'Tenses in papers')}</h3>
    <table class="simple"><tr><th>${L('Thì & khi dùng', 'Tense & use')}</th><th>${L('Ví dụ', 'Example')}</th></tr>
    ${TENSES.map((x) => `<tr><td>${esc(tr(x))}</td><td><i>${esc(x.ex)}</i></td></tr>`).join('')}</table></div>
  ${PHRASES.map((g) => `<details class="step"><summary>${esc(tr(g.sec))} <span class="step-progress">${g.items.length}</span></summary>
    <div class="step-body"><table class="simple"><tr><th>English</th><th>Tiếng Việt</th><th></th></tr>
    ${g.items.map(([en, vi]) => `<tr><td>${esc(en)}</td><td>${esc(vi)}</td><td><button class="btn ghost small" data-copy="${esc(en)}">📋</button></td></tr>`).join('')}</table></div></details>`).join('')}`;
  body.onclick = (e) => { const c = e.target.closest('[data-copy]'); if (c) copyText(c.dataset.copy); };
}

/* ---------------- 6. Xuất ---------------- */
function exportTab(body) {
  const secs = getSections();
  const p = getProject();
  const order = ['title', 'abstract', 'introduction', 'literature', 'methods', 'results', 'discussion', 'conclusion', 'declarations', 'references'];
  const have = order.filter((id) => secs[id]);
  body.innerHTML = `
  <div class="card">
    <h3>📦 ${L('Ghép bản thảo hoàn chỉnh', 'Assemble the full manuscript')}</h3>
    <p>${L('Các phần đã viết:', 'Written sections:')} ${have.length ? have.map((id) => `<span class="pill">${esc(tr(SECTIONS.find((s) => s.id === id).label))}</span>`).join(' ') : L('chưa có', 'none')}</p>
    <label class="checkbox"><input type="checkbox" id="noVi" checked> ${L('Bỏ phần dịch/giải thích tiếng Việt (🇻🇳) – dùng cho bản nộp tạp chí', 'Remove Vietnamese translations (🇻🇳) – for submission')}</label>
    <div class="callout warn">⚠️ ${L('Trước khi nộp: (1) Thay toàn bộ [CẦN DỮ LIỆU]/[CẦN TRÍCH DẪN]; (2) chọn 1 tiêu đề trong các phương án; (3) kiểm tra từng trích dẫn & DOI; (4) dán vào template Word/LaTeX của tạp chí; (5) chèn hình/bảng thật; (6) khai báo việc dùng AI.',
      'Before submitting: (1) replace all [NEED DATA]/[CITATION NEEDED]; (2) choose one title; (3) verify every citation & DOI; (4) paste into the journal template; (5) insert real figures/tables; (6) disclose AI use.')}</div>
    <div class="btn-row">
      <button class="btn" id="dlDoc">📝 ${L('Tải bản thảo Word (.doc)', 'Download manuscript (.doc)')}</button>
      <button class="btn secondary" id="dlMd">⬇️ Markdown (.md)</button>
      <button class="btn ghost" id="dlCover" ${secs.cover ? '' : 'disabled'}>✉️ ${L('Tải Cover letter', 'Download cover letter')}</button>
      <button class="btn ghost" id="dlOutline" ${secs.outline ? '' : 'disabled'}>🗺️ ${L('Tải Dàn ý', 'Download outline')}</button>
    </div>
    <h3>${L('Xem trước', 'Preview')}</h3>
    <div class="output"><div class="md" id="preview"></div></div>
  </div>`;
  const build = () => {
    const strip = $('#noVi').checked;
    const md = have.map((id) => (strip ? stripVi(secs[id]) : secs[id])).join('\n\n---\n\n');
    return `# ${p.title || 'Manuscript'}\n\n${md}`;
  };
  ensureMd().then(() => { $('#preview').innerHTML = mdToHtml(build()); });
  $('#noVi').onchange = () => { $('#preview').innerHTML = mdToHtml(build()); };
  const name = slug(p.title || 'manuscript');
  $('#dlDoc').onclick = () => downloadDoc(name + '.doc', build(), p.title);
  $('#dlMd').onclick = () => download(name + '.md', build());
  $('#dlCover').onclick = () => downloadDoc(name + '-cover-letter.doc', $('#noVi').checked ? stripVi(secs.cover) : secs.cover, 'Cover letter');
  $('#dlOutline').onclick = () => downloadDoc(name + '-outline.doc', secs.outline, 'Outline');
}

function debounce(fn, ms) { let tm; return (...a) => { clearTimeout(tm); tm = setTimeout(() => fn(...a), ms); }; }
