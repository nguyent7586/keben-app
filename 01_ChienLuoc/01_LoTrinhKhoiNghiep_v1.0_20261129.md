# Lộ trình khởi nghiệp từng bước: từ ý tưởng đến phát triển bền vững

> **Phiên bản:** v1.0 · **Ngày:** 2026-11-29 · **Mục:** 01_ChienLuoc
> **Dựa trên:** [CLAUDE.md](../CLAUDE.md) (hồ sơ tổng quan dự án)
> **Cách dùng:** làm lần lượt từng bước. Mỗi bước có **mục tiêu, việc cần làm, đầu ra, tiêu chí qua bước**. Chưa đạt tiêu chí thì chưa sang bước sau. Đánh dấu `[x]` khi xong.
>
> ⚠️ Chi phí và con số trong tài liệu là **giả định để lập kế hoạch**, cần kiểm chứng. Các nội dung pháp lý cần hỏi luật sư hoặc đơn vị tư vấn thành lập doanh nghiệp.

---

## Mục lục
- [Phần A. Hiểu đúng bản chất trước khi bắt đầu](#phần-a-hiểu-đúng-bản-chất-trước-khi-bắt-đầu)
- [Giai đoạn 0. Xác thực ý tưởng (tuần 1–8)](#giai-đoạn-0-xác-thực-ý-tưởng-tuần-18)
- [Giai đoạn 1. Thí điểm thủ công (tuần 9–20)](#giai-đoạn-1-thí-điểm-thủ-công-tuần-920)
- [Giai đoạn 2. Xây app MVP và gọi vốn hạt giống (tháng 5–9)](#giai-đoạn-2-xây-app-mvp-và-gọi-vốn-hạt-giống-tháng-59)
- [Giai đoạn 3. Tìm điểm khớp thị trường và mở rộng TP.HCM (tháng 10–18)](#giai-đoạn-3-tìm-điểm-khớp-thị-trường-và-mở-rộng-tphcm-tháng-1018)
- [Giai đoạn 4. Mở rộng toàn quốc (từ tháng 18)](#giai-đoạn-4-mở-rộng-toàn-quốc-từ-tháng-18)
- [Phần B. Ngân sách tổng theo giai đoạn](#phần-b-ngân-sách-tổng-theo-giai-đoạn)
- [Phần C. Rủi ro lớn và cách phòng tránh](#phần-c-rủi-ro-lớn-và-cách-phòng-tránh)
- [Phần D. Kế hoạch 30 ngày đầu tiên](#phần-d-kế-hoạch-30-ngày-đầu-tiên)

---

## Phần A. Hiểu đúng bản chất trước khi bắt đầu

### A1. Đây là doanh nghiệp gì?
Đây **không phải công ty công nghệ thuần túy**. Đây là **doanh nghiệp dịch vụ dựa trên niềm tin**, dùng công nghệ để vận hành hiệu quả. Giá trị cốt lõi khách mua là: *"Tôi yên tâm giao cha mẹ tôi cho người này."*

Hệ quả:
- Chất lượng cộng tác viên (CTV) quan trọng hơn tính năng app.
- Uy tín mất rất nhanh. Một sự cố (CTV lấy đồ, bỏ ca, làm cò) có thể phá hỏng thương hiệu.
- App chỉ nên xây **sau khi** đã chứng minh mô hình dịch vụ chạy được bằng tay.

### A2. Năm giả thuyết cần chứng minh (theo thứ tự)
| # | Giả thuyết | Nếu sai thì sao |
|---|---|---|
| H1 | Người bệnh/người nhà **thực sự đau** với thủ tục, chờ đợi, thiếu người chăm | Không có thị trường → dừng hoặc đổi hướng |
| H2 | Họ **sẵn sàng trả tiền** ở mức giá đủ nuôi CTV + công ty | Mô hình không có lãi → đổi dịch vụ/khách hàng |
| H3 | Ta **tuyển và giữ** được CTV tin cậy với chi phí hợp lý | Không mở rộng được → phải đổi mô hình nhân sự |
| H4 | Ta **tiếp cận được khách** với chi phí thấp (CAC thấp) | Đốt tiền marketing → không bền |
| H5 | Khách **quay lại và giới thiệu** người khác | Không tăng trưởng tự nhiên → khó gọi vốn |

Mọi bước bên dưới đều nhằm kiểm chứng 5 giả thuyết này, **rẻ nhất và nhanh nhất có thể**.

### A3. Nguyên tắc làm việc
1. **Đi thực địa, đừng chỉ ngồi văn phòng.** Câu trả lời nằm ở hành lang bệnh viện.
2. **Bán trước, xây sau.** Có người trả tiền trước rồi mới làm app.
3. **Đo bằng số.** Mỗi tuần xem bảng chỉ số, không quyết định theo cảm tính.
4. **Ghi chép mọi thứ** vào đúng thư mục, đúng phiên bản (CLAUDE.md mục 8).

---

## Giai đoạn 0. Xác thực ý tưởng (tuần 1–8)

**Mục tiêu giai đoạn:** chứng minh H1, H2 sơ bộ, có quyết định Go/No-go.
**Ngân sách dự kiến:** 10–30 triệu (đi lại, quà cảm ơn người phỏng vấn, khảo sát).

### Bước 1. Thống nhất đội ngũ sáng lập (tuần 1)
**Việc cần làm:**
- [ ] Họp toàn bộ thành viên, mỗi người trả lời: *Vì sao tôi làm dự án này? Tôi bỏ được bao nhiêu giờ/tuần? Tôi góp được bao nhiêu tiền? Tôi chịu được bao lâu không có thu nhập từ dự án?*
- [ ] Phân vai rõ ràng (một người chịu trách nhiệm chính mỗi mảng):

| Vai trò | Phụ trách | Hồ sơ phù hợp |
|---|---|---|
| CEO / Trưởng dự án | Chiến lược, gọi vốn, đối tác bệnh viện, quyết định cuối | Giao tiếp tốt, kiên trì |
| COO / Vận hành | CTV, đào tạo, quy trình dịch vụ, CSKH | Tỉ mỉ, có kinh nghiệm y tế/dịch vụ là lợi thế lớn |
| CTO / Công nghệ | App, dữ liệu, bảo mật | Lập trình hoặc quản lý dự án phần mềm |
| CMO / Tăng trưởng | Thương hiệu, nội dung, kênh tiếp cận | Marketing, cộng đồng |
| Tài chính (có thể kiêm) | Ngân sách, kế toán, mô hình tài chính | Cẩn thận, minh bạch |

- [ ] Thống nhất sơ bộ tỉ lệ cổ phần và **cơ chế vesting** (cổ phần nhận dần theo thời gian gắn bó, ví dụ 4 năm, tối thiểu 1 năm mới nhận phần đầu). Đây là cách phòng ngừa tranh chấp phổ biến nhất ở startup.
- [ ] Ký **biên bản thỏa thuận sáng lập** (trước khi lập công ty).

**Đầu ra:** `00_QuanTri/00_ThoaThuanSangLap_v1.0_<ngày>.docx`, bảng phân vai.
**Tiêu chí qua bước:** tất cả đã ký, mỗi mảng có một người chịu trách nhiệm.

### Bước 2. Viết giả thuyết kinh doanh trên 1 trang (tuần 1)
**Việc cần làm:** điền **Lean Canvas** (mô hình kinh doanh 1 trang):

| Ô | Gợi ý điền cho dự án |
|---|---|
| Vấn đề | Thủ tục phức tạp, chờ lâu, người nhà không có thời gian, cò mất an toàn |
| Phân khúc khách | Người nhà bận đi làm; con ở xa đặt hộ; bệnh nhân tỉnh lên |
| Giá trị độc nhất | "Người đồng hành tin cậy, đã xác minh, giá minh bạch, theo dõi được" |
| Giải pháp | Đi cùng khám, trực ca nằm viện, đưa đón |
| Kênh | Zalo, khu vực quanh bệnh viện, group bệnh nhân, giới thiệu |
| Dòng doanh thu | Hoa hồng 20–25%/đơn, gói tháng, B2B |
| Cơ cấu chi phí | Nhân sự lõi, marketing, công nghệ, bảo hiểm |
| Chỉ số chính | Đơn/tuần, tỉ lệ quay lại, điểm đánh giá |
| Lợi thế khó sao chép | Mạng lưới CTV đã đào tạo, quy trình từng bệnh viện, uy tín |

**Đầu ra:** `01_ChienLuoc/01_LeanCanvas_v0.1_<ngày>.md`.

### Bước 3. Nghiên cứu bàn giấy (tuần 1–2)
**Việc cần làm:**
- [ ] Thu thập số liệu công khai: lượt khám/ngày của các bệnh viện mục tiêu (báo chí, báo cáo của Sở Y tế), tỉ lệ bệnh nhân từ tỉnh khác.
- [ ] Liệt kê **đối thủ và giải pháp thay thế**, điền bảng:

| Đối thủ / thay thế | Hình thức | Giá | Điểm mạnh | Điểm yếu |
|---|---|---|---|---|
| Người nuôi bệnh tự do quanh viện | Truyền miệng | ? | Có sẵn, rẻ | Không xác minh, không bảo đảm |
| Nhóm Facebook/Zalo "nuôi bệnh" | Mạng xã hội | ? | | |
| App giúp việc/chăm sóc người già hiện có | App | ? | | |
| Dịch vụ VIP của bệnh viện tư | Bệnh viện | ? | | |
| Người nhà tự làm | — | Chi phí nghỉ làm | Tin tưởng tuyệt đối | Mất thời gian, thu nhập |

- [ ] Tìm hiểu nội quy người nuôi bệnh và quy trình khám của 3–5 bệnh viện mục tiêu (website bệnh viện).

**Đầu ra:** `01_ChienLuoc/01_NghienCuuThiTruong_v0.1_<ngày>.md`.

### Bước 4. Phỏng vấn khách hàng (tuần 2–5), bước quan trọng nhất
**Mục tiêu:** ≥ 50 cuộc phỏng vấn (30 người nhà/người đặt hộ, 20 bệnh nhân).

**Ở đâu:** khu chờ, căng tin, nhà trọ quanh bệnh viện; group Facebook bệnh nhân; người quen có người thân từng nằm viện.

**Nguyên tắc phỏng vấn:** hỏi về **quá khứ và hành vi thật**, không hỏi "Anh/chị có dùng app này không?" (ai cũng sẽ nói "có" cho lịch sự).

**Kịch bản câu hỏi mẫu:**
1. Lần gần nhất anh/chị (hoặc người thân) đi khám/nằm viện là khi nào, ở đâu?
2. Kể lại từ lúc chuẩn bị đi cho đến khi về nhà. Bước nào mất thời gian/vất vả nhất?
3. Lúc đó ai đi cùng? Người đó phải bỏ việc gì? Mất bao nhiêu ngày?
4. Anh/chị đã làm gì để giải quyết khó khăn đó? (thuê người, nhờ người quen, nhờ "cò"…)
5. Nếu đã thuê người: tìm ở đâu, trả bao nhiêu, có hài lòng không, lo lắng điều gì?
6. Điều gì khiến anh/chị **tin tưởng** giao người thân cho một người lạ?
7. Nếu có người hỗ trợ đáng tin, anh/chị muốn được cập nhật thông tin thế nào?
8. (Cuối buổi) Nếu tuần sau có dịch vụ này với giá X, anh/chị có muốn đăng ký trước không? → **ghi lại số điện thoại** (đây là bằng chứng thật).

**Ghi chép:** mỗi cuộc phỏng vấn một dòng trong bảng tính: ngày, bệnh viện, loại khách, nỗi đau chính, giải pháp hiện tại, đã từng trả bao nhiêu, mức độ quan tâm (1–5), có để lại SĐT không.

**Đầu ra:** `01_ChienLuoc/01_TongHopPhongVan_v1.0_<ngày>.xlsx`.

### Bước 5. Khảo sát thực địa bệnh viện (tuần 3–6)
**Việc cần làm:**
- [ ] Mỗi bệnh viện mục tiêu: một thành viên **tự đi lại toàn bộ quy trình khám** như một bệnh nhân (đăng ký, đóng tiền, xét nghiệm, lấy thuốc). Bấm giờ từng bước.
- [ ] Vẽ **bản đồ hành trình bệnh nhân** (customer journey map): các bước, thời gian, cảm xúc, điểm đau, cơ hội hỗ trợ.
- [ ] Ghi nhận: vị trí các khu, giờ cao điểm, quy định thẻ người nuôi bệnh, chỗ gửi xe, nhà trọ và quán ăn quanh viện (đối tác tiềm năng).
- [ ] Tìm hiểu **phòng Công tác xã hội** của bệnh viện: ai phụ trách, họ đang hỗ trợ bệnh nhân gì.

**Đầu ra:** `09_DoiTac/09_HoSoBenhVien_<TenBV>_v1.0_<ngày>.md` (mỗi bệnh viện một file), sơ đồ hành trình trong `02_SanPham/`.

### Bước 6. Phỏng vấn phía cung: CTV tiềm năng (tuần 4–6)
**Việc cần làm:**
- [ ] Nói chuyện với ≥ 15 người: người nuôi bệnh tự do quanh viện, sinh viên điều dưỡng/CTXH, phụ nữ trung niên đang tìm việc.
- [ ] Hỏi: họ đang kiếm bao nhiêu/ca, tìm khách ở đâu, khó khăn gì, mong muốn gì (ổn định khách, an toàn, bảo hiểm, được tôn trọng).
- [ ] Xác định **giá thị trường thật** của một ca trực, một lượt đi khám cùng.

**Đầu ra:** bổ sung vào `05_CongTacVien/05_NghienCuuNguonCTV_v1.0_<ngày>.md`.

### Bước 7. Tổng hợp và quyết định Go / No-go (tuần 7–8)
**Việc cần làm:**
- [ ] Tổng hợp kết quả, chọn **3 dịch vụ cốt lõi**, **2–3 bệnh viện thí điểm**, **bảng giá thử nghiệm**.
- [ ] Họp đội ngũ, đánh giá theo tiêu chí:

| Tiêu chí | Ngưỡng Go |
|---|---|
| Tỉ lệ người được hỏi gặp khó khăn nghiêm trọng (mức 4–5/5) | ≥ 60% |
| Tỉ lệ đã từng **trả tiền** cho giải pháp thay thế (thuê người, nhờ dịch vụ) | ≥ 30% |
| Số người để lại SĐT đăng ký dùng thử | ≥ 20 |
| Có nguồn CTV với giá cung cấp thấp hơn giá khách chấp nhận ≥ 20% | Có |
| Đội ngũ vẫn cam kết thời gian/tài chính cho giai đoạn 1 | Có |

- **Go:** chuyển sang Giai đoạn 1.
- **Chưa đạt:** điều chỉnh (đổi dịch vụ, đổi phân khúc như tập trung bệnh nhân tỉnh hoặc Việt kiều đặt hộ) rồi phỏng vấn thêm 2–3 tuần.
- **No-go:** dừng sớm là thành công: tiết kiệm hàng trăm triệu và nhiều năm.

**Đầu ra:** `10_BienBanHop/10_BienBan_<ngày>_GoNoGo.md`, cập nhật mục 10 của CLAUDE.md.

---

## Giai đoạn 1. Thí điểm thủ công (tuần 9–20)

**Mục tiêu giai đoạn:** chứng minh H2, H3, H4 sơ bộ bằng **đơn hàng thật, tiền thật**, chưa cần app.
**Ngân sách dự kiến:** 80–150 triệu.

### Bước 8. Pháp nhân và pháp lý tối thiểu (tuần 9–11)
**Việc cần làm:**
- [ ] Thành lập **công ty TNHH hai thành viên trở lên** hoặc **công ty cổ phần** (cổ phần thuận tiện hơn khi gọi vốn sau này). Chi phí qua dịch vụ tư vấn thường vài triệu đồng.
- [ ] Đăng ký ngành nghề phù hợp. Tham khảo với đơn vị tư vấn các nhóm ngành: dịch vụ hỗ trợ/phục vụ cá nhân, dịch vụ xã hội không lưu trú cho người già và người khuyết tật, hoạt động cổng thông tin/nền tảng trực tuyến, lập trình máy tính.
- [ ] Mở tài khoản ngân hàng doanh nghiệp, đăng ký hóa đơn điện tử, thuê kế toán dịch vụ.
- [ ] Soạn bộ hợp đồng mẫu (nhờ luật sư rà):
  - Hợp đồng cộng tác viên (trách nhiệm, bảo mật, ăn chia, thuế TNCN, chế tài)
  - Điều khoản dịch vụ cho khách hàng (phạm vi **phi y tế**, giới hạn trách nhiệm, chính sách hủy/hoàn tiền)
  - **Chính sách bảo vệ dữ liệu cá nhân** và mẫu xin đồng ý (dữ liệu sức khỏe là dữ liệu nhạy cảm theo pháp luật bảo vệ dữ liệu cá nhân hiện hành)
- [ ] Mua **bảo hiểm tai nạn** cho CTV, tìm hiểu bảo hiểm trách nhiệm nghề nghiệp.
- [ ] Nộp đơn **đăng ký nhãn hiệu** cho tên đã chốt (thủ tục kéo dài, nên nộp sớm).

**Đầu ra:** hồ sơ trong `08_PhapLy/`.

### Bước 9. Thiết kế dịch vụ chuẩn (SOP) và bảng giá (tuần 9–11)
**Việc cần làm:** với mỗi dịch vụ cốt lõi, viết **quy trình chuẩn (SOP)** gồm:
1. Tiếp nhận đơn: thông tin cần hỏi (bệnh viện, khoa, giờ, tình trạng đi lại, giấy tờ, người liên hệ khẩn cấp).
2. Báo giá & xác nhận, thu cọc (nếu có).
3. Phân công CTV, gửi thông tin CTV (ảnh, tên, mã CTV) cho khách **trước giờ hẹn**.
4. Ngày thực hiện: CTV đến sớm 15 phút → check-in (ảnh + vị trí) → cập nhật cho người nhà ở từng mốc → bàn giao giấy tờ/thuốc.
5. Kết thúc: xác nhận hoàn thành, thanh toán, xin đánh giá.
6. Xử lý ngoại lệ: CTV trễ/vắng, bệnh nhân trở nặng, khách khiếu nại, mất đồ.

Ví dụ SOP dịch vụ "Đi cùng khám ngoại trú":
| Mốc | Việc CTV làm | Cập nhật cho người nhà |
|---|---|---|
| Đón tại cổng | Gặp bệnh nhân, kiểm tra giấy tờ | "Đã gặp cô/chú, giấy tờ đủ" + ảnh |
| Đăng ký | Lấy số, hướng dẫn thủ tục | Số thứ tự, thời gian chờ dự kiến |
| Khám | Đưa vào phòng, chờ bên ngoài | "Đã vào khám phòng X" |
| Cận lâm sàng | Dẫn đi xét nghiệm, chụp chiếu, đóng phí | Danh sách chỉ định, chi phí |
| Kết quả & thuốc | Nhận kết quả, lấy thuốc | Ảnh đơn thuốc, lịch tái khám |
| Kết thúc | Đưa ra xe/về nhà | "Đã hoàn thành" + tổng chi phí phát sinh |

**Bảng giá:** dùng mức giá kiểm chứng ở bước 4 và 6. Có giá thử nghiệm và giá ưu đãi cho 50 khách đầu.

**Đầu ra:** `04_VanHanh/04_SOP_<TenDichVu>_v1.0_<ngày>.md`, `07_TaiChinh/07_BangGia_v1.0_<ngày>.xlsx`.

### Bước 10. Tuyển và đào tạo 10–20 CTV đầu tiên (tuần 10–13)
**Việc cần làm:**
- [ ] Đăng tin tuyển (group việc làm, trường điều dưỡng, giới thiệu từ bước 6).
- [ ] Áp dụng quy trình 7 bước (CLAUDE.md mục 5.2), **bắt buộc** có lý lịch tư pháp, khám sức khỏe.
- [ ] Soạn giáo trình rút gọn 2–3 ngày cho đợt đầu (module M1, M2, M3, M5, M7), đầy đủ hơn ở giai đoạn sau.
- [ ] Sát hạch: bài trắc nghiệm + đóng vai tình huống + đi kèm 1–2 đơn với thành viên sáng lập.
- [ ] Phát đồng phục, thẻ tên có mã QR (dẫn đến trang hồ sơ CTV để khách xác minh).
- [ ] **Thành viên sáng lập tự đi làm 10–20 đơn đầu** để hiểu sâu công việc trước khi đào tạo người khác.

**Đầu ra:** `05_CongTacVien/05_GiaoTrinhDaoTao_v1.0_<ngày>/`, danh sách CTV (lưu ở nơi bảo mật, **không** đưa lên Git).

### Bước 11. Dựng "app giả" bằng công cụ có sẵn (tuần 11–13)
Chưa viết code. Dùng công cụ miễn phí/rẻ:
| Chức năng | Công cụ |
|---|---|
| Kênh đặt đơn & chat | Zalo OA + hotline |
| Form đặt dịch vụ | Google Form / Tally |
| Quản lý đơn, điều phối | Google Sheets (mỗi đơn một dòng, trạng thái, CTV phụ trách) |
| Thanh toán | Chuyển khoản VietQR, ví điện tử, tiền mặt |
| Cập nhật cho người nhà | Nhóm Zalo riêng cho mỗi đơn (khách + CTV + điều phối) |
| Landing page | Một trang web đơn giản giới thiệu dịch vụ, bảng giá, cam kết, hotline |
| Đánh giá | Form khảo sát sau đơn |

**Lợi ích:** biết chính xác app cần tính năng gì, dựa trên nhu cầu thật thay vì đoán.

### Bước 12. Ra mắt thí điểm và có đơn đầu tiên (tuần 13–14)
**Việc cần làm:**
- [ ] Gọi lại **danh sách SĐT** đã đăng ký ở bước 4.
- [ ] Ưu đãi giới thiệu cho người quen, đăng bài tại group bệnh nhân (nội dung hữu ích, không spam).
- [ ] Đặt tờ rơi/standee tại nhà trọ, quán ăn, nhà thuốc quanh 2–3 bệnh viện thí điểm (thỏa thuận với chủ quán, trả hoa hồng giới thiệu).
- [ ] Bắt đầu đăng nội dung: "Cẩm nang đi khám ở bệnh viện X" (video ngắn, bài viết).
- [ ] Mục tiêu: **10 đơn trong 2 tuần đầu**.

### Bước 13. Vận hành, đo lường, cải tiến (tuần 14–20)
**Nhịp làm việc:**
- **Hằng ngày:** điều phối đơn, xử lý sự cố, gọi khách sau đơn.
- **Hằng tuần (họp 1 giờ):** xem bảng chỉ số, 3 điều học được, 3 việc cải tiến tuần sau.
- **Mỗi 2 tuần:** cập nhật SOP, giáo trình, bảng giá (nâng phiên bản + CHANGELOG).

**Bảng chỉ số hằng tuần:**
| Chỉ số | Cách tính | Mục tiêu cuối GĐ1 |
|---|---|---|
| Số đơn hoàn thành | Đếm | 200–300 đơn lũy kế |
| Tỉ lệ khách quay lại | Khách có ≥ 2 đơn / tổng khách (trong 60 ngày) | ≥ 25% |
| Điểm đánh giá TB | Trung bình sao | ≥ 4,6/5 |
| Tỉ lệ đơn từ giới thiệu/tự nhiên | Đơn không qua quảng cáo trả tiền / tổng | ≥ 40% |
| CAC | Chi marketing / số khách mới | Thấp hơn biên lợi nhuận của 2 đơn |
| Biên đóng góp/đơn | Doanh thu nền tảng − chi phí biến đổi | Dương |
| CTV hoạt động & giữ chân | CTV làm ≥ 4 đơn/tháng; tỉ lệ còn làm sau 2 tháng | ≥ 70% |
| Sự cố nghiêm trọng | Đếm | 0 |

**Tiêu chí qua Giai đoạn 1 → 2:** đạt ít nhất 5/8 chỉ số trên, **bắt buộc** biên đóng góp dương và không có sự cố nghiêm trọng chưa xử lý.

**Đầu ra:** `07_TaiChinh/07_BaoCaoThiDiem_v1.0_<ngày>.md`, bộ SOP và giáo trình đã chỉnh sửa qua thực tế.

---

## Giai đoạn 2. Xây app MVP và gọi vốn hạt giống (tháng 5–9)

**Mục tiêu giai đoạn:** chuyển vận hành thủ công sang app, chuẩn bị để mở rộng.
**Ngân sách dự kiến:** 400 triệu – 1,2 tỷ (tùy phương án làm app).

### Bước 14. Viết yêu cầu sản phẩm (PRD) từ dữ liệu thí điểm (tháng 5)
**Việc cần làm:**
- [ ] Liệt kê các thao tác lặp lại tốn thời gian nhất của điều phối viên → ưu tiên tự động hóa.
- [ ] Phân loại tính năng:

| Bắt buộc có (MVP) | Để sau |
|---|---|
| Đăng nhập bằng OTP số điện thoại | Ghép CTV tự động bằng thuật toán |
| Chọn dịch vụ, bệnh viện, ngày giờ, báo giá tự động | Ví điện tử nội bộ |
| Hồ sơ CTV có ảnh, đánh giá, mã xác minh | Gọi video trong app |
| Điều phối viên ghép đơn trên web admin | Hệ thống thưởng/hạng thành viên |
| Check-in GPS + ảnh, cập nhật tiến trình theo mốc | Đa ngôn ngữ đầy đủ |
| Chat khách – CTV – điều phối | Tích hợp hệ thống bệnh viện |
| Thanh toán: VietQR, ví điện tử, tiền mặt | Gói doanh nghiệp tự phục vụ |
| Đánh giá sau đơn, khiếu nại | Phân tích dữ liệu nâng cao |
| Thu nhập & lịch sử đơn của CTV | |
| Báo cáo cơ bản cho admin | |

- [ ] Vẽ wireframe (Figma) cho 3 phần: app khách, app CTV, web admin. **Thiết kế cho người lớn tuổi:** chữ to, ít bước, nút gọi hotline luôn hiển thị.

**Đầu ra:** `02_SanPham/02_PRD_MVP_v1.0_<ngày>.md`, wireframe.

### Bước 15. Chọn phương án làm app (tháng 5)
| Phương án | Chi phí (giả định) | Thời gian | Ưu | Nhược |
|---|---|---|---|---|
| Thuê công ty phần mềm | 300–800 triệu | 3–5 tháng | Nhanh, có bảo hành | Phụ thuộc bên ngoài, sửa đổi tốn kém |
| Đội nội bộ (CTO + 2–3 lập trình viên) | 60–120 triệu/tháng | 4–6 tháng | Làm chủ sản phẩm, cải tiến nhanh | Tuyển khó, chi phí cố định |
| Kết hợp: thuê ngoài MVP, CTO nội bộ giám sát | | | Cân bằng | Cần CTO đủ năng lực |
| No-code/low-code trước | 30–100 triệu | 1–2 tháng | Rất rẻ, rất nhanh | Giới hạn khi mở rộng |

**Khuyến nghị:** nếu đội chưa có CTO mạnh, chọn **kết hợp** hoặc **low-code** cho MVP. Dù chọn cách nào, **công ty phải sở hữu mã nguồn, tài khoản cloud, tài khoản App Store/Google Play**.

**Công nghệ tham khảo:** Flutter hoặc React Native (một mã nguồn cho cả iOS và Android); backend Node.js/NestJS hoặc Firebase/Supabase; máy chủ đặt tại Việt Nam hoặc khu vực gần, có mã hóa dữ liệu.

### Bước 16. Xây MVP theo chu kỳ 2 tuần (tháng 6–8)
- [ ] Chia việc thành sprint 2 tuần, cuối mỗi sprint demo cho cả nhóm và **3–5 khách/CTV thật** dùng thử.
- [ ] Kiểm thử bảo mật cơ bản, phân quyền truy cập dữ liệu bệnh nhân.
- [ ] Trong lúc xây app, **vẫn chạy dịch vụ thủ công** để không mất khách và dòng tiền.

**Đầu ra:** mã nguồn và tài liệu kỹ thuật trong `03_KyThuat/`.

### Bước 17. Gọi vốn hạt giống (tháng 6–9, song song)
**Việc cần làm:**
- [ ] Chuẩn bị **pitch deck 10–12 trang**: vấn đề → giải pháp → thị trường → sản phẩm → **số liệu thí điểm** (quan trọng nhất) → mô hình kinh doanh → đối thủ → đội ngũ → kế hoạch dùng vốn → số vốn cần gọi.
- [ ] Mô hình tài chính 3 năm (3 kịch bản: thận trọng, cơ sở, lạc quan).
- [ ] Tiếp cận: nhà đầu tư thiên thần, vườn ươm và chương trình hỗ trợ khởi nghiệp của TP.HCM và các trường đại học, cuộc thi khởi nghiệp lĩnh vực sức khỏe/xã hội, quỹ đầu tư giai đoạn sớm.
- [ ] Gọi vốn đủ cho **12–18 tháng hoạt động**. Không nhường quá ~15–25% cổ phần ở vòng hạt giống.

**Đầu ra:** `07_TaiChinh/07_PitchDeck_v1.0_<ngày>.pptx`, `07_TaiChinh/07_MoHinhTaiChinh3Nam_v1.0_<ngày>.xlsx`.

### Bước 18. Ra mắt app (tháng 9)
- [ ] Đưa lên App Store, Google Play (chuẩn bị chính sách quyền riêng tư, mô tả rõ dịch vụ phi y tế).
- [ ] Chuyển khách và CTV cũ sang app: hướng dẫn trực tiếp, ưu đãi đơn đầu trên app.
- [ ] **Giữ hotline/Zalo song song** cho người lớn tuổi.

---

## Giai đoạn 3. Tìm điểm khớp thị trường và mở rộng TP.HCM (tháng 10–18)

**Mục tiêu giai đoạn:** chứng minh H5 (tăng trưởng tự nhiên), đạt hòa vốn từng bệnh viện.

### Bước 19. Kiểm tra điểm khớp sản phẩm – thị trường (product-market fit)
Dấu hiệu đã đạt:
- [ ] Hỏi khách: *"Bạn sẽ thất vọng thế nào nếu dịch vụ này không còn?"* → ≥ 40% trả lời "rất thất vọng".
- [ ] Tỉ lệ quay lại ổn định hoặc tăng qua các tháng.
- [ ] ≥ 50% khách mới đến từ giới thiệu và kênh tự nhiên.

Chưa đạt thì **chưa mở rộng mạnh**: tập trung cải thiện chất lượng tại các bệnh viện hiện có.

### Bước 20. Quy trình mở một bệnh viện mới (playbook)
Chuẩn hóa thành checklist lặp lại được:
1. Khảo sát quy trình bệnh viện, lập hồ sơ (như bước 5).
2. Tuyển 5–10 CTV ở gần, đào tạo thêm module riêng về bệnh viện đó.
3. Tìm 3–5 điểm đối tác quanh viện (nhà trọ, quán, nhà thuốc).
4. Nội dung "cẩm nang bệnh viện X" + quảng cáo khu vực.
5. Theo dõi 8 tuần: số đơn, đánh giá, biên lợi nhuận.
6. Đánh giá: tiếp tục / điều chỉnh / tạm dừng.

Mục tiêu: 10–15 bệnh viện lớn. Ưu tiên bệnh viện có nhiều bệnh nhân tỉnh, bệnh mãn tính, điều trị dài ngày (ung bướu, tim mạch, thận).

### Bước 21. Mở kênh khách hàng doanh nghiệp (B2B)
- [ ] Gói phúc lợi cho doanh nghiệp (nhân viên có cha mẹ lớn tuổi).
- [ ] Hợp tác công ty bảo hiểm sức khỏe (dịch vụ giá trị gia tăng cho khách hàng của họ).
- [ ] Hợp tác phòng khám tư, công ty du lịch y tế, cộng đồng Việt kiều.
- [ ] Đề xuất chính thức với phòng Công tác xã hội của bệnh viện: chương trình hỗ trợ bệnh nhân khó khăn (có thể tài trợ một phần → xây uy tín).

### Bước 22. Xây bộ máy và văn hóa
- [ ] Tuyển nhân sự chủ chốt: trưởng vận hành, trưởng CSKH, trưởng đào tạo CTV.
- [ ] Hệ thống cấp bậc CTV, trưởng nhóm khu vực (CLAUDE.md mục 5.4).
- [ ] Đào tạo lại định kỳ, giáo trình đầy đủ M1–M7.
- [ ] Ghép đơn tự động, gói tháng, chương trình thành viên trong app.
- [ ] Báo cáo tài chính tháng, đối soát tuần, kiểm toán khi gọi vốn vòng sau.

**Tiêu chí qua Giai đoạn 3 → 4:** có lãi ở cấp bệnh viện (mỗi bệnh viện tự bù được chi phí trực tiếp), playbook đã thử thành công ở ≥ 5 bệnh viện, dòng tiền đủ hoặc đã gọi được vốn vòng tiếp theo.

---

## Giai đoạn 4. Mở rộng toàn quốc (từ tháng 18)

### Bước 23. Quy trình mở thành phố mới
1. Chọn thành phố theo tiêu chí: số bệnh viện tuyến cuối, lượng bệnh nhân từ tỉnh lân cận, chi phí nhân sự (gợi ý thứ tự: Hà Nội → Đà Nẵng/Huế → Cần Thơ).
2. Cử một **trưởng thành phố** đã làm việc ở TP.HCM ra mở thị trường.
3. Áp dụng playbook mở bệnh viện cho 2–3 bệnh viện đầu.
4. Đào tạo CTV theo giáo trình chuẩn + module địa phương.
5. Đánh giá sau 3 tháng.

### Bước 24. Mở rộng dịch vụ
- Chăm sóc tại nhà sau xuất viện, vật lý trị liệu: **qua đối tác có giấy phép**.
- Hỗ trợ người nước ngoài (CTV nói tiếng Anh), du lịch y tế.
- Kết nối với các nền tảng đặt lịch khám, bảo hiểm.

---

## Phần B. Ngân sách tổng theo giai đoạn

> Giả định cho đội 3–5 người sáng lập, giai đoạn đầu chưa nhận lương hoặc nhận rất ít.

| Giai đoạn | Thời gian | Chi phí chính | Ước tính | Nguồn vốn |
|---|---|---|---|---|
| 0. Xác thực | 2 tháng | Đi lại, quà phỏng vấn, khảo sát | 10–30 triệu | Thành viên tự góp |
| 1. Thí điểm | 3 tháng | Pháp nhân, pháp lý, đồng phục, bảo hiểm, marketing, bù lỗ ban đầu | 80–150 triệu | Thành viên tự góp |
| 2. MVP | 4–5 tháng | Làm app, nhân sự vận hành, marketing | 400 triệu – 1,2 tỷ | Vốn hạt giống/thiên thần |
| 3. Mở rộng HCM | 9 tháng | Nhân sự, marketing, công nghệ, đào tạo | 2–5 tỷ | Vốn hạt giống + doanh thu |
| 4. Toàn quốc | 12+ tháng | Mở thành phố mới | Tùy quy mô | Vòng gọi vốn tiếp theo |

**Quy tắc:** luôn biết công ty còn **sống được bao nhiêu tháng** với tiền hiện có (runway). Bắt đầu gọi vốn khi runway còn ≥ 6 tháng, không chờ đến lúc sắp hết tiền.

---

## Phần C. Rủi ro lớn và cách phòng tránh

| Rủi ro | Mức độ | Cách phòng tránh |
|---|---|---|
| CTV gây sự cố (trộm cắp, bỏ ca, thô lỗ) | Rất cao | Xác minh lý lịch, đào tạo, bảo hiểm, check-in, đánh giá, chế tài rõ, quỹ đền bù |
| Bị coi là "cò bệnh viện", xung đột với bệnh viện | Cao | Ranh giới đạo đức rõ, không chèo kéo trong viện, minh bạch giá, chủ động làm việc với phòng CTXH |
| Bệnh nhân trở nặng hoặc tử vong trong ca | Cao | Đào tạo nhận biết dấu hiệu, quy trình khẩn cấp, điều khoản phạm vi phi y tế, bảo hiểm |
| Rò rỉ dữ liệu sức khỏe | Cao | Thu thập tối thiểu, mã hóa, phân quyền, chính sách dữ liệu đúng luật |
| Khách và CTV giao dịch riêng, bỏ nền tảng | Trung bình | Giá trị nền tảng rõ (bảo hiểm, đảm bảo thay người, ưu tiên đơn, thưởng); hợp đồng CTV |
| Đối thủ lớn (app giúp việc) mở dịch vụ tương tự | Trung bình | Chuyên sâu quy trình từng bệnh viện, uy tín, mạng lưới CTV chuyên biệt |
| Mâu thuẫn trong đội sáng lập | Trung bình | Thỏa thuận sáng lập, vesting, phân quyền quyết định rõ |
| Hết tiền trước khi chứng minh mô hình | Cao | Thí điểm thủ công, chi tiêu theo cột mốc, theo dõi runway |

---

## Phần D. Kế hoạch 30 ngày đầu tiên

| Tuần | Việc cụ thể | Người phụ trách | Xong |
|---|---|---|---|
| **Tuần 1** | Họp sáng lập: vai trò, cam kết, tỉ lệ cổ phần sơ bộ (bước 1) | CEO | [ ] |
| | Điền Lean Canvas (bước 2) | Cả nhóm | [ ] |
| | Chọn 5 bệnh viện để khảo sát; soạn kịch bản phỏng vấn, mẫu ghi chép | COO | [ ] |
| **Tuần 2** | Nghiên cứu đối thủ, số liệu bệnh viện (bước 3) | CMO | [ ] |
| | 15 cuộc phỏng vấn khách đầu tiên (bước 4) | Cả nhóm | [ ] |
| | 1 thành viên tự đi trọn quy trình khám tại bệnh viện thứ nhất (bước 5) | COO | [ ] |
| **Tuần 3** | Thêm 20 cuộc phỏng vấn; khảo sát thực địa 2 bệnh viện tiếp theo | Cả nhóm | [ ] |
| | Phỏng vấn 5–10 người nuôi bệnh tự do (bước 6) | COO | [ ] |
| | Họp giữa kỳ: điều chỉnh câu hỏi theo những gì đã học | CEO | [ ] |
| **Tuần 4** | Thêm 15 cuộc phỏng vấn (đủ ≥ 50); hoàn thành hồ sơ 3–5 bệnh viện | Cả nhóm | [ ] |
| | Tổng hợp dữ liệu; bảng giá giả định ban đầu | Tài chính | [ ] |
| | Ký thỏa thuận sáng lập; chốt danh sách tên dự án để khảo sát | CEO | [ ] |

**Sau 30 ngày bạn cần có:**
- ≥ 50 phỏng vấn có ghi chép, ≥ 20 SĐT khách muốn dùng thử
- Hồ sơ 3–5 bệnh viện và bản đồ hành trình bệnh nhân
- Thỏa thuận sáng lập đã ký
- Đủ dữ liệu để chuẩn bị họp Go/No-go (bước 7) vào tuần 7–8

---

## Lịch sử phiên bản tài liệu
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v1.0 | 2026-11-29 | Bản đầu tiên: 24 bước qua 5 giai đoạn, ngân sách, rủi ro, kế hoạch 30 ngày |
