# 📊 Ứng dụng Quản lý Tài chính Thông minh (AI Trợ Lý Cá Nhân)

Ứng dụng quản lý tài chính độc lập giúp người dùng theo dõi thu chi, phân tích dòng tiền trực quan qua biểu đồ và đưa ra các cảnh báo, đề xuất tối ưu hóa tài chính thông minh dựa trên logic Backend xử lý chuỗi thời gian.

## 🌟 Tính năng cốt lõi (Vượt trội hơn CRUD thông thường)
1. **Phân tích chi tiêu:** Trực quan hóa dữ liệu thu chi theo nhóm danh mục qua biểu đồ tròn khuyết động (Doughnut Chart).
2. **AI gợi ý tiết kiệm:** Tự động đưa ra các lời khuyên, đề xuất cắt giảm chi phí cá nhân hóa theo hành vi nhập liệu.
3. **Tracking tài chính:** Theo dõi biến động số dư và xu hướng dòng tiền theo mốc thời gian thực tế.
4. **Nhắc nhở thông minh:** Cảnh báo tức thời (Real-time alert) bằng giao diện đổi màu khi tổng chi tiêu tháng chạm ngưỡng 80% hoặc vượt 100% hạn mức.
5. **Insight cá nhân hóa:** Thấu hiểu thói quen tiêu dùng ngầm để hướng tới tối ưu hóa dòng tiền tối giản.

## 🛠️ Công nghệ sử dụng
* **Frontend:** HTML5, CSS3, JavaScript thuần (ES6+), Chart.js (CDN).
* **Backend:** Python, Flask, Flask-CORS.
* **Database:** MySQL Server, mysql-connector-python.

## 🚀 Hướng dẫn cài đặt và chạy thử nghiệm

### 1. Cấu hình Cơ sở dữ liệu (MySQL)
* Mở **MySQL Workbench** hoặc công cụ quản lý SQL bất kỳ trên máy.
* Mở và thực thi toàn bộ tệp lệnh trong file `backend/database.sql` để tạo cấu trúc bảng và nạp dữ liệu mẫu ban đầu.

### 2. Cài đặt môi trường Python
Mở Terminal tại thư mục dự án và cài đặt các thư viện cần thiết:
```bash
pip install Flask mysql-connector-python flask-cors
```

### 3. Cấu hình kết nối và Khởi chạy Backend
* Mở file `backend/db.py` và sửa lại dòng `password='your_password'` thành mật khẩu MySQL chính xác trên máy tính của bạn.
* Khởi động máy chủ Flask bằng lệnh:
```bash
cd backend
python app.py
```

### 4. Chạy giao diện Frontend
* Mở file `frontend/index.html` bằng tiện ích **Live Server** trong VS Code hoặc click đúp chuột trực tiếp để mở trên trình duyệt web.
