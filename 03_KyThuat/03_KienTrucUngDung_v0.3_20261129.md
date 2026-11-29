# Kiến trúc & hướng dẫn ứng dụng "Kề Bên" (MVP)

> **Phiên bản:** v0.3 (bản nháp kỹ thuật, chưa duyệt) · **Ngày:** 2026-11-29 · **Mục:** 03_KyThuat
> **Mã nguồn:** [`03_KyThuat/src/`](src/) · **Tên app:** "Kề Bên" là tên tạm (đổi trong `server` biến `APP_NAME` và `mobile/app.json`)
> **Liên quan:** [CLAUDE.md](../CLAUDE.md) · [Lộ trình khởi nghiệp](../01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md) · [Định hướng website & pháp lý](../02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md)

---

## 1. Tổng quan

Một mã nguồn duy nhất chạy trên **iOS, Android và Web**, gồm 3 vai trò trong cùng một app:

| Vai trò | Dùng để | Màn hình chính |
|---|---|---|
| **Khách hàng** (người bệnh / người nhà / đặt hộ) | Đặt người hỗ trợ, theo dõi, nhắn tin, đánh giá | Trang chủ · Đơn của tôi · Người bệnh · Tài khoản |
| **Cộng tác viên (CTV)** | Nhận đơn, cập nhật tiến trình, xem thu nhập | Đơn mới · Việc của tôi · Thu nhập · Hồ sơ |
| **Quản trị / Điều phối** | Theo dõi KPI, phân công, duyệt CTV, xử lý khiếu nại | Tổng quan · Đơn hàng · Cộng tác viên · Khiếu nại |

Vai trò được xác định theo tài khoản (số điện thoại). Sau khi đăng nhập, app tự đưa người dùng đến đúng khu vực.

### Tham khảo từ các ứng dụng trên thị trường
| Học từ | Áp dụng trong app |
|---|---|
| bTaskee, JupViec | Danh mục dịch vụ có giá niêm yết, đặt theo giờ/ca, phụ phí cuối tuần, chọn lại người quen (yêu thích), tip, đánh giá theo thẻ |
| Grab | Trạng thái đơn theo bước (thanh tiến trình), CTV bật/tắt nhận đơn, nhận đơn kiểu "ai nhận trước", chống nhận trùng, nhắn tin trong đơn |
| Ứng dụng chăm sóc người cao tuổi quốc tế (mô hình companion care) | Hồ sơ người bệnh lưu sẵn, khả năng đi lại, lưu ý chăm sóc, nhật ký cập nhật cho người nhà, huy hiệu xác minh của CTV |
| Riêng cho lĩnh vực bệnh viện | Chia dịch vụ theo hành trình trước/trong/sau điều trị, chọn bệnh viện, ranh giới phi y tế hiển thị khắp app, đặt hộ có xác nhận đồng ý của người bệnh |

---

## 2. Kiến trúc

```
┌──────────────────────────────┐        HTTPS/JSON        ┌───────────────────────────┐
│  App (Expo / React Native)    │ ───────────────────────▶ │  API (Node.js + Express)   │
│  iOS · Android · Web          │ ◀─────────────────────── │  /api/...                  │
│  src/app  (Expo Router)       │   Bearer token (HMAC)    │  src/routes/*              │
└──────────────────────────────┘                          └─────────────┬─────────────┘
                                                                         │
                                                               ┌─────────▼─────────┐
                                                               │ SQLite (node:sqlite)│
                                                               │ → PostgreSQL khi lên │
                                                               │   môi trường thật    │
                                                               └────────────────────┘
```

| Thành phần | Công nghệ | Lý do chọn |
|---|---|---|
| App | **Expo SDK 58**, React Native 0.88, Expo Router, TypeScript; font Be Vietnam Pro, biểu tượng Ionicons, expo-linear-gradient | 1 mã nguồn cho 3 nền tảng; build & phát hành qua EAS không cần máy Mac riêng |
| API | **Node.js ≥ 24**, Express 5, TypeScript (Node chạy trực tiếp, không cần bước build) | Ít phụ thuộc, dễ bảo trì |
| CSDL | SQLite tích hợp sẵn trong Node (`node:sqlite`) | Không cần cài thêm khi phát triển; lược đồ SQL chuẩn để chuyển PostgreSQL |
| Đăng nhập | OTP qua số điện thoại, token ký HMAC-SHA256, hạn 30 ngày | Người Việt quen đăng nhập bằng SĐT, không cần mật khẩu |
| Lưu token trên máy | `expo-secure-store` (iOS/Android), `localStorage` (web) | Mã hóa trên điện thoại |

### Cấu trúc thư mục mã nguồn
```
03_KyThuat/src/
├── server/
│   ├── src/
│   │   ├── index.ts        ← khởi tạo API, bảo mật header, giới hạn gửi OTP, xử lý lỗi
│   │   ├── db.ts           ← lược đồ CSDL (14 bảng)
│   │   ├── auth.ts         ← OTP, token, phân quyền theo vai trò
│   │   ├── pricing.ts      ← tính giá, phụ phí, ưu đãi, phí hủy
│   │   ├── views.ts        ← dữ liệu đơn theo quyền người xem (che dữ liệu sức khỏe)
│   │   ├── seed.ts         ← dữ liệu mẫu: 10 bệnh viện, 7 dịch vụ, tài khoản thử
│   │   └── routes/         ← auth · catalog · customer · helper · admin
│   └── test/flow.test.ts   ← kiểm thử tự động toàn luồng
└── mobile/
    └── src/
        ├── app/            ← mỗi file là một màn hình (Expo Router)
        │   ├── customer/   ← tab của khách hàng
        │   ├── helper/     ← tab của CTV
        │   ├── admin/      ← tab của quản trị
        │   ├── book/[serviceId].tsx, booking/[id].tsx, chat/[id].tsx, review/[id].tsx …
        ├── components/     ← giao diện dùng chung (nút, thẻ, tiến trình, giá…)
        └── lib/            ← gọi API, đăng nhập, định dạng, kiểu dữ liệu
```

---

## 3. Chức năng đã có

### Bổ sung ở v0.3 — Đánh giá CTV, điểm uy tín, hạng, ưu tiên nhận đơn, thưởng doanh số
Theo [chính sách đánh giá, ưu tiên, thưởng](../05_CongTacVien/05_ChinhSachDanhGiaUuTienThuong_v0.1_20261129.md). Mã chính: `server/src/standing.ts`.

| Tính năng | Mô tả | Nơi dùng |
|---|---|---|
| Đánh giá mở rộng | Số sao kèm chữ; 4 câu "Có/Chưa" (đúng giờ, lễ phép, cẩn thận, báo tin); câu an toàn "có ai đòi thêm tiền ngoài phiếu" → tự tạo khiếu nại và báo quản trị; hỏi "vì sao" khi 1–3 sao (chọn "do bệnh viện" thì không tính cho CTV); chỉ đánh giá trong 7 ngày | Khách: màn Đánh giá |
| Điểm sao hiệu chỉnh | (Tổng sao + 4,6 × 10) / (số đánh giá + 10), 90 ngày gần nhất; bỏ đánh giá đã bị loại và đánh giá "do bệnh viện" | Máy chủ |
| Điểm uy tín 0–100 | 50% đánh giá + 20% đúng giờ (check-in trước giờ hẹn 10 phút) + 15% đủ báo cáo + 15% độ tin cậy (huỷ sát giờ, bỏ đơn); trừ điểm khiếu nại đã xác minh, vi phạm | Máy chủ |
| 5 hạng | Kim cương, Vàng, Bạc, Mới (< 10 đơn), Cần cải thiện; huy hiệu công khai cho khách chỉ với Kim cương ("Được yêu thích"), Vàng ("Đánh giá cao"), Mới | Thẻ người hỗ trợ |
| Ưu tiên nhận đơn | Kim cương thấy đơn mới ngay, Vàng sau 10 phút, còn lại sau 20 phút; cửa sổ tự rút ngắn nếu không có ai ở hạng cao hơn đang bật nhận đơn; đơn gấp (< 3 giờ) mở cho tất cả; CTV Mới được thấy ngay đơn đi khám, nhập/xuất viện; "Cần cải thiện" không nhận ca ≥ 12 giờ, gói tháng. Áp dụng cả khi xem danh sách và khi bấm nhận | CTV: tab Đơn mới |
| Báo nghỉ | CTV báo nghỉ đơn đã nhận (có lý do) → đơn quay lại hàng chờ; báo dưới 12 giờ trước giờ hẹn bị ghi vào độ tin cậy | CTV: Chi tiết đơn |
| Màn Điểm uy tín & hạng | Điểm từng thành phần, việc cần làm để lên hạng, doanh số tháng và mốc thưởng gần nhất, đánh giá dưới 4 sao và gửi giải trình | CTV: Thu nhập → Xem điểm |
| Thưởng doanh số | Mốc 6/9/12/15 triệu → 100/200/350/500 nghìn (Kim cương +20%); doanh số = đơn hoàn thành đã thu tiền; **trần 25% biên nền tảng** từ đơn của CTV; **trần quỹ 10%** biên toàn nền tảng (chia theo tỉ lệ khi vượt); **công tắc bật thưởng** (chỉ bật khi nền tảng có lãi 2 tháng liền) | Quản trị: Cộng tác viên → Xếp hạng & thưởng |
| Quản trị đánh giá | Danh sách đánh giá thấp và báo đòi tiền ngoài, xem giải trình, loại/khôi phục đánh giá khỏi điểm; ghi nhận sự việc (bỏ đơn, huỷ sát giờ, khiếu nại đã xác minh, vi phạm) | Quản trị |
| Dữ liệu mẫu demo | CTV 0900000011 có 18 đơn đã hoàn thành → hạng Vàng (không chạy khi kiểm thử) | Bản demo |

API mới: `GET /helper/standing`, `POST /helper/jobs/:id/release`, `POST /helper/reviews/:bookingId/note`, `GET /admin/standings`, `POST /admin/settings/bonus`, `POST /admin/helpers/:id/incidents`, `GET /admin/reviews`, `POST /admin/reviews/:bookingId/exclude`. Bảng mới: `helper_incidents`, `settings`; cột mới trong `reviews`: `checks`, `extra_money`, `low_reason`, `excluded`, `helper_note`.


### Bổ sung ở v0.2 (tham khảo trải nghiệm các app đặt dịch vụ phổ biến)
| Tính năng | Mô tả | Màn hình |
|---|---|---|
| **Trang chủ mới** | Đầu trang màu thương hiệu, lời chào, chuông thông báo, thẻ **"Đặt lại"** đơn gần nhất, điểm & số ưu đãi, lưới dịch vụ 4 cột có nhãn, băng-rôn trượt, tiện ích nhanh, mời ứng tuyển CTV | `customer/home` |
| **Hoạt động** | 3 tab **Chờ làm · Lặp lại · Gói tháng** + nút **Lịch sử**, màn hình trống có lời mời đặt dịch vụ | `customer/bookings`, `history` |
| **Tài khoản dạng menu** | Ảnh đại diện, **hạng thành viên**, điểm; nhóm Tài khoản / Tiện ích / Hỗ trợ | `customer/account` |
| **Điểm An Tâm & hạng** | 1 điểm / 10.000đ khi đơn hoàn thành; hạng Thành viên → Bạc → Vàng → Kim Cương (tích điểm x1,2 / x1,5); đổi điểm lấy mã giảm giá | `customer/rewards` |
| **Ưu đãi của tôi** | Mã cá nhân (đổi từ điểm) + khuyến mãi chung; chọn nhanh khi đặt; hủy đơn được trả lại mã | `vouchers`, form đặt |
| **Thông báo** | Tự tạo khi đơn đổi trạng thái, có tin cập nhật, CTV được phân công/đích danh; chấm đỏ số chưa đọc | `notifications`, chuông ở mọi tab |
| **Đặt lặp lại** | Chọn thứ trong tuần + giờ; hệ thống tự tạo đơn cho 14 ngày tới, chạy lại mỗi giờ; bật/tắt lịch | `schedule-form`, tab Lặp lại |
| **Gói tháng** | Gói trả trước (tái khám 4 lượt, đi khám 4 lượt, trực ca 7 ngày) tiết kiệm 10–12%; trừ lượt khi đặt, hủy trả lại lượt | `packages`, tab Gói tháng |
| **Địa chỉ đã lưu** | Nhà, bến xe, sân bay… chọn nhanh làm điểm đón | `addresses`, form đặt |
| **Lịch sử giao dịch** | Thanh toán đơn, mua gói, phí hủy, tip | `transactions` |
| **Người hỗ trợ yêu thích / Đặt lại người cũ** | Ưu tiên người hỗ trợ lần trước khi "Đặt lại" | `favorites`, form đặt |
| **Danh sách chặn** | Khách chặn CTV: CTV không thấy, không nhận được đơn, quản trị không phân công được | `blocked`, chi tiết đơn |
| **Trở thành người hỗ trợ** | Form ứng tuyển + quy trình 6 bước; quản trị duyệt → tạo tài khoản CTV chờ kích hoạt | `become-helper`, `admin/applications` |
| **Tài khoản doanh nghiệp** | Form nhận tư vấn B2B (quy mô, nhu cầu) | `business`, `admin/applications` |
| **Phản hồi đánh giá** | Quản trị phản hồi công khai dưới đánh giá của khách | chi tiết đơn, hồ sơ CTV |

> **Lưu ý pháp lý về "ví":** app **không** giữ số dư tiền của khách (giữ tiền hộ/ví điện tử cần giấy phép của Ngân hàng Nhà nước). Thanh toán qua tiền mặt, chuyển khoản hoặc ví điện tử được cấp phép; "điểm An Tâm" chỉ là điểm thưởng, không quy đổi thành tiền mặt.

### Có từ v0.1

### Khách hàng
- Đăng nhập OTP; màn hình **đồng ý điều khoản & xử lý dữ liệu** (tách riêng từng mục, không tích sẵn).
- Trang chủ: dịch vụ chia theo **trước / trong / sau điều trị**, đơn đang diễn ra, nút gọi tổng đài.
- Chi tiết dịch vụ: bao gồm / **không bao gồm** (ranh giới phi y tế), phụ phí.
- Hồ sơ người bệnh: quan hệ, năm sinh, khả năng đi lại, lưu ý chăm sóc (chỉ lưu khi đã đồng ý dữ liệu sức khỏe), **xác nhận đồng ý khi đặt hộ**.
- Đặt dịch vụ: chọn bệnh viện, người bệnh, ngày (14 ngày tới), giờ, thời lượng, điểm hẹn, ghi chú, chọn người hỗ trợ yêu thích, phương thức thanh toán, mã ưu đãi; **báo giá trực tiếp** từ máy chủ.
- Theo dõi đơn: thanh tiến trình 5 bước, nhật ký cập nhật, thông tin người hỗ trợ (huy hiệu xác minh, đánh giá), tự cập nhật 10 giây/lần.
- Nhắn tin trong đơn (có câu trả lời nhanh), hủy đơn theo chính sách phí, đánh giá + thẻ + tip + thêm yêu thích, gửi khiếu nại.
- Tài khoản: sửa thông tin, bật/tắt đồng ý, **tải về dữ liệu cá nhân**, **xóa tài khoản**, chính sách.

### Cộng tác viên
- Danh sách đơn mới (lọc theo bệnh viện đăng ký, đơn khách chọn đích danh), **chỉ thấy tuổi ước lượng và khả năng đi lại** trước khi nhận.
- Nhận đơn (chống 2 người nhận cùng lúc, chống trùng lịch), cập nhật: đang đến → check-in → hoàn thành; gửi cập nhật tiến trình cho người nhà; gọi khách; nhắn tin.
- Thu nhập hôm nay / 7 ngày / tháng / tổng, kể cả tip; điểm đánh giá, cấp bậc.
- Hồ sơ: bật/tắt nhận đơn, chọn bệnh viện hoạt động, giới thiệu bản thân, quy tắc ứng xử.

### Quản trị / Điều phối
- Tổng quan KPI: đơn mới, chờ ghép, đang thực hiện, CTV trực tuyến, GMV, doanh thu nền tảng, tỉ lệ hủy, điểm đánh giá, tỉ lệ khách quay lại, khiếu nại mở, CTV chờ duyệt.
- Danh sách đơn theo trạng thái; mở đơn để **phân công CTV**, cập nhật thanh toán, hủy.
- Quản lý CTV: tạo hồ sơ, đánh dấu đã xác minh lý lịch tư pháp / khám sức khỏe, đổi cấp bậc, kích hoạt (**bị chặn nếu chưa xác minh đủ**), tạm khóa.
- Xử lý khiếu nại: nhận xử lý, phản hồi, đóng.

### Quy tắc nghiệp vụ (theo CLAUDE.md và lộ trình)
| Quy tắc | Giá trị hiện tại | Sửa ở |
|---|---|---|
| Phí nền tảng | 22% giá trị đơn trước ưu đãi (ưu đãi do nền tảng chịu) | `server/src/pricing.ts` |
| Phụ phí | Ca đêm 20:00–05:59 +20% · Cuối tuần +10% · Đặt gấp < 3 giờ +15% | `pricing.ts` |
| Đặt trước tối thiểu | 60 phút | `pricing.ts` |
| Phí hủy | Chưa có người nhận hoặc ≥ 6 giờ: 0% · 2–6 giờ: 20% · < 2 giờ: 50% | `pricing.ts` |
| Giá dịch vụ | Theo bảng giá giả định CLAUDE.md mục 6.2 | `server/src/seed.ts` (sau này: trang quản trị) |
| Mã ưu đãi mẫu | `CHAOBAN` (30% đơn đầu, tối đa 100.000đ), `ANTAM10` | `seed.ts` |

---

## 4. Tuân thủ pháp lý đã cài đặt trong app

| Yêu cầu (xem 02_SanPham mục 6) | Cách app xử lý |
|---|---|
| Đồng ý rõ ràng, tách theo mục đích | Màn hình đồng ý riêng; lưu lịch sử đồng ý kèm phiên bản chính sách (bảng `consents`) |
| Dữ liệu sức khỏe là dữ liệu nhạy cảm | Chỉ lưu lưu ý chăm sóc khi người dùng bật "xử lý dữ liệu sức khỏe"; CTV chỉ xem khi **đang phụ trách đơn**, mất quyền xem khi đơn kết thúc |
| Đặt hộ | Bắt buộc xác nhận người bệnh/người đại diện đã đồng ý trước khi đặt |
| Quyền của chủ thể dữ liệu | Tải về dữ liệu (`GET /me/export`), rút lại đồng ý, xóa tài khoản (ẩn danh hóa, giữ đơn cho kế toán) |
| Phạm vi phi y tế, không làm "cò" | Thông báo phạm vi ở đăng nhập, trang chủ, chi tiết dịch vụ; mục "không bao gồm" từng dịch vụ; quy tắc ứng xử CTV |
| Minh bạch giá, chính sách hủy | Báo giá chi tiết từng dòng trước khi đặt; chính sách hủy hiển thị khi hủy |
| Giải quyết khiếu nại | Kênh khiếu nại trong app, trạng thái xử lý, phản hồi |
| Quy trình CTV 7 bước | Không thể kích hoạt CTV khi chưa xác minh lý lịch tư pháp và sức khỏe |
| Nhật ký thao tác | Bảng `audit_logs` ghi đăng nhập, đặt/hủy đơn, phân công, duyệt CTV… |
| Bảo mật cơ bản | Token ký HMAC, so sánh an toàn thời gian, khóa OTP sau 5 lần sai, giới hạn gửi OTP, giới hạn dung lượng request, header bảo mật |

> ⚠️ Đây là các cơ chế kỹ thuật hỗ trợ tuân thủ, **không thay thế** việc luật sư rà soát, đăng ký/thông báo với Bộ Công Thương và hồ sơ đánh giá tác động xử lý dữ liệu.

---

## 5. Cách chạy thử trên máy

Yêu cầu: **Node.js 24 trở lên** (đã thử với Node 26).

**Bước 1 — Chạy API** (cửa sổ thứ nhất):
```powershell
cd "03_KyThuat/src/server"; npm install; npm start
```
API chạy ở `http://localhost:4000/api`. Lần đầu tự tạo dữ liệu mẫu trong `server/data/app.db`. Muốn làm sạch dữ liệu: `npm run seed`.

**Bước 2 — Chạy app** (cửa sổ thứ hai):
```powershell
cd "03_KyThuat/src/mobile"; npm install; npx expo start
```
- Nhấn `w` để mở bản **web** trên trình duyệt.
- Trên **điện thoại thật**: cài app **Expo Go**, quét mã QR. Điện thoại và máy tính cùng mạng Wi-Fi, và đặt địa chỉ API bằng IP máy tính:
  ```powershell
  $env:EXPO_PUBLIC_API_URL = "http://<IP-máy-tính>:4000/api"; npx expo start
  ```

**Tài khoản thử nghiệm** (môi trường phát triển hiển thị mã OTP ngay trên màn hình):
| Vai trò | Số điện thoại |
|---|---|
| Quản trị | 0900000001 |
| Khách hàng | 0900000002 (hoặc bất kỳ số mới nào → tự tạo tài khoản khách) |
| CTV đã kích hoạt | 0900000011, 0900000012 |
| CTV chờ duyệt | 0900000013 |

**Kiểm thử tự động API:**
```powershell
cd "03_KyThuat/src/server"; npm test
```

---

## 6. Kết quả kiểm thử (2026-11-29)
- **v0.3:** kiểm thử tự động API **10/10 kịch bản đạt** (thêm 4: điểm sao hiệu chỉnh và hạng, loại đánh giá "do bệnh viện", trừ điểm vi phạm; đánh giá mở rộng, câu an toàn tạo khiếu nại, giải trình, quản trị loại đánh giá; cửa sổ ưu tiên theo hạng, đơn đơn giản cho CTV mới, đơn gấp, báo nghỉ muộn; thưởng theo mốc, trần 25%, trần quỹ 10%, công tắc). Typecheck app sạch. Chạy thử web: màn Điểm uy tín & hạng của CTV, thông báo hạng ở tab Đơn mới, màn Xếp hạng & thưởng của quản trị; không lỗi console. **Chưa chạy thử trên giao diện** màn Đánh giá mới và nút Báo nghỉ (đã kiểm bằng kiểm thử API).
- **v0.2:** kiểm thử tự động API **6/6 kịch bản đạt** (thêm: tích điểm, đổi ưu đãi, mã cá nhân dùng 1 lần và được trả lại khi hủy, thông báo, giao dịch; gói tháng trừ/trả lượt; lịch lặp lại sinh đơn; địa chỉ; chặn CTV; ứng tuyển CTV → duyệt thành tài khoản CTV; tài khoản doanh nghiệp). Typecheck sạch, build web thành công. Chạy thử trên trình duyệt khung điện thoại: Trang chủ, Hoạt động, Tài khoản, Ưu đãi, Gói tháng, "Đặt lại" điền sẵn thông tin và chọn mã ưu đãi.
- v0.1: kiểm thử tự động API **3/3 kịch bản đạt** (luồng đầy đủ đặt → nhận → thực hiện → hoàn thành → đánh giá; hủy đơn, phân quyền, quản trị, xuất/xóa dữ liệu; khóa OTP).
- Typecheck TypeScript app: không lỗi. Build web production (`expo export`): thành công.
- Chạy thử trên trình duyệt (khung điện thoại 375×812): đăng nhập OTP → đồng ý → tạo hồ sơ người bệnh → đặt đơn → CTV nhận đơn (thông tin bị ẩn trước khi nhận) → đang đến → check-in → gửi cập nhật → hoàn thành → bảng KPI quản trị tính đúng GMV và doanh thu 22%.
- **Chưa thử** trên iOS/Android thật hoặc máy ảo (cần Expo Go hoặc EAS build).

---

## 7. Những việc còn lại trước khi ra mắt thật

| Hạng mục | Việc cần làm | Ưu tiên |
|---|---|---|
| SMS OTP | Kết nối nhà cung cấp SMS/Zalo ZNS (hiện chỉ hiển thị mã ở môi trường thử) | Bắt buộc |
| Máy chủ | Thuê máy chủ, HTTPS, PostgreSQL, sao lưu hằng ngày; đặt `NODE_ENV=production`, `AUTH_SECRET`, `CORS_ORIGIN` | Bắt buộc |
| Thanh toán | Tích hợp VietQR/cổng thanh toán, ví điện tử; đối soát; hóa đơn điện tử; xác nhận thanh toán gói tháng | Bắt buộc |
| Điểm thưởng & khuyến mãi | Rà soát thể lệ chương trình khách hàng thân thiết và khuyến mại theo quy định thương mại | Bắt buộc |
| Thông báo đẩy | Expo Notifications: đơn mới cho CTV, trạng thái đơn cho khách | Cao |
| Check-in thật | GPS + ảnh tại bệnh viện (expo-location, expo-image-picker), lưu ảnh an toàn | Cao |
| Phát hành | EAS Build, tài khoản Apple Developer & Google Play (tên công ty), chính sách quyền riêng tư công khai | Bắt buộc |
| Pháp lý | Đăng ký/thông báo TMĐT với cơ quan quản lý; luật sư duyệt điều khoản; hồ sơ đánh giá tác động dữ liệu | Bắt buộc |
| Quản trị | Sửa giá, dịch vụ, bệnh viện, mã ưu đãi trên trang quản trị; xuất báo cáo | Trung bình |
| Đa ngôn ngữ | Tiếng Anh cho Việt kiều, người nước ngoài | Trung bình |
| Gói tháng & B2B | Gói tái khám định kỳ, tài khoản doanh nghiệp chi trả | Trung bình |
| Bảo mật | Kiểm thử xâm nhập, giới hạn tần suất toàn hệ thống, giám sát lỗi | Cao |
| Thời gian thực | Thay cơ chế tự tải lại định kỳ bằng WebSocket khi số đơn lớn | Thấp |

## Lịch sử phiên bản
| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v0.3 | 2026-11-29 | Đánh giá CTV mở rộng, điểm uy tín, 5 hạng, ưu tiên nhận đơn theo hạng, báo nghỉ, thưởng doanh số có trần lợi nhuận, màn quản trị xếp hạng; v0.2 chuyển vào _versions/ |
| v0.2.1 | 2026-11-29 | Nâng cấp giao diện: bảng màu thương hiệu (xanh ngọc + cam đào), font Be Vietnam Pro, biểu tượng vector thay emoji, bóng đổ, đầu trang chuyển màu; xem 06_Marketing/06_NhanDienThuongHieu |
| v0.2 | 2026-11-29 | Thêm 15 tính năng kiểu app đặt dịch vụ (điểm & hạng, ưu đãi, thông báo, lặp lại, gói tháng, địa chỉ, chặn, ứng tuyển, doanh nghiệp…), thiết kế lại Trang chủ/Hoạt động/Tài khoản |
| v0.1 | 2026-11-29 | Bản đầu: MVP 3 vai trò, API + app đa nền tảng, kiểm thử tự động và chạy thử web |
