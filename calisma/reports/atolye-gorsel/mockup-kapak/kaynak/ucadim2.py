# -*- coding: utf-8 -*-
"""Üç adım kapağı v2: başlıklar kartın üstünde renkli bantta, büyük ürünler, adımlar arası bağlantı düğmeleri.
Renk temaları: kobalt / renkli kartlar / turkuaz-kobalt."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from anlat import bos, kart, golgeli, ortala_yaz, logo_kes, yukle_ikon, F, ON, pak
from temiz import koy, golge, gren
from dokunus import gecis3
from bes5 import yaz, uzunluk
from kit import S, sablon, isik_lekesi
import dil
from dil import F, yaz, uzunluk, ortala_yaz, sigdir, RTL, M
from bes5 import logonuz_paket
import bes5
from temiz import hazir
from anlat import ON
from PIL import ImageFilter

W, H = 1680, 860
MAVI, KOYU, TURUNCU, TURKUAZ, YESIL = (22, 56, 196), (11, 34, 134), (232, 105, 44), (24, 160, 176), (16, 128, 67)
CX = [305, 840, 1375]
KW, KH, KY = 480, 620, 440
BANT = 124
BASLIK = M['adim']
URUN = list(zip(['bm12-front', 'bm545-front', 'bm21-front-beyaz', 'osh-paket-bos'], M['urun']))
SX = CX[::-1] if RTL else CX   # adım i'nin kart merkezi (Arapçada sağdan sola)
YONU = -1 if RTL else 1

TEMA = {
    'kobalt': dict(zemin=((30, 72, 214), (22, 56, 196), (12, 36, 150)), bant=[MAVI, MAVI, MAVI], bant_yazi=(255, 255, 255),
                   numara=[TURUNCU] * 3, numara_yazi=(255, 255, 255), bag=(255, 255, 255), bag_ok=MAVI),
    'renkli': dict(zemin=((222, 242, 250), (242, 247, 255), (255, 238, 226)), bant=[TURKUAZ, MAVI, TURUNCU], bant_yazi=(255, 255, 255),
                   numara=[(255, 255, 255)] * 3, numara_yazi=None, bag=(255, 255, 255), bag_ok=KOYU),
    'turkuaz': dict(zemin=((28, 176, 190), (40, 120, 210), (22, 56, 196)), bant=[(255, 255, 255)] * 3, bant_yazi=KOYU,
                    numara=[TURUNCU] * 3, numara_yazi=(255, 255, 255), bag=TURUNCU, bag_ok=(255, 255, 255)),
    'gece': dict(zemin=((11, 34, 134), (22, 56, 196), (24, 160, 176)), bant=[KOYU] * 3, bant_yazi=(255, 255, 255),
                 numara=[TURKUAZ] * 3, numara_yazi=(255, 255, 255), bag=TURKUAZ, bag_ok=(255, 255, 255)),
    'gunbatimi': dict(zemin=((240, 128, 52), (228, 92, 84), (206, 62, 122)), bant=[(255, 255, 255)] * 3, bant_yazi=KOYU,
                      numara=[MAVI] * 3, numara_yazi=(255, 255, 255), bag=(255, 255, 255), bag_ok=TURUNCU),
    'mor': dict(zemin=((22, 56, 196), (112, 64, 196), (214, 69, 122)), bant=[(255, 255, 255)] * 3, bant_yazi=KOYU,
                numara=[TURUNCU] * 3, numara_yazi=(255, 255, 255), bag=TURUNCU, bag_ok=(255, 255, 255)),
    'nane': dict(zemin=((150, 228, 214), (40, 172, 184), (18, 104, 160)), bant=[(255, 255, 255)] * 3, bant_yazi=KOYU,
                 numara=[TURUNCU] * 3, numara_yazi=(255, 255, 255), bag=TURUNCU, bag_ok=(255, 255, 255)),
    'nane1': dict(zemin=((150, 228, 214), (40, 172, 184), (18, 104, 160)), bant=[(16, 96, 150)] * 3, bant_yazi=(255, 255, 255),
                  numara=[TURUNCU] * 3, numara_yazi=(255, 255, 255), bag=TURUNCU, bag_ok=(255, 255, 255)),
    'nane2': dict(zemin=((150, 228, 214), (40, 172, 184), (18, 104, 160)), bant=[(22, 150, 168), (20, 118, 170), MAVI], bant_yazi=(255, 255, 255),
                  numara=[(255, 255, 255)] * 3, numara_yazi=None, bag=TURUNCU, bag_ok=(255, 255, 255)),
    'nane3': dict(zemin=((150, 228, 214), (40, 172, 184), (18, 104, 160)), bant=[(22, 150, 168), MAVI, TURUNCU], bant_yazi=(255, 255, 255),
                  numara=[(255, 255, 255)] * 3, numara_yazi=None, bag=(255, 255, 255), bag_ok=KOYU),
    'nane2c': dict(zemin=((150, 228, 214), (40, 172, 184), (18, 104, 160)), bant=[(22, 150, 168), (20, 118, 170), MAVI], bant_yazi=(255, 255, 255),
                   numara=[(255, 255, 255)] * 3, numara_yazi=None, bag=(255, 255, 255), bag_ok=None, cila=True),
}
SOLUK_BANT = (214, 222, 236)
BASLIK_F = min((sigdir(b, 50, KW - 118 - 26) for b in BASLIK), key=lambda s: s[1])


def urun_xy(j):
    return SX[0] + YONU * (-112 + (j % 2) * 224), KY - KH // 2 + BANT + 132 + (j // 2) * 196


def zemin(tm):
    T = TEMA[tm]
    c = gecis3(*T['zemin'], aci=-12)
    if T.get('cila'):
        c = Image.alpha_composite(c, isik_lekesi(W, H, 180, 60, 430, (255, 255, 255), .38))
        c = Image.alpha_composite(c, isik_lekesi(W, H, 1560, 830, 360, (120, 220, 230), .22))
        k = bos(); kd = ImageDraw.Draw(k)
        for (bx, by, br, ba) in [(70, 760, 120, 46), (1620, 110, 150, 40), (1080, 36, 60, 38), (560, 828, 70, 34), (1652, 520, 46, 40)]:
            kd.ellipse([bx - br, by - br, bx + br, by + br], outline=(255, 255, 255, ba), width=5)
            kd.ellipse([bx - br * .55, by - br * .62, bx - br * .25, by - br * .32], fill=(255, 255, 255, ba))
        c = Image.alpha_composite(c, k.filter(ImageFilter.GaussianBlur(1.2)))
    for i in range(3):
        if T.get('cila'):
            kk = bos(); kk.paste(kart(KW, KH, 40), (CX[i] - KW // 2, KY - KH // 2))
            c = Image.alpha_composite(c, golge(kk.getchannel('A'), KW / 1282 * .8 * 1.4, (6, 52, 78), .8))
            c = Image.alpha_composite(c, kk)
        else:
            c = golgeli(c, kart(KW, KH, 40), (CX[i], KY), .7)
    for j, (ad, et) in enumerate(URUN):
        x, y = urun_xy(j)
        t = sablon(ad)
        c = golgeli(c, t.resize((196, int(t.height * 196 / t.width)), Image.LANCZOS), (x, y), .45)
        d = ImageDraw.Draw(c)
        ortala_yaz(d, x, y + 56, et, sigdir(et, 32 if T.get('cila') else 30, 192, 'blinker-600-latin')[0], ((36, 58, 84, 255) if T.get('cila') else (70, 85, 110, 255)))
    return c


def bantlar(c, tm, aktif):
    T = TEMA[tm]
    d = ImageDraw.Draw(c)
    for i in range(3):
        on = aktif is None or aktif >= i
        x0, y0 = SX[i] - KW // 2, KY - KH // 2
        renk = T['bant'][i] if on else SOLUK_BANT
        if T.get('cila') and on:
            m = Image.new('L', (KW, BANT), 0); md = ImageDraw.Draw(m)
            md.rounded_rectangle([0, 0, KW - 1, BANT + 40], 40, fill=255)
            ust = tuple(int(v + (255 - v) * .16) for v in renk)
            g = np.linspace(0, 1, BANT)[:, None, None]
            arr = (np.array(ust)[None, None, :] * (1 - g) + np.array(renk)[None, None, :] * g) * np.ones((1, KW, 1))
            bi = Image.fromarray(arr.astype(np.uint8), 'RGB').convert('RGBA'); bi.putalpha(m)
            c.alpha_composite(bi, (x0, y0)); d = ImageDraw.Draw(c)
        else:
            d.rounded_rectangle([x0, y0, x0 + KW, y0 + BANT], 40, fill=renk + (255,))
            d.rectangle([x0, y0 + BANT - 40, x0 + KW, y0 + BANT], fill=renk + (255,))
        if T['bant'][i] == (255, 255, 255) and on:
            d.line([(x0 + 30, y0 + BANT), (x0 + KW - 30, y0 + BANT)], fill=(226, 232, 244, 255), width=3)
        # numara dairesi
        nr = T['numara'][i] if on else (255, 255, 255)
        nc = (x0 + KW - 64 if RTL else x0 + 64, y0 + BANT // 2)
        d.ellipse([nc[0] - 38, nc[1] - 38, nc[0] + 38, nc[1] + 38], fill=nr + (255,))
        ny = (T['numara_yazi'] or T['bant'][i]) if on else SOLUK_BANT
        ortala_yaz(d, nc[0], nc[1] - 32, str(i + 1), F(56), ny + (255,))
        by = T['bant_yazi'] if on else (255, 255, 255)
        f, px = BASLIK_F  # üç başlık aynı boyda: en uzunu sığacak ölçü (18.12.2026)
        tx = x0 + KW - 118 - uzunluk(BASLIK[i], f) if RTL else x0 + 118
        yaz(d, (tx, y0 + BANT // 2 - 32 * px / 50), BASLIK[i], f, by + (255,))
    # adımlar arası bağlantı düğmeleri
    for j, x in enumerate(((SX[0] + SX[1]) / 2, (SX[1] + SX[2]) / 2)):
        if T.get('cila'):
            k = bos(); ImageDraw.Draw(k).ellipse([x - 36, KY - 36, x + 36, KY + 36], fill=(255, 255, 255, 255))
            c = Image.alpha_composite(c, golge(k.getchannel('A'), .5, (6, 52, 78), .7)); c = Image.alpha_composite(c, k); d = ImageDraw.Draw(c)
            ok = T['bant'][j + 1] if (aktif is None or aktif > j) else SOLUK_BANT
            d.polygon([(x - 10 * YONU, KY - 17), (x + 15 * YONU, KY), (x - 10 * YONU, KY + 17)], fill=ok + (255,))
        else:
            d.ellipse([x - 34, KY - 34, x + 34, KY + 34], fill=T['bag'] + (255,))
            d.polygon([(x - 10 * YONU, KY - 16), (x + 14 * YONU, KY), (x - 10 * YONU, KY + 16)], fill=T['bag_ok'] + (255,))
    return c


def secim(c, j, cila=False):
    x, y = urun_xy(j)
    k = bos(); kd = ImageDraw.Draw(k)
    kd.rounded_rectangle([x - 106, y - 74, x + 106, y + 94], 22, outline=TURUNCU + (255,), width=7)
    if cila:
        bx, by = x + 100 * YONU, y - 68
        kd.ellipse([bx - 22, by - 22, bx + 22, by + 22], fill=TURUNCU + (255,))
        kd.line([(bx - 10, by + 1), (bx - 3, by + 9), (bx + 11, by - 8)], fill=(255, 255, 255, 255), width=6)
    return Image.alpha_composite(c, k)


def dosya(i, a=1.0):
    dk = kart(360, 270, 26, (244, 248, 255, 255))
    dd = ImageDraw.Draw(dk)
    dd.rounded_rectangle([0, 0, 359, 269], 26, outline=(190, 205, 230, 255), width=4)
    if i == 6:
        yukle_ikon(dd, 180, 110, 44, (150, 165, 190, 255))
        ortala_yaz(dd, 180, 205, '…', F(34, 'blinker-600-latin'), (120, 135, 160, 255))
    else:
        lg = logo_kes(ON[i], 290)
        dk.alpha_composite(lg, ((360 - lg.width) // 2, (205 - lg.height) // 2 + 6))
        ortala_yaz(dd, 180, 212, 'logo.png', F(34, 'blinker-600-latin'), (90, 105, 130, 255))
    if a < 1:
        dk.putalpha(dk.getchannel('A').point(lambda v: int(v * a)))
    return dk


Y2 = KY - KH // 2 + BANT + 212
def adim2(c, i, ilerleme, gorun, cila=False):
    if gorun <= 0:
        yukle_ikon(ImageDraw.Draw(c), CX[1], Y2, 50, (196, 206, 224, 255))
        return c
    e = gorun * gorun * (3 - 2 * gorun)
    c = golgeli(c, dosya(i, e), (CX[1], Y2 - 60 * (1 - e)), .5 * e)
    d = ImageDraw.Draw(c)
    x0, x1, y = CX[1] - 180, CX[1] + 180, Y2 + 200
    d.rounded_rectangle([x0, y - 13, x1, y + 13], 13, fill=(226, 233, 246, 255))
    if ilerleme > 0:
        if cila:
            bw = max(26, int((x1 - x0) * ilerleme))
            g = np.linspace(0, 1, x1 - x0)[None, :bw, None]
            arr = (np.array((24, 170, 184))[None, None, :] * (1 - g) + np.array(MAVI)[None, None, :] * g) * np.ones((26, 1, 1))
            bi = Image.fromarray(arr.astype(np.uint8), 'RGB').convert('RGBA')
            m = Image.new('L', (bw, 26), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, bw - 1, 25], 13, fill=255); bi.putalpha(m)
            if RTL:
                bi = bi.transpose(Image.FLIP_LEFT_RIGHT)
            c.alpha_composite(bi, (x1 - bw if RTL else x0, y - 13))
        else:
            d.rounded_rectangle([x0, y - 13, x0 + (x1 - x0) * ilerleme, y + 13], 13, fill=MAVI + (255,))
    return c


def pak(i):
    if i != 6:
        return hazir(ON[i])
    eski = (bes5.font, bes5.yaz, bes5.uzunluk)
    gen = bes5.T.width * .42 - 40
    bes5.font = lambda ad, px: sigdir(M['logonuz'], px, gen)[0]
    bes5.yaz, bes5.uzunluk = yaz, uzunluk
    try:
        return logonuz_paket(M['logonuz'])
    finally:
        bes5.font, bes5.yaz, bes5.uzunluk = eski


Y3 = KY - KH // 2 + BANT + 176
def adim3(c, i, gorun, rozet):
    if gorun <= 0:
        k = koy(bos(), sablon('bm12-front'), 410, (SX[2], Y3), 0)[1]
        k.putalpha(k.getchannel('A').point(lambda v: int(v * .35)))
        return Image.alpha_composite(c, k)
    e = gorun * gorun * (3 - 2 * gorun)
    k = koy(bos(), pak(i), 410 * (.92 + .08 * e), (SX[2], Y3), 0)[1]
    g = golge(k.getchannel('A'), 410 / 1282 * .8 * 1.6, (25, 35, 55), .9 * e)
    k.putalpha(k.getchannel('A').point(lambda v: int(v * e)))
    c = Image.alpha_composite(Image.alpha_composite(c, g), k)
    if rozet > 0 and i != 6:
        s = .6 + .4 * min(1, rozet * 1.4)
        fz, _ = sigdir(M['hazir'], 52, KW - 60 - 140)
        tw = uzunluk(M['hazir'], fz); bw_ = int(max(300, tw + 140))
        rz = kart(bw_, 90, 45, YESIL + (255,))
        rd = ImageDraw.Draw(rz)
        if RTL:
            rd.line([(bw_ - 82, 46), (bw_ - 65, 63), (bw_ - 36, 29)], fill=(255, 255, 255, 255), width=10)
            yaz(rd, (bw_ - 106 - tw, 13), M['hazir'], fz, (255, 255, 255, 255))
        else:
            rd.line([(36, 46), (53, 63), (82, 29)], fill=(255, 255, 255, 255), width=10)
            yaz(rd, (106, 13), M['hazir'], fz, (255, 255, 255, 255))
        rz = rz.resize((int(bw_ * s), int(90 * s)), Image.LANCZOS)
        rz.putalpha(rz.getchannel('A').point(lambda v: int(v * min(1, rozet * 1.5))))
        c = golgeli(c, rz, (SX[2], Y3 + 200), .45)
    return c


def kare(Z, tm, i, t):
    c = Z.copy()
    urun = 3 if t < .08 else (1 if t < .16 else 0)
    g2 = float(np.clip((t - .24) / .10, 0, 1))
    p2 = float(np.clip((t - .32) / .15, 0, 1))
    g3 = float(np.clip((t - .50) / .10, 0, 1))
    r3 = float(np.clip((t - .60) / .07, 0, 1))
    aktif = 0 if t < .24 else (1 if t < .50 else 2)
    cl = bool(TEMA[tm].get('cila'))
    c = secim(c, urun, cl)
    c = adim2(c, i, p2, g2, cl)
    c = adim3(c, i, g3, r3)
    return bantlar(c, tm, aktif)


if __name__ == '__main__':
    for tm in sys.argv[1:] or list(TEMA):
        Z = zemin(tm)
        kare(Z, tm, 0, 1).convert('RGB').save(S + 'u2_%s%s.png' % (tm, '' if dil.DIL == 'tr' else '_' + dil.DIL + ('_' + dil.YON if dil.DIL == 'ar' else '')))
        print(tm)
