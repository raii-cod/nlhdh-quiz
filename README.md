# Ôn Thi Nguyên Lý Hệ Điều Hành

Ứng dụng web tĩnh hỗ trợ ôn tập môn **Nguyên lý Hệ điều hành** theo slide môn học và giáo trình *Modern Operating Systems* (Andrew S. Tanenbaum).

🔗 **Truy cập web:** https://raii-cod.github.io/nlhdh-quiz/

## Các phần chính

1. **Tổng quan**
   - Hiển thị tiến độ học tập, điểm thi cao nhất và nút chuyển nhanh giữa **Ôn tập tóm gọn (Slide)**, **Ôn đầy đủ 6 chương** và **Thi kết thúc học phần**.
   - Có nút chuyển đổi lộ trình ngay trên trang chủ giữa **5 chương theo Slide (260 câu)** *(mặc định)* và **Đầy đủ 6 chương (423 câu)**.

2. **Ôn kiến thức các chương (Bản đầy đủ)**
   - Thẻ tóm tắt kiến thức cốt lõi, công thức, **bảng so sánh** và **59 hình minh hoạ từ slide** (chỉ giữ nội dung có câu hỏi liên quan).
   - **423 câu hỏi** đã chuẩn hóa, kiểm chứng đáp án (hỗ trợ câu chọn nhiều đáp án) và lọc bỏ 82 câu trùng lặp hoàn toàn, chia theo 6 chương và chủ đề con.
   - Chế độ **Gợi ý tư duy** bám sát từng câu (không lộ đáp án) và **Giải thích bản chất / bước tính toán** kèm **bảng so sánh trực tiếp** ngay trong ô giải thích.
   - Hỗ trợ lọc câu hay làm sai, câu đánh dấu ⭐, tìm kiếm từ khóa và trộn đáp án.

3. **Ôn tập tóm gọn (Bám sát 5 bộ Slide)**
   - Chỉ gồm **5 chương học theo đúng tiêu đề slide**: Chương 1 (*Giới thiệu*), Chương 2 (*Tiến trình và Luồng*), Chương 4 (*Quản lý Bộ nhớ*), Chương 5 (*Vào/Ra*), Chương 6 (*Hệ thống File*) — bỏ Chương 3 và toàn bộ kiến thức/câu hỏi ngoài slide.
   - **260 câu hỏi** trọng tâm theo slide, đồng bộ tiến độ đúng/sai trực tiếp với bản đầy đủ.

4. **Thi kết thúc học phần**
   - Đề thi thử ngẫu nhiên cân đối (`25 / 40 / 50 / 60` câu, bốc cân đối 5 chương từ 260 câu bản tóm gọn theo Slide).
   - **7 bộ đề thi thực tế & ôn cuối kỳ** (giữ nguyên đủ 505 câu), được **sắp xếp theo tỷ lệ câu hỏi có trong slide giảm dần** (`100% → 86.7%`).
   - Đồng hồ đếm ngược, bảng điều hướng câu hỏi, đánh dấu xem lại, chấm điểm thang 10 và phân tích tỷ lệ đúng theo từng chương và **xem lại bài làm / ôn tập đáp án** ngay từ bảng *Lịch sử thi gần đây*.

- Giao diện **responsive** tối ưu cho máy tính, **tablet** và **điện thoại** (`@media` ≤1024px, ≤768px, ≤540px), hỗ trợ chế độ Sáng/Tối.

## Chạy cục bộ

Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy:

```bash
python3 -m http.server 8000
```
