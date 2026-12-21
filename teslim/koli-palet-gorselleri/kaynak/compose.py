import json, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

D = '/tmp/claude-0/s/063606834060/scratchpad/koli/'
FD = '/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
fB = lambda n: ImageFont.truetype(FD + 'Bold.ttf', n)
fS = lambda n: ImageFont.truetype(FD + 'SemiBold.ttf', n)
fR = lambda n: ImageFont.truetype(FD + 'Regular.ttf', n)
NAVY = (11, 22, 60); COB = (22, 56, 196); GREY = (96, 104, 124)
LOGO = Image.open('/tmp/claude-0/s/063606834060/scratchpad/d3/promo/logo_c.png').convert('RGBA')

def logo(img, x, y, h):
    l = LOGO.resize((int(LOGO.width * h / LOGO.height), h), Image.LANCZOS)
    img.alpha_composite(l, (x, y))

def text_block(d, x, y, lines):
    for font, col, txt, gap in lines:
        d.text((x, y), txt, font=font, fill=col)
        y += font.size + gap
    return y

def dim(d, p, q, label, off, side_c, font):
    p, q = np.array(p), np.array(q)
    v = q - p; n = np.array([-v[1], v[0]]); n /= np.linalg.norm(n)
    mid = (p + q) / 2
    if np.dot(n, mid - np.array(side_c)) < 0: n = -n
    P, Q = p + n * off, q + n * off
    col = (40, 52, 84)
    d.line([tuple(p + n * 14), tuple(p + n * (off + 12))], fill=col + (150,), width=2)
    d.line([tuple(q + n * 14), tuple(q + n * (off + 12))], fill=col + (150,), width=2)
    d.line([tuple(P), tuple(Q)], fill=col, width=3)
    u = v / np.linalg.norm(v)
    for E, s in ((P, 1), (Q, -1)):
        a = E; b1 = E + s * u * 18 + n * 8; b2 = E + s * u * 18 - n * 8
        d.polygon([tuple(a), tuple(b1), tuple(b2)], fill=col)
    M = (P + Q) / 2 + n * 38
    bb = d.textbbox((0, 0), label, font=font)
    w, h = bb[2] - bb[0], bb[3] - bb[1]
    d.rounded_rectangle([M[0] - w / 2 - 18, M[1] - h / 2 - 14, M[0] + w / 2 + 18, M[1] + h / 2 + 18], 14, fill=(255, 255, 255, 235))
    d.text((M[0] - w / 2, M[1] - h / 2 - bb[1] + 2), label, font=font, fill=NAVY)

FOOT = 'Türkiye\'nin her yerine anlaşmalı kargo ile gönderim.'

def make(scene, title, sub, info, suf='', foot=None):
    src = Image.open(D + 'out/' + scene + suf + '.png').convert('RGBA')
    a = np.array(src).astype(np.float32)
    rgb = a[..., :3]; lum = rgb @ np.array([0.299, 0.587, 0.114])
    rgb = lum[..., None] + (rgb - lum[..., None]) * 0.84
    rgb[..., 1] *= 1.012; rgb[..., 2] *= 1.0
    rgb = np.clip(rgb * 0.97 + 255 * 0.03 * (lum[..., None] > 235), 0, 255)
    a[..., :3] = rgb
    src = Image.fromarray(a.astype(np.uint8), 'RGBA')
    W, H = src.size
    # clean version
    src.convert('RGB').save(D + 'son/' + scene + suf + '_temiz.jpg', quality=95)
    FH = int(H * 0.26)
    arr = np.array(src)
    floor = tuple(int(v) for v in arr[-6:, :, :3].reshape(-1, 3).mean(0)) + (255,)
    img = Image.new('RGBA', (W, H + FH), floor)
    img.alpha_composite(src, (0, 0))
    # soften seam
    g = Image.new('RGBA', (W, 60), floor)
    mask = Image.linear_gradient('L').resize((W, 60))
    img.paste(g, (0, H - 60), mask)
    d = ImageDraw.Draw(img, 'RGBA')
    pad = int(W * 0.06)
    logo(img, pad, pad, int(H * 0.05))
    if scene == 'tek':
        A = json.load(open(D + 'out/tek.json'))
        c = np.mean([A[k] for k in A], axis=0)
        f = fB(46)
        dim(d, A['a'], A['b'], '60 cm', 70, c, f)
        dim(d, A['b'], A['c'], '40 cm', 70, c, f)
        dim(d, A['c'], A['f'], '20 cm', 60, c, f)
    y = H + FH - pad - int(H * 0.19)
    text_block(d, pad, y, [(fB(int(H * 0.06)), NAVY, title, 8), (fS(int(H * 0.028)), COB, sub, 22), (fR(int(H * 0.022)), GREY, info, 10), (fR(int(H * 0.022)), GREY, foot or FOOT, 0)])
    img.convert('RGB').save(D + 'son/' + scene + suf + '_bilgili.jpg', quality=95)

PF = 'Yurt dışı siparişlerde paletli sevkiyat.'
import os; os.makedirs(D + 'son', exist_ok=True)
for suf in ('', '_bant'):
    make('tek', 'Standart koli', '20 × 40 × 60 cm', 'Tüm ürünlerde aynı koli · yaklaşık 10 kg (oshibori ~14 kg)', suf)
    make('p13', '5.200 adet', '13 koli · palet', 'Rulo ıslak havlu (koli içi 400 adet) · koli 20 × 40 × 60 cm · ~10 kg', suf, PF)
    make('p25', '10.000 adet', '25 koli · palet', 'Rulo ıslak havlu (koli içi 400 adet) · koli 20 × 40 × 60 cm · ~10 kg', suf, PF)
    make('p36', 'Tam palet', '36 koli · tam palet', 'Yükseklik yaklaşık 195 cm: 180 cm koli + 15 cm palet', suf, PF)
print('ok')

# ---- ürün bazlı tam palet kartları (yurt dışı) ----
URUNLER = [
    ('rulo-25x30', 'Rulo ıslak havlu 25 × 30 cm', 400, 10),
    ('rulo-30x30', 'Rulo ıslak havlu 30 × 30 cm', 400, 10),
    ('rulo-30x35', 'Rulo ıslak havlu 30 × 35 cm', 400, 10),
    ('rulo-25x25', 'Rulo ıslak havlu 25 × 25 cm', 500, 10),
    ('katli-20x25', 'Katlı ıslak havlu 20 × 25 cm', 625, 10),
    ('mendil-7x12', 'Islak mendil 7 × 12 cm', 1000, 10),
    ('oshibori', 'Oshibori 22,5 × 24,5 cm', 250, 14),
]
tr = lambda n: f'{n:,}'.replace(',', '.')
os.makedirs(D + 'son/urunler', exist_ok=True)
for suf in ('', '_bant'):
    for key, name, per, kg in URUNLER:
        make('p36', tr(per * 36) + ' adet', name + ' · tam palet',
             f'36 koli × {tr(per)} adet · koli başı ~{kg} kg · toplam ~{tr(36 * kg)} kg', suf,
             'Yurt dışı sevkiyat · palet yüksekliği ~195 cm (180 cm koli + 15 cm palet)')
        os.replace(D + 'son/p36' + suf + '_bilgili.jpg', D + f'son/urunler/{key}{suf}.jpg')
    make('p36', 'Tam palet', '36 koli · tam palet', 'Yükseklik yaklaşık 195 cm: 180 cm koli + 15 cm palet', suf, PF)

# ---- özet tablo ----
W, H = 1600, 2000
_t = np.array(Image.open(D + 'son/p36_bant_temiz.jpg'))
BG = tuple(int(v) for v in _t[5:40, 5:40].reshape(-1, 3).mean(0)) + (255,)
img = Image.new('RGBA', (W, H), BG); d = ImageDraw.Draw(img, 'RGBA')
pad = 96
logo(img, pad, pad, 90)
d.text((pad, 250), 'Yurt dışı palet bilgisi', font=fB(96), fill=NAVY)
d.text((pad, 370), '1 palet = 36 koli · koli 20 × 40 × 60 cm · yükseklik ~195 cm', font=fS(40), fill=COB)
cols = [pad, 820, 1080, 1340]
y = 500
for i, h in enumerate(('Ürün', 'Koli içi', '1 palet', 'Ağırlık')):
    d.text((cols[i], y), h, font=fS(34), fill=GREY)
y += 64
d.line([(pad, y), (W - pad, y)], fill=(200, 204, 214), width=2)
for key, name, per, kg in URUNLER:
    y += 28
    d.text((cols[0], y), name, font=fS(38), fill=NAVY)
    d.text((cols[1], y), tr(per), font=fR(38), fill=NAVY)
    d.text((cols[2], y), tr(per * 36), font=fB(40), fill=COB)
    d.text((cols[3], y), f'~{tr(36 * kg)} kg', font=fR(38), fill=NAVY)
    y += 70
    d.line([(pad, y), (W - pad, y)], fill=(222, 225, 232), width=2)
thumb = Image.open(D + 'son/p36_bant_temiz.jpg').convert('RGBA')
thumb = thumb.crop((260, 200, 1340, 1800)).resize((405, 600), Image.LANCZOS)
img.alpha_composite(thumb, (W - pad - 405, H - 600 - 30))
d.text((pad, H - 330), 'Değerler yaklaşıktır.', font=fR(32), fill=GREY)
d.text((pad, H - 285), 'Ağırlık: koliler toplamı, palet hariç.', font=fR(32), fill=GREY)
d.text((pad, H - 240), 'Türkiye içi gönderim: anlaşmalı kargo.', font=fR(32), fill=GREY)
img.convert('RGB').save(D + 'son/yurtdisi_palet_tablosu.jpg', quality=95)
print('urunler ok')
