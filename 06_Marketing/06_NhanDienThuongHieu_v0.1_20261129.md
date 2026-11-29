# Nhận diện thương hiệu & hệ thống thiết kế giao diện

> **Phiên bản:** v0.1 (đề xuất, chờ chốt tên và logo chính thức) · **Ngày:** 2026-11-29 · **Mục:** 06_Marketing
> **Áp dụng trong mã nguồn:** `03_KyThuat/src/mobile/src/components/ui.tsx` (bảng màu `C`, `GRADIENT`, cỡ chữ `F`, bóng đổ `shadow`)

---

## 1. Tinh thần thương hiệu
Dự án là **người đồng hành phi y tế** cho người bệnh và gia đình. Giao diện cần truyền tải 3 cảm xúc:

| Cảm xúc | Thể hiện bằng |
|---|---|
| **Tin cậy, an toàn** | Xanh ngọc đậm, bố cục gọn, huy hiệu xác minh, giá minh bạch |
| **Ấm áp, quan tâm** | Cam đào cho điểm nhấn, bo góc mềm, lời chào theo buổi, biểu tượng trái tim |
| **Bình tĩnh, dễ dùng** | Nền trắng ngà, chữ to rõ, ít màu chói, khoảng trắng rộng (phù hợp người lớn tuổi) |

**Những điều tránh:** màu đỏ cấp cứu, dấu chữ thập y tế (dễ hiểu nhầm là cơ sở khám chữa bệnh), màu cam đậm toàn màn hình (trùng nhận diện ứng dụng giúp việc phổ biến), ảnh bệnh nhân gây cảm giác nặng nề.

## 2. Bảng màu

| Vai trò | Tên | Mã màu | Dùng cho |
|---|---|---|---|
| Chính | Xanh ngọc Kề Bên | `#0F766E` | Nút chính, tab đang chọn, đầu trang, liên kết |
| Chính đậm | Xanh rêu đậm | `#134E4A` | Chuyển màu đầu trang, chữ trên nền xanh nhạt |
| Chính nhạt | Xanh sương | `#E6F4F1` | Nền thẻ thông tin, chip đang chọn, nút phụ |
| Nhấn | Cam đào | `#EE7F55` | Nhãn "Phổ biến", nút "Đặt lại", số thông báo, ưu đãi |
| Nhấn nhạt | Cam sữa | `#FDEEE7` | Nền thẻ mời ứng tuyển, nút "Đặt lại" |
| Nền | Trắng ngà | `#F6F7F5` | Nền màn hình |
| Chữ | Xanh than | `#1C2B33` | Chữ chính |
| Chữ phụ | Xám xanh | `#64748B` | Mô tả, chú thích |
| Thành công | Xanh lá | `#16A34A` | Đã xác minh, hoàn thành, giảm giá |
| Cảnh báo | Hổ phách | `#B7791F` | Lưu ý chăm sóc, thông báo phạm vi dịch vụ |
| Lỗi | Đỏ dịu | `#DC4C4C` | Lỗi, hủy, chặn (dùng tiết chế) |

**Màu theo dịch vụ** (cùng độ sáng để lưới dịch vụ hài hòa): Đi cùng khám `#0F766E` · Trực ca `#6D5BD0` · Đưa đón `#2563EB` · Nhập viện `#D97706` · Mua hộ `#16A34A` · Xuất viện `#0891B2` · Tái khám `#DB2777` · Gói tháng `#EE7F55`.

**Độ tương phản:** chữ trắng trên `#0F766E` và chữ `#1C2B33` trên nền trắng đều đạt mức AA (≥ 4,5:1) cho chữ thường.

## 3. Kiểu chữ
- **Be Vietnam Pro** — phông chữ thiết kế riêng cho tiếng Việt (dấu cân đối, rõ ở cỡ nhỏ), giấy phép SIL Open Font License 1.1, **dùng thương mại miễn phí**.
- Độ đậm: 400 (nội dung), 500 (nhãn), 600 (nút, tiêu đề phụ), 700 (tiêu đề), 800 (số liệu lớn, tên thương hiệu).
- Cỡ chữ: 12,5 · 14,5 · **16,5 (chữ thường)** · 19 · 23 · 28. Không dùng chữ nhỏ hơn 12 trong app.

## 4. Biểu tượng & hình ảnh
- Bộ biểu tượng **Ionicons** (dạng nét khi chưa chọn, dạng đặc khi đang chọn). Không dùng emoji trong giao diện chính vì hiển thị khác nhau giữa các điện thoại.
- Đặt biểu tượng trong ô bo tròn nền nhạt cùng màu (độ trong suốt ~9%).
- Biểu trưng tạm: trái tim xanh ngọc trong vòng tròn viền cam đào → thay bằng logo chính thức khi chốt tên (xem CLAUDE.md mục 7).

## 5. Thành phần giao diện
| Thành phần | Quy tắc |
|---|---|
| Bo góc | Thẻ 18–20px · Nút 14px · Ô nhập 13px · Chip 12px · Đầu trang 28px (góc dưới) |
| Bóng đổ | 3 mức nhẹ: thẻ (1), thẻ nổi (2), thanh dưới/thanh tab (3); không dùng viền đậm |
| Nút | Chính (xanh ngọc) · Nhấn (cam đào, dùng ít) · Phụ (xanh sương) · Viền (trắng) · Nguy hiểm (đỏ nhạt); cao tối thiểu 52px |
| Ô nhập | Viền 1,5px, chuyển sang xanh ngọc khi đang nhập |
| Trạng thái đơn | Chờ ghép: hổ phách · Đã nhận/đang đến: xanh dương · Đang hỗ trợ: xanh lá · Hoàn thành: xám · Đã hủy: đỏ |
| Màn trống | Biểu tượng lớn trong vòng tròn xanh sương + câu ngắn + 1 nút hành động |

## 6. Giọng văn
- Xưng "bạn", ấm áp, ngắn gọn; tránh từ ngữ y khoa và gây lo lắng.
- Ví dụ: "Chào buổi sáng", "Bạn cần hỗ trợ gì hôm nay?", "Có người đồng hành, cả nhà yên tâm".

## 7. Việc cần làm tiếp
- [ ] Chốt tên → thuê thiết kế logo chính thức theo bảng màu này
- [ ] Bộ ảnh thật (CTV mặc đồng phục, có đồng ý) cho website, băng-rôn
- [ ] Đồng phục, thẻ tên CTV theo màu xanh ngọc + cam đào
- [ ] Kiểm thử giao diện với 5–10 người lớn tuổi

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đề xuất đầu tiên, đã áp dụng trong app v0.2.1 |
