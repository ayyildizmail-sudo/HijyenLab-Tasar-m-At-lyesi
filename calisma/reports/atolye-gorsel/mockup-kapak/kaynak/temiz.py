# -*- coding: utf-8 -*-
"""Atölye kapağı: sitedeki hazır, temiz logolu paket mockup'ları olduğu gibi kullanılır (logo yeniden çizilmez)."""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
from kit import G, S, golge, gren, dolgu, isik_lekesi
from bes5 import logonuz_paket

W, H = 1680, 860
R = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/'


def hazir(ad):
    """Hazır mockup'ı yükler; referans görsellerindeki eski gölgeyi atar, paketi kırpar."""
    yollar = [G + 'logolu-islak-havlu-referans-%s.webp' % ad]
    for y in yollar:
        try:
            im = Image.open(y).convert('RGBA')
            break
        except FileNotFoundError:
            continue
    a = np.asarray(im).copy()
    if im.height > 160:  # referans: altında gölge var
        govde = a[..., 3] >= 250
        govde = nd.binary_fill_holes(govde)
        kenar = nd.binary_dilation(govde, iterations=1)
        a[..., 3] = np.where(govde, 255, np.where(kenar, a[..., 3], 0))
    im = Image.fromarray(a, 'RGBA')
    return im.crop(im.getbbox())


ON = ['hilton', 'sheraton', 'movenpick', 'doubletree', 'fourseasons', 'swissotel']
DUVAR = ['hilton', 'sheraton', 'movenpick', 'doubletree', 'fourseasons', 'swissotel', 'rixos', 'divan',
         'marriott', 'hyatt', 'mandarin', 'rixos', 'hilton', 'lacivert', 'sahan', 'garson-sukru']

ZEMIN = {
    'A': dict(ust=(26, 66, 210), alt=(12, 34, 140)),      # şimdiki: maviden laciverde
    'B': dict(ust=(30, 70, 214), alt=(22, 56, 196)),      # sitenin mavisi (#1638c4), lacivert yok
    'C': dict(ust=(84, 140, 240), alt=(56, 110, 228)),    # açık mavi
    'D': dict(ust=(240, 122, 62), alt=(226, 96, 38)),     # sitenin turuncusu #e8692c
    'E': dict(ust=(222, 88, 140), alt=(206, 62, 116)),    # sitenin pembesi #d6457a
    'F': dict(ust=(40, 186, 198), alt=(20, 156, 172)),    # turkuaz (Aqua Splash)
    'G': dict(ust=(22, 56, 196), alt=(214, 69, 122), yon='yatay'),  # maviden pembeye
}


def koy(t, p, gen, xy, guc=1.0, renk=(0, 8, 40)):
    r = gen / p.width
    p = p.resize((int(p.width * r), int(p.height * r)), Image.LANCZOS)
    k = Image.new('RGBA', t.size, (0, 0, 0, 0))
    k.paste(p, (int(xy[0] - p.width / 2), int(xy[1] - p.height / 2)))
    if guc:
        t = Image.alpha_composite(t, golge(k.getchannel('A'), gen / 1282 * 0.8 * 1.6, renk, guc))
    return Image.alpha_composite(t, k), k


def duvar(ust, alt, yon='dikey'):
    BW, BH = 2600, 1700
    b = dolgu(BW, BH, ust, alt, yon)
    i = 0
    for sat in range(9):
        for sut in range(8):
            x = 120 + sut * 400 + (200 if sat % 2 else 0)
            y = 90 + sat * 190
            b, _ = koy(b, hazir(DUVAR[(i * 5 + sat * 3) % len(DUVAR)]), 330, (x, y), .8)
            i += 1
    b = b.rotate(-14, resample=Image.BICUBIC)
    c = b.crop(((BW - W) // 2, (BH - H) // 2, (BW - W) // 2 + W, (BH - H) // 2 + H))
    c = c.filter(ImageFilter.GaussianBlur(2.2))
    # arka duvar zemin rengine doğru hafifçe geri çekilir (öndeki paket öne çıksın), köşe karartması yok
    perde = dolgu(W, H, ust, alt, yon)
    perde.putalpha(int(255 * .45))
    c = Image.alpha_composite(c, perde)
    return c


def uret(v):
    z = duvar(**ZEMIN[v])
    gen = 720
    k0 = koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), hazir('hilton'), gen, (840, 430), 0)[1]
    z = Image.alpha_composite(z, golge(k0.getchannel('A'), gen / 1282 * 0.8 * 1.6, (0, 5, 30), 1.4))
    z = gren(z, 2.0)
    kat = []
    for ad in ON + ['logonuz']:
        p = logonuz_paket('Logonuz burada') if ad == 'logonuz' else hazir(ad)
        kat.append(koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), p, gen, (840, 430), 0)[1])
    return z, kat


if __name__ == '__main__':
    for v in sys.argv[1:] or ['A', 'B', 'C']:
        z, kat = uret(v)
        z.save(S + 'tz_%s.png' % v)
        for i, k in enumerate(kat):
            k.save(S + 'tk_%d.png' % i)
        print(v)
