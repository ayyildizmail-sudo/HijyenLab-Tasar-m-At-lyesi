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
DILLER = 'tr en de fr es ru ro ar el bg it'.split()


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


# blog adresleri: dosya adı NN-slug → /<dil>/blog/slug/ (00 = blog ana sayfası)
for L in DILLER:
    d = T + ('/blog' if L == 'tr' else '/blog-diller/' + L)
    for f in glob.glob(d + '/[0-9][0-9]-*.html'):
        n = os.path.basename(f)[:-5]
        yol = ('' if L == 'tr' else '/' + L) + '/blog/' + ('' if n.startswith('00-') else n[3:] + '/')
        ADRES[yol] = (L, f)


def baglantilar(t):
    def f(m):
        u = m.group(1)
        yol, _, kar = u.partition('#')
        yol, _, q = yol.partition('?')
        kar = (('?' + q) if q else '') + (('#' + kar) if kar else '')  # ?urun= gibi sorgu korunur (09.12)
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
    t = t.replace('/wp-content/uploads/hijyenlab-blog/', P + 'blog-gorsel/')
    t = t.replace('https://atolye.hijyenlab.com/', P + 'cok-dil/')
    return baglantilar(t)


def kabuk(L):
    """Mevcut önizleme ana sayfasından doctype…üst menü stili; göreli adresler mutlak yapılır."""
    yol = W + '/' + ana_yol(L) + 'index.html'
    b = open(yol, encoding='utf-8').read() if os.path.exists(yol) else ''
    if L == 'it' and '</header>' not in b:
        b = open(W + '/ana-sayfa/en/index.html', encoding='utf-8').read()
        b = b.replace('<html lang="en"', '<html lang="it"').replace('English ▾', 'Italiano ▾').replace(' aria-current="page" lang="en"', ' lang="en"')
        b = b.replace('href="../en/"><img', 'href="../it/"><img')
        for e, y in [('>Products<', '>Prodotti<'), ('>References<', '>Referenze<'), ('>Certificates<', '>Certificazioni<'), ('>Contact<', '>Contatti<')]:
            b = b.replace(e, y)
    if 'lang="it">Italiano</a>' not in b[:b.find('</header>')]:
        h = b.find('</header>')
        b = re.sub(r'(<a href="([^"]*)bg/"[^>]*lang="bg">Български</a>)', lambda m: m.group(1) + '<a href="' + m.group(2) + 'it/"' + (' aria-current="page"' if L == 'it' else '') + ' lang="it">Italiano</a>', b[:h]) + b[h:]
    d = b.find('<!doctype')
    h = b.find('</header>')
    e = b.find('</style>', h) + len('</style>')
    assert 0 <= d < h < e, L
    dil = re.search(r"data-diller='([^']*)'", b)
    dil = dil.group(1) if dil else None
    if dil and '"it"' not in dil:
        dil = dil.rstrip('}') + ',"it":"' + ('it/' if L == 'tr' else '../it/') + '"}'
    return b[d:e], dil


os.makedirs(W + '/site-gorsel', exist_ok=True)
os.makedirs(W + '/sayfa-gorsel', exist_ok=True)
os.makedirs(W + '/blog-gorsel', exist_ok=True)
for f in glob.glob(T + '/blog/gorseller/*'):
    shutil.copy2(f, W + '/blog-gorsel/')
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
    os.makedirs(W + '/' + ana_yol(L), exist_ok=True)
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
