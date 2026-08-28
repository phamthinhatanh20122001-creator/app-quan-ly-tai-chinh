import mysql.connector
from mysql.connector import Error

def get_db_connection():
    try:
        connection = mysql.connector.connect(
            host='localhost',
            database='financial_app',  # Tên database đã tạo ở database.sql
            user='root',              # Thay bằng username MySQL của bạn (mặc định là root)
            password='your_password'   # THAY BẰNG MẬT KHẨU MYSQL TRÊN MÁY BẠN
        )
        if connection.is_connected():
            return connection
    except Error as e:
        print(f"❌ Lỗi kết nối MySQL: {e}")
        return None
