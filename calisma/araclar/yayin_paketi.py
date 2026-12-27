# Webmaster'a giden TEK paket: HijyenLab_Yayin_Paketi.zip (site + atölye + satış paneli)
# Kullanım: python3 araclar/yayin_paketi.py <atolye-sitesi klasörü> <hijyenlab-satis-asistani klasörü> <rehber pdf> <çıktı klasörü>
# Önce: eklenti_paketle.py ve paketle.py. Atölye ve panel dosyaları oldukları gibi alınır, değiştirilmez.
import os, subprocess, sys, zipfile, hashlib
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
atolye, panel, pdf, cikti = sys.argv[1:5]
ATOLYE_OZET = '5bc32b347404151c385a3dc6dde12c4c9c3b31ad5af2b58b4b92ae7b62c5c929'  # atölye oturumunun verdiği içerik özeti

def dosyalar(k):
    return sorted(os.path.relpath(os.path.join(y, f), k) for y, _, l in os.walk(k) for f in l)

sat = ''.join(f"{hashlib.sha256(open(os.path.join(atolye, f), 'rb').read()).hexdigest()}  ./{f}\n"
              for f in sorted(dosyalar(atolye), key=lambda x: ('./' + x).encode()) if f != 'SURUM.txt')
assert hashlib.sha256(sat.encode()).hexdigest() == ATOLYE_OZET, 'atölye içeriği beklenenden farklı'
sunucu = os.path.join(cikti, '1-SUNUCU.zip')
with zipfile.ZipFile(sunucu, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    z.write(K + '/sunucu/hijyenlab-kur.sh', 'hijyenlab-kur.sh')
    for kok, ad in ((atolye, 'atolye-sitesi'), (panel, 'hijyenlab-satis-asistani')):
        for f in dosyalar(kok):
            assert os.path.basename(f) not in ('ayar.php', '.env', 'satis.db', '__pycache__') and '__pycache__' not in f, f
            z.write(os.path.join(kok, f), f'{ad}/{f}')
with zipfile.ZipFile(K + '/teslim/HijyenLab_Webmaster_Paketi.zip') as z:
    eklenti, ayrinti, inow = (z.read(n) for n in ('hijyenlab-kurulum.zip', 'WEBMASTER_TALIMATI.txt', 'indexnow-adresler.json'))
out = os.path.join(cikti, 'HijyenLab_Yayin_Paketi.zip')
with zipfile.ZipFile(out, 'w') as z:
    z.write(pdf, 'BURADAN_BASLAYIN.pdf', zipfile.ZIP_DEFLATED)
    z.write(sunucu, '1-SUNUCU.zip', zipfile.ZIP_STORED)
    z.writestr('2-SITE-EKLENTISI.zip', eklenti, zipfile.ZIP_STORED)
    z.writestr('AYRINTI/AYRINTI.txt', ayrinti.decode().replace('\r\n', '\n').replace('\n', '\r\n').encode('utf-8-sig'), zipfile.ZIP_DEFLATED)
    z.writestr('AYRINTI/indexnow-adresler.json', inow, zipfile.ZIP_DEFLATED)
for f in (sunucu, out):
    assert zipfile.ZipFile(f).testzip() is None
    print(os.path.basename(f), round(os.path.getsize(f) / 1e6, 1), 'MB', hashlib.sha256(open(f, 'rb').read()).hexdigest())
