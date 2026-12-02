# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18A10
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào: nội dung cần nhập vào ô Textinput.
Giao diện hiển thị gồm:
-Tiêu đề "Ghi nhớ nhanh".
-Ô nhập nội dung.
-Nút "Lưu" và nút "Xóa".
-Vùng Text hiển thị kết quả.
Nội dung hiển thị vùng kết quả ban đầu: "Chưa lưu nội dung"

### 1.2. Các state và vai trò

-inputText: Lưu nội dung đang nhập trong Textinput.
-savedText: Lưu nội dung sau khi bấm nút lưu để hiển thị kết quả trên giao diện.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập nội dung, TextInput cập nhật inputText thông qua onChangeText. 
-Nhấn "Lưu", ứng dụng dùng trim() để loại bỏ khoảng trắng ở đầu và cuối. 
+Nếu nội dung hợp lệ thì cập nhật savedText để hiển thị kết quả. 
+Nếu nội dung rỗng thì giữ nguyên kết quả cũ. 
-Nhấn "Xóa", đặt inputText về chuỗi rỗng và savedText về trạng thái ban đầu "Chưa lưu nội dung".

### 1.4. Đầu vào không hợp lệ và cách xử lý

Người dùng chỉ nhập khoảng trắng hoặc để trống nội dung rồi nhấn "Lưu". Ứng dụng sử dụng trim() để kiểm tra. Nếu kết quả là chuỗi rỗng thì không lưu và không ghi đè nội dung đã lưu trước đó.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@grondwalker/kiem-tra-react-native

### Ghi chú triển khai

-Ứng dụng được viết trong Expo Snack bằng React Native.
-Sử dụng App.js để xây dựng giao diện và xử lý các thao tác của người dùng.
-Dữ liệu được quản lý bởi state.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Dòng 6: onPress={increase()}.

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

-Lỗi xảy ra vì increase() được gọi ngay khi component hiển thị thay vì chờ người dùng nhấn nút. Điều này có thể làm state thay đổi liên tục và gây lỗi render. 
-Nguyên nhân là gọi hàm trực tiếp trong onPress.

### 3.3. Cách sửa

<Button onPress="{increase}" title="Tăng"/>

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, chỉ hiện yêu cầu: 
"Nhập nội dung cần ghi nhớ..."

**Hành động:**

Nhập "Xin chào" vào ô.
Bấm "Lưu"

**Kết quả mong đợi:**

Ô "Chưa lưu nội dung" dưới hai nút bấm đổi thành "Nội dung đã lưu: Xin chào"

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, chỉ hiện yêu cầu: 
"Nhập nội dung cần ghi nhớ..."

**Hành động:**

Để trống ô
Bấm "Lưu"

**Kết quả mong đợi:**

Không ghi đè kết quả cũ

**Kết quả quan sát:**

Chưa kiểm chứng

**Kết luận:** Chưa kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, chỉ hiện yêu cầu: 
"Nhập nội dung cần ghi nhớ..."

**Hành động:**

Bấm "Lưu" khi ô chỉ có khoảng trắng

**Kết quả mong đợi:**

Không ghi đè kết quả cũ

**Kết quả quan sát:**

Chưa kiểm chứng

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô "Chưa lưu nội dung" dưới hai nút bấm đổi thành "Nội dung đã lưu: Xin chào" sau khi bấm "Lưu"

**Hành động:**

Bấm nút "Xóa"

**Kết quả mong đợi:**

Ô "Nội dung đã lưu: Xin chào" dưới hai nút bấm đổi thành "Chưa lưu nội dung"

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/dochiduc/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
