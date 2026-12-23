# Hướng Dẫn Triển Khai & Cập Nhật — HQMT • English Hub

## 1. Kiến trúc Tách biệt Code & Dữ liệu (Update Code Không Mất Data)

Hệ thống lưu toàn bộ dữ liệu người dùng (tài khoản đăng nhập, mật khẩu đã mã hóa, tiến độ học, từ vựng cá nhân, bài viết Writing, kết quả Placement Test, bảng xếp hạng, bản sao lưu tự động) vào thư mục **`DATA_DIR`** nằm **BÊN NGOÀI** thư mục chứa code Git:

```text
/home/hosting-user/
├── ielts-mastery-hub/        <-- Thư mục Code Git (git pull / upload vào đây)
│   ├── server.js             (Backend Node.js thuần - hỗ trợ Node v24 LTS)
│   ├── package.json
│   ├── .htaccess             (Dùng nếu chạy PHP Apache)
│   ├── php-api/              (Backend PHP 8+)
│   ├── src/storage.js
│   ├── data/base_vocab.json
│   └── public/               (Giao diện + PWA manifest + Service Worker)
│
└── hqmt-english-data/        <-- Thư mục DATA_DIR (CHỨA TOÀN BỘ DATA ĐĂNG NHẬP & HỌC TẬP)
    ├── users_index.json
    ├── users/*.json          (Tài khoản & tiến độ từng học viên)
    ├── center_vocab.json     (Từ vựng Admin thêm cho trung tâm)
    ├── announcements.json    (Thông báo trung tâm)
    └── backups/              (Tự động sao lưu mỗi ngày)
```

### Tại sao khi Update Code (`git pull` hoặc upload đè) không mất Data?
1. Thư mục `../hqmt-english-data/` nằm ở cấp ngoài repo Git và đã được liệt kê trong `.gitignore`. Khi bạn chạy `git pull` hoặc upload code mới, dữ liệu đăng nhập & học tập của học viên **không bao giờ bị xóa hay ghi đè**.
2. Mỗi file dữ liệu học viên có `schemaVersion: 4`. Khi bản web mới có thêm tính năng mới, hệ thống tự động nâng cấp dữ liệu cũ sang cấu trúc mới mà **giữ nguyên toàn bộ từ đã thuộc, streak, XP, bài viết, ghi chú**.

---

## 2. Đưa lên Hosting Node.js (Khuyên dùng Node.js v24 LTS)

1. Clone repo hoặc upload code lên hosting.
2. Tạo file `.env` (copy từ `.env.example`) với nội dung:
   - `APP_SECRET`: chuỗi bí mật ngẫu nhiên dài.
   - `DATA_DIR=../hqmt-english-data`
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD`: tài khoản Quản trị viên mặc định.
3. Trong cPanel -> **Setup Node.js App**:
   - **Node.js version**: `Node.js v24 (LTS)`
   - **Application startup file**: `server.js`
   - Bấm **Start / Restart**.

---

## 3. Tài khoản Quản trị Trung tâm (Admin)

- Email mặc định: `admin@hqmthub.local`
- Mật khẩu mặc định: `Admin@2026!`
- Sau khi đăng nhập Admin, bạn có thể đổi mật khẩu ngay trong mục **Hồ sơ**, và mở **Quản trị Trung tâm** để quản lý học viên, thêm từ vựng và đăng thông báo.
