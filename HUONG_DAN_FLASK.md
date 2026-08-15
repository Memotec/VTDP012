# HƯỚNG DẪN CHẠY VÀ PHÁT HÀNH ỨNG DỤNG BẰNG PYTHON FLASK (MẠNG LAN NỘI BỘ)

Tài liệu này hướng dẫn cách chạy ứng dụng Quản lý Card Megaplex bằng **Python Flask** làm Backend/Web Server thay vì Node.js.

---

## 🛠️ YÊU CẦU
- Đã cài đặt **Python 3.8+** trên máy tính (Windows / macOS / Linux).

---

## 📦 BƯỚC 1: CÀI ĐẶT THƯ VIỆN FLASK
Mở Terminal / Command Prompt / PowerShell tại thư mục dự án và chạy:

```bash
pip install -r requirements.txt
```
*(hoặc `pip install Flask`)*

---

## 🚀 BƯỚC 2: KHỞI CHẠY FLASK SERVER

Chạy lệnh sau:

```bash
python app.py
```
*(hoặc `python3 app.py` trên macOS/Linux)*

Màn hình Terminal sẽ hiển thị:
```text
=================================================================
   HỆ THỐNG QUẢN LÝ CARD MEGAPLEX - PYTHON FLASK (LAN)
=================================================================
 [Máy chủ hiện tại]:  http://localhost:8080
 [Các máy trong LAN]: http://192.168.1.50:8080
-----------------------------------------------------------------
 [HƯỚNG DẪN TRUY CẬP]:
 1. Máy tính / điện thoại kết nối cùng mạng WiFi hoặc dây mạng LAN.
 2. Mở trình duyệt web và nhập: http://192.168.1.50:8080
-----------------------------------------------------------------
 >> Nhấn phím Ctrl + C để dừng Flask Server.
=================================================================
```

---

## 🌐 BƯỚC 3: TRUY CẬP TRONG MẠNG LAN
- **Trên máy chủ (máy chạy Flask)**: Mở trình duyệt vào `http://localhost:8080`
- **Trên các máy khác trong cơ quan / đơn vị**: Kết nối cùng mạng LAN/WiFi, mở trình duyệt vào địa chỉ IP hiển thị (Ví dụ: `http://192.168.1.50:8080`).

---

## 💡 ƯU ĐIỂM KHI DÙNG FLASK:
1. **Không phụ thuộc Node.js ở môi trường chạy (Runtime)**: Bạn chỉ cần Python và Flask để phục vụ toàn bộ ứng dụng và chia sẻ cho mạng nội bộ.
2. **Hỗ trợ đầy đủ Single Page Application (SPA)**: Không bị lỗi 404 khi người dùng tải lại trang con.
3. **Mở rộng dễ dàng**: Bạn có thể viết thêm các API Python (xử lý dữ liệu, xuất file Excel bằng `pandas`/`openpyxl`, lưu trữ cơ sở dữ liệu SQLite/PostgreSQL) ngay trong file `app.py`.
