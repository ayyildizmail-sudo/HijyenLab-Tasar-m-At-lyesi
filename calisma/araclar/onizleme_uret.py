# Önizleme (onizleme dalı, GitHub Pages) üretimi: teslim paketindeki güncel ana sayfalar ve ürün sayfaları.
# kullanım: python3 araclar/onizleme_uret.py <onizleme-dalı-klasörü>
# - Ana sayfa: ana-sayfa/index.html (tr), ana-sayfa/<dil>/index.html. Mevcut önizlemenin üst menüsü (doctype…header stili) korunur.
# - Ürün sayfaları: sayfa/<site adresi>/index.html (ör. sayfa/en/roll-wet-towels/), aynı dilin üst menüsüyle.
# - Görseller: site-gorsel/ (ana sayfa), sayfa-gorsel/ (ürün sayfaları). Atölye: cok-dil/ (atölye oturumunun önizlemesi).
# Teslim paketine dokunmaz; yalnız önizleme klasörüne yazar. Tekrar çalıştırmak güvenlidir.
import os, re, sys, glob, shutil
from urllib.parse import urljoin

T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'teslim')
W = sys.argv[1]
P = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'
DILLER = 'tr en de fr es ru ro ar el bg'.split()


def ana_yol(L):
    return 'ana-sayfa/' + ('' if L == 'tr' else L + '/')


# ürün sayfası adresleri (dosyanın başındaki "adres:" notundan)
ADRES = {}
for f in glob.glob(f'{T}/yeni-sayfalar/*/hijyenlab-*.html'):
    L = f.split('/')[-2]
    if L not in DILLER:
        continue
    m = re.search(r'adres: (/\S*/)', open(f, encoding='utf-8').read(600))
    if m:
        ADRES[m.group(1)] = (L, f)


def baglantilar(t):
    def f(m):
        u = m.group(1)
        yol, _, kar = u.partition('#')
        kar = ('#' + kar) if kar else ''
        if yol in ADRES:
            return 'href="' + P + 'sayfa' + yol + kar + '"'
        if yol == '/':
            return 'href="' + P + 'ana-sayfa/' + kar + '"'
        mm = re.fullmatch(r'/([a-z]{2})/', yol)
        if mm and mm.group(1) in DILLER:
            return 'href="' + P + ana_yol(mm.group(1)) + kar + '"'
        return m.group(0)
    return re.sub(r'href="(/[^"]*)"', f, t)


def ortak(t):
    t = t.replace('/wp-content/uploads/hijyenlab-site/', P + 'site-gorsel/')
    t = t.replace('/wp-content/uploads/hijyenlab-yeni-sayfalar/', P + 'sayfa-gorsel/')
    t = t.replace('https://atolye.hijyenlab.com/', P + 'cok-dil/')
    return baglantilar(t)


def kabuk(L):
    """Mevcut önizleme ana sayfasından doctype…üst menü stili; göreli adresler mutlak yapılır."""
    b = open(W + '/' + ana_yol(L) + 'index.html', encoding='utf-8').read()
    d = b.find('<!doctype')
    h = b.find('</header>')
    e = b.find('</style>', h) + len('</style>')
    assert 0 <= d < h < e, L
    dil = re.search(r"data-diller='([^']*)'", b)
    return b[d:e], (dil.group(1) if dil else None)


os.makedirs(W + '/site-gorsel', exist_ok=True)
os.makedirs(W + '/sayfa-gorsel', exist_ok=True)
for f in glob.glob(T + '/gorseller/*'):
    shutil.copy2(f, W + '/site-gorsel/')
for f in glob.glob(T + '/yeni-sayfalar/gorseller/*'):
    shutil.copy2(f, W + '/sayfa-gorsel/')

say = 0
for L in DILLER:
    k, dil = kabuk(L)
    t = open(f'{T}/hijyenlab-ana-sayfa-{L}.html', encoding='utf-8').read()
    t = ortak(t)
    if dil:
        t = re.sub(r"data-diller='[^']*'", "data-diller='" + dil + "'", t)
    open(W + '/' + ana_yol(L) + 'index.html', 'w', encoding='utf-8').write(k + '\n' + t + '\n</body></html>\n')
    say += 1
    # ürün sayfaları için kabuk: göreli bağlantıları ana sayfa adresine göre mutlak yap
    taban = P + ana_yol(L)
    k2 = re.sub(r'(href|src)="(?!https?:|data:|#|mailto:|tel:)([^"]*)"', lambda m: m.group(1) + '="' + urljoin(taban, m.group(2)) + '"', k)
    k2 = re.sub(r'href="#', 'href="' + taban + '#', k2)
    for yol, (LL, f) in ADRES.items():
        if LL != L:
            continue
        s = ortak(open(f, encoding='utf-8').read())
        hedef = W + '/sayfa' + yol
        os.makedirs(hedef, exist_ok=True)
        open(hedef + 'index.html', 'w', encoding='utf-8').write(k2 + '\n' + s + '\n</body></html>\n')
        say += 1
print(say, 'önizleme sayfası yazıldı')
