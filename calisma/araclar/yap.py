# -*- coding: utf-8 -*-
# 15.12.2026: TEK DERLEME KOMUTU. Sayfaların tek kaynağı calisma/kaynak/.
#   kaynak/sayfalar/...        sayfa HTML'leri (teslim/ ile aynı yollar)
#   kaynak/stil/parca/*.css    stil parçaları; kaynak/stil/paketler.json hangi pakette hangi parçalar (sırayla)
# Çıktı: teslim/ sayfaları + teslim/gorseller/hl-<paket>-<özet>.css (eklenti /wp-content/uploads/hijyenlab-site/ içine kopyalar).
# Sayfadaki <!--hl-stil:PAKET--> işareti tek bir <link rel="stylesheet"> olur. Dosya adındaki özet içerik değişince değişir
# (tarayıcı önbelleği eski stili tutmaz). Tekrar çalıştırmak güvenlidir; aynı kaynak hep aynı çıktıyı verir.
# Kullanım: python3 araclar/yap.py   (sonra: paylasim_uret.py, eklenti_paketle.py, onizleme_uret.py <önizleme>)
import os, re, glob, json, hashlib

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T, KY = K + '/teslim', K + '/kaynak'
URL = '/wp-content/uploads/hijyenlab-site/'

pk = json.load(open(KY + '/stil/paketler.json', encoding='utf-8'))
dosya = {}
yazilan = set()
for ad, parcalar in pk['paketler'].items():
    css = '\n'.join(open(f'{KY}/stil/parca/{p}', encoding='utf-8').read() for p in parcalar)
    ozet = hashlib.md5(css.encode()).hexdigest()[:8]
    dosya[ad] = f'hl-{ad}-{ozet}.css'
    hedef = f'{T}/gorseller/{dosya[ad]}'
    if not os.path.isfile(hedef) or open(hedef, encoding='utf-8').read() != css:
        open(hedef, 'w', encoding='utf-8').write(css)
    yazilan.add(dosya[ad])
# artık kullanılmayan eski stil dosyaları
for f in glob.glob(T + '/gorseller/hl-*.css'):
    if os.path.basename(f) not in yazilan:
        os.remove(f)

degisen = 0
sayfa = 0
for f in sorted(glob.glob(KY + '/sayfalar/**/*.html', recursive=True)):
    rel = os.path.relpath(f, KY + '/sayfalar')
    t = open(f, encoding='utf-8').read()

    def link(m):
        return f'<link rel="stylesheet" href="{URL}{dosya[m.group(1)]}">'
    t = re.sub(r'<!--hl-stil:([a-z0-9-]+)-->', link, t)
    assert '<!--hl-stil:' not in t, rel
    hedef = f'{T}/{rel}'
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    eski = open(hedef, encoding='utf-8').read() if os.path.isfile(hedef) else None
    if eski != t:
        open(hedef, 'w', encoding='utf-8').write(t)
        degisen += 1
    sayfa += 1
print(sayfa, 'sayfa,', degisen, 'değişti;', len(dosya), 'stil dosyası')
