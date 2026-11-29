"""Xuất file Markdown (.md) của dự án sang PDF khổ A4, hỗ trợ tiếng Việt.

Cách dùng (chạy từ thư mục gốc dự án):
    python 11_XuatFile/_CongCu/xuat_pdf.py <đường_dẫn_file.md>

Kết quả: 11_XuatFile/<mã mục>/<tên file gốc>.pdf
Yêu cầu: Python 3, thư viện `markdown` (pip install markdown), Google Chrome hoặc Microsoft Edge.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

try:
    import markdown
except ImportError:
    sys.exit("Thiếu thư viện markdown. Cài bằng lệnh: python -m pip install markdown")

GOC = Path(__file__).resolve().parents[2]
THU_MUC_XUAT = GOC / "11_XuatFile"

TRINH_DUYET = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]

CSS = """
@page { size: A4; margin: 16mm 14mm 18mm 14mm; }
body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; line-height: 1.5; color: #1f2328; }
h1 { font-size: 20pt; color: #0b5c6b; border-bottom: 3px solid #0b5c6b; padding-bottom: 6px; margin-top: 0; }
h2 { font-size: 15pt; color: #0b5c6b; border-bottom: 1px solid #cfd8dc; padding-bottom: 4px; margin-top: 22px; page-break-after: avoid; }
h3 { font-size: 12pt; color: #134e5e; margin-top: 16px; page-break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 8px 0 12px; font-size: 9.5pt; }
tr { page-break-inside: avoid; }
th { background: #e6f2f4; color: #0b3d47; text-align: left; }
th, td { border: 1px solid #c9d3d8; padding: 5px 7px; vertical-align: top; }
tr:nth-child(even) td { background: #fafcfc; }
blockquote { margin: 10px 0; padding: 8px 12px; background: #fff8e6; border-left: 4px solid #e0a800; color: #4a3b00; }
blockquote p { margin: 3px 0; }
code { font-family: Consolas, monospace; background: #f1f3f4; padding: 1px 4px; border-radius: 3px; font-size: 9pt; }
pre { background: #f6f8fa; padding: 8px; border-radius: 4px; }
ul, ol { padding-left: 22px; }
li { margin: 2px 0; }
a { color: #0b5c6b; text-decoration: none; }
hr { border: none; border-top: 1px solid #e0e0e0; margin: 16px 0; }
"""


def chuan_hoa(text: str) -> str:
    """Sửa khác biệt cú pháp giữa Markdown kiểu GitHub và thư viện markdown."""
    text = text.replace("[ ]", "☐").replace("[x]", "☑")
    muc = re.compile(r"^(\s*)([-*]|\d+\.)\s")
    out, truoc = [], ""
    for dong in text.split("\n"):
        m = muc.match(dong)
        if m:
            thut = len(m.group(1))
            if thut:  # danh sách con: thụt 2 → 4 khoảng trắng
                dong = " " * (thut * 2) + dong.lstrip()
            if truoc.strip() and not muc.match(truoc) and not truoc.startswith(" "):
                out.append("")  # cần dòng trống trước danh sách
        out.append(dong)
        truoc = dong
    for i in range(len(out) - 1):  # giữ xuống dòng trong khối trích dẫn
        if out[i].startswith(">") and out[i].strip() != ">" and out[i + 1].startswith(">") and out[i + 1].strip() != ">":
            out[i] += "  "
    return "\n".join(out)


def slug(value, sep):
    value = re.sub(r"[^\w\s-]", "", value.strip().lower())
    return re.sub(r"\s", "-", value)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    nguon = Path(sys.argv[1]).resolve()
    if nguon.suffix.lower() != ".md" or not nguon.exists():
        sys.exit(f"Không tìm thấy file .md: {nguon}")

    ma_muc = nguon.relative_to(GOC).parts[0] if len(nguon.relative_to(GOC).parts) > 1 else "_Chung"
    dich = THU_MUC_XUAT / ma_muc / (nguon.stem + ".pdf")
    dich.parent.mkdir(parents=True, exist_ok=True)

    than = markdown.markdown(
        chuan_hoa(nguon.read_text(encoding="utf-8")),
        extensions=["tables", "fenced_code", "sane_lists", "toc"],
        extension_configs={"toc": {"slugify": slug}},
    )
    html = f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>{nguon.stem}</title><style>{CSS}</style></head><body>{than}</body></html>'

    trinh_duyet = next((p for p in TRINH_DUYET if os.path.exists(p)), shutil.which("chrome") or shutil.which("msedge"))
    if not trinh_duyet:
        sys.exit("Không tìm thấy Chrome hoặc Edge.")

    with tempfile.TemporaryDirectory() as tmp:
        tep_html = Path(tmp) / "xuat.html"
        tep_html.write_text(html, encoding="utf-8")
        subprocess.run(
            [trinh_duyet, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
             f"--print-to-pdf={dich}", tep_html.as_uri()],
            check=True, capture_output=True,
        )
    print(f"Đã xuất: {dich.relative_to(GOC)}")


if __name__ == "__main__":
    main()
