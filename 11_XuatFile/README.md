# 11_XuatFile — Kho lưu trữ file xuất bản

Nơi lưu các file **xuất ra để gửi, in, trình bày** (PDF, Word, Excel, PowerPoint…) được tạo từ tài liệu gốc của dự án.

## Quy tắc
1. **Chỉ lưu khi có yêu cầu xuất file.** Thư mục này không chứa bản nháp hay file làm việc. Tài liệu gốc (`.md`, `.xlsx` đang chỉnh sửa…) vẫn nằm ở thư mục mục 00–10.
2. **Cấu trúc thư mục con trùng mã mục của file gốc.** File gốc ở `05_CongTacVien/` thì bản xuất nằm ở `11_XuatFile/05_CongTacVien/`.
3. **Tên file xuất = tên file gốc** (giữ nguyên mã mục, tên, phiên bản, ngày), chỉ đổi đuôi.
   Ví dụ: `01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md` → `11_XuatFile/01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.pdf`
   → Nhìn tên là biết bản xuất ứng với phiên bản nào của tài liệu gốc.
4. **Không sửa trực tiếp file xuất.** Muốn thay đổi → sửa file gốc, nâng phiên bản, rồi xuất lại.
5. **Bản xuất của phiên bản cũ được giữ lại**, không xóa (tên khác nhau theo phiên bản nên không bị ghi đè).
6. Mỗi lần xuất ghi **1 dòng vào Nhật ký xuất file** bên dưới.

## Cấu trúc
```
11_XuatFile/
├── README.md          ← quy tắc + nhật ký xuất file (file này)
├── _CongCu/           ← công cụ xuất file
│   └── xuat_pdf.py    ← chuyển .md sang PDF A4, hỗ trợ tiếng Việt
├── 00_QuanTri/
├── 01_ChienLuoc/
├── 02_SanPham/
├── 03_KyThuat/
├── 04_VanHanh/
├── 05_CongTacVien/
├── 06_Marketing/
├── 07_TaiChinh/
├── 08_PhapLy/
├── 09_DoiTac/
└── 10_BienBanHop/
```

## Cách tự xuất PDF
Yêu cầu: Python 3, thư viện `markdown`, Google Chrome hoặc Microsoft Edge.
```powershell
python -m pip install markdown
```
```powershell
python 11_XuatFile/_CongCu/xuat_pdf.py 01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md
```
Sau khi xuất, nhớ ghi nhật ký bên dưới.

## Nhật ký xuất file
Ghi mới nhất lên trên.

| Ngày xuất | File xuất | Định dạng | Từ file gốc | Người yêu cầu | Mục đích / Gửi cho |
|---|---|---|---|---|---|
| 2026-11-29 | [07_MoHinhHoaVonTinhGon_v0.1_20261129.pdf](07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.pdf) | PDF (A4, 7 trang) | [07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md](../07_TaiChinh/07_MoHinhHoaVonTinhGon_v0.1_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [06_NhanDienThuongHieu_v0.1_20261129.pdf](06_Marketing/06_NhanDienThuongHieu_v0.1_20261129.pdf) | PDF (A4, 3 trang) | [06_Marketing/06_NhanDienThuongHieu_v0.1_20261129.md](../06_Marketing/06_NhanDienThuongHieu_v0.1_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [03_HuongDanTrienKhai_v0.1_20261129.pdf](03_KyThuat/03_HuongDanTrienKhai_v0.1_20261129.pdf) | PDF (A4, 4 trang) | [03_KyThuat/03_HuongDanTrienKhai_v0.1_20261129.md](../03_KyThuat/03_HuongDanTrienKhai_v0.1_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [03_KienTrucUngDung_v0.2_20261129.pdf](03_KyThuat/03_KienTrucUngDung_v0.2_20261129.pdf) | PDF (A4, 7 trang) | [03_KyThuat/03_KienTrucUngDung_v0.2_20261129.md](../03_KyThuat/03_KienTrucUngDung_v0.2_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [02_BangGiaGoiCotLoi_v0.1_20261129.pdf](02_SanPham/02_BangGiaGoiCotLoi_v0.1_20261129.pdf) | PDF (A4, 7 trang) | [02_SanPham/02_BangGiaGoiCotLoi_v0.1_20261129.md](../02_SanPham/02_BangGiaGoiCotLoi_v0.1_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [02_DanhMucDichVu_v0.2_20261129.pdf](02_SanPham/02_DanhMucDichVu_v0.2_20261129.pdf) | PDF (A4, 10 trang) | [02_SanPham/02_DanhMucDichVu_v0.2_20261129.md](../02_SanPham/02_DanhMucDichVu_v0.2_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [02_DinhHuongWebsite_v1.0_20261129.pdf](02_SanPham/02_DinhHuongWebsite_v1.0_20261129.pdf) | PDF (A4, 12 trang) | [02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md](../02_SanPham/02_DinhHuongWebsite_v1.0_20261129.md) | Trưởng dự án | Lưu trữ, đọc lại |
| 2026-11-29 | [01_LoTrinhKhoiNghiep_v1.0_20261129.pdf](01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.pdf) | PDF (A4, 12 trang) | [01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md](../01_ChienLuoc/01_LoTrinhKhoiNghiep_v1.0_20261129.md) | Trưởng dự án | Đọc/in tham khảo |
