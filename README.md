# Kề Bên (tên tạm) — Người đồng hành tin cậy mỗi lần đi viện

Nền tảng đặt **người hỗ trợ phi y tế** cho người bệnh, người nhà và người đặt hộ tại các bệnh viện lớn ở TP.HCM: đi cùng khám, làm thủ tục, trực ca nằm viện, đưa đón, xuất viện, tái khám định kỳ.

> **Phạm vi dịch vụ:** hỗ trợ phi y tế. Chúng tôi **không** khám, chẩn đoán, điều trị hay can thiệp y khoa; **không** hỗ trợ chen hàng, mua số thứ tự. Đơn vị độc lập, không trực thuộc bệnh viện.

## Trạng thái
- Giai đoạn: ý tưởng → thí điểm (xem lộ trình 24 bước).
- Ứng dụng: bản MVP v0.2 chạy trên **iOS, Android và Web** (Expo + Node.js), có bản **demo trực tuyến** bảo vệ bằng mật khẩu.
- ⚠️ Bản demo không dùng để phục vụ khách thật (chưa có SMS OTP, thanh toán thật, đăng ký thương mại điện tử).

## Cấu trúc kho
| Thư mục | Nội dung |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Hồ sơ tổng quan dự án — **đọc trước** |
| [`CHANGELOG.md`](CHANGELOG.md) | Nhật ký thay đổi |
| `00_QuanTri` … `10_BienBanHop` | Tài liệu theo mảng: chiến lược, sản phẩm, kỹ thuật, vận hành, CTV, marketing, tài chính, pháp lý, đối tác, biên bản họp |
| `11_XuatFile/` | File xuất bản (PDF…) — chỉ lưu khi có yêu cầu xuất |
| `99_LuuTru/` | Tài liệu cũ |
| [`03_KyThuat/src/`](03_KyThuat/src) | Mã nguồn: `mobile/` (app Expo) và `server/` (API Node.js) |

## Tài liệu chính
- [Lộ trình khởi nghiệp 24 bước](01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md)
- [Định hướng website & pháp lý](02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md)
- [Kiến trúc ứng dụng](03_KyThuat/03_KienTrucUngDung_v0.3_20261129.md)
- [Hướng dẫn đưa app lên mạng](03_KyThuat/03_HuongDanTrienKhai_v0.1_20261129.md)
- [Nhận diện thương hiệu](06_Marketing/06_NhanDienThuongHieu_v0.1_20261129.md)

## Chạy thử trên máy
Yêu cầu Node.js 24+. Trên Windows PowerShell, nếu `npm` bị chặn, dùng `npm.cmd`.
```powershell
cd 03_KyThuat/src/server; npm.cmd install; npm.cmd start
```
```powershell
cd 03_KyThuat/src/mobile; npm.cmd install; npx.cmd expo start
```
Tài khoản thử và chi tiết: xem [Kiến trúc ứng dụng](03_KyThuat/03_KienTrucUngDung_v0.3_20261129.md) mục 5.

## Triển khai
Bản demo triển khai trên Render bằng [`render.yaml`](render.yaml) và [`03_KyThuat/src/Dockerfile`](03_KyThuat/src/Dockerfile).

---
Kho riêng tư — tài liệu nội bộ của nhóm dự án.
