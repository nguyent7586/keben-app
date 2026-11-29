# Mô hình tài chính tinh gọn: chi phí ban đầu thấp nhất, hoàn vốn nhanh nhất

> **Phiên bản:** v0.1 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 07_TaiChinh
> **Liên quan:** [CLAUDE.md mục 6](../CLAUDE.md) · [Lộ trình khởi nghiệp](../01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md) · Công cụ tính: [`_CongCu/mo_hinh_hoa_von.py`](_CongCu/mo_hinh_hoa_von.py)
>
> ⚠️ **Mọi con số trong tài liệu là GIẢ ĐỊNH để lập mô hình, chưa phải số liệu thực.** Nguồn: bảng giá tham khảo ở CLAUDE.md mục 6.2 và ước tính của nhóm. Phải thay bằng số thực sau 2–3 tháng thí điểm. Các điểm về thuế, pháp lý ở mục 7 phải được kế toán hoặc luật sư xác nhận.

---

## 1. Kết luận nhanh

| Chỉ tiêu | Cách làm thông thường | **Cách làm tinh gọn (đề xuất)** |
|---|---|---|
| Đầu tư ban đầu | 400–900 triệu (thuê làm app, văn phòng, tuyển đội ngũ) | **≈ 55 triệu**, cộng quỹ dự phòng 72 triệu, **tổng chuẩn bị ≈ 127 triệu** |
| Chi phí cố định tháng đầu | ≈ 150 triệu | **≈ 12 triệu** |
| Số đơn cần để hoà vốn tháng | ≈ 2.400 đơn/tháng (80 đơn/ngày) | **≈ 193 đơn/tháng (6–7 đơn/ngày)** |
| Tháng bắt đầu có lãi (kịch bản cơ sở) | Sau 18–24 tháng (thường phải gọi vốn trước) | **Tháng 5** |
| Tháng thu hồi toàn bộ vốn (kịch bản cơ sở) | Ngoài 24 tháng | **Tháng 13**; tháng 8–9 nếu áp dụng đủ 3 đòn bẩy (mục 5) |

**Ba nguyên tắc tạo ra khác biệt:**
1. **Chi phí cố định gần bằng 0, chi phí theo đơn là chủ yếu.** CTV nhận tiền theo đơn, đối tác giới thiệu nhận hoa hồng theo đơn. Không đơn thì gần như không tốn tiền.
2. **Chỉ tăng chi phí cố định khi số đơn đã vượt điểm hoà vốn của mức chi phí mới** ("kỷ luật lên bậc", mục 4). Đây là đòn bẩy lớn nhất: tăng chi phí sớm có thể kéo dài thời gian hoàn vốn ra ngoài 24 tháng.
3. **Ưu tiên đơn có biên lớn và lặp lại:** trực ca nằm viện, gói tháng cho bệnh nhân chạy thận/hoá trị, hợp đồng doanh nghiệp.

---

## 2. Biên lợi nhuận trên mỗi đơn (unit economics)

Giả định: hoa hồng nền tảng 22%, giá khách trả đã gồm thuế GTGT (tính thận trọng 10% trên phần hoa hồng), phí cổng thanh toán 1,5%, hoa hồng giới thiệu và khuyến mãi bình quân 8.000đ/đơn, chi phí xử lý đơn (gọi điện, tin nhắn Zalo, SMS) 5.000đ/đơn.

| Dịch vụ | Giá khách trả | Hoa hồng 22% | Sau thuế GTGT | Trừ chi phí theo đơn* | **Biên đóng góp/đơn** |
|---|---|---|---|---|---|
| Đi cùng khám 4 giờ | 300.000 | 66.000 | 60.000 | −20.500 | **≈ 39.500** |
| Trực ca ngày 12 giờ | 525.000 | 115.500 | 105.000 | −25.900 | **≈ 79.100** |
| Trực ca đêm 12 giờ | 600.000 | 132.000 | 120.000 | −27.000 | **≈ 93.000** |

\* Gồm phí thanh toán, quỹ rủi ro/bảo hiểm CTV (3.000–5.000đ), hoa hồng giới thiệu, chi phí xử lý đơn.

- **Cơ cấu cơ sở** (50% đi khám, 30% ca ngày, 20% ca đêm): giá trung bình 427.500đ, **biên trung bình ≈ 62.100đ/đơn**.
- Một ca trực đêm đem lại biên gấp **2,4 lần** một lượt đi khám. Đơn ca trực ít tốn công điều phối hơn tính theo doanh thu, nên cần được đẩy mạnh.
- So với ví dụ ở CLAUDE.md 6.4 (48.500đ), con số ở đây thấp hơn vì đã tính thêm thuế GTGT trên hoa hồng, chi phí giới thiệu và khuyến mãi.

---

## 3. Đầu tư ban đầu tối thiểu (một lần)

Nguyên tắc: **không thuê làm app** (bản MVP đã có sẵn, xem [03_KyThuat](../03_KyThuat/03_KienTrucUngDung_v0.2_20261129.md)), **không thuê văn phòng**, **không tuyển nhân viên chính thức trước khi có đơn**.

| Hạng mục | Số tiền (triệu đồng) | Ghi chú cách tiết kiệm |
|---|---|---|
| Thành lập công ty TNHH (con dấu, chữ ký số, tài khoản ngân hàng) | 4 | Tự làm hồ sơ trên Cổng dịch vụ công thay vì thuê dịch vụ trọn gói |
| Tư vấn luật: điều khoản sử dụng, chính sách quyền riêng tư, hợp đồng CTV | 12 | Đã có bản nháp trong app, chỉ cần luật sư **rà soát** thay vì soạn từ đầu |
| Đăng ký nhãn hiệu (1 nhóm), thông báo website/app thương mại điện tử | 5 | Tra cứu trùng tên trước để không mất phí nộp lại |
| Tài khoản nhà phát triển App Store (99 USD/năm) và Google Play (25 USD) | 3,5 | Có thể hoãn: giai đoạn đầu dùng bản web và Zalo OA |
| Đồng phục và thẻ tên có mã QR cho 15 CTV | 5 | Đặt theo lô nhỏ, áo thun in logo |
| Khoá đào tạo đầu tiên (tài liệu, địa điểm, trả công ca đi kèm) | 8 | Dùng phòng họp miễn phí của vườn ươm hoặc quán cà phê |
| Standee, tờ rơi QR, danh thiếp | 5 | In theo từng bệnh viện thí điểm, không in đại trà |
| Quỹ rủi ro sự cố ban đầu (bồi thường, bảo hiểm tai nạn CTV năm đầu) | 10 | **Không cắt khoản này** vì đây là uy tín của dịch vụ |
| Dự phòng phát sinh | 2,5 | |
| **Tổng đầu tư một lần** | **55** | |
| Quỹ dự phòng 6 tháng chi phí cố định (12 triệu × 6) | 72 | Theo nguyên tắc ở CLAUDE.md 6.5; gửi tiết kiệm, không tiêu |
| **Tổng vốn cần chuẩn bị** | **127** | Đủ cho cả kịch bản thận trọng (đáy tiền mặt −96 triệu) |

> Lý lịch tư pháp và giấy khám sức khoẻ: CTV tự làm (chi phí thấp, là điều kiện tuyển dụng phổ biến). Có thể hoàn lại cho CTV sau 20 đơn đầu để giữ chân người tốt.

---

## 4. Chi phí cố định theo bậc ("kỷ luật lên bậc")

Thay vì dự toán một mức chi phí cố định lớn ngay từ đầu, chia thành 3 bậc. **Chỉ lên bậc khi số đơn thực tế đã vượt điểm hoà vốn của bậc mới, duy trì được 1 tháng.**

| Bậc | Chi phí cố định/tháng | Nội dung chính | Hoà vốn tại | Điều kiện lên bậc |
|---|---|---|---|---|
| **A. Thủ công** | 12 triệu | Kế toán dịch vụ 1,5; hotline, Zalo OA, Google Workspace 0,8; máy chủ, tên miền 0,5; marketing nội dung và quảng cáo thử 6; đi lại, in ấn 2; khác và dự phòng 1,2. **Nhà sáng lập tự điều phối, chưa nhận lương** | 193 đơn/tháng (6–7/ngày) | Khởi đầu |
| **B. Có điều phối** | 32 triệu | Bậc A + 1 điều phối toàn thời gian 9 (kèm bảo hiểm bắt buộc ≈ 2); marketing thêm 8; điểm tư vấn chia sẻ gần bệnh viện 1 | 515 đơn/tháng (≈ 17/ngày) | ≥ 520 đơn/tháng |
| **C. Đội lõi** | 85 triệu | Bậc B + lương 2 nhà sáng lập 24 (kèm bảo hiểm ≈ 5); 1 CSKH 8; marketing thêm 10; chỗ làm việc chung 4; phần mềm, SMS 2 | 1.369 đơn/tháng (≈ 46/ngày) | ≥ 1.380 đơn/tháng |

**Vì sao kỷ luật này quan trọng (cùng số đơn, chỉ khác thời điểm tăng chi phí):**

| Cách lên bậc | Tháng có lãi | Tháng hoàn vốn | Đáy tiền mặt |
|---|---|---|---|
| Lên bậc sớm (B ở 250 đơn, C ở 900 đơn) | Tháng 5, rồi lỗ lại khi lên bậc | **Chưa hoàn vốn sau 24 tháng** | −156 triệu |
| **Kỷ luật lên bậc (B ở 520 đơn, C ở 1.380 đơn)** | Tháng 5 | **Tháng 13** | −80 triệu |

---

## 5. Dự phóng 24 tháng và thời gian hoàn vốn

Số đơn kịch bản cơ sở (giả định): tháng 1: 40 → tháng 6: 260 → tháng 12: 750 → tháng 24: 1.740 đơn/tháng. Kịch bản thận trọng bằng 60%, khả quan bằng 140% số đơn này.

### 5.1 Kịch bản cơ sở (đã áp dụng kỷ luật lên bậc), đơn vị triệu đồng
| Tháng | Đơn/tháng | Bậc | Lãi/lỗ tháng | Luỹ kế (gồm 55 triệu đầu tư) |
|---|---|---|---|---|
| 1 | 40 | A | −9,5 | −64,5 |
| 3 | 110 | A | −5,2 | −77,3 |
| 4 | 150 | A | −2,7 | **−80,0 (đáy)** |
| 5 | 200 | A | +0,4 | −79,6 · **bắt đầu có lãi** |
| 8 | 400 | A | +12,8 | −54,1 |
| 9 | 480 | A | +17,8 | −36,3 |
| 10 | 560 | B | +2,8 | −33,6 |
| 12 | 750 | B | +14,6 | −10,7 |
| 13 | 840 | B | +20,2 | **+9,5 · hoàn vốn** |
| 19 | 1.340 | B | +51,2 | +241,6 |
| 20 | 1.420 | C | +3,2 | +244,7 |
| 24 | 1.740 | C | +23,0 | +307,1 |

### 5.2 So sánh ba kịch bản
| Kịch bản | Tháng có lãi | Tháng hoàn vốn | Vốn tối đa cần (đáy tiền mặt) |
|---|---|---|---|
| Thận trọng (60% số đơn) | 7 | 18 | 96 triệu |
| **Cơ sở** | **5** | **13** | **80 triệu** |
| Khả quan (140% số đơn) | 4 | 11 | 72 triệu |

### 5.3 Đòn bẩy rút ngắn thời gian hoàn vốn (trên nền kịch bản cơ sở)
| Đòn bẩy | Tháng hoàn vốn | Cách làm |
|---|---|---|
| Không áp dụng gì thêm | 13 | |
| Hoa hồng 25% thay vì 22% | 11 | Áp dụng cho phụ phí đêm, lễ Tết, đơn gấp; giữ nguyên phần CTV nhận ở dịch vụ cơ bản |
| Cơ cấu nghiêng ca trực (30% khám, 40% ca ngày, 30% ca đêm) | 11 | Gói "trực ca nằm viện", hợp tác khoa nội trú, nhà trọ người nhà bệnh nhân |
| 1 hợp đồng doanh nghiệp lãi gộp 8 triệu/tháng từ tháng 4 | 9 | Phúc lợi chăm cha mẹ nhân viên, công ty bảo hiểm, phòng khám chuyển tuyến |
| **Kết hợp cả 3** | **8** | Biên trung bình tăng lên ≈ 84.500đ/đơn; hoà vốn bậc A chỉ còn 142 đơn/tháng |

> Chạy lại với số của nhóm: sửa các giả định ở đầu file [`_CongCu/mo_hinh_hoa_von.py`](_CongCu/mo_hinh_hoa_von.py) rồi chạy `python 07_TaiChinh/_CongCu/mo_hinh_hoa_von.py`.

---

## 6. Kế hoạch hành động để hoàn vốn nhanh

### 6.1 Giảm chi phí ban đầu
- **Công nghệ:** dùng MVP sẵn có. Giai đoạn đầu chạy bản web và Zalo OA, chưa cần đưa lên kho ứng dụng. Máy chủ ảo trong nước khoảng 100–300 nghìn/tháng khi vận hành thật.
- **Con người:** nhà sáng lập tự điều phối và chăm sóc khách đến khoảng 500 đơn/tháng. CTV là cộng tác viên hưởng theo đơn, không trả lương cứng.
- **Mặt bằng:** không thuê văn phòng. Đặt điểm tư vấn ở nhà trọ, quán nước, nhà thuốc gần viện, trả bằng **hoa hồng giới thiệu theo đơn** thay vì tiền thuê.
- **Marketing:** ưu tiên kênh không tốn tiền hoặc chỉ trả khi có đơn: video hướng dẫn thủ tục từng bệnh viện, nhóm bệnh nhân, Google Maps, giới thiệu bạn bè. Quảng cáo trả phí chỉ chạy thử từng khoản nhỏ 1–2 triệu, giữ lại kênh nào có chi phí có 1 khách dưới 100.000đ.
- **Hỗ trợ khởi nghiệp:** đăng ký vườn ươm, cuộc thi khởi nghiệp, chương trình hỗ trợ của TP.HCM để có chỗ làm việc, tư vấn pháp lý miễn phí và có thể nhận tài trợ không hoàn lại.

### 6.2 Tăng doanh thu trên mỗi khách
- **Bán gói tháng ngay từ đầu** cho bệnh nhân chạy thận, hoá trị, tái khám định kỳ. Thu trước nên dòng tiền tốt hơn và giữ chân khách.
- **Cho khách chọn lại CTV quen**, nhắc lịch tái khám để khách quay lại (mục tiêu > 30%).
- **Bán thêm dịch vụ đi kèm:** giờ phát sinh, đưa đón, mua đồ giao vào viện.
- **Phụ phí minh bạch** cho đêm, lễ Tết, đơn gấp (đã có trong app).

### 6.3 Quản lý dòng tiền
- **Thu tiền trước khi thực hiện** (chuyển khoản/VietQR), trả CTV theo tuần. Lưu ý: tiền của CTV **không phải doanh thu**, phải tách tài khoản và đối soát hàng tuần (CLAUDE.md 6.5 điều 7). Không dùng khoản này để chi tiêu.
- Khuyến mãi chỉ khi LTV/CAC ≥ 3; tối đa 1 ưu đãi đơn đầu/khách.
- Theo dõi hằng tuần: số đơn, biên trung bình, tỉ lệ huỷ, chi phí có 1 khách, số dư tiền mặt so với "đáy" dự kiến.

### 6.4 Mốc kiểm tra (dừng hay đi tiếp)
| Mốc | Chỉ tiêu cần đạt | Nếu không đạt |
|---|---|---|
| Hết tháng 3 | ≥ 100 đơn/tháng, khách quay lại ≥ 20%, đánh giá ≥ 4,5/5 | Rà lại giá, dịch vụ, bệnh viện; chưa chi thêm marketing |
| Hết tháng 6 | ≥ 250 đơn/tháng, có lãi tháng, ≥ 1 khách doanh nghiệp đang đàm phán | Thu hẹp còn 1 dịch vụ mạnh nhất; cân nhắc dừng |
| Hết tháng 12 | ≥ 700 đơn/tháng, luỹ kế gần hoà vốn | Chưa gọi vốn mở rộng; tối ưu tại TP.HCM |

---

## 7. Lưu ý thuế và pháp lý ảnh hưởng trực tiếp đến hoàn vốn (cần kế toán xác nhận)

1. **Mô hình ghi nhận doanh thu là quyết định tài chính lớn nhất.** Nếu công ty là **nền tảng trung gian** (doanh thu là hoa hồng), thuế GTGT chỉ tính trên khoảng 66.000đ của một đơn 300.000đ. Nếu công ty **tự cung cấp dịch vụ** (doanh thu là toàn bộ giá trị đơn), thuế GTGT có thể tính trên toàn bộ 300.000đ, tức 24.000–30.000đ/đơn, làm mất gần hết biên lợi nhuận. Hợp đồng CTV, điều khoản sử dụng và hoá đơn phải nhất quán với mô hình đã chọn.
2. **Khấu trừ thuế thay cho CTV:** nền tảng thương mại điện tử có chức năng thanh toán có thể phải khấu trừ và nộp thuế thay cho cá nhân (theo quy định về quản lý thuế với hoạt động thương mại điện tử, ví dụ Nghị định 117/2025/NĐ-CP). Điều này ảnh hưởng thu nhập thực nhận của CTV, nên cần tính vào bảng giá.
3. **Ưu đãi cho doanh nghiệp nhỏ mới thành lập:** theo Nghị quyết 198/2025/QH15 về phát triển kinh tế tư nhân, doanh nghiệp nhỏ và vừa thành lập mới có thể được miễn thuế thu nhập doanh nghiệp trong 3 năm, và lệ phí môn bài được bãi bỏ từ năm 2026. Cần kế toán xác nhận điều kiện áp dụng và đưa vào mô hình.
4. **Bảo hiểm bắt buộc:** nhân viên ký hợp đồng lao động (điều phối, CSKH) phát sinh bảo hiểm xã hội, y tế, thất nghiệp. Mô hình đã tính tạm khoảng 21,5% lương.
5. **Không cắt các khoản bảo vệ uy tín:** quỹ rủi ro, bảo hiểm tai nạn CTV, xác minh lý lịch, bảo vệ dữ liệu sức khoẻ. Một sự cố mất đồ hay lộ dữ liệu có thể đóng cửa dự án nhanh hơn mọi khoản lỗ.

---

## 8. Việc cần làm tiếp
- [ ] Nhóm duyệt các giả định: giá, hoa hồng, chi phí bậc A, tốc độ tăng đơn.
- [ ] Hỏi kế toán về mô hình doanh thu (trung gian hay tự cung cấp), thuế GTGT, khấu trừ thuế CTV, ưu đãi doanh nghiệp nhỏ và vừa.
- [ ] Sau 2–3 tháng thí điểm: thay giả định bằng số thực, nâng lên v1.0.
- [ ] (Tuỳ chọn) Chuyển mô hình sang file Excel để cả nhóm chỉnh trực tiếp.

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đầu: biên theo dịch vụ, đầu tư tối thiểu 55 triệu, 3 bậc chi phí, dự phóng 24 tháng, đòn bẩy hoàn vốn |
