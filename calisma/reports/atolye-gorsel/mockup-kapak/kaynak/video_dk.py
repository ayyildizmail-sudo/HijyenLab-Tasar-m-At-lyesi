# -*- coding: utf-8 -*-
"""I zemini + dokunuşlar videosu: zemin kayması, paketin hafif büyüyerek gelişi, noktalar, 'Logonuz burada' çerçevesinin nabzı."""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw
import dokunus as d
from temiz import hazir, golge
W, H = 1680, 860
OUT = sys.argv[1]
zb = d.sahne(golgeli=False)                       # 1680x860
Z = zb.resize((int(W * 1.08), int(H * 1.08)), Image.LANCZOS)
paketler = [hazir(a) for a in d.ON] + [d.logonuz_paket('Logonuz burada')]
r = d.GEN / paketler[0].width
golg = golge(d.koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), paketler[0], d.GEN, d.XY, 0)[1].getchannel('A'),
             d.GEN / 1282 * .8 * 1.6, (20, 30, 50), 1.3)
VW, VH = 1120, 574
fps = 25
TUT, GEC = 40, 12
seq = []
for i in range(7):
    seq += [(i, None, 0)] * (70 if i == 6 else TUT)
    seq += [(i, (i + 1) % 7, t / GEC) for t in range(1, GEC + 1)]
def pk(i, s, a):
    p = paketler[i]
    w = d.GEN * s
    k = d.koy(Image.new('RGBA', (W, H), (0, 0, 0, 0)), p, w, d.XY, 0)[1]
    if a < 1:
        al = k.getchannel('A').point(lambda v: int(v * a)); k.putalpha(al)
    return k
os.makedirs('vf', exist_ok=True)
N = len(seq)
for n, (i, j, t) in enumerate(seq):
    f = n / N
    ox = (Z.width - W) * (.5 + .5 * math.sin(2 * math.pi * f))   # zemin çok yavaş sağa-sola kayar
    oy = (Z.height - H) * (.5 + .5 * math.cos(2 * math.pi * f))
    im = Z.crop((int(ox), int(oy), int(ox) + W, int(oy) + H))
    im = Image.alpha_composite(im, golg)
    if j is None:
        k = pk(i, 1.0, 1)
        im = Image.alpha_composite(im, k)
        aktif = i
    else:
        e = t * t * (3 - 2 * t)
        im = Image.alpha_composite(im, pk(i, 1 - .04 * e, 1 - e))
        im = Image.alpha_composite(im, pk(j, .94 + .06 * e, e))
        aktif = j if t > .5 else i
    if i == 6 and j is None:   # turuncu çerçeve nabız gibi parlar
        nab = .5 + .5 * math.sin(n / fps * 2 * math.pi * 1.1)
        g = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        x0, y0, x1, y1 = 840 - 155, 430 - 52, 840 + 155, 430 + 52
        ImageDraw.Draw(g).rounded_rectangle([x0 - 10, y0 - 10, x1 + 10, y1 + 10], 18, outline=(232, 105, 44, int(170 * nab)), width=6)
        im = Image.alpha_composite(im, g)
    im = d.noktalar(im, aktif)
    im.convert('RGB').resize((VW, VH), Image.LANCZOS).save('vf/%04d.jpg' % n, quality=92)
