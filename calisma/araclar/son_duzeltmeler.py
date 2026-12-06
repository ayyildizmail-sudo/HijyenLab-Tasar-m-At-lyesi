# Teslim dosyalarına son düzeltmeler (5 firma denetimi sonrası).
# Derleme betikleri (derle.py, teslim3.py, blog_teslim.py, derle_it.py, dil_paket.py) teslim/ klasörünü
# yeniden yazdığı için bu betik HER DERLEMEDEN SONRA çalıştırılmalı. Birden çok kez çalıştırmak güvenlidir.
# Kullanım: python3 calisma/araclar/son_duzeltmeler.py [ek klasör ...]
#   ek klasör: aynı dosya adlarını taşıyan başka kopyalar (ör. önizleme klasörü)
import os, re, sys, glob

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # calisma/
T = K + '/teslim'
degisen = []


def yaz(f, t, o):
    if t != o:
        open(f, 'w', encoding='utf-8').write(t)
        degisen.append(os.path.relpath(f, K))


# 1) Oshibori sayfaları: "Kimler için" bölümünde .ic kapsayıcısı kapanmıyordu (59 açılış / 58 kapanış div).
for f in glob.glob(T + '/yeni-sayfalar/*/hijyenlab-oshibori-*.html'):
    t = o = open(f, encoding='utf-8').read()
    if t.count('<div') != t.count('</div>'):
        t = re.sub(r'(<div class="sektor s5">(?:\s*<div>.*?</div>)+\s*</div>)(</section>)', r'\1</div>\2', t, count=1, flags=re.S)
    assert t.count('<div') == t.count('</div>'), f
    yaz(f, t, o)

# 2) İspanyolca ana sayfa başlığı ıslak mendil sayfasıyla aynıydı. Ana sayfa genel üretici başlığı alır.
ES_ESKI = 'Toallitas húmedas personalizadas con logo | HijyenLab'
ES_YENI = 'Fabricante de toallitas húmedas con logo | HijyenLab'
for f in [T + '/hijyenlab-baslik-kodu.html']:
    t = o = open(f, encoding='utf-8').read()
    t = t.replace('"es": ["' + ES_ESKI + '"', '"es": ["' + ES_YENI + '"')
    yaz(f, t, o)
f = T + '/hijyenlab-seo-basliklar.txt'
t = o = open(f, encoding='utf-8').read()
t = re.sub(r'(ES  /es/\n  Título:\s+)' + re.escape(ES_ESKI), lambda m: m.group(1) + ES_YENI, t)
yaz(f, t, o)
for ek in sys.argv[1:]:  # önizleme kopyası: ana-sayfa/es/index.html
    for f in glob.glob(ek + '/ana-sayfa/es/index.html'):
        t = o = open(f, encoding='utf-8').read()
        t = t.replace('<title>' + ES_ESKI, '<title>' + ES_YENI).replace('content="' + ES_ESKI, 'content="' + ES_YENI)
        yaz(f, t, o)

# 3) Masaüstü CLS (0,16–0,28): "hl-ilk-ekran" stil bloğu açılış bölümünden SONRA geliyordu.
#    Tarayıcı açılışı önce eski ölçülerle çiziyor, blok okununca bölüm 32 px yukarı kayıyordu.
#    Blok, açılış bölümünün hemen önüne taşınır.
def ilk_ekran(t):
    m = re.search(r'<style id="hl-ilk-ekran">.*?</style>\n?', t, re.S)
    ac = t.find('<section class="hl-ac"')
    if not m or ac < 0 or m.start() < ac:
        return t
    blok = m.group(0)
    t = t[:m.start()] + t[m.end():]
    return t[:ac] + blok + t[ac:]


ana = glob.glob(T + '/hijyenlab-ana-sayfa-*.html') + glob.glob(T + '/hijyenlab-acilis-bolumu.html') + glob.glob(T + '/*/hijyenlab-acilis-bolumu.html')
for ek in sys.argv[1:]:
    ana += glob.glob(ek + '/**/*.html', recursive=True)
for f in ana:
    t = o = open(f, encoding='utf-8').read()
    yaz(f, ilk_ekran(t), o)

# 4) Ürün ve blog sayfalarında görseller: ilki öncelikli, diğerleri gecikmeli yüklenir
#    (ürün sayfası ilk açılışta 740 KB indiriyordu).
def gecikmeli(t):
    n = [0]

    def r(m):
        tag = m.group(0)
        if 'loading=' in tag or 'fetchpriority=' in tag:
            n[0] += 1
            return tag
        n[0] += 1
        ek = ' fetchpriority="high" decoding="async"' if n[0] == 1 else ' loading="lazy" decoding="async"'
        return tag[:-1].rstrip('/').rstrip() + ek + '>'
    return re.sub(r'<img\b[^>]*>', r, t)


sayfalar = glob.glob(T + '/yeni-sayfalar/*/*.html') + glob.glob(T + '/blog/*.html') + glob.glob(T + '/blog-diller/*/*.html')
for f in sayfalar:
    t = o = open(f, encoding='utf-8').read()
    yaz(f, gecikmeli(t), o)

# 5) Otomatik oynayan video ilk açılışta 634 KB indiriyordu. Artık ekrana yaklaşınca yüklenir;
#    "hareketi azalt" tercihi olan ziyaretçide kendiliğinden oynamaz, oynatma düğmesi görünür.
VIDEO_JS = ('<script>(function(){var v=document.querySelectorAll("video[data-hl-src]");if(!v.length)return;'
            'var az=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;'
            'function y(e){if(e.dataset.hlSrc){e.src=e.dataset.hlSrc;delete e.dataset.hlSrc;}'
            'if(az){e.controls=true;}else{var p=e.play();if(p&&p.catch)p.catch(function(){});}}'
            'if(!("IntersectionObserver" in window)){v.forEach(y);return;}'
            'var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){y(x.target);io.unobserve(x.target);}});},{rootMargin:"300px"});'
            'v.forEach(function(e){io.observe(e);});})();</script>')


def video(t):
    t2 = re.sub(r'<video src="([^"]+)"([^>]*?) autoplay([^>]*)>',
                lambda m: '<video data-hl-src="' + m.group(1) + '"' + m.group(2) + m.group(3) + ' preload="none">', t)
    if t2 != t and 'video[data-hl-src]' not in t2:
        i = t2.rfind('</video>') + len('</video>')
        t2 = t2[:i] + VIDEO_JS + t2[i:]
    return t2


for f in sayfalar:
    t = o = open(f, encoding='utf-8').read()
    yaz(f, video(t), o)

# 6) Mikrodalga cümlesi: mikrodalga fırında sıcaklık değil güç ayarlanır; "100°C" ifadesi 11 dilde çıkarıldı.
B = r'[\s  ]'
MIKRO = [
    (r"(mikrodalga(?:da| fırında) ortalama) 100°C'de (10 saniye)", r'\1 \2'),
    (B + r'at around 100' + B + r'?°C', ''),
    (B + r'bei rund 100' + B + r'?°C', ''),
    (r',' + B + r'a unos 100' + B + r'?°C', ''),
    (r',' + B + r'la (?:circa|aproximativ) 100' + B + r'?°C', ''),
    (B + r'при температуре около 100' + B + r'?°C', ''),
    (B + r'при около 100' + B + r'?°C', ''),
    (r',' + B + r'στους 100' + B + r'?°C περίπου', ''),
    (B + r'a circa 100' + B + r'?°C', ''),
    (r',' + B + r'à environ 100' + B + r'?°C', ''),
    (B + r'على حرارة 100 درجة مئوية تقريبًا', ''),
    (r'micro-ondes, suffit', 'micro-ondes suffit'),
]


def mikro(t):
    for a, b in MIKRO:
        t = re.sub(a, b, t)
    return t


metin = [f for f in glob.glob(T + '/**/*', recursive=True) if f.endswith(('.html', '.txt'))]
for ek in sys.argv[1:]:
    metin += [f for f in glob.glob(ek + '/**/*', recursive=True) if f.endswith(('.html', '.txt'))]
for f in metin:
    t = o = open(f, encoding='utf-8').read()
    yaz(f, mikro(t), o)

print(len(degisen), 'dosya değişti')
for d in degisen:
    print(' ', d)
