# -*- coding: utf-8 -*-
"""I zemini (turkuaz→turuncu) + dokunuşlar."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import temiz
from temiz import W, H, hazir, koy, golge, gren, logonuz_paket, ON
from kit import S, isik_lekesi

TURKUAZ, TURUNCU = (28, 172, 186), (232, 105, 44)


# ---- renk: OKLab'da geçiş (ara tonlar bulanıklaşmaz) ----
def _lin(c):
    c = c / 255.0
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)


def _srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= .0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - .055) * 255


M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])


def oklab(rgb):
    l = _lin(np.array(rgb, float)) @ M1.T
    return np.cbrt(l) @ M2.T


def rgb(lab):
    l = lab @ np.linalg.inv(M2).T
    return _srgb((l ** 3) @ np.linalg.inv(M1).T)


def gecis3(a, m, b, aci=-14, mpos=.5):
    """a→m→b üç duraklı geçiş (OKLab)."""
    y, x = np.mgrid[0:H, 0:W].astype(float)
    t = math.radians(aci)
    u = (x - W / 2) * math.cos(t) + (y - H / 2) * math.sin(t)
    u = (u - u.min()) / (u.max() - u.min())
    A, M, B = oklab(a), oklab(m), oklab(b)
    v1 = np.clip(u / mpos, 0, 1)[..., None]
    v2 = np.clip((u - mpos) / (1 - mpos), 0, 1)[..., None]
    v1 = v1 * v1 * (3 - 2 * v1); v2 = v2 * v2 * (3 - 2 * v2)
    lab = np.where(u[..., None] < mpos, A * (1 - v1) + M * v1, M * (1 - v2) + B * v2)
    o = np.dstack([rgb(lab), np.full((H, W), 255.0)])
    return Image.fromarray(np.clip(o, 0, 255).astype(np.uint8), 'RGBA')


ORTA = (244, 196, 156)


def gecis(a, b, aci=-14, orta_aydin=0.0):
    if ORTA is not None:
        return gecis3(a, ORTA, b, aci)
    """a→b doğrusal geçiş; aci derece eğik (duvarın açısına paralel); OKLab'da karışır."""
    y, x = np.mgrid[0:H, 0:W].astype(float)
    t = math.radians(aci)
    u = (x - W / 2) * math.cos(t) + (y - H / 2) * math.sin(t)
    u = (u - u.min()) / (u.max() - u.min())
    A, B = oklab(a), oklab(b)
    lab = A[None, None] * (1 - u[..., None]) + B[None, None] * u[..., None]
    lab[..., 0] += orta_aydin * np.sin(np.pi * u)          # ortayı biraz aydınlat
    o = np.dstack([rgb(lab), np.full((H, W), 255.0)])
    return Image.fromarray(np.clip(o, 0, 255).astype(np.uint8), 'RGBA')


def duvar(zemin, perde=.45):
    BW, BH = 2600, 1700
    gen = 330
    b = Image.new('RGBA', (BW, BH), (0, 0, 0, 0))
    yuv = sorted(temiz._yuvalar(BW, BH, gen), reverse=True)
    for (g, x, yy), ad in zip(yuv, temiz.duvar_logolari()):
        b, _ = koy(b, hazir(ad), gen, (x, yy), .8)
    b = b.rotate(-14, resample=Image.BICUBIC)
    c = b.crop(((BW - W) // 2, (BH - H) // 2, (BW - W) // 2 + W, (BH - H) // 2 + H))
    c = c.filter(ImageFilter.GaussianBlur(2.2))
    out = Image.alpha_composite(zemin.copy(), c)
    p = zemin.copy(); p.putalpha(int(255 * perde))
    return Image.alpha_composite(out, p)


GEN, XY = 720, (840, 430)


def sahne(eski=False, isik=False, perde=.32, golgeli=True):
    if eski:
        z = temiz.dolgu(W, H, TURKUAZ, TURUNCU, 'yatay')
        z = duvar(z, .45)
    else:
        z = gecis(TURKUAZ, TURUNCU, orta_aydin=.04)
        z = duvar(z, perde)
    if isik:   # öndeki paketin arkasında yumuşak ışık
        z = Image.alpha_composite(z, isik_lekesi(W, H, XY[0], XY[1], 330, (255, 255, 255), .38))
    if not golgeli:
        return gren(z, 2.0)
    k0 = koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), hazir('hilton'), GEN, XY, 0)[1]
    z = Image.alpha_composite(z, golge(k0.getchannel('A'), GEN / 1282 * 0.8 * 1.6, (20, 30, 50), 1.3))
    return gren(z, 2.0)


def katmanlar(olcek=1.0):
    out = []
    for ad in ON + ['logonuz']:
        p = logonuz_paket('Logonuz burada') if ad == 'logonuz' else hazir(ad)
        out.append(koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), p, GEN * olcek, XY, 0)[1])
    return out


def noktalar(im, aktif, n=7):
    """Altta kaçıncı örnekte olduğunu gösteren küçük noktalar (sitede HTML ile çizilir)."""
    d = ImageDraw.Draw(im)
    w, ara, y = 18, 34, H - 52
    top = (n - 1) * ara + 44
    x = W / 2 - top / 2
    for i in range(n):
        if i == aktif:
            d.rounded_rectangle([x, y - w / 2, x + 44, y + w / 2], w / 2, fill=(11, 34, 134, 255))
            x += 44 + ara - w
        else:
            d.ellipse([x, y - w / 2, x + w, y + w / 2], fill=(11, 34, 134, 110))
            x += ara
    return im


if __name__ == '__main__':
    import sys
    eski = sahne(eski=True, isik=False)
    yeni = sahne()
    k = katmanlar()
    Image.alpha_composite(eski, k[0]).convert('RGB').save(S + 'dk_once.png')
    Image.alpha_composite(sahne(isik=False), k[0]).convert('RGB').save(S + 'dk_renk.png')
    Image.alpha_composite(yeni, k[0]).convert('RGB').save(S + 'dk_isik.png')
    noktalar(Image.alpha_composite(yeni, k[0]), 0).convert('RGB').save(S + 'dk_nokta.png')
    yeni.save(S + 'dk_zemin.png')
    for i, x in enumerate(k):
        x.save(S + 'dk_k%d.png' % i)
    print('ok')
