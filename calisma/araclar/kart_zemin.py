# -*- coding: utf-8 -*-
# 10.12.2026 Ana sayfa ürün kartı görselleri tek standarda alınır (kart_zemin_uret.py üretir):
#   [<dil>-]<ad>.webp (800/480, farklı kırpma ve doluluk)  →  [<dil>-]<ad>-kart-800.webp / -kart-480.webp
#   Beyaz zemin, içerik tuval genişliğinin %92'si, ortalı. Tuval oranı eskisiyle aynı: <img> width/height değişmez.
# Kapsam: 11 ana sayfa + bölüm dosyaları (teslim) ve önizleme ana sayfaları. İdempotent: -kart- adı bir daha eşleşmez.
import re, glob, os

AKTIF = True
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']
ADLAR = ('logolu-rulo-islak-havlu-25x30', 'logolu-katli-islak-havlu-20x25', 'logolu-islak-mendil-7x12',
         'logolu-oshibori-pamuklu-islak-havlu')   # Isıtıcı BM41 fotoğrafı kapsam dışı
IMG = re.compile(r'<img\b[^>]*?\bsrc="([^"]*?/(?:hijyenlab-site|site-gorsel)/)((?:[a-z]{2}-)?(?:'
                 + '|'.join(ADLAR) + r'))\.webp"[^>]*>')


def aktif():
    return AKTIF


def isle(t, T=None):
    def f(m):
        tag, on, ad = m.group(0), m.group(1), m.group(2)
        if T and not os.path.exists(f'{T}/gorseller/{ad}-kart-800.webp'):
            return tag
        yeni = re.sub(r'\ssrcset="[^"]*"', '', tag)
        yeni = yeni.replace(f'src="{on}{ad}.webp"',
                            f'src="{on}{ad}-kart-800.webp" srcset="{on}{ad}-kart-480.webp 480w, {on}{ad}-kart-800.webp 800w"', 1)
        return yeni
    return IMG.sub(f, t)


def dosyalar(T, ekler):
    fs = []
    for L in DILLER:
        fs += [f'{T}/hijyenlab-ana-sayfa-{L}.html'] + glob.glob(f'{T}/{L}/hijyenlab-*-bolumu.html')
        for ek in ekler:
            fs += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
    fs += glob.glob(f'{T}/hijyenlab-*-bolumu.html')
    for ek in ekler:
        fs += glob.glob(f'{ek}/ana-sayfa/index.html') + glob.glob(f'{ek}/ana.html')
    return [f for f in dict.fromkeys(fs) if os.path.exists(f)]


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for f in dosyalar(T, ekler):
        o = open(f, encoding='utf-8').read()
        yaz(f, isle(o, T), o)
