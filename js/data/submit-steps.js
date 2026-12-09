// Quy trình đăng báo quốc tế chi tiết – song ngữ.
// Tổng hợp từ: Elsevier "Understanding the Publishing Process" & "How to get published and then noticed",
// Springer/Nature Instructions for Authors, Belcher "Writing Your Journal Article in Twelve Weeks", Open Access brochure.
const I = (vi, en, dvi = '', den = '') => ({ vi, en, d: { vi: dvi, en: den } });

export const SUBMIT_PHASES = [
  {
    id: 'journal', icon: '🎯',
    title: { vi: 'Chọn tạp chí mục tiêu (trước khi viết)', en: 'Choose the target journal (before writing)' },
    intro: {
      vi: 'Chọn tạp chí TRƯỚC khi viết để viết đúng phạm vi, độ dài, cấu trúc và kiểu trích dẫn. Bài đầu tiên nên chọn tạp chí vừa sức (Q2–Q3) có phạm vi khớp sát.',
      en: 'Pick the journal BEFORE writing so you match its scope, length, structure and citation style. For a first paper, choose a realistic (Q2–Q3) journal with a close scope fit.',
    },
    items: [
      I('Liệt kê 5–10 tạp chí nơi các tài liệu tham khảo chính của bạn đã đăng', 'List 5–10 journals where your key references were published', 'Mở danh mục tài liệu tham khảo, đếm tạp chí xuất hiện nhiều nhất – đó là "cộng đồng" của bạn.', 'Count which journals appear most in your reference list – that is your community.'),
      I('Dùng công cụ gợi ý tạp chí: Elsevier Journal Finder, Springer Journal Suggester, Wiley Journal Finder, T&F Journal Suggester, IEEE Publication Recommender', 'Use journal finders: Elsevier, Springer, Wiley, T&F, IEEE', 'Dán tiêu đề + abstract dự kiến vào công cụ → nhận danh sách tạp chí phù hợp.', 'Paste your draft title + abstract to get matching journals.'),
      I('Đọc kỹ "Aims & Scope" của từng tạp chí', 'Read each journal\'s Aims & Scope carefully', 'Lý do bị từ chối ngay (desk reject) phổ biến nhất là "out of scope".', 'The most common desk-rejection reason is "out of scope".'),
      I('Kiểm tra chỉ mục: Web of Science Master Journal List và Scopus Sources; xem hạng Q trên SCImago (SJR)', 'Verify indexing: WoS Master Journal List, Scopus Sources; quartile on SCImago (SJR)', 'Ghi lại: Scopus/WoS? Quartile? Đối chiếu với yêu cầu của trường/HĐ chức danh GS.', 'Record indexing & quartile; compare with your university/promotion requirements.'),
      I('So sánh chỉ số: Impact Factor, CiteScore, SJR, SNIP – không nhìn một chỉ số duy nhất', 'Compare metrics: IF, CiteScore, SJR, SNIP – never just one', 'CiteScore/SJR/SNIP miễn phí trên Scopus; IF trên Journal Citation Reports.', 'CiteScore/SJR/SNIP are free on Scopus; IF on Journal Citation Reports.'),
      I('Xem thời gian phản biện, thời gian xuất bản, tỷ lệ chấp nhận (Journal Insights trên trang tạp chí)', 'Check review time, publication time, acceptance rate (Journal Insights)', '', ''),
      I('Xác định hình thức: Subscription (miễn phí cho tác giả) hay Open Access (Gold – trả phí APC; Green – tự lưu trữ)', 'Decide: subscription (free to author) vs Open Access (Gold – APC; Green – self-archiving)', 'APC có thể 1.000–4.000 USD. Kiểm tra trường/quỹ có tài trợ hoặc thỏa thuận "read & publish" không.', 'APCs can be USD 1,000–4,000. Check institutional funding or read-&-publish agreements.'),
      I('Loại trừ tạp chí săn mồi (predatory) và tạp chí bị "hijacked"', 'Exclude predatory and hijacked journals', 'Dấu hiệu: email mời viết bài tràn lan, hứa đăng trong vài ngày, phí cao bất thường, website kém, ban biên tập mập mờ, không có trong Scopus/WoS hoặc bị loại khỏi danh sách. Luôn truy cập tạp chí từ link trên Scopus/WoS, không từ email.', 'Red flags: spam invitations, publication in days, odd fees, poor website, unclear editorial board, not (or no longer) indexed. Always reach the journal via Scopus/WoS links, not emails.'),
      I('Chọn 1 tạp chí chính + 2 tạp chí dự phòng (theo thứ tự)', 'Pick 1 main + 2 backup journals (ranked)', 'Nếu bị từ chối, bạn chuyển ngay sang tạp chí tiếp theo.', 'If rejected, move straight to the next one.'),
      I('Tải "Guide for Authors" và template (Word/LaTeX) của tạp chí chính', 'Download the Guide for Authors and the Word/LaTeX template', 'Dán nội dung Guide for Authors vào mục "Yêu cầu tạp chí" trong phần Viết báo để AI viết đúng chuẩn.', 'Paste the guide into "Journal requirements" in the Write module so the AI follows it.'),
    ],
    mistakes: {
      vi: ['Chọn tạp chí chỉ vì Impact Factor cao mà không khớp phạm vi', 'Nộp vào tạp chí săn mồi vì được mời qua email', 'Nộp cùng lúc nhiều tạp chí (vi phạm đạo đức – nộp trùng)'],
      en: ['Choosing only by high IF without scope fit', 'Submitting to a predatory journal after an email invitation', 'Simultaneous submission to several journals (misconduct)'],
    },
  },
  {
    id: 'prepare', icon: '🧾',
    title: { vi: 'Hoàn thiện bản thảo theo Guide for Authors', en: 'Finalize the manuscript per the Guide for Authors' },
    intro: {
      vi: 'Mỗi tạp chí có yêu cầu riêng. Bản thảo không đúng định dạng thường bị trả lại (technical check) trước khi tới biên tập viên.',
      en: 'Each journal has its own rules. Badly formatted manuscripts are returned at technical check before reaching the editor.',
    },
    items: [
      I('Đúng loại bài & giới hạn: số từ (vd. ≤ 5.000–8.000), số hình/bảng (vd. ≤ 10–12), số tài liệu tham khảo', 'Right article type & limits: words, figures/tables, references', 'Ví dụ Polymer Journal: Original Article ≤ 5.000 từ, ≤ 12 hình/bảng, abstract ≤ 200 từ, 2–7 từ khóa.', 'E.g. Polymer Journal: Original Article ≤ 5,000 words, ≤ 12 display items, abstract ≤ 200 words, 2–7 keywords.'),
      I('Trang tiêu đề: tiêu đề, họ tên đầy đủ các tác giả, đơn vị (affiliation), email tác giả liên hệ, ORCID', 'Title page: title, full author names, affiliations, corresponding email, ORCID', 'Thống nhất cách viết tên tiếng Việt (vd. "Nguyen Van A") trong mọi bài để dễ tra cứu.', 'Use one consistent spelling of your name across all papers.'),
      I('Abstract đúng số từ, không trích dẫn, không viết tắt chưa định nghĩa; Keywords đúng số lượng', 'Abstract within limit, no citations/undefined abbreviations; correct keyword count', '', ''),
      I('Cấu trúc IMRaD: Introduction – Methods – Results – Discussion – Conclusion (hoặc theo tạp chí)', 'IMRaD structure (or the journal\'s required structure)', '', ''),
      I('Đánh số tiêu đề, đánh số trang, đánh số dòng (line numbers), giãn dòng đôi nếu yêu cầu', 'Numbered headings, page numbers, line numbers, double spacing if required', 'Line numbers giúp reviewer chỉ ra vị trí góp ý – nhiều tạp chí bắt buộc.', 'Line numbers help reviewers point to locations – often mandatory.'),
      I('Trích dẫn & danh mục TLTK đúng kiểu (APA / IEEE / Vancouver / Harvard…), khớp 100% giữa trong bài và danh mục', 'Citations & references in the right style, 100% matched in-text vs list', 'Dùng Zotero/Mendeley/EndNote. Kiểm tra DOI từng tài liệu. Không trích dẫn tài liệu chưa đọc.', 'Use a reference manager; check every DOI; never cite what you have not read.'),
      I('Hình: độ phân giải ≥ 300 dpi (ảnh), ≥ 600 dpi (kết hợp), ≥ 1000–1200 dpi (đường nét); font Arial/Helvetica 8–12 pt; mỗi hình 1 tệp riêng (TIFF/EPS/PDF)', 'Figures: ≥300 dpi photos, ≥600 combo, ≥1000–1200 line art; Arial 8–12 pt; separate files', 'Đặt tên tệp "Fig1.tif". Không đặt tiêu đề trong hình. Dùng ký hiệu/mẫu nét cho người mù màu.', 'Name files "Fig1.tif". No titles inside images. Use patterns for colour-blind readers.'),
      I('Chú thích hình/bảng tự giải thích được; bảng có tiêu đề phía trên, chú thích phía dưới; không trùng lặp dữ liệu giữa bảng và hình', 'Self-explanatory captions; table titles above, notes below; no duplicate data in table & figure', '', ''),
      I('Đơn vị SI, ký hiệu toán học chuẩn (biến in nghiêng, vectơ in đậm), dùng Equation Editor/MathType', 'SI units, standard math notation, use an equation editor', '', ''),
      I('Các tuyên bố bắt buộc: Funding, Conflict of interest, CRediT, Data availability, Ethics/consent, AI-use', 'Required statements: funding, COI, CRediT, data availability, ethics/consent, AI use', 'Dùng mục "Lời cảm ơn & Tuyên bố" trong phần Viết báo để soạn nhanh.', 'Use the "Declarations" section in the Write module.'),
      I('Xin phép bản quyền nếu dùng lại hình/bảng đã xuất bản', 'Obtain permission for reused published figures/tables', '', ''),
      I('Kiểm tra đạo văn/tương đồng (iThenticate/Turnitin nếu trường có); tự viết lại phần trùng', 'Run a similarity check (iThenticate/Turnitin) and rewrite overlapping text', 'Tạp chí dùng Crossref Similarity Check. Tỷ lệ trùng cao (đặc biệt ở Introduction/Discussion) → bị loại.', 'Journals use Crossref Similarity Check; high overlap leads to rejection.'),
      I('Chỉnh sửa tiếng Anh: nhờ đồng nghiệp bản ngữ hoặc dịch vụ hiệu đính; dùng công cụ "Cải thiện tiếng Anh" của app', 'Language editing: native colleague or editing service; use the app\'s polishing tool', 'Lỗi ngôn ngữ là lý do phổ biến khiến reviewer đánh giá thấp.', 'Poor English is a frequent reason for negative reviews.'),
      I('Ẩn danh bản thảo nếu tạp chí phản biện kín hai chiều (double-blind): bỏ tên, đơn vị, tự trích dẫn dạng "Author, 2023"', 'Anonymize for double-blind review', '', ''),
      I('Chạy "Kiểm tra trước khi nộp" (tab Công cụ AI) để đối chiếu bản thảo với Guide for Authors', 'Run the "Pre-submission check" (AI tools tab)', '', ''),
    ],
    mistakes: {
      vi: ['Bỏ qua Guide for Authors, dùng định dạng của tạp chí khác', 'Hình mờ, chữ trong hình quá nhỏ', 'Danh mục TLTK lệch với trích dẫn trong bài'],
      en: ['Ignoring the guide / using another journal\'s format', 'Blurry figures, tiny figure text', 'Reference list not matching in-text citations'],
    },
  },
  {
    id: 'package', icon: '📦',
    title: { vi: 'Chuẩn bị bộ hồ sơ nộp bài', en: 'Prepare the submission package' },
    intro: {
      vi: 'Chuẩn bị đầy đủ TẤT CẢ tệp và thông tin trước khi đăng nhập hệ thống – quá trình nộp có thể mất 1–2 giờ.',
      en: 'Gather ALL files and information before logging in – submission can take 1–2 hours.',
    },
    items: [
      I('Cover letter (thư gửi Tổng biên tập) – 1 trang', 'Cover letter – one page', 'Soạn bằng mục "Cover letter" trong phần Viết báo.', 'Draft it with the "Cover letter" section in the Write module.'),
      I('Tệp bản thảo chính (Word .docx hoặc LaTeX + PDF)', 'Main manuscript file (Word or LaTeX + PDF)', '', ''),
      I('Trang tiêu đề riêng (title page) nếu phản biện kín', 'Separate title page if blind review', '', ''),
      I('Các tệp hình (Fig1, Fig2…) và bảng (nếu yêu cầu tách riêng)', 'Figure files and table files (if separate)', '', ''),
      I('Highlights (3–5 gạch đầu dòng, mỗi dòng ≤ 85 ký tự) và Graphical abstract (nếu có)', 'Highlights (3–5 bullets ≤85 chars) and graphical abstract (if required)', '', ''),
      I('Tài liệu bổ sung (Supplementary material): dữ liệu, mã nguồn, bảng lớn – kèm chú thích', 'Supplementary material with captions', '', ''),
      I('Thông tin TẤT CẢ đồng tác giả: họ tên, email, đơn vị, quốc gia, ORCID', 'All co-authors\' names, emails, affiliations, countries, ORCID', 'Hệ thống sẽ gửi email xác nhận cho từng đồng tác giả.', 'The system emails each co-author for confirmation.'),
      I('Sự đồng ý của tất cả đồng tác giả về nội dung và thứ tự tác giả', 'Agreement of all co-authors on content and author order', 'Thay đổi tác giả sau khi nộp rất khó (cần thư ký tên của tất cả tác giả).', 'Author changes after submission require signed letters from everyone.'),
      I('Danh sách 3–5 reviewer đề xuất (tên, đơn vị, email, chuyên môn) – không cùng đơn vị, không đồng tác giả gần đây', 'List of 3–5 suggested reviewers without conflicts', 'Chọn tác giả của các bài bạn trích dẫn nhiều, ở nước khác.', 'Pick authors you cite, from other countries/institutions.'),
      I('Mã số tài trợ (grant number), phê duyệt đạo đức (nếu nghiên cứu trên người/động vật)', 'Grant numbers; ethics approval (human/animal studies)', '', ''),
      I('Tài khoản ORCID (miễn phí tại orcid.org) liên kết với hồ sơ', 'ORCID account (free at orcid.org)', '', ''),
    ],
    mistakes: {
      vi: ['Quên xin ý kiến đồng tác giả', 'Đề xuất reviewer có xung đột lợi ích (bạn bè, đồng nghiệp cùng đơn vị)'],
      en: ['Not getting co-author approval', 'Suggesting conflicted reviewers (friends, same institution)'],
    },
  },
  {
    id: 'submit', icon: '🚀',
    title: { vi: 'Nộp bài trên hệ thống trực tuyến', en: 'Submit through the online system' },
    intro: {
      vi: 'Phần lớn tạp chí dùng Editorial Manager (Elsevier, Springer), ScholarOne Manuscripts (Wiley, T&F, IEEE…) hoặc hệ thống riêng (eJP, SNAPP). Các bước tương tự nhau:',
      en: 'Most journals use Editorial Manager, ScholarOne Manuscripts or their own systems (eJP, SNAPP). Steps are similar:',
    },
    items: [
      I('Vào trang tạp chí → "Submit your article" → tạo tài khoản (Register) bằng email cơ quan, đăng nhập vai trò "Author"', 'Journal homepage → "Submit your article" → register with institutional email, log in as Author', '', ''),
      I('Chọn "Submit New Manuscript" và chọn loại bài (Article Type)', 'Choose "Submit New Manuscript" and the article type', '', ''),
      I('Nhập tiêu đề, abstract, từ khóa, chọn lĩnh vực/phân loại (classification)', 'Enter title, abstract, keywords, subject classification', 'Sao chép từ bản thảo; kiểm tra ký tự đặc biệt sau khi dán.', 'Copy-paste from the manuscript; check special characters.'),
      I('Thêm đồng tác giả theo đúng thứ tự, chỉ định tác giả liên hệ (corresponding author)', 'Add co-authors in order; set the corresponding author', '', ''),
      I('Tải lên các tệp, gắn đúng loại tệp (Manuscript, Figure, Table, Cover letter, Supplementary…)', 'Upload files with the correct item type', '', ''),
      I('Trả lời các câu hỏi bắt buộc: tài trợ, xung đột lợi ích, đạo đức, dữ liệu, đã nộp nơi khác chưa, preprint', 'Answer mandatory questions: funding, COI, ethics, data, prior submission, preprint', '', ''),
      I('Nhập reviewer đề xuất / reviewer cần tránh (nếu có)', 'Enter suggested / opposed reviewers', '', ''),
      I('Hệ thống tạo bản PDF tổng hợp → TẢI VỀ và kiểm tra kỹ từng trang (hình, bảng, ký hiệu)', 'System builds a merged PDF → DOWNLOAD and check every page', 'Bài chỉ được nộp khi bạn bấm "Approve Submission/Submit" sau khi xem PDF.', 'Submission is complete only after you approve the PDF.'),
      I('Bấm "Approve / Submit"; lưu email xác nhận và Mã bản thảo (Manuscript ID)', 'Click Approve/Submit; save the confirmation email and Manuscript ID', '', ''),
      I('Ghi lại vào bảng theo dõi: tạp chí, ngày nộp, mã bài, trạng thái', 'Log it in your tracker: journal, date, ID, status', '', ''),
    ],
    mistakes: {
      vi: ['Không kiểm tra PDF tổng hợp – hình bị lỗi font hoặc thiếu', 'Quên bấm Approve, bài nằm ở trạng thái "Incomplete"'],
      en: ['Not checking the built PDF – broken fonts or missing figures', 'Forgetting to approve; manuscript stays "Incomplete"'],
    },
  },
  {
    id: 'review', icon: '⏳',
    title: { vi: 'Theo dõi quá trình phản biện', en: 'Track the peer-review process' },
    intro: {
      vi: 'Quy trình: Technical check → Biên tập viên (Editor) đánh giá sơ bộ (có thể desk reject trong 1–4 tuần) → Mời reviewer (thường 2–3 người) → Phản biện (1–4 tháng) → Quyết định.',
      en: 'Flow: technical check → editor screening (possible desk reject in 1–4 weeks) → reviewer invitations (usually 2–3) → review (1–4 months) → decision.',
    },
    items: [
      I('Hiểu ý nghĩa trạng thái: "Submitted to Journal" – đã nộp; "With Editor" – BTV đang xem; "Under Review / Reviewer(s) invited" – đang mời/đang phản biện', 'Statuses: Submitted; With Editor; Under Review / Reviewers invited', '', ''),
      I('"Required Reviews Completed" – đủ ý kiến phản biện; "Decision in Process" – BTV đang ra quyết định', '"Required Reviews Completed"; "Decision in Process"', '', ''),
      I('Kiên nhẫn: chỉ hỏi tình trạng khi quá thời gian trung bình của tạp chí (thường > 3 tháng)', 'Be patient: inquire only after the journal\'s typical time (often > 3 months)', 'Dùng mẫu email "Hỏi tình trạng bài" trong tab Mẫu email.', 'Use the "status inquiry" email template.'),
      I('Trong lúc chờ: KHÔNG nộp bài này nơi khác; tiếp tục viết bài tiếp theo', 'While waiting: do NOT submit elsewhere; start your next paper', '', ''),
    ],
    mistakes: {
      vi: ['Gửi email hối thúc quá sớm', 'Rút bài để nộp nơi khác mà không thông báo'],
      en: ['Chasing the editor too early', 'Submitting elsewhere without formally withdrawing'],
    },
  },
  {
    id: 'revise', icon: '✍️',
    title: { vi: 'Nhận quyết định & trả lời phản biện', en: 'Decision & responding to reviewers' },
    intro: {
      vi: 'Các quyết định: Accept (hiếm ngay lần đầu) · Minor revision · Major revision · Reject & resubmit · Reject. "Major revision" là tin TỐT – bài có cơ hội cao nếu sửa nghiêm túc.',
      en: 'Decisions: Accept (rare first time) · Minor revision · Major revision · Reject & resubmit · Reject. "Major revision" is GOOD news if you revise seriously.',
    },
    items: [
      I('Đọc thư quyết định, để 1–2 ngày cho bình tĩnh rồi đọc lại', 'Read the decision letter, wait 1–2 days, then reread calmly', '', ''),
      I('Ghi hạn nộp bản sửa (thường 2–8 tuần); xin gia hạn sớm nếu cần', 'Note the revision deadline (often 2–8 weeks); ask early for an extension if needed', '', ''),
      I('Chép từng ý kiến vào bảng, phân loại: lớn / nhỏ / biên tập; đồng ý / đồng ý một phần / không đồng ý', 'Put every comment in a table; classify major/minor/editorial and agree/partly/disagree', 'Dùng công cụ "Trả lời phản biện" (tab Công cụ AI) để AI phân tích và lập kế hoạch.', 'Use the "Response to reviewers" AI tool to analyze and plan.'),
      I('Thực hiện chỉnh sửa thực sự trong bản thảo (phân tích bổ sung, làm rõ phương pháp, thêm trích dẫn…)', 'Make the real changes (extra analyses, clarifications, citations…)', '', ''),
      I('Viết thư trả lời từng điểm (point-by-point): cảm ơn → trả lời → nêu rõ sửa gì, ở đâu (trang/dòng) → trích đoạn đã sửa', 'Write a point-by-point response: thank → answer → what changed & where → quote revised text', 'Trả lời MỌI ý kiến, kể cả ý kiến nhỏ. Lịch sự khi không đồng ý, có bằng chứng.', 'Answer EVERY comment. Disagree politely with evidence.'),
      I('Đánh dấu thay đổi trong bản thảo (Track changes hoặc tô màu) + bản sạch (clean)', 'Mark changes (track changes or highlight) + a clean version', '', ''),
      I('Đồng tác giả đọc lại thư trả lời và bản sửa', 'Co-authors review the response and revision', '', ''),
    ],
    mistakes: {
      vi: ['Tranh cãi gay gắt với reviewer', 'Nói "đã sửa" nhưng không sửa', 'Bỏ sót ý kiến'],
      en: ['Arguing aggressively', 'Claiming changes that were not made', 'Skipping comments'],
    },
  },
  {
    id: 'resubmit', icon: '🔁',
    title: { vi: 'Nộp lại bản sửa (Revision)', en: 'Submit the revision' },
    intro: { vi: 'Nộp trong mục "Submissions Needing Revision" – KHÔNG tạo bài mới.', en: 'Use "Submissions Needing Revision" – do NOT create a new submission.' },
    items: [
      I('Vào "Submissions Needing Revision" → "Revise"', 'Go to "Submissions Needing Revision" → "Revise"', '', ''),
      I('Tải lên: Response to Reviewers, bản có đánh dấu thay đổi, bản sạch, hình/bảng cập nhật (tệp riêng)', 'Upload: response letter, marked-up version, clean version, updated figure files', '', ''),
      I('Cập nhật thông tin nếu thay đổi (abstract, từ khóa…), duyệt PDF và nộp trước hạn', 'Update metadata if changed, approve PDF, submit before the deadline', '', ''),
      I('Có thể có vòng phản biện thứ 2: lặp lại quy trình trả lời', 'There may be a second round: repeat the response process', '', ''),
    ],
    mistakes: { vi: ['Nộp thành bài mới thay vì bản sửa', 'Quá hạn mà không xin gia hạn'], en: ['Submitting as a new manuscript', 'Missing the deadline without asking for extension'] },
  },
  {
    id: 'accepted', icon: '🎉',
    title: { vi: 'Sau khi được chấp nhận', en: 'After acceptance' },
    intro: { vi: 'Chúc mừng! Vẫn còn vài bước quan trọng.', en: 'Congratulations! A few important steps remain.' },
    items: [
      I('Ký thỏa thuận bản quyền/giấy phép (Copyright transfer hoặc License to Publish; Open Access dùng CC BY)', 'Sign the copyright transfer / license to publish (OA uses CC BY)', '', ''),
      I('Chọn Open Access (nếu muốn) và thanh toán APC theo hóa đơn', 'Choose open access (optional) and pay the APC invoice', '', ''),
      I('Kiểm tra bản in thử (Proofs) trong 48–72 giờ: chỉ sửa lỗi sắp chữ, tên, số liệu; trả lời các câu hỏi của biên tập (author queries)', 'Check proofs within 48–72 h: only typesetting errors; answer author queries', 'Không được thay đổi lớn nội dung ở bước này.', 'No major content changes allowed.'),
      I('Bài được đăng trực tuyến (Online First / Article in Press) và có DOI – có thể trích dẫn ngay', 'Published online first with a DOI – citable immediately', '', ''),
      I('Cập nhật ORCID, Google Scholar, ResearchGate, hồ sơ trường', 'Update ORCID, Google Scholar, ResearchGate, institutional profile', '', ''),
    ],
    mistakes: { vi: ['Bỏ lỡ hạn trả proofs'], en: ['Missing the proof deadline'] },
  },
  {
    id: 'rejected', icon: '🔄',
    title: { vi: 'Nếu bị từ chối', en: 'If rejected' },
    intro: { vi: 'Bị từ chối là chuyện bình thường – kể cả nhà khoa học hàng đầu. Hãy biến nó thành cơ hội cải thiện.', en: 'Rejection is normal – even for top scientists. Use it to improve.' },
    items: [
      I('Phân loại: Desk reject (không qua phản biện – thường do phạm vi/chất lượng/định dạng) hay Reject sau phản biện', 'Classify: desk reject (scope/quality/format) vs reject after review', '', ''),
      I('Tận dụng góp ý của reviewer để sửa bài trước khi gửi tạp chí dự phòng', 'Use reviewer comments to improve before the backup journal', '', ''),
      I('Định dạng lại hoàn toàn theo Guide for Authors của tạp chí mới, viết cover letter mới', 'Reformat fully for the new journal; write a new cover letter', '', ''),
      I('Chỉ khiếu nại (appeal) khi có sai sót rõ ràng về mặt khoa học trong đánh giá', 'Appeal only when there is a clear factual error in the review', '', ''),
      I('Xem xét "Transfer" – một số nhà xuất bản đề nghị chuyển bài sang tạp chí khác cùng hệ thống', 'Consider transfer offers to sister journals', '', ''),
    ],
    mistakes: { vi: ['Nộp lại ngay nơi khác mà không sửa gì'], en: ['Resubmitting elsewhere without any changes'] },
  },
  {
    id: 'promote', icon: '📣',
    title: { vi: 'Lan tỏa & theo dõi tác động', en: 'Promote & track impact' },
    intro: { vi: 'Bài báo được đọc và trích dẫn nhiều hơn khi bạn chủ động chia sẻ.', en: 'Papers get read and cited more when you share them actively.' },
    items: [
      I('Chia sẻ link miễn phí (vd. Elsevier Share Link 50 ngày) qua email, mạng xã hội học thuật', 'Share the free access link (e.g. Elsevier Share Link) via email & academic social media', '', ''),
      I('Viết tóm tắt dễ hiểu (lay summary), đăng LinkedIn/X/Facebook nhóm chuyên môn', 'Write a lay summary; post on LinkedIn/X/professional groups', '', ''),
      I('Tự lưu trữ (Green OA) bản được chấp nhận trên kho của trường theo chính sách tạp chí', 'Self-archive the accepted manuscript per journal policy', '', ''),
      I('Trình bày tại hội thảo, seminar khoa', 'Present at conferences and department seminars', '', ''),
      I('Theo dõi trích dẫn & chỉ số (Google Scholar, Scopus, Altmetric, PlumX)', 'Track citations & metrics (Scholar, Scopus, Altmetric, PlumX)', '', ''),
    ],
    mistakes: { vi: ['Đăng bản PDF của nhà xuất bản lên mạng trái quy định bản quyền'], en: ['Posting the publisher PDF in breach of copyright'] },
  },
];

export const DECISIONS = [
  { k: 'Accept', vi: 'Chấp nhận – chuyển sang sản xuất (proofs).', en: 'Accepted – moves to production (proofs).' },
  { k: 'Minor revision', vi: 'Sửa nhỏ – gần như chắc chắn được nhận nếu sửa đủ. Hạn thường 2–4 tuần.', en: 'Small fixes – very likely accepted if done. Usually 2–4 weeks.' },
  { k: 'Major revision', vi: 'Sửa lớn – cần phân tích/viết lại đáng kể; sẽ phản biện lại. Hạn 4–8 tuần. Cơ hội tốt!', en: 'Substantial changes; re-reviewed. 4–8 weeks. A good chance!' },
  { k: 'Reject & resubmit', vi: 'Từ chối nhưng khuyến khích nộp lại như bài mới sau khi sửa nhiều.', en: 'Rejected but encouraged to resubmit as a new manuscript after major work.' },
  { k: 'Reject', vi: 'Từ chối – sửa theo góp ý rồi chuyển sang tạp chí dự phòng.', en: 'Rejected – revise using comments and go to the backup journal.' },
  { k: 'Desk reject', vi: 'Từ chối không qua phản biện – thường do sai phạm vi, chất lượng/ngôn ngữ, định dạng.', en: 'Rejected without review – scope, quality/language, or format issues.' },
];

export const STATUSES = [
  { k: 'Submitted to Journal', vi: 'Đã nộp, chờ kiểm tra kỹ thuật', en: 'Submitted, awaiting technical check' },
  { k: 'Sent Back to Author / Incomplete', vi: 'Bị trả lại để sửa định dạng/thiếu tệp – sửa và nộp lại ngay', en: 'Returned for format/missing files – fix and resubmit' },
  { k: 'With Editor', vi: 'Biên tập viên đang đánh giá sơ bộ hoặc tìm reviewer', en: 'Editor screening or finding reviewers' },
  { k: 'Reviewer(s) Invited / Under Review', vi: 'Đang mời reviewer / đang được phản biện', en: 'Reviewers invited / under review' },
  { k: 'Required Reviews Completed', vi: 'Đã đủ ý kiến phản biện', en: 'Enough reviews received' },
  { k: 'Decision in Process', vi: 'Biên tập viên đang ra quyết định', en: 'Editor is making the decision' },
  { k: 'Revise / Revision Required', vi: 'Có quyết định yêu cầu sửa', en: 'Revision requested' },
  { k: 'Accepted / In Production', vi: 'Được chấp nhận / đang dàn trang', en: 'Accepted / in production' },
];
