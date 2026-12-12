"""10 ajans denetiminden kullanıcının onayladığı site düzeltmeleri (12.12.2026; reports/ajans-denetim/).

A) Yazım ve görseller
   - oshibori yazımı: görsel açıklamaları (alt), Google açıklamaları ve cümle düzeninde yazılan dillerin başlıkları
     (fr es it ro el bg ru). Türkçe ekli biçim de ("Oshiboriyi" → "oshiboriyi"), "l’Oshibori" → "l’oshibori".
     Cümle başı, "HijyenLab Oshibori" ürün adı, Almanca ve Arapça değişmez. TR/EN başlıkları başlık yazımıdır, kalır.
   - Blogda aynı bilgiyi iki kez veren parantez: ilki kalır ("(oshibori: 1 pallet) (1 pallet for oshibori)").
   - Yabancı dillerin bloglarında Türkçe yazılı paket görselleri yerine ana sayfanın o dildeki görselleri.
B) Telefonda iletişim
   - Ana sayfa telefonda: iletişim kartlarında numara ve e-posta yazar; alt bilgide telefon, e-posta, adres ve
     Instagram görünür (yabancı dillerde de numara).
   - Sabit alt şerit: görünürken kaydırma payı (scroll-padding-bottom) şerit kadar; gizliyken düğmeleri Tab sırasından
     çıkar (inert).
   - Erişilebilir adlar ekrandaki yazıyla başlar: "İncele: Rulo ıslak havlu", şeritte "Telefonla arayın: 0542 569 98 69",
     "E-mail: info@hijyenlab.com"; gizlilik penceresinin adı içindeki başlık.
   - Telefondaki yatay şeritler (ürünler, adımlar, Pantone, belgeler): ad + tabindex=0 (div'lerde role=region;
     liste olanlar liste kalır, yalnız ad ve klavye odağı alır).
C) Tasarım küçükleri
   - Telefonda "Tasarımdan pakete" kartlarının üstü kesilmez (şeride üst boşluk).
   - Arapça yazı tipi: Noto Sans Arabic yerelden (yazi-tipi/noto-sans-arabic-*.woff2, OFL). "Blinker" ailesine Arapça
     harf aralığıyla eklenir: sayfa stilleri değişmeden Arapça harfler bu yazı tipiyle çizilir; yalnız Arapça sayfada iner.
   - Isıtıcı sayfasında "Fiyat alın" düğmesi turuncu (diğer ürün sayfalarındaki gibi).
   - Telefonda ana başlık bölüm başlıklarından büyük (dil başına).
   - Masaüstünde ikinci açılış düğmesi alt satıra inince içeride başlamaz; "aşağı kaydır" simgesi çerçeve kenarına binmez.
D) Isıtıcı kartı: %10 indirim cümlesi masaüstünde de görünür (paylaşım kartı etiketleri paylasim_uret.py'de).
Birden çok kez çalıştırmak güvenlidir.
"""
import glob
import json
import os
import re
import shutil

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
BURA = os.path.dirname(os.path.abspath(__file__))
FONT_KAYNAK = os.path.join(BURA, '..', 'yazi-tipi')
P = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'
SITE = '/wp-content/uploads/hijyenlab-site/'

# ---------------------------------------------------------------- A1) oshibori yazımı
CUMLE_DUZENI = ('fr', 'es', 'it', 'ro', 'el', 'bg', 'ru')  # başlıkları cümle düzeninde yazılan diller
OSH = re.compile(r"(?<=[\s’'(«„“])(?<![.!?·:|–—]\s)(?<!HijyenLab\s)Oshibori(?![-‑])")


def osh(s, L):
    if L in ('de', 'ar'):
        return s
    return OSH.sub('oshibori', s)


def alt_osh(t, L):
    if L in ('de', 'ar'):
        return t
    return re.sub(r'(\salt=")([^"]*)(")', lambda m: m.group(1) + osh(m.group(2), L) + m.group(3), t)


BASLIK_ET = r'(?:Başlık|Title|Titel|Titre|Título|Заголовок|Titlu|العنوان|Τίτλος|Titolo|Заглавие)'
ACIK_ET = r'(?:Açıklama|Description|Beschreibung|Descripción|Описание|Descriere|الوصف|Περιγραφή|Descrizione)'


def seo_txt(t, dil_bul):
    sat = t.split('\n')
    for i, s in enumerate(sat):
        m = re.match(r'^(\s*(' + BASLIK_ET + '|' + ACIK_ET + r'):\s+)(.*)$', s)
        if not m:
            continue
        L = dil_bul(i, sat)
        if not L:
            continue
        if re.match(BASLIK_ET + '$', m.group(2)) and L not in CUMLE_DUZENI:
            continue
        sat[i] = m.group(1) + osh(m.group(3), L)
    return '\n'.join(sat)


def dil_yukari(i, sat):
    for j in range(i, -1, -1):
        m = re.match(r'^([A-Z]{2})\s', sat[j])
        if m and m.group(1).lower() in DILLER:
            return m.group(1).lower()
    return None


# ---------------------------------------------------------------- A2) çift parantez
CIFT = re.compile(r'(\([^()<>]*oshibori[^()<>]*\))\s*\([^()<>]*oshibori[^()<>]*\)', re.I)


def cift_parantez(t):
    return CIFT.sub(lambda m: m.group(1), t)


# ---------------------------------------------------------------- A3) blogda dile çevrilmiş paket görselleri
def blog_gorsel(t, L):
    if L == 'tr':
        return t
    t = re.sub(r'(hijyenlab-site/)(logolu-rulo-islak-havlu-25x30(?:-480)?\.webp)', r'\g<1>' + L + r'-\2', t)
    # (yabanci kopyanin adi sonra uzman_d9_gorsel_ad ile o dilin kelimelerine cevrilir)
    # ölçü görseli: dildeki sürümü (480'lik küçük kopyası yok; srcset kalkar, 745 px tek dosya yeter)
    t = re.sub(r'(<img src="/wp-content/uploads/hijyenlab-blog/)rulo-islak-havlu-paketi-(?:olcek|gercek-boyut)\.webp"'
               r' srcset="[^"]*"(?: sizes="[^"]*")?',
               r'\g<1>' + L + '-rulo-islak-havlu-paketi-olcek.webp"', t)
    return t


# ---------------------------------------------------------------- B) erişilebilir adlar
NUMARA = {'tr': '0542 569 98 69'}


def adlar(t, L):
    # "İncele →" → "İncele: Rulo ıslak havlu"
    t = re.sub(r'(<a class="hl-detay"[^>]*?aria-label=")([^"]*)("[^>]*>)([^<]*)',
               lambda m: detay_yap(m, L), t)

    # şerit: numara / e-posta adı okunur
    def serit(m):
        etiket, href = m.group(3), m.group(2)
        if href.startswith('tel:'):
            ek = NUMARA.get(L, '+90 542 569 98 69')
        else:
            ek = href[len('mailto:'):]
        if ek in etiket:
            return m.group(0)
        return m.group(1) + etiket + ': ' + ek + m.group(4)
    t = re.sub(r'(<a class="hl-serit-t" href="((?:tel|mailto):[^"]+)" aria-label=")([^"]*)(")', serit, t)
    # gizlilik penceresinin adı: içindeki başlık
    i = t.find('<dialog class="hl-gizlilik"')
    if i >= 0:
        j = t.find('</dialog>', i)
        k = t.find('<h2 class="hl-kvkk-bas">', i)
        if 0 <= k < j:
            t = t[:k] + '<h2 class="hl-kvkk-bas" id="hl-gz-b">' + t[k + len('<h2 class="hl-kvkk-bas">'):]
        if 'id="hl-gz-b"' in t[i:j + 30]:
            t = re.sub(r'<dialog class="hl-gizlilik" id="gizlilik" aria-label="[^"]*">',
                       '<dialog class="hl-gizlilik" id="gizlilik" aria-labelledby="hl-gz-b">', t)
    return t


def detay_yap(m, L):
    gorunen = re.sub(r'[→←›‹]', '', m.group(4)).strip()
    eski = m.group(2)
    if not gorunen or eski.startswith(gorunen):
        return m.group(0)
    urun = eski.split('–')[-1].strip()
    return m.group(1) + gorunen + ': ' + urun + m.group(3) + m.group(4)


# ---------------------------------------------------------------- B/C/D) ana sayfa stili ve betiği
SERIT_AD = {
    'tr': ('Ürünler, yana kaydırın', 'Üretim adımları, yana kaydırın', 'Pantone yılın renkleri, yana kaydırın', 'Belgeler, yana kaydırın'),
    'en': ('Products, scroll sideways', 'Production steps, scroll sideways', 'Pantone colours of the year, scroll sideways', 'Certificates, scroll sideways'),
    'de': ('Produkte, seitlich scrollen', 'Produktionsschritte, seitlich scrollen', 'Pantone-Farben des Jahres, seitlich scrollen', 'Zertifikate, seitlich scrollen'),
    'fr': ('Produits, faites défiler sur le côté', 'Étapes de production, faites défiler sur le côté', 'Couleurs Pantone de l’année, faites défiler sur le côté', 'Certificats, faites défiler sur le côté'),
    'es': ('Productos, desplace lateralmente', 'Pasos de producción, desplace lateralmente', 'Colores Pantone del año, desplace lateralmente', 'Certificados, desplace lateralmente'),
    'ru': ('Продукция, прокрутите в сторону', 'Этапы производства, прокрутите в сторону', 'Цвета года Pantone, прокрутите в сторону', 'Сертификаты, прокрутите в сторону'),
    'ro': ('Produse, derulați lateral', 'Etapele de producție, derulați lateral', 'Culorile anului Pantone, derulați lateral', 'Certificate, derulați lateral'),
    'ar': ('المنتجات، مرّروا أفقيًا', 'مراحل الإنتاج، مرّروا أفقيًا', 'ألوان العام من Pantone، مرّروا أفقيًا', 'الشهادات، مرّروا أفقيًا'),
    'el': ('Προϊόντα, κύλιση στο πλάι', 'Στάδια παραγωγής, κύλιση στο πλάι', 'Χρώματα της χρονιάς Pantone, κύλιση στο πλάι', 'Πιστοποιητικά, κύλιση στο πλάι'),
    'bg': ('Продукти, превъртете встрани', 'Етапи на производството, превъртете встрани', 'Цветове на годината Pantone, превъртете встрани', 'Сертификати, превъртете встрани'),
    'it': ('Prodotti, scorrete di lato', 'Fasi di produzione, scorrete di lato', 'Colori Pantone dell’anno, scorrete di lato', 'Certificati, scorrete di lato'),
}
# telefonda ana başlık küçük yazılan diller: başlık 32 px, bölüm başlıkları 30 px (TR, RO, AR'de başlık zaten 36 px)
KUCUK_H1 = ('en', 'de', 'fr', 'es', 'ru', 'el', 'bg', 'it')
X = ':not(#hl-x1):not(#hl-x2)'  # özgüllük artırıcı (mevcut !important kurallarının üstüne çıkar)

CSS_ORTAK = (
    # D) ısıtıcı kartında %10 indirim cümlesi masaüstünde de
    'html body section.hl-urunler #hl-isitici .hl-govde>p.hl-d7-isk' + X + '{display:block;color:#a5441c;font-weight:600}'
    # B) şerit görünürken kaydırma payı; seçilen öğe şeridin altında kalmaz
    '@media(max-width:860px){html:has(body.hl-serit-acik:not(.hl-cerez-acik)){scroll-padding-bottom:96px}}'
    # C) masaüstü: ikinci düğme alt satıra inince içeride başlamaz (aralık birinci düğmenin sonunda)
    '@media(min-width:961px){html body .hl-ac a.hl-ikinci' + X + '{margin-inline-start:0}'
    'html body .hl-ac a.hl-fiyat' + X + '{margin-inline-end:10px}'
    # C) "aşağı kaydır" simgesi fotoğraf çerçevesinin kenarına binmez (soldaki metin sütununa alınır)
    'html:not([dir=rtl]) body .hl-ac .hl-asagi' + X + '{left:calc(50% - 46px)}}'
    '@media(max-width:600px){'
    # C) adım kartlarının üstü kesilmez
    'html body section.hl-bka.hl-bka .hl-hat' + X + '{padding-top:24px!important}'
    # B) iletişim kartlarında numara ve e-posta yazar
    'html body section.hl-ilb .hl-kartlar .hl-kanal' + X + ' b{display:block!important;font-size:15px!important;line-height:1.25!important;overflow-wrap:anywhere}'
    # B) alt bilgi iletişim sütunu (telefon, e-posta, adres, Instagram) telefonda görünür
    'html body footer.hl-alt div.hl-alt-k' + X + ':has(a[href^="tel:"]){display:flex!important;flex-direction:column;align-items:flex-start;gap:6px;margin-top:18px}'
    'html body footer.hl-alt div.hl-alt-k' + X + ':has(a[href^="tel:"])>b{display:block!important}'
    '}'
)


def css(L):
    c = CSS_ORTAK
    if L in KUCUK_H1:
        c += ('@media(max-width:600px){html body .hl-ac h1' + X + '{font-size:32px!important;line-height:1.08!important}'
              'html body section[class*="hl-"] h2' + X + '{font-size:30px!important}}')
    return '<style id="hl-d8">' + c + '</style>'


def js(L):
    ad = json.dumps(SERIT_AD.get(L, SERIT_AD['en']), ensure_ascii=False)
    return ('<script id="hl-d8-js">(function(){function k(){try{'
            # gizli alt şeridin düğmeleri Tab sırasından çıkar
            'var s=document.querySelector(".hl-serit");if(s){var g=function(){s.inert=!s.classList.contains("on");};'
            'new MutationObserver(g).observe(s,{attributes:true,attributeFilter:["class"]});g();}'
            # telefonda yatay şeritler: ad + klavye odağı
            'if(window.matchMedia("(max-width:600px)").matches){var a=' + ad + ';'
            '["section.hl-urunler .hl-izgara","section.hl-bka .hl-hat","section.hl-ek-b .yr-iz","section.hl-sr .hl-belgeler"].forEach(function(q,i){'
            'var e=document.querySelector(q);if(!e)return;e.setAttribute("tabindex","0");e.setAttribute("aria-label",a[i]);'
            'if(e.tagName==="DIV")e.setAttribute("role","region");});}'
            '}catch(e){}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",k);else k();})();</script>')


ESKI = re.compile(r'<style id="hl-d8">.*?</style>(?:<script id="hl-d8-js">.*?</script>)?\n?', re.S)


def ana_stil(t, L):
    if 'class="hl-urunler"' not in t:
        return t
    t = ESKI.sub('', t)
    blok = css(L) + js(L)
    i = t.rfind('</body>')
    if i < 0:
        return t.rstrip('\n') + '\n' + blok + '\n'
    return t[:i] + blok + '\n' + t[i:]


# ürün ve blog sayfaları: şerit davranışı (ana sayfa dışı)
SAYFA_CSS = ('<style id="hl-d8">@media(max-width:860px){html:has(body.hl-serit-acik:not(.hl-cerez-acik)){scroll-padding-bottom:96px}}</style>')
SAYFA_JS = ('<script id="hl-d8-js">(function(){function k(){var s=document.querySelector(".hl-serit");if(!s)return;'
            'var g=function(){s.inert=!s.classList.contains("on");};new MutationObserver(g).observe(s,{attributes:true,attributeFilter:["class"]});g();}'
            'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",k);else k();})();</script>')


def sayfa_stil(t):
    if 'class="hl-serit"' not in t or 'class="hl-urunler"' in t:
        return t
    t = ESKI.sub('', t)
    blok = SAYFA_CSS + SAYFA_JS
    i = t.rfind('</body>')
    if i < 0:
        return t.rstrip('\n') + '\n' + blok + '\n'
    return t[:i] + blok + '\n' + t[i:]


# ---------------------------------------------------------------- C) ısıtıcı sayfası düğmesi
def isitici_dugme(t):
    return re.sub(r'<a class="btn a"( href="[^"]*\?urun=BM41#hl-atolye-uygulama")', r'<a class="btn f"\1', t)


# ---------------------------------------------------------------- C) Arapça yazı tipi
AR_ARALIK = ('U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, '
             'U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC')
AR_DOSYA = ['noto-sans-arabic-400.woff2', 'noto-sans-arabic-600.woff2', 'noto-sans-arabic-OFL.txt']


def ar_css(taban):
    r = ''
    for aile in ('Blinker', 'Noto Sans Arabic'):
        r += ("@font-face{font-family:'%s';font-style:normal;font-weight:300 500;font-display:swap;src:url(%snoto-sans-arabic-400.woff2) format('woff2');unicode-range:%s}"
              "@font-face{font-family:'%s';font-style:normal;font-weight:600 800;font-display:swap;src:url(%snoto-sans-arabic-600.woff2) format('woff2');unicode-range:%s}"
              % (aile, taban, AR_ARALIK, aile, taban, AR_ARALIK))
    return ('<style id="hl-noto-ar">/* Noto Sans Arabic · SIL Open Font License 1.1 · lisans: ' + taban +
            'noto-sans-arabic-OFL.txt · yalnız Arapça harflerde iner */' + r + '</style>')


def _blinker_sonrasi(t, blok):
    if 'id="hl-noto-ar"' in t:
        return re.sub(r'<style id="hl-noto-ar">.*?</style>', lambda m: blok, t, count=1, flags=re.S)
    i = t.find('<style id="hl-blinker">')
    if i < 0:
        return t
    j = t.find('</style>', i) + len('</style>')
    return t[:j] + blok + t[j:]


def font_dosyalari(T):
    for f in AR_DOSYA:
        k, h = os.path.join(FONT_KAYNAK, f), os.path.join(T, 'gorseller', f)
        if os.path.exists(k) and (not os.path.exists(h) or open(k, 'rb').read() != open(h, 'rb').read()):
            shutil.copy2(k, h)


# ---------------------------------------------------------------- uygula
def oku(f):
    return open(f, encoding='utf-8').read()


def teslim_dosyalari(T):
    out = []
    for L in DILLER:
        out.append((f'{T}/hijyenlab-ana-sayfa-{L}.html', L))
        out += [(f, L) for f in glob.glob(f'{T}/yeni-sayfalar/{L}/*.html')]
        if L == 'tr':
            out += [(f, L) for f in glob.glob(f'{T}/hijyenlab-*-bolumu.html') + glob.glob(f'{T}/blog/*.html')]
        else:
            out += [(f, L) for f in glob.glob(f'{T}/{L}/*.html') + glob.glob(f'{T}/blog-diller/{L}/*.html')]
    return [(f, L) for f, L in out if os.path.isfile(f)]


def isle(t, L, f):
    t = alt_osh(t, L)
    t = cift_parantez(t)
    if '/blog' in f or os.path.basename(f).startswith('blog-'):
        t = blog_gorsel(t, L)
    t = adlar(t, L)
    if 'isitici' in os.path.basename(f):
        t = isitici_dugme(t)
    t = ana_stil(t, L)
    t = sayfa_stil(t)
    return t


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for f, L in teslim_dosyalari(T):
        t = o = oku(f)
        yaz(f, isle(t, L, f), o)
    for f in [f'{T}/hijyenlab-seo-basliklar.txt', f'{T}/yeni-sayfalar/seo-basliklar-ve-adresler.txt']:
        if os.path.isfile(f):
            t = o = oku(f)
            yaz(f, seo_txt(t, dil_yukari), o)
    for L in DILLER:
        f = f'{T}/blog/seo-basliklar-ve-adresler.txt' if L == 'tr' else f'{T}/blog-diller/{L}/seo-basliklar-ve-adresler.txt'
        if os.path.isfile(f):
            t = o = oku(f)
            yaz(f, seo_txt(t, lambda i, s, L=L: L), o)
    f = f'{T}/hijyenlab-baslik-kodu.html'
    if os.path.isfile(f):
        t = o = oku(f)
        m = re.search(r'var BAS=(\{.*?\});', t)
        if m:
            bas = json.loads(m.group(1))
            for L, v in bas.items():
                if L in CUMLE_DUZENI:
                    v[0] = osh(v[0], L)
                v[1] = osh(v[1], L)
            t = t[:m.start(1)] + json.dumps(bas, ensure_ascii=False) + t[m.end(1):]
        t = _blinker_sonrasi(t, ar_css(SITE))
        yaz(f, t, o)
    font_dosyalari(T)
    for ek in ekler:
        # İtalyanca kaynak (it_on2): teslimdeki İtalyanca dosyalarla aynı düzeltmeler
        for f in glob.glob(f'{ek}/ana.html') + glob.glob(f'{ek}/blog-*.html') + glob.glob(f'{ek}/hijyenlab-*-it.html'):
            t = o = oku(f)
            yaz(f, isle(t, 'it', f), o)
        # önizleme: Arapça sayfaların başlığına yazı tipi (kabuk ana sayfadan kopyalanır, ürün sayfalarına da geçer)
        for f in glob.glob(ek + '/ana-sayfa/ar/index.html') + glob.glob(ek + '/sayfa/ar/**/*.html', recursive=True):
            t = o = oku(f)
            yaz(f, _blinker_sonrasi(t, ar_css(P + 'site-gorsel/')), o)
