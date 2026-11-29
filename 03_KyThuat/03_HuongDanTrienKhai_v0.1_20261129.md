# Hướng dẫn đưa app lên mạng (bản demo trực tuyến)

> **Phiên bản:** v0.1 · **Ngày:** 2026-11-29 · **Mục:** 03_KyThuat
> **Liên quan:** [Kiến trúc ứng dụng](03_KienTrucUngDung_v0.2_20261129.md) · [Pháp lý website](../02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md)

---

## 0. Bản demo đang chạy
| Mục | Thông tin |
|---|---|
| Địa chỉ | **https://keben-demo.onrender.com** |
| Nền tảng | Render, gói Free, máy chủ Singapore, tự triển khai lại khi đẩy mã lên nhánh `main` của `github.com/nguyent7586/keben-app` |
| Đăng nhập trang | Trang nhập mật khẩu riêng: chỉ cần nhập mật khẩu `SITE_PASSWORD` (do trưởng dự án giữ, đổi trong Render → keben-demo → Environment). Chạy được cả khi mở link trong Zalo, Facebook. Nhập sai 10 lần bị khóa 10 phút |
| Kiểm tra 2026-11-29 | `/api/health` → `{"ok":true}`; chưa nhập mật khẩu → trang 401, API 401 |

> Lưu ý: lần tạo đầu tiên ô `SITE_PASSWORD` để trống nên Render bỏ qua biến này và trang mở công khai vài phút; đã bổ sung trong mục Environment. Khi tạo lại dịch vụ, luôn kiểm tra trang hỏi mật khẩu trước khi chia sẻ link.

## 1. Bản demo trực tuyến là gì
Một địa chỉ web (ví dụ `https://keben-demo.onrender.com`) để **nhóm dự án, nhà đầu tư, đối tác** mở app trên điện thoại hoặc máy tính mà không cần cài đặt.

| Đặc điểm | Chi tiết |
|---|---|
| Kiến trúc | **Một máy chủ** phục vụ cả giao diện web và API (`/api`) — đóng gói bằng Docker (`03_KyThuat/src/Dockerfile`) |
| Bảo vệ | **Mật khẩu truy cập toàn trang** (`SITE_PASSWORD`): trang nhập mật khẩu riêng (không dùng hộp hỏi mật khẩu của trình duyệt vì Zalo/Facebook không hỗ trợ); API chỉ trả lời trình duyệt đã nhập đúng |
| Đăng nhập trong app | Chế độ demo (`DEMO_MODE=true`) hiện mã OTP ngay trên màn hình vì **chưa có nhà cung cấp SMS** |
| Cảnh báo | Dải "Bản demo thử nghiệm · Không nhập thông tin sức khỏe, số điện thoại thật" trên mọi màn hình |
| Tìm kiếm Google | Chặn lập chỉ mục (`X-Robots-Tag: noindex`) |
| Dữ liệu | Dữ liệu mẫu (10 bệnh viện, 7 dịch vụ, tài khoản thử). Gói miễn phí **xóa dữ liệu khi máy chủ khởi động lại** |

> ⚖️ **Không dùng bản demo để phục vụ khách thật.** Trước khi vận hành thật cần: thông báo/đăng ký TMĐT với cơ quan quản lý, SMS OTP thật, thanh toán thật, máy chủ có lưu trữ bền vững và sao lưu, chính sách do luật sư duyệt (xem mục 6).

## 2. Lựa chọn nền tảng

| Nền tảng | Chi phí | Ưu điểm | Hạn chế |
|---|---|---|---|
| **Render** (đề xuất cho demo) | Miễn phí | Cấu hình sẵn trong `render.yaml`, tự build từ GitHub, HTTPS miễn phí, máy chủ Singapore | Ngủ sau 15 phút không dùng (lần mở đầu chờ ~1 phút); dữ liệu bị xóa khi khởi động lại |
| Render gói trả phí + ổ đĩa | ~7 USD/tháng + ổ đĩa | Không ngủ, dữ liệu được giữ | Tốn phí |
| Railway / Fly.io | ~5 USD/tháng | Có ổ đĩa lưu dữ liệu | Cần cài công cụ dòng lệnh |
| Máy chủ ảo (VPS) tại Việt Nam | 100–300 nghìn/tháng | Dữ liệu đặt trong nước (thuận lợi cho bảo vệ dữ liệu cá nhân) | Phải tự quản trị |

**Đề xuất:** dùng **Render miễn phí** cho giai đoạn trình diễn; khi thí điểm có khách thật chuyển sang **VPS trong nước hoặc gói trả phí có ổ đĩa + PostgreSQL**.

## 3. Các bước triển khai lên Render (khoảng 15 phút)

**Bước 1 — Kho mã trên GitHub** (người dùng tự tạo tài khoản)
1. Tạo tài khoản tại github.com (nếu chưa có).
2. Tạo kho **Private** (riêng tư), ví dụ `keben-app`, không chọn tạo README.
3. Gửi đường dẫn kho cho người phụ trách kỹ thuật/Claude để đẩy mã lên:
   ```powershell
   git remote add origin https://github.com/<tên-tài-khoản>/keben-app.git
   ```
   ```powershell
   git push -u origin main
   ```
   Lần đầu Windows sẽ mở trình duyệt để bạn đăng nhập GitHub.

**Bước 2 — Tạo dịch vụ trên Render** (người dùng tự tạo tài khoản)
1. Đăng ký tại render.com bằng tài khoản GitHub.
2. Chọn **New → Blueprint**, chọn kho `keben-app`. Render đọc file `render.yaml`.
3. Ở ô **SITE_PASSWORD**, nhập mật khẩu bạn muốn chia sẻ cho người xem demo (tối thiểu 12 ký tự).
4. Bấm **Apply / Deploy**. Chờ build 5–10 phút.
5. Mở địa chỉ `https://keben-demo.onrender.com` (hoặc tên Render cấp) → nhập tên `demo` + mật khẩu.

**Bước 3 — Cập nhật về sau:** mỗi lần đẩy mã mới lên nhánh `main`, Render tự build lại.

## 4. Biến môi trường

| Biến | Bắt buộc | Ý nghĩa |
|---|---|---|
| `AUTH_SECRET` | ✓ | Khóa ký phiên đăng nhập (Render tự tạo ngẫu nhiên) |
| `NODE_ENV` | ✓ | `production` (đặt sẵn trong Dockerfile) |
| `DEMO_MODE` | | `true` = hiện mã OTP trên màn hình, hiện dải cảnh báo demo, chặn Google |
| `SITE_USER` / `SITE_PASSWORD` | Nên có | Mật khẩu truy cập toàn trang |
| `HOTLINE`, `APP_NAME` | | Số tổng đài, tên app hiển thị |
| `PORT`, `DB_PATH`, `WEB_DIR` | | Cổng (10000), nơi lưu CSDL, thư mục web — đã đặt trong Dockerfile |

## 5. Tài khoản để trình diễn
Sau khi nhập mật khẩu trang, đăng nhập bằng các số thử nghiệm (mã OTP hiện trên màn hình):

| Vai trò | Số điện thoại |
|---|---|
| Quản trị | 0900000001 |
| Khách hàng | 0900000002 (hoặc số mới bất kỳ) |
| Cộng tác viên | 0900000011, 0900000012 |

## 6. Trước khi vận hành thật (không phải demo)
- [ ] Tắt `DEMO_MODE`, tích hợp SMS/Zalo ZNS cho OTP
- [ ] Đổi tài khoản quản trị (không dùng số thử nghiệm), xóa dữ liệu mẫu
- [ ] CSDL bền vững (PostgreSQL hoặc ổ đĩa), sao lưu tự động hằng ngày
- [ ] Tên miền `.vn` riêng, HTTPS
- [ ] Thông báo/đăng ký website–ứng dụng TMĐT; gắn thông tin doanh nghiệp ở chân trang
- [ ] Đánh giá tác động xử lý dữ liệu cá nhân; cân nhắc đặt máy chủ trong nước
- [ ] Giám sát lỗi, giới hạn tần suất truy cập, kiểm thử bảo mật

## 7. Kết quả kiểm tra trên máy (2026-11-29)
Chạy bản production cục bộ (`NODE_ENV=production`, `DEMO_MODE=true`, có `SITE_PASSWORD`):
- Mở trang khi chưa nhập mật khẩu → 401; sai mật khẩu → 401; đúng mật khẩu → vào được và nhận cookie.
- Gọi API khi chưa có cookie → 401; có cookie → 200. `/api/health` luôn mở (cho nền tảng kiểm tra).
- Đường dẫn trực tiếp như `/customer/home` trả về app (SPA); có header `noindex`.
- Giao diện web hiển thị dải cảnh báo demo, gọi API cùng địa chỉ, không lỗi.
- **Chưa thử:** build Docker (máy chưa cài Docker) — Render sẽ build trên máy chủ của họ.

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đầu: Docker, Render Blueprint, mật khẩu trang, chế độ demo |
