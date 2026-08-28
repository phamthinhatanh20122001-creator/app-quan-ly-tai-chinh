const API_URL = "http://127.0.0";

// 1. KHỞI TẠO BIỂU ĐỒ TRỐNG BAN ĐẦU
const ctx = document.getElementById('spendingChart').getContext('2d');
let spendingChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Ăn uống', 'Di chuyển', 'Mua sắm', 'Hóa đơn điện nước'],
        datasets: [{
           label: 'Chi tiêu (VND)',
data: [0, 0, 0, 0], // Khởi tạo mảng gồm 4 số 0 cho 4 danh mục chi tiêu
backgroundColor: ['#2ecc71', '#3498db', '#9b59b6', '#e74c3c'],

            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// Hàm tự động gọi lên Python để lấy số liệu thực tế từ MySQL
function loadChartData() {
    fetch(`${API_URL}/analytics`)
        .then(response => response.json())
        .then(data => {
            console.log("Dữ liệu thô nhận từ Python:", data);
            
            // Khởi tạo mảng dữ liệu gồm 4 số 0 cho: [Ăn uống, Di chuyển, Mua sắm, Hóa đơn]
            let chartData =;
            
            if (Array.isArray(data)) {
                data.forEach(item => {
                    // SỬA CHUẨN: Sử dụng dấu ngoặc vuông [] để chỉ định vị trí phần tử trong mảng JavaScript
                    if (item.id === 3) chartData[0] = parseFloat(item.total) || 0; // Ăn uống gán vào vị trí 0
                    if (item.id === 4) chartData[1] = parseFloat(item.total) || 0; // Di chuyển gán vào vị trí 1
                    if (item.id === 5) chartData[2] = parseFloat(item.total) || 0; // Mua sắm gán vào vị trí 2
                    if (item.id === 6) chartData[3] = parseFloat(item.total) || 0; // Hóa đơn gán vào vị trí 3
                });
            }

            console.log("Mảng dữ liệu nạp vào Chart.js:", chartData);
            
            // Nạp mảng dữ liệu vào biểu đồ và ép vẽ lại
            spendingChart.data.datasets[0].data = chartData;
            spendingChart.update();
        })
        .catch(error => console.error("❌ Lỗi tải dữ liệu biểu đồ:", error));
}

            // Nạp mảng dữ liệu vào biểu đồ và ép vẽ lại
            spendingChart.data.datasets[0].data = chartData;
            spendingChart.update();
        })
        .catch(error => console.error("❌ Lỗi tải dữ liệu biểu đồ:", error));
}

// Chạy tải dữ liệu ngay khi mở trang
loadChartData();

// 2. LƯU GIAO DỊCH VÀ XỬ LÝ PHẢN HỒI THỜI GIAN THỰC
document.getElementById('transaction-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const walletId = document.getElementById('wallet').value;
    const categoryId = document.getElementById('category').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const description = document.getElementById('description').value;

    if (isNaN(amount) || amount <= 0) {
        alert("Vui lòng nhập số tiền hợp lệ!");
        return;
    }

    const transactionData = {
        wallet_id: parseInt(walletId),
        category_id: parseInt(categoryId),
        amount: amount,
        description: description
    };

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
            alert("✅ Đã ghi nhận giao dịch thành công!");

            // Gọi hàm cập nhật lại biểu đồ ngay lập tức
            loadChartData();

            // Cập nhật giao diện cảnh báo hạn mức (Tiêu chí 4)
            const alertZone = document.getElementById('alert-zone');
            const alertMessage = document.getElementById('alert-message');
            if (result.alert) {
                alertMessage.innerText = result.alert_message;
                alertZone.classList.remove('hidden');
            } else {
                alertZone.classList.add('hidden');
            }

            // Hiển thị đề xuất thông minh (Tiêu chí 2 & 5)
            document.getElementById('ai-suggestion').innerText = result.ai_suggestion;

            // Xóa form nhập liệu
            document.getElementById('amount').value = '';
            document.getElementById('description').value = '';
        } else {
            alert("❌ Lỗi hệ thống: " + result.error);
        }
    })
    .catch(error => {
        console.error("❌ Lỗi kết nối API:", error);
        alert("Không thể kết nối đến Backend Python. Hãy chắc chắn bạn đã chạy lệnh 'python app.py'!");
    });
});
