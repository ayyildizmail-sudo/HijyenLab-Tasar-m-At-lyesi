# Önizleme (onizleme dalı, GitHub Pages) üretimi: teslim paketindeki güncel ana sayfalar ve ürün sayfaları.
# kullanım: python3 araclar/onizleme_uret.py <onizleme-dalı-klasörü>
# - Ana sayfa: ana-sayfa/index.html (tr), ana-sayfa/<dil>/index.html. Mevcut önizlemenin üst menüsü (doctype…header stili) korunur.
# - Ürün sayfaları: sayfa/<site adresi>/index.html (ör. sayfa/en/roll-wet-towels/), aynı dilin üst menüsüyle.
# - Görseller: site-gorsel/ (ana sayfa), sayfa-gorsel/ (ürün sayfaları). Atölye: cok-dil/ (atölye oturumunun önizlemesi).
# Teslim paketine dokunmaz; yalnız önizleme klasörüne yazar. Tekrar çalıştırmak güvenlidir.
import json, os, re, sys, glob, shutil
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


# 12.12.2026: önizleme üst menüsüne gerçek sitedeki gibi "Ürünler" açılır menüsü (6 ürün sayfası) + "Blog" (MENU_LISTESI.txt'ten).
def _menu_listesi():
    m, L = {}, None
    for satir in open(T + '/MENU_LISTESI.txt', encoding='utf-8'):
        b = re.match(r'== ([A-Z]{2}) ', satir)
        if b:
            L = b.group(1).lower(); m[L] = {'urun': [], 'blog': None}; continue
        if not L:
            continue
        u = re.match(r'\s+└ (.+?)\s+→\s+(/\S*/)', satir)
        if u:
            m[L]['urun'].append((u.group(1), u.group(2))); continue
        g = re.match(r'(\S.*?)\s+→\s+(/(?:[a-z]{2}/)?blog/)', satir)
        if g:
            m[L]['blog'] = (g.group(1), g.group(2))
    return m


MENU = _menu_listesi()
MENU_CSS = ('<style id="hl-onz-menu">.u-urun div{right:auto;left:0;min-width:250px}[dir=rtl] .u-urun div{left:auto;right:0}'
            '.u-urun summary{border:0!important;font-size:17px!important;padding:8px 12px!important}'
            '.u-mob div a.u-alt{padding-left:24px;font-size:15px}[dir=rtl] .u-mob div a.u-alt{padding-left:10px;padding-right:24px}</style>')


# 01.01.2027 madde 7: önizlemede açık kalan Ürünler ve dil menüsü kendiliğinden kapanır (canlıda menü temanındır, bu kod oraya gitmez)
MENU_KAPAN = ('<script id="hl-onz-kapan">(function(){var m=[].slice.call(document.querySelectorAll(".u-ust details.u-dil"));'
              'function k(x){m.forEach(function(d){if(d!==x&&d.open)d.open=false;});}'
              'document.addEventListener("click",function(e){k(e.target.closest&&e.target.closest("details.u-dil"));});'
              'document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var a=document.activeElement,d=a&&a.closest&&a.closest("details.u-dil[open]");k();if(d)d.querySelector("summary").focus();});'
              'var y=0;m.forEach(function(d){d.addEventListener("toggle",function(){if(d.open){y=scrollY;k(d);}});});'
              'addEventListener("scroll",function(){if(Math.abs(scrollY-y)>40)k();},{passive:true});})();</script>')


def urun_menusu(b, L):
    """Üst menüde ilk öğeyi (Ürünler) açılır menüye çevirir, ardından Blog ekler; telefon menüsüne de ekler. Tekrar çalıştırmak güvenli."""
    if 'u-urun' in b or L not in MENU or not MENU[L]['urun']:
        return b
    h = b.find('</header>')
    bas, son = b[:h], b[h:]
    u = ''.join('<a href="' + P + 'sayfa' + y + '">' + _esc(a) + '</a>' for a, y in MENU[L]['urun'])
    bl = MENU[L]['blog']
    blog = ('<a href="' + P + 'sayfa' + bl[1] + '">' + _esc(bl[0]) + '</a>') if bl else ''
    bas = re.sub(r'(<nav class="u-menu">)<a href="#[^"]*">([^<]*)</a>',
                 lambda m: m.group(1) + '<details class="u-dil u-urun"><summary>' + m.group(2) + ' ▾</summary><div>' + u + '</div></details>' + blog,
                 bas, 1)
    ua = ''.join('<a class="u-alt" href="' + P + 'sayfa' + y + '">' + _esc(a) + '</a>' for a, y in MENU[L]['urun'])
    bas = re.sub(r'(<details class="u-mob">.*?<div>)(<a href="#[^"]*">[^<]*</a>)',
                 lambda m: m.group(1) + m.group(2) + ua + blog, bas, 1, re.S)
    return bas + MENU_CSS + son


# 15.12.2026: yazı tipi satırları (ön yükleme + @font-face + HLYedek) gerçek başlık kodundan alınır; dile göre ek ön yükleme eklentideki gibi
ON_YUKLE = {'tr': ['blinker-400-latin-ext', 'blinker-700-latin-ext'], 'ro': ['blinker-400-latin-ext', 'blinker-700-latin-ext'],
            'ru': ['commissioner-cyrillic'], 'bg': ['commissioner-cyrillic'], 'el': ['commissioner-greek'], 'ar': ['noto-sans-arabic-400']}


def yazi_tipi_basi(b, L):
    bk = open(T + '/hijyenlab-baslik-kodu.html', encoding='utf-8').read()
    on = re.findall(r'<link rel="preload" as="font"[^>]*>', bk)
    st = re.findall(r'<style id="hl-(?:blinker|noto-ar|commissioner)">[\s\S]*?</style>', bk)
    st += re.findall(r'<script id="hl-reklam-kodu">[\s\S]*?</script>', bk)  # 24. madde: reklam kodu
    on += ['<link rel="preload" as="font" type="font/woff2" href="/wp-content/uploads/hijyenlab-site/' + y + '.woff2" crossorigin>' for y in ON_YUKLE.get(L, [])]
    yeni = ''.join(on) + '\n' + '\n'.join(st)
    yeni = yeni.replace('/wp-content/uploads/hijyenlab-site/', P + 'site-gorsel/')
    i = b.find('<link rel="preload" as="font"')
    assert i > 0, L
    b = re.sub(r'<link rel="preload" as="font"[^>]*>\n?', '', b)
    b = re.sub(r'<style id="hl-(?:blinker|noto-ar|commissioner)">[\s\S]*?</style>\n?', '', b)
    b = re.sub(r'<script id="hl-reklam-kodu">[\s\S]*?</script>\n?', '', b)
    return b[:i] + yeni + '\n' + b[i:]


# 15.12.2026 (6. madde): üst menüde turuncu "Fiyat alın" (eklentideki hlk_menu_fiyat ile aynı metinler); telefon menüsünde en üstte
FIYAT = {'tr': 'Fiyat alın', 'en': 'Get a quote', 'de': 'Angebot anfordern', 'fr': 'Demander un devis', 'es': 'Pedir presupuesto',
         'ru': 'Узнать цену', 'ro': 'Cereți ofertă', 'ar': 'اطلبوا عرض سعر', 'el': 'Ζητήστε προσφορά', 'bg': 'Поискайте оферта',
         'it': 'Richiedete un preventivo'}


def menu_fiyat(b, L):
    b = re.sub(r'<a class="u-fiyat"[^>]*>[^<]*</a>', '', b)
    b = re.sub(r'<style id="hl-onz-fiyat">[\s\S]*?</style>', '', b)
    h = b.find('</header>')
    bas, son = b[:h], b[h:]
    u = P + ana_yol(L) + '#hl-atolye-uygulama'
    a = '<a class="u-fiyat" href="' + u + '">' + FIYAT[L] + '</a>'
    i = bas.find('<details class="u-dil">')
    assert i > 0, L
    bas = bas[:i] + a + bas[i:]
    m = '<details class="u-mob"><summary aria-label="Menü">☰</summary><div>'
    assert m in bas, L
    bas = bas.replace(m, m + a, 1)
    st = ('<style id="hl-onz-fiyat">.u-menu a.u-fiyat{background:#007c91;color:#fff!important;border-radius:999px;padding:8px 16px;font-weight:700;'
          'white-space:nowrap;text-decoration:none}.u-menu a.u-fiyat:hover{background:#00687a}'
          '.u-mob div a.u-fiyat{display:block;background:#007c91;color:#fff!important;border-radius:12px;text-align:center;font-weight:700;margin:0 0 8px;padding:12px}'
          # 22.12.2026 (denetim 6, kullanıcı onayı): masaüstünde menü üstte sabit; canlıda The7 "Floating navigation" ayarı (WEBMASTER_TALIMATI 2.5)
          '@media(min-width:1024px){.u-ust{position:fixed!important;top:0;left:0;right:0;z-index:9000!important}body{padding-top:77px}}</style>')
    return bas + st + son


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
    # 15.12.2026: eski kabukta ürün menüsü yanlış alan adına (atolye.hijyenlab.com/sayfa) ve eski ısıtıcı adreslerine gidiyordu
    b = b.replace('https://atolye.hijyenlab.com/sayfa/', P + 'sayfa/')
    for e, y in [('/en/towel-warmer/', '/en/hot-towel-warmer/'), ('/ar/towel-warmer/', '/ar/hot-towel-warmer/'), ('/de/handtuchwaermer/', '/de/heisstuchwaermer/'),
                 ('/fr/chauffe-serviettes/', '/fr/rechauffeur-serviettes-chaudes/'), ('/it/scaldasalviette/', '/it/scalda-salviette-calde/')]:
        b = b.replace('sayfa' + e, 'sayfa' + y)
    # 24.12.2026 madde 9: "İçeriğe atla" her sayfanın kendi içinde; kabukta kalan eski kopya ana sayfaya götürüyordu
    b = re.sub(r'<style id="hl-atla-css">.*?</style>\s*', '', b, flags=re.S)
    b = re.sub(r'<a class="hl-atla"[^>]*>[^<]*</a>\s*(<span id="hl-icerik"[^>]*></span>)?\s*(<script>/\* D3 içeriğe atla.*?</script>)?', '', b, flags=re.S)
    b = urun_menusu(b, L)
    if L != 'tr':  # 15.12.2026: bölüm kimlikleri her dilde kendi kelimesi (bolum_adresleri.py → kaynak/bolum_adresleri.json)
        ka = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kaynak', 'bolum_adresleri.json'), encoding='utf-8'))[L]
        eski = dict({k: k for k in ka}, product='urunler', references='referanslar', certificates='sertifikalar', contact='iletisim')
        eski.update({'products': 'urunler', 'unprinted': 'baskisiz', 'design-studio': 'tasarim-atolyesi', 'printing': 'baski', 'free-sample': 'ucretsiz-numune', 'faq': 'sss'})
        h = b.find('</header>')
        bas = re.sub(r'href="#([a-z-]+)"', lambda m: 'href="#' + ka[eski[m.group(1)]] + '"' if m.group(1) in eski else m.group(0), b[:h])
        b = bas + b[h:]
    b = yazi_tipi_basi(b, L)
    b = menu_fiyat(b, L)
    b = b.replace('>Αναφορές<', '>Πελάτες<')
    b = re.sub(r'<script id="hl-onz-kapan">.*?</script>', '', b, flags=re.S).replace('</header>', MENU_KAPAN + '</header>', 1)
    d = b.find('<!doctype')
    h = b.find('</header>')
    e = b.find('</style>', h) + len('</style>')
    assert 0 <= d < h < e, L
    # 16.12.2026 (madde 26): önizleme menüsü atölye alan adına gitmesin; ürün bağlantıları P + 'sayfa/...' olmalı
    assert 'atolye.hijyenlab.com' not in b[d:h], (L, 'önizleme üst menüsünde atolye.hijyenlab.com bağlantısı kaldı')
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
for f in glob.glob(W + '/site-gorsel/hl-*.css'):
    os.remove(f)  # eski sürüm ortak stil dosyaları
for f in glob.glob(T + '/gorseller/*'):
    if os.path.basename(f).startswith('hl-') and f.endswith('.css'):
        # 15.12.2026 kod toparlama: ortak stil dosyalarındaki /wp-content/uploads/ adresleri önizlemeye çevrilir
        c = open(f, encoding='utf-8').read()
        for a, b in (('/wp-content/uploads/hijyenlab-site/', 'site-gorsel/'), ('/wp-content/uploads/hijyenlab-yeni-sayfalar/', 'sayfa-gorsel/'),
                     ('/wp-content/uploads/hijyenlab-blog/', 'blog-gorsel/')):
            c = c.replace(a, P + b)
        open(W + '/site-gorsel/' + os.path.basename(f), 'w', encoding='utf-8').write(c)
        continue
    shutil.copy2(f, W + '/site-gorsel/')
for f in glob.glob(T + '/google-kare/*'):  # Google kare sayfa görselleri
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
        uk = re.search(r'\?urun=[A-Z0-9]+(?=#hl-atolye-uygulama)', open(f, encoding='utf-8').read()) if '/blog/' not in yol else None
        if uk:  # eklentideki gibi: ürün sayfasında menüdeki "Fiyat alın" o ürünle açılır
            k3 = re.sub(r'(<a class="u-fiyat" href="[^"]*?)(#hl-atolye-uygulama")', lambda m: m.group(1) + uk.group(0) + m.group(2), k3)
        hedef = W + '/sayfa' + yol
        os.makedirs(hedef, exist_ok=True)
        open(hedef + 'index.html', 'w', encoding='utf-8').write(k3 + '\n' + s + '\n</body></html>\n')
        say += 1
print(say, 'önizleme sayfası yazıldı')
