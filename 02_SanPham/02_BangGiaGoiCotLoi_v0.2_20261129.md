# Bảng giá gói cốt lõi, dịch vụ cộng thêm và phụ phí theo bệnh viện

> **Phiên bản:** v0.2 (bản nháp, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 02_SanPham
> **Liên quan:** [Danh mục 20 dịch vụ và 18 gói](02_DanhMucDichVu_v0.2_20261129.md) · [Phân tích đối thủ Care247](../01_ChienLuoc/01_PhanTichDoiThuCare247_v0.2_20261129.md) · [Mô hình hoà vốn](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md)
>
> ⚠️ **Giá là GIẢ ĐỊNH**, chưa khảo sát thị trường. Mức phụ phí của từng bệnh viện chỉ được xếp **sau khi đi khảo sát thực tế** (mục A4).
>
> Tài liệu gồm 2 phần:
> - **Phần A (nội bộ):** vì sao chọn các gói này, cách tính giá, cách xếp mức bệnh viện.
> - **Phần B (cho khách):** lời mô tả viết sẵn, dùng cho tờ rơi, Zalo, app, đọc qua điện thoại.

---

# PHẦN A — NỘI BỘ

## A1. Bốn gói cốt lõi và lý do chọn
Chỉ chọn những việc **dễ làm nhất, rẻ nhất để vận hành**:
- Không phải cầm tiền lớn của khách (viện phí khách tự đóng).
- Không phải lái xe, không chở người (tránh rủi ro tai nạn, bảo hiểm xe).
- Không cần đối tác (nhà trọ, hãng xe).
- CTV chỉ cần học 3 module cơ bản: M1 đạo đức, M2 quy trình bệnh viện, M3 chăm sóc phi y tế (CLAUDE.md 5.3).
- Nhu cầu nhiều nhất, dễ giải thích nhất.

| Gói | Dịch vụ trong danh mục | Giá gói | CTV nhận (78%) | Vì sao dễ làm |
|---|---|---|---|---|
| **Gói 1. Đi khám cùng** (4 tiếng) | Dịch vụ 4 | 300.000 | 234.000 | Quy trình khám ngoại trú lặp lại, dễ đào tạo |
| **Gói 2. Trông người bệnh ban ngày** (12 tiếng) | Dịch vụ 10 | 525.000 | 410.000 | Ở yên một chỗ, việc chăm sóc cơ bản |
| **Gói 3. Trông người bệnh ban đêm** (12 tiếng) | Dịch vụ 11 | 600.000 | 468.000 | Như gói 2; biên cao nhất |
| **Gói 4. Lo thủ tục nhập viện hoặc xuất viện** (3 tiếng) | Dịch vụ 8, 17 | 200.000 | 156.000 | Thủ tục giấy tờ, khách tự đóng tiền tại quầy |
| Gói ghép: Trông cả ngày lẫn đêm (24 tiếng) | Dịch vụ 12 | 1.050.000 | 819.000 | Bán khi khách đã đặt gói 2 hoặc 3 |

Các dịch vụ còn lại trong danh mục 20 (đón bến xe, giao thuốc, mua đồ, gói tháng…) **chưa mở** ở giai đoạn thí điểm. Một số việc nhỏ được gộp thành **dịch vụ cộng thêm** (mục A2).

## A2. Công thức tính giá (một công thức cho mọi bệnh viện)

```
TỔNG TIỀN = Giá gói
          + Phụ phí mức bệnh viện (0 / 30.000 / 60.000đ)
          + Dịch vụ cộng thêm khách chọn
          + Chi phí thực tế (trả đúng theo hoá đơn, không cộng lời)
```

- **Phụ phí và dịch vụ cộng thêm chia như giá gói:** CTV nhận 78%, nền tảng 22%. Phụ phí bệnh viện bù cho việc vất vả hơn, nên phần lớn thuộc về CTV.
- **Chi phí thực tế:** khách trả 100%, nền tảng không giữ phần nào. Ví dụ: tiền giữ xe, phí làm thẻ người nhà nuôi bệnh, thuê giường xếp, tiền thuốc, tiền đồ mua hộ.
- **Báo giá trước, tính tiền sau:** app (hoặc tổng đài) báo **giá dự kiến** trước khi đặt. Cuối buổi, CTV gửi **phiếu tính tiền** trong app, khách xác nhận rồi mới thanh toán phần phát sinh.

### Bảng dịch vụ cộng thêm và phụ phí
| Mục | Giá | Ghi chú |
|---|---|---|
| Thêm giờ (gói 1, gói 4) | 70.000/giờ | Tính tròn theo giờ; quá 15 phút mới tính thêm 1 giờ |
| Thêm giờ (gói 2, gói 3) | 45.000/giờ | |
| Đặt gấp (trước dưới 3 tiếng) | +50.000 | Không áp dụng khi không còn người rảnh (không nhận đơn thì không thu) |
| Ngày lễ | +30% giá gói | Theo danh sách ngày lễ công bố trước |
| Những ngày Tết (công bố cụ thể mỗi năm) | +50% giá gói | |
| Người bệnh không tự đi lại được, cần bế, đỡ nhiều | +50.000/lượt hoặc ca | Hỏi rõ khi đặt; nếu cần 2 người thì báo giá riêng |
| Đón tại nhà và đi cùng đến viện (trong 10 km) | +80.000 | **Tiền xe khách trả riêng** (xe ôm công nghệ, taxi). Người hỗ trợ đi cùng, **không** tự chở |
| Mua đồ hoặc lấy thuốc theo đơn hộ (trong lúc làm) | +30.000/lần | Tiền hàng trả theo hoá đơn |
| Người hỗ trợ nói tiếng Anh, Hoa hoặc Khmer giao tiếp | +40% giá gói | Không thay phiên dịch y khoa (sản phẩm bổ sung B1) |
| Gửi ảnh, tin nhắn, gọi video cho người nhà | **Miễn phí** | Luôn có, tạo niềm tin |
| Huỷ đơn khi còn hơn 6 tiếng | **Miễn phí** | |
| Huỷ đơn khi còn dưới 6 tiếng, hoặc người hỗ trợ đến nơi mà không gặp | 50.000 | Trả toàn bộ cho người hỗ trợ đã đi |

### Bảng đối chiếu với tỉ lệ nền tảng
| Ví dụ | Khách trả | CTV nhận | Nền tảng (trước thuế, chi phí) |
|---|---|---|---|
| Gói 1, bệnh viện mức 3, thêm 2 giờ, mua thuốc hộ, đặt gấp | 580.000 + tiền thuốc | 452.400 | 127.600 |
| Gói 3, bệnh viện mức 2, ngày lễ | 810.000 | 631.800 | 178.200 |

## A3. Phụ phí theo mức bệnh viện
Mỗi bệnh viện có cách làm việc khác nhau (đông hay vắng, khuôn viên rộng hay hẹp, quy định người nuôi bệnh…). Thay vì làm bảng giá riêng cho từng viện (khách khó nhớ), **chia bệnh viện thành 3 mức**:

| Mức | Tên gọi cho khách | Phụ phí mỗi lượt hoặc ca | Khi nào xếp mức này |
|---|---|---|---|
| Mức 1 | Bệnh viện bình thường | 0 | Đạt dưới 3 điểm theo phiếu khảo sát A4 |
| Mức 2 | Bệnh viện đông | +30.000 | Đạt 3–5 điểm |
| Mức 3 | Bệnh viện rất đông | +60.000 | Đạt 6 điểm trở lên |

- Mức của từng viện **hiện rõ khi khách chọn bệnh viện** trong app và trên tờ rơi.
- **Xem lại mức 6 tháng một lần**, hoặc ngay khi bệnh viện đổi quy định (đổi giờ khám, đổi cách lấy số, xây khu mới).
- **Chi phí riêng của từng viện** (giữ xe, thẻ người nuôi bệnh, giường xếp) **không gộp vào mức**. Ghi riêng trong "Thông tin bệnh viện" ở app, khách trả theo hoá đơn.

## A4. Phiếu khảo sát để xếp mức bệnh viện
Đi thực tế **2 buổi sáng** (một ngày đầu tuần, một ngày giữa tuần), chấm điểm:

| Tiêu chí | 0 điểm | 1 điểm | 2 điểm |
|---|---|---|---|
| Thời gian từ lấy số đến gặp bác sĩ (khám thường) | Dưới 1 giờ | 1–2 giờ | Trên 2 giờ |
| Tổng thời gian một lượt khám có xét nghiệm, chụp chiếu | Dưới 3 giờ | 3–5 giờ | Trên 5 giờ |
| Khuôn viên: số toà nhà phải đi qua trong một lượt khám | 1 toà | 2–3 toà | Trên 3 toà, phải đi bộ xa |
| Thang máy, lối cho xe lăn | Dễ đi | Phải chờ lâu | Thiếu, rất đông |
| Quy định người nuôi bệnh (thẻ, giờ đổi người, số người được ở) | Đơn giản | Có thẻ, giờ đổi cố định | Rất chặt, khó vào ra |

Ghi thêm (không tính điểm, dùng cho mục "Thông tin bệnh viện" trong app và cho đào tạo M2):
- [ ] Cách lấy số: tại quầy, máy, app hay tổng đài của bệnh viện
- [ ] Giờ khám bảo hiểm y tế và khám dịch vụ
- [ ] Tiền giữ xe; phí làm thẻ người nuôi bệnh; thuê giường xếp (nếu có)
- [ ] Quy định chụp ảnh trong viện (để hướng dẫn CTV gửi ảnh cho người nhà đúng quy định)
- [ ] Nơi ăn uống, nhà thuốc, nhà vệ sinh, chỗ chờ
- [ ] Phòng Công tác xã hội: địa chỉ, người liên hệ

## A5. Sản phẩm bổ sung (tham khảo đối thủ, không thay đổi 4 gói cốt lõi)
Nguồn tham khảo: [Phân tích đối thủ Care247](../01_ChienLuoc/01_PhanTichDoiThuCare247_v0.2_20261129.md) mục 5.1. **4 gói cốt lõi, giá và công thức tính ở A1–A3 giữ nguyên.** Các sản phẩm dưới đây chỉ đặt bên cạnh, mở dần khi đủ điều kiện.

| Mã | Sản phẩm | Giá | CTV nhận | Nền tảng giữ (ước tính) | Điều kiện mở |
|---|---|---|---|---|---|
| B1 | Người hỗ trợ nói tiếng Anh, Hoa, Khmer | +40% giá gói | 78% phần cộng thêm | theo gói | Có CTV đạt kiểm tra ngôn ngữ giao tiếp |
| B2 | Lấy thuốc hộ theo toa, giao về nhà | 90.000đ + phí giao (theo hãng giao) | 68.000đ (75%, như dịch vụ 7 trong danh mục) | ≈ 3.000đ (đơn lẻ), ≈ 15.600đ (bán kèm) | Viết SOP riêng; ưu tiên bán kèm, khách tái khám |
| B3 | Gói tái khám rút gọn 2 tiếng | 169.000đ; quá 2 tiếng 70.000đ/giờ | 131.800đ | ≈ 15.300đ | Khách đã dùng Gói 1 ít nhất 1 lần tại viện đó |
| B4 | Phụ mẹ đưa con nhỏ đi khám | Như Gói 1 (300.000đ/4 tiếng) | Như Gói 1 | Như Gói 1 | CTV học thêm phần "an toàn khi phụ trông trẻ" |
| B5 | Trông người bệnh tại nhà | Như Gói 2/3 | Như Gói 2/3 | Như Gói 2/3 | **Giai đoạn 3**, có SOP an toàn tại nhà |

**Quy tắc chung:** sản phẩm bổ sung dùng cùng công thức giá (A2), cùng phụ phí mức bệnh viện (trừ B2, B5 không ở viện), cùng ranh giới phi y tế. B2 **chỉ** mua thuốc đúng toa bác sĩ đã kê, không tư vấn, không đổi thuốc.

---

# PHẦN B — MÔ TẢ CHO KHÁCH HÀNG

> **Cách viết:** câu ngắn, từ ngữ hằng ngày, không viết tắt. Dùng được cho tờ rơi, tin nhắn Zalo, app và **đọc to qua điện thoại** cho người lớn tuổi. In chữ to (từ cỡ 14 trở lên).

## Chúng tôi giúp gì cho bạn?
Chúng tôi có **người hỗ trợ** đi cùng bạn hoặc người thân khi đến bệnh viện.
- Người hỗ trợ **đã được kiểm tra lý lịch và được đào tạo**.
- Người hỗ trợ **mặc đồng phục, đeo thẻ tên có mã QR**. Bạn quét mã để biết đúng người.
- Người hỗ trợ **không phải bác sĩ, không phải y tá**. Họ không khám bệnh, không cho thuốc, không tiêm.
- Chúng tôi **không giúp chen hàng, không mua số khám**. Mọi người đều đi theo đúng thứ tự của bệnh viện.

---

## Gói 1 — Đi khám cùng
**Giá: 300.000 đồng cho 4 tiếng**

**Người hỗ trợ sẽ:**
- Đón bạn ở cổng bệnh viện.
- Giúp bạn lấy số, chỉ chỗ đóng tiền.
- Dẫn bạn đến phòng khám, phòng thử máu, phòng chụp phim.
- Đẩy xe lăn nếu bạn cần.
- Ngồi chờ cùng bạn. Ghi lại lời bác sĩ dặn để kể lại cho người nhà.
- Dẫn bạn đi lấy thuốc.
- Gửi hình và tin nhắn cho người nhà biết bạn đang ở đâu.

**Bạn cần mang:** căn cước, thẻ bảo hiểm y tế, giấy chuyển viện (nếu có), giấy tờ khám lần trước.

**Quá 4 tiếng:** trả thêm 70.000 đồng cho mỗi tiếng.

---

## Gói 2 — Trông người bệnh ban ngày
**Giá: 525.000 đồng cho 12 tiếng (từ 6 giờ sáng đến 6 giờ chiều)**

**Người hỗ trợ sẽ ở cạnh người bệnh và:**
- Giúp ăn uống, đi vệ sinh, lau người, thay đồ.
- Giúp xoay người, đỡ đi lại để không bị té.
- Đi cùng khi người bệnh đi chụp phim, thử máu trong bệnh viện.
- Gọi y tá ngay khi người bệnh mệt hoặc có gì lạ.
- Nhắn tin, gửi hình cho người nhà **1 đến 2 tiếng một lần**.

**Quá 12 tiếng:** trả thêm 45.000 đồng cho mỗi tiếng.

---

## Gói 3 — Trông người bệnh ban đêm
**Giá: 600.000 đồng cho 12 tiếng (từ 6 giờ chiều đến 6 giờ sáng)**

Giống gói 2, nhưng làm ban đêm. Người hỗ trợ **thức trông**, giúp người bệnh đi vệ sinh ban đêm, gọi y tá khi cần. Người nhà được về nhà ngủ yên.

💡 **Đặt cả ngày lẫn đêm (24 tiếng): 1.050.000 đồng**, rẻ hơn đặt riêng 75.000 đồng.

---

## Gói 4 — Lo thủ tục nhập viện hoặc xuất viện
**Giá: 200.000 đồng cho 3 tiếng**

**Khi nhập viện, người hỗ trợ sẽ:**
- Dẫn bạn làm giấy tờ nhập viện, chỉ chỗ đóng tiền.
- Giúp làm thẻ người nhà nuôi bệnh (nếu bệnh viện yêu cầu).
- Đưa người bệnh lên giường, sắp xếp đồ đạc.

**Khi xuất viện, người hỗ trợ sẽ:**
- Dẫn bạn làm giấy ra viện, chỉ chỗ thanh toán, làm thủ tục bảo hiểm y tế.
- Nhận giấy hẹn tái khám, giúp thu dọn đồ.
- Đưa người bệnh ra xe.

---

## Bệnh viện đông thì giá khác một chút
Có bệnh viện rất đông, phải chờ lâu, đi bộ xa. Người hỗ trợ vất vả hơn nên có thêm phụ phí:

| Loại bệnh viện | Trả thêm mỗi lần |
|---|---|
| Bệnh viện bình thường | Không trả thêm |
| Bệnh viện đông | 30.000 đồng |
| Bệnh viện rất đông | 60.000 đồng |

Khi bạn chọn bệnh viện, app hoặc tổng đài sẽ **nói rõ bệnh viện đó thuộc loại nào**.

---

## Việc làm thêm (chỉ trả khi bạn cần)
| Việc | Giá |
|---|---|
| Đặt gấp (cần người trong vòng 3 tiếng) | Thêm 50.000 đồng |
| Ngày lễ | Thêm 30% giá gói |
| Những ngày Tết | Thêm 50% giá gói |
| Người bệnh không tự đi được, cần bế, đỡ nhiều | Thêm 50.000 đồng |
| Người hỗ trợ đến nhà đón, đi xe cùng bạn đến viện | Thêm 80.000 đồng (tiền xe bạn trả riêng) |
| Mua đồ hoặc lấy thuốc theo toa giúp bạn | Thêm 30.000 đồng mỗi lần (tiền hàng bạn trả riêng) |
| Người hỗ trợ nói tiếng Anh, tiếng Hoa hoặc tiếng Khmer | Thêm 40% giá gói |
| Gửi hình, tin nhắn, gọi video cho người nhà | **Miễn phí** |

**Tiền của bệnh viện** (giữ xe, làm thẻ người nhà, thuê giường xếp…) và **tiền thuốc, tiền đồ mua** thì bạn trả đúng theo hoá đơn. Chúng tôi **không lấy lời** trên các khoản này.

---

## Dịch vụ thêm cho nhu cầu riêng

**Người hỗ trợ nói tiếng Anh, tiếng Hoa, tiếng Khmer**
Dành cho người nước ngoài, người Hoa, người Khmer chưa rành tiếng Việt. Người hỗ trợ giúp bạn hỏi đường, làm giấy tờ, nói chuyện với nhân viên bệnh viện. **Trả thêm 40% giá gói.**
*Lưu ý: người hỗ trợ không phải phiên dịch viên y khoa. Việc quan trọng về bệnh, bác sĩ sẽ giải thích.*

**Lấy thuốc giúp và giao về nhà — 90.000 đồng** (cộng tiền giao hàng)
Bạn khám xong muốn về nghỉ? Người hỗ trợ cầm **toa của bác sĩ**, mua thuốc ở nhà thuốc bệnh viện, chụp toa và hoá đơn gửi bạn, rồi giao thuốc tận nhà. Tiền thuốc bạn trả đúng hoá đơn, trả tiền mặt khi nhận cũng được.
*Chỉ mua đúng toa bác sĩ đã kê. Người hỗ trợ không khuyên dùng thuốc.*

**Đi tái khám nhanh — 169.000 đồng cho 2 tiếng**
Cho người đã quen bệnh viện, chỉ cần khám lại và lấy thuốc. Quá 2 tiếng thì thêm 70.000 đồng mỗi tiếng.
*Áp dụng khi bạn đã đi khám cùng bên con ít nhất 1 lần tại bệnh viện đó.*

**Phụ mẹ đưa con nhỏ đi khám — giá như Gói 1**
Mẹ một mình đưa bé đi khám? Người hỗ trợ cầm giỏ đồ, làm giấy tờ, dẫn đường, phụ trông bé lúc mẹ đóng tiền. **Mẹ luôn ở cạnh bé.**

---

## Ví dụ tính tiền

**Ví dụ 1.** Bà Lan đi khám ở **bệnh viện rất đông**. Khám **6 tiếng**. Nhờ **lấy thuốc giúp**. Đặt **gấp**.
| | Tiền |
|---|---|
| Gói 1: Đi khám cùng | 300.000 |
| Thêm 2 tiếng (2 × 70.000) | 140.000 |
| Bệnh viện rất đông | 60.000 |
| Lấy thuốc giúp | 30.000 |
| Đặt gấp | 50.000 |
| **Tổng** | **580.000 đồng** (cộng tiền thuốc theo hoá đơn) |

**Ví dụ 2.** Ông Hai nằm viện ở **bệnh viện đông**. Cần người **trông ban đêm** vào **ngày lễ**.
| | Tiền |
|---|---|
| Gói 3: Trông ban đêm | 600.000 |
| Bệnh viện đông | 30.000 |
| Ngày lễ (30% của 600.000) | 180.000 |
| **Tổng** | **810.000 đồng** |

---

## Những điều bạn nên biết
- **Biết giá trước khi đặt.** App hoặc tổng đài báo giá trước. Có việc phát sinh, người hỗ trợ **hỏi bạn trước** rồi mới làm.
- **Chỉ trả đúng số tiền trên phiếu tính tiền.** **Không cần đưa thêm tiền** cho người hỗ trợ. Nếu ai đòi thêm tiền, hãy gọi tổng đài.
- **Trả tiền:** chuyển khoản, quét mã QR, ví điện tử, hoặc tiền mặt.
- **Huỷ miễn phí** nếu báo trước hơn 6 tiếng. Báo trễ hơn: phí 50.000 đồng (trả cho người hỗ trợ đã đi đến nơi).
- **Không hài lòng?** Gọi tổng đài. Chúng tôi đổi người hỗ trợ hoặc giải quyết cho bạn.
- **Không biết dùng app?** Gọi tổng đài hoặc nhắn Zalo, chúng tôi đặt giúp bạn.
- **Muốn người quen?** Lần sau bạn có thể **chọn lại người hỗ trợ cũ**.

---

## Lời đọc mẫu qua điện thoại (khoảng 1 phút)
> "Dạ, bên con có người hỗ trợ đi cùng cô chú vào bệnh viện. Người hỗ trợ đã được kiểm tra lý lịch, có đồng phục và thẻ tên.
> Đi khám cùng là 300 nghìn cho 4 tiếng. Quá giờ thì thêm 70 nghìn một tiếng.
> Trông người bệnh ban ngày 12 tiếng là 525 nghìn. Ban đêm là 600 nghìn.
> Bệnh viện [tên] là bệnh viện [bình thường / đông / rất đông] nên [không thêm / thêm 30 nghìn / thêm 60 nghìn].
> Tiền gửi xe, tiền thuốc cô chú trả đúng hoá đơn. Cô chú không cần đưa thêm tiền gì cho người hỗ trợ.
> Người hỗ trợ không phải bác sĩ, không khám bệnh, không cho thuốc. Có gì cô chú cứ gọi lại số này ạ."

---

## Việc cần làm tiếp
- [ ] Khảo sát 2–3 bệnh viện thí điểm theo phiếu A4, xếp mức, ghi chi phí riêng từng viện.
- [ ] Thử đọc Phần B cho 10 người lớn tuổi nghe, sửa chỗ họ chưa hiểu.
- [ ] Thiết kế tờ rơi một mặt từ Phần B (chữ to, có hình minh hoạ từng gói) — thư mục `06_Marketing/`.
- [ ] Cập nhật app: thêm mức bệnh viện, bảng dịch vụ cộng thêm, phiếu tính tiền cuối buổi.
- [ ] Luật sư rà soát chính sách huỷ đơn và cách công bố giá.
- [ ] Viết SOP cho sản phẩm bổ sung B2 (lấy thuốc hộ) và phần "an toàn khi phụ trông trẻ" cho B4 trước khi mở bán.

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.2 | 2026-11-29 | Thêm mục A5 và phần mô tả cho khách: 5 sản phẩm bổ sung tham khảo từ đối thủ (tiếng Anh/Hoa/Khmer, lấy thuốc hộ, tái khám rút gọn, phụ mẹ đưa con đi khám, trông bệnh tại nhà); **4 gói cốt lõi và giá giữ nguyên** |
| v0.1 | 2026-11-29 | Bản đầu: 4 gói cốt lõi, công thức giá, 3 mức bệnh viện, phiếu khảo sát, mô tả dễ hiểu cho khách, lời đọc mẫu |
