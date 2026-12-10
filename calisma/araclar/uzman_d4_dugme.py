# 10.12.2026 · Denetim 4 (20 site karşılaştırması, kullanıcı onaylı): düğme hiyerarşisi + küçük teknik düzeltmeler.
# son_duzeltmeler kancası; birden çok kez çalıştırmak güvenlidir (ikinci çalıştırma değişiklik yapmaz).
#
# 1) Düğme hiyerarşisi
#    - Birincil: koyu turuncu #a8420c dolgulu "Logonuzla fiyat alın" (açılış, ürün kartları, telefon şeridi, baskısız,
#      ürün sayfası "btn f"). Ürün kartlarındaki "Bu ürünle fiyat alın" metni şeritteki birincil metne iner;
#      data-urun (atölyede ürün seçimi) aynen kalır. Baskısız düğmesi metnini korur (logosuz ürün; "logonuzla" yanlış olur).
#    - İkincil: "Ücretsiz numune" çerçeveli (açılışta beyaz çerçeve; açık zeminde mevcut lacivert çerçeve).
#      Açılıştaki telefon/WhatsApp (yabancı dillerde WhatsApp/e-posta) kutucukları KALIR (kullanıcı kararı 10.12);
#      ilk sürümde kaldırılmışlardı, eksikse araclar/veri/d4_ilt.json'daki özgün hâlleriyle birincil düğmenin önüne geri konur.
#      Numune bölümündeki "WhatsApp'tan iste" düğmesi metin bağlantısına döner (form düğmesinin altında).
#    - WhatsApp + telefon/e-posta: tek yuvarlak "iletişim" düğmesi; basınca küçük bir menü açılır.
#      Telefonda alt şeridin sağında (şeritte birincil düğme + iletişim düğmesi), masaüstünde sağ altta yüzer.
#      Şerit HTML'i değişmez (uzman_urun_serit / uzman_denetim şeridi ana sayfadan kopyalıyor); düzen tarayıcıda
#      küçük bir betikle kurulur, betik çalışmazsa eski şerit görünür. Bağlantılar ve GA olayları aynı kalır.
# 2) Teknik (görünüm değişmez)
#    a) H1 alt satırı (.hl-h1-alt, display:block) önüne boşluk: arama motoru ve ekran okuyucu "üreticisi Logolu" okur.
#    b) Blinker 600/700 latin woff2 için preload (başlık kodu ve önizleme sayfaları; adres mevcut @font-face'ten alınır).
#    c) Ana sayfalardaki 4 gömülü (base64) WebP görsel teslim/gorseller altına dosya olarak çıkar, site yoluyla bağlanır.
import os, re, glob, base64, hashlib, json

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
SITE = '/wp-content/uploads/hijyenlab-site/'
TURUNCU, KOYU = '#a8420c', '#8f370a'

ILK_RE = re.compile(r'\n?<style id="hl-d4-ilk">.*?</style>', re.S)
BLOK_RE = re.compile(r'<style id="hl-d4-dugme">.*?</style>\n?(?:<script id="hl-d4-dugme-js">.*?</script>\n?)?', re.S)
D3_ILK_RE = re.compile(r'<style id="hl-d3-ilk">.*?</style>', re.S)
D2_ILK_RE = re.compile(r'\n?<style id="hl-d2-ilk">.*?</style>', re.S)

# Gömülü görseller: içerik özeti (md5, ilk 8) → dosya adı
GOMULU = {'78fa81c9': 'ana-gomulu-isitici-bm41.webp', '5be57f53': 'ana-gomulu-referans-yedi-mehmet.webp',
          'db62e484': 'ana-gomulu-baskisiz-rulo-25x25.webp', 'a4e06ddc': 'ana-gomulu-baskisiz-katli.webp'}


def aktif():
    return AKTIF


# ---------------- 1) düğmeler: HTML ----------------
def metin(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s)).strip()


ILT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'veri', 'd4_ilt.json'), encoding='utf-8'))


def acilis(t, L):
    """Açılış: iletişim kutucukları kalır (eksikse geri konur); birincilin arkasına ikincil "ücretsiz numune" düğmesi."""
    i = t.find('<section class="hl-ac"')
    if i < 0:
        return t
    j = t.find('</section>', i)
    bas, ac, son = t[:i], t[i:j], t[j:]
    if 'class="hl-ilt"' not in ac and L in ILT:
        k = ac.find('<a class="hl-fiyat"')
        if k >= 0:
            r = ac.rfind('\n', 0, k)
            ac = ac[:r] + ILT[L] + ac[r:]
    if 'class="hl-ikinci"' not in ac:
        m = re.search(r'<a class="hl-b hl-form"[^>]*>(.*?)</a>', t, re.S)
        f = re.search(r'<a class="hl-fiyat"[^>]*>.*?</a>', ac, re.S)
        if m and f:
            ac = ac[:f.end()] + '\n    <a class="hl-ikinci" href="#ucretsiz-numune">' + metin(m.group(1)) + '</a>' + ac[f.end():]
    return bas + ac + son


def kartlar(t):
    """Ürün kartlarındaki "Bu ürünle fiyat alın" → şeritteki birincil metin (data-urun aynen kalır)."""
    s = re.search(r'<a class="hl-serit-f"[^>]*>(.*?)</a>', t, re.S)
    i = t.find('<section class="hl-urunler"')
    if not s or i < 0:
        return t
    j = t.find('</section>', i)
    yeni = metin(s.group(1))
    blok = re.sub(r'(<a class="hl-kart-buton"[^>]*>)(.*?)(</a>)', lambda m: m.group(1) + yeni + m.group(3), t[i:j], flags=re.S)
    return t[:i] + blok + t[j:]


def h1_bosluk(t):
    return re.sub(r'(?<=[^\s>])<span class="hl-h1-alt">', ' <span class="hl-h1-alt">', t)


def gomulu(t, taban, T):
    def f(m):
        veri = m.group(1)
        ad = GOMULU.get(hashlib.md5(veri.encode()).hexdigest()[:8])
        if not ad:
            return m.group(0)
        h = os.path.join(T, 'gorseller', ad)
        if not os.path.exists(h):
            open(h, 'wb').write(base64.b64decode(veri))
        return taban + ad
    return re.sub(r'data:image/webp;base64,([A-Za-z0-9+/=]+)', f, t)


# ---------------- 2b) yazı tipi preload ----------------
def preload(t):
    if 'id="hl-blinker"' not in t or 'blinker-700-latin.woff2" crossorigin>' in t:
        return t
    m = re.search(r"src:url\(([^)]*?)blinker-600-latin\.woff2\)", t)
    if not m:
        return t
    taban = m.group(1)
    link = ''.join('<link rel="preload" as="font" type="font/woff2" href="%sblinker-%s-latin.woff2" crossorigin>' % (taban, w)
                   for w in ('600', '700'))
    i = t.find('<style id="hl-blinker">')
    return t[:i] + link + '\n' + t[i:]


# ---------------- 1) düğmeler: CSS + JS ----------------
def css_ilk():
    """Açılış düğmeleri (ilk ekran: açılış stilinin hemen arkasında, CLS olmasın)."""
    return ('/* d4-ilk */'
            'html body .hl-ac a.hl-fiyat,html body .hl-ac a.hl-ikinci{position:relative;z-index:2}'  # görsel çerçevesinin gölgesi üstüne binmesin
            'html body .hl-ac a.hl-fiyat{background:%(t)s;color:#fff;border-color:%(t)s;box-shadow:0 8px 20px rgba(4,12,48,.28)}'
            'html body .hl-ac a.hl-fiyat:hover{background:%(k)s;color:#fff}'
            'html body .hl-ac a.hl-ikinci{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;'
            'margin-inline-start:10px;padding:10px 22px;min-height:44px;box-sizing:border-box;border:2px solid rgba(255,255,255,.9);'
            'border-radius:999px;background:transparent;color:#fff;font-weight:700;font-size:17px;line-height:1.2;text-decoration:none}'
            'html body .hl-ac a.hl-ikinci:hover{background:rgba(255,255,255,.14)}'
            'html body .hl-ac a.hl-fiyat:focus-visible,html body .hl-ac a.hl-ikinci:focus-visible{outline:3px solid #fff;outline-offset:3px}'
            '@media(max-width:960px){html body .hl-ac a.hl-ikinci{display:flex;order:5;margin:10px 0 0;font-size:16px}}'
            # telefon (390×844): telefon/WhatsApp kutuları geri geldi; turuncu düğme çerez bandının üstünde, ilk ekranda kalsın
            '@media(max-width:560px){html body .hl-ac .hl-sag{min-height:272px;margin-top:14px}'
            'html body .hl-ac .hl-pk{transform:translateY(-50%%) scale(.86);transform-origin:0 50%%}'
            'html body .hl-ac .hl-ilt{margin-top:14px}html body .hl-ac .hl-ilt a{padding:4px 12px 4px 4px}'
            'html body .hl-ac .hl-ilt .hl-i{width:40px;height:40px}html body .hl-ac .hl-ilt .hl-i svg{width:21px;height:21px}'
            'html body .hl-ac a.hl-fiyat{margin-top:10px}}'
            % {'t': TURUNCU, 'k': KOYU})


def css():
    return ('/* d4-dugme */'
            # birincil: ürün kartları, baskısız, ürün sayfası, şerit
            'html body .hl-urunler a.hl-kart-buton:not(.hl-ikincil),html body .hl-bz a.hl-buton,html body .hl-yeni a.btn.f'
            '{background:%(t)s;color:#fff;border-color:%(t)s;box-shadow:none}'
            'html body .hl-urunler a.hl-kart-buton:not(.hl-ikincil):hover,html body .hl-bz a.hl-buton:hover,html body .hl-yeni a.btn.f:hover'
            '{background:%(k)s;color:#fff}'
            '.hl-serit a.hl-serit-f{background:%(t)s!important;color:#fff!important;border-color:%(t)s!important}'
            # numune bölümü: form düğmesi önde (ikincil), WhatsApp metin bağlantısı
            '.hl-nm .hl-butonlar a.hl-form{order:1}'
            'html body .hl-nm .hl-butonlar a.hl-b.hl-wa{order:2;background:none;color:#0b2286;font-size:16px;padding:10px 4px;'
            'min-height:44px;text-decoration:underline;text-underline-offset:3px;box-shadow:none}'
            'html body .hl-nm .hl-butonlar a.hl-b.hl-wa:hover{background:none;color:#1638c4}'
            'html body .hl-nm .hl-butonlar a.hl-b.hl-wa svg{color:#108043;fill:#108043;width:20px;height:20px}'
            # iletişim düğmesi (betik .hl-yz-hazir ekler)
            '.hl-yz{position:relative;flex:0 0 48px}'
            '.hl-yz-b{width:48px;height:48px;padding:0;border:0;border-radius:50%%;background:#0b2286;color:#fff;display:grid;'
            'place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(11,34,134,.28)}'
            '.hl-yz-b:hover{background:#1638c4}.hl-yz-b:focus-visible{outline:3px solid #9fe2ff;outline-offset:3px}'
            '.hl-yz-b svg{width:24px;height:24px}.hl-yz-b .x,.hl-yz-b[aria-expanded="true"] .k{display:none}'
            '.hl-yz-b[aria-expanded="true"] .x{display:block}'
            '.hl-yz-p{position:absolute;bottom:calc(100%% + 12px);inset-inline-end:0;min-width:230px;padding:8px;'
            'background:#fff;border-radius:16px;box-shadow:0 12px 32px rgba(11,34,134,.28);display:flex;flex-direction:column;gap:6px}'
            '.hl-yz-p[hidden]{display:none}'
            '.hl-serit .hl-yz-p a.hl-serit-w,.hl-serit .hl-yz-p a.hl-serit-t{flex:none!important;width:100%%;justify-content:flex-start;'
            'min-height:48px;padding:6px 14px!important;border-radius:12px;font-size:16px!important;white-space:nowrap;'
            'overflow-wrap:normal!important;hyphens:none!important;box-sizing:border-box;text-decoration:none}'
            '.hl-serit .hl-yz-p a{display:flex;align-items:center;gap:10px;font-weight:700;line-height:1.15;text-align:start}'
            '.hl-serit .hl-yz-p a svg{width:22px!important;height:22px!important;flex:none}'
            '.hl-serit .hl-yz-p a.hl-serit-w{background:#108043!important;color:#fff!important}'
            '.hl-serit .hl-yz-p a.hl-serit-w:hover{background:#0c6a37!important}'
            '.hl-serit .hl-yz-p a.hl-serit-t{background:#eef2fd!important;color:#0b2286!important}'
            '.hl-serit .hl-yz-p a.hl-serit-t:hover{background:#dfe7fb!important}'
            '@media(max-width:760px){.hl-serit.hl-yz-hazir{align-items:center}}'
            '@media(min-width:761px){'
            '.hl-serit.hl-yz-hazir{display:block;position:fixed;left:auto;right:20px;bottom:calc(24px + env(safe-area-inset-bottom,0px));'
            'z-index:9990;padding:0;background:none;box-shadow:none;transform:translateY(12px);opacity:0;visibility:hidden;'
            'transition:transform .25s,opacity .25s,visibility .25s}'
            '.hl-serit.hl-yz-hazir.on{transform:none;opacity:1;visibility:visible}'
            '.hl-serit.hl-yz-hazir>.hl-serit-f{display:none}'
            '.hl-serit.hl-yz-hazir .hl-yz-b{width:56px;height:56px}'
            '.hl-serit.hl-yz-hazir .hl-yz-p{right:0;left:auto}'
            'body.hl-serit-acik .hl-yukari,body.hl-serit-acik .hl-yeni .hl-yukari{bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}}'
            'body.hl-yz-acik .hl-yukari{opacity:0!important;visibility:hidden!important;pointer-events:none}'
            'body.hl-cerez-acik .hl-serit.hl-yz-hazir{visibility:hidden!important}'
            '@media(prefers-reduced-motion:reduce){.hl-serit.hl-yz-hazir{transition:none}}'
            % {'t': TURUNCU, 'k': KOYU})


SVG_K = ('<svg class="k" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
         'stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20l1.1-4.6'
         'A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/></svg>')
SVG_X = ('<svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" '
         'aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>')
JS = ("(function(){function kur(){var s=document.querySelector('.hl-serit');if(!s||s.querySelector('.hl-yz'))return;"
      "var w=s.querySelector('.hl-serit-w'),t=s.querySelector('.hl-serit-t');if(!w&&!t)return;"
      "var lab=s.getAttribute('aria-label')||'',d=document.createElement('div'),b=document.createElement('button'),p=document.createElement('div');"
      "d.className='hl-yz';b.type='button';b.className='hl-yz-b';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','hl-yz-p');"
      "b.setAttribute('aria-label',lab);b.innerHTML='" + SVG_K.replace("'", "\\'") + SVG_X.replace("'", "\\'") + "';"
      "p.className='hl-yz-p';p.id='hl-yz-p';p.hidden=true;p.setAttribute('role','group');p.setAttribute('aria-label',lab);"
      "[w,t].forEach(function(a){if(!a)return;if(a===t&&!a.querySelector('.hl-yz-m')){var h=a.getAttribute('href')||'',m=document.createElement('span');"
      "m.className='hl-yz-m';m.textContent=h.indexOf('tel:')===0?h.slice(4).replace(/^\\+90/,'0').replace(/^(\\d{4})(\\d{3})(\\d{2})(\\d{2})$/,'$1 $2 $3 $4'):h.replace(/^mailto:/,'');"
      "a.appendChild(m);}p.appendChild(a);});d.appendChild(p);d.appendChild(b);s.appendChild(d);s.classList.add('hl-yz-hazir');"
      "function ac(x){p.hidden=!x;b.setAttribute('aria-expanded',x?'true':'false');document.body.classList.toggle('hl-yz-acik',x);}"
      "b.addEventListener('click',function(e){e.stopPropagation();ac(p.hidden);});"
      "p.addEventListener('click',function(){setTimeout(function(){ac(false);},0);});"
      "document.addEventListener('click',function(e){if(!p.hidden&&!d.contains(e.target))ac(false);});"
      "document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){ac(false);b.focus();}});"
      "if('MutationObserver' in window)new MutationObserver(function(){if(!s.classList.contains('on')&&!p.hidden)ac(false);})"
      ".observe(s,{attributes:true,attributeFilter:['class']});}"
      "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kur);else kur();})();")


def ilk_yer(t):
    """Açılış stilinin arkası; d2/d3 ilk ekran blokları varsa onların da arkası."""
    i = t.find('<section class="hl-ac"')
    if i < 0:
        return -1
    j = t.find('</style>', i)
    if j < 0:
        return -1
    j += len('</style>')
    m = D2_ILK_RE.match(t, j)
    if m:
        j = m.end()
    m = re.compile(r'\n?<style id="hl-d3-ilk">.*?</style>', re.S).match(t, j)
    return m.end() if m else j


def blok_ekle(t, ana):
    blok = '<style id="hl-d4-dugme">\n%s\n</style>\n' % css()
    if 'class="hl-serit"' in t:
        blok += '<script id="hl-d4-dugme-js">%s</script>\n' % JS
    if BLOK_RE.search(t):
        return BLOK_RE.sub(lambda m: blok, t, count=1)
    i = t.rfind('</body>')
    return t[:i] + blok + t[i:] if i >= 0 else t.rstrip('\n') + '\n' + blok


def isle(t, ana, T, L='tr'):
    t2 = t
    if ana:
        t2 = ILK_RE.sub('', t2)
        t2 = acilis(t2, L)
        t2 = kartlar(t2)
        t2 = h1_bosluk(t2)
        t2 = gomulu(t2, SITE, T)
        j = ilk_yer(t2)
        if j >= 0:
            t2 = t2[:j] + '\n<style id="hl-d4-ilk">%s</style>' % css_ilk() + t2[j:]
    if ana or 'class="hl-serit"' in t2 or 'class="btn f"' in t2:
        t2 = blok_ekle(t2, ana)
    return t2


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    T = T.rstrip('/')
    ana = [f'{T}/hijyenlab-ana-sayfa-{L}.html' for L in DILLER]
    diger = sorted(set(glob.glob(f'{T}/yeni-sayfalar/*/hijyenlab-*.html') + glob.glob(f'{T}/blog/*.html')
                       + glob.glob(f'{T}/blog-diller/*/*.html')))
    for f in ana + diger:
        if not os.path.exists(f):
            continue
        o = open(f, encoding='utf-8').read()
        L = re.search(r'-([a-z]{2})\.html$', f).group(1) if f in ana else 'tr'
        yaz(f, isle(o, f in ana, T, L), o)
    # yazı tipi preload: başlık kodu + önizleme sayfaları (atölye klasörü hariç)
    fs = [f'{T}/hijyenlab-baslik-kodu.html']
    for ek in ekler:
        fs += [f for f in glob.glob(ek.rstrip('/') + '/**/*.html', recursive=True) if '/cok-dil/' not in f]
    for f in fs:
        if not os.path.isfile(f):
            continue
        o = open(f, encoding='utf-8').read()
        if 'id="hl-blinker"' in o:
            yaz(f, preload(o), o)
