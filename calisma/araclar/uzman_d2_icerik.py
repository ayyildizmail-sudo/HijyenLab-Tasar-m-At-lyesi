# 09.12.2026 · Denetim 2: kullanıcının onayladığı içerik/görsel/hız düzeltmeleri (son_duzeltmeler kancası).
# O23 rulo/katlı/mendil ürün sayfalarının üst görseli: gerçek sahne fotoğrafı + köşede paket çizimi (11 dil).
# D7  her blog yazısına kendi kapak görseli (yazı başında + blog listesindeki kart), 11 dil.
# D8  blog listesi: masaüstünde 3 sütun, sabit en-boy oranı, açıklayıcı başlık (11 dil).
# D11 ürün sayfalarındaki emoji ikonlar yerine çizgi SVG ikon (11 dil).
# O21 Google Fonts bekletmesiz yüklenir (bg/ru/el ana sayfaları); kart görsellerine 480 px sürüm + srcset/sizes
#     (480 px dosyalar araclar/gorsel_kucuk.py ile üretilir, teslim/gorseller/ içine konur; dosya yoksa srcset eklenmez).
# D6  dil öneri şeridi çerez seçiminden sonra çıkar; sayfanın dili tarayıcı dilleri arasındaysa hiç çıkmaz.
# Birden çok kez çalıştırmak güvenlidir.
import os, re, glob

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
SITE = '/wp-content/uploads/hijyenlab-site/'
BLOG = '/wp-content/uploads/hijyenlab-blog/'
KUCUK = 480


def aktif():
    return AKTIF


def kucuk_ad(ad):
    return ad[:-5] + f'-{KUCUK}.webp'


# ---------------- O23: ürün üst görseli ----------------
SAHNE = {'rulo': 'restoran-logolu-islak-mendil', 'katli': 'otel-logolu-islak-havlu', 'mendil': 'restoran-servis-logolu-islak-mendil'}
ESKI_SAHNE = {'mendil': 'sirket-logolu-islak-mendil'}  # 10.12: kullanıcı restoran fotoğrafını seçti
SAHNE_CSS = ('/*d2-sahne*/.hl-yeni .gorsel.foto.sahne{position:relative;aspect-ratio:16/10}'
             '.hl-yeni .gorsel.foto.sahne>img:first-child{width:100%;height:100%;object-fit:cover}'
             '.hl-yeni .gorsel.foto.sahne img.paket{position:absolute;inset-inline-end:14px;bottom:14px;width:44%;max-width:250px;height:auto;'
             'object-fit:contain;background:#fff;border-radius:14px;padding:4px;box-sizing:border-box;box-shadow:0 10px 26px rgba(11,34,134,.28)}'
             '@media(max-width:760px){.hl-yeni .kahraman .gorsel.foto.sahne img.paket{height:auto;width:40%;inset-inline-end:10px;bottom:10px}}')


def SRCSET(s):
    return (f'srcset="{SITE}{s}-600.webp 600w, {SITE}{s}-800.webp 800w, {SITE}{s}-1200.webp 1200w" '
            'sizes="(max-width:760px) 58vw, 560px"')


def urun_sahne(t, tur):
    s = SAHNE[tur]
    if tur in ESKI_SAHNE:
        t = t.replace(f'{SITE}{ESKI_SAHNE[tur]}-', f'{SITE}{s}-')
    if 'gorsel foto sahne' in t:
        # telefon için 600 px sürüm (yüksek çözünürlüklü telefonlar 1200'ü seçiyordu)
        return t.replace(f'srcset="{SITE}{s}-800.webp 800w, {SITE}{s}-1200.webp 1200w" sizes="(max-width:760px) 100vw, 560px"', SRCSET(s))
    m = re.search(r'<div class="gorsel"><img src="([^"]*-paketi\.webp)" alt="([^"]*)" width="(\d+)" height="(\d+)" fetchpriority="high" decoding="async"></div>', t)
    if not m:
        return t
    yeni = (f'<div class="gorsel foto sahne"><img src="{SITE}{s}-800.webp" ' + SRCSET(s) + ' '
            f'alt="" width="1200" height="675" fetchpriority="high" decoding="async">'
            f'<img class="paket" src="{m.group(1)}" alt="{m.group(2)}" width="{m.group(3)}" height="{m.group(4)}" decoding="async"></div>')
    t = t[:m.start()] + yeni + t[m.end():]
    if '/*d2-sahne*/' not in t:
        t = t.replace('.hl-yeni .gorsel.foto img{width:100%}', '.hl-yeni .gorsel.foto img{width:100%}' + SAHNE_CSS, 1)
        if '/*d2-sahne*/' not in t:
            t = t.replace('</style>', SAHNE_CSS + '</style>', 1)
    return t


# ---------------- D11: emoji → çizgi ikon ----------------
def _svg(ic):
    return ('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ic + '</svg>')


IKON = {
    '✋': _svg('<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10V4.5a1.5 1.5 0 0 1 3 0V10"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v7"/>'
              '<path d="M8 11.5V9a1.5 1.5 0 0 0-3 0v4.5a7 7 0 0 0 7 7h.5a5.5 5.5 0 0 0 5.5-5.5V13"/>'),
    '✓': _svg('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
    '★': _svg('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    '☀': _svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>'),
    '🍽': _svg('<path d="M5 3v7a2 2 0 0 0 2 2v9M9 3v7a2 2 0 0 1-2 2M7 3v6"/><path d="M17 21V3c-2 1.5-3 4-3 7v4h3"/>'),
    '🛵': _svg('<path d="M5 8h9l-1.5 9H6.5z"/><path d="M8 8V6.5a2.5 2.5 0 0 1 5 0V8"/><path d="M15 12h3.5l2 3.5"/><circle cx="18.5" cy="18" r="2"/><path d="M13 18h3.5"/>'),
    '🏨': _svg('<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 10h4a1 1 0 0 1 1 1v10"/><path d="M2.5 21h19"/>'
              '<path d="M7.5 8h1M10.5 8h1M7.5 12h1M10.5 12h1M7.5 16h1M10.5 16h1"/>'),
    '☕': _svg('<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"/>'),
    '🏢': _svg('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M9 15h1.5M13.5 15H15"/><path d="M10.5 21v-3h3v3"/>'),
    '🎁': _svg('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8c-1-3-5.5-4-5.5-1.5S10 8 12 8zM12 8c1-3 5.5-4 5.5-1.5S14 8 12 8z"/>'),
    '▭': _svg('<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M6 8v8M18 8v8"/>'),
    '▢': _svg('<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M6 7.5h12M6 16.5h12"/>'),
    '◎': _svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>'),
    '◷': _svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    '🎪': _svg('<path d="M12 3v3"/><path d="M12 3l3 1.2-3 1.2"/><path d="M3 12l9-6 9 6"/><path d="M4.5 11v9.5h15V11"/><path d="M10 20.5v-5h4v5"/>'),
}


def ikonlar(t):
    return re.sub(r'<div class="ikon">([^<]{1,3})</div>',
                  lambda m: '<div class="ikon">' + IKON[m.group(1).replace('️', '')] + '</div>' if m.group(1).replace('️', '') in IKON else m.group(0), t)


# ---------------- D7 / D8: blog kapakları ve liste ----------------
# yazı no → (klasör, dosya, kırpma) · 's' = hijyenlab-site, 'b' = hijyenlab-blog; 'f' fotoğraf (kırp), 'c' ürün (sığdır)
KAPAK = {
    1: ('s', 'logolu-rulo-islak-havlu-25x30.webp', 'c'),
    2: ('b', 'blog-oshibori-yesil-cay.webp', 'f'),
    3: ('s', 'sicak-soguk-rulo-islak-havlu.webp', 'c'),
    4: ('b', 'rulo-islak-havlu-paketi-olcek.webp', 'c'),
    5: ('s', 'islak-havlu-ambalaj-tasarimi.webp', 'c'),
    6: ('s', 'selefonlu-baskili-islak-havlu-paketi.webp', 'c'),
    7: ('b', 'islak-havlu-kokusu-flambeau.webp', 'c'),
    8: ('s', 'oshibori-otel.webp', 'f'),
    9: ('s', 'oshibori-spa.webp', 'f'),
    10: ('b', 'blog-soguk-havlu-buzdolabi.webp', 'c'),
    11: ('s', 'ucretsiz-numune-rulo-islak-havlu.webp', 'c'),
    12: ('s', 'restoran-logolu-islak-mendil-800.webp', 'f'),
    13: ('s', 'logolu-islak-mendil-7x12.webp', 'c'),
    14: ('s', 'baskisiz-rulo-islak-havlu.webp', 'c'),
    15: ('b', 'islak-havlu-isiticisi-bm41.webp', 'c'),
    16: ('b', 'blog-ucakta-sicak-havlu.webp', 'f'),
    17: ('s', 'renkli-baskili-islak-havlu-paketi.webp', 'c'),
    18: ('b', 'blog-sicak-havlu-tepside.webp', 'f'),
    19: ('s', 'sirket-logolu-islak-mendil-800.webp', 'f'),
    20: ('s', 'otel-logolu-islak-havlu-800.webp', 'f'),
    21: ('s', 'ucretsiz-numune-katli-islak-havlu.webp', 'c'),
}
# 12.12.2026: gorseller SEO adlarina gecti (uzman_d9_gorsel_ad); kapaklar yeni adlarla aranir
from uzman_d9_gorsel_ad import hedef as _yeni_ad
KAPAK = {n: (k, _yeni_ad(ad) or ad, c) for n, (k, ad, c) in KAPAK.items()}
BLOG_BASLIK = {
    'tr': 'Islak havlu rehberi ve blog', 'en': 'Wet towel guide and blog', 'de': 'Ratgeber und Blog zu feuchten Tüchern',
    'fr': 'Guide et blog des serviettes humides', 'es': 'Guía y blog de toallas húmedas', 'it': 'Guida e blog sulle salviette rinfrescanti',
    'ru': 'Гид и блог о влажных полотенцах', 'ro': 'Ghid și blog despre șervețele umede', 'ar': 'دليل ومدونة المناشف المبللة',
    'el': 'Οδηγός και blog για υγρές πετσέτες', 'bg': 'Наръчник и блог за мокри кърпи'}
BLOG_CSS = ('/*d2-blog*/.hl-blog.liste{max-width:1180px}'
            '.hl-blog .kart .r.f{padding:0;position:relative;overflow:hidden}.hl-blog .kart .r.f img{position:absolute;inset:0;object-fit:cover}'
            '@media(min-width:900px){.hl-blog .kartlar{grid-template-columns:repeat(3,minmax(0,1fr))}.hl-blog .kart h2{font-size:19px}}'
            '.hl-blog figure.kapak{padding:0;overflow:hidden;aspect-ratio:16/9;margin:20px 0 24px}'
            '.hl-blog figure.kapak img{width:100%;height:100%;object-fit:cover;border-radius:0}'
            '.hl-blog figure.kapak.c{padding:18px}.hl-blog figure.kapak.c img{object-fit:contain}')


def kapak_url(n):
    k, ad, _ = KAPAK[n]
    return (SITE if k == 's' else BLOG) + ad


def kapak_kaynak(T, n):
    k, ad, _ = KAPAK[n]
    return f'{T}/gorseller/{ad}' if k == 's' else f'{T}/blog/gorseller/{ad}'


def boyut(yol):
    try:
        from PIL import Image
        with Image.open(yol) as im:
            return im.size
    except Exception:
        return None


def srcset(T, url, yol, sizes):
    """480 px sürüm teslim/gorseller/ içinde varsa srcset + sizes özniteliği."""
    ad = os.path.basename(url)
    b = boyut(yol)
    if not b or b[0] <= KUCUK + 80 or not os.path.exists(f'{T}/gorseller/{kucuk_ad(ad)}'):
        return ''
    return f' srcset="{SITE}{kucuk_ad(ad)} {KUCUK}w, {url} {b[0]}w" sizes="{sizes}"'


def css_ekle(t, isaret, css):
    if isaret in t:
        return t
    return t.replace('</style>', css + '</style>', 1)


def blog_yazi(t, T, n):
    if 'class="kapak' in t or n not in KAPAK:
        return t
    url = kapak_url(n)
    g = re.search(r'<p class="giris">.*?</p>', t, re.S)
    if not g:
        return t
    ilk = re.search(r'<img src="([^"]+)"', t[g.end():])
    if ilk and ilk.group(1) == url:
        return t
    b = boyut(kapak_kaynak(T, n)) or (1200, 675)
    fig = (f'\n  <figure class="kapak {KAPAK[n][2]}"><img src="{url}"'
           + srcset(T, url, kapak_kaynak(T, n), '(max-width:860px) 100vw, 760px')
           + f' alt="" width="{b[0]}" height="{b[1]}" fetchpriority="high" decoding="async"></figure>')
    son = t[g.end():].replace(' fetchpriority="high" decoding="async"', ' loading="lazy" decoding="async"', 1)
    t = t[:g.end()] + fig + son
    return css_ekle(t, '/*d2-blog*/', BLOG_CSS)


def blog_liste(t, T, L):
    t = re.sub(r'<h1>[^<]*</h1>(<p class="giris">)', lambda m: '<h1>' + BLOG_BASLIK[L] + '</h1>' + m.group(1), t, count=1)
    t = t.replace('<div class="hl-blog"', '<div class="hl-blog liste"', 1)
    sayac = [0]

    def kart(m):
        sayac[0] += 1
        n = sayac[0]
        if n not in KAPAK:
            return m.group(0)
        url = kapak_url(n)
        sinif = 'r f' if KAPAK[n][2] == 'f' else 'r'
        ss = srcset(T, url, kapak_kaynak(T, n), '(max-width:600px) 92vw, (max-width:900px) 45vw, 340px')
        b = boyut(kapak_kaynak(T, n))
        wh = f' width="{b[0]}" height="{b[1]}"' if b else ''
        return f'<div class="{sinif}"><img src="{url}"{ss} alt=""{wh} loading="lazy" decoding="async"></div>'
    t = re.sub(r'<div class="r(?: f)?"><img [^>]*></div>', kart, t)
    return css_ekle(t, '/*d2-blog*/', BLOG_CSS)


# ---------------- O21: yazı tipi ve kart görselleri ----------------
def yazi_tipi(t):
    def f(m):
        u = m.group(1)
        return ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
                f'<link rel="preload" as="style" href="{u}" onload="this.onload=null;this.rel=\'stylesheet\'">'
                f'<noscript><link rel="stylesheet" href="{u}"></noscript>')
    return re.sub(r'(?<!<noscript>)<link rel="stylesheet" href="(https://fonts\.googleapis\.com/css2\?[^"]*display=swap)">', f, t)


KART = re.compile(r'<img src="([^"]*?)((?:[a-z]{2}-)?(?:logolu-rulo-islak-havlu-25x30|logolu-katli-islak-havlu-20x25|logolu-islak-mendil-7x12|'
                  r'logolu-oshibori-pamuklu-islak-havlu|islak-havlu-isiticisi-bm41)\.webp)"(?![^>]*srcset)')


def kart_gorsel(t, T):
    def f(m):
        on, ad = m.group(1), m.group(2)
        if not (on.endswith('/hijyenlab-site/') or on.endswith('/site-gorsel/')):
            return m.group(0)
        b = boyut(f'{T}/gorseller/{ad}')
        if not b or not os.path.exists(f'{T}/gorseller/{kucuk_ad(ad)}'):
            return m.group(0)
        return (f'<img src="{on}{ad}" srcset="{on}{kucuk_ad(ad)} {KUCUK}w, {on}{ad} {b[0]}w" '
                f'sizes="(max-width:600px) 88vw, (max-width:960px) 44vw, 360px"')
    return KART.sub(f, t)


def kucuk_listesi(T):
    """gorsel_kucuk.py için: (kaynak dosya, teslim/gorseller altındaki 480 px dosya adı)."""
    out = {}
    for f in glob.glob(f'{T}/gorseller/*.webp'):
        if KART.search(f'<img src="{SITE}{os.path.basename(f)}"'):
            out[kucuk_ad(os.path.basename(f))] = f
    for n in KAPAK:
        y = kapak_kaynak(T, n)
        b = boyut(y)
        if b and b[0] > KUCUK + 80:
            out[kucuk_ad(os.path.basename(y))] = y
    return sorted((v, k) for k, v in out.items())


# ---------------- D6: dil öneri şeridi ----------------
ESKI_DIL = "if(!o||o===su)return;"
YENI_DIL = ("for(var j=0;j<L.length;j++){if(String(L[j]).slice(0,2).toLowerCase()===su)return;}"
            "if(!o||o===su)return;")
ESKI_GOSTER = "b.hidden=false;})();"
YENI_GOSTER = ("function cs(){try{return !!localStorage.getItem('hl-cerez');}catch(e){return true;}}"
               "function goster(){b.hidden=false;}"
               "function bekle(){if(!document.querySelector('.hl-cerez')||cs()){goster();return;}"
               "document.addEventListener('click',function z(e){var q=e.target.closest&&e.target.closest('.hl-c-kabul,.hl-c-red,.hl-c-kaydet');"
               "if(q){document.removeEventListener('click',z);setTimeout(function(){if(cs())goster();},250);}});}"
               "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bekle);else bekle();})();")


def dil_seridi(t):
    if 'navigator.languages' not in t or 'function goster(){b.hidden=false;}' in t:
        return t
    i = t.find('navigator.languages')
    a, b = t.rfind('<script', 0, i), t.find('</script>', i)
    s = t[a:b]
    if ESKI_DIL not in s or ESKI_GOSTER not in s:
        return t
    s = s.replace(ESKI_DIL, YENI_DIL, 1)
    s = s[::-1].replace(ESKI_GOSTER[::-1], YENI_GOSTER[::-1], 1)[::-1]
    return t[:a] + s + t[b:]


# ---------------- kanca ----------------
def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in DILLER:
        # ana sayfalar ve bölüm dosyaları (teslim + önizleme kopyaları)
        ana = [f'{T}/hijyenlab-ana-sayfa-{L}.html'] + glob.glob(f'{T}/{L}/hijyenlab-*-bolumu.html')
        if L == 'tr':
            ana += glob.glob(f'{T}/hijyenlab-*-bolumu.html')
        for ek in ekler:
            ana += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                ana += glob.glob(f'{ek}/ana.html')
        for f in ana:
            if not os.path.exists(f):
                continue
            o = open(f, encoding='utf-8').read()
            yaz(f, kart_gorsel(dil_seridi(yazi_tipi(o)), T), o)
        # ürün sayfaları
        for f in glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html'):
            o = open(f, encoding='utf-8').read()
            t = ikonlar(o)
            m = re.search(r'hijyenlab-(rulo|katli|mendil)-' + L + r'\.html$', f)
            if m:
                t = urun_sahne(t, m.group(1))
            yaz(f, t, o)
        # blog
        d = f'{T}/blog' if L == 'tr' else f'{T}/blog-diller/{L}'
        for f in sorted(glob.glob(d + '/[0-9][0-9]-*.html')):
            o = open(f, encoding='utf-8').read()
            n = int(os.path.basename(f)[:2])
            yaz(f, blog_liste(o, T, L) if n == 0 else blog_yazi(o, T, n), o)
