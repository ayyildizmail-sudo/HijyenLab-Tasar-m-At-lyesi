# Teslim dosyalarına son düzeltmeler (5 firma denetimi sonrası).
# Derleme betikleri (derle.py, teslim3.py, blog_teslim.py, derle_it.py, dil_paket.py) teslim/ klasörünü
# yeniden yazdığı için bu betik HER DERLEMEDEN SONRA çalıştırılmalı. Birden çok kez çalıştırmak güvenlidir.
# Kullanım: python3 calisma/araclar/son_duzeltmeler.py [ek klasör ...]
#   ek klasör: aynı dosya adlarını taşıyan başka kopyalar (ör. önizleme klasörü)
import os, re, sys, glob
# 15.12.2026 EMEKLİ: kod toparlamadan sonra kaynak calisma/kaynak/, derleme araclar/yap.py.
# Bu zincir yeni teslim üzerinde çalışırsa yamaları ikinci kez uygular; bu yüzden durdurulur.
if os.path.isdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kaynak')) and '--eski-zincir' not in sys.argv:
    sys.exit('son_duzeltmeler.py emekli: derleme için python3 araclar/yap.py kullanın (NOTLAR.md, 15.12.2026).')
sys.argv = [a for a in sys.argv if a != '--eski-zincir']

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # calisma/
T = K + '/teslim'
degisen = []
DILLER = {'tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'}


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

# 7) AB dillerindeki sayfalarda (de, fr, es, it, ro, el, bg) ihracat haritasından İran ve Rusya yayları çıkarıldı
#    (AB alıcılarının uyum kontrolünde olumsuz okunabilir). TR, EN, RU, AR sayfaları olduğu gibi kalır.
AB = ['de', 'fr', 'es', 'it', 'ro', 'el', 'bg']
YAY = re.compile(r'<path d="M851 152 Q(?:888 139 926 169|861 102 870 89)"><title>[^<]*</title></path>')
hedef = []
for L in AB:
    hedef += glob.glob(f'{T}/hijyenlab-ana-sayfa-{L}.html') + glob.glob(f'{T}/{L}/*.html')
    for ek in sys.argv[1:]:
        hedef += glob.glob(f'{ek}/ana-sayfa/{L}/**/*.html', recursive=True) + glob.glob(f'{ek}/{L}/**/*.html', recursive=True)
        if L == 'it':  # İtalyanca önizleme klasörü (it_on2/ana.html)
            hedef += glob.glob(f'{ek}/ana.html')
for f in hedef:
    t = o = open(f, encoding='utf-8').read()
    yaz(f, YAY.sub('', t), o)

# 8) Ürün ve blog sayfalarına tıklama ölçümü (ana sayfadaki betiğin aynısı; çerez yazmaz,
#    izin ve GTM karar verir; iki kez yüklense de bir kez çalışır).
ana_tr = open(T + '/hijyenlab-ana-sayfa-tr.html', encoding='utf-8').read()
m = re.search(r"<script>\n/\* ÖLÇÜM:.*?</script>", ana_tr, re.S)
OLCUM = m.group(0) if m else None
# Blog ve ürün sayfasından site içi geçişler (ürün sayfası, numune, blog yazısı): hl_ic_baglanti
OLCUM2 = ('<script>/* ÖLÇÜM 2: site içi bağlantı tıklamaları → hl_ic_baglanti (hedef = tıklanan adres) */'
          '(function(){if(window.hl_olcum2)return;window.hl_olcum2=1;window.dataLayer=window.dataLayer||[];'
          'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;'
          'var h=a.getAttribute("href")||"";if(h.charAt(0)!=="/"||h.charAt(1)==="/")return;'
          'var v={hedef:h.slice(0,100),kaynak:location.pathname.slice(0,100),dil:document.documentElement.lang||""};'
          '(function(){window.dataLayer.push(arguments);})("event","hl_ic_baglanti",v);'
          'window.dataLayer.push({event:"hl_ic_baglanti",hl_hedef:v.hedef,hl_kaynak:v.kaynak,hl_dil:v.dil});},true);})();</script>')
if OLCUM:
    for f in sayfalar:
        t = o = open(f, encoding='utf-8').read()
        if 'window.hl_olcum' not in t:
            t = t.rstrip('\n') + '\n' + OLCUM + '\n'
        if 'window.hl_olcum2' not in t:
            t = t.rstrip('\n') + '\n' + OLCUM2 + '\n'
        yaz(f, t, o)

# 9) Blog yazılarına yazar ve tarih: görünür satır + BlogPosting şemasında datePublished/dateModified.
#    Tarih teslim tarihidir; webmaster yayımladığı gün TARIH değerini değiştirip betiği yeniden çalıştırabilir.
TARIH = '2026-12-06'
YAZAR = {'tr': ('HijyenLab üretim ekibi', '6 Aralık 2026'), 'en': ('HijyenLab production team', '6 December 2026'),
         'de': ('HijyenLab-Produktionsteam', '6. Dezember 2026'), 'fr': ('Équipe de production HijyenLab', '6 décembre 2026'),
         'es': ('Equipo de producción de HijyenLab', '6 de diciembre de 2026'), 'ru': ('Производственная команда HijyenLab', '6 декабря 2026 г.'),
         'ro': ('Echipa de producție HijyenLab', '6 decembrie 2026'), 'ar': ('فريق الإنتاج في HijyenLab', '6 ديسمبر 2026'),
         'el': ('Ομάδα παραγωγής HijyenLab', '6 Δεκεμβρίου 2026'), 'bg': ('Производственият екип на HijyenLab', '6 декември 2026 г.'),
         'it': ('Team di produzione HijyenLab', '6 dicembre 2026')}


def blog_yazar(t, L):
    if '<article class="hl-yazi">' not in t or '"blogPost"' in t:  # blog ana sayfası (liste) hariç
        return t
    ad, gun = YAZAR[L]
    if 'class="hl-yazar"' not in t:
        t = re.sub(r'(<div class="ust"><span>[^<]*</span>[^<]*)(</div>)',
                   lambda m: m.group(1) + ' · <span class="hl-yazar">' + ad + '</span> · <time datetime="' + TARIH + '">' + gun + '</time>' + m.group(2), t, count=1)
    t = re.sub(r'<span class="hl-yazar">[^<]*</span>', '<span class="hl-yazar">' + ad + '</span>', t)
    if '"datePublished"' not in t:
        t = t.replace('"@type": "BlogPosting", ', '"@type": "BlogPosting", "datePublished": "' + TARIH + 'T09:00:00+03:00", "dateModified": "' + TARIH + 'T09:00:00+03:00", ', 1)
    if '.hl-yazar{' not in t:
        t = t.replace('</style>', '.hl-yazi .ust .hl-yazar{all:unset;font-weight:600}\n</style>', 1)
    return t


for f in glob.glob(T + '/blog/*.html') + glob.glob(T + '/blog-diller/*/*.html'):
    L = next((p for p in f.replace(os.sep, '/').split('/') if p in DILLER), 'tr')
    t = o = open(f, encoding='utf-8').read()
    yaz(f, blog_yazar(t, L), o)

# 10) Resmî adres (kaşedeki, kullanıcı kararı 06.12): Esentepe Mah. Talatpaşa Cad. No:5/6, 34394 Şişli / İstanbul
#     Sitenin her yerinde "Talatpaşa Cad. No:5 ... Levent" yerine. Kaynak dosyalara da uygulanır.
ADRES = [
    (r'Talatpaşa Cad\. No:5([,،]) (34394 )?Levent', r'Esentepe Mah. Talatpaşa Cad. No:5/6\1 \g<2>Şişli'),
    (r'Talatpaşa Cad\. No:5([,،]) (34394 )?ليفنت', r'Esentepe Mah. Talatpaşa Cad. No:5/6\1 \g<2>شيشلي'),
    (r'("addressLocality":\s*")Levent', r'\1Şişli'),
    (r'(?<!Esentepe Mah\. )Talatpaşa Cad\. No:5(?!/6)', 'Esentepe Mah. Talatpaşa Cad. No:5/6'),
]


def adres(t):
    for a, b in ADRES:
        t = re.sub(a, b, t)
    return t


hepsi = [f for f in glob.glob(K + '/**/*', recursive=True)
         if f.endswith(('.html', '.txt', '.php', '.json', '.py', '.js'))
         and '/research_notes/' not in f and '/reports/' not in f and not f.endswith('son_duzeltmeler.py')]
for ek in sys.argv[1:]:
    hepsi += [f for f in glob.glob(ek + '/**/*', recursive=True) if f.endswith(('.html', '.txt', '.js'))]
for f in hepsi:
    try:
        t = o = open(f, encoding='utf-8').read()
    except (UnicodeDecodeError, IsADirectoryError):
        continue
    yaz(f, adres(t), o)

# 11) Blog girişlerinde kalıplar (İyi haber / Bu yazıda / Peki…?) 11 dilde sadeleştirildi (araclar/giris_sade.py).
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from giris_sade import GIRIS
BOS = r'(?:[   ]|&nbsp;)'
GIRIS_RE = []
for L, ciftler in GIRIS.items():
    for eski, yeni in ciftler:
        desen = BOS.join(re.escape(p) for p in eski.split(' ')) if not eski.startswith(' ') else BOS + BOS.join(re.escape(p) for p in eski[1:].split(' '))
        GIRIS_RE.append((re.compile(desen), yeni))


def giris(t):
    for d, y in GIRIS_RE:
        t = d.sub(lambda m: y, t)
    return t


for f in hepsi:
    if f.endswith('giris_sade.py'):
        continue
    try:
        t = o = open(f, encoding='utf-8').read()
    except (UnicodeDecodeError, IsADirectoryError):
        continue
    yaz(f, giris(t), o)

# 12) GDPR bölümü (gizlilik penceresinde 10. madde) + Impressum / yasal bilgiler + alt bilgi bağlantısı
#     8 dil: de fr es it ro el bg en (kullanıcı onayı 06.12). Metinler: araclar/gdpr_impressum.py
import gdpr_impressum as GI
NOT_P = '<p style="font-size:14px;color:#5f6b76;margin-top:22px">'
ESKI_KLIK = "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-hl-gizlilik]');if(a)ac(e);});"
YENI_KLIK = ("document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-hl-gizlilik]');if(a){ac(e);"
             "var h=a.getAttribute('data-hl-hedef');var x=h&&document.getElementById(h);if(x)setTimeout(function(){x.scrollIntoView();},30);}});")
ESKI_HASH = "if(location.hash==='#gizlilik')ac();"
YENI_HASH = ("if(location.hash==='#gizlilik')ac();if(location.hash==='#impressum'){ac();var x=document.getElementById('hl-impressum');"
             "if(x)setTimeout(function(){x.scrollIntoView();},30);}")


def gdpr(t, L):
    if NOT_P not in t and 'id="hl-gdpr"' not in t:
        return t
    # sıra: KVKK 1–9 → GDPR (10) → çeviri notu → Impressum (pencerenin sonu)
    t = re.sub(r'<section id="hl-gdpr">.*?</section>\n', '', t, flags=re.S)
    t = re.sub(r'<section id="hl-impressum">.*?</section>\n?', '', t, flags=re.S)
    t = t.replace(NOT_P, GI.gdpr_html(L) + '\n' + NOT_P, 1)
    i = t.find(NOT_P)
    j = t.find('</p>', i) + len('</p>')
    t = t[:j] + '\n' + GI.imp_html(L) + t[j:]
    if 'data-hl-hedef="hl-impressum"' not in t:
        t = re.sub(r'(<span class="hl-alt-l"><a href="#gizlilik" data-hl-gizlilik>[^<]*</a>)',
                   lambda m: m.group(1) + '<a href="#impressum" data-hl-gizlilik data-hl-hedef="hl-impressum">' + GI.METIN[L]['link'] + '</a>', t, count=1)
    else:
        t = re.sub(r'(data-hl-hedef="hl-impressum">)[^<]*', lambda m: m.group(1) + GI.METIN[L]['link'], t)
    t = t.replace(ESKI_KLIK, YENI_KLIK)
    ek_hash = YENI_HASH[len(ESKI_HASH):]
    while ek_hash + ek_hash in t:  # önceki hatalı çalıştırmanın tekrarlarını temizle
        t = t.replace(ek_hash + ek_hash, ek_hash)
    if ek_hash not in t:
        t = t.replace(ESKI_HASH, YENI_HASH)
    return t


for L in GI.METIN:
    hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
    for ek in sys.argv[1:]:
        hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
        if L == 'it':
            hedef += glob.glob(f'{ek}/ana.html')
    for f in hedef:
        if os.path.exists(f):
            t = o = open(f, encoding='utf-8').read()
            yaz(f, gdpr(t, L), o)

# 13) Ana sayfa kısaltma (06.12.2026 onaylı): Ürünler/Baskı/Baskısız sıkılaştırma, 11 dil (ana_kisalt.py).
import ana_kisalt as AK
for L in sorted(DILLER):
    hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
    for ek in sys.argv[1:]:
        hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
        if L == 'tr':  # önizleme sitesinde Türkçe ana sayfa kökte
            hedef += glob.glob(f'{ek}/ana-sayfa/index.html')
        if L == 'it':
            hedef += glob.glob(f'{ek}/ana.html')
    for f in hedef:
        if os.path.exists(f):
            t = o = open(f, encoding='utf-8').read()
            yaz(f, AK.kisalt(t, L), o)

# 14) Uzman incelemesi düzeltmeleri (07.12.2026, kullanıcı onaylı):
#     uzman_ana.py  → ana sayfalar, başlık kodu, llms.txt (görseller siteye, atölye → WhatsApp, Google izinden sonra, CE ifadesi)
#     uzman_urun_blog.py → ürün ve blog sayfaları (iç bağlantılar, Product şeması, Arapça sayı yönü, yazı tipi, başlıklar)
#     uzman_atolye_dil.py → yabancı ana sayfalarda çok dilli atölye (AKTIF=False iken kapalı)
#     Her modülün uygula(T, yaz, ekler) işlevi vardır; birden çok kez çalıştırmak güvenlidir.
#     uzman_d6_sade.py → sade ana sayfa (11.12.2026, kullanıcı onaylı; metinler uzman_d6_metin.py, 11 dil + it_on2)
#     uzman_d6_isitici.py → BM41 sayfasında havluyla birlikte %10 indirim cümlesi (11 dil)
#     uzman_d6_temizlik.py → numune kargo günü site genelinden kalkar, TR oshibori yazımı, beyaz zeminli kesitlere multiply
#     uzman_d7_inceleme.py → Claude incelemesi (11.12.2026): telefonda ince çerez şeridi, ISO rozet numarası, meta oshibori yazımı, BG birimleri
#     uzman_d7_mobil.py → telefonda kısa ana sayfa (11.12.2026, 11 dil)
#     uzman_d8_ajans.py → 10 ajans denetimi düzeltmeleri (12.12.2026): oshibori yazımı, blog görselleri, telefonda iletişim, erişilebilir adlar, Arapça yazı tipi
#     uzman_d9_gorsel_ad.py → SEO görsel adları (12.12.2026, kullanıcı onaylı): Türkçe adlar düzelir, yabancı dil kopyaları kendi dilinde adlanır
#     uzman_d10_numune.py → numune düğmesi atölyenin numune formunu açar + e-posta bağlantısı; yabancı ölçüler yazısında farklı kapak (12.12.2026)
for _m in ('uzman_ana', 'uzman_urun_blog', 'uzman_atolye_dil', 'uzman_son', 'uzman_urun_serit', 'uzman_imla', 'uzman_form', 'uzman_denetim', 'uzman_d2_metin', 'uzman_d2_icerik', 'uzman_d2_gorunum', 'uzman_d3_gorunum', 'uzman_atolye_olcum', 'uzman_d3_teknik', 'uzman_d3_adlar', 'uzman_d4_dugme', 'uzman_d4_sira', 'uzman_d4_kart_geri', 'uzman_d5_son', 'uzman_d6_sade', 'uzman_d6_temizlik', 'uzman_d6_isitici', 'uzman_d7_inceleme', 'uzman_d7_mobil', 'uzman_d8_ajans', 'uzman_d9_gorsel_ad', 'uzman_d10_numune'):
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), _m + '.py')):
        __import__(_m).uygula(T, yaz, sys.argv[1:])

print(len(degisen), 'dosya değişti')
for d in degisen[:40]:
    print(' ', d)
