# Son genel kontrol düzeltmeleri (10.12.2026, kullanıcı onaylı). son_duzeltmeler.py kancası, listenin sonunda;
# tekrar çalıştırmak güvenlidir.
#  Ö1) Commissioner yerelden: yazi-tipi/commissioner-*.woff2 (değişken yazı tipi, 400–700 tek dosya, alt küme başına)
#      → teslim/gorseller (sitede /wp-content/uploads/hijyenlab-site/, önizlemede site-gorsel/).
#      @font-face başlık kodunda (site geneli); yazı tipi yalnız onu kullanan RU/EL/BG sayfalarında iner.
#      Google Fonts Commissioner bağlantıları ve fonts.googleapis/gstatic preconnect'leri kalkar.
#  K1) Telefonda dokunma alanı ≥ 44 px, yerleşim kaymadan (dolgu + eksi kenar boşluğu).
#  K2) "Yukarı çık" ile yüzen iletişim düğmesi üst üste binmez: iletişim düğmesi olan sayfada yukarı düğmesi
#      sabit olarak onun üstünde durur, "bottom" geçişi kalkar.
#  K3) "Sayfaya devam et" çerez şeridi açıkken şeridin üstüne çıkar, şerit kapanınca yerine döner.
#  K4) Masaüstü hero sekme satırı 2×2 dengeli (tek kelimenin ikinci satırda yalnız kalması biter).
import os, re, glob, json, shutil

AKTIF = True
BURA = os.path.dirname(os.path.abspath(__file__))
FONT_KAYNAK = os.path.join(BURA, '..', 'yazi-tipi')
P = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'
SITE = '/wp-content/uploads/hijyenlab-site/'
COMM_DILLER = ('ru', 'el', 'bg')


def aktif():
    return AKTIF


# ---------------- Ö1) Commissioner ----------------
def _araliklar():
    return json.load(open(os.path.join(FONT_KAYNAK, 'commissioner-araliklar.json'), encoding='utf-8'))


def comm_css(taban):
    r = ''.join("@font-face{font-family:'Commissioner';font-style:normal;font-weight:400 700;font-display:swap;"
                "src:url(%s%s) format('woff2');unicode-range:%s}" % (taban, v['dosya'], v['aralik'])
                for v in _araliklar().values())
    return ('<style id="hl-commissioner">/* Commissioner · SIL Open Font License 1.1 · lisans: ' + taban +
            'commissioner-OFL.txt */' + r + '</style>')


GOOGLE = re.compile(r'[ \t]*<link[^>]*(?:fonts\.googleapis\.com/css2\?family=Commissioner|rel="preconnect" href="https://fonts\.(?:googleapis|gstatic)\.com")[^>]*>\n?')


def google_temizle(t):
    return GOOGLE.sub('', t)


def _blinker_sonrasi(t, blok):
    if 'id="hl-commissioner"' in t:
        return t
    i = t.find('<style id="hl-blinker">')
    if i < 0:
        return t
    j = t.find('</style>', i) + len('</style>')
    return t[:j] + blok + t[j:]


def font_baslik(t):
    return _blinker_sonrasi(t, '\n' + comm_css(SITE))


def font_dosyalari(T):
    for f in [v['dosya'] for v in _araliklar().values()] + ['commissioner-OFL.txt']:
        k, h = os.path.join(FONT_KAYNAK, f), os.path.join(T, 'gorseller', f)
        if os.path.exists(k) and (not os.path.exists(h) or open(k, 'rb').read() != open(h, 'rb').read()):
            shutil.copy2(k, h)


def _dil(t):
    m = re.search(r'<html[^>]*\blang="([a-z]{2})', t)
    return m.group(1) if m else ''


def font_onizleme(t):
    t = google_temizle(t)
    t = t.replace('https://atolye.hijyenlab.com/site-gorsel/commissioner', P + 'site-gorsel/commissioner')
    if _dil(t) in COMM_DILLER:
        t = _blinker_sonrasi(t, comm_css(P + 'site-gorsel/'))
    return t


# ---------------- K1–K4 görünüm ----------------
CSS = ('<style id="hl-d5-son">'
       # K1 dokunma alanları (görünmez dolgu, eksi kenar boşluğu → yerleşim değişmez)
       'html body div.hl-alt-k>a{padding-block:13px;margin-block:-13px}'
       # telefonda alt bilgi iletişim satırları: dokunma alanları üst üste binmesin, aralık açılır (kullanıcı kararı 10.12)
       '@media(max-width:560px){html body div.hl-alt-k>a{padding-block:11px;margin-block:-2px}}'
       '@media(max-width:560px){html body nav.hl-alt-k.hl-alt-k a{min-height:44px;margin-block:-2px}}'
       'html body .hl-alt-l.hl-alt-l a{padding-block:14px;margin-block:-14px}'
       'html body .hl-yeni p a[style*="--lac"],html body .hl-cerez-m a{padding-block:14px}'
       'html body .hl-yeni .ilgili a{padding-block:9px;margin-block:-9px}'
       'html body .hl-onay{padding-block:7px;margin-block:-7px}'
       'html body .hl-cerez-d.hl-cerez-d button{min-height:44px}'
       'html body .hl-dil-a.hl-dil-a{min-height:44px;margin-block:-4px}'
       'html body .hl-dil-x.hl-dil-x{width:44px;height:44px}'
       # K2 iletişim düğmesi varken yukarı düğmesi hep onun üstünde
       'body:has(.hl-yz-hazir) .hl-yukari{bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}'
       '@media(prefers-reduced-motion:no-preference){body:has(.hl-yz-hazir) .hl-yukari{transition:opacity .25s,transform .25s,visibility .25s,background .2s}}'
       # K3 çerez şeridi açıkken "Sayfaya devam et" şeridin üstünde
       'body.hl-cerez-acik .hl-devam{bottom:calc(var(--hl-cerez-h,0px) + 12px)!important}'
       # K4 masaüstü sekmeler 2+2
       # (ilk iki sekme üst satırda, son iki sekme alt satırda; sığmazsa alt alta. 961–1199 px'te yazı 16 px)
       '@media(min-width:961px) and (max-height:940px){html body .hl-ac .hl-liste.hl-liste{display:flex;flex-wrap:wrap;gap:0 18px}'
       'html body .hl-ac .hl-liste.hl-liste::after{content:"";flex-basis:100%;order:1}'
       'html body .hl-ac .hl-liste.hl-liste button:nth-child(n+3){order:2;margin-top:4px}}'
       '@media(min-width:961px) and (max-width:1199px) and (max-height:940px){html body .hl-ac .hl-liste.hl-liste button{font-size:16px}}'
       '</style>')
JS = ('<script id="hl-d5-cerez">(function(){function b(){var r=document.documentElement;function o(){'
      'var c=document.querySelector(".hl-cerez:not([hidden]) .hl-cerez-ic");'
      'r.style.setProperty("--hl-cerez-h",c?Math.max(0,Math.round(innerHeight-c.getBoundingClientRect().top))+"px":"0px");}'
      'new MutationObserver(o).observe(document.body,{attributes:true,attributeFilter:["class"]});'
      'var k=document.querySelector(".hl-cerez");if(k){new MutationObserver(o).observe(k,{attributes:true,subtree:true,attributeFilter:["hidden"]});'
      'if(window.ResizeObserver)new ResizeObserver(o).observe(k);}addEventListener("resize",o);o();}'
      'if(document.body)b();else document.addEventListener("DOMContentLoaded",b);})();</script>')
ESKI = re.compile(r'<style id="hl-d5-son">.*?</style>(?:<script id="hl-d5-cerez">.*?</script>)?\n?', re.S)


def gorunum(t):
    t = ESKI.sub('', t)
    if '</style>' not in t:
        return t
    blok = CSS + (JS if 'class="hl-devam' in t else '')
    # en sona (</body> varsa hemen önüne): başka modüllerin <style>+<script> çiftlerinin arasına girmez
    i = t.rfind('</body>')
    if i < 0:
        return t.rstrip('\n') + '\n' + blok + '\n'
    return t[:i] + blok + '\n' + t[i:]


# ---------------- uygula ----------------
def _isle(f, yaz, *fns):
    if not os.path.exists(f):
        return
    eski = open(f, encoding='utf-8').read()
    t = eski
    for fn in fns:
        t = fn(t)
    if t != eski:
        yaz(f, t, eski)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    _isle(T + '/hijyenlab-baslik-kodu.html', yaz, font_baslik, gorunum)
    for f in sorted(glob.glob(T + '/hijyenlab-ana-sayfa-*.html') + glob.glob(T + '/yeni-sayfalar/*/*.html') +
                    glob.glob(T + '/blog/*.html') + glob.glob(T + '/blog-diller/*/*.html')):
        _isle(f, yaz, google_temizle, gorunum)
    font_dosyalari(T)
    for ek in ekler:
        for f in sorted(glob.glob(ek + '/ana-sayfa/**/*.html', recursive=True) + glob.glob(ek + '/sayfa/**/*.html', recursive=True)):
            _isle(f, yaz, font_onizleme, gorunum)
