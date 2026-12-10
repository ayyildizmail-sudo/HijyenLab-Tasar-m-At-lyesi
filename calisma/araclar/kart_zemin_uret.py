# -*- coding: utf-8 -*-
# 10.12.2026 Ana sayfa ürün kartı görselleri: tek standart (kullanıcı kararı "kart görsellerini tek zemine getir").
#  Kaynak: teslim/gorseller/[<dil>-]<ad>.webp (800 px, beyaz zemin, ambalajlar + dile özgü "Beyaz/Renkli zemin" yazısı).
#  Standart: düz beyaz #fff zemin (kart görsel kutusunun zemini); içerik (gölge ve "Beyaz/Renkli zemin" yazısı dahil)
#  tuval genişliğinin %92'sini kaplar (yükseklik en çok %88), ortalanır. Ambalaj, yazı ve gölge kaynaktaki gibi kalır.
#  Tuval oranı mevcut <img width/height> ile aynı kalır (yerleşim ve CLS değişmez): ikili paketler 800×329 (≈924×380),
#  Oshibori 800×409 (≈900×460; paketlerin altında sarılı havlu olduğu için daha yüksek). Isıtıcı BM41 fotoğrafı kapsam dışı.
#  Çıktı: teslim/gorseller/[<dil>-]<ad>-kart-800.webp ve -kart-480.webp (mevcut dosyaların üzerine yazılmaz).
import os, sys
import numpy as np
from PIL import Image

T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'teslim', 'gorseller')
# ad → tuval yüksekliği / genişliği
ADLAR = {'logolu-rulo-islak-havlu-25x30': 329 / 800, 'logolu-katli-islak-havlu-20x25': 329 / 800,
         'logolu-islak-mendil-7x12': 329 / 800, 'logolu-oshibori-pamuklu-islak-havlu': 409 / 800}
DILLER = ['', 'en-', 'de-', 'fr-', 'es-', 'ru-', 'ro-', 'ar-', 'el-', 'bg-', 'it-']
DOLULUK_EN = 0.92
DOLULUK_BOY = 0.88
ESIK = 6          # beyazdan bu kadar farklı her piksel içerik sayılır (yumuşak gölge dahil)


def icerik_kutusu(im):
    a = np.asarray(im.convert('RGB')).astype(int)
    m = (255 * 3 - a.sum(2)) > ESIK
    ys, xs = np.where(m)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def standart(im, W, oran):
    H = round(W * oran)
    x0, y0, x1, y1 = icerik_kutusu(im)
    p = im.convert('RGB').crop((x0, y0, x1, y1))
    k = min(W * DOLULUK_EN / p.width, H * DOLULUK_BOY / p.height)
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    c = Image.new('RGB', (W, H), (255, 255, 255))
    c.paste(p, ((W - p.width) // 2, (H - p.height) // 2))
    return c


def main():
    n = 0
    for ad, oran in ADLAR.items():
        for d in DILLER:
            k = os.path.join(T, d + ad + '.webp')
            if not os.path.exists(k):
                print('YOK', k); continue
            im = Image.open(k)
            for W in (800, 480):
                h = os.path.join(T, f'{d}{ad}-kart-{W}.webp')
                standart(im, W, oran).save(h, quality=86, method=6)
                n += 1
    print(n, 'dosya')


if __name__ == '__main__':
    main()
