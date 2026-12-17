# -*- coding: utf-8 -*-
"""Dönen logolu kapak: sabit zemin + paket katmanları (aynı tuval boyutu, saydam)."""
import numpy as np
from PIL import Image
from kit import *
from kapak import paket, MAVI, KOYU, BUZ, TURUNCU, YESIL, W, H, T
from bes5 import duvar, logonuz_paket

GEN, ACI, XY = 860, -4, (840, 430)


def katman(p):
    r = GEN / p.width
    q = p.resize((int(p.width * r), int(p.height * r)), Image.LANCZOS).rotate(ACI, resample=Image.BICUBIC, expand=True)
    k = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    k.paste(q, (int(XY[0] - q.width / 2), int(XY[1] - q.height / 2)))
    return k


SIRA = [
    ('hilton', paket(None, 'hilton', gen=.42)),
    ('sheraton', paket(MAVI, 'sheraton', gen=.40, beyaz_logo=True)),
    ('movenpick', paket(None, 'movenpick', gen=.44)),
    ('doubletree', paket(KOYU, 'doubletree', gen=.44, beyaz_logo=True)),
    ('fourseasons', paket(BUZ, 'fourseasons', gen=.40)),
    ('swissotel', paket(TURUNCU, 'swissotel', gen=.40, beyaz_logo=True)),
    ('logonuz', logonuz_paket('Logonuz burada')),
]

if __name__ == '__main__':
    z = duvar()
    k0 = katman(SIRA[0][1])
    g = golge(k0.getchannel('A'), GEN / 1282 * 0.8 * 1.6, (0, 5, 30), 1.6)
    zemin = gren(Image.alpha_composite(z, g), 2.2)
    zemin.save(S + 'd_zemin.png')
    for ad, p in SIRA:
        katman(p).save(S + 'd_%s.png' % ad)
    print('ok')
