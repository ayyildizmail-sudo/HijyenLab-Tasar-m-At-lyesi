# -*- coding: utf-8 -*-
"""Üç adım v2 videosu: ilk turda adımlar canlanır, sonra yalnızca logolar değişir. Kullanım: tema cikti_klasoru"""
import os, sys
from PIL import Image
import anlat
anlat.ON[:] = ['hilton', 'marriott', 'hyatt', 'sheraton', 'fourseasons', 'swissotel']  # 5. sıra kullanılmıyor
import ucadim2 as u
from temiz import gren
TM, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
Z = u.zemin(TM)
V = tuple(int(x) for x in os.environ.get('HL_BOY', '1120x574').split('x'))
n = 0
def yaz(im):
    global n
    im.save('%s/%04d.jpg' % (OUT, n), quality=90); n += 1
for f in range(200):
    yaz(gren(u.kare(Z, TM, 0, f / 200), 1.4).convert('RGB').resize(V, Image.LANCZOS))
sabit = {i: gren(u.kare(Z, TM, i, 1), 1.4).convert('RGB').resize(V, Image.LANCZOS) for i in (0, 1, 2, 3, 4, 6)}
sira = [0, 1, 2, 3, 4, 6, 0]  # Hilton, Marriott, Hyatt, Sheraton, Four Seasons, Logonuz burada, Hilton (döngü 8. saniyeye döner)
for k in range(len(sira) - 1):
    a, b = sabit[sira[k]], sabit[sira[k + 1]]
    tut = 100 if sira[k] == 6 else (62 if k else 30)
    for _ in range(tut): yaz(a)
    for t in range(1, 13): yaz(Image.blend(a, b, t / 13))
sabit[0].save(OUT + '/kapak.png')
print(TM, n)
