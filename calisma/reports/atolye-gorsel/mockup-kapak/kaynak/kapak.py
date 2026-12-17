# -*- coding: utf-8 -*-
"""Atölye kapağı: mockup şablonlarından 5 tasarım (1680x860)."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from kit import *

W, H = 1680, 860
T = sablon('bm12-front')
MAVI, KOYU, BUZ, TURUNCU, YESIL = (22, 56, 196), (11, 34, 134), (201, 240, 255), (232, 106, 40), (16, 128, 67)
L = {b: Image.open(S + 'lg_%s.png' % b) for b in
     ('doubletree', 'hilton', 'movenpick', 'hyatt', 'fourseasons', 'sheraton', 'swissotel', 'marriott')}


def paket(renk=None, logo=None, gen=0.42, beyaz_logo=False, sab=T):
    p = sab if renk is None else renkle(sab, renk)
    if logo is not None:
        lg = L[logo] if isinstance(logo, str) else logo
        p = bas(p, lg, gen, renk=(255, 255, 255) if beyaz_logo else None)
    return p


def kaydet(im, ad):
    im = gren(im, 2.2).convert('RGB')
    im.save(S + ad + '.png')
    im.save(S + ad + '.webp', quality=88)


# ---------- 1. Renk yelpazesi ----------
def t1():
    c = dolgu(W, H, (24, 62, 200), (9, 28, 112))
    c = Image.alpha_composite(c, isik_lekesi(W, H, 840, 300, 600, (120, 200, 255), .25))
    seri = [(paket(TURUNCU, 'movenpick', beyaz_logo=True), -32),
            (paket(BUZ, 'fourseasons'), -16),
            (paket(None, 'hilton'), 0),
            (paket(YESIL, 'sheraton', beyaz_logo=True), 16),
            (paket((255, 196, 60), 'doubletree'), 32)]
    sira = [0, 4, 1, 3, 2]
    piv = (840, 1060)
    for i in sira:
        p, a = seri[i]
        r = 640
        rad = np.radians(a)
        mx, my = piv[0] + r * np.sin(rad) * 1.0, piv[1] - r * np.cos(rad)
        c = yerlestir(c, p, 600, (mx, my), aci=-a, golge_guc=1.1, golge_renk=(5, 12, 50))
    return c


# ---------- 2. Renkli kaideler ----------
def kaide(c, x, y, gen, yuk, renk):
    d = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(d)
    ry = gen * 0.16
    r = np.array(renk, float)
    # gövde: yatay gölgeli dolgu
    for i in range(int(gen)):
        t = i / gen
        k = 0.72 + 0.38 * np.sin(np.pi * (t * 0.9 + 0.05)) ** 0.8
        col = tuple(int(min(255, v * k)) for v in r) + (255,)
        g.line([(x - gen / 2 + i, y), (x - gen / 2 + i, y + yuk)], fill=col)
    for i in range(int(gen)):
        t = i / gen
        k = 0.72 + 0.38 * np.sin(np.pi * (t * 0.9 + 0.05)) ** 0.8
        col = tuple(int(min(255, v * k)) for v in r) + (255,)
        yy = ry * np.sqrt(max(0, 1 - (2 * t - 1) ** 2))
        g.line([(x - gen / 2 + i, y + yuk), (x - gen / 2 + i, y + yuk + yy)], fill=col)
    ust = tuple(int(min(255, v * 1.12 + 18)) for v in r) + (255,)
    g.ellipse([x - gen / 2, y - ry, x + gen / 2, y + ry], fill=ust)
    sh = Image.new('L', (W, H), 0)
    ImageDraw.Draw(sh).ellipse([x - gen * .62, y + yuk - ry * .2, x + gen * .75, y + yuk + ry * 1.6], fill=110)
    sh = sh.filter(ImageFilter.GaussianBlur(28))
    s = Image.new('RGBA', (W, H), (10, 30, 90, 0)); s.putalpha(sh)
    c = Image.alpha_composite(c, s)
    return Image.alpha_composite(c, d), ry


def t2():
    c = dolgu(W, H, (214, 240, 255), (160, 214, 250))
    c = Image.alpha_composite(c, isik_lekesi(W, H, 1250, 120, 420, (255, 214, 170), .55))
    # zemin çizgisi
    zem = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(zem).rectangle([0, 690, W, H], fill=(150, 205, 242, 255))
    zem = zem.filter(ImageFilter.GaussianBlur(30))
    c = Image.alpha_composite(c, zem)
    yer = [(500, 470, 300, 200, TURUNCU, paket(None, 'movenpick')),
           (840, 400, 320, 270, MAVI, paket(BUZ, 'hilton')),
           (1180, 510, 300, 160, (255, 255, 255), paket(KOYU, 'swissotel', beyaz_logo=True))]
    for x, y, gen, yuk, renk, p in yer:
        c, ry = kaide(c, x, y, gen, yuk, renk)
        # paket kaidenin üstünde hafif eğik, havada
        c = yerlestir(c, p, gen * 1.12, (x, y - 85), aci=0, golge_guc=0.9, golge_renk=(20, 40, 90))
    return c


# ---------- 3. Boştan logolu pakete ----------
def t3():
    c = dolgu(W, H, (238, 246, 255), (18, 52, 190), yon='yatay')
    a = np.asarray(c).astype(float)
    xs = np.linspace(0, 1, W)[None, :, None]
    m = 1 / (1 + np.exp(-(xs - .5) * 9))
    a[..., :3] = np.array([196, 232, 255]) * (1 - m) + np.array([20, 54, 192]) * m
    c = Image.fromarray(a.astype(np.uint8), 'RGBA')
    c = yerlestir(c, paket(), 560, (380, 430), aci=6, golge_guc=1.0)
    c = yerlestir(c, paket(None, 'hilton', gen=.42), 640, (1270, 430), aci=-4, golge_guc=1.2, golge_renk=(5, 15, 60))
    # ok: kesikli kavis + logo kartı
    d = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(d)
    pts = [(640 + t * 380, 430 - 120 * np.sin(np.pi * t)) for t in np.linspace(0, 1, 60)]
    for i in range(0, len(pts) - 1, 2):
        g.line([pts[i], pts[i + 1]], fill=(232, 106, 40, 255), width=9)
    ex, ey = pts[-1]
    g.polygon([(ex + 26, ey + 4), (ex - 8, ey - 22), (ex - 4, ey + 22)], fill=(232, 106, 40, 255))
    c = Image.alpha_composite(c, d)
    # logo kartı (yuvarlak köşeli, saydam değil — beyaz kart değil, buz mavisi)
    kart = Image.new('RGBA', (250, 130), (0, 0, 0, 0))
    ImageDraw.Draw(kart).rounded_rectangle([0, 0, 249, 129], 26, fill=(255, 255, 255, 255))
    lg = L['hilton']; r = 190 / lg.width
    lg = lg.resize((int(lg.width * r), int(lg.height * r)), Image.LANCZOS)
    kart.alpha_composite(lg, ((250 - lg.width) // 2, (130 - lg.height) // 2))
    c = yerlestir(c, kart, 250, (830, 250), aci=-6, golge_guc=.7)
    return c


# ---------- 4. Atölye ekranı ----------
def t4():
    c = dolgu(W, H, (20, 58, 198), (10, 30, 120))
    a = np.asarray(c).copy()
    # nokta ızgarası (tasarım tuvali)
    for y in range(20, H, 40):
        for x in range(20, W, 40):
            a[y - 1:y + 2, x - 1:x + 2, :3] = np.minimum(255, a[y - 1:y + 2, x - 1:x + 2, :3].astype(int) + 45)
    c = Image.fromarray(a, 'RGBA')
    c = Image.alpha_composite(c, isik_lekesi(W, H, 840, 430, 520, (140, 200, 255), .35))
    gen = 900
    c = yerlestir(c, paket(None, 'doubletree', gen=.44), gen, (840, 430), golge_guc=1.2, golge_renk=(3, 10, 45))
    d = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(d)
    # seçim kutusu
    x0, y0, x1, y1 = 840 - 215, 430 - 62, 840 + 215, 430 + 62
    for x in range(x0, x1, 22):
        g.line([(x, y0), (min(x + 12, x1), y0)], fill=(232, 106, 40, 255), width=4)
        g.line([(x, y1), (min(x + 12, x1), y1)], fill=(232, 106, 40, 255), width=4)
    for y in range(y0, y1, 22):
        g.line([(x0, y), (x0, min(y + 12, y1))], fill=(232, 106, 40, 255), width=4)
        g.line([(x1, y), (x1, min(y + 12, y1))], fill=(232, 106, 40, 255), width=4)
    for (hx, hy) in ((x0, y0), (x1, y0), (x0, y1), (x1, y1)):
        g.rounded_rectangle([hx - 11, hy - 11, hx + 11, hy + 11], 4, fill=(255, 255, 255, 255), outline=(232, 106, 40, 255), width=4)
    c = Image.alpha_composite(c, d)
    # renk paleti hapı
    hap = Image.new('RGBA', (470, 96), (0, 0, 0, 0))
    hg = ImageDraw.Draw(hap)
    hg.rounded_rectangle([0, 0, 469, 95], 48, fill=(255, 255, 255, 240))
    for i, col in enumerate([(255, 255, 255), MAVI, KOYU, BUZ, TURUNCU, YESIL]):
        cx = 58 + i * 71
        hg.ellipse([cx - 26, 22, cx + 26, 74], fill=col + (255,), outline=(200, 210, 225, 255), width=3)
        if i == 0:
            hg.ellipse([cx - 33, 15, cx + 33, 81], outline=(232, 106, 40, 255), width=5)
    c = yerlestir(c, hap, 470, (840, 760), golge_guc=.6, golge_renk=(3, 10, 45))
    # yan logo çipleri
    for i, (b, x, y, a_) in enumerate((('hilton', 250, 210, 8), ('movenpick', 1430, 240, -7), ('sheraton', 1400, 620, 6), ('fourseasons', 280, 640, -5))):
        k = Image.new('RGBA', (230, 120), (0, 0, 0, 0))
        ImageDraw.Draw(k).rounded_rectangle([0, 0, 229, 119], 24, fill=(255, 255, 255, 255))
        lg = L[b]; r = min(170 / lg.width, 80 / lg.height)
        lg = lg.resize((int(lg.width * r), int(lg.height * r)), Image.LANCZOS)
        k.alpha_composite(lg, ((230 - lg.width) // 2, (120 - lg.height) // 2))
        c = yerlestir(c, k, 230, (x, y), aci=a_, golge_guc=.7, golge_renk=(3, 10, 45))
    return c


# ---------- 5. Paket duvarı ----------
def t5():
    buyuk = Image.new('RGBA', (2600, 1700), (0, 0, 0, 0))
    bg = dolgu(2600, 1700, (24, 64, 204), (12, 34, 140))
    buyuk = Image.alpha_composite(buyuk, bg)
    renkler = [None, MAVI, BUZ, None, KOYU, TURUNCU, None, BUZ]
    logolar = ['hilton', 'sheraton', 'fourseasons', 'movenpick', 'doubletree', 'swissotel', 'hyatt', 'hilton']
    i = 0
    for sat in range(7):
        for sut in range(6):
            x = 200 + sut * 460 + (230 if sat % 2 else 0)
            y = 140 + sat * 230
            r = renkler[i % len(renkler)]
            lg = logolar[(i * 3) % len(logolar)]
            bl = r in (MAVI, KOYU, TURUNCU)
            buyuk = yerlestir(buyuk, paket(r, lg, beyaz_logo=bl), 420, (x, y), golge_guc=.8, golge_renk=(3, 10, 45))
            i += 1
    buyuk = buyuk.rotate(-14, resample=Image.BICUBIC)
    c = buyuk.crop(((2600 - W) // 2, (1700 - H) // 2, (2600 - W) // 2 + W, (1700 - H) // 2 + H))
    # karartma + merkez sahne
    v = dolgu(W, H, (8, 24, 100), (8, 24, 100))
    y, x = np.mgrid[0:H, 0:W]
    d = np.sqrt(((x - 840) / 900) ** 2 + ((y - 430) / 520) ** 2)
    al = np.clip(.35 + .4 * d, 0, .8)
    va = np.asarray(v).copy(); va[..., 3] = (al * 255).astype(np.uint8)
    c = Image.alpha_composite(c, Image.fromarray(va, 'RGBA'))
    c = Image.alpha_composite(c, isik_lekesi(W, H, 840, 470, 420, (140, 200, 255), .30))
    c = yerlestir(c, paket(None, 'hilton', gen=.42), 820, (840, 430), aci=-4, golge_guc=1.5, golge_renk=(0, 5, 30))
    return c


if __name__ == '__main__':
    for ad in sys.argv[1:] or ['t1', 't2', 't3', 't4', 't5']:
        kaydet(globals()[ad](), 'k_' + ad)
        print(ad)
