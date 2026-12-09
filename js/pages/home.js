import { L } from '../i18n.js';
import { hasKey } from '../ai.js';

export function render(root) {
  const keyWarn = hasKey() ? '' : `<div class="callout warn">⚠️ ${L(
    'Bước đầu tiên: vào <a href="#/settings"><b>Cài đặt AI</b></a> để dán khóa API <b>miễn phí</b> của Google Gemini (mất khoảng 2 phút). Không có khóa thì các phần hướng dẫn vẫn dùng được, nhưng AI sẽ không chạy.',
    'First step: open <a href="#/settings"><b>AI settings</b></a> and paste a <b>free</b> Google Gemini API key (about 2 minutes). Without a key the guides still work but the AI will not.')}</div>`;

  root.innerHTML = `
  <h1>🎓 ${L('Trợ lý Đọc · Viết · Đăng báo quốc tế cho Nghiên cứu sinh', 'Read · Write · Publish assistant for PhD students')}</h1>
  <p class="muted">${L(
    'Dành cho cả NCS mới bắt đầu: chỉ cần tải bài báo lên là có phân tích bằng tiếng Việt; nhập đề tài + dữ liệu + tài liệu tham khảo là có bản thảo từng phần, từng đoạn; và có quy trình nộp bài – trả lời phản biện từng bước.',
    'For beginner PhD students: upload a paper to get a Vietnamese analysis; enter your topic + data + references to draft every section paragraph by paragraph; and follow a step-by-step submission & peer-review process.')}</p>
  ${keyWarn}
  <div class="grid grid-3">
    <a class="card feature-card" href="#/read"><div class="big">📖</div><h3>${L('1. Đọc báo', '1. Read papers')}</h3>
      <p class="muted small">${L('Tải PDF bài báo → AI chỉ ra cốt lõi, khoảng trống nghiên cứu, phương pháp, kết quả, phân tích TỪNG PHẦN, thuật ngữ Anh–Việt, câu mẫu, trích dẫn. Hỏi đáp trực tiếp với bài báo. So sánh nhiều bài thành ma trận tổng quan.',
      'Upload a PDF → core message, research gap, methods, results, section-by-section analysis, EN–VI glossary, phrases, citation. Chat with the paper. Compare many papers in a literature matrix.')}</p></a>
    <a class="card feature-card" href="#/write"><div class="big">✍️</div><h3>${L('2. Viết báo', '2. Write a paper')}</h3>
      <p class="muted small">${L('Nhập tên đề tài, dữ liệu thực nghiệm, tải tài liệu tham khảo → AI viết dàn ý, tiêu đề, abstract, introduction, tổng quan, phương pháp, kết quả, thảo luận, kết luận, tuyên bố, cover letter – từng đoạn kèm bản dịch tiếng Việt.',
      'Enter your topic, experimental data, upload references → outline, title, abstract, introduction, literature, methods, results, discussion, conclusion, declarations, cover letter – each paragraph with a Vietnamese translation.')}</p></a>
    <a class="card feature-card" href="#/submit"><div class="big">🚀</div><h3>${L('3. Đăng báo & Phản biện', '3. Submit & Revise')}</h3>
      <p class="muted small">${L('10 giai đoạn có danh sách kiểm tra: chọn tạp chí, tránh tạp chí săn mồi, chuẩn bị hồ sơ, nộp trên hệ thống, theo dõi trạng thái, trả lời phản biện, nộp lại, proofs, lan tỏa. Kèm công cụ AI và mẫu email.',
      '10 phases with checklists: journal choice, predatory check, package, online submission, status tracking, response to reviewers, resubmission, proofs, promotion. Plus AI tools and email templates.')}</p></a>
  </div>

  <div class="card">
    <h2>🧭 ${L('Bắt đầu nhanh trong 4 bước', 'Quick start in 4 steps')}</h2>
    <ol>
      <li>${L('<b>Cài AI miễn phí:</b> vào <a href="#/settings">Cài đặt AI</a>, lấy khóa Google Gemini tại aistudio.google.com và dán vào.', '<b>Free AI:</b> go to <a href="#/settings">AI settings</a>, get a Google Gemini key at aistudio.google.com and paste it.')}</li>
      <li>${L('<b>Đọc 10–20 bài báo chính</b> của lĩnh vực bằng mục <a href="#/read">Đọc báo</a>; dùng tab "So sánh nhiều bài" để tìm khoảng trống nghiên cứu.', '<b>Read 10–20 key papers</b> with <a href="#/read">Read papers</a>; use "Compare papers" to find the research gap.')}</li>
      <li>${L('<b>Viết bài:</b> trong <a href="#/write">Viết báo</a>, điền thông tin dự án → tải tài liệu tham khảo → bấm "AI viết" cho từng phần, bắt đầu từ Dàn ý → sửa lại bằng chính kiến thức của bạn.', '<b>Write:</b> in <a href="#/write">Write a paper</a>, fill the project → upload references → click "AI write" for each section starting with the Outline → revise with your own expertise.')}</li>
      <li>${L('<b>Nộp bài:</b> làm theo checklist 10 giai đoạn trong <a href="#/submit">Đăng báo</a>; khi có ý kiến phản biện, dùng công cụ "Trả lời phản biện".', '<b>Submit:</b> follow the 10-phase checklist in <a href="#/submit">Submit</a>; when reviews arrive, use "Response to reviewers".')}</li>
    </ol>
  </div>

  <div class="card">
    <h2>📅 ${L('Lộ trình 12 tuần hoàn thành một bài báo (theo W. Belcher, có điều chỉnh)', '12-week roadmap to one paper (adapted from W. Belcher)')}</h2>
    <table class="simple">
      <tr><th>${L('Tuần', 'Week')}</th><th>${L('Việc cần làm', 'Tasks')}</th><th>${L('Dùng mục', 'Module')}</th></tr>
      ${[
        ['1', L('Lập kế hoạch: đặt lịch viết cố định 30–60 phút/ngày (Silvia: "viết theo lịch, không chờ cảm hứng")', 'Plan: fixed daily writing slot 30–60 min (Silvia: schedule, not inspiration)'), L('Trang chủ', 'Home')],
        ['2', L('Xác định luận điểm chính (1 câu) & câu hỏi nghiên cứu', 'Define the key argument (1 sentence) & research question'), L('Viết báo → Dàn ý', 'Write → Outline')],
        ['3', L('Chọn tạp chí mục tiêu + 2 dự phòng; tải Guide for Authors', 'Pick target + 2 backup journals; get the Guide for Authors'), L('Đăng báo → Giai đoạn 1', 'Submit → Phase 1')],
        ['4', L('Đọc & tổng hợp tài liệu; lập ma trận tổng quan', 'Read & synthesize literature; literature matrix'), L('Đọc báo', 'Read')],
        ['5', L('Viết Phương pháp (phần dễ nhất – viết trước)', 'Write Methods (easiest – do it first)'), L('Viết báo', 'Write')],
        ['6', L('Phân tích dữ liệu, làm bảng/hình; viết Kết quả', 'Analyze data, make tables/figures; write Results'), L('Viết báo', 'Write')],
        ['7', L('Viết Introduction & Tổng quan', 'Write Introduction & Literature review'), L('Viết báo', 'Write')],
        ['8', L('Viết Thảo luận & Kết luận', 'Write Discussion & Conclusion'), L('Viết báo', 'Write')],
        ['9', L('Viết Abstract, Tiêu đề, Từ khóa, Highlights (viết sau cùng)', 'Write Abstract, Title, Keywords, Highlights (last)'), L('Viết báo', 'Write')],
        ['10', L('Sửa cấu trúc & câu chữ; nhờ đồng nghiệp/thầy hướng dẫn đọc', 'Revise structure & sentences; get feedback from supervisor'), L('Công cụ câu chữ', 'Text tools')],
        ['11', L('Định dạng theo tạp chí, tuyên bố, cover letter, kiểm tra trước khi nộp', 'Format, declarations, cover letter, pre-submission check'), L('Đăng báo', 'Submit')],
        ['12', L('Nộp bài! Bắt đầu bài tiếp theo trong lúc chờ', 'Submit! Start the next paper while waiting'), L('Đăng báo', 'Submit')],
      ].map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
    </table>
  </div>

  <div class="card">
    <h2>⚖️ ${L('Dùng AI đúng đạo đức khoa học', 'Using AI ethically')}</h2>
    <ul>
      <li>${L('AI <b>không phải tác giả</b>. Bạn chịu trách nhiệm toàn bộ nội dung; phải đọc, kiểm tra và viết lại bằng hiểu biết của mình.', 'AI is <b>not an author</b>. You are responsible for all content; read, verify and rewrite it.')}</li>
      <li>${L('<b>Không bịa dữ liệu, không bịa tài liệu tham khảo.</b> App được thiết lập để AI chỉ dùng dữ liệu và tài liệu bạn cung cấp và đánh dấu <code>[CẦN DỮ LIỆU]</code>, <code>[CẦN TRÍCH DẪN]</code> khi thiếu – hãy tự bổ sung.', '<b>Never fabricate data or references.</b> The AI is instructed to use only what you provide and to insert <code>[NEED DATA]</code>, <code>[CITATION NEEDED]</code> placeholders – fill them yourself.')}</li>
      <li>${L('Hầu hết nhà xuất bản (Elsevier, Springer Nature, IEEE, Wiley…) yêu cầu <b>khai báo việc dùng AI</b> khi viết – mục "Tuyên bố" sẽ soạn sẵn câu khai báo.', 'Most publishers require you to <b>disclose AI use</b> – the Declarations section drafts this statement.')}</li>
      <li>${L('Dữ liệu chưa công bố là tài sản của bạn: gói miễn phí của Gemini có thể dùng dữ liệu để cải thiện dịch vụ. Với dữ liệu nhạy cảm, hãy dùng gói trả phí hoặc Claude API (không dùng dữ liệu API để huấn luyện).', 'Unpublished data is valuable: the free Gemini tier may use inputs to improve services. For sensitive data use a paid tier or the Claude API (API data is not used for training).')}</li>
      <li>${L('Không tải lên bản thảo bạn đang phản biện cho tạp chí (bảo mật phản biện).', 'Never upload a manuscript you are reviewing for a journal (confidentiality).')}</li>
    </ul>
  </div>`;
}
