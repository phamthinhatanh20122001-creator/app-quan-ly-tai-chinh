from flask import Flask, request, jsonify
from flask_cors import CORS # Thêm tính năng này để Front và Back gọi nhau mượt mà
from db import get_db_connection
from datetime import datetime

app = Flask(__name__)
# Cho phép Frontend gọi API từ nguồn khác (tránh lỗi Blocked do bảo mật trình duyệt)
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# =========================================================================
# API 1: LẤY DỮ LIỆU THỐNG KÊ ĐỂ VẼ BIỂU ĐỒ (TIÊU CHÍ 1, 3)
# =========================================================================
@app.route('/api/analytics', methods=['GET'])
def get_analytics():
    conn = get_db_connection()
    if conn is None:
        return jsonify({"error": "Không thể kết nối cơ sở dữ liệu"}), 500
    
    cursor = conn.cursor(dictionary=True)
    current_month = datetime.now().strftime('%Y-%m-01')
    
    try:
        # Lấy tổng chi tiêu nhóm theo danh mục trong tháng hiện tại
        query = """
            SELECT c.id, c.name, SUM(t.amount) as total 
            FROM transactions t
            JOIN categories c ON t.category_id = c.id
            WHERE c.type = 'expense' AND DATE_FORMAT(t.created_at, '%Y-%m-01') = %s
            GROUP BY c.id, c.name
        """
        cursor.execute(query, (current_month,))
        results = cursor.fetchall()
        
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# =========================================================================
# API 2: THÊM GIAO DỊCH MỚI VÀ TỰ ĐỘNG XỬ LÝ LOGIC THÔNG MINH (TIÊU CHÍ 2, 4, 5)
# =========================================================================
@app.route('/api/add-transaction', methods=['POST'])
def add_transaction():
    data = request.json
    wallet_id = data.get('wallet_id')
    category_id = data.get('category_id')
    amount = float(data.get('amount'))
    description = data.get('description', '')
    
    conn = get_db_connection()
    if conn is None:
        return jsonify({"error": "Lỗi kết nối DB"}), 500
    
    cursor = conn.cursor(dictionary=True)
    current_month = datetime.now().strftime('%Y-%m-01')
    
    try:
        # 1. Thêm giao dịch vào bảng transactions
        insert_query = """
            INSERT INTO transactions (wallet_id, category_id, amount, description) 
            VALUES (%s, %s, %s, %s)
        """
        cursor.execute(insert_query, (wallet_id, category_id, amount, description))
        
        # 2. Cập nhật số dư Ví tương ứng (Thu thì cộng, Chi thì trừ)
        # Lấy loại danh mục (Thu hay Chi)
        cat_query = "SELECT type, name FROM categories WHERE id = %s"
        cursor.execute(cat_query, (category_id,))
        cat_data = cursor.fetchone()
        
        if cat_data['type'] == 'expense':
            update_wallet = "UPDATE wallets SET balance = balance - %s WHERE id = %s"
        else:
            update_wallet = "UPDATE wallets SET balance = balance + %s WHERE id = %s"
        cursor.execute(update_wallet, (amount, wallet_id))
        
        conn.commit() # Xác nhận lưu toàn bộ thay đổi xuống MySQL
        
        # 3. CHẠY LOGIC THÔNG MINH (AI/RULE-BASED) ĐỂ KIỂM TRA HẠN MỨC & ĐỀ XUẤT
        alert_status = False
        alert_msg = ""
        ai_suggestion = "Hệ thống đang tiếp tục ghi nhận thói quen chi tiêu của bạn."
        
        if cat_data['type'] == 'expense':
            # Tính tổng đã tiêu của danh mục này trong tháng
            sum_query = """
                SELECT SUM(amount) as total_spent FROM transactions 
                WHERE category_id = %s AND DATE_FORMAT(created_at, '%Y-%m-01') = %s
            """
            cursor.execute(sum_query, (category_id, current_month))
            total_spent = cursor.fetchone()['total_spent'] or 0
            
            # Lấy hạn mức thiết lập trong bảng budgets
            budget_query = "SELECT amount FROM budgets WHERE category_id = %s AND month_year = %s"
            cursor.execute(budget_query, (category_id, current_month))
            budget_data = cursor.fetchone()
            
            if budget_data:
                limit = float(budget_data['amount'])
                usage_ratio = (total_spent / limit) * 100
                
                # Tiêu chí 4: Phát hiện vượt hạn mức
                if total_spent > limit:
                    alert_status = True
                    alert_msg = f"⚠️ Cảnh báo nguy hiểm: Danh mục '{cat_data['name']}' đã CHI VƯỢT HẠN MỨC {(total_spent - limit):,.0f} VND!"
                elif usage_ratio >= 80:
                    alert_status = True
                    alert_msg = f"⚠️ Nhắc nhở: Danh mục '{cat_data['name']}' đã chạm {usage_ratio:.1f}% hạn mức tháng."
                
                # Tiêu chí 2 & 5: Đề xuất AI tối ưu tài chính cá nhân hóa
                if usage_ratio > 100:
                    ai_suggestion = f"🤖 AI khuyên: Bạn đã vung tay quá trán cho '{cat_data['name']}'. Hãy cắt giảm triệt để danh mục này trong các tuần tới để cân bằng lại dòng tiền!"
                elif usage_ratio >= 80:
                    ai_suggestion = f"🤖 AI phát hiện: Tốc độ tiêu dùng cho '{cat_data['name']}' đang tăng nhanh. Hãy hoãn các khoản chi chưa thiết yếu ở mục này."
                elif cat_data['name'] == 'Ăn uống' and amount > 200000:
                    ai_suggestion = "🤖 AI gợi ý: Bữa ăn này có chi phí khá cao. Bạn có thể tự nấu ăn vào ngày mai để tiết kiệm một khoản nhỏ tích lũy vào ví nhé."

        return jsonify({
            "status": "success",
            "message": "Ghi nhận giao dịch thành công",
            "alert": alert_status,
            "alert_message": alert_msg,
            "ai_suggestion": ai_suggestion
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

if __name__ == '__main__':
    # Chạy server ở cổng 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
