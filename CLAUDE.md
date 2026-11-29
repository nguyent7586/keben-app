# CLAUDE.md — Hồ sơ dự án App đặt dịch vụ hỗ trợ người bệnh

> File này giúp Claude (và thành viên mới) hiểu nhanh dự án. Cập nhật mỗi khi có thay đổi lớn về định hướng, quy trình hoặc tài chính, và ghi lại trong [CHANGELOG.md](CHANGELOG.md).
>
> **Phiên bản:** v1.12 · **Ngày:** 2026-11-29 · **Trạng thái:** Giai đoạn ý tưởng / lập kế hoạch
> **Tên dự án:** chưa chốt, dùng tạm "Dự án" (xem mục 7)

---

## 1. Tổng quan dự án

### 1.1 Chúng tôi là ai
Một nhóm hợp tác (co-founders / cộng sự) xây dựng một nền tảng đặt dịch vụ theo mô hình giống **bTaskee, JupViec, Grab**: khách hàng đặt dịch vụ trên app, hệ thống ghép với cộng tác viên (CTV) đã được đào tạo, nền tảng thu phí trên mỗi đơn.

### 1.2 Vấn đề cần giải quyết
Khám chữa bệnh tại các bệnh viện lớn ở TP.HCM (Chợ Rẫy, ĐH Y Dược, Bình Dân, Ung Bướu, Nhi Đồng 1/2, Từ Dũ, Hùng Vương, Thống Nhất, 115, Nhân dân Gia Định…) thường:
- Đông, thủ tục nhiều bước, khó hiểu với người lớn tuổi, người ở tỉnh lên.
- Người nhà phải nghỉ làm để xếp hàng, chờ kết quả, trực đêm.
- Người bệnh đi một mình không có ai dẫn, đẩy xe lăn, lấy thuốc.
- Hiện tượng "cò bệnh viện" thiếu minh bạch, mất an toàn.

### 1.3 Giải pháp
Một app giúp **người bệnh, người nhà, hoặc người đặt hộ** (con ở xa, công ty, bảo hiểm…) đặt **người hỗ trợ đáng tin cậy, đã xác minh và đào tạo**, giá minh bạch, theo dõi được tiến trình.

### 1.4 Ranh giới quan trọng (bắt buộc ghi nhớ)
- Chúng tôi **KHÔNG cung cấp dịch vụ y tế chuyên môn** (không chẩn đoán, không tư vấn điều trị, không tiêm/truyền, không can thiệp thuốc). CTV là **người hỗ trợ phi y tế**.
- **KHÔNG làm "cò"**: không chen hàng, không mua bán số thứ tự, không "đi cửa sau", không nhận tiền để được khám sớm.
- Mọi dịch vụ chăm sóc có yếu tố điều dưỡng (nếu sau này mở) phải do người có chứng chỉ hành nghề thực hiện và tuân thủ pháp luật.

### 1.5 Phạm vi địa lý
- Giai đoạn đầu: **TP.HCM**, bắt đầu với 2–3 bệnh viện thí điểm.
- Sau đó: toàn TP.HCM → Hà Nội, Đà Nẵng, Cần Thơ → toàn quốc.

---

## 2. Khách hàng và danh mục dịch vụ

### 2.1 Chân dung khách hàng
| Nhóm | Mô tả | Nhu cầu chính |
|---|---|---|
| Người bệnh tự đặt | Trung niên, biết dùng smartphone | Dẫn đường, làm thủ tục nhanh |
| Người nhà | Con cái đi làm, bận | Có người đi cùng cha mẹ, báo cáo tình hình |
| Người đặt hộ từ xa | Con ở tỉnh khác hoặc nước ngoài, Việt kiều | Thanh toán online, cập nhật hình ảnh, tin nhắn |
| Bệnh nhân từ tỉnh lên | Không rành TP.HCM | Đón tại bến xe/sân bay, dẫn đến viện, tìm chỗ ở |
| Doanh nghiệp / bảo hiểm | Phúc lợi nhân viên, khách hàng VIP | Gói dịch vụ theo hợp đồng |
| Người nước ngoài | Expat, khách du lịch y tế | Hỗ trợ ngôn ngữ, phiên dịch cơ bản |

### 2.2 Danh mục dịch vụ (theo hành trình điều trị)

> Danh mục chi tiết 20 dịch vụ, 18 gói trả trước tháng/quý/năm, mô tả công việc và giá đề xuất: [02_SanPham/02_DanhMucDichVu_v0.2_20261129.md](02_SanPham/02_DanhMucDichVu_v0.2_20261129.md)
>
> Bảng giá 4 gói cốt lõi, dịch vụ cộng thêm, phụ phí theo mức bệnh viện, lời mô tả dễ hiểu cho khách: [02_SanPham/02_BangGiaGoiCotLoi_v0.2_20261129.md](02_SanPham/02_BangGiaGoiCotLoi_v0.2_20261129.md)

**A. Trước điều trị**
- A1. Đặt lịch khám online, tư vấn chọn khoa/bệnh viện phù hợp (thông tin hành chính, không tư vấn y khoa).
- A2. Đưa đón: từ nhà / bến xe / sân bay đến bệnh viện.
- A3. Chuẩn bị hồ sơ: hướng dẫn giấy tờ (CCCD, BHYT, giấy chuyển tuyến, kết quả cũ).
- A4. Hỗ trợ tìm chỗ ở gần bệnh viện (đối tác nhà trọ/khách sạn).

**B. Trong quá trình khám/điều trị**
- B1. Đi cùng khám ngoại trú: lấy số, đóng phí, dẫn đi các phòng xét nghiệm, chụp chiếu, chờ kết quả, lấy thuốc.
- B2. Hỗ trợ thủ tục nhập viện, làm hồ sơ BHYT.
- B3. Chăm sóc phi y tế khi nằm viện: trực ca ngày/đêm, hỗ trợ ăn uống, vệ sinh cá nhân, đẩy xe lăn, gọi điều dưỡng khi cần.
- B4. Mua đồ dùng, cơm, đồ cá nhân giao vào viện.
- B5. Cập nhật tình hình cho người nhà (ảnh, tin nhắn, nhật ký trong app).

**C. Sau điều trị**
- C1. Thủ tục xuất viện, thanh toán viện phí, quyết toán BHYT.
- C2. Đưa về nhà / ra bến xe / sân bay.
- C3. Nhắc lịch tái khám, nhắc uống thuốc theo đơn có sẵn.
- C4. Đi cùng tái khám định kỳ (gói tháng).
- C5. (Tương lai) Kết nối dịch vụ chăm sóc tại nhà, vật lý trị liệu qua đối tác có giấy phép.

### 2.3 Các bên trong hệ thống
1. **App khách hàng** — đặt dịch vụ, thanh toán, theo dõi, đánh giá.
2. **App cộng tác viên** — nhận đơn, check-in tại viện (GPS + ảnh), cập nhật tiến trình, nhận thu nhập.
3. **Web quản trị (Admin)** — điều phối đơn, quản lý CTV, CSKH, báo cáo tài chính, xử lý khiếu nại.
4. **Tổng đài / Zalo OA** — kênh đặt đơn cho người lớn tuổi không dùng app.

---

## 3. Lộ trình phát triển (từ lúc bắt đầu)

> Hướng dẫn chi tiết 24 bước: [01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md](01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md)

### Giai đoạn 0 — Nghiên cứu và xác thực ý tưởng (tháng 1–2)
- Phỏng vấn ≥ 50 bệnh nhân/người nhà tại 3–5 bệnh viện; ≥ 10 nhân viên y tế/phòng CTXH bệnh viện.
- Khảo sát đối thủ: dịch vụ "người nuôi bệnh" tự phát, nhóm Facebook, các app chăm sóc người già.
- Xác định 3 dịch vụ cốt lõi để thử nghiệm (đề xuất: **B1 đi cùng khám**, **B3 trực ca nằm viện**, **A2/C2 đưa đón**).
- Thành lập pháp nhân (công ty TNHH/Cổ phần), thoả thuận cổ đông, phân chia vai trò.
- **Kết quả cần có:** báo cáo nghiên cứu, bảng giá thử nghiệm, quyết định Go/No-go.

### Giai đoạn 1 — Thí điểm thủ công, chưa cần app (tháng 3–5)
- Vận hành bằng **Zalo OA + Google Form + hotline + bảng tính** để kiểm chứng nhu cầu trước khi tốn tiền làm app.
- Tuyển và đào tạo 10–20 CTV đầu tiên.
- Mục tiêu: 100–300 đơn, đo tỉ lệ quay lại, mức giá chấp nhận được, các tình huống phát sinh.

### Giai đoạn 2 — MVP app (tháng 5–9)
- App khách + app CTV (Flutter hoặc React Native để ra cả iOS/Android), web admin.
- Mã nguồn MVP đã có: [03_KyThuat/03_KienTrucUngDung_v0.3_20261129.md](03_KyThuat/03_KienTrucUngDung_v0.3_20261129.md) (Expo + Node.js, chạy iOS/Android/Web).
- Tính năng tối thiểu: đăng ký/đăng nhập OTP, chọn dịch vụ–bệnh viện–giờ, báo giá, ghép CTV (ban đầu admin ghép tay), thanh toán (chuyển khoản/VietQR, ví MoMo/ZaloPay, tiền mặt), chat, check-in, đánh giá.
- Thí điểm tại 2–3 bệnh viện, 30–50 CTV.

### Giai đoạn 3 — Mở rộng TP.HCM (tháng 10–18)
- Phủ 10–15 bệnh viện lớn, ghép đơn tự động, gói thành viên/gói tháng, kênh doanh nghiệp/bảo hiểm.
- Ký hợp tác với phòng Công tác xã hội của bệnh viện (nếu được).

### Giai đoạn 4 — Mở rộng toàn quốc (từ tháng 18+)
- Nhân bản mô hình sang Hà Nội, Đà Nẵng, Cần Thơ; quy trình "mở thành phố mới" chuẩn hoá.
- Phát triển dịch vụ chăm sóc tại nhà, hỗ trợ tiếng Anh cho người nước ngoài, du lịch y tế.

### Chỉ số theo dõi (KPI) xuyên suốt
- Số đơn/tuần, tỉ lệ khách quay lại (mục tiêu > 30%), điểm đánh giá trung bình (> 4.7/5).
- Tỉ lệ huỷ đơn, thời gian ghép CTV, số khiếu nại/100 đơn.
- CAC (chi phí có 1 khách), LTV (giá trị vòng đời khách), biên lợi nhuận/đơn.
- Số CTV hoạt động, thu nhập trung bình CTV, tỉ lệ CTV nghỉ việc.

---

## 4. Tiếp cận khách hàng (Go-to-market)

### 4.1 Kênh trực tiếp tại bệnh viện
- Điểm tư vấn/standee gần bệnh viện (thuê mặt bằng quán nước, nhà trọ, nhà thuốc lân cận — **không** chèo kéo trong khuôn viên).
- Hợp tác nhà trọ, khách sạn bình dân, căng tin, nhà thuốc quanh viện: phát tờ rơi có mã QR, trả hoa hồng giới thiệu.
- Đề xuất hợp tác với **phòng Công tác xã hội** của bệnh viện (kênh uy tín nhất, cần làm việc chính thức, minh bạch).

### 4.2 Kênh online
- **Zalo OA** (kênh chính với người Việt trung niên), Facebook Fanpage, các group bệnh nhân (ung bướu, chạy thận, tim mạch…).
- **Google Maps / SEO** theo từ khoá: "người nuôi bệnh Chợ Rẫy", "dịch vụ đi khám cùng", "chăm bệnh nhân bệnh viện…".
- TikTok/YouTube: video hướng dẫn thủ tục từng bệnh viện (nội dung giá trị miễn phí → tạo niềm tin).
- Cẩm nang "Đi khám ở bệnh viện X cần biết gì" trên website/app.

### 4.3 Kênh B2B
- Doanh nghiệp (phúc lợi nhân viên có cha mẹ già), công ty bảo hiểm sức khoẻ, phòng khám tư cần chuyển tuyến, công ty du lịch y tế, cộng đồng Việt kiều.

### 4.4 Giữ chân khách
- Ưu đãi đơn đầu, giới thiệu bạn bè (cả hai cùng được giảm), gói tháng cho bệnh nhân điều trị dài (chạy thận, hoá trị).
- Cho phép khách **chọn lại CTV quen** — yếu tố tạo trung thành lớn nhất.

---

## 5. Cộng tác viên: tuyển chọn, đào tạo, quản lý

> Định hướng chi tiết (kênh tuyển, câu hỏi phỏng vấn, khoá đào tạo 4 ngày, cấp bậc và thu nhập, giữ chân lâu dài): [05_CongTacVien/05_DinhHuongTuyenDungDaoTaoGiuChan_v0.2_20261129.md](05_CongTacVien/05_DinhHuongTuyenDungDaoTaoGiuChan_v0.2_20261129.md)

### 5.1 Nguồn tuyển
- Sinh viên y, điều dưỡng, CTXH (làm part-time), người từng làm nuôi bệnh, phụ nữ trung niên, người về hưu khoẻ mạnh, nhân viên y tế nghỉ hưu.

### 5.2 Quy trình tuyển chọn (7 bước)
1. Đăng ký trên app/form.
2. Sàng lọc hồ sơ: CCCD, ảnh chân dung, địa chỉ cư trú.
3. **Xác minh lý lịch:** phiếu lý lịch tư pháp, giấy khám sức khoẻ.
4. Phỏng vấn (thái độ, giao tiếp, tình huống).
5. Đào tạo (mục 5.3).
6. Sát hạch lý thuyết + thực hành, đi kèm (shadow) 2–3 đơn với CTV cấp cao.
7. Ký hợp đồng cộng tác, kích hoạt tài khoản, phát đồng phục + thẻ tên có mã QR xác thực.

### 5.3 Chương trình đào tạo (khoảng 3–5 ngày)
| Module | Nội dung |
|---|---|
| M1. Văn hoá & đạo đức | Sứ mệnh, quy tắc ứng xử, **ranh giới không làm cò**, không nhận tiền ngoài, bảo mật thông tin bệnh nhân |
| M2. Quy trình bệnh viện | Sơ đồ, quy trình khám BHYT/dịch vụ, nhập–xuất viện của từng bệnh viện thí điểm |
| M3. Kỹ năng chăm sóc phi y tế | Di chuyển người bệnh, đẩy xe lăn, hỗ trợ ăn uống–vệ sinh, phòng té ngã, vệ sinh tay, phòng lây nhiễm |
| M4. Sơ cứu cơ bản | Nhận biết dấu hiệu nguy hiểm, gọi nhân viên y tế/cấp cứu 115, **không tự xử lý y khoa** |
| M5. Giao tiếp & tâm lý | Giao tiếp với người già, người bệnh nặng, người nhà lo lắng; xử lý phàn nàn |
| M6. Sử dụng app | Nhận đơn, check-in, cập nhật tiến trình, báo cáo sự cố, quy định thanh toán |
| M7. Tình huống khẩn cấp | Bệnh nhân trở nặng, mất đồ, tranh chấp, tai nạn — quy trình báo cáo cho điều phối |

- Tài liệu đào tạo lưu tại `05_CongTacVien/` và có phiên bản. Tái đào tạo định kỳ 6 tháng/lần, khi có quy trình mới phải cập nhật cho toàn bộ CTV.

### 5.4 Cấp bậc và đãi ngộ

> Đánh giá của khách, hạng CTV, ưu tiên nhận đơn và thưởng doanh số (thưởng ≤ 25% biên nền tảng từ đơn của CTV, chỉ bật khi nền tảng có lãi): [05_CongTacVien/05_ChinhSachDanhGiaUuTienThuong_v0.1_20261129.md](05_CongTacVien/05_ChinhSachDanhGiaUuTienThuong_v0.1_20261129.md)
- **Cấp bậc:** Tập sự → Chính thức → Cấp cao → Trưởng nhóm khu vực (theo số đơn, điểm đánh giá, thâm niên).
- Cấp càng cao, tỉ lệ ăn chia càng tốt và được ưu tiên nhận đơn giá trị cao.
- Thưởng theo tuần/tháng, bảo hiểm tai nạn cho CTV, quỹ hỗ trợ khi rủi ro.

### 5.5 Giám sát chất lượng

> Định hướng vận hành đầy đủ (vòng đời đơn, SLA, điều phối, sự cố, kiểm soát tài chính, danh mục SOP): [04_VanHanh/04_DinhHuongVanHanh_v0.1_20261129.md](04_VanHanh/04_DinhHuongVanHanh_v0.1_20261129.md)
- Check-in GPS + ảnh tại viện, nhật ký cập nhật mỗi 1–2 giờ trong ca dài.
- Đánh giá sau mỗi đơn; gọi kiểm tra ngẫu nhiên 10% đơn.
- Chế tài: cảnh cáo → tạm khoá → chấm dứt hợp tác; vi phạm đạo đức nghiêm trọng (trộm cắp, bạo hành, làm cò) → chấm dứt ngay và chuyển cơ quan chức năng nếu cần.

---

## 6. Bài toán tài chính (phát triển bền vững)

> ⚠️ Tất cả con số dưới đây là **giả định ban đầu để lập mô hình**, phải kiểm chứng lại bằng dữ liệu thực ở Giai đoạn 0–1. File tính chi tiết lưu tại `07_TaiChinh/`.
>
> Mô hình tinh gọn (chi phí ban đầu thấp nhất, hoàn vốn nhanh nhất, đã tính thuế GTGT trên hoa hồng): [07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md](07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md)

### 6.1 Nguồn thu
1. **Phí nền tảng trên mỗi đơn** (hoa hồng 20–25% giá trị đơn) — nguồn thu chính.
2. **Gói thành viên / gói tháng** (bệnh nhân điều trị dài ngày, khách VIP).
3. **Hợp đồng B2B** (doanh nghiệp, bảo hiểm, phòng khám).
4. **Phí dịch vụ cộng thêm**: đưa đón, mua hộ, giao đồ, phụ phí ban đêm/lễ Tết/gấp.
5. **Hoa hồng đối tác**: nhà trọ, khách sạn, vận chuyển, nhà thuốc (minh bạch, không ép khách).

### 6.2 Bảng giá tham khảo (giả định)
| Dịch vụ | Đơn vị | Giá khách trả | CTV nhận (~75–80%) |
|---|---|---|---|
| Đi cùng khám ngoại trú | Lượt 4 giờ | 250.000–350.000đ | ~200.000–270.000đ |
| Giờ phát sinh | Giờ | 60.000–80.000đ | ~48.000–64.000đ |
| Trực ca ngày nằm viện | Ca 12 giờ | 450.000–600.000đ | ~360.000–470.000đ |
| Trực ca đêm | Ca 12 giờ | 500.000–700.000đ | ~400.000–550.000đ |
| Đưa đón | Lượt | Theo km (hợp tác hãng xe) | — |
| Gói tháng tái khám | 4 lượt/tháng | Giảm 10–15% | — |

### 6.3 Chi phí chính
- **Cố định:** lương đội ngũ lõi (điều phối, CSKH, vận hành), văn phòng, máy chủ/cloud, phần mềm, kế toán–pháp lý.
- **Biến đổi:** phí cổng thanh toán (~1–2%), khuyến mãi, marketing, bảo hiểm CTV, đào tạo, đồng phục.
- **Đầu tư ban đầu:** phát triển app MVP (thuê ngoài hoặc đội nội bộ), pháp lý, thương hiệu.

### 6.4 Unit economics (ví dụ một đơn đi khám 300.000đ)
- Doanh thu nền tảng (22%): 66.000đ
- Trừ phí thanh toán (~1,5%): −4.500đ
- Trừ bảo hiểm/quỹ rủi ro CTV: −3.000đ
- Trừ chi phí CSKH/điều phối phân bổ: −10.000đ
- **Biên đóng góp/đơn ≈ 48.500đ** → dùng để bù chi phí cố định và marketing.
- Nếu chi phí cố định 150 triệu/tháng → cần ≈ **3.100 đơn/tháng (~100 đơn/ngày)** để hoà vốn (chưa tính marketing).

### 6.5 Nguyên tắc tài chính bền vững
1. **Kiểm chứng nhu cầu trước khi đầu tư app** (Giai đoạn 1 chạy thủ công).
2. **Không đốt tiền khuyến mãi vô hạn**: chỉ khuyến mãi khi LTV/CAC ≥ 3.
3. **Đảm bảo thu nhập CTV cạnh tranh** — CTV gắn bó là tài sản lớn nhất; CTV nghỉ = chất lượng giảm.
4. **Ưu tiên khách quay lại** (gói tháng, bệnh mãn tính) hơn khách một lần.
5. **Đa dạng nguồn thu** sớm với B2B để có dòng tiền ổn định.
6. Luôn giữ **quỹ dự phòng ≥ 6 tháng chi phí cố định**.
7. Tách bạch tiền của khách/CTV và tiền doanh thu công ty; đối soát hàng tuần.
8. Gọi vốn theo cột mốc: tự góp (Giai đoạn 0–1) → thiên thần/vườn ươm (MVP) → quỹ đầu tư (mở rộng).

### 6.6 Pháp lý & rủi ro cần xử lý sớm

> Checklist pháp lý chi tiết cho website/app (Luật TMĐT 2025, Luật Bảo vệ dữ liệu cá nhân 2025…): [02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md](02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md) mục 6.
- Đăng ký kinh doanh đúng ngành nghề (dịch vụ hỗ trợ, chăm sóc phi y tế; nền tảng thương mại điện tử — đăng ký/thông báo với Bộ Công Thương nếu có).
- **Bảo vệ dữ liệu cá nhân & dữ liệu sức khoẻ** (dữ liệu nhạy cảm) theo quy định hiện hành về bảo vệ dữ liệu cá nhân — có chính sách quyền riêng tư, xin đồng ý rõ ràng, mã hoá, phân quyền truy cập.
- Hợp đồng cộng tác với CTV (phân định trách nhiệm, thuế TNCN), điều khoản sử dụng cho khách.
- Bảo hiểm trách nhiệm/tai nạn; quy trình xử lý khi bệnh nhân gặp sự cố trong ca.
- Tuân thủ nội quy từng bệnh viện; không để CTV vi phạm quy định người nuôi bệnh.

---

## 7. Gợi ý tên dự án

Tiêu chí: dễ đọc với người Việt lớn tuổi, có nghĩa ấm áp/tin cậy, phát âm được với người nước ngoài, có thể đăng ký tên miền & nhãn hiệu.

| Tên | Ý nghĩa | Ưu điểm |
|---|---|---|
| **Đồng Hành** (DongHanh Care) | Cùng đi với người bệnh | Đúng bản chất dịch vụ, dễ nhớ |
| **Kề Bên** (KeBen) | Luôn ở bên cạnh | Ngắn, ấm áp, dễ đọc với người nước ngoài |
| **An Tâm** (AnTam Care) | Người nhà yên tâm | Đánh trúng cảm xúc người đặt hộ |
| **Viện Ơi** | Gọi thân mật kiểu "Grab ơi" | Gần gũi, viral, dễ làm marketing |
| **Bạn Viện** | Người bạn ở bệnh viện | Thân thiện, dễ hiểu |
| **Sóng Đôi** | Đi cạnh nhau | Trẻ trung |
| **CareMate** | Bạn đồng hành chăm sóc | Quốc tế, dễ mở rộng ra nước ngoài |
| **MediMate / MedBuddy** | Bạn đi khám | Quốc tế, rõ lĩnh vực y tế |
| **HospiCare / Hospi** | Hỗ trợ tại bệnh viện | Ngắn, quốc tế |
| **ViCare** (Viet + Care) | Chăm sóc kiểu Việt | Kết hợp Việt–quốc tế |

**Đề xuất kết hợp:** tên Việt làm thương hiệu chính + slogan/tên tiếng Anh phụ, ví dụ:
- **Kề Bên — Your Hospital Companion**
- **Đồng Hành — CareMate Vietnam**
- **An Tâm — Peace of mind at every hospital visit**

**Trước khi chốt:** tra cứu nhãn hiệu tại Cục Sở hữu trí tuệ (IP Vietnam / WIPOlink), kiểm tra tên miền `.vn` / `.com`, tên trên App Store/Google Play, Zalo OA, Facebook; khảo sát nhanh 20–30 người dùng mục tiêu.

---

## 8. Hệ thống lưu trữ & quản lý phiên bản

### 8.1 Cấu trúc thư mục
```
11. Dự án làm App/
├── CLAUDE.md                   ← File tổng quan này
├── CHANGELOG.md                ← Nhật ký thay đổi toàn dự án
├── 00_QuanTri/                 ← Thoả thuận cổ đông, phân công, OKR, quy định nội bộ
├── 01_ChienLuoc/               ← Nghiên cứu thị trường, đối thủ, mô hình kinh doanh, lộ trình
├── 02_SanPham/                 ← Yêu cầu tính năng (PRD), user flow, wireframe, thiết kế UI/UX
├── 03_KyThuat/                 ← Kiến trúc hệ thống, API, cơ sở dữ liệu, source code (khi có)
├── 04_VanHanh/                 ← Quy trình dịch vụ (SOP), quy trình điều phối, CSKH, xử lý sự cố
├── 05_CongTacVien/             ← Tuyển dụng, tài liệu đào tạo, bài sát hạch, chính sách CTV
├── 06_Marketing/               ← Thương hiệu, tên dự án, nội dung, kế hoạch truyền thông
├── 07_TaiChinh/                ← Mô hình tài chính, bảng giá, ngân sách, báo cáo, gọi vốn
├── 08_PhapLy/                  ← Giấy phép, hợp đồng mẫu, điều khoản, chính sách dữ liệu
├── 09_DoiTac/                  ← Thông tin bệnh viện, đối tác B2B, nhà trọ, hãng xe
├── 10_BienBanHop/              ← Biên bản họp theo ngày
├── 11_XuatFile/                ← File xuất (PDF, Word…) — CHỈ lưu khi có yêu cầu xuất file (mục 8.5)
└── 99_LuuTru/                  ← Tài liệu cũ, đã thay thế (không xoá, chỉ chuyển vào đây)
```
Mỗi thư mục có `README.md` mô tả nội dung và danh sách tài liệu hiện hành.

### 8.2 Quy ước đặt tên file
```
<MãMục>_<TênTàiLiệu>_v<Lớn>.<Nhỏ>_<YYYYMMDD>.<đuôi>
```
Ví dụ: `07_MoHinhTaiChinh_v1.2_20261215.xlsx`, `05_GiaoTrinhDaoTao_M3_v2.0_20270110.docx`
- Tên tài liệu viết liền, **không dấu**, không khoảng trắng (tránh lỗi khi đồng bộ/chia sẻ).
- Biên bản họp: `10_BienBan_YYYYMMDD_<ChuDe>.md`.

### 8.3 Quy tắc đánh phiên bản
- **v1.0, v2.0… (thay đổi lớn):** đổi định hướng, đổi cấu trúc, đổi giá, quy trình mới, cần cả nhóm duyệt.
- **v1.1, v1.2… (thay đổi nhỏ):** bổ sung, chỉnh sửa nội dung, sửa lỗi.
- **v0.x:** bản nháp chưa duyệt.
- Bản hiện hành để ở thư mục chính; bản cũ chuyển vào thư mục con `_versions/` của chính mục đó (hoặc `99_LuuTru/`). **Không ghi đè, không xoá bản cũ.**
- Mỗi lần nâng phiên bản: ghi 1 dòng vào [CHANGELOG.md](CHANGELOG.md) (ngày, file, phiên bản, người sửa, nội dung thay đổi) và cập nhật `README.md` của mục đó.

### 8.4 Khuyến nghị công cụ
- Dùng **Git** (GitHub/GitLab, repo private) cho tài liệu dạng văn bản `.md` và source code — tự động lưu lịch sử mọi thay đổi.
- File Word/Excel/thiết kế: lưu trên Google Drive/OneDrive (có lịch sử phiên bản) và vẫn tuân thủ quy ước đặt tên trên.
- Phân quyền: thông tin cá nhân khách hàng/CTV **không** lưu trong thư mục tài liệu này.

### 8.5 Lưu trữ file xuất (`11_XuatFile/`)
- **Chỉ lưu vào `11_XuatFile/` khi người dùng yêu cầu xuất file** (PDF, Word, Excel, PowerPoint…). Không tự xuất, không để file xuất trong thư mục mục 00–10.
- Thư mục con trùng mã mục của file gốc: `11_XuatFile/<MãMục>/`.
- Tên file xuất **giống hệt tên file gốc**, chỉ đổi đuôi (ví dụ `01_LoTrinhKhoiNghiep_v1.0_20261129.pdf`).
- Không sửa trực tiếp file xuất; sửa file gốc, nâng phiên bản rồi xuất lại. Giữ bản xuất của các phiên bản cũ.
- Mỗi lần xuất ghi 1 dòng vào **Nhật ký xuất file** trong [11_XuatFile/README.md](11_XuatFile/README.md).
- Công cụ xuất PDF từ Markdown: `python 11_XuatFile/_CongCu/xuat_pdf.py <file.md>`.

---

## 9. Hướng dẫn cho Claude khi làm việc trong dự án

- Trả lời và viết tài liệu bằng **tiếng Việt** (trừ khi được yêu cầu khác); thuật ngữ kỹ thuật có thể giữ tiếng Anh kèm giải thích.
- Luôn tôn trọng **ranh giới mục 1.4**: không đề xuất tính năng/dịch vụ mang tính y khoa chuyên môn hay "cò bệnh viện".
- Khi tạo/sửa tài liệu: đặt đúng thư mục (mục 8.1), đúng quy ước tên (8.2), nâng phiên bản (8.3) và ghi `CHANGELOG.md`.
- Khi người dùng yêu cầu **xuất file**: lưu vào `11_XuatFile/<MãMục>/` theo mục 8.5 và ghi nhật ký xuất file. Ngoài yêu cầu xuất file thì không tạo file trong `11_XuatFile/`.
- Con số tài chính mới phải ghi rõ là **giả định** hay **số liệu thực** và nguồn.
- Khi có quyết định quan trọng của nhóm (chốt tên, chốt giá, chốt bệnh viện thí điểm, chọn công nghệ), cập nhật lại file CLAUDE.md này và tăng phiên bản ở đầu file.

## 10. Các quyết định đang chờ chốt
- [ ] Tên dự án chính thức
- [ ] 2–3 bệnh viện thí điểm
- [ ] 3 dịch vụ cốt lõi cho Giai đoạn 1
- [ ] Bảng giá thử nghiệm
- [ ] Hình thức pháp nhân & tỉ lệ góp vốn
- [ ] Phương án làm app: đội nội bộ hay thuê ngoài; Flutter hay React Native
