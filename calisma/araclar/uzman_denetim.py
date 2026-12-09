# 09.12.2026 · 10 ajans denetiminden kullanıcının onayladığı düzeltmeler (son_duzeltmeler kancası).
# K1 Arapça ana sayfada ölçü/sıcaklıklar soldan sağa (<bdi dir="ltr">), K3 özel koku: Oshibori istisnası yazılır,
# Y1 ürün sayfası WhatsApp mesajı ürün adını içerir, Y2 bloglara alt şerit + WhatsApp düğmesi,
# Y3 ölçüm: yazılı teklif ayrı olay (hl_yazili_teklif), numune bağlantıları hl_numune,
# Y5 360 px'de şerit tek satır (kısa metin, WhatsApp bölünmez), O1 "70–80 °C" bölünmez.
# Birden çok kez çalıştırmak güvenlidir.
import os, re, glob
from urllib.parse import quote, unquote

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
WA = 'https://wa.me/905425699869?text='


def aktif():
    return AKTIF


def metin_parcalari(t):
    """Etiket dışındaki görünür metin aralıkları (script/style hariç)."""
    out, i = [], 0
    for m in re.finditer(r'<script[^>]*>.*?</script>|<style[^>]*>.*?</style>|<!--.*?-->|<[^>]+>', t, re.S):
        if m.start() > i:
            out.append((i, m.start()))
        i = m.end()
    if i < len(t):
        out.append((i, len(t)))
    return out


def metinde(t, fn):
    yeni, son = [], 0
    for a, b in metin_parcalari(t):
        yeni.append(t[son:a]); yeni.append(fn(t[a:b])); son = b
    return ''.join(yeni) + t[son:]


# ---- K1: Arapça ölçüler ----
OLCU = re.compile(r'(?<![\d⁦])((?:\+)?\d+(?:[.,]\d+)?(?:[–-]\d+(?:[.,]\d+)?)?(?:×\d+(?:[.,]\d+)?)+|\+?\d+(?:–\d+)?[  ]?°C)(?![\d⁩])')


def arapca_olcu(t):
    def f(s):
        return OLCU.sub(lambda m: '<bdi dir="ltr">' + m.group(1) + '</bdi>', s)
    # zaten bdi içindekileri korumak için önce bdi'leri yer tutucuyla sakla
    saklı = []
    t = re.sub(r'<bdi[^>]*>.*?</bdi>', lambda m: saklı.append(m.group(0)) or f'\x00{len(saklı) - 1}\x00', t, flags=re.S)
    t = metinde(t, f)
    return re.sub(r'\x00(\d+)\x00', lambda m: saklı[int(m.group(1))], t)


# ---- K3: özel koku ----
KOKU = {
    'tr': [('20.000 adette', '20.000 adette (oshiboride 10.000 adette)'), ('20.000 adetten', '20.000 adetten (oshiboride 10.000 adetten)')],
    'en': [('2 pallets', '2 pallets (oshibori: 1 pallet)')],
    'de': [('Ab 2 Paletten', 'Ab 2 Paletten (Oshibori: ab 1 Palette)')],
    'fr': [('2 palettes', '2 palettes (oshibori : 1 palette)')],
    'es': [('2 palés', '2 palés (oshibori: 1 palé)')],
    'ru': [('2 паллет', '2 паллет (oshibori — от 1 паллеты)')],
    'ro': [('2 paleți', '2 paleți (oshibori: 1 palet)')],
    'ar': [('باليتين', 'باليتين (Oshibori: باليت واحد)')],
    'el': [('2 παλέτες', '2 παλέτες (oshibori: 1 παλέτα)')],
    'bg': [('2 палета', '2 палета (oshibori: 1 палет)')],
    'it': [('2 pallet', '2 pallet (oshibori: 1 pallet)')],
}
KOKU_KELIME = re.compile(r'koku|fragrance|scent|Duft|parfum|fragancia|аромат|miros|parfum|άρωμα|عطر|profum', re.I)


def koku(t, L):
    for e, y in KOKU[L]:
        parca, son = [], 0
        for m in re.finditer(re.escape(e), t):
            if (m.end() < len(t) and t[m.end()].isalpha()) or t[m.end():m.end() + 12].lstrip().lower().startswith('(oshibori') or not KOKU_KELIME.search(t[max(0, m.start() - 220):m.end() + 220]):
                continue
            parca.append(t[son:m.start()] + y); son = m.end()
        t = ''.join(parca) + t[son:]
    return t


# ---- Y1: ürün sayfası WhatsApp mesajı ----
MESAJ = {
    'tr': ('Merhaba, fiyat almak istiyorum: ', 'Merhaba, bilgi almak istiyorum: '),
    'en': ('Hello, I would like a price quote: ', 'Hello, I would like some information: '),
    'de': ('Hallo, ich möchte ein Preisangebot: ', 'Hallo, ich möchte Informationen: '),
    'fr': ('Bonjour, je souhaite un devis : ', 'Bonjour, je souhaite des informations : '),
    'es': ('Hola, quisiera un presupuesto: ', 'Hola, quisiera información: '),
    'ru': ('Здравствуйте, хочу узнать цену: ', 'Здравствуйте, хочу получить информацию: '),
    'ro': ('Bună ziua, aș dori o ofertă de preț: ', 'Bună ziua, aș dori informații: '),
    'ar': ('مرحبًا، أود الحصول على عرض سعر: ', 'مرحبًا، أود الحصول على معلومات: '),
    'el': ('Γεια σας, θα ήθελα μια προσφορά τιμής: ', 'Γεια σας, θα ήθελα πληροφορίες: '),
    'bg': ('Здравейте, моля за ценова оферта: ', 'Здравейте, моля за информация: '),
    'it': ('Buongiorno, vorrei un preventivo: ', 'Buongiorno, vorrei informazioni: '),
}


def baslik(t):
    m = re.search(r'<h1[^>]*>(.*?)(?:<small>|</h1>)', t, re.S)
    if not m:
        return ''
    import html as H
    return H.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()


def wa_degistir(t, mesaj, korunan=()):
    def f(m):
        eski = unquote(m.group(1))
        if ': ' in eski or any(k in eski for k in korunan) or 'Firma' in eski or 'Vergi' in eski or 'Company' in eski:
            return m.group(0)  # zaten özel ya da kurumsal teklif mesajı
        return 'href="' + WA + quote(mesaj, safe='') + '"'
    return re.sub(r'href="https://wa\.me/905425699869\?text=([^"]*)"', f, t)


def urun_wa(t, L, dosya):
    if '-isitici-' in dosya:
        return t  # ısıtıcı sayfasında ürüne özel mesaj zaten var
    ad = baslik(t)
    if not ad:
        return t
    fiyat, bilgi = MESAJ[L]
    return wa_degistir(t, (bilgi if '-sicak-soguk-' in dosya else fiyat) + ad)


# ---- Y2: blog alt şeridi ve WhatsApp düğmesi ----
WA_DUGME = {'tr': "WhatsApp'tan yazın", 'en': 'Message us on WhatsApp', 'de': 'Auf WhatsApp schreiben', 'fr': 'Écrire sur WhatsApp',
            'es': 'Escríbanos por WhatsApp', 'ru': 'Написать в WhatsApp', 'ro': 'Scrieți-ne pe WhatsApp', 'ar': 'راسلونا على واتساب',
            'el': 'Γράψτε μας στο WhatsApp', 'bg': 'Пишете ни в WhatsApp', 'it': 'Scriveteci su WhatsApp'}
BLOG_CSS = ('.hl-blog .cta-b .bt3{display:inline-flex;align-items:center;gap:8px;background:#128c48;color:#fff;border-radius:999px;'
            'padding:12px 20px;font-weight:700;text-decoration:none}.hl-blog .cta-b .bt3:hover{background:#0e7a3e}'
            '@media(max-width:760px){body.hl-serit-acik .hl-yukari{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}')
BLOG_JS = ("<script>/* Telefonda sabit alt şerit (blog) */(function(){function kur(){var b=document.querySelector('.hl-serit');"
           "if(!b)return;document.body.appendChild(b);var son=document.querySelector('.hl-yazi .cta'),gec=false,gizle=false,"
           "g=function(){var a=gec&&!gizle;b.classList.toggle('on',a);document.body.classList.toggle('hl-serit-acik',a);};"
           "var bk=false,bak=function(){bk=false;var x=window.scrollY>400;if(x!==gec){gec=x;g();}};"
           "window.addEventListener('scroll',function(){if(!bk){bk=true;requestAnimationFrame(bak);}},{passive:true});bak();"
           "if(son&&('IntersectionObserver' in window))new IntersectionObserver(function(e){gizle=e[0].isIntersecting;g();}).observe(son);}"
           "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kur);else kur();})();</script>")


def blog(t, L, serit, css):
    if 'class="hl-serit"' in t:
        return t
    ad = baslik(t)
    mesaj = MESAJ[L][1] + ad if ad else MESAJ[L][1].rstrip(': ')
    # yazı sonundaki kutuya WhatsApp düğmesi
    if 'class="cta-b"' in t and 'class="bt3"' not in t:
        t = re.sub(r'(<div class="cta-b">.*?)(</div>)', lambda m: m.group(1) + '<a class="bt3" href="' + WA + quote(mesaj, safe='') +
                   '" target="_blank" rel="noopener">' + WA_DUGME[L] + '</a>' + m.group(2), t, count=1, flags=re.S)
    k = t.find('<button type="button" class="hl-yukari"')
    if k < 0:
        return t
    fiyat = re.search(r'<a class="bt1" href="([^"]*)"', t)
    hedef = fiyat.group(1) if fiyat else ('/' if L == 'tr' else f'/{L}/') + '#hl-atolye-uygulama'
    s = serit.replace('href="#hl-atolye-uygulama"', 'href="' + hedef + '"')
    s = wa_degistir(s, mesaj)
    return t[:k] + '<style>' + css + BLOG_CSS + '</style>\n' + s + '\n' + BLOG_JS + '\n' + t[k:]


# ---- Y3: ölçüm ----
OLCUM_ESKI = "(a.closest('.hl-tkr,.hl-tekrar')||t.indexOf('tekrar')>-1)?'hl_tekrar_siparis':'hl_whatsapp'"
OLCUM_YENI = "a.closest('.hl-kurumsal')?'hl_yazili_teklif':(a.closest('.hl-tkr,.hl-tekrar')||t.indexOf('tekrar')>-1)?'hl_tekrar_siparis':'hl_whatsapp'"
NUMUNE_ESKI = "if(h.indexOf('mailto:')===0){gonder('hl_eposta',a);return;}"
NUMUNE_YENI = "if(h.indexOf('#ucretsiz-numune')>-1){gonder('hl_numune',a);return;}" + NUMUNE_ESKI


def olcum(t):
    if OLCUM_YENI not in t:
        t = t.replace(OLCUM_ESKI, OLCUM_YENI)
    if NUMUNE_YENI not in t:
        t = t.replace(NUMUNE_ESKI, NUMUNE_YENI, 1)
    return t.replace('hl_tekrar_siparis, hl_dil_secimi */', 'hl_tekrar_siparis, hl_yazili_teklif, hl_dil_secimi */')


# ---- Y5 + O1: telefon görünümü ----
SERIT_KISA = {'ro': ('Cereți o ofertă cu logoul dumneavoastră', 'Ofertă cu logo'), 'el': ('Ζητήστε προσφορά με το λογότυπό σας', 'Προσφορά με λογότυπο'),
              'bg': ('Получете оферта с Вашето лого', 'Оферта с лого'), 'ru': ('Узнайте цену с Вашим логотипом', 'Цена с логотипом'),
              'it': ('Richiedete un preventivo con il vostro logo', 'Preventivo con logo')}  # 09.12: telefonda üç satıra iniyordu
EK_CSS = ('/* 09.12.2026 */.hl-serit-w{white-space:nowrap;overflow-wrap:normal!important;hyphens:none!important}'
          '@media(max-width:380px){.hl-serit{gap:6px;padding-left:8px;padding-right:8px}.hl-serit a{font-size:15px;padding:4px 10px}}'
          '.hl-derece b{white-space:nowrap}@media(max-width:400px){.hl-derece b{font-size:40px}}')


def telefon(t, L):
    if L in SERIT_KISA:
        e, y = SERIT_KISA[L]
        t = t.replace('class="hl-serit-f" href="#hl-atolye-uygulama">' + e + '<', 'class="hl-serit-f" href="#hl-atolye-uygulama">' + y + '<')
        t = re.sub(r'(class="hl-serit-f" href="[^"]*">)' + re.escape(e) + '<', lambda m: m.group(1) + y + '<', t)
    if '/* 09.12.2026 */.hl-serit-w' not in t and '@media(prefers-reduced-motion:reduce){.hl-serit{transition:none}}' in t:
        t = t.replace('@media(prefers-reduced-motion:reduce){.hl-serit{transition:none}}',
                      '@media(prefers-reduced-motion:reduce){.hl-serit{transition:none}}' + EK_CSS)
    return t


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    import uzman_urun_serit as us
    for L in DILLER:
        ana = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            ana += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                ana += glob.glob(f'{ek}/ana.html')
        for f in ana:
            if not os.path.exists(f):
                continue
            o = t = open(f, encoding='utf-8').read()
            if L == 'ar':
                t = arapca_olcu(t)
            t = olcum(telefon(koku(t, L), L))
            yaz(f, t, o)
        p = us.parcalar(T, L)  # ana sayfadaki (güncellenmiş) şerit ve CSS
        for f in glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html'):
            o = open(f, encoding='utf-8').read()
            yaz(f, olcum(telefon(urun_wa(o, L, f), L)), o)
        for f in glob.glob(f'{T}/blog/*.html' if L == 'tr' else f'{T}/blog-diller/{L}/*.html'):
            o = open(f, encoding='utf-8').read()
            t = olcum(koku(o, L))
            if p:
                t = telefon(blog(t, L, *p), L)
            yaz(f, t, o)
