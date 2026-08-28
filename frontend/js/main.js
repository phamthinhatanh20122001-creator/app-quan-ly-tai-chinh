// Thay đổi đường dẫn gốc đến Server Flask của bạn
const API_URL = "http://127.0.0";

// =========================================================================
// 1. KHỞI TẠO BIỂU ĐỒ TRỐNG BAN ĐẦU
// =========================================================================
const ctx = document.getElementById('spendingChart').getContext('2d');
let spendingChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Ăn uống', 'Di chuyển', 'Mua sắm', 'Hóa đơn điện nước'],
        datasets: [{
            label: 'Chi tiêu (VND)',
            data:, // Sẽ được cập nhật từ database
            backgroundColor: ['#2ecc71', '#3498db', '#9b59b6', '#e74c3c'],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// Hàm tự động gọi lên Python để lấy số liệu thực tế từ MySQL vẽ lên đồ thị
function loadChartData() {
    fetch(`${API_URL}/analytics`)
        .then(response => response.json())
        .then(data => {
            // Khởi tạo mảng dữ liệu 0 tương ứng với 4 danh mục chi tiêu
            let chartData =;
            
            data.forEach(item => {
                if (item.id === 3) chartData[0] = float(item.total); // Ăn uống
                if (item.id === 4) chartData[1] = float(item.total); // Di chuyển
                if (item.id === 5) chartData[2] = float(item.total); // Mua sắm
                if (item.id === 6) chartData[3] = float(item.total); // Hóa đơn
            });

            // Nạp dữ liệu thật vào biểu đồ và vẽ lại
            spendingChart.data.datasets[0].data = chartData;
            spendingChart.update();
        })
        .catch(error => console.error("❌ Lỗi tải dữ liệu biểu đồ:", error));
}

// Chạy hàm tải biểu đồ ngay khi vừa mở trang web lên
loadChartData();

// =========================================================================
// 2. LƯU GIAO DỊCH VÀ NHẬN PHẢN HỒI THÔNG MINH TỪ PYTHON
// =========================================================================
document.getElementById('transaction-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const walletId = document.getElementById('wallet').value;
    const categoryId = document.getElementById('category').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const description = document.getElementById('description').value;

    const transactionData = {
        wallet_id: walletId,
        category_id: categoryId,
        amount: amount,
        description: description
    };

    // Gửi dữ liệu thật xuống Backend Python bằng phương thức POST
    fetch(`${API_URL}/add-transaction`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transactionData)
    })
    .then(response => response.json())
    .then(result => {
        if (result.status === "success") {
            alert("✅ Đã ghi nhận giao dịch thành công vào MySQL!");

            // 1. Tải lại biểu đồ tròn để cập nhật số liệu mới nhất
            loadChartData();

            // 2. Xử lý tính năng Cảnh báo chi tiêu quá mức (Tiêu chí 4)
            const alertZone = document.getElementById('alert-zone');
            const alertMessage = document.getElementById('alert-message');
            if (result.alert) {
                alertMessage.innerText = result.alert_message;
                alertZone.classList.remove('hidden'); // Hiện thanh thông báo màu đỏ
            } else {
                alertZone.classList.add('hidden'); // Ẩn đi nếu chi tiêu an toàn
            }

            // 3. Xử lý hiển thị Đề xuất thông minh (Tiêu chí 2 & 5)
            document.getElementById('ai-suggestion').innerText = result.ai_suggestion;

            // Xóa trắng form nhập
            document.getElementById('amount').value = '';
            document.getElementById('description').value = '';
        } else {
            alert("❌ Lỗi xử lý từ hệ thống: " + result.error);
        }
    })
    .catch(error => {
        console.error("❌ Lỗi kết nối API:", error);
        alert("Không thể kết nối đến Backend Python. Hãy chắc chắn bạn đã chạy lệnh 'python app.py'!");
    });
});
