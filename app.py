from flask import Flask, send_from_directory, jsonify
import os
import socket
import sys

# Khởi tạo ứng dụng Flask phục vụ thư mục tĩnh 'dist'
app = Flask(__name__, static_folder='dist', static_url_path='')

PORT = 8080
DIST_DIR = os.path.abspath('dist')

def get_lan_ip():
    """Lấy địa chỉ IP nội bộ trong mạng LAN của máy chủ"""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip

# Phục vụ trang chủ và toàn bộ tệp tĩnh
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        # SPA Fallback: chuyển hướng mọi route không phải tệp về index.html
        return send_from_directory(app.static_folder, 'index.html')

# Endpoint API kiểm tra trạng thái máy chủ (tùy chọn)
@app.route('/api/status')
def status():
    return jsonify({
        "status": "online",
        "app": "Megaplex Card Manager",
        "server": "Python Flask",
        "lan_ip": get_lan_ip(),
        "port": PORT
    })

if __name__ == '__main__':
    if not os.path.exists(DIST_DIR):
        print("\n" + "=" * 65)
        print("❌ [LỖI]: Không tìm thấy thư mục 'dist'!")
        print("👉 Vui lòng đảm bảo thư mục 'dist' đã được tạo trước khi chạy Flask.")
        print("=" * 65 + "\n")
        sys.exit(1)

    lan_ip = get_lan_ip()
    print("=" * 65)
    print("   HỆ THỐNG QUẢN LÝ CARD MEGAPLEX - PYTHON FLASK (LAN)")
    print("=" * 65)
    print(f" [Máy chủ hiện tại]:  http://localhost:{PORT}")
    print(f" [Các máy trong LAN]: http://{lan_ip}:{PORT}")
    print("-" * 65)
    print(" [HƯỚNG DẪN TRUY CẬP]:")
    print(f" 1. Máy tính / điện thoại kết nối cùng mạng WiFi hoặc dây mạng LAN.")
    print(f" 2. Mở trình duyệt web và nhập: http://{lan_ip}:{PORT}")
    print("-" * 65)
    print(" >> Nhấn phím Ctrl + C để dừng Flask Server.")
    print("=" * 65 + "\n")

    # Chạy Flask với host 0.0.0.0 để cho phép tất cả các máy trong mạng LAN truy cập
    app.run(host='0.0.0.0', port=PORT, debug=False)
