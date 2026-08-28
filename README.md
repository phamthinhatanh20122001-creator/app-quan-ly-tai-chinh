# 💰 Ứng Dụng Quản Lý Tài Chính Cá Nhân

Một ứng dụng thông minh giúp người dùng dễ dàng quản lý thu chi, phân tích hành vi tiêu dùng và tối ưu hóa tài chính cá nhân một cách hiệu quả và bảo mật.

---

## ✨ Tính Năng Nổi Bật

- **📊 Theo Dõi Thu - Chi Theo Thời Gian:** Ghi chép và hiển thị lịch sử giao dịch trực quan dưới dạng biểu đồ theo ngày, tuần, tháng.
- **🔍 Phân Tích Chi Tiêu:** Phân loại các khoản chi (Ăn uống, Di chuyển, Giải trí, Học tập,...) để hiểu rõ dòng tiền.
- **💡 Đề Xuất Chi Tiêu Hợp Lý:** Đưa ra các gợi ý và mẹo tối ưu ngân sách dựa trên thói quen chi tiêu thực tế.
- **⚠️ Cảnh Báo Chi Tiêu Quá Mức:** Tự động gửi thông báo nhắc nhở khi một danh mục chi tiêu sắp vượt ngưỡng ngân sách đã đặt ra.
- **🧠 Hiểu Thói Quen & Tối Ưu Tài Chính:** Phân tích dữ liệu dài hạn để chỉ ra các khoản chi lãng phí và hướng dẫn tiết kiệm.

---

## 🛠️ Công Nghệ Sử Dụng

Dự án được xây dựng dựa trên sự kết hợp giữa các công nghệ giao diện hiện đại và hệ thống xử lý logic backend mạnh mẽ:

- **Frontend:** `HTML5`, `CSS3`, `JavaScript` (Giao diện hiển thị biểu đồ, dashboard trực quan).
- **Backend:** `Python` (Xử lý các thuật toán phân tích, tính toán ngân sách và chạy API).
- **Cơ sở dữ liệu:** `MySQL` (Lưu trữ thông tin tài khoản, danh mục thu chi và cấu hình cảnh báo an toàn).

---

## 📁 Cấu Trúc Thư Mục Dự Án

```text
├── backend/            # Mã nguồn xử lý Backend (Python)
│   ├── app.py          # File chạy chính của server backend
│   └── ...             # Các tệp cấu hình, router và controller backend
├── frontend/           # Mã nguồn giao diện người dùng (HTML, CSS, JS)
│   ├── index.html      # Trang chủ Dashboard điều khiển
│   ├── css/            # Thư mục chứa các tệp định dạng giao diện
│   ├── js/             # Thư mục xử lý logic giao diện và gọi API
│   └── ...
└── README.md           # Tài liệu hướng dẫn dự án (Tệp này)
```

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### 1. Chuẩn bị môi trường
Hãy đảm bảo máy tính của bạn đã cài đặt sẵn **Python** và **MySQL Server**.

### 2. Cấu hình Cơ sở dữ liệu (MySQL)
- Tạo một cơ sở dữ liệu mới trong hệ thống MySQL của bạn:
  ```sql
  CREATE DATABASE quan_ly_tai_chinh;
  ```
- Cấu hình thông tin kết nối database (Host, User, Password) bên trong mã nguồn backend của bạn.

### 3. Cài đặt và khởi chạy Backend (Python)
- Di chuyển vào thư mục backend và cài đặt các thư viện cần thiết:
  ```bash
  cd backend
  pip install -r requirements.txt
  ```
- Khởi động server backend:
  ```bash
  python app.py
  ```

### 4. Khởi chạy Frontend
- Mở file `frontend/index.html` trực tiếp trên trình duyệt hoặc sử dụng các extension như Live Server trên VS Code để trải nghiệm giao diện hoàn chỉnh.
