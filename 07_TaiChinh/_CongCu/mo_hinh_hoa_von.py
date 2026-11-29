"""Mô hình hoà vốn tinh gọn — TẤT CẢ số liệu là GIẢ ĐỊNH (chưa có số liệu thực).
Chạy: python 07_TaiChinh/_CongCu/mo_hinh_hoa_von.py
Đơn vị: nghìn đồng (k)."""

TAKE = 0.22          # hoa hồng nền tảng
PAY_FEE = 0.015      # phí cổng thanh toán (tính trên giá trị đơn)
VAR_REF = 8          # hoa hồng giới thiệu + khuyến mãi đơn đầu, bình quân/đơn
VAR_OPS = 5          # chi phí xử lý đơn (gọi điện, Zalo ZNS, SMS)
BONUS = 0.0          # quỹ thưởng CTV, tính bằng % biên đóng góp (chính sách đánh giá & thưởng)
VAT = 0.10           # thuế GTGT trên phần hoa hồng (thận trọng 10%; giá khách trả đã gồm thuế)

# dịch vụ: (giá khách trả, quỹ rủi ro/bảo hiểm CTV mỗi đơn)
SERVICES = {
    'Đi cùng khám 4 giờ': (300, 3),
    'Trực ca ngày 12 giờ': (525, 5),
    'Trực ca đêm 12 giờ': (600, 5),
}

def contrib(price, risk, take=TAKE):
    return (price * take / (1 + VAT) - price * PAY_FEE - risk - VAR_REF - VAR_OPS) * (1 - BONUS)

MIX = {'Đi cùng khám 4 giờ': 0.5, 'Trực ca ngày 12 giờ': 0.3, 'Trực ca đêm 12 giờ': 0.2}

def avg(mix=MIX, take=TAKE):
    gmv = sum(SERVICES[s][0] * w for s, w in mix.items())
    c = sum(contrib(*SERVICES[s], take=take) * w for s, w in mix.items())
    return gmv, c

# Bậc chi phí cố định/tháng (k) — chỉ lên bậc khi đơn vượt ngưỡng
STAGES = [  # (tên, ngưỡng đơn/tháng để lên bậc, chi phí cố định)
    ('A. Thủ công, nhà sáng lập tự điều phối', 0, 12_000),
    ('B. Thuê 1 điều phối + marketing tăng', 250, 32_000),
    ('C. Trả lương nhà sáng lập + CSKH', 900, 85_000),
]
def fixed_for(orders, thresholds=None):
    f = STAGES[0][2]
    for i, (_, th, cost) in enumerate(STAGES):
        if thresholds: th = thresholds[i]
        if orders >= th: f = cost
    return f

# Kỷ luật lên bậc: chỉ tăng chi phí cố định khi đơn ĐÃ vượt điểm hoà vốn của bậc mới
DISCIPLINED = (0, 520, 1380)

INITIAL = 55_000     # đầu tư ban đầu một lần (không gồm quỹ dự phòng)
RESERVE = 6 * 12_000 # quỹ dự phòng 6 tháng chi phí bậc A

BASE = [40, 70, 110, 150, 200, 260, 330, 400, 480, 560, 650, 750,
        840, 930, 1020, 1100, 1180, 1260, 1340, 1420, 1500, 1580, 1660, 1740]

def run(growth=1.0, take=TAKE, mix=MIX, b2b=0, b2b_from=4, thresholds=None):
    _, c = avg(mix, take)
    cum = -INITIAL
    first_profit = payback = None
    lowest = cum
    rows = []
    for m, o in enumerate(BASE, 1):
        o = round(o * growth)
        f = fixed_for(o, thresholds)
        p = o * c + (b2b if m >= b2b_from else 0) - f
        cum += p
        lowest = min(lowest, cum)
        if first_profit is None and p >= 0: first_profit = m
        if payback is None and cum >= 0: payback = m
        rows.append((m, o, f, round(p), round(cum)))
    return rows, first_profit, payback, round(lowest)

if __name__ == '__main__':
    print('Biên đóng góp từng dịch vụ (k/đơn):')
    for s, (p, r) in SERVICES.items():
        print(f'  {s}: giá {p}, hoa hồng {p*TAKE:.1f}, sau thuế {p*TAKE/(1+VAT):.1f}, biên {contrib(p, r):.1f}')
    gmv, c = avg()
    print(f'Cơ cấu cơ sở: giá TB {gmv:.1f}, biên TB {c:.1f}')
    for name, th, f in STAGES:
        print(f'  {name}: cố định {f}, hoà vốn {f/c:.0f} đơn/tháng ({f/c/30:.1f}/ngày)')
    print(f'So sánh: cố định 150.000 → {150000/c:.0f} đơn/tháng')
    print()
    for label, g in [('Thận trọng', 0.6), ('Cơ sở', 1.0), ('Khả quan', 1.4)]:
        rows, fp, pb, low = run(g, thresholds=DISCIPLINED)
        print(f'{label} (x{g}): có lãi tháng {fp}, hoàn vốn tháng {pb}, đáy tiền mặt {low}')
        if g == 1.0:
            for r in rows: print('   ', r)
    print('\nĐòn bẩy (kịch bản cơ sở):')
    def show(lbl, **kw):
        _, fp, pb, low = run(**kw)
        print(f'  {lbl}: có lãi tháng {fp}, hoàn vốn tháng {pb}, đáy {low}')
    show('Gốc (lên bậc sớm ở 250/900 đơn)')
    show('Kỷ luật lên bậc 520/1380 đơn', thresholds=DISCIPLINED)
    show('+ Hoa hồng 25%', thresholds=DISCIPLINED, take=0.25)
    show('+ Cơ cấu nghiêng ca trực 30/40/30', thresholds=DISCIPLINED, mix={'Đi cùng khám 4 giờ': 0.3, 'Trực ca ngày 12 giờ': 0.4, 'Trực ca đêm 12 giờ': 0.3})
    show('+ 1 hợp đồng B2B lãi gộp 8tr/tháng từ tháng 4', thresholds=DISCIPLINED, b2b=8000)
    show('Kỷ luật + kết hợp 3 đòn bẩy', thresholds=DISCIPLINED, take=0.25, mix={'Đi cùng khám 4 giờ': 0.3, 'Trực ca ngày 12 giờ': 0.4, 'Trực ca đêm 12 giờ': 0.3}, b2b=8000)
    _, c2 = avg({'Đi cùng khám 4 giờ': 0.3, 'Trực ca ngày 12 giờ': 0.4, 'Trực ca đêm 12 giờ': 0.3}, 0.25)
    print(f'  Biên TB khi kết hợp: {c2:.1f}; hoà vốn bậc A {12000/c2:.0f}, B {32000/c2:.0f}, C {85000/c2:.0f}')
    print(f'Tổng vốn cần chuẩn bị: {INITIAL + RESERVE}')
    print()
    print('Quỹ thưởng CTV (kỷ luật lên bậc):')
    for b in (0.08, 0.15):
        BONUS = b
        _, cb = avg()
        _, fp, pb, low = run(thresholds=DISCIPLINED)
        print(f'  Quỹ {b:.0%} biên: biên TB {cb:.1f}, hoà vốn bậc A {12000/cb:.0f} đơn, có lãi tháng {fp}, hoàn vốn tháng {pb}, đáy {low}')
    BONUS = 0.0
