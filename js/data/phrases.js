// Ngân hàng câu mẫu học thuật (Academic phrasebank) – Anh / Việt.
// Mẫu câu tổng quát (không trích từ tác phẩm cụ thể), dùng để học cách diễn đạt.
export const PHRASES = [
  {
    sec: { vi: 'Giới thiệu – Nêu tầm quan trọng', en: 'Introduction – Establishing importance' },
    items: [
      ['X is a major concern / a key issue in …', 'X là một mối quan tâm lớn / vấn đề then chốt trong …'],
      ['In recent years, there has been growing interest in …', 'Những năm gần đây, … ngày càng được quan tâm'],
      ['X plays a crucial role in …', 'X đóng vai trò quan trọng trong …'],
      ['Understanding X is essential for …', 'Hiểu rõ X là điều cần thiết để …'],
    ],
  },
  {
    sec: { vi: 'Giới thiệu – Tổng quan nghiên cứu trước', en: 'Introduction – Reviewing previous work' },
    items: [
      ['Previous studies have shown that … (Author, Year).', 'Các nghiên cứu trước đã chỉ ra rằng …'],
      ['Several approaches have been proposed to …, including …', 'Nhiều cách tiếp cận đã được đề xuất để …, bao gồm …'],
      ['Author (Year) reported/found/demonstrated that …', 'Tác giả (Năm) đã báo cáo/phát hiện/chứng minh rằng …'],
      ['Most research on X has focused on …', 'Phần lớn nghiên cứu về X tập trung vào …'],
    ],
  },
  {
    sec: { vi: 'Giới thiệu – Nêu khoảng trống nghiên cứu', en: 'Introduction – Indicating a gap' },
    items: [
      ['However, little is known about …', 'Tuy nhiên, còn rất ít hiểu biết về …'],
      ['Despite extensive research on X, Y remains unclear.', 'Mặc dù X đã được nghiên cứu nhiều, Y vẫn chưa rõ ràng.'],
      ['To date, no study has examined …', 'Cho đến nay, chưa có nghiên cứu nào xem xét …'],
      ['These studies are limited by …', 'Các nghiên cứu này bị hạn chế bởi …'],
      ['There is a need for … / It is therefore necessary to …', 'Cần có … / Do đó cần thiết phải …'],
    ],
  },
  {
    sec: { vi: 'Giới thiệu – Mục tiêu & đóng góp', en: 'Introduction – Aims & contributions' },
    items: [
      ['This study aims to … / The aim of this paper is to …', 'Nghiên cứu này nhằm … / Mục tiêu của bài báo là …'],
      ['To address this gap, we propose …', 'Để lấp khoảng trống này, chúng tôi đề xuất …'],
      ['The main contributions of this paper are threefold: …', 'Bài báo có ba đóng góp chính: …'],
      ['The remainder of this paper is organized as follows. Section 2 …', 'Phần còn lại của bài được tổ chức như sau. Mục 2 …'],
    ],
  },
  {
    sec: { vi: 'Phương pháp', en: 'Methods' },
    items: [
      ['Data were collected from … between … and …', 'Dữ liệu được thu thập từ … trong giai đoạn … đến …'],
      ['A total of N participants/samples were included in the analysis.', 'Tổng cộng N người tham gia/mẫu được đưa vào phân tích.'],
      ['The samples were prepared according to the procedure described in …', 'Mẫu được chuẩn bị theo quy trình mô tả trong …'],
      ['X was measured using … (Manufacturer, Country).', 'X được đo bằng … (Hãng, Quốc gia).'],
      ['Statistical analyses were performed using … (version …). A p-value < 0.05 was considered statistically significant.', 'Phân tích thống kê thực hiện bằng … (phiên bản …). p < 0,05 được coi là có ý nghĩa thống kê.'],
      ['The study was approved by the Ethics Committee of … (approval no. …).', 'Nghiên cứu được Hội đồng Đạo đức … phê duyệt (số …).'],
    ],
  },
  {
    sec: { vi: 'Kết quả', en: 'Results' },
    items: [
      ['As shown in Table 1 / Fig. 2, …', 'Như thể hiện ở Bảng 1 / Hình 2, …'],
      ['X increased significantly from … to … (p < 0.01).', 'X tăng có ý nghĩa từ … lên … (p < 0,01).'],
      ['No significant difference was observed between … and …', 'Không có khác biệt có ý nghĩa giữa … và …'],
      ['The proposed model achieved an accuracy of …%, outperforming …', 'Mô hình đề xuất đạt độ chính xác …%, vượt trội so với …'],
      ['A strong positive correlation was found between X and Y (r = …).', 'Có tương quan thuận mạnh giữa X và Y (r = …).'],
    ],
  },
  {
    sec: { vi: 'Thảo luận', en: 'Discussion' },
    items: [
      ['The present study found that …', 'Nghiên cứu này phát hiện rằng …'],
      ['This finding is consistent with / in line with that of Author (Year).', 'Phát hiện này phù hợp với kết quả của Tác giả (Năm).'],
      ['In contrast to earlier findings, …', 'Trái với các phát hiện trước, …'],
      ['A possible explanation for this might be that …', 'Một lời giải thích khả dĩ là …'],
      ['These results suggest/indicate that …', 'Các kết quả này gợi ý/cho thấy rằng …'],
      ['This study has several limitations. First, …', 'Nghiên cứu này có một số hạn chế. Thứ nhất, …'],
      ['Further research is needed to …', 'Cần có thêm nghiên cứu để …'],
    ],
  },
  {
    sec: { vi: 'Kết luận', en: 'Conclusion' },
    items: [
      ['This study has demonstrated that …', 'Nghiên cứu này đã chứng minh rằng …'],
      ['The findings provide new insights into …', 'Các phát hiện mang lại hiểu biết mới về …'],
      ['These results have important implications for …', 'Các kết quả có ý nghĩa quan trọng đối với …'],
      ['Future work will focus on …', 'Nghiên cứu tiếp theo sẽ tập trung vào …'],
    ],
  },
  {
    sec: { vi: 'Ngôn ngữ thận trọng (hedging)', en: 'Hedging language' },
    items: [
      ['may / might / could / appears to / tends to', 'có thể / dường như / có xu hướng'],
      ['It is likely/possible that …', 'Có khả năng là …'],
      ['These data suggest that …', 'Dữ liệu này gợi ý rằng …'],
      ['to some extent / in most cases', 'ở một mức độ nào đó / trong hầu hết trường hợp'],
    ],
  },
  {
    sec: { vi: 'Từ nối logic', en: 'Linking words' },
    items: [
      ['Furthermore / Moreover / In addition', 'Hơn nữa / Ngoài ra'],
      ['However / Nevertheless / In contrast', 'Tuy nhiên / Dù vậy / Ngược lại'],
      ['Therefore / Consequently / As a result', 'Do đó / Vì vậy / Kết quả là'],
      ['For instance / For example / Specifically', 'Ví dụ / Cụ thể là'],
      ['Overall / In summary / Taken together', 'Nhìn chung / Tóm lại / Tổng hợp lại'],
    ],
  },
  {
    sec: { vi: 'Trả lời phản biện', en: 'Responding to reviewers' },
    items: [
      ['We thank the reviewer for this insightful comment.', 'Chúng tôi cảm ơn reviewer về góp ý sâu sắc này.'],
      ['We agree with the reviewer and have revised … accordingly (page X, lines Y–Z).', 'Chúng tôi đồng ý và đã sửa … (trang X, dòng Y–Z).'],
      ['As suggested, we have added …', 'Theo gợi ý, chúng tôi đã bổ sung …'],
      ['We respectfully disagree with this point because …', 'Chúng tôi xin phép có ý kiến khác ở điểm này vì …'],
      ['We have clarified this in the revised manuscript as follows: "…"', 'Chúng tôi đã làm rõ trong bản sửa như sau: "…"'],
    ],
  },
];

export const TENSES = [
  { vi: 'Hiện tại đơn – sự thật đã được công nhận, nội dung bài báo, hình/bảng', en: 'Present simple – established facts, what the paper/figure shows', ex: 'Water boils at 100 °C. Table 2 shows …' },
  { vi: 'Quá khứ đơn – việc bạn đã làm và kết quả bạn thu được', en: 'Past simple – what you did and found', ex: 'Samples were dried at 60 °C. The yield increased by 12%.' },
  { vi: 'Hiện tại hoàn thành – xu hướng nghiên cứu gần đây', en: 'Present perfect – recent research trends', ex: 'Many studies have investigated …' },
  { vi: 'Tương lai / "will" – kế hoạch nghiên cứu tiếp theo', en: 'Future – planned work', ex: 'Future work will extend the model to …' },
];
