# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: 24
- Mã lớp: CD-CNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

dữ liệu đầu vào gồm input từ user được lấy từ ô text khi user nhập cái gì đó và kết quả sẽ là lấy cái dữ liệu hiện tại đang có trong ô đó

### 1.2. Các state và vai trò

sẽ có 2 cái chính là input,setinput đây là state dùng để  lấy dữ liệu của ô text user đang nhập và result,setresult  dùng để láy dữ liệu của ô đang có hiện tại để làm kết quả

### 1.3. Luồng nhập / Lưu / Xóa

khi nhập user ghi cái gì thì sẽ ngay lập tức dùng OnchangeText để lấy dữ liệu đó gán vào setinput vì đây là react nên những gì gán vào set sẽ gán vào chính cái trước của nó tức input mà dữ liệu hiển thị trong ô text là input nên user nhập a thì ngay lập tức gán vào a vào ô text làm ra hiệu úng user nhập gì thì hiện ra nấy. Khi bấm nút xóa thì trong code ngoài state ra ta còn có biến là defaulttext sẽ dùng trong nút bấm này nó chữa dữ liệu là Chưa lưu nội dung khi bấm vào nút xóa ngay lập tức gán biến defaulttext này vào setsult ghi đè kết quả hiện tại là từ a thành chưa lưu nội dung. Khi bấm nút lưu ta sẽ tạo 1 bién tạm thời bất kỳ rồi gán nó với input.trim() tức là sẽ xóa các khoảng trắng đi và theo sau đó là 1 điều kiện if kiểm tra xem dữ liệu có trống không hay ko nếu có thì sẽ gán lại biến defaulttext  tức là chưa lưu nội dung ở phía result.

### 1.4. Đầu vào không hợp lệ và cách xử lý

trong setinput thay vì để usestate mặc đinh là "" thì có thể để nó thành "Nhập nội dung" thì sẽ ko cần phải dùng placeholder ở ô text nửa

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@karaken510/kiem-tra-react-native-1

### Ghi chú triển khai

chạy trên môi trường React native và expo snack

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} /><Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

ở hàm increass có dấu ngoặc tròn làm cho cái hàm này luôn luôn chạy khi web mới render lần đầu tiên mà mỗi lần render state lại cập nhật web lại render lại nó cứ lặp vô hạn đến khi nào sập thì thôi

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

trạng thái trước khi thao tác là ô text sẽ hiển thị Chưa nhập nội dung... dòng này có từ placeholder trong ô text

**Hành động:**

nhập Đi học

**Kết quả mong đợi:**

Đi học

**Kết quả quan sát:**

in ra Đi học ở bên dưới

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

chẳng có gì trong ô text

**Hành động:**

để trống ô text

**Kết quả mong đợi:**

ở result ko chấp nhận và gán biến default text vào nên nó vẫn sẽ là Chưa lưu nội dung

**Kết quả quan sát:**

kết quả hiển thị Chưa lưu nội dung

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

chẳng có gì trong ô text

**Hành động:**

liên tập bấm space

**Kết quả mong đợi:**

ở result ko chấp nhận và gán biến default text vào nên nó vẫn sẽ là Chưa lưu nội dung

**Kết quả quan sát:**

kết quả hiển thị Chưa lưu nội dung

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

chẳng có gì trong ô text

**Hành động:**

nhập Đi học bấm lưu sau đó bấm xóa

**Kết quả mong đợi:**

kết quả hiển thị Chưa lưu nội dung

**Kết quả quan sát:**

kết quả hiển thị Chưa lưu nội dung

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/Billmtp/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Chưa xác nhận
- Đã đưa TRA_LOI.md: Chưa xác nhận
- Đã bổ sung README.md: Chưa xác nhận

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
