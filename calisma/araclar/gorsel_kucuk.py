# 09.12.2026 · Kart görselleri için 480 px sürümler (uzman_d2_icerik O21).
# kullanım: python3 araclar/gorsel_kucuk.py <çıktı klasörü> [teslim klasörü]
# Üretilen dosyalar teslim/gorseller/ içine konunca eklenti_paketle.py onları /wp-content/uploads/hijyenlab-site/ olarak paketler
# ve uzman_d2_icerik kancası srcset/sizes ekler. Dosya listesi kancadaki kucuk_listesi()'nden gelir. Tekrar çalıştırmak güvenlidir.
import os, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import uzman_d2_icerik as d2

OUT = sys.argv[1]
T = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'teslim')
os.makedirs(OUT, exist_ok=True)
toplam = 0
for kaynak, ad in d2.kucuk_listesi(T):
    im = Image.open(kaynak); im.load()
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    im = im.resize((d2.KUCUK, round(im.height * d2.KUCUK / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/{ad}', 'WEBP', quality=80, method=6)
    toplam += os.path.getsize(f'{OUT}/{ad}')
    print(f'{ad}  {im.width}×{im.height}  {os.path.getsize(kaynak) // 1024} KB → {os.path.getsize(f"{OUT}/{ad}") // 1024} KB')
print(len(d2.kucuk_listesi(T)), 'dosya', toplam // 1024, 'KB →', OUT)
