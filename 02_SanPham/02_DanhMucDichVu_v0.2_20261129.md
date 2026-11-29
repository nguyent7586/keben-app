# Danh mục 20 dịch vụ và 18 gói trả trước: công việc, giá đề xuất

> **Phiên bản:** v0.2 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 02_SanPham
> **Liên quan:** [CLAUDE.md mục 2.2 và 6.2](../CLAUDE.md) · [Mô hình hoà vốn tinh gọn](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md)
>
> ⚠️ **Giá và thời lượng là GIẢ ĐỊNH**, dựa trên bảng giá tham khảo ở CLAUDE.md 6.2 và ước tính của nhóm, chưa khảo sát thị trường. Cần kiểm chứng ở Giai đoạn 0–1 (hỏi giá chấp nhận được khi phỏng vấn 50 bệnh nhân, chạy thử giá ở 100–300 đơn đầu).

---

## 1. Nguyên tắc chung cho mọi dịch vụ

**Ranh giới bắt buộc (CLAUDE.md 1.4), áp dụng cho cả 20 dịch vụ:**
- CTV là **người hỗ trợ phi y tế**: không chẩn đoán, không tư vấn điều trị, không tư vấn hay đổi thuốc, không tiêm truyền, không thay băng, không thao tác thiết bị y tế.
- **Không làm cò**: không chen hàng, không mua bán số thứ tự, không "đi cửa sau", không nhận tiền để được khám sớm. Lấy số và đặt lịch **chỉ qua kênh chính thức** của bệnh viện.
- Mọi việc liên quan đến chuyên môn → **gọi điều dưỡng, bác sĩ** của bệnh viện; trường hợp khẩn cấp → gọi 115 và báo điều phối.
- Tuân thủ nội quy người nuôi bệnh của từng bệnh viện (thẻ người nhà, số người được ở cùng, giờ thăm).

**Cách tính giá:**
- Giá khách trả **đã gồm thuế**, chưa gồm chi phí thực tế phát sinh (tiền xe, viện phí, tiền thuốc, tiền hàng). Các khoản này khách trả trực tiếp hoặc hoàn lại theo hoá đơn, **không cộng lời**.
- CTV nhận **78%** giá dịch vụ lẻ, **80%** với gói (nền tảng nhận phần ít hơn để bớt ảnh hưởng của giảm giá gói lên thu nhập CTV).
- Phụ phí (đã có trong app): đêm 22h–6h, cuối tuần, lễ Tết, đơn gấp dưới 3 giờ. Giờ phát sinh: **70.000đ/giờ**.
- **Biên nền tảng/đơn** = hoa hồng sau thuế GTGT (10%) − phí thanh toán 1,5% − quỹ rủi ro − hoa hồng giới thiệu và khuyến mãi (8.000đ) − chi phí xử lý đơn (5.000đ/lượt). Cùng cách tính với mô hình hoà vốn.

**Cấp CTV:** TS = Tập sự · CT = Chính thức · CC = Cấp cao (xem CLAUDE.md 5.4).

---

## 2. Bảng tổng hợp 20 dịch vụ

| # | Dịch vụ | Đơn vị | Giá đề xuất | CTV nhận | Biên nền tảng | Triển khai |
|---|---|---|---|---|---|---|
| **A. Trước khi khám** |||||||
| 1 | Tư vấn hành chính và đặt lịch khám hộ | Lượt | 49.000 | — (tổng đài) | ≈ 38.800 | GĐ 1 |
| 2 | Đón tại bến xe, sân bay và đưa đến viện | Lượt ≤ 2 giờ | 150.000 + tiền xe | 117.000 | ≈ 11.700 | GĐ 1 |
| 3 | Tìm và đặt chỗ ở gần bệnh viện | Lượt | Miễn phí cho khách | — | ≈ 48.600 (hoa hồng đối tác) | GĐ 1 |
| **B. Trong khi khám, điều trị** |||||||
| 4 | **Đi cùng khám ngoại trú** | Lượt 4 giờ | **300.000** | 234.000 | ≈ 39.500 | **GĐ 1 (lõi)** |
| 5 | Đi cùng khám trọn ngày | Lượt 8 giờ | 520.000 | 406.000 | ≈ 79.200 | GĐ 1 |
| 6 | Nhận kết quả, làm thủ tục theo giấy uỷ quyền | Lượt 2 giờ | 120.000 | 94.000 | ≈ 7.200 | GĐ 2 |
| 7 | Lấy thuốc theo đơn có sẵn và giao về nhà | Lượt | 90.000 + tiền thuốc | 68.000 | ≈ 3.100 (≈ 15.600 khi bán kèm) | GĐ 2, bán kèm |
| 8 | Hỗ trợ thủ tục nhập viện | Lượt 3 giờ | 200.000 | 156.000 | ≈ 21.000 | GĐ 1 |
| 9 | Trực ca ngắn tại viện | Ca 4 giờ | 220.000 | 172.000 | ≈ 24.700 | GĐ 1 |
| 10 | **Trực ca ngày nằm viện** | Ca 12 giờ | **525.000** | 410.000 | ≈ 79.100 | **GĐ 1 (lõi)** |
| 11 | **Trực ca đêm nằm viện** | Ca 12 giờ | **600.000** | 468.000 | ≈ 93.000 | **GĐ 1 (lõi)** |
| 12 | Trực trọn ngày đêm (2 CTV luân phiên hoặc 1 CTV có giờ nghỉ) | 24 giờ | 1.050.000 | 819.000 | ≈ 173.200 | GĐ 2 |
| 13 | Gói đồng hành chạy thận | Tháng 13 lượt × 5 giờ | 3.200.000 (≈ 246.000/lượt) | 2.560.000 | ≈ 430.800/gói | GĐ 2 |
| 14 | Gói đồng hành hoá trị, xạ trị | Đợt 6 lượt | 1.600.000 (≈ 267.000/lượt) | 1.280.000 | ≈ 210.900/gói | GĐ 2 |
| 15 | Mua đồ dùng, giao cơm vào viện | Lượt | 40.000 + tiền hàng | 30.000 | ≈ 2.500 (≈ 7.500 khi bán kèm) | GĐ 1, bán kèm |
| 16 | Thăm hỏi và báo cáo thay người nhà ở xa | Lượt 1,5 giờ | 150.000 | 117.000 | ≈ 12.700 | GĐ 2 |
| **C. Sau điều trị** |||||||
| 17 | Thủ tục xuất viện, thanh toán viện phí, quyết toán BHYT | Lượt 3 giờ | 200.000 | 156.000 | ≈ 21.000 | GĐ 1 |
| 18 | Đưa về nhà, ra bến xe, sân bay | Lượt ≤ 2 giờ | 150.000 + tiền xe | 117.000 | ≈ 11.700 | GĐ 1 |
| 19 | Gói nhắc lịch tái khám và giờ uống thuốc theo đơn | Tháng | 49.000 | — (tự động + tổng đài) | ≈ 38.800 | GĐ 2 (app) |
| 20 | Gói đi cùng tái khám định kỳ | 4 lượt × 4 giờ | 1.050.000 (≈ 262.500/lượt) | 840.000 | ≈ 135.200/gói | GĐ 2 |

GĐ 1 = thí điểm thủ công (tháng 3–5) · GĐ 2 = MVP app và mở rộng (tháng 5–18). Dịch vụ 1, 3, 19 không cần CTV; biên chưa trừ thời gian của tổng đài (đã nằm trong chi phí cố định).

---

## 3. Mô tả công việc từng dịch vụ

### A. Trước khi khám

**1. Tư vấn hành chính và đặt lịch khám hộ** · 49.000đ · tổng đài viên, khoảng 20–30 phút
- Hỏi nhu cầu, hướng dẫn chọn bệnh viện, khoa khám theo **thông tin hành chính** (vị trí, giờ làm việc, khám BHYT hay dịch vụ, chi phí tham khảo công khai).
- Đặt lịch qua **kênh chính thức** của bệnh viện (app, website, tổng đài), gửi xác nhận và hướng dẫn đường đi qua Zalo.
- **Không làm:** gợi ý chẩn đoán, chọn bác sĩ "quen", hứa khám sớm. Miễn phí khi khách đặt kèm dịch vụ 4 hoặc 5 (công cụ kéo khách).

**2. Đón tại bến xe, sân bay và đưa đến viện** · 150.000đ + tiền xe · CT
- Liên hệ trước 1 ngày, cầm bảng tên đón tại cổng, hỗ trợ hành lý, xe lăn (nếu cần).
- Gọi xe qua đối tác hoặc ứng dụng gọi xe, đi cùng đến viện hoặc chỗ ở, check-in GPS và ảnh khi đến nơi.
- Quá 2 giờ (máy bay trễ, kẹt xe) tính giờ phát sinh.

**3. Tìm và đặt chỗ ở gần bệnh viện** · miễn phí cho khách · điều phối
- Giới thiệu nhà trọ, khách sạn bình dân đối tác đã được kiểm tra (sạch, an toàn, có giá niêm yết).
- Nền tảng nhận hoa hồng **khoảng 10%** từ đối tác (ước tính 2 đêm × 300.000đ), **công khai cho khách** và **không tăng giá phòng** so với khách tự đặt.

### B. Trong khi khám, điều trị

**4. Đi cùng khám ngoại trú (dịch vụ lõi)** · 300.000đ / 4 giờ · CT
- Gặp khách tại cổng viện, kiểm tra giấy tờ (CCCD, thẻ BHYT, giấy chuyển tuyến, kết quả cũ).
- Lấy số **theo quy trình chung**, hướng dẫn đóng phí, dẫn đi các phòng khám, xét nghiệm, chụp chiếu; đẩy xe lăn nếu cần.
- Chờ kết quả cùng khách, ghi lại lời dặn của bác sĩ **đúng nguyên văn** cho người nhà, dẫn đi lấy thuốc.
- Cập nhật tiến trình trong app (ảnh, tin nhắn) cho người nhà. Quá 4 giờ tính giờ phát sinh 70.000đ/giờ.

**5. Đi cùng khám trọn ngày** · 520.000đ / 8 giờ · CT
- Như dịch vụ 4, cho trường hợp nhiều chuyên khoa, nội soi, chụp chiếu có hẹn giờ chiều.
- Có thêm hỗ trợ ăn trưa, nghỉ ngơi cho khách. Rẻ hơn khoảng 10% so với 4 giờ cộng 4 giờ phát sinh (580.000đ), để khuyến khích đặt gói dài ngay từ đầu.

**6. Nhận kết quả, làm thủ tục theo giấy uỷ quyền** · 120.000đ / 2 giờ · CT
- Chỉ làm những thủ tục **bệnh viện cho phép uỷ quyền**: nhận kết quả xét nghiệm, giải phẫu bệnh, sao y hồ sơ bệnh án; khách ký giấy uỷ quyền.
- Chụp kết quả gửi khách qua app (bảo mật, xoá khỏi máy CTV sau khi gửi), giao bản gốc tận tay.
- Biên thấp: nên **bán kèm** sau dịch vụ 4 hoặc 5, hoặc nâng giá lên 150.000đ nếu đơn lẻ.

**7. Lấy thuốc theo đơn có sẵn và giao về nhà** · 90.000đ + tiền thuốc · CT
- Mua thuốc **đúng đơn bác sĩ đã kê**, tại nhà thuốc bệnh viện hoặc nhà thuốc có giấy phép; khách trả tiền thuốc theo hoá đơn.
- **Không làm:** tư vấn thay thuốc, mua thuốc không có đơn, tự bán thuốc. Nền tảng không kinh doanh thuốc.
- Biên rất thấp khi đơn lẻ: chỉ nên **bán kèm** dịch vụ 4, 5, 17.

**8. Hỗ trợ thủ tục nhập viện** · 200.000đ / 3 giờ · CT
- Làm hồ sơ nhập viện, hướng dẫn đóng tạm ứng, xác nhận BHYT, nhận giường, đăng ký thẻ người nuôi bệnh theo quy định viện.
- Mua sắm đồ cần thiết ban đầu (theo danh sách khách duyệt). Thường bán kèm dịch vụ 10 hoặc 11.

**9. Trực ca ngắn tại viện** · 220.000đ / 4 giờ · TS trở lên
- Thay người nhà vài giờ để họ đi làm, tắm rửa, nghỉ ngơi.
- Ở cạnh người bệnh, hỗ trợ ăn uống, đi vệ sinh, gọi điều dưỡng khi cần, ghi nhật ký trong app.

**10. Trực ca ngày nằm viện (dịch vụ lõi)** · 525.000đ / 12 giờ (6h–18h) · CT
- Hỗ trợ vệ sinh cá nhân, ăn uống theo chế độ viện chỉ định, xoay trở, đi lại, phòng té ngã.
- Đi cùng người bệnh khi chuyển phòng làm xét nghiệm, chụp chiếu; nhận cơm, mua đồ.
- **Báo cáo cho người nhà mỗi 1–2 giờ** (ảnh, tin nhắn); báo ngay cho điều dưỡng và điều phối nếu thấy dấu hiệu bất thường.

**11. Trực ca đêm nằm viện (dịch vụ lõi)** · 600.000đ / 12 giờ (18h–6h) · CT
- Như dịch vụ 10, tập trung theo dõi giấc ngủ, đi vệ sinh ban đêm, phòng té ngã, gọi điều dưỡng khi cần.
- Giá cao hơn ca ngày 14% vì khó tuyển người và vất vả hơn. **Biên cao nhất** trong các dịch vụ lẻ, cần ưu tiên.

**12. Trực trọn ngày đêm** · 1.050.000đ / 24 giờ · CT, CC
- Hai CTV luân phiên ca ngày và ca đêm (khuyến nghị); hoặc 1 CTV trực liên tục **có giờ nghỉ** theo quy định nội bộ (không quá 24 giờ liên tục).
- Rẻ hơn khoảng 7% so với đặt ca ngày và ca đêm riêng lẻ (1.125.000đ). Có thể bán theo tuần (giảm thêm 5%).

**13. Gói đồng hành chạy thận** · 3.200.000đ / tháng 13 lượt (3 lượt/tuần) · CT
- Mỗi lượt khoảng 5 giờ: đón tại nhà hoặc chỗ trọ, đi cùng đến khoa thận nhân tạo, chờ trong suốt buổi lọc, đưa về.
- **Cùng một CTV cố định** cả tháng (tạo trung thành). Tiền xe tính riêng, có thể ghép chuyến.
- Thu trước theo tháng → dòng tiền tốt. Giá mỗi lượt thấp hơn lượt đi khám lẻ (khoảng 18%) vì lịch cố định, ít thủ tục, dễ điều phối.

**14. Gói đồng hành hoá trị, xạ trị** · 1.600.000đ / đợt 6 lượt · CT, CC (đã học tâm lý người bệnh ung bướu)
- Đi cùng các buổi điều trị theo lịch, làm thủ tục, chờ, đưa về; hỗ trợ tinh thần cho người bệnh.
- CTV được đào tạo thêm giao tiếp với người bệnh nặng (module M5).

**15. Mua đồ dùng, giao cơm vào viện** · 40.000đ + tiền hàng · TS trở lên
- Mua theo danh sách khách gửi trong app, gửi ảnh hoá đơn, giao đến giường bệnh (trong giờ viện cho phép).
- Biên thấp: chủ yếu **bán kèm** cho khách đang có đơn trực ca, hoặc gộp nhiều đơn cùng viện.

**16. Thăm hỏi và báo cáo thay người nhà ở xa** · 150.000đ / 1,5 giờ · CT
- Dành cho con cái ở tỉnh khác, nước ngoài: CTV đến thăm, gọi video để người nhà nói chuyện, chụp ảnh, ghi nhận tình hình chung **theo lời người bệnh và điều dưỡng** (không tự nhận định y khoa).
- Báo cáo bằng văn bản trong app. Phù hợp khách Việt kiều (thanh toán online).

### C. Sau điều trị

**17. Thủ tục xuất viện, thanh toán viện phí, quyết toán BHYT** · 200.000đ / 3 giờ · CT
- Nhận giấy ra viện, hướng dẫn thanh toán, quyết toán BHYT, nhận toa thuốc và lịch tái khám.
- Thu dọn đồ đạc, kiểm đồ với người bệnh, thường **bán kèm** dịch vụ 18 và 7.

**18. Đưa về nhà, ra bến xe, sân bay** · 150.000đ + tiền xe · CT
- Đi cùng người bệnh từ viện về nhà hoặc lên xe, hỗ trợ hành lý, xe lăn; check-in khi giao người bệnh cho người nhà.

**19. Gói nhắc lịch tái khám và giờ uống thuốc theo đơn** · 49.000đ / tháng · tự động + tổng đài
- Nhập lịch tái khám và giờ uống thuốc **theo đúng đơn bác sĩ đã kê** (khách hoặc người nhà nhập).
- Nhắc qua app hoặc Zalo; tổng đài gọi nhắc trước ngày tái khám, mời đặt dịch vụ 4 hoặc 20.
- **Không làm:** điều chỉnh liều, tư vấn thuốc. Miễn phí 1 tháng cho khách vừa dùng dịch vụ 17.

**20. Gói đi cùng tái khám định kỳ** · 1.050.000đ / 4 lượt × 4 giờ · CT
- Như dịch vụ 4, cho bệnh nhân mãn tính (tim mạch, tiểu đường, ung bướu theo dõi). Giảm 12,5% so với 4 lượt lẻ, **ưu tiên cùng một CTV**.
- Hạn dùng 6 tháng; tự động nhắc lịch (dịch vụ 19 miễn phí khi mua gói).

---

## 4. Giá theo nhóm khách (áp lên bảng giá trên)
| Nhóm khách | Điều chỉnh | Lý do |
|---|---|---|
| Người bệnh, người nhà tự đặt | Giá chuẩn | |
| Người đặt hộ từ xa, Việt kiều | +0% giá dịch vụ; có thể bán gói "báo cáo cao cấp" (dịch vụ 16 kèm mỗi đơn) | Tránh cảm giác "giá cho người ở xa"; bán thêm giá trị |
| Người nước ngoài (cần CTV nói tiếng Anh giao tiếp) | +40% (ví dụ dịch vụ 4: 420.000đ) | CTV hiếm; chỉ hỗ trợ giao tiếp hành chính, **không thay phiên dịch y khoa chuyên môn** |
| Doanh nghiệp, bảo hiểm | Hợp đồng theo năm, giảm 5–10% theo số lượt cam kết | Dòng tiền ổn định, chi phí có khách thấp |
| Người có hoàn cảnh khó khăn (xác nhận của phòng CTXH bệnh viện) | Giảm 30% cho vài suất mỗi tháng, nền tảng bù phần giảm | Trách nhiệm xã hội, tạo uy tín với bệnh viện |

## 5. Gợi ý thứ tự triển khai
1. **Giai đoạn 1 (thí điểm, 3 dịch vụ lõi):** 4, 10, 11. Bán kèm 1, 8, 15, 17, 18 khi khách hỏi.
2. **Khi có 20–30 CTV:** mở 2, 5, 9 và gói 20 (khách mãn tính quay lại).
3. **Khi có app và đối tác:** gói 13, 14 (hợp tác với khoa thận, ung bướu qua phòng CTXH), 12, 16, 19, dịch vụ 3.
4. **Theo dõi sau 100 đơn:** dịch vụ nào có biên dưới 15.000đ/đơn (2, 6, 7, 15, 18) thì chỉ bán kèm, nâng giá tối thiểu hoặc gộp chuyến.

## 6. Gói trả trước theo tháng, quý, năm

### 6.1 Thu trước được bao nhiêu tiền, và tiền nào được dùng
Khi bán gói trả trước, khách trả ngay một khoản lớn. Nhưng theo mô hình **nền tảng trung gian** (mô hình nên chọn để giảm thuế GTGT, xem [mô hình hoà vốn](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md) mục 7), **khoảng 80% số tiền của gói lượt là tiền công của CTV**, chưa phải tiền của công ty. Vì vậy chia gói làm hai loại:

| Loại gói | Tiền công ty được dùng | Vai trò |
|---|---|---|
| **Thẻ thành viên, phí nền tảng doanh nghiệp** | **≈ 70–90%** số tiền thu (sau thuế GTGT, phí thanh toán, chi phí ưu đãi) | **Nguồn tiền tốt nhất để trang trải chi phí cố định** |
| **Gói lượt dịch vụ** (khám, trực ca, chạy thận…) | ≈ 13–15% số tiền thu (phần hoa hồng nền tảng còn lại) | Kéo tiền hoa hồng về sớm, giữ chân khách, giữ CTV có việc đều |

**Quy tắc dùng tiền thu trước (bắt buộc, theo CLAUDE.md 6.5 điều 7):**
1. **Phần tiền công CTV: 100% giữ trong tài khoản riêng**, chỉ trả cho CTV khi lượt dịch vụ đã hoàn thành. Không dùng cho chi phí công ty.
2. **Phần của nền tảng:** được dùng tối đa **70%** cho chi phí vận hành; **giữ lại 30% làm quỹ hoàn tiền** cho đến khi các lượt được dùng hết.
3. **Không tính lượt khách bỏ không dùng là doanh thu dự kiến.** Gói hết hạn vẫn cho chuyển nhượng cho người thân hoặc gia hạn một lần.

### 6.2 Danh mục 18 gói
"Tiền công ty giữ" = phần nền tảng sau thuế GTGT 10%, phí thanh toán 1,5%, chi phí ưu đãi và xử lý đơn. Đây là số **thực sự dùng được** cho chi phí (trước khi trích quỹ hoàn tiền 30%). Gói lượt: CTV nhận 80% giá gói.

**Nhóm 1 — Thẻ thành viên (ưu tiên cao nhất để có tiền mặt)**

| Gói | Giá | So với mua lẻ | Quyền lợi | Tiền công ty giữ |
|---|---|---|---|---|
| G1. Thành viên An Tâm tháng | 59.000 | — | Giảm 5% mọi đơn lẻ; tư vấn, đặt lịch (dịch vụ 1) và nhắc lịch (dịch vụ 19) miễn phí; ưu tiên ghép CTV quen; hotline ưu tiên | ≈ 48.000 |
| G2. Thành viên An Tâm quý | 159.000 | −10% so với 3 tháng | Như G1 + 1 lần miễn phụ phí đơn gấp | ≈ 127.000 |
| G3. **Thành viên An Tâm năm** | **490.000** | −31% so với 12 tháng | Như G2 (4 lần miễn phụ phí gấp/năm) + 1 lượt thăm hỏi (dịch vụ 16) miễn phí | **≈ 348.000** |
| G4. **Thành viên Gia đình năm** (tối đa 4 người bệnh) | **990.000** | −49% so với 4 thẻ năm | Như G3 cho cả gia đình; một tài khoản người nhà theo dõi tất cả | **≈ 705.000** |

> Ưu đãi giảm 5% do nền tảng chịu (không trừ vào tiền công CTV). Ước tính 1 thành viên dùng 6 đơn/năm → nền tảng chịu ≈ 90.000đ/năm, đã trừ ở cột cuối.

**Nhóm 2 — Gói theo bệnh mãn tính, điều trị dài ngày**

| Gói | Giá | Giá mỗi lượt | So với mua lẻ | Tiền công ty giữ |
|---|---|---|---|---|
| G5. Tái khám quý (3 lượt × 4 giờ) | 810.000 | 270.000 | −10% | ≈ 111.000 |
| G6. **Tái khám năm** (12 lượt + tặng thẻ G3) | **3.000.000** | 250.000 | −27% | ≈ 404.000 |
| G7. Chạy thận tháng (13 lượt × 5 giờ) | 3.200.000 | 246.000 | −18% | ≈ 439.000 |
| G8. **Chạy thận quý** (39 lượt) | **9.100.000** | 233.000 | −22% | **≈ 1.233.000** |
| G9. Ung bướu theo đợt (6 lượt) | 1.600.000 | 267.000 | −11% | ≈ 219.000 |
| G10. Ung bướu quý (18 lượt) | 4.500.000 | 250.000 | −17% | ≈ 607.000 |

> **Không bán gói chạy thận, ung bướu theo năm.** Người bệnh nặng có thể đổi phác đồ, ghép thận, chuyển viện hoặc qua đời; thu trước cả năm vừa rủi ro hoàn tiền lớn vừa không phù hợp đạo đức. Thay bằng gói quý tự động gia hạn (khách xác nhận lại mỗi quý).
>
> G6 có giá mỗi lượt thấp nhất cho đi khám 4 giờ: CTV nhận 200.000đ/lượt (thấp hơn 234.000đ của lượt lẻ). Nếu khó tuyển CTV, nâng G6 lên 3.300.000đ.

**Nhóm 3 — Gói nằm viện**

| Gói | Giá | So với mua lẻ | Tiền công ty giữ |
|---|---|---|---|
| G11. Trực ca ngày 1 tuần (7 ca × 12 giờ) | 3.400.000 | −7% | ≈ 497.000 |
| G12. Trực ca đêm 1 tuần (7 ca × 12 giờ) | 3.900.000 | −7% | ≈ 581.000 |
| G13. **Trực ca đêm 1 tháng** (30 ca, ví dụ người bệnh đột quỵ, gãy xương nằm viện dài) | **16.200.000** | −10% | **≈ 2.402.000** |

> Ca chưa dùng khi người bệnh xuất viện sớm: **hoàn tiền theo số ca còn lại** (tính theo giá gói), hoặc đổi sang ca trực cho người thân khác.

**Nhóm 4 — Gói cho người đặt hộ và nhu cầu đặc thù**

| Gói | Giá | Nội dung | So với mua lẻ | Tiền công ty giữ |
|---|---|---|---|---|
| G14. Chăm cha mẹ từ xa quý | 1.350.000 | 3 lượt đi khám + 3 lượt thăm hỏi, báo cáo + nhắc lịch | −10% | ≈ 205.000 |
| G15. **Chăm cha mẹ từ xa năm** | **5.500.000** | 12 lượt đi khám + 12 lượt thăm hỏi + nhắc lịch + thẻ G3 | −15% | ≈ 838.000 |
| G16. Đồng hành thai kỳ | 3.600.000 | 8 lượt đi cùng khám thai + nhập viện + 2 ca trực đêm + xuất viện (Từ Dũ, Hùng Vương) | −10% | ≈ 516.000 |

> G15 phù hợp con cái ở tỉnh khác, Việt kiều: thanh toán quốc tế một lần, nhận báo cáo định kỳ. G16 chỉ là hỗ trợ phi y tế (đi cùng, thủ tục, trực ca); **không** chăm sóc sản khoa, không chăm sóc trẻ sơ sinh về mặt y tế.

**Nhóm 5 — Hợp đồng doanh nghiệp (khoản thu trước lớn nhất)**

| Gói | Giá | Nội dung | Tiền công ty giữ |
|---|---|---|---|
| G17. **Phúc lợi doanh nghiệp năm** (đến 100 nhân viên) | **Phí nền tảng 15.000.000/năm** + lượt dùng 270.000/lượt, thanh toán trước theo quý | Thẻ G4 cho mọi nhân viên (áp dụng cho cha mẹ), hotline riêng, báo cáo sử dụng hằng quý | **≈ 13.400.000** (phí nền tảng) + hoa hồng các lượt |
| G18. Phúc lợi doanh nghiệp năm (101–500 nhân viên) | Phí nền tảng 30.000.000–60.000.000/năm | Như G17, thêm buổi hướng dẫn thủ tục "đi khám không vất vả" tại công ty | ≈ 27–54 triệu |

### 6.3 Thứ tự ưu tiên để có tiền mặt sớm
Xếp theo **tiền công ty giữ được trên mỗi lần bán** và **khả năng bán được ở giai đoạn đầu**:

| Ưu tiên | Gói | Tiền công ty giữ/lần bán | Vì sao |
|---|---|---|---|
| 1 | G17, G18 doanh nghiệp | 13–54 triệu | Một hợp đồng bằng 1–4 tháng chi phí cố định bậc A |
| 2 | G13 trực đêm tháng | ≈ 2,4 triệu | Người nhà cần gấp, sẵn sàng trả trước |
| 3 | G8 chạy thận quý | ≈ 1,2 triệu | Nhu cầu cố định 3 lần/tuần, rất ổn định |
| 4 | G15 chăm cha mẹ từ xa năm | ≈ 0,8 triệu | Khách ở xa, thu nhập tốt, quen trả trước |
| 5 | G4, G3 thẻ thành viên năm | ≈ 0,35–0,7 triệu | Gần như toàn bộ là tiền công ty; bán kèm mọi đơn đầu tiên |
| 6 | G10, G12, G16, G6 | ≈ 0,4–0,6 triệu | Bán khi khách đã dùng thử dịch vụ lẻ |

### 6.4 Ví dụ dòng tiền 6 tháng đầu (mục tiêu, giả định)
| Gói | Số lượng bán | Tiền công ty giữ |
|---|---|---|
| G17 doanh nghiệp | 2 | 26,8 triệu |
| G3 thành viên năm | 80 | 27,8 triệu |
| G4 thành viên gia đình | 20 | 14,1 triệu |
| G15 chăm cha mẹ từ xa năm | 15 | 12,6 triệu |
| G8 chạy thận quý | 10 | 12,3 triệu |
| G16 đồng hành thai kỳ | 10 | 5,2 triệu |
| **Tổng** | | **≈ 98,8 triệu** |
| Trừ quỹ hoàn tiền 30% | | **≈ 69 triệu dùng được ngay** |

So với "đáy tiền mặt" −80 triệu ở kịch bản cơ sở của mô hình hoà vốn, khoản này **bù được phần lớn vốn cần bỏ ra**. Lưu ý:
- Hoa hồng của các gói lượt (G8, G15, G16) là **thu sớm**, không phải thu thêm: các lượt đó đã nằm trong số đơn của mô hình hoà vốn.
- **Tiền thu thêm thật sự** là phí thẻ thành viên và phí nền tảng doanh nghiệp (≈ 68,7 triệu trong ví dụ, trước quỹ hoàn tiền).
- Số lượng bán là mục tiêu; cần kiểm chứng tỉ lệ khách mua thẻ sau đơn đầu (giả định 20–30%).

### 6.5 Lưu ý pháp lý cho gói trả trước (cần luật sư, kế toán rà soát)
- **Không phải ví điện tử:** gói là **số lượt dịch vụ cụ thể**, không phải số dư tiền; không cho rút tiền mặt, không chuyển tiền cho người khác; hoàn tiền về đúng tài khoản đã thanh toán. Ví điện tử cần giấy phép của Ngân hàng Nhà nước.
- **Bảo vệ người tiêu dùng** (Luật Bảo vệ quyền lợi người tiêu dùng 2023): công bố rõ giá, số lượt, hạn dùng, điều kiện hoàn tiền, chuyển nhượng trước khi thanh toán; điều khoản theo mẫu phải công bằng.
- **Hoá đơn, thuế:** với dịch vụ thu tiền trước, thời điểm lập hoá đơn có thể là lúc thu tiền → thuế GTGT trên phần hoa hồng phải nộp sớm. Kế toán xác nhận cách ghi nhận doanh thu chưa thực hiện.
- **Dữ liệu sức khoẻ:** gói chạy thận, ung bướu, thai kỳ cho biết tình trạng bệnh → là dữ liệu nhạy cảm; chỉ thu thập tối thiểu, xin đồng ý riêng (đã có trong app).
- **Không ép mua:** không bán gói dài cho khách chưa dùng thử dịch vụ lẻ lần nào (trừ doanh nghiệp); không dùng lời lẽ gây lo lắng về bệnh để bán gói.

## 7. Việc cần làm tiếp
- [ ] Khảo sát giá: hỏi "mức giá chấp nhận được" của 6 dịch vụ lõi trong 50 cuộc phỏng vấn (Giai đoạn 0).
- [ ] Kiểm tra nội quy người nuôi bệnh, quy định uỷ quyền nhận kết quả ở 2–3 bệnh viện thí điểm.
- [ ] Soạn quy trình chuẩn (SOP) cho 3 dịch vụ lõi vào `04_VanHanh/`.
- [ ] Bổ sung các dịch vụ được duyệt vào dữ liệu mẫu của app (hiện có 7 dịch vụ).
- [ ] Sau khi chốt giá: cập nhật CLAUDE.md mục 6.2 và mô hình hoà vốn.
- [ ] Luật sư soạn điều khoản gói trả trước (hoàn tiền, chuyển nhượng, hạn dùng); kế toán xác nhận cách ghi nhận doanh thu thu trước.
- [ ] Mở tài khoản ngân hàng riêng giữ tiền công CTV của gói trả trước.
- [ ] Bổ sung thẻ thành viên và các gói quý, năm vào app (app hiện chỉ có gói tháng).

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.2 | 2026-11-29 | Thêm 18 gói trả trước tháng, quý, năm (thẻ thành viên, bệnh mãn tính, nằm viện, đặt hộ, doanh nghiệp), quy tắc dùng tiền thu trước, ví dụ dòng tiền 6 tháng |
| v0.1 | 2026-11-29 | Bản đầu: 20 dịch vụ, mô tả công việc, giá đề xuất, biên nền tảng, thứ tự triển khai |
