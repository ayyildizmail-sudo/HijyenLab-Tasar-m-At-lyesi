# -*- coding: utf-8 -*-
"""Atölye kapağı, yeni üç fikir. Logolar sitedeki hazır mockup'lardan olduğu gibi."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from temiz import hazir, koy, golge, gren, logonuz_paket
from dokunus import gecis3
from kit import S

W, H = 1680, 860
MAVI, KOYU, BUZ, TURUNCU, TURKUAZ, PEMBE = (22, 56, 196), (11, 34, 134), (201, 240, 255), (232, 105, 44), (28, 172, 186), (214, 69, 122)


def bos():
    return Image.new('RGBA', (W, H), (0, 0, 0, 0))


def blob(c, cx, cy, r, renk, a, bulan=90):
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).ellipse([cx - r, cy - r, cx + r, cy + r], fill=int(255 * a))
    m = m.filter(ImageFilter.GaussianBlur(bulan))
    k = Image.new('RGBA', (W, H), renk + (0,)); k.putalpha(m)
    return Image.alpha_composite(c, k)


# ---------- K1: Sahne — yumuşak renk lekeleri, tek büyük paket, parlak zemin yansıması ----------
def k1_zemin():
    c = gecis3((214, 236, 255), (236, 244, 255), (255, 232, 214), aci=0)
    c = blob(c, 360, 260, 260, TURKUAZ, .55, 120)
    c = blob(c, 1340, 220, 240, TURUNCU, .45, 120)
    c = blob(c, 1180, 700, 220, PEMBE, .30, 120)
    c = blob(c, 520, 720, 240, MAVI, .30, 120)
    # parlak zemin
    z = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(z).rectangle([0, 600, W, H], fill=(255, 255, 255, 110))
    z = z.filter(ImageFilter.GaussianBlur(40))
    return Image.alpha_composite(c, z)


def k1_paket(p):
    gen, xy = 760, (840, 400)
    k = koy(bos(), p, gen, xy, 0)[1]
    # yansıma
    bb = k.getbbox()
    ref = k.crop(bb).transpose(Image.FLIP_TOP_BOTTOM)
    a = np.asarray(ref).copy()
    g = np.linspace(.18, 0, int(a.shape[0] * .8)).tolist() + [0] * (a.shape[0] - int(a.shape[0] * .8)); g = np.array(g[:a.shape[0]])[:, None]
    a[..., 3] = (a[..., 3] * g).astype(np.uint8)
    ref = Image.fromarray(a, 'RGBA').filter(ImageFilter.GaussianBlur(2))
    r = bos(); r.paste(ref, (bb[0], bb[3] + 6))
    return Image.alpha_composite(r, k)


# ---------- K2: Düzenli ızgara, ortada boş yuva ----------
IZ = ['doubletree', 'hyatt', 'sheraton', 'movenpick', 'fourseasons', 'swissotel', 'rixos', 'mandarin']


def k2_zemin():
    c = gecis3(TURKUAZ, (60, 190, 205), MAVI, aci=-20)
    gen = 400
    xs = [840 - 2 * 450, 840 - 450, 840, 840 + 450, 840 + 2 * 450]
    ys = [430 - 250, 430, 430 + 250]
    i = 0
    for yi, y in enumerate(ys):
        for xi, x in enumerate(xs):
            if (yi, xi) == (1, 2):
                continue
            c, _ = koy(c, hazir(IZ[i % len(IZ)] if i < len(IZ) else ['divan', 'lacivert', 'sahan', 'garson-sukru', 'novikov-cafe', 'arsavev', 'petrol-ofisi'][i - len(IZ)]), gen, (x, y), .9, (0, 20, 50))
            i += 1
    p = c.copy(); p.putalpha(0)
    perde = Image.new('RGBA', (W, H), (255, 255, 255, 0))
    return c


def k2_paket(p):
    return koy(bos(), p, 470, (840, 430), 0)[1]


# ---------- K3: Kart destesi — paketler kademeli dizilmiş, en öndeki değişir ----------
def k3_zemin():
    c = gecis3(MAVI, (90, 120, 230), PEMBE, aci=-25)
    c = blob(c, 1400, 160, 260, TURUNCU, .45, 130)
    arka = ['marriott', 'hyatt', 'rixos', 'mandarin', 'divan']
    for i, ad in enumerate(arka):
        x = 470 + i * 70
        y = 250 + i * 40
        k = koy(bos(), hazir(ad), 560, (x, y), 0)[1].rotate(8 - i * 2, resample=Image.BICUBIC, center=(x, y))
        c = Image.alpha_composite(c, golge(k.getchannel('A'), 560 / 1282 * .8 * 1.6, (0, 8, 40), .9))
        c = Image.alpha_composite(c, k)
    return c


def k3_paket(p):
    x, y = 470 + 5 * 70 + 80, 250 + 5 * 40 + 40
    return koy(bos(), p, 720, (x, y), 0)[1]


ON = ['hilton', 'sheraton', 'movenpick', 'doubletree', 'fourseasons', 'swissotel']


def kur(ad):
    zf, pf = {'k1': (k1_zemin, k1_paket), 'k2': (k2_zemin, k2_paket), 'k3': (k3_zemin, k3_paket)}[ad]
    z = zf()
    paketler = [hazir(a) for a in ON] + [logonuz_paket('Logonuz burada')]
    if ad == 'k2':
        paketler = [hazir(a) for a in ['hilton', 'marriott', 'barut', 'tui', 'maxx-royal', 'titanic']] + [logonuz_paket('Logonuz burada')]
    katlar = [pf(p) for p in paketler]
    a0 = katlar[0].getchannel('A')
    gen = (a0.getbbox()[2] - a0.getbbox()[0])
    z = Image.alpha_composite(z, golge(a0, gen / 1282 * .8 * 1.6, (10, 20, 50), 1.3))
    return gren(z, 2.0), katlar


if __name__ == '__main__':
    import sys
    for ad in sys.argv[1:] or ['k1', 'k2', 'k3']:
        z, k = kur(ad)
        z.save(S + 'y_%s_z.png' % ad)
        for i, x in enumerate(k):
            x.save(S + 'y_%s_%d.png' % (ad, i))
        Image.alpha_composite(z, k[0]).convert('RGB').save(S + 'y_%s.png' % ad)
        print(ad)
