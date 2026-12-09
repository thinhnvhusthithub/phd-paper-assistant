import { L, tr } from '../i18n.js';
import { store } from '../store.js';
import { $, esc, dropzone, runAI, tabs, outLangSelect, toast } from '../ui.js';
import { SUBMIT_PHASES, DECISIONS, STATUSES } from '../data/submit-steps.js';
import { responsePrompt, journalFitPrompt, compliancePrompt, emailPrompt } from '../prompts.js';
import { anyToText, fileKind } from '../files.js';

let curTab = 'steps';
const getChecks = () => store.get('submitChecks', {});

export function render(root) {
  root.innerHTML = `
    <h1>🚀 ${L('Đăng báo quốc tế & Trả lời phản biện', 'Submitting & responding to reviewers')}</h1>
    <p class="muted">${L('Quy trình 10 giai đoạn từ chọn tạp chí đến sau khi đăng, mỗi bước có danh sách kiểm tra (tự lưu), lỗi thường gặp, công cụ AI và mẫu email.',
      '10 phases from journal choice to post-publication, each with saved checklists, common mistakes, AI tools and email templates.')}</p>
    <div id="sTabs"></div><div id="sBody"></div>`;
  tabs($('#sTabs'), [
    { id: 'steps', label: L('✅ Quy trình từng bước', '✅ Step-by-step') },
    { id: 'ai', label: L('🤖 Công cụ AI', '🤖 AI tools') },
    { id: 'email', label: L('✉️ Mẫu email', '✉️ Email templates') },
    { id: 'status', label: L('🔎 Trạng thái & Quyết định', '🔎 Statuses & decisions') },
    { id: 'tracker', label: L('📋 Theo dõi bài nộp', '📋 Submission tracker') },
  ], curTab, (id) => { curTab = id; show(); });
  show();
}
function show() { ({ steps, ai, email, status, tracker })[curTab]($('#sBody')); }

/* ---------------- Checklist ---------------- */
function steps(body) {
  const checks = getChecks();
  const total = SUBMIT_PHASES.reduce((n, p) => n + p.items.length, 0);
  const done = Object.values(checks).filter(Boolean).length;
  body.innerHTML = `
    <div class="card"><b>${L('Tiến độ tổng', 'Overall progress')}: <span id="pdone">${done}</span>/${total}</b>
      <div class="progress"><div id="pbar" style="width:${(done / total) * 100}%"></div></div>
      <div class="btn-row"><button class="btn ghost small" id="openAll">${L('Mở tất cả', 'Expand all')}</button>
      <button class="btn ghost small" id="resetChecks">↺ ${L('Bỏ đánh dấu (bài mới)', 'Reset (new paper)')}</button></div></div>
    ${SUBMIT_PHASES.map((ph, pi) => {
      const n = ph.items.filter((_, ii) => checks[`${ph.id}.${ii}`]).length;
      return `<details class="step" ${pi === 0 ? 'open' : ''}><summary><span class="step-num">${pi + 1}</span>${ph.icon} ${esc(tr(ph.title))}
        <span class="step-progress" id="sp-${ph.id}">${n}/${ph.items.length}</span></summary>
        <div class="step-body">
          <p>${esc(tr(ph.intro))}</p>
          <ul class="checklist">${ph.items.map((it, ii) => `<li><input type="checkbox" data-k="${ph.id}.${ii}" id="c-${ph.id}-${ii}" ${checks[`${ph.id}.${ii}`] ? 'checked' : ''}>
            <label for="c-${ph.id}-${ii}" style="margin:0;font-weight:500">${esc(tr(it))}${tr(it.d) ? `<span class="item-detail">${esc(tr(it.d))}</span>` : ''}</label></li>`).join('')}</ul>
          <div class="callout danger"><b>❌ ${L('Lỗi thường gặp', 'Common mistakes')}:</b><ul>${tr(ph.mistakes).map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
        </div></details>`;
    }).join('')}`;
  body.onchange = (e) => {
    const k = e.target.dataset.k; if (!k) return;
    const c = getChecks(); c[k] = e.target.checked; store.set('submitChecks', c);
    const d = Object.values(c).filter(Boolean).length;
    $('#pdone').textContent = d; $('#pbar').style.width = (d / total) * 100 + '%';
    const ph = SUBMIT_PHASES.find((p) => p.id === k.split('.')[0]);
    $('#sp-' + ph.id).textContent = `${ph.items.filter((_, ii) => c[`${ph.id}.${ii}`]).length}/${ph.items.length}`;
  };
  $('#openAll').onclick = () => body.querySelectorAll('details').forEach((d) => { d.open = true; });
  $('#resetChecks').onclick = () => { if (confirm(L('Bỏ toàn bộ đánh dấu?', 'Clear all checks?'))) { store.set('submitChecks', {}); steps(body); } };
}

/* ---------------- Công cụ AI ---------------- */
function ai(body) {
  const proj = store.get('project', {});
  body.innerHTML = `
  <div id="aiTabs"></div><div id="aiBody"></div>`;
  let sub = 'response';
  const panes = {
    response: () => `
      <div class="card">
        <h3>💬 ${L('Trả lời phản biện (Response to reviewers)', 'Response to reviewers')}</h3>
        <p class="small muted">${L('Dán nguyên văn thư quyết định và các ý kiến của reviewer. AI phân tích mức độ, lập kế hoạch sửa và soạn thư trả lời từng điểm (tiếng Anh) kèm giải thích tiếng Việt. Bạn PHẢI thực hiện các chỉnh sửa thật trong bản thảo.',
          'Paste the decision letter and reviewer comments. The AI analyzes severity, plans the revision and drafts a point-by-point response. You MUST make the real changes.')}</p>
        <label for="rComments">${L('Thư quyết định + ý kiến reviewer *', 'Decision letter + reviewer comments *')}</label>
        <textarea id="rComments" class="tall" placeholder="Reviewer #1: 1. The novelty of the proposed method is not clear…"></textarea>
        <label>${L('Bản thảo đã nộp (tuỳ chọn – giúp trả lời chính xác hơn)', 'Submitted manuscript (optional)')}</label>
        <div id="rDz"></div><div id="rFile" class="small muted"></div>
        <label for="rNotes">${L('Ghi chú của bạn: những gì đã/sẽ sửa, điểm không đồng ý (có thể viết tiếng Việt)', 'Your notes: what you changed/will change, points you disagree with')}</label>
        <textarea id="rNotes" placeholder="${L('VD: Ý 1.2 – đã chạy thêm thí nghiệm với 3 bộ dữ liệu, MAPE 3.1%; Ý 2.4 – không đồng ý vì…', 'e.g. 1.2 – added 3 more datasets…')}"></textarea>
        <div class="row"><div>${outLangSelect('rOut', 'bi')}</div>
          <div><label for="rTone">${L('Giọng văn', 'Tone')}</label><select id="rTone"><option value="polite">${L('Lịch sự, hợp tác', 'Polite, cooperative')}</option><option value="firm">${L('Lịch sự nhưng kiên định', 'Polite but firm')}</option></select></div></div>
        <div class="btn-row"><button class="btn" id="rGo">✍️ ${L('Soạn thư trả lời', 'Draft response')}</button></div>
      </div><div id="rOutBox"></div>`,
    fit: () => `
      <div class="card">
        <h3>🎯 ${L('Chọn tạp chí phù hợp', 'Journal selection')}</h3>
        <p class="small muted">${L('AI phân tích bản thảo và đánh giá mức độ phù hợp với các tạp chí ứng viên bạn đưa ra. AI KHÔNG được bịa chỉ số – hãy kiểm tra IF/Quartile/APC trên Scopus, SCImago, Web of Science.',
          'The AI assesses fit with your candidate journals. It must not invent metrics – verify on Scopus, SCImago, WoS.')}</p>
        <label for="fTitle">${L('Tiêu đề & Abstract *', 'Title & abstract *')}</label>
        <textarea id="fTitle" class="tall">${esc(proj.title || '')}</textarea>
        <label for="fCand">${L('Tạp chí ứng viên + Aims & Scope (dán từ trang tạp chí)', 'Candidate journals + aims & scope')}</label>
        <textarea id="fCand" placeholder="1. Energy Reports – Aims & scope: …\n2. …"></textarea>
        ${outLangSelect('fOut', 'vi')}
        <div class="btn-row"><button class="btn" id="fGo">🎯 ${L('Phân tích', 'Analyze')}</button></div>
      </div><div id="fOutBox"></div>`,
    check: () => `
      <div class="card">
        <h3>🧪 ${L('Kiểm tra bản thảo trước khi nộp', 'Pre-submission check')}</h3>
        <p class="small muted">${L('Tải bản thảo (DOCX/PDF) và dán Guide for Authors của tạp chí. AI lập bảng tuân thủ ✅/⚠️/❌, rủi ro bị desk reject và điểm sẵn sàng.',
          'Upload the manuscript and paste the Guide for Authors. The AI checks compliance, desk-rejection risks and readiness.')}</p>
        <div id="cDz"></div><div id="cFile" class="small muted"></div>
        <label for="cGuide">Guide for Authors</label>
        <textarea id="cGuide" class="tall">${esc(proj.journalReq || '')}</textarea>
        ${outLangSelect('cOut', 'vi')}
        <div class="btn-row"><button class="btn" id="cGo">🧪 ${L('Kiểm tra', 'Check')}</button></div>
      </div><div id="cOutBox"></div>`,
  };
  tabs($('#aiTabs'), [
    { id: 'response', label: L('Trả lời phản biện', 'Response to reviewers') },
    { id: 'fit', label: L('Chọn tạp chí', 'Journal fit') },
    { id: 'check', label: L('Kiểm tra trước khi nộp', 'Pre-submission check') },
  ], sub, (id) => { sub = id; draw(); });

  let msFile = null;
  const draw = () => {
    $('#aiBody').innerHTML = panes[sub]();
    msFile = null;
    const fileDz = (dzId, infoId) => dropzone($('#' + dzId), {
      accept: '.docx,.pdf,.txt', label: L('Kéo thả bản thảo (DOCX/PDF)', 'Drop manuscript (DOCX/PDF)'),
      onFiles: ([f]) => { if (fileKind(f) === 'other') return toast('PDF/DOCX/TXT', true); msFile = f; $('#' + infoId).textContent = '📄 ' + f.name; },
    });
    const msText = async () => (msFile ? `\n\n# MANUSCRIPT (${msFile.name})\n${(await anyToText(msFile)).slice(0, 150000)}` : '');
    if (sub === 'response') {
      fileDz('rDz', 'rFile');
      $('#rGo').onclick = async () => {
        const c = $('#rComments').value.trim();
        if (!c) return toast(L('Hãy dán ý kiến phản biện.', 'Paste the reviewer comments.'), true);
        let ms = '';
        try { ms = await msText(); } catch (e) { return toast(e.message, true); }
        const txt = `# DECISION LETTER & REVIEWER COMMENTS\n${c}\n\n# AUTHOR'S NOTES ON CHANGES / DISAGREEMENTS\n${$('#rNotes').value.trim() || '[none]'}${ms}`;
        runAI($('#rOutBox'), { system: responsePrompt($('#rOut').value, $('#rTone').value), messages: [{ role: 'user', parts: [{ type: 'text', text: txt }] }], title: 'response-to-reviewers' });
      };
    }
    if (sub === 'fit') {
      $('#fGo').onclick = () => {
        const tt = $('#fTitle').value.trim(); if (!tt) return toast(L('Nhập tiêu đề & abstract.', 'Enter title & abstract.'), true);
        runAI($('#fOutBox'), { system: journalFitPrompt($('#fOut').value), messages: [{ role: 'user', parts: [{ type: 'text', text: `# MANUSCRIPT\n${tt}\n\n# CANDIDATE JOURNALS\n${$('#fCand').value.trim() || '[none given]'}` }] }], title: 'chon-tap-chi' });
      };
    }
    if (sub === 'check') {
      fileDz('cDz', 'cFile');
      $('#cGo').onclick = async () => {
        if (!msFile) return toast(L('Hãy tải bản thảo.', 'Upload the manuscript.'), true);
        let ms = '';
        try { ms = await msText(); } catch (e) { return toast(e.message, true); }
        runAI($('#cOutBox'), { system: compliancePrompt($('#cOut').value), messages: [{ role: 'user', parts: [{ type: 'text', text: `# JOURNAL GUIDE FOR AUTHORS\n${$('#cGuide').value.trim() || '[not provided]'}${ms}` }] }], title: 'kiem-tra-truoc-khi-nop' });
      };
    }
  };
  draw();
}

/* ---------------- Mẫu email ---------------- */
const EMAIL_KINDS = [
  ['presub', 'Hỏi trước khi nộp (bài có phù hợp phạm vi?)', 'Pre-submission inquiry'],
  ['status', 'Hỏi tình trạng bài đang phản biện', 'Status inquiry'],
  ['extension', 'Xin gia hạn nộp bản sửa', 'Request deadline extension'],
  ['resubmit', 'Thư kèm khi nộp bản sửa', 'Cover letter for revision'],
  ['appeal', 'Khiếu nại quyết định từ chối', 'Appeal a rejection'],
  ['withdraw', 'Xin rút bài', 'Withdraw manuscript'],
  ['proof', 'Gửi sửa lỗi bản in thử (proofs)', 'Proof corrections'],
  ['reviewer_decline', 'Trả lời lời mời phản biện', 'Reply to review invitation'],
];
const STATIC_EMAIL = `Subject: Inquiry on the status of manuscript [Manuscript ID]

Dear Dr. [Editor's last name],

I hope this message finds you well. I am writing to kindly inquire about the status of our manuscript entitled "[Title]" (ID: [Manuscript ID]), submitted to [Journal] on [date]. The online system has shown the status "[status]" since [date].

We understand that the review process takes time and appreciate the efforts of the editor and reviewers. We would be grateful for any update you could share.

Thank you very much for your time and consideration.

Yours sincerely,
[Your full name]
[Affiliation]
[Email] | ORCID: [ID]`;

function email(body) {
  body.innerHTML = `
  <div class="card">
    <label for="eKind">${L('Loại email', 'Email type')}</label>
    <select id="eKind">${EMAIL_KINDS.map(([k, vi, en]) => `<option value="${k}">${esc(L(vi, en))}</option>`).join('')}</select>
    <label for="eCtx">${L('Thông tin cụ thể (mã bài, tiêu đề, tạp chí, ngày nộp, lý do…)', 'Details (ID, title, journal, dates, reason…)')}</label>
    <textarea id="eCtx" placeholder="ID: ENERGY-D-25-01234; Title: …; Journal: Energy Reports; submitted 12 Mar 2025; status 'Under review' for 4 months"></textarea>
    <label class="checkbox"><input type="checkbox" id="eVi" checked> ${L('Kèm giải thích tiếng Việt', 'Add Vietnamese explanation')}</label>
    <div class="btn-row"><button class="btn" id="eGo">✉️ ${L('Soạn email bằng AI', 'Draft with AI')}</button></div>
  </div>
  <div id="eOut"></div>
  <div class="card"><h3>📄 ${L('Mẫu có sẵn (không cần AI): hỏi tình trạng bài', 'Ready-made template (no AI): status inquiry')}</h3>
    <pre style="white-space:pre-wrap;background:#f6f7fb;padding:12px;border-radius:8px">${esc(STATIC_EMAIL)}</pre>
    <p class="small muted">${L('Chỉ gửi khi bài đã vượt thời gian phản biện trung bình của tạp chí (thường > 3 tháng). Gửi qua hệ thống nộp bài hoặc email Editorial Office.', 'Send only after the journal\'s typical review time (often > 3 months).')}</p></div>`;
  $('#eGo').onclick = () => runAI($('#eOut'), {
    system: emailPrompt($('#eKind').value, $('#eVi').checked ? 'bi' : 'en'),
    messages: [{ role: 'user', parts: [{ type: 'text', text: $('#eCtx').value.trim() || '[no details given – use placeholders]' }] }],
    title: 'email-' + $('#eKind').value, translatable: true,
  });
}

/* ---------------- Trạng thái ---------------- */
function status(body) {
  body.innerHTML = `
  <div class="card"><h3>🔎 ${L('Ý nghĩa trạng thái trên hệ thống nộp bài', 'Submission system statuses')}</h3>
    <table class="simple"><tr><th>Status</th><th>${L('Ý nghĩa & việc cần làm', 'Meaning & action')}</th></tr>
    ${STATUSES.map((s) => `<tr><td><b>${esc(s.k)}</b></td><td>${esc(tr(s))}</td></tr>`).join('')}</table></div>
  <div class="card"><h3>⚖️ ${L('Các loại quyết định', 'Decision types')}</h3>
    <table class="simple"><tr><th>Decision</th><th>${L('Ý nghĩa & việc cần làm', 'Meaning & action')}</th></tr>
    ${DECISIONS.map((s) => `<tr><td><b>${esc(s.k)}</b></td><td>${esc(tr(s))}</td></tr>`).join('')}</table></div>
  <div class="card"><h3>🧱 ${L('Cấu trúc chuẩn của thư trả lời phản biện', 'Standard structure of a response letter')}</h3>
    <pre style="white-space:pre-wrap;background:#f6f7fb;padding:12px;border-radius:8px">Dear Editor,

We thank you and the reviewers for the constructive comments on our manuscript "[Title]" (ID: [ID]).
We have carefully revised the manuscript; changes are highlighted in yellow. Our point-by-point
responses are given below (reviewer comments in italics).

Reviewer #1
Comment 1.1: <i>[quote the comment]</i>
Response: We thank the reviewer for … We agree that … Accordingly, we have …
Changes in the manuscript: Section 3.2, page 8, lines 145–152: "[revised text]"

Comment 1.2: …

Reviewer #2
…

We believe the manuscript has been substantially improved and hope it is now suitable for publication.
Sincerely, [Corresponding author]</pre></div>`;
}

/* ---------------- Theo dõi bài nộp ---------------- */
function tracker(body) {
  const rows = store.get('tracker', []);
  body.innerHTML = `
  <div class="card">
    <h3>📋 ${L('Bảng theo dõi các bài đã nộp', 'Submission tracker')}</h3>
    <div style="overflow-x:auto"><table class="simple"><tr><th>${L('Bài báo', 'Paper')}</th><th>${L('Tạp chí', 'Journal')}</th><th>ID</th><th>${L('Ngày nộp', 'Submitted')}</th><th>${L('Trạng thái', 'Status')}</th><th>${L('Việc tiếp theo / hạn', 'Next action / deadline')}</th><th></th></tr>
    ${rows.map((r, i) => `<tr>${['paper', 'journal', 'id', 'date', 'status', 'next'].map((k) => `<td><input type="text" data-i="${i}" data-k="${k}" value="${esc(r[k] || '')}"></td>`).join('')}<td><button class="btn danger small" data-del="${i}">✕</button></td></tr>`).join('')}
    </table></div>
    <div class="btn-row"><button class="btn" id="tAdd">➕ ${L('Thêm bài', 'Add paper')}</button></div>
    <p class="small muted">${L('Mẹo: ngày tháng theo định dạng 2025-03-12. Mỗi lần trạng thái thay đổi, cập nhật tại đây để biết khi nào nên hỏi tạp chí.', 'Tip: use dates like 2025-03-12; update when status changes.')}</p>
  </div>`;
  body.oninput = (e) => {
    const { i, k } = e.target.dataset; if (i == null) return;
    const r = store.get('tracker', []); r[+i][k] = e.target.value; store.set('tracker', r);
  };
  body.onclick = (e) => {
    if (e.target.id === 'tAdd') { const r = store.get('tracker', []); r.push({ date: new Date().toISOString().slice(0, 10), status: 'Submitted to Journal' }); store.set('tracker', r); tracker(body); }
    const d = e.target.dataset.del;
    if (d != null) { const r = store.get('tracker', []); r.splice(+d, 1); store.set('tracker', r); tracker(body); }
  };
}

