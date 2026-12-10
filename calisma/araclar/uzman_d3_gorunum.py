# 10.12.2026 · Denetim 3: kullanıcının onayladığı GÖRÜNÜM düzeltmeleri (son_duzeltmeler kancası).
# 1) Ana sayfa H1: "En iyilerin tercihi" yerine ne ürettiğimizi söyleyen başlık (11 dil); yalnız H1 yazı boyutu
#    dile göre ayarlanır, telefonda en çok 3 satır. Alt satır (.hl-h1-alt) olduğu gibi kalır; title/og etiketlerine dokunulmaz.
# 2) Çalışmayan numune betiği (#iletisim select içinde "numune" arayan) kaldırılır.
# 3) Tablet (561–1024 px): atölye çerçevesi 85vh, "Sayfaya devam et" düğmesi tablette de çalışır.
#    Açılış ekranını etkileyen kurallar açılış bölümünün stilinin hemen arkasına (<style id="hl-d3-ilk">) konur (CLS).
# 4) Yüzen düğmeler: atölye ekrandayken "yukarı çık" gizlenir; "Sayfaya devam et" atölyenin alt yardım şeridinin üstüne çıkar.
# 5) Okunabilirlik: küçük turuncu yazı/rozet zemini #e8692c → #a8420c (≥4,5:1); sertifika etiketleri kelime ortasından
#    bölünmez (telefonda iki sütun, 1001–1199 px'te mühür üstte); küçük bağlantı/düğmeler ≥44 px (dolgu + eksi kenar boşluğu).
# Sayfa sonuna işaretli <style id="hl-d3-gorunum"> (ana sayfalarda arkasından <script id="hl-d3-gorunum-js">) ekler;
# bloklar varsa yenisiyle değiştirir. Birden çok kez çalıştırmak güvenlidir (ikinci çalıştırma değişiklik yapmaz).
import os, re, glob

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
ISARET = '/* d3-gorunum */'
BLOK_RE = re.compile(r'<style id="hl-d3-gorunum">.*?</style>\n?(?:<script id="hl-d3-gorunum-js">.*?</script>\n?)?', re.S)
ILK_RE = re.compile(r'\n?<style id="hl-d3-ilk">.*?</style>', re.S)
D2_ILK_RE = re.compile(r'\n?<style id="hl-d2-ilk">.*?</style>', re.S)
NUMUNE_RE = re.compile(r"<script>\s*\(function\(\)\{var b=document\.querySelector\('\.hl-form\[data-numune\]'\)"
                       r"(?:(?!</script>).)*?#iletisim select(?:(?!</script>).)*</script>\n?", re.S)

TURUNCU = '#e8692c'      # büyük, dekoratif alanlarda kalır
TURUNCU_K = '#a8420c'    # küçük yazı ve beyaz yazılı küçük zemin: beyazda 6,1:1, #ffe4cf zeminde 5,0:1

# 1) Yeni H1 (oshibori: cümle ortasında küçük; Almancada büyük; Arapçada mevcut yazım "Oshibori")
H1 = {
    'tr': 'Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi',
    'en': 'Manufacturer of custom-printed wet towels, wet wipes and oshibori',
    'de': 'Hersteller von Feuchttüchern, Erfrischungstüchern und Oshibori mit Logo',
    'fr': 'Fabricant de serviettes humides, lingettes et oshibori à votre logo',
    'es': 'Fabricante de toallas húmedas, toallitas y oshibori con su logo',
    'ru': 'Производитель влажных полотенец, салфеток и oshibori с логотипом',
    'ro': 'Producător de șervețele umede și oshibori cu logo',
    'ar': 'مُصنِّع المناشف والمناديل المبللة و\u00a0Oshibori بشعاركم',   # bölünmez boşluk: «و» satır sonunda kalmasın
    'el': 'Κατασκευαστής υγρών πετσετών, μαντηλιών και oshibori με λογότυπο',
    'bg': 'Производител на мокри кърпи, кърпички и oshibori с лого',
    'it': 'Produttore di salviette rinfrescanti, salviettine e oshibori con logo',
}
# H1 yazı boyutu (px): (telefon ≤560, küçük tablet 561–760, masaüstü clamp alt, vw, üst)
H1_PX = {   # Blinker/Commissioner ile ölçüldü: telefonda ≤3 satır ve ana düğme ilk ekranda, masaüstünde ≤4 satır; %8–10 pay
    'tr': (36, 44, 40, 4.2, 57), 'en': (28, 44, 35, 3.74, 53), 'de': (24, 40, 30, 3.18, 45),
    'fr': (30, 44, 34, 3.55, 49), 'es': (32, 44, 36, 3.83, 54), 'ru': (24, 40, 27, 2.9, 40),
    'ro': (36, 44, 40, 4.2, 57), 'ar': (36, 44, 40, 4.2, 57), 'el': (26, 43, 28, 2.99, 41),
    'bg': (26, 43, 35, 3.74, 52), 'it': (30, 44, 31, 3.27, 46),
}
# 5b) Sertifika etiketinde en uzun kelime sütuna sığmayan diller (ölçüldü: 360/390/1024 px)
BELGE_TEL = {'en', 'de', 'fr', 'ru', 'ro', 'el', 'bg', 'it'}
BELGE_GENIS = {'de', 'ru', 'el', 'bg'}


def aktif():
    return AKTIF


def h1_degistir(t, dil):
    """Açılış bölümündeki ilk <h1>'in .hl-h1-alt öncesindeki metnini değiştirir."""
    i = t.find('<section class="hl-ac"')
    if i < 0 or dil not in H1:
        return t
    m = re.compile(r'(<h1[^>]*>)(.*?)(<span class="hl-h1-alt">)', re.S).search(t, i)
    if not m or m.start() - i > 40000:
        return t
    return t[:m.start(2)] + H1[dil] + t[m.end(2):]


def css_ilk(dil):
    """Açılış ekranını etkileyen kurallar (açılış bölümünün stilinden hemen sonra yüklenir)."""
    tel, kt, a, v, u = H1_PX.get(dil, H1_PX['tr'])
    r = []
    a_ = r.append
    # 1) H1 boyutu (önceki: clamp(44px,4.2vw,62px)!important)
    a_('html body .hl-ac .hl-sol h1{font-size:clamp(%dpx,%svw,%dpx)!important;line-height:1.04;text-wrap:balance}' % (a, v, u))
    a_('@media(max-width:760px){html body .hl-ac .hl-sol h1{font-size:%dpx!important;line-height:1.06}}' % kt)
    a_('@media(max-width:560px){html body .hl-ac .hl-sol h1{font-size:%dpx!important}}' % tel)
    # alt satır (.hl-h1-alt, önceden .36em) H1 küçülse de eski boyutunda kalsın
    a_('html body .hl-ac .hl-sol h1 .hl-h1-alt{font-size:clamp(16px,1.51vw,22px)}')
    # 5c) açılıştaki küçük bağlantı/düğmeler ≥44 px
    a_('html body .hl-ac .hl-fiyat{min-height:44px;box-sizing:border-box}')
    a_('html body .hl-ac .hl-tkr a{padding:14px 0;margin:-14px 0}')
    a_('.hl-ac .hl-asagi::before{content:"";position:absolute;inset:-2px -10px}')
    return ''.join(r)


def css(dil, ana):
    k = []
    a = k.append
    a(ISARET)
    if ana:
        # 3a) tablet: atölye çerçevesi 85vh; "Sayfaya devam et" tablette de
        a('@media(min-width:561px) and (max-width:1024px){html body .hl-at .hl-cerceve{height:85vh;min-height:520px}}')
        a('@media(min-width:761px) and (max-width:1024px){.hl-devam{display:flex;align-items:center;gap:6px;position:fixed;left:50%;'
          'bottom:calc(16px + env(safe-area-inset-bottom));z-index:9992;min-height:48px;padding:0 20px;border:1px solid #9fe2ff;'
          'border-radius:999px;background:#c9f0ff;color:#0b2286;font:700 16px Blinker,Helvetica,Arial,sans-serif;'
          'box-shadow:0 8px 22px rgba(11,34,134,.25);cursor:pointer;opacity:0;visibility:hidden;transform:translate(-50%,12px);'
          'transition:opacity .25s,transform .25s,visibility .25s}.hl-devam.on{opacity:1;visibility:visible;transform:translate(-50%,0)}'
          '.hl-devam:focus-visible{outline:3px solid #1638c4;outline-offset:2px}}')
        # 4) atölye ekrandayken yukarı çık gizli
        a('body.hl-atolye-gorunur .hl-yukari{opacity:0!important;visibility:hidden!important;pointer-events:none}')
        # 5a) sıcak/soğuk bölümü: küçük turuncu yazı ve beyaz yazılı küçük zeminler koyulaşır; büyük dekoratif alanlar aynı
        a('html body .hl-ss2{--sic:%s}' % TURUNCU_K)
        a('html body .hl-ss2:not([data-mod="serin"]) .hl-derece b,html body .hl-ss2:not([data-mod="serin"]) .hl-adimlar .hl-g svg{color:%s}' % TURUNCU)
        # 5b) sertifika etiketleri: kelime ortasından bölünmesin
        if dil in BELGE_TEL or dil in BELGE_GENIS:
            # kelimeler artık sütuna sığıyor: bölme yok; yalnız çok dar ekranda taşmamak için son çare satır kırma
            a('html body .hl-sr .hl-belgeler li>span:last-child{overflow-wrap:break-word!important;word-break:normal!important;'
              'hyphens:manual!important;-webkit-hyphens:manual!important}')
        if dil in BELGE_TEL:
            a('@media(max-width:600px){html body .hl-sr .hl-belgeler{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
              'html body .hl-sr .hl-belgeler li{padding:10px 8px}}')
        if dil in BELGE_GENIS:
            a('@media(min-width:1001px) and (max-width:1199px){html body .hl-sr .hl-belgeler li{flex-direction:column;text-align:center;gap:10px}}')
        # 5c) küçük bağlantı/düğmeler ≥44 px (yerleşim değişmesin diye dolgu kadar eksi kenar boşluğu)
        a('html body .hl-urunler .hl-detay{padding:12.5px 0;margin:-4.5px 0 5.5px}')
        a('html body .hl-az-tek{display:inline-block;padding:13px 0;margin:-13px 0}')
        a('html body .hl-il .hl-daha summary{padding:13px 0;margin:-13px 0 -3px}')
        a('html body .hl-il .hl-form .hl-onay a{display:inline-block;padding:13px 0;margin:-13px 0}')
        a('html body .hl-il .hl-form .hl-onay input{width:24px;height:24px}')
        a('html body .hl-ilb .hl-sosyal a{padding-top:11px;padding-bottom:11px;margin:-4px 0}')
        a('html body :is(.hl-at .hl-yardim a,.hl-at .hl-ayri a,.hl-sss .hl-not a,.hl-ilb .hl-tekrar a){padding:14px 0;margin:-14px 0}')
    else:
        # ürün sayfaları: sıcak/soğuk adım numaraları (beyaz yazı) koyu turuncu zeminde
        a('html body .hl-yeni .ss:not([data-mod=serin]) .adim3 li::before{background:%s}' % TURUNCU_K)
        # ilgili sayfa bağlantıları ≥44 px
        a('html body .hl-yeni .ilgili a{display:inline-block;padding:7px 0;margin:-7px 0}')
    a('html body .hl-atla{padding-top:13px;padding-bottom:13px}')
    return '\n'.join(k)


JS = ('(function(){if(window.hl_d3g)return;window.hl_d3g=1;function kur(){'
      'var f=document.querySelector("#hl-atolye-uygulama iframe"),d=document.querySelector(".hl-devam"),b=document.body;'
      'if(!f||!("IntersectionObserver" in window))return;'
      # 4) atölye ekrandayken body.hl-atolye-gorunur (yukarı çık gizlenir)
      'new IntersectionObserver(function(e){b.classList.toggle("hl-atolye-gorunur",!f.hidden&&e[0].isIntersecting);},{threshold:[0,.01]}).observe(f);'
      # 4) atölyenin alt yardım şeridi (~64 px) ekrandaysa "Sayfaya devam et" onun üstüne çıkar
      'var t=false;function bak(){t=false;if(!d)return;var a=window.innerHeight-f.getBoundingClientRect().bottom;'
      'd.style.bottom=(!f.hidden&&a>-48&&a<72)?"calc("+Math.round(a+76)+"px + env(safe-area-inset-bottom,0px))":"";}'
      'window.addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(bak);}},{passive:true});'
      'window.addEventListener("resize",bak);bak();}'
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",kur);else kur();})();')


def ilk_ekran_yeri(t):
    """Açılış bölümünün stilinin bittiği yer; arkasında d2'nin ilk ekran bloğu varsa onun da arkası. Yoksa -1."""
    i = t.find('<section class="hl-ac"')
    if i < 0:
        return -1
    j = t.find('</style>', i)
    if j < 0:
        return -1
    j += len('</style>')
    m = D2_ILK_RE.match(t, j)
    return m.end() if m else j


def isle(t, dil, ana):
    t2 = ILK_RE.sub('', t)
    if ana:
        t2 = NUMUNE_RE.sub('', t2)
        t2 = h1_degistir(t2, dil)
    blok = '<style id="hl-d3-gorunum">\n%s\n</style>\n' % css(dil, ana)
    if ana and 'id="hl-atolye-uygulama"' in t2:
        blok += '<script id="hl-d3-gorunum-js">%s</script>\n' % JS
    if BLOK_RE.search(t2):
        t2 = BLOK_RE.sub(lambda m: blok, t2, count=1)   # yerinde güncelle
    else:
        i = t2.rfind('</body>')
        if i >= 0:
            t2 = t2[:i] + blok + t2[i:]
        else:
            t2 = t2.rstrip('\n') + '\n' + blok
    if ana:
        j = ilk_ekran_yeri(t2)
        if j >= 0:
            t2 = t2[:j] + '\n<style id="hl-d3-ilk">%s</style>' % css_ilk(dil) + t2[j:]
    return t2


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in DILLER:
        ana = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            ana += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                ana += glob.glob(f'{ek}/ana.html')
        diger = glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html')
        for f in ana + diger:
            if not os.path.exists(f):
                continue
            o = open(f, encoding='utf-8').read()
            yaz(f, isle(o, L, f in ana), o)
