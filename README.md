# 🎓 PhD Paper Assistant – Trợ lý Đọc · Viết · Đăng báo quốc tế

Web app **miễn phí, mã nguồn mở** hỗ trợ nghiên cứu sinh (NCS) Việt Nam **đọc, viết và đăng bài báo khoa học quốc tế**. Giao diện song ngữ **Tiếng Việt / English** (nút VI/EN ở góc phải).

App chạy hoàn toàn trên trình duyệt (host miễn phí bằng GitHub Pages). AI dùng khóa API của chính bạn:
**Google Gemini (có gói miễn phí)** hoặc **Anthropic Claude** (trả phí theo lượng dùng).

---

## ✨ Chức năng

### 📖 1. Đọc báo
- **Tải PDF/Word bài báo lên → AI phân tích bằng tiếng Việt** theo phương pháp đọc 3 lượt của S. Keshav:
  - Thông tin bài báo, **cốt lõi trong 3 câu**, 5C (Category, Context, Correctness, Contributions, Clarity)
  - Vấn đề, **khoảng trống nghiên cứu**, câu hỏi nghiên cứu, đóng góp
  - **Phân tích TỪNG PHẦN** (Abstract, Introduction, Methods, Results, Discussion, Conclusion…): nội dung chính + cách tác giả viết để học theo
  - Tóm tắt phương pháp, kết quả chính (có số liệu), hình/bảng quan trọng, điểm mạnh – hạn chế, hướng nghiên cứu tiếp
  - **Liên hệ với đề tài của bạn**, bảng **thuật ngữ Anh – Việt**, **câu mẫu học thuật**, trích dẫn APA/IEEE…
- 3 mức đọc: **Nhanh** (lượt 1) · **Chuẩn** (lượt 2) · **Sâu** (lượt 3 – phản biện như reviewer)
- **Hỏi đáp trực tiếp** với bài báo
- **So sánh nhiều bài** → ma trận tổng quan, nhóm chủ đề, khoảng trống nghiên cứu, gợi ý câu hỏi nghiên cứu, đoạn tổng quan mẫu
- Lưu lịch sử các bài đã phân tích

### ✍️ 2. Viết báo
1. Nhập **tên đề tài**, lĩnh vực, loại bài, tạp chí mục tiêu, kiểu trích dẫn, yêu cầu của tạp chí
2. Nhập **câu hỏi nghiên cứu, điểm mới, phương pháp, dữ liệu thực nghiệm** (dán bảng Excel/CSV hoặc tải tệp) – có thể ghi chú bằng tiếng Việt
3. **Tải các bài báo tham khảo** (PDF/DOCX) – AI chỉ được trích dẫn những tài liệu này
4. Bấm **"AI viết"** cho từng phần – mỗi phần có hướng dẫn cấu trúc từng đoạn:
   Dàn ý & thông điệp (OCAR) · Tiêu đề · Abstract & Keywords & Highlights · Introduction (mô hình CARS) · Literature review · Methods · Results (kèm bảng & chú thích hình) · Discussion · Conclusion · Tuyên bố (Funding, COI, CRediT, Data availability, AI-use) · Danh mục TLTK · Cover letter
5. Mỗi đoạn tiếng Anh có **bản dịch & giải thích tiếng Việt** ngay bên dưới (tùy chọn)
6. Công cụ câu chữ: cải thiện tiếng Anh, phản biện đoạn văn, rút gọn, diễn đạt lại
7. Ngân hàng **câu mẫu học thuật Anh – Việt** theo từng phần
8. **Xuất bản thảo Word (.doc)** – tự động bỏ phần tiếng Việt khi nộp

> 🔒 Nguyên tắc liêm chính: AI được chỉ dẫn **không bịa dữ liệu, không bịa tài liệu tham khảo**; thiếu thông tin sẽ đánh dấu `[CẦN DỮ LIỆU]`, `[CẦN TRÍCH DẪN]`.

### 🚀 3. Đăng báo & Phản biện
- **10 giai đoạn có checklist (tự lưu tiến độ)**: chọn tạp chí (tránh tạp chí săn mồi) → hoàn thiện theo Guide for Authors → chuẩn bị hồ sơ → nộp trên Editorial Manager/ScholarOne → theo dõi phản biện → nhận quyết định & trả lời phản biện → nộp bản sửa → sau chấp nhận (proofs, bản quyền, Open Access) → nếu bị từ chối → lan tỏa & theo dõi tác động
- Công cụ AI: **Trả lời phản biện** (thư point-by-point + kế hoạch sửa), **Chọn tạp chí**, **Kiểm tra bản thảo trước khi nộp**
- **Mẫu email**: hỏi tình trạng bài, xin gia hạn, khiếu nại, rút bài, sửa proofs…
- Ý nghĩa các **trạng thái** trên hệ thống nộp bài và các loại **quyết định**
- **Bảng theo dõi** các bài đã nộp

### 🌐 4. Dịch Anh ⇄ Việt chuyên ngành (kèm bảng thuật ngữ) · 📚 5. Thư viện 17 tài liệu gốc

---

## 🚀 Cách dùng (người dùng)

1. Mở trang web của app (link GitHub Pages).
2. Vào **Cài đặt AI** → lấy khóa **miễn phí** tại <https://aistudio.google.com/apikey> (đăng nhập Gmail → *Create API key*) → dán vào → **Lưu** → **Kiểm tra kết nối**.
3. Dùng các mục Đọc báo / Viết báo / Đăng báo.

> ⚠️ Gói miễn phí của Gemini giới hạn số lượt/phút và Google có thể dùng nội dung gửi lên để cải thiện dịch vụ. Với dữ liệu chưa công bố, hãy dùng gói trả phí hoặc Claude API.

---

## 🛠️ Tự triển khai miễn phí trên GitHub Pages

1. Tạo tài khoản GitHub (miễn phí) tại <https://github.com>.
2. Bấm **Fork** repo này (hoặc tạo repo mới và tải toàn bộ tệp lên – kéo thả trong giao diện *Add file → Upload files*).
3. Vào **Settings → Pages** → *Source*: **Deploy from a branch** → Branch: **main**, thư mục **/(root)** → **Save**.
4. Sau 1–2 phút, app có tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Chạy thử trên máy: trong thư mục dự án chạy `python3 -m http.server 8000` rồi mở <http://localhost:8000>.

## 🧱 Kỹ thuật

- HTML + CSS + JavaScript thuần (ES modules), **không cần build**.
- Thư viện đóng gói sẵn trong `vendor/`: marked, DOMPurify, pdf.js, mammoth, Anthropic TypeScript SDK (xem `vendor/VERSIONS.txt`).
- Dữ liệu (dự án, các phần đã viết, checklist, khóa API) lưu trong `localStorage` của trình duyệt – có nút sao lưu/khôi phục.
- Chỉ dẫn (prompt) cho AI nằm trong `js/prompts.js`; nội dung quy trình đăng báo trong `js/data/`.

## 📚 Nguồn tham khảo

Keshav *How to Read a Paper*; Belcher *Writing Your Journal Article in Twelve Weeks*; Silvia *How to Write a Lot*; Schimel *Writing Science*; Alley *The Craft of Scientific Writing*; Booth et al. *The Craft of Research*; Strunk & White *The Elements of Style*; Day *How to Write and Publish a Scientific Paper*; IEEE Editorial Style Manual; Elsevier *Understanding the Publishing Process*, *How to get published and then noticed*, Open Access guide; Springer Nature/Polymer Journal/AAS author guides; Springer Nature LaTeX template manual.

## ⚖️ Lưu ý

AI chỉ là trợ lý viết. Tác giả chịu trách nhiệm hoàn toàn về nội dung, phải kiểm tra mọi câu, số liệu, trích dẫn và **khai báo việc sử dụng AI** theo quy định của tạp chí.

Giấy phép: MIT.
