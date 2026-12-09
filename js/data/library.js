// Thư viện tài liệu gốc (thư mục Google Drive "Huong dan doc, viet và dang bao quoc te").
const D = (id) => `https://drive.google.com/file/d/${id}/view`;
export const DRIVE_FOLDER = 'https://drive.google.com/drive/folders/1xTnPifM8aRk_m8n0VUQQkt68aLjAY2Y1';

export const LIBRARY = [
  {
    group: 'read', title: 'How to Read a Paper – S. Keshav (ACM SIGCOMM CCR, 2007)', url: D('1Tup26KuB-MFgXCKnK9wmiRs_-LK7RXuU'),
    vi: 'Phương pháp đọc 3 lượt: Lượt 1 (5–10 phút) đọc tiêu đề, abstract, introduction, các tiêu đề mục, kết luận, lướt TLTK → trả lời 5C (Category, Context, Correctness, Contributions, Clarity). Lượt 2 (≤1 giờ) đọc kỹ, xem hình/bảng, đánh dấu TLTK cần đọc. Lượt 3 (1–5 giờ) "tái hiện" nghiên cứu để thấy điểm mạnh, yếu, giả định ngầm. Kèm cách làm tổng quan tài liệu.',
    en: 'Three-pass reading: pass 1 (5–10 min) title, abstract, intro, headings, conclusions, references → the 5 Cs; pass 2 (≤1 h) careful read, figures, mark references; pass 3 (1–5 h) virtually re-implement the work. Plus a literature-survey method.',
    used: { vi: 'Nền tảng của mục Đọc báo (3 chế độ Nhanh/Chuẩn/Sâu).', en: 'Basis of the Read module (Quick/Standard/Deep).' },
  },
  {
    group: 'write', title: 'Writing Your Journal Article in Twelve Weeks – W. L. Belcher (2nd ed., U. Chicago Press) – phần giới thiệu', url: D('14vAADOrFbxDvcwe5jEn6nHLZDCykYY43'),
    vi: 'Sổ tay 12 tuần: lập kế hoạch viết, viết đều mỗi ngày, xác định luận điểm (argument), chọn tạp chí, tổng quan tài liệu, củng cố cấu trúc, trình bày bằng chứng, mở đầu & kết luận, chỉnh sửa câu chữ, nộp bài. Nhấn mạnh việc sửa bài (revision) hơn viết mới.',
    en: 'A 12-week workbook: writing plan, daily writing, argument, journal choice, literature review, structure, evidence, opening & conclusion, sentence editing, submission. Revision-focused.',
    used: { vi: 'Lộ trình viết theo tuần trên Trang chủ.', en: 'The weekly writing roadmap on Home.' },
  },
  {
    group: 'write', title: 'How to Write a Lot – P. J. Silvia (APA)', url: D('1lwGESQKvZ0PrfEDuc9HrtbNFq3ZuZfNd'),
    vi: 'Viết nhiều nhờ LỊCH VIẾT cố định (không chờ cảm hứng), đặt mục tiêu cụ thể, theo dõi tiến độ, nhóm hỗ trợ viết. Bác bỏ các "ngụy biện" như "không có thời gian", "cần đọc thêm". Hướng dẫn viết bài báo thực nghiệm và trả lời phản biện.',
    en: 'Write a lot via a fixed writing SCHEDULE, concrete goals, progress tracking and writing groups; debunks excuses; covers empirical articles and handling reviews.',
    used: { vi: 'Gợi ý thói quen viết, cách xử lý phản biện.', en: 'Writing-habit tips and review handling.' },
  },
  {
    group: 'write', title: 'Writing Science – J. Schimel (Oxford UP)', url: D('1IgxoQWxq-_ylARr9Rv5Z3SC9zmEX82Lb'),
    vi: 'Bài báo khoa học là một CÂU CHUYỆN. Cấu trúc OCAR (Opening – Challenge – Action – Resolution), "LD-R", cấu trúc đoạn văn, câu, chọn từ, độ mạch lạc. Viết cho người đọc, không cho bản thân.',
    en: 'A paper is a STORY: OCAR (Opening–Challenge–Action–Resolution), paragraph and sentence structure, word choice, flow; write for the reader.',
    used: { vi: 'Mục Dàn ý & thông điệp chính (OCAR).', en: 'The Outline & key message section (OCAR).' },
  },
  {
    group: 'write', title: 'The Craft of Scientific Writing – M. Alley (Springer)', url: D('1lk47Rz7YZMtNU3AJRBVnq1CL8rAJ9q8d'),
    vi: 'Viết khoa học kỹ thuật: chính xác, rõ ràng, ngắn gọn, dễ theo dõi; cấu trúc bài theo người đọc; dùng hình minh họa hiệu quả; tránh mơ hồ và rườm rà.',
    en: 'Precision, clarity, concision, fluidity; structure for the audience; effective illustrations; avoid ambiguity and wordiness.',
    used: { vi: 'Quy tắc văn phong trong chỉ dẫn viết của AI.', en: 'Style rules in the AI writing instructions.' },
  },
  {
    group: 'write', title: 'Michael Alley – Scientific writing/presentations (tài liệu kèm)', url: D('18p8IFpjI50GAImBafTXHf-LxiuF65bnm'),
    vi: 'Tài liệu của M. Alley về viết và trình bày khoa học: câu chủ đề mạnh, tiêu đề dạng khẳng định, hình ảnh hỗ trợ thông điệp.',
    en: 'Alley material on scientific writing/presentation: strong topic sentences, assertion headings, visuals supporting the message.',
    used: { vi: 'Nguyên tắc câu chủ đề – mỗi đoạn một ý.', en: 'Topic-sentence principle – one idea per paragraph.' },
  },
  {
    group: 'write', title: 'The Craft of Research – Booth, Colomb, Williams (3rd ed.)', url: D('1NbftNPU4TFmi_7L_svozhPO3l4I51omi'),
    vi: 'Từ chủ đề → câu hỏi → vấn đề nghiên cứu ("I am studying X because I want to find out Y in order to help readers understand Z"); lập luận gồm Luận điểm (claim) – Lý do (reasons) – Bằng chứng (evidence) – Thừa nhận/phản bác – Bảo chứng (warrant); dùng nguồn tài liệu; viết mở đầu và kết luận.',
    en: 'Topic → question → problem ("I am studying X because… in order to…"); argument = claim, reasons, evidence, acknowledgment/response, warrant; using sources; introductions and conclusions.',
    used: { vi: 'Xác định vấn đề nghiên cứu, khoảng trống, cấu trúc lập luận.', en: 'Framing the problem, gap and argument.' },
  },
  {
    group: 'write', title: 'The Elements of Style – Strunk & White', url: D('1wl9tFSwfsh4aWI9ILYMoKOu5SHi65WqS'),
    vi: 'Quy tắc tiếng Anh kinh điển: "Omit needless words" (bỏ từ thừa), dùng thể chủ động, viết khẳng định, dùng danh từ/động từ cụ thể, giữ các từ liên quan gần nhau, mỗi đoạn một chủ đề.',
    en: 'Classic rules: omit needless words, active voice, positive form, concrete language, keep related words together, one topic per paragraph.',
    used: { vi: 'Công cụ "Cải thiện tiếng Anh", "Rút gọn".', en: 'The "Polish" and "Shorten" tools.' },
  },
  {
    group: 'write', title: 'Cómo escribir y publicar trabajos científicos – R. A. Day (bản tiếng Tây Ban Nha của "How to Write and Publish a Scientific Paper")', url: D('1boQk0oTtlfSHGKaBcUqmTj2lZnbiQIjl'),
    vi: 'Sách kinh điển về cấu trúc IMRaD: cách viết tiêu đề, tác giả, abstract, introduction, materials & methods, results, discussion, lời cảm ơn, trích dẫn; cách làm bảng/hình; quy trình nộp bài, làm việc với biên tập và reviewer; đạo đức xuất bản.',
    en: 'The classic IMRaD guide: title, authors, abstract, intro, methods, results, discussion, acknowledgments, references; tables/figures; submission, editors & reviewers; ethics.',
    used: { vi: 'Hướng dẫn cấu trúc từng phần trong mục Viết báo.', en: 'Per-section guidance in the Write module.' },
  },
  {
    group: 'write', title: 'IEEE Editorial Style Manual for Authors', url: D('16Sqlfvqiu_TlySjJJE32Rj0eHXXY0I9T'),
    vi: 'Quy chuẩn IEEE: trích dẫn dạng số [1], định dạng tài liệu tham khảo, viết tắt, đơn vị, phương trình, hình/bảng, tiêu đề mục, chữ hoa, dấu câu.',
    en: 'IEEE style: numbered citations [1], reference formats, abbreviations, units, equations, figures/tables, headings, capitalization, punctuation.',
    used: { vi: 'Kiểu trích dẫn IEEE trong mục Viết báo.', en: 'IEEE citation style in the Write module.' },
  },
  {
    group: 'submit', title: 'Understanding the Publishing Process – Elsevier (2018)', url: D('1Wifc0QBjvbIs6feeG9DfA94aN-oGQLAX'),
    vi: 'Tìm tạp chí phù hợp (Journal Finder, chỉ số CiteScore/IF/SNIP/SJR), Open Access vàng/xanh, chuẩn bị bản thảo (tiêu đề, tác giả, từ khóa, abstract, IMRaD), chất lượng ngôn ngữ, hình, dữ liệu nghiên cứu, đạo đức, SEO, nộp bài, phản biện, sau chấp nhận.',
    en: 'Journal finding (metrics), gold/green OA, manuscript prep, language, figures, research data, ethics, SEO, submission, peer review, post-acceptance.',
    used: { vi: 'Các bước 1–8 của mục Đăng báo.', en: 'Steps 1–8 of the Submit module.' },
  },
  {
    group: 'submit', title: 'How to get your research published and then noticed – Elsevier (2024)', url: D('18RjtNUtyDqGZZ3jt1kXBk5RhC7Eyp0CA'),
    vi: 'Khi nào và đăng gì, viết bài báo tốt, chọn tạp chí, Open Access, quy trình xuất bản, tận dụng phản biện, đạo đức; sau đăng: chia sẻ, tăng hiển thị, lay summary, mạng xã hội, truyền thông, theo dõi chỉ số.',
    en: 'When/what to publish, writing, journal choice, OA, process, peer review, ethics; then sharing, visibility, lay summaries, social media, metrics.',
    used: { vi: 'Bước "Lan tỏa & theo dõi tác động".', en: 'The "Promote & track impact" step.' },
  },
  {
    group: 'submit', title: 'Your Guide to Publishing Open Access with Elsevier', url: D('19Z7aFKCMDDZ8ECZSTttgs5Ckf6ljzM5o'),
    vi: 'Open Access là gì; khác biệt Gold OA (trả APC, truy cập ngay, giấy phép CC BY) và Green OA (tự lưu trữ, có thời gian cấm – embargo); giấy phép sử dụng; tài trợ APC.',
    en: 'What OA is; Gold (APC, immediate, CC BY) vs Green (self-archiving, embargo); licenses; APC funding.',
    used: { vi: 'Phần chọn hình thức xuất bản.', en: 'The publishing-model choice.' },
  },
  {
    group: 'submit', title: 'Instructions for Authors – Polymer Journal (Springer Nature, 2024)', url: D('1lcm7su2zUAKJmL2qYczhx-FuBQNQ6iFY'),
    vi: 'Ví dụ Guide for Authors thực tế: chính sách biên tập (desk reject, ≥2 reviewer), tác giả, xung đột lợi ích, đạo văn (CrossCheck), các loại bài và giới hạn từ/hình, cấu trúc bài, cover letter, hình (≥300 dpi), bảng, tài liệu bổ sung, graphical abstract, quy trình nộp 4 bước trên eJP, proofs 48 giờ, OA APC.',
    en: 'A real author guide: editorial policy, authorship, COI, plagiarism (CrossCheck), article types & limits, structure, cover letter, figures (≥300 dpi), tables, SI, graphical abstract, 4-step eJP submission, 48-h proofs, OA APC.',
    used: { vi: 'Ví dụ trong các bước Chuẩn bị và Nộp bài.', en: 'Examples in the Prepare and Submit steps.' },
  },
  {
    group: 'submit', title: 'Instructions for Authors – Oriental Pharmacy & Experimental Medicine (Springer)', url: D('1sMhwAzT_YTBfJ21udY1mkHfNaRbe06Ax'),
    vi: 'Hướng dẫn Springer điển hình: trang tiêu đề, abstract 150–250 từ, định dạng văn bản, tiêu đề tối đa 3 cấp, trích dẫn tên–năm, hướng dẫn hình (line art ≥1200 dpi, halftone ≥300 dpi, combination ≥600 dpi), tài liệu bổ sung, trách nhiệm đạo đức, tuyên bố xung đột lợi ích, sau chấp nhận.',
    en: 'Typical Springer guide: title page, 150–250-word abstract, formatting, 3 heading levels, author–year citations, artwork rules, ESM, ethics, COI, after acceptance.',
    used: { vi: 'Danh mục kiểm tra định dạng hình và đạo đức.', en: 'Figure-format and ethics checklist.' },
  },
  {
    group: 'submit', title: 'Author Guide – Advances in Atmospheric Sciences (ScholarOne)', url: D('1SuLf2dY8WEGMjm2mNrIeIGacjgiXvZcp'),
    vi: 'Ví dụ tạp chí dùng ScholarOne: bài ≤ 6.000 từ, ≤ 10 hình/bảng, ≤ 50 TLTK, abstract ≤ 250 từ không trích dẫn, 4–6 từ khóa, đánh số tiêu đề 1/1.1/1.1.1, trích dẫn tên–năm, chính sách dữ liệu, bản quyền, COPE.',
    en: 'ScholarOne journal example: ≤6,000 words, ≤10 display items, ≤50 refs, ≤250-word abstract, 4–6 keywords, numbered headings, author–year style, data policy, copyright, COPE.',
    used: { vi: 'Ví dụ giới hạn bài báo.', en: 'Example of article limits.' },
  },
  {
    group: 'submit', title: 'Springer Nature LaTeX authoring template – User Manual (2026)', url: D('1-t3FUGV-_TUUATew4BWxEBsmLZEUg8BH'),
    vi: 'Hướng dẫn dùng template LaTeX của Springer Nature: tùy chọn kiểu trích dẫn, preamble, tiêu đề, tác giả, abstract, các mục, hình, bảng, phương trình, thuật toán, tài liệu tham khảo (BibTeX), tuyên bố.',
    en: 'Springer Nature LaTeX template manual: reference style options, preamble, front matter, sections, figures, tables, equations, algorithms, BibTeX, declarations.',
    used: { vi: 'Dành cho NCS soạn bằng LaTeX/Overleaf.', en: 'For LaTeX/Overleaf users.' },
  },
];
