# -*- coding: utf-8 -*-
"""Üç adım kapağı, geliştirilmiş: dört ürün, büyük yazılar, adımlar sırayla canlanır."""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw
from anlat import (bos, kart, golgeli, ortala_yaz, logo_kes, yukle_ikon, F, ON, pak,
                   MAVI, KOYU, TURUNCU, YESIL)
from temiz import hazir, koy, golge, gren
from dokunus import gecis3
from kit import S, sablon

W, H = 1680, 860
CX = [300, 840, 1380]
KW, KH, KY = 470, 640, 452          # kart genişlik/yükseklik/merkez y
SOLUK = (196, 206, 224)
BASLIK = ['Ürünü seçin', 'Logonuzu yükleyin', 'Fiyatı görün']
URUN = [('bm12-front', 'Rulo'), ('bm545-front', 'Katlı'), ('bm21-front-beyaz', 'Islak mendil'), ('osh-paket-bos', 'Oshibori')]


def zemin():
    c = gecis3((206, 238, 250), (240, 246, 255), (255, 232, 214), aci=0)
    for i in range(3):
        c = golgeli(c, kart(KW, KH, 44), (CX[i], KY), .55)
    d = ImageDraw.Draw(c)
    # adımlar arası kesikli bağ
    for x0 in (CX[0] + KW // 2 + 8, CX[1] + KW // 2 + 8):
        for k in range(3):
            d.ellipse([x0 + k * 18, KY - 6, x0 + k * 18 + 12, KY + 6], fill=(150, 168, 200, 255))
    # 1. kart: 2x2 ürün ızgarası (boş şablonlar) + etiketler
    for j, (ad, et) in enumerate(URUN):
        x = CX[0] - 105 + (j % 2) * 210
        y = 290 + (j // 2) * 190
        t = sablon(ad)
        r = 180 / t.width
        c = golgeli(c, t.resize((180, int(t.height * r)), Image.LANCZOS), (x, y), .45)
        d = ImageDraw.Draw(c)
        ortala_yaz(d, x, y + 52, et, F(28, 'blinker-600-latin'), (70, 85, 110, 255))
    return c


def yazilar(c, aktif):
    d = ImageDraw.Draw(c)
    for i in range(3):
        on = aktif is None or aktif >= i
        renk = TURUNCU if on else SOLUK
        d.ellipse([CX[i] - 46, KY - KH // 2 - 46, CX[i] + 46, KY - KH // 2 + 46], fill=renk + (255,))
        ortala_yaz(d, CX[i], KY - KH // 2 - 36, str(i + 1), F(66), (255, 255, 255, 255))
        ortala_yaz(d, CX[i], KY + KH // 2 - 104, BASLIK[i], F(58), (KOYU if on else (150, 162, 185)) + (255,))
    return c


def secim(c, j, a=1.0):
    """1. kartta seçili ürünün turuncu çerçevesi."""
    x = CX[0] - 105 + (j % 2) * 210
    y = 290 + (j // 2) * 190
    k = bos()
    ImageDraw.Draw(k).rounded_rectangle([x - 100, y - 70, x + 100, y + 86], 20, outline=TURUNCU + (int(255 * a),), width=7)
    return Image.alpha_composite(c, k)


def dosya(i, a=1.0, dy=0):
    dk = kart(330, 250, 24, (244, 248, 255, 255))
    dd = ImageDraw.Draw(dk)
    dd.rounded_rectangle([0, 0, 329, 249], 24, outline=(190, 205, 230, 255), width=4)
    if i == 6:
        for x in range(20, 310, 22):
            dd.line([(x, 20), (x + 11, 20)], fill=(160, 175, 200, 255), width=3)
            dd.line([(x, 229), (x + 11, 229)], fill=(160, 175, 200, 255), width=3)
        yukle_ikon(dd, 165, 105, 40, (150, 165, 190, 255))
    else:
        lg = logo_kes(ON[i], 270)
        dk.alpha_composite(lg, ((330 - lg.width) // 2, (190 - lg.height) // 2 + 6))
        ortala_yaz(dd, 165, 196, 'logo.png', F(32, 'blinker-600-latin'), (90, 105, 130, 255))
    if a < 1:
        dk.putalpha(dk.getchannel('A').point(lambda v: int(v * a)))
    return dk


def adim2(c, i, ilerleme, gorun):
    """Dosya kartı yukarıdan iner, altında yükleme çubuğu dolar."""
    if gorun <= 0:
        d = ImageDraw.Draw(c)
        yukle_ikon(d, CX[1], 330, 46, SOLUK + (255,))
        return c
    e = gorun * gorun * (3 - 2 * gorun)
    c = golgeli(c, dosya(i, e), (CX[1], 330 - 60 * (1 - e)), .5 * e)
    d = ImageDraw.Draw(c)
    x0, x1, y = CX[1] - 170, CX[1] + 170, 510
    d.rounded_rectangle([x0, y - 12, x1, y + 12], 12, fill=(226, 233, 246, 255))
    if ilerleme > 0:
        d.rounded_rectangle([x0, y - 12, x0 + (x1 - x0) * ilerleme, y + 12], 12, fill=MAVI + (255,))
    return c


def adim3(c, i, gorun, rozet):
    if gorun <= 0:
        p = sablon('bm12-front')
        k = koy(bos(), p, 380, (CX[2], 340), 0)[1]
        k.putalpha(k.getchannel('A').point(lambda v: int(v * .35)))
        return Image.alpha_composite(c, k)
    e = gorun * gorun * (3 - 2 * gorun)
    c = koy(c, pak(i), 380 * (.92 + .08 * e), (CX[2], 340), .9 * e)[0] if e >= 1 else _solgun(c, i, e)
    if rozet > 0 and i != 6:
        s = .6 + .4 * min(1, rozet * 1.4)
        rz = kart(330, 84, 42, YESIL + (255,))
        rd = ImageDraw.Draw(rz)
        rd.line([(34, 43), (50, 59), (78, 27)], fill=(255, 255, 255, 255), width=9)
        from bes5 import yaz
        yaz(rd, (96, 12), 'Teklif hazır', F(48), (255, 255, 255, 255))
        rz = rz.resize((int(330 * s), int(84 * s)), Image.LANCZOS)
        rz.putalpha(rz.getchannel('A').point(lambda v: int(v * min(1, rozet * 1.5))))
        c = golgeli(c, rz, (CX[2], 510), .45)
    return c


def _solgun(c, i, e):
    k = koy(bos(), pak(i), 380 * (.92 + .08 * e), (CX[2], 340), 0)[1]
    g = golge(k.getchannel('A'), 380 / 1282 * .8 * 1.6, (25, 35, 55), .9 * e)
    k.putalpha(k.getchannel('A').point(lambda v: int(v * e)))
    return Image.alpha_composite(Image.alpha_composite(c, g), k)


def kare(Z, i, t, urun):
    """t: 0..1 bir marka döngüsü içindeki zaman."""
    c = Z.copy()
    # zaman çizelgesi
    a1 = min(1, t / .12)                          # 1. adım: seçim çerçevesi
    g2 = float(np.clip((t - .22) / .12, 0, 1))           # 2. adım: dosya iner
    p2 = float(np.clip((t - .32) / .16, 0, 1))           # yükleme çubuğu
    g3 = float(np.clip((t - .52) / .12, 0, 1))           # 3. adım: paket
    r3 = float(np.clip((t - .64) / .08, 0, 1))           # rozet
    aktif = 0 if t < .22 else (1 if t < .52 else 2)
    urun = 3 if t < .07 else (1 if t < .14 else 0)   # çerçeve ürünler arasında gezer, Rulo'da durur
    c = secim(c, urun, 1.0)
    c = adim2(c, i, p2, g2)
    c = adim3(c, i, g3, r3)
    return yazilar(c, aktif)


if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else S + 'ua'
    os.makedirs(OUT, exist_ok=True)
    Z = zemin()
    n = 0
    KARE = 120                                    # marka başına 4.8 sn
    for i in range(7):
        urun = [0, 1, 2, 3, 0, 1, 0][i]
        for f in range(KARE if i < 6 else 150):
            t = f / KARE
            im = kare(Z, i, min(t, 1), urun)
            if f >= KARE - 10 and i < 6:          # sonraki markaya yumuşak dönüş
                pass
            gren(im, 1.4).convert('RGB').resize((1120, 574), Image.LANCZOS).save('%s/%04d.jpg' % (OUT, n), quality=90)
            n += 1
    # durağan kareler (site için)
    kare(Z, 0, 1, 0).convert('RGB').save(S + 'ua_son.png')
    kare(Z, 6, 1, 0).convert('RGB').save(S + 'ua_logonuz.png')
    print(n)
