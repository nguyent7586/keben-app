# Định hướng phát triển website (tham khảo mô hình bTaskee for Business)

> **Phiên bản:** v1.0 · **Ngày:** 2026-11-29 · **Mục:** 02_SanPham
> **Liên quan:** [CLAUDE.md](../CLAUDE.md) · [Lộ trình khởi nghiệp](../01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md)
>
> ⚖️ **Lưu ý pháp lý:** phần pháp lý (mục 6) được tổng hợp từ văn bản và nguồn công khai tại thời điểm 11/2026 để giúp nhóm **biết cần làm gì**. Đây **không phải ý kiến pháp lý chính thức** và không thể thay cho luật sư. Trước khi đưa website vào hoạt động, cần một luật sư/công ty luật rà soát toàn bộ, nhất là các điểm có dấu 🔍.

---

## 1. Phân tích trang bTaskee for Business

### 1.1 Cấu trúc trang (từ trên xuống)
| # | Khối | Nội dung chính | Nhận xét |
|---|---|---|---|
| 1 | Menu | Giới thiệu, Dịch vụ (menu lớn chia nhóm), Ưu đãi/ví, Blog, Trở thành đối tác, Tải app | Menu chia nhóm theo nhu cầu, dễ tìm |
| 2 | Hero | Tiêu đề "for Business", thông điệp phúc lợi nhân viên, **một nút kêu gọi** cuộn xuống form | Đơn giản, một mục tiêu duy nhất là lấy liên hệ |
| 3 | Danh mục sản phẩm B2B | 3 gói sản phẩm có tên riêng | Đặt tên gói giúp bán hàng dễ hơn |
| 4 | Chi tiết gói chính | Danh sách 4 lợi ích + hình | |
| 5 | Giải thích cách hoạt động | 1 đoạn ngắn + nút | |
| 6 | Logo khách hàng | ~20 logo doanh nghiệp | Tín hiệu tin cậy mạnh nhất của trang |
| 7 | Câu hỏi thường gặp | 6 câu: là gì, dùng thế nào, bắt đầu ra sao, giá, khu vực, hóa đơn VAT | Trả lời đúng các thắc mắc của người mua doanh nghiệp |
| 8 | Form đăng ký | Họ tên, email, SĐT, tên công ty, số nhân viên, khu vực, giải pháp quan tâm | Đủ thông tin để phân loại khách tiềm năng |
| 9 | Nút Zalo nổi | Luôn hiển thị | Rất hợp với người Việt |
| 10 | Chân trang | Tên công ty, mã số doanh nghiệp, địa chỉ, người đại diện, hotline, email, **logo Bộ Công Thương có liên kết xác thực**, chính sách bảo mật, điều khoản, quy trình khiếu nại, mạng xã hội, link tải app | Đây chính là phần **tuân thủ pháp luật** về công khai thông tin |

### 1.2 Điểm nên học
- Một trang, một mục tiêu: mọi nút đều dẫn về **form đăng ký tư vấn**.
- Không công bố giá cho doanh nghiệp, mà **báo giá theo nhu cầu** (quy mô, tần suất).
- Câu hỏi thường gặp xử lý trước các lo ngại (hóa đơn VAT, khu vực phục vụ).
- Chân trang đầy đủ thông tin pháp lý → tăng niềm tin và đúng quy định.
- Có lối vào riêng cho **3 nhóm**: khách hàng, cộng tác viên, đối tác doanh nghiệp.

### 1.3 Điểm còn thiếu, mình có thể làm tốt hơn
- Không có **số liệu** (số đơn, số khách, điểm đánh giá).
- Không có **câu chuyện khách hàng/lời chứng thực** hay case study.
- Không có **quy trình hợp tác dạng các bước** rõ ràng.
- Form ghi "đăng ký hợp tác" nhưng lời dẫn lại nói về đối tác quảng bá → **dễ gây nhầm lẫn**. Mình nên tách rõ form khách doanh nghiệp và form đối tác.
- Hai nút Zalo dẫn tới hai tài khoản khác nhau → thiếu nhất quán.

> ⚠️ Chỉ học **cấu trúc và cách làm**. Không sao chép chữ, hình ảnh, logo, tên gói sản phẩm hay giao diện của bTaskee (vi phạm quyền tác giả/nhãn hiệu, và gây nhầm lẫn thương hiệu).

---

## 2. Định hướng tổng thể website

### 2.1 Vai trò website theo từng giai đoạn
| Giai đoạn (theo lộ trình) | Vai trò website | Mức độ |
|---|---|---|
| GĐ0–1 (thí điểm thủ công) | Trang giới thiệu (landing page): dịch vụ, bảng giá, cam kết, hotline/Zalo, form đặt lịch | 1–5 trang |
| GĐ2 (MVP app) | Website đầy đủ + liên kết tải app + trang tuyển CTV + trang doanh nghiệp | 15–30 trang |
| GĐ3–4 (mở rộng) | Đặt dịch vụ trực tiếp trên web, cổng doanh nghiệp, cẩm nang từng bệnh viện (SEO), đa ngôn ngữ | Nền tảng |

### 2.2 Sơ đồ trang (sitemap) đề xuất
```
Trang chủ
├── Dịch vụ
│   ├── Trước điều trị: đặt lịch khám, đưa đón, chuẩn bị hồ sơ, tìm chỗ ở
│   ├── Trong điều trị: đi cùng khám, hỗ trợ nhập viện, trực ca nằm viện, mua hộ
│   └── Sau điều trị: xuất viện, đưa về, nhắc tái khám, gói tháng
├── Bảng giá
├── Bệnh viện phục vụ           ← mỗi bệnh viện một trang (cẩm nang + dịch vụ tại đây)
├── Cẩm nang / Blog             ← "Đi khám ở bệnh viện X cần biết gì"
├── Cho doanh nghiệp            ← trang B2B (mục 3)
├── Trở thành cộng tác viên     ← tuyển dụng CTV
├── Đối tác                     ← nhà trọ, hãng xe, nhà thuốc, bảo hiểm
├── Về chúng tôi                ← sứ mệnh, đội ngũ, cam kết đạo đức
├── Hỗ trợ: Câu hỏi thường gặp, Liên hệ, Gửi khiếu nại
├── Chính sách (bắt buộc, xem 6.4)
└── Tải ứng dụng (khách hàng / cộng tác viên)
```

### 2.3 Nguyên tắc thiết kế riêng cho lĩnh vực này
1. **Thân thiện người lớn tuổi:** chữ tối thiểu 16–18px, nút to, tương phản cao, ít bước, **nút gọi hotline + Zalo luôn hiển thị**.
2. **Niềm tin là trên hết:** ảnh CTV thật mặc đồng phục (có đồng ý), quy trình xác minh CTV, cam kết bảo hiểm, đánh giá thật.
3. **Giọng điệu ấm áp, bình tĩnh**, không gây sợ hãi, không khai thác nỗi đau người bệnh.
4. **Ranh giới phi y tế được nói rõ** ngay trên trang dịch vụ.
5. **Di động trước (mobile-first):** phần lớn khách dùng điện thoại, có thể đang đứng ở bệnh viện.
6. **Song ngữ Việt – Anh** từ GĐ2 (Việt kiều đặt hộ, người nước ngoài).

---

## 3. Trang "Cho doanh nghiệp" của mình (tương đương bTaskee for Business)

### 3.1 Các gói sản phẩm B2B đề xuất (tên tạm, chốt sau)
| Gói | Khách hàng | Nội dung |
|---|---|---|
| **Gói Phúc lợi Gia đình** | Doanh nghiệp vừa và lớn | Nhân viên được dùng dịch vụ cho **cha mẹ/người thân** đi khám, nằm viện, trừ vào ngân sách phúc lợi công ty. Nhân viên không phải nghỉ làm |
| **Gói Đối tác Bảo hiểm** | Công ty bảo hiểm sức khỏe | Dịch vụ giá trị gia tăng cho khách hàng của bảo hiểm: đi cùng khám, hỗ trợ thủ tục bồi thường |
| **Gói Phòng khám & Du lịch y tế** | Phòng khám tư, công ty du lịch y tế, cộng đồng Việt kiều | Đón tiễn, đi cùng, phiên dịch cơ bản cho bệnh nhân từ tỉnh/nước ngoài |
| **Gói Trách nhiệm Xã hội (CSR)** | Doanh nghiệp, quỹ từ thiện | Tài trợ dịch vụ cho bệnh nhân hoàn cảnh khó khăn, phối hợp phòng Công tác xã hội bệnh viện |

### 3.2 Khung trang chi tiết
| # | Khối | Nội dung đề xuất |
|---|---|---|
| 1 | Hero | Tiêu đề kiểu: *"Nhân viên yên tâm làm việc, cha mẹ có người đồng hành khi đi viện"*. Nút chính: **"Nhận tư vấn & báo giá"** → cuộn đến form. Nút phụ: tải hồ sơ năng lực (PDF) |
| 2 | Vấn đề | 3 con số/thực tế: nhân viên nghỉ phép để chăm người thân, năng suất giảm, căng thẳng (chỉ dùng số liệu có nguồn) |
| 3 | Các gói sản phẩm | 4 thẻ gói (mục 3.1), mỗi thẻ có nút "Tìm hiểu thêm" |
| 4 | Lợi ích cho doanh nghiệp | Giữ chân nhân sự, giảm nghỉ đột xuất, phúc lợi khác biệt, **có hóa đơn VAT**, báo cáo sử dụng hằng tháng |
| 5 | Cách hoạt động (4 bước) | ① Gửi nhu cầu → ② Tư vấn & báo giá trong 24 giờ làm việc → ③ Ký hợp đồng, kích hoạt tài khoản nhân viên → ④ Nhân viên đặt dịch vụ, doanh nghiệp nhận báo cáo |
| 6 | Cam kết chất lượng | CTV xác minh lý lịch tư pháp, đào tạo 7 module, bảo hiểm, giám sát check-in, quy trình khẩn cấp |
| 7 | Số liệu | Số đơn, điểm đánh giá, số bệnh viện phục vụ (**chỉ hiện khi có số thật**) |
| 8 | Khách hàng & câu chuyện | Logo doanh nghiệp (**chỉ khi có văn bản đồng ý** của họ), 1–2 câu chuyện thật (đã ẩn danh, có đồng ý) |
| 9 | Câu hỏi thường gặp | Xem 3.4 |
| 10 | Form đăng ký | Xem 3.3 |
| 11 | Chân trang | Đầy đủ thông tin pháp lý (mục 6.3) |

### 3.3 Form đăng ký tư vấn (thu thập tối thiểu)
| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| Họ tên người liên hệ | ✓ | |
| Chức vụ | | Phân loại người ra quyết định |
| Email công việc | ✓ | |
| Số điện thoại | ✓ | |
| Tên doanh nghiệp | ✓ | |
| Quy mô nhân sự | ✓ | Danh sách chọn: <50, 50–200, 200–1000, >1000 |
| Khu vực | ✓ | Danh sách chọn |
| Gói quan tâm | ✓ | Danh sách chọn (4 gói + "Khác") |
| Nhu cầu cụ thể | | Ô ghi chú |
| ☐ Đồng ý xử lý dữ liệu cá nhân | ✓ | **Ô tích không tích sẵn**, kèm link Chính sách bảo vệ dữ liệu cá nhân, nêu rõ mục đích: liên hệ tư vấn |
| ☐ Đồng ý nhận thông tin tiếp thị | | **Tách riêng**, không bắt buộc |

> ❌ **Không** hỏi thông tin sức khỏe, bệnh lý trong form B2B. Dữ liệu sức khỏe chỉ thu khi khách thực sự đặt dịch vụ, với đồng ý riêng (mục 6.5).
> Tách riêng: **form khách doanh nghiệp**, **form đối tác** và **form tuyển CTV**, tránh nhầm lẫn như trang tham khảo.

### 3.4 Câu hỏi thường gặp gợi ý
1. Dịch vụ của các bạn có phải dịch vụ y tế không? → *Không. Đây là hỗ trợ phi y tế; mọi chuyên môn y tế do bệnh viện thực hiện.*
2. Nhân viên của chúng tôi sử dụng thế nào?
3. Chi phí được tính ra sao? (theo số nhân viên, hạn mức, tần suất)
4. Có xuất hóa đơn VAT không?
5. Phục vụ ở những bệnh viện/khu vực nào?
6. Người hỗ trợ được tuyển chọn, đào tạo, bảo hiểm thế nào?
7. Thông tin sức khỏe của người thân nhân viên được bảo mật ra sao? Doanh nghiệp có xem được không? → *Doanh nghiệp chỉ nhận báo cáo tổng hợp (số lượt, chi phí), **không** xem thông tin sức khỏe cá nhân.*
8. Xử lý thế nào khi có sự cố hoặc khiếu nại?

---

## 4. Trang chủ và các trang cho khách cá nhân

### 4.1 Khung trang chủ
1. **Hero:** thông điệp chính + 2 nút: **"Đặt người hỗ trợ"** và **"Gọi tư vấn"** + ô chọn nhanh (bệnh viện, ngày, dịch vụ).
2. **3 nhóm dịch vụ** theo hành trình: trước, trong, sau điều trị.
3. **Vì sao tin chúng tôi:** xác minh CTV, đào tạo, bảo hiểm, giá minh bạch, cập nhật liên tục cho người nhà.
4. **Cách đặt dịch vụ (3 bước):** chọn dịch vụ → xác nhận & thanh toán → theo dõi trên app/Zalo.
5. **Bảng giá tóm tắt** + link bảng giá đầy đủ.
6. **Bệnh viện đang phục vụ** (logo **chỉ dùng khi bệnh viện cho phép**; nếu không thì chỉ ghi tên dạng văn bản, không ngụ ý hợp tác).
7. **Đánh giá khách hàng thật.**
8. **Cẩm nang mới nhất.**
9. **Lối vào khác:** cho doanh nghiệp, trở thành CTV.
10. **Chân trang pháp lý.**

### 4.2 Trang từng bệnh viện (thu hút khách qua Google)
Mỗi trang gồm: hướng dẫn quy trình khám tại bệnh viện đó, giờ làm việc, giấy tờ cần mang, chỗ gửi xe, chỗ ở gần, các dịch vụ mình hỗ trợ tại đây, nút đặt lịch.
> Ghi rõ dòng: *"Chúng tôi là đơn vị độc lập, không phải đơn vị trực thuộc bệnh viện"* (trừ khi có hợp đồng hợp tác chính thức). Không dùng logo bệnh viện khi chưa được phép.

### 4.3 Quy tắc viết nội dung (để không vi phạm)
| ✅ Được nói | ❌ Không được nói |
|---|---|
| "Hỗ trợ thủ tục, đi cùng, chăm sóc phi y tế" | "Khám nhanh, không phải chờ", "ưu tiên vào khám" (ngụ ý chen hàng/cò) |
| "Người hỗ trợ đã được đào tạo kỹ năng chăm sóc cơ bản" | "Điều dưỡng chuyên nghiệp" (trừ khi người đó thật sự có chứng chỉ hành nghề và dịch vụ hợp pháp) |
| "Giúp bạn hiểu quy trình bệnh viện" | Tư vấn chọn bác sĩ, phác đồ, thuốc |
| Số liệu thật, có nguồn | "Số 1", "tốt nhất", "hàng đầu" khi không có bằng chứng |
| Đánh giá thật, có đồng ý | Đánh giá tự viết, logo khách hàng chưa xin phép |
| Hình ảnh đã xin phép (CTV, khách) | Ảnh bệnh nhân không đồng ý, ảnh có thông tin bệnh án |

---

## 5. Công nghệ và vận hành website

| Hạng mục | Đề xuất |
|---|---|
| GĐ0–1 | Công cụ tạo trang (WordPress, Webflow, Ladipage…) để có landing page trong 1–2 tuần |
| GĐ2 trở đi | Next.js (hoặc WordPress chuyên nghiệp) + CMS để nhóm tự viết cẩm nang; dùng chung backend với app |
| Tên miền | Đăng ký **.vn** (bảo vệ thương hiệu tại Việt Nam) + **.com**. Đăng ký tên miền dưới **tên công ty**, không dưới tên cá nhân |
| Hosting | Nhà cung cấp uy tín, có HTTPS, sao lưu hằng ngày, máy chủ trong nước hoặc khu vực |
| Bảo mật | HTTPS bắt buộc, chống spam form (không gây khó cho người lớn tuổi), mã hóa dữ liệu, phân quyền quản trị, xác thực 2 lớp cho tài khoản admin |
| Tốc độ | Tải dưới 3 giây trên 4G, tối ưu ảnh |
| Đo lường | Google Analytics/Tag Manager **chỉ chạy sau khi người dùng đồng ý cookie** (banner cookie có nút "Từ chối" ngang hàng "Đồng ý") |
| Kết nối | Nút Zalo OA (một tài khoản duy nhất), hotline, form gửi về CRM/Google Sheet có phân quyền |
| Khả năng tiếp cận | Kiểm tra tương phản, cỡ chữ, đọc được bằng trình đọc màn hình |

---

## 6. Pháp lý: những việc phải làm để website hoạt động hợp pháp

### 6.1 Các văn bản pháp luật chính cần tuân thủ
| Văn bản | Hiệu lực | Liên quan đến website |
|---|---|---|
| **Luật Thương mại điện tử 2025** (số 122/2025/QH15) | Từ 01/7/2026 | Thông báo/đăng ký website, app, nền tảng trung gian; công khai thông tin; trách nhiệm chủ nền tảng |
| Nghị định hướng dẫn Luật TMĐT (các nguồn nêu là **Nghị định 248/2026/NĐ-CP**) 🔍 | | Hồ sơ, thủ tục, thông tin bắt buộc công khai |
| **Luật Bảo vệ dữ liệu cá nhân 2025** (số 91/2025/QH15) | Từ 01/01/2026 | Đồng ý, mục đích xử lý, dữ liệu sức khỏe (Điều 26), báo cáo vi phạm |
| **Nghị định 356/2025/NĐ-CP** (hướng dẫn Luật BVDLCN) 🔍 | | Danh mục dữ liệu nhạy cảm (có tình trạng sức khỏe) |
| Luật Bảo vệ quyền lợi người tiêu dùng 2023 | Từ 01/7/2024 | Thông tin minh bạch, hợp đồng theo mẫu, giải quyết khiếu nại |
| Luật Khám bệnh, chữa bệnh 2023 | Từ 01/01/2024 | **Ranh giới:** không thực hiện/quảng cáo hoạt động khám chữa bệnh khi không có giấy phép |
| Luật Quảng cáo (và văn bản sửa đổi) 🔍 | | Nội dung quảng cáo, quảng cáo liên quan y tế, sức khỏe |
| Luật Sở hữu trí tuệ | | Nhãn hiệu, quyền tác giả nội dung/hình ảnh |
| Luật Viễn thông / quy định tên miền | | Tên miền .vn |

> Nghị định 52/2013 và 85/2021 về TMĐT được thay thế từ khi Luật TMĐT 2025 có hiệu lực (có điều khoản chuyển tiếp). Website mới **làm theo quy định mới**. 🔍 Xác nhận lại với luật sư vì văn bản hướng dẫn còn rất mới.

### 6.2 Website của mình thuộc loại nào? (quyết định quan trọng nhất)
| Mô hình | Khi nào | Thủ tục (theo nguồn tổng hợp) 🔍 |
|---|---|---|
| **Website/app bán dịch vụ của chính công ty** | Công ty trực tiếp bán dịch vụ, CTV làm việc theo hợp đồng với công ty, công ty chịu trách nhiệm dịch vụ với khách | **Thông báo** website/ứng dụng TMĐT (theo luật mới là với cơ quan cấp tỉnh) |
| **Nền tảng TMĐT trung gian** | Nền tảng cho nhiều bên (CTV độc lập, đối tác) tự đăng dịch vụ, khách chọn và giao dịch với họ qua nền tảng | **Đăng ký** với **Bộ Công Thương** và được xác nhận **trước khi hoạt động**; nhiều nghĩa vụ hơn (quy chế hoạt động, xác minh người bán, giải quyết tranh chấp…) |

**Khuyến nghị:**
- **GĐ1:** vận hành theo mô hình **công ty bán dịch vụ của mình** → thủ tục nhẹ hơn, kiểm soát chất lượng tốt hơn (phù hợp lĩnh vực cần niềm tin).
- **GĐ2–3:** khi app ghép CTV độc lập và đối tác bên thứ ba, cần đánh giá lại với luật sư; nhiều khả năng phải **đăng ký nền tảng trung gian** với Bộ Công Thương. Nộp hồ sơ **trước** ngày ra mắt app ít nhất 1–2 tháng.
- Mô hình chọn phải **khớp** giữa: hợp đồng CTV, điều khoản với khách, hóa đơn/thuế và hồ sơ đăng ký website. Đây là chỗ hay sai nhất.

### 6.3 Thông tin bắt buộc công khai trên website (chân trang + trang "Về chúng tôi")
- [ ] Tên đầy đủ của doanh nghiệp
- [ ] Địa chỉ trụ sở
- [ ] Mã số doanh nghiệp; ngày cấp, nơi cấp Giấy chứng nhận đăng ký doanh nghiệp
- [ ] Người đại diện theo pháp luật
- [ ] Số điện thoại (hotline), email
- [ ] Logo/biểu tượng đã thông báo/đăng ký với cơ quan quản lý TMĐT, **có liên kết** đến trang xác nhận (sau khi được xác nhận)
- [ ] Thông tin dịch vụ: mô tả, phạm vi, **những gì không bao gồm** (phi y tế)
- [ ] **Giá** và các khoản phụ phí (ban đêm, lễ Tết, giờ phát sinh, đưa đón), đã gồm thuế hay chưa
- [ ] Điều kiện giao dịch: đặt, hủy, đổi lịch, hoàn tiền
- [ ] Phương thức thanh toán
- [ ] Quy trình tiếp nhận và giải quyết khiếu nại

### 6.4 Bộ chính sách bắt buộc cần soạn (lưu ở `08_PhapLy/`, luật sư rà soát)
| Chính sách | Nội dung chính |
|---|---|
| **Điều khoản sử dụng / Điều kiện giao dịch chung** | Phạm vi dịch vụ **phi y tế**, quyền và nghĩa vụ các bên, giới hạn trách nhiệm, bất khả kháng, luật áp dụng |
| **Chính sách bảo vệ dữ liệu cá nhân** | Loại dữ liệu, mục đích, căn cứ xử lý, thời gian lưu, chia sẻ với ai (CTV, cổng thanh toán, bảo hiểm), quyền của chủ thể dữ liệu, cách rút đồng ý, liên hệ người phụ trách dữ liệu |
| **Chính sách cookie** | Loại cookie, mục đích, cách từ chối |
| **Chính sách giá, hủy và hoàn tiền** | Mức phí hủy theo thời điểm, hoàn tiền khi CTV không đến, thời hạn hoàn |
| **Chính sách thanh toán** | Phương thức, xuất hóa đơn VAT |
| **Quy trình giải quyết khiếu nại** | Kênh tiếp nhận, thời hạn phản hồi (ví dụ 24 giờ xác nhận, 7 ngày xử lý), cấp xử lý, đền bù |
| **Cam kết an toàn & quy tắc ứng xử CTV** | Xác minh, đào tạo, bảo hiểm, các điều CTV **không** được làm |
| **Quy chế hoạt động** | **Bắt buộc nếu là nền tảng trung gian**: quyền/nghĩa vụ người bán, người mua, chủ nền tảng, cơ chế giải quyết tranh chấp |
| **Chính sách dành cho doanh nghiệp (B2B)** | Hợp đồng khung, bảo mật dữ liệu của nhân viên và người thân, báo cáo chỉ dạng tổng hợp |

### 6.5 Bảo vệ dữ liệu cá nhân, đặc biệt là dữ liệu sức khỏe
Theo các nguồn tổng hợp, **tình trạng sức khỏe là dữ liệu cá nhân nhạy cảm**, và tổ chức phát triển ứng dụng về y tế phải tuân thủ đầy đủ quy định bảo vệ dữ liệu cá nhân. Việc cần làm:
- [ ] **Thu thập tối thiểu:** chỉ hỏi điều cần cho việc hỗ trợ (khả năng đi lại, dị ứng cần lưu ý, người liên hệ khẩn cấp). Không thu bệnh án, chẩn đoán nếu không thật sự cần.
- [ ] **Đồng ý rõ ràng, tách riêng cho từng mục đích**, không tích sẵn; riêng dữ liệu sức khỏe có đồng ý riêng.
- [ ] **Người đặt hộ:** khi con đặt cho cha mẹ, cần cơ chế xác nhận đồng ý của chính người bệnh (hoặc người đại diện hợp pháp), ví dụ CTV xác nhận lại tại chỗ, ký trên app. 🔍
- [ ] **Lập hồ sơ đánh giá tác động xử lý dữ liệu cá nhân** theo quy định, cập nhật khi thay đổi. 🔍
- [ ] Chỉ định **người/bộ phận phụ trách bảo vệ dữ liệu** cá nhân.
- [ ] **Phân quyền:** CTV chỉ xem thông tin của đơn mình phụ trách, và **mất quyền xem sau khi đơn kết thúc**. Doanh nghiệp B2B chỉ xem báo cáo tổng hợp.
- [ ] Mã hóa dữ liệu, nhật ký truy cập, sao lưu.
- [ ] **Quy trình xử lý vi phạm dữ liệu:** theo nguồn tổng hợp, vi phạm có thể gây hại tính mạng/sức khỏe phải thông báo cho cơ quan chuyên trách **chậm nhất 72 giờ**.
- [ ] Ký **thỏa thuận xử lý dữ liệu** với bên thứ ba (hosting, cổng thanh toán, SMS/OTP, CRM).
- [ ] Hạn chế **chuyển dữ liệu ra nước ngoài** (máy chủ nước ngoài, công cụ AI, phần mềm nước ngoài); nếu có cần làm thủ tục theo quy định. 🔍
- [ ] Không dùng dữ liệu sức khỏe cho quảng cáo nhắm mục tiêu.
- [ ] Không gửi ảnh có thông tin bệnh án qua nhóm Zalo công khai; quy định rõ cho CTV cách cập nhật ảnh cho người nhà.

### 6.6 Bảo vệ người tiêu dùng & quảng cáo
- [ ] Giá hiển thị đúng giá phải trả, không phí ẩn.
- [ ] Hợp đồng theo mẫu/điều kiện giao dịch chung rõ ràng, dễ đọc; kiểm tra dịch vụ có thuộc danh mục phải đăng ký hợp đồng mẫu không. 🔍
- [ ] Khuyến mãi tuân thủ quy định khuyến mại (thời hạn, điều kiện rõ ràng). 🔍
- [ ] Không dùng từ "tốt nhất", "số 1" khi không có căn cứ. Không quảng cáo ngụ ý khám chữa bệnh.
- [ ] Đánh giá, lời chứng thực, logo khách hàng/bệnh viện: **chỉ dùng khi có thật và có đồng ý bằng văn bản**.

### 6.7 Sở hữu trí tuệ & thương hiệu
- [ ] Nộp đơn **đăng ký nhãn hiệu** (tên + logo) tại Cục Sở hữu trí tuệ, đúng nhóm dịch vụ, trước khi quảng bá rộng.
- [ ] Đăng ký tên miền, tên Zalo OA, fanpage, tên app **dưới tên công ty**.
- [ ] Hợp đồng với đơn vị thiết kế/lập trình phải ghi rõ **quyền sở hữu mã nguồn, thiết kế, nội dung thuộc về công ty**.
- [ ] Ảnh dùng trên web: tự chụp (có đồng ý của người trong ảnh) hoặc mua bản quyền.

### 6.8 Thuế, hóa đơn, thanh toán
- [ ] Hóa đơn điện tử cho khách cá nhân và doanh nghiệp.
- [ ] Khấu trừ/kê khai thuế thu nhập cá nhân cho CTV theo mô hình hợp đồng đã chọn. 🔍
- [ ] Dùng cổng thanh toán/ví điện tử được cấp phép; **không** lưu số thẻ trên hệ thống của mình.
- [ ] Tách tài khoản tiền của khách (nếu thu hộ) và doanh thu công ty, đối soát định kỳ.

### 6.9 Câu hỏi cần mang đến luật sư
1. Với mô hình CTV hiện tại, website/app là "bán dịch vụ trực tiếp" hay "nền tảng trung gian"? Thủ tục cụ thể và thời gian xử lý?
2. Ngành nghề đăng ký kinh doanh nào phù hợp nhất? Dịch vụ "chăm sóc phi y tế tại bệnh viện" có cần điều kiện/giấy phép nào không?
3. Hợp đồng với CTV là hợp đồng dịch vụ hay hợp đồng lao động? Nghĩa vụ bảo hiểm, thuế?
4. Cách lấy đồng ý xử lý dữ liệu sức khỏe hợp lệ khi **người đặt hộ** khác **người bệnh**?
5. Có phải lập và nộp hồ sơ đánh giá tác động xử lý dữ liệu, và nộp ở đâu?
6. Trách nhiệm pháp lý của công ty khi bệnh nhân gặp sự cố trong ca hỗ trợ? Mức bảo hiểm nên mua?
7. Điều kiện dùng tên/logo bệnh viện trên website?
8. Dịch vụ có thuộc danh mục phải đăng ký hợp đồng theo mẫu không?

---

## 7. Lộ trình triển khai website

| Bước | Việc | Thời điểm | Đầu ra |
|---|---|---|---|
| W1 | Chốt tên, nộp đơn nhãn hiệu, mua tên miền .vn + .com | GĐ0 tuần 7–8 | Tên miền, đơn nhãn hiệu |
| W2 | Thành lập công ty, chọn mô hình pháp lý (6.2) cùng luật sư | GĐ1 tuần 9–11 | Ý kiến luật sư |
| W3 | Soạn bộ chính sách (6.4), luật sư rà | GĐ1 tuần 10–12 | Bộ chính sách v1.0 |
| W4 | Làm landing page: dịch vụ, bảng giá, form đặt, Zalo, chân trang pháp lý | GĐ1 tuần 11–13 | Landing page |
| W5 | **Thông báo website** với cơ quan quản lý, chờ xác nhận, gắn logo | GĐ1 tuần 12–14 | Xác nhận thông báo |
| W6 | Ra mắt landing page cùng đợt thí điểm | GĐ1 tuần 13–14 | |
| W7 | Thiết kế website đầy đủ (sitemap 2.2), trang doanh nghiệp (mục 3), trang bệnh viện | GĐ2 tháng 5–7 | Website v2 |
| W8 | Đánh giá lại mô hình; nếu là nền tảng trung gian → **đăng ký với Bộ Công Thương**, soạn quy chế hoạt động | GĐ2 tháng 6–7 | Hồ sơ đăng ký |
| W9 | Kiểm tra bảo mật, đánh giá tác động dữ liệu, kiểm thử với người lớn tuổi | GĐ2 tháng 8 | Báo cáo kiểm thử |
| W10 | Ra mắt website + app | GĐ2 tháng 9 | |

### Ngân sách tham khảo (giả định)
| Hạng mục | GĐ1 | GĐ2 |
|---|---|---|
| Tên miền .vn + .com (năm) | 1–2 triệu | |
| Landing page (công cụ tạo trang) | 3–15 triệu | |
| Website đầy đủ + CMS | | 40–150 triệu |
| Hosting/năm | 2–5 triệu | 10–30 triệu |
| Luật sư rà soát chính sách, tư vấn mô hình | 15–40 triệu | 20–60 triệu |
| Đăng ký nhãn hiệu (1–2 nhóm) | 3–8 triệu | |
| Dịch vụ thông báo/đăng ký TMĐT (nếu thuê) | 3–10 triệu | 10–30 triệu |
| Chụp ảnh, nội dung | 5–15 triệu | 20–50 triệu |

---

## 8. Checklist trước khi đưa website lên mạng
- [ ] Chân trang đủ thông tin pháp lý (6.3)
- [ ] Đủ bộ chính sách (6.4), có link ở chân trang và tại form
- [ ] Đã thông báo/đăng ký với cơ quan quản lý TMĐT và gắn logo xác nhận (hoặc đã có ý kiến luật sư về thời điểm)
- [ ] Banner cookie có nút từ chối; công cụ đo lường chỉ chạy sau khi đồng ý
- [ ] Mọi form có ô đồng ý **không tích sẵn**, tách đồng ý tiếp thị
- [ ] Không thu dữ liệu sức khỏe ngoài luồng đặt dịch vụ
- [ ] Không có nội dung ngụ ý khám chữa bệnh, chen hàng, "cò"
- [ ] Ảnh, logo, đánh giá đều có quyền sử dụng/đồng ý
- [ ] Ghi rõ "đơn vị độc lập, không trực thuộc bệnh viện"
- [ ] HTTPS, sao lưu, tài khoản admin có xác thực 2 lớp
- [ ] Hotline, Zalo (một tài khoản) hoạt động; thử gửi form và nhận phản hồi
- [ ] Kiểm tra trên điện thoại, cỡ chữ lớn, nhờ 3–5 người lớn tuổi dùng thử
- [ ] Luật sư đã ký duyệt phần pháp lý

---

## Nguồn tham khảo
- Trang tham khảo: [bTaskee cho doanh nghiệp](https://www.btaskee.com/vi-VN/btaskee-cho-doanh-nghiep/)
- [Luật số 122/2025/QH15 Luật Thương mại điện tử (Công báo Chính phủ)](https://congbao.chinhphu.vn/van-ban/luat-so-122-2025-qh15-468683/61714.htm)
- [Những nội dung đáng chú ý của Luật TMĐT 2025 (Sở Tư pháp Đắk Lắk)](https://sotuphap.daklak.gov.vn/nhung-noi-dung-dang-chu-y-cua-luat-thuong-mai-dien-tu-nam-2025-15460.html)
- [Tổng quan Nghị định 248/2026/NĐ-CP hướng dẫn Luật TMĐT](https://hethongphapluat.com/nghi-dinh-248-2026-nd-cp-huong-dan-luat-thuong-mai-dien-tu.html)
- [Đăng ký ứng dụng TMĐT từ 2026 (GV Lawyers)](https://gvlawyers.com.vn/dang-ky-ung-dung-thuong-mai-dien-tu/)
- [Doanh nghiệp cần chủ động tuân thủ khi kinh doanh trực tuyến (VCCI)](https://vcci.com.vn/tin-tuc/doanh-nghiep-can-chu-dong-va-tuan-thu-quy-dinh-khi-kinh-doanh-truc-tuyen)
- [Luật số 91/2025/QH15 Bảo vệ dữ liệu cá nhân (Công báo, PDF)](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf)
- [Bảo vệ dữ liệu cá nhân trong một số hoạt động (Bộ Công an)](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/bao-ve-du-lieu-ca-nhan-trong-mot-so-hoat-dong-1754989261)
- [Dữ liệu sức khỏe: luật Việt Nam bảo vệ thế nào? (dykhoa.com)](https://dykhoa.com/blog/du-lieu-suc-khoe-khi-dung-ai-luat-bao-ve/)
- [Luật Bảo vệ dữ liệu cá nhân 2025 tóm tắt (lexdata.vn)](https://lexdata.vn/van-ban-phap-luat/luat-bao-ve-du-lieu-ca-nhan-2025/)

> 🔍 = điểm cần luật sư xác nhận hoặc cần đối chiếu văn bản gốc. Một số nguồn là trang tổng hợp, không phải văn bản chính thức.

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v1.0 | 2026-11-29 | Bản đầu: phân tích bTaskee for Business, sitemap, trang doanh nghiệp, quy tắc nội dung, checklist pháp lý, lộ trình triển khai |
