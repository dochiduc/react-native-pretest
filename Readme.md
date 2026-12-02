# Ghi nhớ nhanh (React Native - Expo Snack)

---

## Ứng dụng ghi chú nhanh đơn giản được xây dựng bằng React Native, chạy trực tiếp trên nền tảng Expo Snack mà không cần cài đặt môi trường phức tạp hay cơ sở dữ liệu.

📋 Chức năng chính

* Nhập nội dung: Cập nhật dữ liệu theo thời gian thực thông qua TextInput và quản lý bằng React useState.
* Lưu ghi chú: Tự động loại bỏ khoảng trắng thừa ở đầu và cuối chuỗi (trim()). Bỏ qua thao tác lưu nếu nội dung rỗng hoặc chỉ chứa khoảng trắng (giữ nguyên kết quả đã lưu trước đó).
* Xóa dữ liệu: Làm rỗng ô nhập liệu và đưa phần hiển thị kết quả về trạng thái mặc định "Chưa lưu nội dung".

## Kiểm thử nhanh trong

* Kiểm tra lưu hợp lệ: Nhập "Học React Native" -> Nhấn Lưu -> Kết quả hiển thị: Nội dung đã lưu: Học React Native.
* Kiểm tra chống ghi đè rỗng: Xóa chữ trong ô nhập hoặc chỉ nhập khoảng trắng "     " -> Nhấn Lưu -> Kết quả vẫn giữ nguyên Nội dung đã lưu: Học React Native.
* Kiểm tra nút Xóa: Nhấn Xóa -> Ô nhập trở về trống và kết quả hiển thị Chưa lưu nội dung.
