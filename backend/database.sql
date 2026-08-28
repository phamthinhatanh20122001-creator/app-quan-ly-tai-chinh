-- 1. Tạo Database mới cho dự án
CREATE DATABASE IF NOT EXISTS financial_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE financial_app;

-- 2. Bảng lưu trữ các Ví / Tài khoản ảo (Để theo dõi thu - chi)
CREATE TABLE IF NOT EXISTS wallets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,            -- Ví dụ: 'Tiền mặt', 'Thẻ Vietcombank', 'Ví MoMo'
    balance DECIMAL(15, 2) DEFAULT 0.00,  -- Số dư hiện tại trong ví
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Bảng phân loại danh mục (Để phục vụ tính năng Phân tích chi tiêu)
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,            -- Ví dụ: 'Ăn uống', 'Mua sắm', 'Lương'
    type ENUM('income', 'expense') NOT NULL -- 'income' là khoản thu, 'expense' là khoản chi
) ENGINE=InnoDB;

-- 4. Bảng đặt hạn mức ngân sách tháng (Để phục vụ tính năng Cảnh báo chi tiêu quá mức)
CREATE TABLE IF NOT EXISTS budgets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,       -- Số tiền hạn mức tối đa cho phép tiêu
    month_year DATE NOT NULL,             -- Định dạng YYYY-MM-01 để quản lý theo tháng
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    UNIQUE KEY unique_budget_month (category_id, month_year)
) ENGINE=InnoDB;

-- 5. Bảng lưu lịch sử giao dịch (Để phục vụ tính năng Theo dõi theo thời gian & Đề xuất AI)
CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    wallet_id INT NOT NULL,
    category_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,       -- Số tiền giao dịch
    description TEXT NULL,                -- Ghi chú chi tiết giao dịch
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Thời gian tạo giao dịch
    FOREIGN KEY (wallet_id) REFERENCES wallets(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================================================
-- CHÈN DỮ LIỆU MẪU BAN ĐẦU ĐỂ APP CÓ SẴN DỮ LIỆU CHẠY THỬ NGHIỆM
-- =========================================================================

-- Tạo sẵn 3 ví cơ bản
INSERT INTO wallets (name, balance) VALUES 
('Tiền mặt', 2000000.00),
('Thẻ Vietcombank', 10000000.00),
('Ví MoMo', 500000.00);

-- Tạo sẵn các danh mục Thu và Chi (Khớp chính xác với ID trong file index.html)
INSERT INTO categories (id, name, type) VALUES 
(1, 'Lương', 'income'),
(2, 'Thưởng', 'income'),
(3, 'Ăn uống', 'expense'),
(4, 'Di chuyển', 'expense'),
(5, 'Mua sắm', 'expense'),
(6, 'Hóa đơn điện nước', 'expense');

-- Đặt sẵn hạn mức cho tháng này (Tháng 08 năm 2026)
-- Danh mục Ăn uống (id = 3) hạn mức 3,000,000 VND
-- Danh mục Mua sắm (id = 5) hạn mức 1,500,000 VND
INSERT INTO budgets (category_id, amount, month_year) VALUES 
(3, 3000000.00, '2026-08-01'),
(5, 1500000.00, '2026-08-01');
