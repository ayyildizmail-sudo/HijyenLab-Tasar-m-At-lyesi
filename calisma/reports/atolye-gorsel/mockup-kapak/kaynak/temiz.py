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
    'H': dict(ust=(22, 56, 196), alt=(28, 172, 186), yon='yatay'),  # maviden turkuaza
    'I': dict(ust=(28, 172, 186), alt=(232, 105, 44), yon='yatay'), # turkuazdan turuncuya
    'J': dict(ust=(22, 56, 196), alt=(232, 105, 44), yon='yatay'),  # maviden turuncuya
}


def koy(t, p, gen, xy, guc=1.0, renk=(0, 8, 40)):
    r = gen / p.width
    p = p.resize((int(p.width * r), int(p.height * r)), Image.LANCZOS)
    k = Image.new('RGBA', t.size, (0, 0, 0, 0))
    k.paste(p, (int(xy[0] - p.width / 2), int(xy[1] - p.height / 2)))
    if guc:
        t = Image.alpha_composite(t, golge(k.getchannel('A'), gen / 1282 * 0.8 * 1.6, renk, guc))
    return Image.alpha_composite(t, k), k


def _yuvalar(BW, BH, gen):
    """Kadrajda görünen yuvalar ve görünürlük oranları (döndürme + kırpma sonrası)."""
    y = []
    for sat in range(9):
        for sut in range(8):
            x, yy = 120 + sut * 400 + (200 if sat % 2 else 0), 90 + sat * 190
            m = Image.new('L', (BW, BH), 0)
            m.paste(255, (int(x - gen / 2), int(yy - gen * .23), int(x + gen / 2), int(yy + gen * .23)))
            m = m.rotate(-14).crop(((BW - W) // 2, (BH - H) // 2, (BW - W) // 2 + W, (BH - H) // 2 + H))
            gor = np.asarray(m).astype(bool).mean() * W * H / (gen * gen * .46)
            if gor > .02:
                y.append((gor, x, yy))
    return y


def duvar_logolari():
    """Öndeki 6 marka hariç tüm referanslar; açık paketler önce (ortaya), koyular kenara."""
    import glob
    ads = sorted(f.split('referans-')[1][:-5] for f in glob.glob(G + 'logolu-islak-havlu-referans-*.webp'))
    ads = [a for a in ads if a not in ON]
    def parlak(a):
        p = np.asarray(hazir(a)).astype(float); m = p[..., 3] > 250
        return p[m][:, :3].mean()
    return sorted(ads, key=parlak, reverse=True)


def duvar(ust, alt, yon='dikey'):
    BW, BH = 2600, 1700
    gen = 330
    b = dolgu(BW, BH, ust, alt, yon)
    yuv = sorted(_yuvalar(BW, BH, gen), reverse=True)        # en görünür yuva önce
    lg = duvar_logolari()
    assert len(lg) >= len(yuv), (len(lg), len(yuv))
    # aynı satırda yan yana benzer kalmasın diye sırayı karıştırmadan ver: en açık paket en görünür yuvaya
    for (gor, x, yy), ad in zip(yuv, lg):
        b, _ = koy(b, hazir(ad), gen, (x, yy), .8)
    global SON_DUVAR
    SON_DUVAR = [ad for _, ad in zip(yuv, lg)]
    b = b.rotate(-14, resample=Image.BICUBIC)
    c = b.crop(((BW - W) // 2, (BH - H) // 2, (BW - W) // 2 + W, (BH - H) // 2 + H))
    c = c.filter(ImageFilter.GaussianBlur(2.2))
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
