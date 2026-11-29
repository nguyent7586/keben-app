# Danh mục 20 sản phẩm dịch vụ: công việc dự kiến và giá đề xuất

> **Phiên bản:** v0.1 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 02_SanPham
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

## 6. Việc cần làm tiếp
- [ ] Khảo sát giá: hỏi "mức giá chấp nhận được" của 6 dịch vụ lõi trong 50 cuộc phỏng vấn (Giai đoạn 0).
- [ ] Kiểm tra nội quy người nuôi bệnh, quy định uỷ quyền nhận kết quả ở 2–3 bệnh viện thí điểm.
- [ ] Soạn quy trình chuẩn (SOP) cho 3 dịch vụ lõi vào `04_VanHanh/`.
- [ ] Bổ sung các dịch vụ được duyệt vào dữ liệu mẫu của app (hiện có 7 dịch vụ).
- [ ] Sau khi chốt giá: cập nhật CLAUDE.md mục 6.2 và mô hình hoà vốn.

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đầu: 20 dịch vụ, mô tả công việc, giá đề xuất, biên nền tảng, thứ tự triển khai |
