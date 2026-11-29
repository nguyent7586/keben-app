# Định hướng vận hành chuyên nghiệp và bền vững

> **Phiên bản:** v0.1 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 04_VanHanh
> **Liên quan:** [CLAUDE.md](../CLAUDE.md) mục 1.4, 5, 6 · [Bảng giá gói cốt lõi](../02_SanPham/02_BangGiaGoiCotLoi_v0.2_20261129.md) · [Mô hình hoà vốn](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md)
>
> Các chỉ tiêu, thời gian xử lý (SLA) trong tài liệu là **mục tiêu đề xuất**. Chỉnh lại theo số liệu thực sau 2–3 tháng thí điểm.

---

## 1. Vận hành bền vững nghĩa là gì với dự án này

Dịch vụ của chúng tôi là **niềm tin**: khách giao cha mẹ, người thân đang ốm cho một người lạ. Vận hành tốt không phải là làm nhanh hay rẻ nhất, mà là **mỗi đơn đều an toàn, đúng hẹn, đúng giá, có bằng chứng**. Một sự cố nghiêm trọng (mất đồ, bỏ ca, người bệnh bị té không ai báo) có thể làm mất uy tín hơn mọi chương trình quảng cáo.

**7 nguyên tắc vận hành:**
1. **An toàn trước, doanh thu sau.** Đơn có dấu hiệu cần chăm sóc y tế chuyên môn → từ chối hoặc hướng dẫn khách liên hệ bệnh viện. Không bao giờ ép CTV làm việc vượt ranh giới (CLAUDE.md 1.4).
2. **Mọi việc đều có quy trình chuẩn (SOP), mọi SOP đều có người chịu trách nhiệm.** Không vận hành bằng trí nhớ của một người.
3. **Không có dữ liệu thì không quyết định.** Mỗi đơn đều để lại dấu vết: check-in GPS và ảnh, nhật ký, phiếu tính tiền, đánh giá.
4. **Có dự phòng cho mọi điểm yếu:** CTV dự phòng, người trực điều phối thay, quỹ rủi ro, sao lưu dữ liệu.
5. **Giá minh bạch, tiền minh bạch.** Khách chỉ trả đúng phiếu tính tiền; tiền của CTV tách riêng; đối soát hằng tuần.
6. **CTV là tài sản lớn nhất.** Thu nhập công bằng, trả đúng hạn, được lắng nghe, được bảo vệ khi gặp khách khó.
7. **Tinh gọn:** chỉ thêm người, thêm công cụ khi số đơn chứng minh là cần (theo "kỷ luật lên bậc" của mô hình hoà vốn).

---

## 2. Tổ chức bộ máy theo từng giai đoạn

Bộ máy lớn dần theo **3 bậc chi phí** của mô hình hoà vốn. Một người có thể kiêm nhiều vai trò, nhưng **mỗi vai trò phải có tên người phụ trách và người thay thế**.

| Vai trò | Bậc A (< 520 đơn/tháng) | Bậc B (520–1.380 đơn) | Bậc C (> 1.380 đơn) |
|---|---|---|---|
| Điều phối đơn (ghép CTV, theo dõi ca) | Nhà sáng lập 1 + nhà sáng lập 2 luân phiên | 1 điều phối toàn thời gian + nhà sáng lập trực tối, cuối tuần | 2–3 điều phối chia ca |
| Chăm sóc khách hàng (tổng đài, Zalo, khiếu nại) | Kiêm điều phối | Kiêm điều phối | 1 CSKH riêng |
| Chất lượng và đào tạo CTV | Nhà sáng lập phụ trách vận hành | Nhà sáng lập + CTV cấp cao làm người kèm | Trưởng nhóm khu vực (CTV cấp cao) mỗi 2–3 bệnh viện |
| Tài chính, đối soát | Nhà sáng lập phụ trách tài chính + kế toán dịch vụ | Như bậc A | Như bậc A + 1 kế toán nội bộ bán thời gian |
| Quan hệ bệnh viện, đối tác | Nhà sáng lập | Nhà sáng lập | Nhà sáng lập + trưởng nhóm khu vực |
| Công nghệ, dữ liệu | Nhà sáng lập kỹ thuật | Như bậc A | Như bậc A, thêm hỗ trợ bán thời gian nếu cần |

**Định mức tham khảo (giả định):** 1 điều phối xử lý được khoảng 25–35 đơn/ngày khi có app; khoảng 15–20 đơn/ngày khi làm bằng Zalo và bảng tính.

**Giờ trực điều phối:** từ **5h30 đến 22h00** mỗi ngày; ngoài giờ có **1 người trực điện thoại khẩn cấp** (luân phiên theo tuần). Trực đêm phải có vì gói trông ban đêm luôn có CTV đang làm việc.

---

## 3. Vòng đời một đơn hàng và thời gian xử lý chuẩn

| Bước | Việc phải làm | Ai làm | Thời gian chuẩn (SLA) |
|---|---|---|---|
| 1. Tiếp nhận | Nhận đơn qua app, Zalo, tổng đài. Ghi đủ: người bệnh, bệnh viện, khoa, giờ, gói, nhu cầu đặc biệt | Điều phối | Trả lời khách trong **15 phút** (giờ trực) |
| 2. Sàng lọc an toàn | Hỏi 4 câu: người bệnh tự đi lại được không? Có cần thao tác y tế (tiêm, thay băng, ống thông…) không? Có bệnh truyền nhiễm cần lưu ý không? Có người nhà liên lạc được không? → Nếu cần thao tác y tế: **từ chối phần đó**, giải thích rõ | Điều phối | Ngay khi tiếp nhận |
| 3. Báo giá | Tính theo công thức: gói + mức bệnh viện + việc làm thêm. Gửi báo giá bằng chữ, khách đồng ý mới tạo đơn | Điều phối | Trong cuộc gọi hoặc **30 phút** |
| 4. Ghép CTV | Theo tiêu chí ở mục 4. Luôn chọn sẵn **1 CTV dự phòng** cho đơn trực ca | Điều phối | Trước giờ làm **≥ 12 giờ** (đơn thường), **≥ 1 giờ** (đơn gấp) |
| 5. Xác nhận | Gửi khách tên, ảnh, mã QR của CTV. Nhắc CTV và khách **tối hôm trước** và **2 giờ trước** | App tự động + điều phối kiểm tra | |
| 6. Bắt đầu | CTV check-in GPS + ảnh tại điểm hẹn, khách quét mã QR xác nhận đúng người | CTV | Đến trước giờ hẹn **15 phút** |
| 7. Trong ca | Cập nhật tiến trình; ca trông bệnh báo cáo **1–2 giờ/lần**. Có bất thường → báo điều dưỡng và điều phối ngay | CTV | |
| 8. Kết thúc | Gửi phiếu tính tiền (giờ phát sinh, việc làm thêm, chi phí thực tế có ảnh hoá đơn). Khách xác nhận trong app | CTV | Ngay khi xong |
| 9. Thanh toán | Khách trả qua chuyển khoản, QR, ví hoặc tiền mặt. Tiền mặt CTV thu phải nộp về trong **24 giờ** | Khách, CTV | |
| 10. Đánh giá, kiểm tra | Mời khách đánh giá. **Gọi kiểm tra ngẫu nhiên 10% đơn**, 100% đơn đầu tiên của khách mới và đơn của CTV tập sự | CSKH | Trong **48 giờ** |
| 11. Đối soát | Khớp đơn, tiền khách trả, tiền CTV nhận, hoá đơn chi phí thực tế | Tài chính | Hằng ngày (kiểm tra nhanh), hằng tuần (chốt) |

---

## 4. Điều phối: ghép người và xử lý thay đổi

### 4.1 Tiêu chí ghép CTV (theo thứ tự ưu tiên)
1. **CTV quen** khách đã chọn hoặc đã làm tốt cho khách trước đó.
2. **Đã được đào tạo về bệnh viện đó** (học quy trình M2 của viện, đã đi ít nhất 2 đơn ở viện).
3. **Phù hợp người bệnh:** giới tính theo mong muốn của khách (đặc biệt khi hỗ trợ vệ sinh cá nhân); sức khoẻ phù hợp với người bệnh cần bế đỡ; kinh nghiệm với bệnh nặng (ung bướu, đột quỵ).
4. **Cấp bậc:** đơn giá trị cao, người bệnh nặng, khách khó → CTV chính thức hoặc cấp cao. CTV tập sự chỉ nhận gói 1 và gói 4, có người kèm ở 2–3 đơn đầu.
5. **Gần nơi làm, không làm quá sức:** tối đa **12 giờ/ngày**, tối thiểu **10 giờ nghỉ** giữa hai ca, không quá **6 ca đêm/tuần**.

### 4.2 Khi có thay đổi
| Tình huống | Cách xử lý | Mục tiêu |
|---|---|---|
| CTV báo nghỉ trước | Chuyển cho CTV dự phòng, báo khách ngay, gửi thông tin người mới | Thay người trong **60 phút** |
| CTV không đến, không liên lạc được (quá 10 phút) | Gọi CTV dự phòng gần nhất; điều phối gọi khách xin lỗi và báo giờ người mới đến; **giảm giá đơn** hoặc tặng ưu đãi | Thay người trong **60 phút**; tỉ lệ bỏ đơn **< 1%** |
| Khách đổi giờ | Đổi miễn phí nếu báo trước hơn 6 tiếng | |
| Khách không có mặt | CTV chờ 30 phút, gọi khách và người nhà, báo điều phối; tính phí huỷ theo chính sách | |
| Ca kéo dài hơn dự kiến | CTV báo trước khi hết giờ **30 phút**, khách đồng ý thêm giờ trong app | |
| Giờ cao điểm (6h–9h sáng thứ Hai, thứ Ba; đổi ca 6h và 18h) | Lên lịch trước 1 tuần; giữ **10–15% CTV ở trạng thái dự phòng** | |

### 4.3 Chống "làm riêng ngoài app"
CTV và khách quen dễ thoả thuận làm riêng để bỏ phí nền tảng. Cách giữ:
- Lợi ích chỉ có khi đặt qua nền tảng: **bảo hiểm tai nạn, quỹ bồi thường, CTV dự phòng khi người quen nghỉ, hoá đơn, điểm thưởng**.
- Hợp đồng CTV có điều khoản không lôi kéo khách; vi phạm → chấm dứt.
- **Không phạt khách**, mà làm cho đặt qua app tiện hơn: nút "đặt lại người quen" một chạm, gói tháng.

---

## 5. Quản lý chất lượng

### 5.1 Bảng chỉ số theo dõi
| Chỉ số | Mục tiêu | Xem khi nào |
|---|---|---|
| Đơn hoàn thành đúng giờ (CTV check-in trước giờ hẹn) | ≥ 97% | Hằng ngày |
| Tỉ lệ CTV bỏ đơn không báo | < 1% | Hằng ngày |
| Thời gian trả lời khách | ≤ 15 phút | Hằng ngày |
| Điểm đánh giá trung bình | ≥ 4,7/5 | Hằng tuần |
| Đơn bị đánh giá 1–3 sao | < 3% | Hằng tuần, gọi lại **100%** |
| Khiếu nại trên 100 đơn | < 2 | Hằng tuần |
| Ca trông bệnh có đủ báo cáo 1–2 giờ/lần | ≥ 95% | Hằng tuần |
| Khách quay lại trong 60 ngày | > 30% | Hằng tháng |
| Tỉ lệ huỷ đơn | < 8% | Hằng tháng |
| CTV hoạt động, CTV nghỉ việc | Nghỉ việc < 5%/tháng | Hằng tháng |
| Sự cố cấp 2, cấp 3 | 0 cấp 3; cấp 2 giảm dần | Hằng tháng |

### 5.2 Vòng cải tiến
1. **Mỗi tuần** chọn 3 đơn có vấn đề, tìm nguyên nhân gốc (do quy trình, do đào tạo, hay do cá nhân).
2. Sửa **quy trình hoặc tài liệu đào tạo** trước, kỷ luật cá nhân sau.
3. Cập nhật SOP, nâng phiên bản, thông báo toàn bộ CTV liên quan; kiểm tra lại sau 2 tuần.

### 5.3 Kiểm tra định kỳ
- **Gọi kiểm tra** 10% đơn (mục 3, bước 10).
- **Kiểm tra bất ngờ** hằng tháng: trưởng nhóm đến bệnh viện xem CTV đang làm (đồng phục, thái độ, đúng ranh giới).
- **Chấm điểm CTV hằng tháng:** đúng giờ, đánh giá, báo cáo đầy đủ, khiếu nại → dùng để lên cấp, ưu tiên nhận đơn, thưởng.

---

## 6. Quản lý sự cố và tình huống khẩn cấp

### 6.1 Phân cấp sự cố
| Cấp | Ví dụ | Báo cho ai | Thời gian phản hồi |
|---|---|---|---|
| **Cấp 1 — Nhẹ** | Trễ giờ dưới 15 phút, quên gửi báo cáo, khách phàn nàn thái độ | Điều phối | Xử lý trong ngày |
| **Cấp 2 — Trung bình** | Bỏ đơn, tranh chấp tiền, CTV vi phạm nội quy bệnh viện, khách có lời lẽ hoặc hành vi quấy rối CTV, người bệnh té nhưng không chấn thương | Điều phối + nhà sáng lập phụ trách vận hành | Phản hồi **30 phút**, có hướng xử lý trong **24 giờ** |
| **Cấp 3 — Nghiêm trọng** | Người bệnh trở nặng hoặc tử vong trong ca, té ngã có chấn thương, mất tài sản giá trị lớn, tố cáo bạo hành hoặc trộm cắp, CTV bị tai nạn, lộ dữ liệu cá nhân | Toàn bộ nhà sáng lập; luật sư; cơ quan chức năng khi cần | Phản hồi **ngay lập tức**, có người đến hiện trường hoặc liên lạc gia đình trong **2 giờ** |

### 6.2 Kịch bản xử lý chính
**Người bệnh trở nặng trong ca**
1. CTV gọi ngay điều dưỡng hoặc bác sĩ trực (đang ở viện), hoặc gọi **115** nếu ở ngoài viện. **Không tự xử lý y khoa.**
2. Gọi người nhà, rồi gọi điều phối. Ở cạnh người bệnh cho đến khi nhân viên y tế tiếp nhận.
3. Ghi nhật ký: giờ phát hiện, đã báo ai, lúc nào. Chụp ảnh nếu phù hợp và được phép.
4. Điều phối gọi lại người nhà trong ngày; nhà sáng lập liên hệ chia buồn hoặc hỏi thăm nếu sự cố nặng.

**Té ngã**
1. Không tự đỡ dậy nếu nghi chấn thương; gọi điều dưỡng ngay.
2. Báo người nhà và điều phối; lập biên bản sự cố trong 24 giờ.
3. Xem lại nguyên nhân (thiếu đỡ, sàn trơn, giường không có thanh chắn) → cập nhật đào tạo M3 nếu do quy trình.

**Mất tài sản, tố cáo trộm cắp**
1. Tạm dừng nhận đơn mới của CTV liên quan (không kết luận có lỗi).
2. Thu thập: nhật ký, ảnh check-in, lời kể hai bên, camera bệnh viện (đề nghị qua bảo vệ viện).
3. Kết luận trong **72 giờ**; bồi thường từ quỹ rủi ro theo chính sách nếu có trách nhiệm; báo công an nếu có dấu hiệu tội phạm.

**Khách quấy rối, xúc phạm, đe doạ CTV**
- CTV được **quyền dừng ca** và rời đi an toàn sau khi báo điều phối; vẫn được trả công đến lúc dừng.
- Điều phối gửi CTV khác (nếu phù hợp) hoặc chấm dứt đơn; đưa khách vào danh sách cần lưu ý.

**Lộ dữ liệu cá nhân**
1. Khoanh vùng ngay (khoá tài khoản, đổi mật khẩu, thu hồi quyền truy cập).
2. Đánh giá dữ liệu bị lộ, số người ảnh hưởng.
3. Thông báo cơ quan chức năng và người bị ảnh hưởng **trong thời hạn luật định** (Luật Bảo vệ dữ liệu cá nhân 2025 và văn bản hướng dẫn; quy định trước đây là **72 giờ**, cần luật sư xác nhận).
4. Lập báo cáo, khắc phục, rà soát lại phân quyền.

### 6.3 Công cụ đi kèm
- **Thẻ khẩn cấp** trong app CTV và in mặt sau thẻ tên: số điều phối, số trực khẩn cấp, 115, các bước "gọi y tá — gọi người nhà — gọi điều phối".
- **Biểu mẫu biên bản sự cố** (giờ, nơi, người liên quan, diễn biến, đã làm gì, ảnh).
- **Sổ sự cố** lưu mọi sự cố cấp 2, 3; xem lại trong họp tháng.

---

## 7. Chăm sóc khách hàng và khiếu nại

| Hạng mục | Chuẩn |
|---|---|
| Kênh | Tổng đài, Zalo OA, chat trong app. **Người lớn tuổi luôn được gọi điện**, không ép dùng app |
| Phản hồi | ≤ 15 phút trong giờ trực; ngoài giờ: tin nhắn tự động + số khẩn cấp |
| Giải quyết khiếu nại | Cấp 1: trong ngày. Cấp 2: ≤ 3 ngày làm việc. Cấp 3: theo mục 6 |
| Quyền quyết định của người trực | Được giảm tối đa **20% đơn** hoặc tặng **1 ưu đãi** ngay mà không cần xin ý kiến; lớn hơn phải hỏi nhà sáng lập |
| Hoàn tiền | CTV không đến, không thay được người → hoàn **100%**. Dịch vụ không đạt cam kết → hoàn một phần theo mức độ. Hoàn về tài khoản đã thanh toán trong **3 ngày làm việc** |
| Giọng nói | Xưng hô lễ phép ("dạ", "cô chú", "anh chị"), nói chậm, nhắc lại số tiền và giờ hẹn hai lần với người lớn tuổi |
| Khách dễ bị tổn thương | Người già sống một mình, người bệnh nặng không có người nhà: xác nhận lại bằng cuộc gọi, ưu tiên CTV cấp cao, gọi hỏi thăm sau đơn |

---

## 8. Quản lý cộng tác viên trong vận hành hằng ngày

- **Lịch rảnh:** CTV đăng ký lịch rảnh trong app **theo tuần** (hạn chót tối thứ Năm cho tuần sau). Điều phối lên lịch dựa trên lịch này, không gọi điện hỏi từng người.
- **Trả thu nhập đúng hẹn:** chốt hằng tuần (thứ Hai), trả trước **thứ Tư**. Có bảng kê từng đơn. Trả trễ là vi phạm nghiêm trọng của công ty.
- **Giữ chân CTV:**
  - Thu nhập mục tiêu: CTV chính thức làm đều đạt **≥ 9–12 triệu/tháng** (giả định, cần đối chiếu với thu nhập người nuôi bệnh tự do).
  - Thưởng tháng theo điểm chất lượng; quỹ hỗ trợ khi ốm đau, tai nạn; bảo hiểm tai nạn mỗi ca.
  - Đồng phục, phụ cấp gửi xe, nước uống trong ca dài.
  - **Gặp mặt CTV hằng tháng** (1 giờ): chia sẻ tình huống khó, góp ý quy trình, khen thưởng công khai.
- **Xử lý vi phạm:** nhắc nhở → cảnh cáo bằng văn bản → tạm khoá → chấm dứt (CLAUDE.md 5.5). Vi phạm đạo đức nghiêm trọng → chấm dứt ngay. **Luôn nghe CTV trình bày trước khi kết luận.**
- **Sức khoẻ tinh thần:** CTV làm với người bệnh nặng, có khi chứng kiến người bệnh qua đời → có buổi chia sẻ, cho nghỉ có hỗ trợ sau sự việc nặng nề.

---

## 9. Tài chính trong vận hành

| Việc | Tần suất | Ai làm | Ai kiểm tra |
|---|---|---|---|
| Khớp đơn hoàn thành với tiền đã nhận | Hằng ngày | Tài chính | Nhà sáng lập vận hành |
| Thu tiền mặt CTV nộp về | Trong 24 giờ | CTV | Tài chính |
| Chốt và trả thu nhập CTV | Hằng tuần | Tài chính | Nhà sáng lập thứ hai duyệt |
| Đối soát tài khoản riêng giữ tiền CTV, tiền gói trả trước | Hằng tuần | Tài chính | Nhà sáng lập |
| Báo cáo lãi lỗ, dòng tiền, so với mô hình hoà vốn | Hằng tháng | Kế toán | Cả nhóm |

**Kiểm soát nội bộ tối thiểu:**
- **Hai người duyệt** mọi khoản chi trên 5 triệu và mọi khoản hoàn tiền trên 1 triệu.
- Người tạo lệnh chi khác người duyệt; không ai vừa ghép đơn vừa duyệt tiền cho chính đơn đó.
- **Hạn chế tiền mặt:** khuyến khích chuyển khoản, QR; CTV không giữ quá 2 triệu tiền mặt của khách.
- **Dấu hiệu gian lận cần theo dõi:** đơn bị huỷ sát giờ nhiều lần giữa cùng một cặp khách–CTV (có thể đang làm riêng), giờ phát sinh bất thường, hoá đơn chi phí thực tế không rõ ràng.

---

## 10. Quan hệ với bệnh viện và tuân thủ

- **Tôn trọng nội quy từng viện:** thẻ người nuôi bệnh, số người ở cùng, giờ đổi người, khu vực được vào, quy định chụp ảnh. Ghi trong "Hồ sơ bệnh viện" (phiếu khảo sát A4 của bảng giá).
- **Không chèo kéo khách trong khuôn viên bệnh viện**, không phát tờ rơi trong viện, không ngồi chờ khách ở cổng.
- **Không bao giờ:** đưa tiền cho nhân viên bệnh viện để được ưu tiên, nhận hoa hồng từ bệnh viện hay nhà thuốc để hướng khách, can thiệp vào thứ tự khám.
- **Làm việc chính thức với phòng Công tác xã hội:** giới thiệu dịch vụ bằng văn bản, mời góp ý, đề xuất suất hỗ trợ cho người khó khăn.
- **Mỗi bệnh viện có một người đầu mối** (nhà sáng lập hoặc trưởng nhóm khu vực): nắm thay đổi quy định, xử lý khi viện phản ánh về CTV.

---

## 11. Dữ liệu và công nghệ trong vận hành

| Giai đoạn | Công cụ | Lưu ý |
|---|---|---|
| Thí điểm thủ công | Zalo OA, Google Form, bảng tính, hotline | Bảng tính chỉ người phụ trách được sửa; **không ghi tình trạng bệnh chi tiết**, chỉ ghi thông tin cần cho ca |
| Có app | App khách, app CTV, web quản trị (đã có MVP) | Phân quyền theo vai trò; CTV chỉ thấy thông tin người bệnh **trong thời gian được giao đơn** |

**Quy định tối thiểu:**
- Mỗi người một tài khoản, không dùng chung mật khẩu; bật xác thực hai lớp cho tài khoản quản trị, email, ngân hàng.
- Không lưu ảnh giấy tờ, kết quả khám của khách trên điện thoại cá nhân CTV; xoá sau khi gửi trong app.
- **Sao lưu dữ liệu hằng ngày**, thử khôi phục mỗi tháng một lần.
- Xoá hoặc ẩn danh dữ liệu khi hết thời hạn lưu theo chính sách quyền riêng tư; đáp ứng yêu cầu xem, xoá dữ liệu của khách (đã có trong app).

---

## 12. Nhịp quản trị

| Cuộc họp | Thời lượng | Thành phần | Nội dung |
|---|---|---|---|
| **Giao ca hằng ngày** (7h30 hoặc 18h00) | 10–15 phút | Điều phối, người trực | Đơn hôm nay, đơn có rủi ro, CTV dự phòng, sự cố hôm qua |
| **Họp tuần** (sáng thứ Hai) | 45 phút | Nhà sáng lập, điều phối | Bảng chỉ số mục 5.1, 3 đơn có vấn đề, dòng tiền tuần |
| **Họp tháng** | 2 giờ | Cả nhóm, trưởng nhóm CTV | Lãi lỗ so với mô hình, sổ sự cố, chất lượng CTV, cập nhật SOP |
| **Họp quý** | Nửa ngày | Nhà sáng lập | Mục tiêu quý (OKR), quyết định lên bậc chi phí, mở bệnh viện mới |

Mỗi cuộc họp có biên bản ngắn lưu tại `10_BienBanHop/` theo quy ước `10_BienBan_YYYYMMDD_<ChuDe>.md`.

---

## 13. Bộ quy trình chuẩn (SOP) cần xây dựng

Lưu tại `04_VanHanh/`, đặt tên theo quy ước CLAUDE.md 8.2.

| Mã | Quy trình | Ưu tiên |
|---|---|---|
| SOP-01 | Tiếp nhận, sàng lọc an toàn, báo giá | **Trước thí điểm** |
| SOP-02 | Ghép CTV và xử lý thay đổi | **Trước thí điểm** |
| SOP-03 | Thực hiện gói 1 "Đi khám cùng" (theo từng bệnh viện thí điểm) | **Trước thí điểm** |
| SOP-04 | Thực hiện gói 2, 3 "Trông người bệnh" (giao ca, báo cáo) | **Trước thí điểm** |
| SOP-05 | Thực hiện gói 4 "Nhập viện, xuất viện" | **Trước thí điểm** |
| SOP-06 | Xử lý sự cố và khẩn cấp (mục 6) | **Trước thí điểm** |
| SOP-07 | Chăm sóc khách hàng, khiếu nại, hoàn tiền | **Trước thí điểm** |
| SOP-08 | Thu tiền, đối soát, trả thu nhập CTV | **Trước thí điểm** |
| SOP-09 | Gọi kiểm tra chất lượng, chấm điểm CTV | Tháng đầu thí điểm |
| SOP-10 | Bảo vệ dữ liệu cá nhân trong vận hành | Tháng đầu thí điểm |
| SOP-11 | Khảo sát và mở bệnh viện mới | Trước khi mở viện thứ 4 |
| SOP-12 | Bán và quản lý gói trả trước | Khi mở bán gói |

**Mỗi SOP gồm:** mục đích, người chịu trách nhiệm, các bước (có hình nếu cần), biểu mẫu đi kèm, những việc **không được làm**, cách xử lý ngoại lệ.

---

## 14. Nhân bản: mở bệnh viện mới, thành phố mới

**Điều kiện mở bệnh viện mới:** các bệnh viện đang chạy đạt chỉ số mục 5.1 trong **2 tháng liên tiếp** và đang có lãi tháng.

**Các bước (khoảng 4–6 tuần mỗi bệnh viện):**
1. Khảo sát theo phiếu A4 (2 buổi), xếp mức phụ phí, lập hồ sơ bệnh viện.
2. Gặp phòng Công tác xã hội (nếu được), giới thiệu dịch vụ.
3. Viết phần riêng của SOP-03, 04, 05 cho viện mới (sơ đồ, giờ khám, quy định nuôi bệnh).
4. Đào tạo **5–8 CTV** (chuyển từ viện cũ + tuyển mới), đi kèm 2–3 đơn.
5. Mở bán hạn chế 2 tuần (khách quen, giới thiệu), rồi mở rộng.
6. Sau 1 tháng: đánh giá chỉ số, chỉnh quy trình.

**Mở thành phố mới (Giai đoạn 4):** chỉ khi TP.HCM có lãi ổn định ≥ 6 tháng. Đưa **1 trưởng nhóm có kinh nghiệm** sang dựng đội đầu tiên; dùng lại toàn bộ SOP, chỉ viết lại phần hồ sơ bệnh viện.

---

## 15. Rủi ro vận hành và cách phòng ngừa

| Rủi ro | Dấu hiệu sớm | Phòng ngừa |
|---|---|---|
| Thiếu CTV giờ cao điểm, ca đêm | Tỉ lệ đơn không ghép được tăng | Giữ 10–15% CTV dự phòng; thưởng ca đêm; tuyển trước 1 tháng |
| Chất lượng giảm khi tăng nhanh | Điểm đánh giá giảm, khiếu nại tăng | Không mở viện mới khi chỉ số chưa đạt; tỉ lệ CTV tập sự ≤ 30% |
| Phụ thuộc một người điều phối | Người đó nghỉ là đơn bị rối | Mỗi vai trò có người thay thế; mọi việc nằm trong SOP và app |
| CTV làm riêng ngoài app | Cặp khách–CTV huỷ đơn sát giờ nhiều lần | Mục 4.3 |
| Bệnh viện phản ánh, cấm CTV | Bảo vệ viện nhắc nhở nhiều lần | Tuân thủ nội quy, người đầu mối từng viện, quan hệ phòng CTXH |
| Sự cố nghiêm trọng lên mạng xã hội | Bài đăng phàn nàn | Xử lý nhanh theo mục 6, trả lời công khai trung thực, không xoá bình luận |
| Kiệt sức nhà sáng lập | Trực điều phối kéo dài, quyết định chậm | Lịch trực luân phiên, lên bậc B đúng hạn, không làm quá 6 ngày/tuần |
| Thất thoát tiền mặt | Tiền mặt nộp chậm, lệch sổ | Mục 9: hạn chế tiền mặt, nộp trong 24 giờ, đối soát hằng ngày |

---

## 16. Lộ trình 90 ngày đầu vận hành

| Thời gian | Việc chính | Kết quả cần có |
|---|---|---|
| **Tuần 1–2** | Viết SOP-01 đến SOP-08; khảo sát 2–3 bệnh viện; soạn biểu mẫu (biên bản sự cố, phiếu tính tiền, sổ sự cố); lập lịch trực | Bộ SOP bản v0.1, hồ sơ bệnh viện, số trực khẩn cấp |
| **Tuần 3–4** | Tuyển, đào tạo 10–15 CTV; tập tình huống khẩn cấp (đóng vai); chạy thử 10–20 đơn với người quen | CTV đạt sát hạch; sửa SOP sau đơn thử |
| **Tháng 2** | Mở bán 3 gói lõi tại bệnh viện thí điểm; họp giao ca hằng ngày, họp tuần; gọi kiểm tra 100% đơn đầu | 100 đơn, đánh giá ≥ 4,5, không có sự cố cấp 3 |
| **Tháng 3** | Đo đủ chỉ số mục 5.1; cập nhật SOP v1.0; quyết định mở thêm gói 4, gói trả trước | Báo cáo 90 ngày, quyết định đi tiếp hay điều chỉnh (mốc kiểm tra tháng 3 của mô hình hoà vốn) |

---

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.1 | 2026-11-29 | Bản đầu: nguyên tắc, tổ chức theo bậc, vòng đời đơn và SLA, điều phối, chất lượng, sự cố, CSKH, CTV, tài chính vận hành, bệnh viện, dữ liệu, nhịp quản trị, danh mục SOP, nhân bản, rủi ro, lộ trình 90 ngày |
