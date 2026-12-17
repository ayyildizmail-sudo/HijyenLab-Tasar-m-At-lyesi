# -*- coding: utf-8 -*-
"""Üç adım: ilk turda adımlar canlanır, sonra yalnızca logolar değişir."""
import os, sys
from PIL import Image
import ucadim as u
from temiz import gren
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
Z = u.zemin()
V = (1120, 574)
n = 0
def yaz(im):
    global n
    im.save('%s/%04d.jpg' % (OUT, n), quality=90); n += 1
# 1) ilk tur: Hilton ile tam canlanma (8 sn)
for f in range(200):
    yaz(gren(u.kare(Z, 0, f / 200, 0), 1.4).convert('RGB').resize(V, Image.LANCZOS))
# 2) sonra yalnızca logo değişir: her logo 3 sn, 0,5 sn yumuşak geçiş; sonunda "Logonuz burada" 4 sn
sabit = {i: gren(u.kare(Z, i, 1, 0), 1.4).convert('RGB').resize(V, Image.LANCZOS) for i in range(7)}
sira = [0, 1, 2, 3, 4, 5, 6, 0, 1]
for k in range(len(sira) - 1):
    a, b = sabit[sira[k]], sabit[sira[k + 1]]
    tut = 100 if sira[k] == 6 else (62 if k else 30)
    for _ in range(tut): yaz(a)
    for t in range(1, 13): yaz(Image.blend(a, b, t / 13))
for _ in range(62): yaz(sabit[sira[-1]])
print(n)
