# -*- coding: utf-8 -*-
"""Tasarım 5 (paket duvarı) geliştirilmiş hali + yazı seçenekleri."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from kit import *
from kapak import paket, MAVI, KOYU, BUZ, TURUNCU, YESIL, W, H, kaydet, T

CTA = (232, 106, 40)


def font(ad, px):
    return (ImageFont.truetype(S + ad + '.ttf', px), ImageFont.truetype(S + ad + '-ext.ttf', px))


def yaz(d, xy, metin, fnt, renk):
    """Latin + latin-ext alt kümelerinden harf harf yazar (Türkçe harfler ext'te)."""
    x, y = xy
    a, b = fnt
    ca = a.getbbox  # noqa
    from fontTools.ttLib import TTFont  # noqa
    for ch in metin:
        f = a if _var(a, ch) else b
        d.text((x, y), ch, font=f, fill=renk)
        x += f.getlength(ch)
    return x


_CM = {}


def _var(f, ch):
    yol = f.path
    if yol not in _CM:
        from fontTools.ttLib import TTFont
        _CM[yol] = set(TTFont(yol).getBestCmap())
    return ord(ch) in _CM[yol]


def uzunluk(metin, fnt):
    return sum((fnt[0] if _var(fnt[0], c) else fnt[1]).getlength(c) for c in metin)


def duvar(ust=(26, 66, 210), alt=(12, 34, 140), kenar=(6, 18, 80), kgüc=1.0):
    BW, BH = 2600, 1700
    b = dolgu(BW, BH, ust, alt)
    renkler = [None, MAVI, BUZ, KOYU, TURUNCU, None, YESIL, BUZ, (255, 196, 60), KOYU]
    logolar = ['hilton', 'sheraton', 'fourseasons', 'movenpick', 'doubletree', 'swissotel', 'hyatt', 'marriott']
    i = 0
    for sat in range(8):
        for sut in range(7):
            x = 150 + sut * 430 + (215 if sat % 2 else 0)
            y = 110 + sat * 215
            r = renkler[(i * 7 + sat) % len(renkler)]
            lg = logolar[(i * 5 + sat * 3) % len(logolar)]
            bl = r in (MAVI, KOYU, TURUNCU, YESIL)
            b = yerlestir(b, paket(r, lg, beyaz_logo=bl), 400, (x, y), golge_guc=.9, golge_renk=(3, 10, 45))
            i += 1
    b = b.rotate(-14, resample=Image.BICUBIC)
    c = b.crop(((BW - W) // 2, (BH - H) // 2, (BW - W) // 2 + W, (BH - H) // 2 + H))
    # derinlik: arka duvar hafif bulanık, renkler korunur, kenarlar koyulaşır
    c = c.filter(ImageFilter.GaussianBlur(2.2))
    y, x = np.mgrid[0:H, 0:W]
    d = np.sqrt(((x - 840) / 1000) ** 2 + ((y - 430) / 560) ** 2)
    al = np.clip((.18 + .55 * d ** 1.4) * kgüc, 0, .82)
    v = np.zeros((H, W, 4), np.uint8); v[..., 0], v[..., 1], v[..., 2] = kenar
    v[..., 3] = (al * 255).astype(np.uint8)
    c = Image.alpha_composite(c, Image.fromarray(v, 'RGBA'))
    c = Image.alpha_composite(c, isik_lekesi(W, H, 840, 440, 430, (150, 205, 255), .32))
    return c


def orta(c, p, gen=860, aci=-4, xy=(840, 430)):
    return yerlestir(c, p, gen, xy, aci=aci, golge_guc=1.6, golge_renk=(0, 5, 30))


def logonuz_paket(etiket):
    """Boş beyaz paket + kesikli 'logonuz' alanı ve yükleme simgesi."""
    p = T.copy()
    Wp, Hp = p.size
    d = ImageDraw.Draw(p)
    x0, y0, x1, y1 = int(Wp * .29), int(Hp * .3), int(Wp * .71), int(Hp * .7)
    for x in range(x0, x1, 30):
        d.line([(x, y0), (min(x + 17, x1), y0)], fill=CTA + (255,), width=6)
        d.line([(x, y1), (min(x + 17, x1), y1)], fill=CTA + (255,), width=6)
    for yy in range(y0, y1, 30):
        d.line([(x0, yy), (x0, min(yy + 17, y1))], fill=CTA + (255,), width=6)
        d.line([(x1, yy), (x1, min(yy + 17, y1))], fill=CTA + (255,), width=6)
    # yükleme oku
    cx, cy = (x0 + x1) // 2, y0 + int((y1 - y0) * .36)
    d.polygon([(cx, cy - 46), (cx - 40, cy - 4), (cx + 40, cy - 4)], fill=(22, 56, 196, 255))
    d.rectangle([cx - 13, cy - 6, cx + 13, cy + 34], fill=(22, 56, 196, 255))
    f = font('blinker-700-latin', 74)
    w = uzunluk(etiket, f)
    yaz(d, (cx - w / 2, cy + 44), etiket, f, (22, 56, 196, 255))
    return p


def hap(metin, px=46, dolgu_=(255, 255, 255, 255), renk=(11, 34, 134, 255), ad='blinker-700-latin', ic=34, nokta=None):
    f = font(ad, px)
    w = uzunluk(metin, f)
    ek = 44 if nokta else 0
    im = Image.new('RGBA', (int(w + 2 * ic + ek), int(px * 1.75)), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, im.width - 1, im.height - 1], im.height // 2, fill=dolgu_)
    if nokta:
        r = px * .26
        d.ellipse([ic, im.height / 2 - r, ic + 2 * r, im.height / 2 + r], fill=nokta)
    yaz(d, (ic + ek, (im.height - px * 1.2) / 2), metin, f, renk)
    return im


def koy(c, im, xy, aci=0, guc=.8):
    return yerlestir(c, im, im.width, xy, aci=aci, golge_guc=guc, golge_renk=(0, 8, 40))


def secenekler():
    zemin = duvar()
    hil = paket(None, 'hilton', gen=.42)
    out = {}
    # A: yazısız, geliştirilmiş
    out['5a'] = orta(zemin, hil)
    # B: "Logonuz burada" boş alanlı paket
    out['5b'] = orta(zemin, logonuz_paket('Logonuz burada'))
    # C: 3 adım hapları
    c = orta(zemin, hil, gen=780, xy=(840, 380))
    adimlar = ['1  Ürünü seçin', '2  Logonuzu yükleyin', '3  Fiyatı görün']
    haplar = [hap(a, 44) for a in adimlar]
    top = sum(h.width for h in haplar) + 28 * 2
    x = 840 - top / 2
    for h in haplar:
        c = koy(c, h, (x + h.width / 2, 740), guc=.7)
        x += h.width + 28
    out['5c'] = c
    # D: logonuz paketi + köşe rozetleri
    c = orta(zemin, logonuz_paket('Logonuz burada'))
    c = koy(c, hap('Anında fiyat', 46, dolgu_=CTA + (255,), renk=(255, 255, 255, 255)), (1330, 190), aci=6)
    c = koy(c, hap('Üyelik yok', 46, nokta=(16, 128, 67, 255)), (360, 690), aci=-5)
    out['5d'] = c
    return out


if __name__ == '__main__':
    for k, im in secenekler().items():
        kaydet(im, 'k_' + k)
        print(k)
