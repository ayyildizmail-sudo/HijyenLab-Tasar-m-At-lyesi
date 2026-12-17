# -*- coding: utf-8 -*-
"""Atölye kapağı için mockup yardımcıları: şablon, renklendirme, logo çıkarma, gölge."""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

R = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma'
K = R + '/araclar/kaynak/mockup/'
G = R + '/teslim/gorseller/'
S = '/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/mk/'


def sablon(ad='bm12-front'):
    im = Image.open(K + ad + '.png').convert('RGBA')
    return im.crop(im.getbbox())


def renkle(tp, rgb, parlak=1.0):
    """Beyaz şablonu renkli filme çevirir: gölgeler renk, parlamalar beyaza kaçar."""
    a = np.asarray(tp).astype(np.float32) / 255
    L = a[..., :3].mean(-1)
    ref = np.percentile(L[a[..., 3] > .9], 60)
    s = L / ref
    c = np.array(rgb, np.float32) / 255
    taban = c[None, None, :] * np.clip(s, 0, 1)[..., None] ** 1.25
    par = np.clip((s - 1.0) * 3.2 * parlak, 0, 1)[..., None]
    out = taban * (1 - par) + par * np.array([1, 1, 1])
    o = np.dstack([np.clip(out, 0, 1), a[..., 3:4]])
    return Image.fromarray((o * 255).astype(np.uint8), 'RGBA')


def logo_cikar(dosya, bolge=(0.18, 0.2, 0.82, 0.8)):
    """Logolu paket mockup'ından baskıyı (logo) saydam katman olarak çıkarır."""
    im = Image.open(G + dosya).convert('RGBA')
    a = np.asarray(im).astype(np.float32) / 255
    bb = im.getchannel('A').point(lambda v: 255 if v > 247 else 0).getbbox()
    w, h = im.size
    rgb = a[..., :3]
    L = rgb.mean(-1)
    zemin = nd.median_filter(L, size=31)
    sat = rgb.max(-1) - rgb.min(-1)
    murek = np.clip((zemin - L - .03) * 5.0, 0, 1)
    murek = np.maximum(murek, np.clip((sat - .05) * 7, 0, 1))
    x0, y0 = int(bb[0] + (bb[2] - bb[0]) * bolge[0]), int(bb[1] + (bb[3] - bb[1]) * bolge[1])
    x1, y1 = int(bb[0] + (bb[2] - bb[0]) * bolge[2]), int(bb[1] + (bb[3] - bb[1]) * bolge[3])
    m = np.zeros_like(murek)
    m[y0:y1, x0:x1] = murek[y0:y1, x0:x1]
    govde = nd.binary_erosion(a[..., 3] > .97, iterations=6)
    m = m * govde
    m[m < .12] = 0
    m = np.clip(m * 1.15, 0, 1)
    # saf renk: piksel = a*renk + (1-a)*zemin  → renk = (piksel-(1-a)z)/a
    z = zemin[..., None]
    aa = np.clip(m, 1e-3, 1)[..., None]
    renk = np.clip((rgb - (1 - aa) * z) / aa, 0, 1)
    o = np.dstack([renk, m])
    lg = Image.fromarray((o * 255).astype(np.uint8), 'RGBA')
    return lg.crop(lg.getbbox())


def bas(paket, logo, gen=0.46, renk=None, merkez=(0.5, 0.5), opak=0.96):
    """Logoyu paketin ortasına basar; paketin ışığı logonun üstünde de görünür."""
    p = paket.copy()
    W, H = p.size
    lg = logo
    if renk is not None:
        al = lg.getchannel('A')
        lg = Image.new('RGBA', lg.size, tuple(renk) + (255,))
        lg.putalpha(al)
    r = gen * W / lg.width
    if lg.height * r > H * 0.5:
        r = H * 0.5 / lg.height
    lg = lg.resize((max(1, int(lg.width * r)), max(1, int(lg.height * r))), Image.LANCZOS)
    kat = Image.new('RGBA', p.size, (0, 0, 0, 0))
    kat.paste(lg, (int(W * merkez[0] - lg.width / 2), int(H * merkez[1] - lg.height / 2)))
    ka = np.asarray(kat).astype(np.float32) / 255
    pa = np.asarray(p).astype(np.float32) / 255
    # film ışığı: şablonun parlaklık değişimi logoya çarpılır
    L = pa[..., :3].mean(-1)
    ref = np.percentile(L[pa[..., 3] > .9], 60)
    isik = np.clip(L / max(ref, 1e-3), .6, 1.25)[..., None]
    alfa = ka[..., 3:4] * opak * (pa[..., 3:4] > .5)
    renkli = np.clip(ka[..., :3] * isik, 0, 1)
    out = pa[..., :3] * (1 - alfa) + renkli * alfa
    # parlamayı (speküler) tekrar üstüne ekle
    spek = np.clip((L - .93) * 5, 0, .5)[..., None]
    out = np.clip(out + spek * alfa * .6, 0, 1)
    o = np.dstack([out, pa[..., 3:4]])
    return Image.fromarray((o * 255).astype(np.uint8), 'RGBA')


def hl_logo(beyaz=False):
    lg = Image.open(S + 'hl.png').convert('RGBA')
    lg = lg.crop(lg.getbbox())
    if beyaz:
        al = lg.getchannel('A')
        lg = Image.new('RGBA', lg.size, (255, 255, 255, 255))
        lg.putalpha(al)
    return lg


def golge(alfa, olcek, renk=(25, 35, 55), guc=1.0):
    """Klasik 3 katmanlı yumuşak gölge (araclar/mockup_zeminsiz.golge_ciz ile aynı oranlar)."""
    W, H = alfa.size
    son = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    bb = alfa.getbbox()
    if not bb:
        return son
    for op, blur, dy, inset in ((0.30, 55, 70, 40), (0.38, 20, 24, 14), (0.25, 6, 4, 4)):
        op *= guc
        blur, dy, inset = blur * olcek, dy * olcek, inset * olcek
        m = alfa.point(lambda v, op=op: int(v * op))
        bw, bh = bb[2] - bb[0], bb[3] - bb[1]
        parca = m.crop(bb).resize((max(1, int(bw - 2 * inset)), max(1, int(bh - inset))), Image.BILINEAR)
        M = Image.new('L', (W, H), 0)
        M.paste(parca, (int(bb[0] + inset), int(bb[1] + dy + inset)))
        M = M.filter(ImageFilter.GaussianBlur(max(0.6, blur)))
        s = Image.new('RGBA', (W, H), renk + (0,))
        s.putalpha(M)
        son = Image.alpha_composite(son, s)
    return son


def yerlestir(tuval, paket, gen, merkez, aci=0, golge_guc=1.0, golge_renk=(25, 35, 55)):
    """Paketi döndürüp ölçekleyerek gölgesiyle tuvale koyar."""
    r = gen / paket.width
    p = paket.resize((int(paket.width * r), int(paket.height * r)), Image.LANCZOS)
    if aci:
        p = p.rotate(aci, resample=Image.BICUBIC, expand=True)
    kat = Image.new('RGBA', tuval.size, (0, 0, 0, 0))
    kat.paste(p, (int(merkez[0] - p.width / 2), int(merkez[1] - p.height / 2)))
    if golge_guc:
        g = golge(kat.getchannel('A'), gen / 1282 * 0.8 * 1.6, golge_renk, golge_guc)
        tuval = Image.alpha_composite(tuval, g)
    return Image.alpha_composite(tuval, kat)


def dolgu(W, H, ust, alt, yon='dikey'):
    a = np.linspace(0, 1, H if yon == 'dikey' else W)
    u, l = np.array(ust, np.float32), np.array(alt, np.float32)
    if yon == 'dikey':
        g = u[None, None, :] * (1 - a)[:, None, None] + l[None, None, :] * a[:, None, None]
        g = np.repeat(g, W, 1)
    else:
        g = u[None, None, :] * (1 - a)[None, :, None] + l[None, None, :] * a[None, :, None]
        g = np.repeat(g, H, 0)
    return Image.fromarray(g.astype(np.uint8), 'RGB').convert('RGBA')


def isik_lekesi(W, H, cx, cy, r, renk, guc):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.exp(-(((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r)))
    o = np.zeros((H, W, 4), np.float32)
    o[..., :3] = renk
    o[..., 3] = d * guc * 255
    return Image.fromarray(o.astype(np.uint8), 'RGBA')


def gren(im, guc=3):
    a = np.asarray(im).astype(np.int16)
    n = np.random.default_rng(1).normal(0, guc, a.shape[:2])[..., None]
    a[..., :3] = np.clip(a[..., :3] + n, 0, 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')
