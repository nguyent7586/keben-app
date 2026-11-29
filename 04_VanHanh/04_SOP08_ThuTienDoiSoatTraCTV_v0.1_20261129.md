# SOP-08 — Thu tiền, đối soát, trả thu nhập CTV

> **Phiên bản:** v0.1 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 04_VanHanh
> **Chủ quy trình:** Nhà sáng lập phụ trách tài chính · **Người thực hiện:** Tài chính, CTV, kế toán dịch vụ
> **Liên quan:** [Định hướng vận hành](04_DinhHuongVanHanh_v0.1_20261129.md) mục 9 · [Mô hình hoà vốn](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md) mục 7 · [Gói trả trước](../02_SanPham/02_DanhMucDichVu_v0.2_20261129.md) mục 6 · CLAUDE.md 6.5 điều 7

---

## 1. Mục đích
Thu đúng, đủ tiền theo phiếu tính tiền; **tách bạch tiền của CTV và tiền của công ty**; trả CTV đúng hạn; phát hiện sớm sai lệch và gian lận.

## 2. Tài khoản ngân hàng
| Tài khoản | Dùng để | Ai được chi |
|---|---|---|
| **TK1 — Thu khách** | Nhận mọi khoản khách thanh toán (chuyển khoản, QR, ví, tiền mặt CTV nộp về) | Chỉ chuyển sang TK2, TK3, hoàn tiền khách |
| **TK2 — Tiền công CTV** | Giữ phần CTV của đơn đã làm và **toàn bộ phần CTV của gói trả trước chưa dùng** | Chỉ trả CTV, hoàn tiền khách |
| **TK3 — Vận hành công ty** | Phần nền tảng đã thực hiện; chi phí công ty | Theo hạn mức duyệt (mục 6) |

> Bậc thủ công có thể dùng 2 tài khoản (TK1 gộp TK2) nhưng **sổ theo dõi phải tách** và số dư TK1 luôn ≥ tiền phải trả CTV + phần gói trả trước chưa dùng. Cách ghi nhận doanh thu (nền tảng trung gian hay tự cung cấp dịch vụ), hoá đơn, khấu trừ thuế thay CTV: **theo hướng dẫn của kế toán** (mô hình hoà vốn mục 7).

## 3. Thu tiền từ khách

### 3.1 Cuối mỗi đơn
1. CTV lập **phiếu tính tiền** trong app: giá gói, phụ phí mức bệnh viện, giờ thêm, việc làm thêm, chi phí thực tế (**bắt buộc ảnh hoá đơn**).
2. Khách xem và bấm **xác nhận** (qua điện thoại: điều phối đọc lại, ghi "khách xác nhận lúc [giờ]").
3. Khách thanh toán:
   - **Ưu tiên:** quét mã QR hoặc chuyển khoản vào **TK1** (nội dung: mã đơn), ví điện tử.
   - **Tiền mặt:** CTV nhận, **chụp ảnh tiền nhận** trong app, đưa khách biên nhận điện tử; nộp về TK1 trong **24 giờ** (chuyển khoản ghi mã đơn).
4. Chi phí thực tế CTV đã ứng giúp (thuốc, đồ mua hộ): khách hoàn cho CTV **cùng lúc thanh toán**, ghi rõ trên phiếu.

### 3.2 Quy định tiền mặt
- CTV **không giữ quá 2.000.000đ** tiền mặt của khách cùng lúc; vượt → nộp ngay.
- Không nhận tiền vào **tài khoản cá nhân** CTV (trừ hoàn chi phí thực tế đã ứng, có hoá đơn).
- Nộp trễ quá 24 giờ: nhắc lần 1; quá 48 giờ hoặc lặp lại → tạm khoá nhận đơn, xử lý theo hợp đồng.

### 3.3 Gói trả trước
- Khách thanh toán toàn bộ vào TK1 → trong ngày chuyển **phần tiền công CTV** sang TK2.
- Phần nền tảng: chỉ chuyển sang TK3 **theo số lượt đã dùng**; phần chưa dùng giữ lại, **tối thiểu 30% làm quỹ hoàn tiền** (danh mục dịch vụ mục 6.1).
- Theo dõi từng gói: số lượt đã dùng, còn lại, hạn dùng.

## 4. Đối soát
### 4.1 Hằng ngày (15 phút, cuối ngày)
- [ ] Mọi đơn đã hoàn thành có phiếu tính tiền khách đã xác nhận
- [ ] Mọi phiếu có khoản thu tương ứng trên TK1 (khớp mã đơn), hoặc đang chờ tiền mặt trong hạn 24 giờ
- [ ] Danh sách tiền mặt CTV chưa nộp
- [ ] Khoản thu không rõ đơn → liên hệ người chuyển trong ngày

### 4.2 Hằng tuần (sáng thứ Hai) — chốt tuần trước
- [ ] Tổng tiền thu = tổng phiếu tính tiền ± hoàn tiền
- [ ] Bảng kê thu nhập từng CTV (mục 5)
- [ ] Số dư TK2 ≥ tiền phải trả CTV + phần CTV của gói trả trước chưa dùng
- [ ] Đối chiếu chi phí thực tế với ảnh hoá đơn
- [ ] Rà dấu hiệu gian lận (mục 7)
- [ ] Người lập và **người kiểm tra là hai người khác nhau**, cùng ký (xác nhận) trên bảng đối soát

### 4.3 Hằng tháng
- Kế toán dịch vụ lập báo cáo doanh thu, chi phí, dòng tiền; so với **mô hình hoà vốn** (số đơn, biên mỗi đơn, chi phí cố định).
- Đối chiếu số dư 3 tài khoản với sổ; báo cáo trong họp tháng.

## 5. Trả thu nhập CTV
| Việc | Thời gian |
|---|---|
| Chốt bảng kê tuần (thứ Hai → Chủ nhật) | Sáng thứ Hai |
| CTV xem bảng kê trong app, phản hồi sai sót | Đến 12h thứ Ba |
| Trả từ TK2 vào tài khoản CTV (đúng tên CTV) | **Trước 17h thứ Tư** |

**Bảng kê gồm:** từng đơn (mã, ngày, gói, giờ thực tế), phần CTV của giá gói + phụ phí + việc làm thêm, thưởng, phụ cấp chờ (dự phòng), khoản trừ (tiền mặt chưa nộp, nếu có, phải có giải thích), khấu trừ thuế (nếu có, theo kế toán), số thực nhận.

- **Trả trễ là lỗi của công ty:** báo trước cho CTV, trả trong 24 giờ sau hạn, xin lỗi.
- **Không trừ tiền CTV** vì khiếu nại khi chưa xác minh xong (SOP-06, SOP-07); không phạt tiền ngoài quy định trong hợp đồng.

## 6. Duyệt chi và hoàn tiền
| Khoản | Người lập | Người duyệt |
|---|---|---|
| Trả CTV theo bảng kê | Tài chính | Nhà sáng lập thứ hai |
| Hoàn tiền khách ≤ 1.000.000đ | Điều phối/CSKH (theo SOP-07) | Tài chính kiểm tra |
| Hoàn tiền khách > 1.000.000đ | Điều phối/CSKH | Nhà sáng lập |
| Chi phí công ty ≤ 5.000.000đ | Người phụ trách | Nhà sáng lập tài chính |
| Chi phí công ty > 5.000.000đ, bồi thường từ quỹ rủi ro | Người phụ trách | **Hai nhà sáng lập** |

Nguyên tắc: **người tạo lệnh chi không tự duyệt**; không ai vừa ghép đơn vừa duyệt tiền cho chính đơn đó.

**Hoàn tiền khách:** về đúng tài khoản, ví đã thanh toán, trong **3 ngày làm việc**; tiền mặt → chuyển khoản vào tài khoản khách cung cấp (tên chủ tài khoản phải khớp tên khách hoặc người đặt). Ghi mã đơn, lý do.

## 7. Dấu hiệu gian lận cần theo dõi
| Dấu hiệu | Có thể là | Việc làm |
|---|---|---|
| Cùng một cặp khách–CTV huỷ đơn sát giờ nhiều lần | Làm riêng ngoài app | Gọi khách hỏi thăm; nhắc CTV về hợp đồng |
| Giờ thêm thường xuyên bất thường ở một CTV | Kê khống giờ | Đối chiếu check-in/out, gọi kiểm tra khách |
| Hoá đơn chi phí thực tế mờ, không rõ nơi bán | Kê khống chi phí | Yêu cầu hoá đơn rõ; không duyệt khi thiếu |
| Tiền mặt nộp chậm lặp lại | Chiếm dụng tiền | Mục 3.2 |
| Khách báo "đã đưa thêm tiền" cho CTV | Nhận tiền ngoài | SOP-07 xác minh; vi phạm đạo đức → CLAUDE.md 5.5 |

## 8. Biểu mẫu
- **Phiếu tính tiền** (trong app): mã đơn, các dòng giá, chi phí thực tế + ảnh hoá đơn, tổng, hình thức thanh toán, giờ khách xác nhận.
- **Sổ tiền mặt CTV:** ngày, mã đơn, số tiền, ảnh, giờ nộp, người kiểm tra.
- **Bảng đối soát tuần:** tổng thu, tổng phiếu, chênh lệch và giải thích, số dư TK1/TK2/TK3, người lập, người kiểm tra.
- **Sổ gói trả trước:** mã gói, khách, ngày mua, số tiền, phần CTV, phần nền tảng, lượt đã dùng, còn lại, hạn, hoàn tiền.

## 9. Không được làm
Dùng tiền TK2 (tiền công CTV, tiền gói chưa dùng) cho chi phí công ty · Nhận tiền khách vào tài khoản cá nhân · Một người vừa lập vừa duyệt chi · Trừ tiền CTV khi chưa xác minh · Hoàn tiền vào tài khoản khác tên khách · Xoá, sửa phiếu tính tiền sau khi khách đã xác nhận (chỉ được lập phiếu điều chỉnh có lý do).

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đầu |
