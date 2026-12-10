# -*- coding: utf-8 -*-
# 10.12.2026 Kullanıcı kararı: ana sayfa ürün kartı görselleri ESKİ KALSIN.
# kart_zemin kancası listeden çıkarıldı; bu kanca onun yaptığı adres değişikliğini her derlemede geri alır:
#   src="X-kart-800.webp" srcset="X-kart-480.webp 480w, X-kart-800.webp 800w"  →  src="X.webp" srcset="X-480.webp 480w, X.webp 800w"
# -kart- görselleri pakette yok; gerekirse araclar/kart_zemin_uret.py ile yeniden üretilir. İdempotent.
import os, re
import kart_zemin

AKTIF = True
GERI = re.compile(r'src="([^"]*?)-kart-800\.webp" srcset="\1-kart-480\.webp 480w, \1-kart-800\.webp 800w"')


def aktif():
    return AKTIF


def isle(t):
    return GERI.sub(lambda m: f'src="{m.group(1)}.webp" srcset="{m.group(1)}-480.webp 480w, {m.group(1)}.webp 800w"', t)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for f in kart_zemin.dosyalar(T, ekler):
        o = open(f, encoding='utf-8').read()
        yaz(f, isle(o), o)
