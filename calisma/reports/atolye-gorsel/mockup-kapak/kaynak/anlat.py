# -*- coding: utf-8 -*-
"""Atölyenin ne yaptığını anlatan kapaklar. Paketler sitedeki hazır mockup'lar, olduğu gibi."""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from temiz import hazir, koy, golge, gren, logonuz_paket
from dokunus import gecis3
from bes5 import font, yaz, uzunluk
from kit import S, sablon

W, H = 1680, 860
MAVI, KOYU, TURUNCU, TURKUAZ, YESIL = (22, 56, 196), (11, 34, 134), (232, 105, 44), (28, 172, 186), (16, 128, 67)
ON = ['hilton', 'sheraton', 'movenpick', 'doubletree', 'fourseasons', 'swissotel']
F = lambda px, ad='blinker-700-latin': font(ad, px)


def bos():
    return Image.new('RGBA', (W, H), (0, 0, 0, 0))


def kart(w, h, r=34, renk=(255, 255, 255, 255)):
    k = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(k).rounded_rectangle([0, 0, w - 1, h - 1], r, fill=renk)
    return k


def golgeli(c, im, xy, guc=.7):
    k = bos(); k.paste(im, (int(xy[0] - im.width / 2), int(xy[1] - im.height / 2)), im)
    c = Image.alpha_composite(c, golge(k.getchannel('A'), im.width / 1282 * .8 * 1.4, (10, 25, 60), guc))
    return Image.alpha_composite(c, k)


def ortala_yaz(d, cx, y, metin, f, renk):
    yaz(d, (cx - uzunluk(metin, f) / 2, y), metin, f, renk)


def pak(i):
    return logonuz_paket('Logonuz burada') if i == 6 else hazir(ON[i])


def logo_kes(ad, gen):
    """Hazır mockup'taki logonun bulunduğu orta bölge (yeniden çizim yok, kırpma)."""
    p = hazir(ad)
    w, h = p.size
    k = p.crop((int(w * .2), int(h * .22), int(w * .8), int(h * .78)))
    a = np.asarray(k.convert('RGB')).astype(float)
    L = a.mean(-1); sat = a.max(-1) - a.min(-1)
    al = np.clip(np.maximum((228 - L) / 50, (sat - 18) / 30), 0, 1)
    o = np.dstack([a, al * 255]).astype(np.uint8)
    k = Image.fromarray(o, 'RGBA'); k = k.crop(k.getbbox())
    r = min(gen / k.width, gen * .5 / k.height)
    return k.resize((int(k.width * r), int(k.height * r)), Image.LANCZOS)


def yukle_ikon(d, cx, cy, s, renk):
    d.polygon([(cx, cy - s), (cx - s * .8, cy - s * .1), (cx + s * .8, cy - s * .1)], fill=renk)
    d.rectangle([cx - s * .25, cy - s * .15, cx + s * .25, cy + s * .55], fill=renk)
    d.rounded_rectangle([cx - s, cy + s * .7, cx + s, cy + s * .95], 6, fill=renk)


# ===== A: Üç adım =====
def A(aktif_logo=0, vurgu=None):
    c = gecis3((214, 240, 250), (238, 246, 255), (255, 236, 220), aci=0)
    cx = [330, 840, 1350]
    basliklar = ['Ürünü seçin', 'Logonuzu yükleyin', 'Paketiniz ve teklifiniz']
    for i in range(3):
        k = kart(420, 600, 40)
        c = golgeli(c, k, (cx[i], 440), .55)
    d = ImageDraw.Draw(c)
    for i in range(3):
        # numara
        d.ellipse([cx[i] - 38, 168, cx[i] + 38, 244], fill=(TURUNCU if (vurgu is None or vurgu == i) else (190, 200, 220)) + (255,))
        ortala_yaz(d, cx[i], 178, str(i + 1), F(56), (255, 255, 255, 255))
        ortala_yaz(d, cx[i], 640, basliklar[i], F(44), KOYU + (255,))
    # 1: üç boş ürün (şablonlar)
    for j, (ad, y) in enumerate((('bm12-front', 330), ('bm545-front', 440), ('bm15-front', 545))):
        t = sablon(ad)
        c = golgeli(c, t.resize((300, int(300 * t.height / t.width)), Image.LANCZOS), (cx[0], y), .5)
    d = ImageDraw.Draw(c)
    d.rounded_rectangle([cx[0] - 160, 380, cx[0] + 160, 500], 18, outline=TURUNCU + (255,), width=6)
    # 2: logo dosyası kartı
    dk = kart(280, 250, 22, (244, 248, 255, 255))
    dd = ImageDraw.Draw(dk)
    dd.rounded_rectangle([0, 0, 279, 249], 22, outline=(190, 205, 230, 255), width=4)
    if aktif_logo == 6:
        yukle_ikon(dd, 140, 90, 34, (150, 165, 190, 255))
    else:
        lg = logo_kes(ON[aktif_logo], 230)
        dk.alpha_composite(lg, ((280 - lg.width) // 2, (190 - lg.height) // 2))
    ortala_yaz(dd, 140, 198, 'logo.png', F(30, 'blinker-600-latin'), (90, 105, 130, 255))
    c = golgeli(c, dk, (cx[1], 380), .5)
    d = ImageDraw.Draw(c)
    yukle_ikon(d, cx[1], 560, 34, MAVI + (255,))
    # 3: paket + teklif rozeti
    c = koy(c, pak(aktif_logo), 330, (cx[2], 400), .8)[0]
    d = ImageDraw.Draw(c)
    rz = kart(300, 74, 37, YESIL + (255,))
    rd = ImageDraw.Draw(rz)
    rd.line([(30, 38), (44, 52), (70, 24)], fill=(255, 255, 255, 255), width=8)
    yaz(rd, (86, 12), 'Teklif hazır', F(40), (255, 255, 255, 255))
    c = golgeli(c, rz, (cx[2], 545), .5)
    # oklar
    d = ImageDraw.Draw(c)
    for x in (585, 1095):
        d.polygon([(x - 18, 420), (x + 18, 440), (x - 18, 460)], fill=(170, 185, 210, 255))
    return gren(c, 1.5)


# ===== C: Logo dosyasından pakete =====
def C(i=0, t=1.0):
    c = gecis3(TURKUAZ, (120, 200, 215), MAVI, aci=-10)
    d = ImageDraw.Draw(c)
    # dosya kartı
    dk = kart(400, 360, 30)
    dd = ImageDraw.Draw(dk)
    if i == 6:
        yukle_ikon(dd, 200, 130, 50, (150, 165, 190, 255))
    else:
        lg = logo_kes(ON[i], 330)
        dk.alpha_composite(lg, ((400 - lg.width) // 2, (270 - lg.height) // 2 + 10))
    dd.line([(30, 280), (370, 280)], fill=(225, 232, 245, 255), width=3)
    yaz(dd, (40, 296), 'logonuz.png', F(36, 'blinker-600-latin'), (80, 95, 120, 255))
    c = golgeli(c, dk.rotate(4, resample=Image.BICUBIC, expand=True), (380, 420), .8)
    # ok + yazı
    d = ImageDraw.Draw(c)
    for k in range(6):
        x = 640 + k * 34
        d.ellipse([x - 7, 413, x + 7, 427], fill=(255, 255, 255, 220))
    d.polygon([(860, 394), (906, 420), (860, 446)], fill=(255, 255, 255, 255))
    # paket
    c, _ = koy(c, pak(i), 640, (1250, 420), 1.2)
    return gren(c, 1.5)


# ===== D: Telefon ekranında atölye =====
def D(i=0):
    c = gecis3((255, 214, 186), (250, 236, 226), (204, 236, 246), aci=-20)
    # arka planda iki büyük paket (sağ-sol)
    c, _ = koy(c, hazir('hyatt'), 500, (330, 590), .8)
    c, _ = koy(c, hazir('rixos'), 500, (1350, 280), .8)
    # telefon
    tw, th = 430, 820
    ph = Image.new('RGBA', (tw, th), (0, 0, 0, 0))
    pd = ImageDraw.Draw(ph)
    pd.rounded_rectangle([0, 0, tw - 1, th - 1], 64, fill=(20, 26, 40, 255))
    pd.rounded_rectangle([14, 14, tw - 15, th - 15], 52, fill=(246, 249, 253, 255))
    pd.rounded_rectangle([tw / 2 - 60, 26, tw / 2 + 60, 50], 12, fill=(20, 26, 40, 255))
    # ekran: başlık, ürün çipleri, paket, düğme
    ortala_yaz(pd, tw / 2, 80, 'Tasarım Atölyesi', F(34), KOYU + (255,))
    cips = ['Rulo', 'Katlı', 'Islak mendil']
    x = 40
    for j, ci in enumerate(cips):
        f = F(24)
        w = uzunluk(ci, f) + 40
        pd.rounded_rectangle([x, 140, x + w, 186], 23, fill=(MAVI if j == 0 else (226, 233, 246)) + (255,))
        yaz(pd, (x + 20, 147), ci, f, (255, 255, 255, 255) if j == 0 else (60, 75, 100, 255))
        x += w + 10
    p = pak(i); r = 360 / p.width
    p = p.resize((360, int(p.height * r)), Image.LANCZOS)
    ph.alpha_composite(p, ((tw - 360) // 2, 250))
    pd.rounded_rectangle([46, 470, tw - 46, 540], 18, outline=(190, 205, 230, 255), width=3)
    yukle_ikon(pd, 100, 498, 18, MAVI + (255,))
    yaz(pd, (138, 484), 'Logonuzu yükleyin' if i == 6 else 'Logonuz yüklendi', F(28, 'blinker-600-latin'), (60, 75, 100, 255))
    pd.rounded_rectangle([46, 570, tw - 46, 650], 40, fill=TURUNCU + (255,))
    ortala_yaz(pd, tw / 2, 588, 'Teklifi görün', F(36), (255, 255, 255, 255))
    for j in range(3):
        pd.rounded_rectangle([46, 690 + j * 30, tw - 46 - j * 70, 706 + j * 30], 8, fill=(226, 233, 246, 255))
    c = golgeli(c, ph, (840, 430), 1.2)
    return gren(c, 1.5)


if __name__ == '__main__':
    for ad in sys.argv[1:] or ['A', 'C', 'D']:
        globals()[ad]().convert('RGB').save(S + 'an_%s.png' % ad)
        print(ad)
