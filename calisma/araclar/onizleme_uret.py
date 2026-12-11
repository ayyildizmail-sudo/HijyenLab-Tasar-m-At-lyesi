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


# 11.12.2026 (inceleme): her önizleme sayfasına kendi Google başlığı/açıklaması (canlıda Yoast'a yazılan aynı metinler)
# ve dil menüsünde aynı sayfanın o dildeki karşılığı (canlıda WPML aynı eşleşmeyi kurar). Karşılık yoksa o dilin ana sayfası.
SEO = {}    # adres → (başlık, açıklama)
GRUP = {}   # adres → grup anahtarı
UYE = {}    # grup → {dil: adres}


def _seo_ekle(adres, bas, ac, grup=None, L=None):
    SEO[adres] = (bas.strip(), ac.strip())
    if grup:
        GRUP[adres] = grup
        UYE.setdefault(grup, {})[L] = adres


_t = open(T + '/hijyenlab-seo-basliklar.txt', encoding='utf-8').read()
for _m in re.finditer(r'^([A-Z]{2})\s+(/\S*)\n\s+[^:\n]+:\s+(.+)\n\s+[^:\n]+:\s+(.+)$', _t, re.M):
    _seo_ekle(_m.group(2), _m.group(3), _m.group(4), 'ana', _m.group(1).lower())
_t = open(T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
_b = re.split(r'\n=+\n([^\n=]+)\n=+\n', _t)
for _i in range(1, len(_b), 2):
    for _m in re.finditer(r'^([A-Z]{2})\s+Adres:\s+(\S+)\n\s+Başlık:\s+(.+)\n\s+Açıklama:\s+(.+)$', _b[_i + 1], re.M):
        _seo_ekle(_m.group(2), _m.group(3), _m.group(4), 'urun-' + _b[_i].strip(), _m.group(1).lower())
for _L in DILLER:
    _f = T + ('/blog' if _L == 'tr' else '/blog-diller/' + _L) + '/seo-basliklar-ve-adresler.txt'
    if os.path.exists(_f):
        for _m in re.finditer(r'^(\d\d)\s+Adres:\s+(\S+)\n\s+Dosya:\s+\S+\n\s+Başlık:\s+(.+)\n\s+Açıklama:\s+(.+)$', open(_f, encoding='utf-8').read(), re.M):
            _seo_ekle(_m.group(2), _m.group(3), _m.group(4), 'blog-' + _m.group(1), _L)


def _esc(s):
    return s.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')


def bas_ac(k, adres):
    """Kabuğun <title> ve açıklamalarını bu sayfanınkiyle değiştirir."""
    if adres not in SEO:
        return k
    b, a = SEO[adres]
    k = re.sub(r'<title>[^<]*</title>', lambda m: '<title>' + _esc(b) + '</title>', k, count=1)
    k = re.sub(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")', lambda m: m.group(1) + _esc(a) + m.group(2), k)
    k = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")', lambda m: m.group(1) + _esc(b) + m.group(2), k)
    return k


def dil_menu(k, adres):
    """Üst menüdeki dil bağlantıları aynı sayfanın diğer dildeki karşılığına gider."""
    g = GRUP.get(adres)
    if not g or g == 'ana':
        return k
    h = k.find('</header>')
    def f(m):
        L = m.group(3)
        y = UYE[g].get(L)
        if not y:
            return m.group(0)
        return '<a href="' + P + 'sayfa' + y + '"' + m.group(2) + ' lang="' + L + '">'
    return re.sub(r'<a href="([^"]*)"((?: aria-current="page")?) lang="(' + '|'.join(DILLER) + r')">', f, k[:h]) + k[h:]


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
    b = re.sub(r'<style id="hl-d7-mobil">[\s\S]*?</style>\n?', '', b)  # yalnız ana sayfa gövdesinde olmalı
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
    k = bas_ac(k, '/' if L == 'tr' else '/' + L + '/')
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
        k3 = dil_menu(bas_ac(k2, yol), yol)
        hedef = W + '/sayfa' + yol
        os.makedirs(hedef, exist_ok=True)
        open(hedef + 'index.html', 'w', encoding='utf-8').write(k3 + '\n' + s + '\n</body></html>\n')
        say += 1
print(say, 'önizleme sayfası yazıldı')
