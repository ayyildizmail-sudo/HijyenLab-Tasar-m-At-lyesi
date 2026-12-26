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
# 15.12.2026 (23. madde): görsel adreslerine içerikten üretilen sürüm etiketi (?v=); görsel değişince ziyaretçi eskisini görmez
KLASOR = {'hijyenlab-site': T + '/gorseller', 'hijyenlab-yeni-sayfalar': T + '/yeni-sayfalar/gorseller', 'hijyenlab-blog': T + '/blog/gorseller'}
_ozet = {}


def surum(m):
    yol = os.path.join(KLASOR[m.group(2)], m.group(3))
    if os.path.isfile(os.path.join(T, 'google-kare', m.group(3))):  # Google kare sayfa görselleri
        yol = os.path.join(T, 'google-kare', m.group(3))
    if yol not in _ozet:
        _ozet[yol] = hashlib.md5(open(yol, 'rb').read()).hexdigest()[:8] if os.path.isfile(yol) else None
    return m.group(0) + ('?v=' + _ozet[yol] if _ozet[yol] else '')


def surumle(t):
    return re.sub(r'(/wp-content/uploads/(hijyenlab-site|hijyenlab-yeni-sayfalar|hijyenlab-blog)/)([A-Za-z0-9._-]+\.(?:webp|jpe?g|png|svg|gif|avif|mp4|webm))(?![?A-Za-z0-9._-])', surum, t)


dosya = {}
yazilan = set()
for ad, parcalar in pk['paketler'].items():
    css = surumle('\n'.join(open(f'{KY}/stil/parca/{p}', encoding='utf-8').read() for p in parcalar))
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
    t = surumle(t)
    hedef = f'{T}/{rel}'
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    eski = open(hedef, encoding='utf-8').read() if os.path.isfile(hedef) else None
    if eski != t:
        open(hedef, 'w', encoding='utf-8').write(t)
        degisen += 1
    sayfa += 1
print(sayfa, 'sayfa,', degisen, 'değişti;', len(dosya), 'stil dosyası')
