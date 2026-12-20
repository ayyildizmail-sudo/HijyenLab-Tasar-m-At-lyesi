# -*- coding: utf-8 -*-
# 12.12.2026 (kullanıcı onaylı): "Ücretsiz numune" bölümündeki ana düğme aynı sayfadaki atölyeyi numune formuyla açar
# (atölye adresine &numune=1 eklenir; atölye formu açık gelir). Altında küçük "e-postayla isteyin" bağlantısı eski
# iletişim formuna gider. Diğer "Ücretsiz numune" bağlantıları bölüme gitmeye devam eder.
# Ölçüm: iki bağlantı da hl_numune gönderir (hl_metin ile ayrılır). Birden çok kez çalıştırmak güvenlidir.
import os, re, glob
from uzman_d9_gorsel_ad import hedef

AKTIF = True

EPOSTA = {
    'tr': 'veya e-postayla isteyin', 'en': 'or request them by e-mail', 'de': 'oder per E-Mail anfordern',
    'fr': 'ou demandez-les par e-mail', 'es': 'o solicítelas por correo electrónico', 'ru': 'или запросите по электронной почте',
    'ro': 'sau solicitați-le prin e-mail', 'ar': 'أو اطلبوها عبر البريد الإلكتروني', 'el': 'ή ζητήστε τα με e-mail',
    'bg': 'или ги поискайте по имейл', 'it': 'oppure richiedeteli via e-mail',
}

DUGME_RE = re.compile(r'<a class="hl-b hl-form" href="(#[a-z]+)" data-numune="1">([^<]*)</a>(\s*</div>)')
CSS = ('\n.hl-nm .hl-nm-eposta{margin:14px 0 0;font-size:16px;line-height:1.4}'
       '.hl-nm .hl-nm-eposta a{color:var(--lac);text-decoration:underline;text-underline-offset:3px}'
       '.hl-nm .hl-nm-eposta a:hover{text-decoration-thickness:2px}')
CSS_YER = '.hl-nm .hl-form{background:#fff;color:var(--lac);border:2px solid var(--lac)}.hl-nm .hl-form:hover{background:var(--lac);color:#fff}'

# Atölye yükleyicisi: numune düğmesi atölyeyi &numune=1 ile açar (zaten açıksa yalnız atölyeye iner)
TIK_ESKI = "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');if(a)ac(a.getAttribute('data-urun'));});"
TIK_YENI = ("document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');if(!a)return;"
            "if(a.hasAttribute('data-hl-numune')){if(!f)return;var o=f.getAttribute('src');if(!o){su='';f.setAttribute('src',f.getAttribute('data-src')+'&numune=1');f.hidden=false;if(b)b.remove();}"
            "else{try{f.contentWindow.postMessage({type:'hl_site',komut:'numune'},new URL(o,location.href).origin);}catch(x){}}return;}"
            "ac(a.getAttribute('data-urun'));});")
# 12.12.2026 ilk sürüm (atölye açıksa yalnız iner); yenisiyle değişir
TIK_V1 = ("document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');if(!a)return;"
          "if(a.hasAttribute('data-hl-numune')){if(f&&!f.getAttribute('src')){su='';f.setAttribute('src',f.getAttribute('data-src')+'&numune=1');f.hidden=false;if(b)b.remove();}return;}"
          "ac(a.getAttribute('data-urun'));});")
# GA: numune düğmesi ve e-posta bağlantısı hl_numune (atölye açılışı olarak sayılmasın)
GA_ESKI = "if(a.closest('.hl-dil')){gonder('hl_dil_secimi',a);return;}"
GA_YENI = GA_ESKI + "\nif(a.hasAttribute('data-hl-numune')||a.hasAttribute('data-numune')||h.indexOf('numune=1')>-1){gonder('hl_numune',a);return;}"


def dil(t):
    m = re.search(r'<html[^>]*\blang="([a-z]{2})', t) or re.search(r'atolye[^"]*[?&]lang=([a-z]{2})', t) or re.search(r'cok-dil/(?:yd/)?\?lang=([a-z]{2})', t)
    return m.group(1) if m else None


def isle(t, L):
    if 'id="ucretsiz-numune"' not in t or L not in EPOSTA:
        return t
    def f(m):
        return ('<a class="hl-b hl-form" href="#hl-atolye-uygulama" data-hl-numune="1">' + m.group(2) + '</a>' + m.group(3)
                + '\n    <p class="hl-nm-eposta"><a href="' + m.group(1) + '" data-numune="1">' + EPOSTA[L] + '</a></p>')
    t = DUGME_RE.sub(f, t)
    if 'hl-nm-eposta{' not in t and CSS_YER in t:
        t = t.replace(CSS_YER, CSS_YER + CSS, 1)
    return kodlar(t)


def kodlar(t):
    """Atölye yükleyicisi ve ölçüm kodu (başlık kodu dahil her kopyada)"""
    if TIK_YENI not in t:
        t = t.replace(TIK_V1, TIK_YENI).replace(TIK_ESKI, TIK_YENI)
    if GA_YENI not in t:
        t = t.replace(GA_ESKI, GA_YENI, 1)
    return t


# 12.12.2026 (kullanıcı onaylı): yabancı "ölçüler" yazısında kapak, aşağıdaki 4'lü gerçek boyut karşılaştırmasının
# ilk görseliyle aynıydı; kapak o dilin "beyaz ve renkli logolu rulo havlu" görseline geçer (karşılaştırma tam kalır).
KAPAK_RE = re.compile(r'(<figure class="kapak c"><img src="/wp-content/uploads/hijyenlab-blog/)([^"]+)(")([^>]*?)( alt="")( width="\d+" height="\d+")')


def blog_kapak(t, L, T):
    m = KAPAK_RE.search(t)
    if not m or L == 'tr' or 'class="olcek4"' not in t:
        return t
    eski = m.group(2)
    if ('/' + eski + '"') not in t[m.end():]:
        return t
    yeni = hedef(f'{L}-logolu-rulo-islak-havlu-beyaz-renkli.webp')
    yol = f'{T}/blog/gorseller/{yeni}' if yeni else ''
    if not yeni or not os.path.isfile(yol):
        return t
    try:
        from PIL import Image
        w, h = Image.open(yol).size
    except Exception:
        return t
    ek = re.sub(r' srcset="[^"]*"| sizes="[^"]*"', '', m.group(4))
    return t[:m.start()] + m.group(1) + yeni + m.group(3) + ek + m.group(5) + f' width="{w}" height="{h}"' + t[m.end():]


def aktif():
    return AKTIF


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    fs = glob.glob(f'{T}/*.html') + glob.glob(f'{T}/*/*.html') + glob.glob(f'{T}/*/*/*.html')
    for ek in ekler:
        fs += [f for f in glob.glob(f'{ek}/**/*.html', recursive=True) if '/cok-dil/' not in f and '/.git/' not in f]
    for f in fs:
        if not os.path.isfile(f):
            continue
        o = open(f, encoding='utf-8').read()
        if 'class="olcek4"' in o and 'figure class="kapak c"' in o:
            m = re.search(r'<html[^>]*\blang="([a-z]{2})', o) or re.search(r'/blog-diller/([a-z]{2})/', f) or re.search(r'/sayfa/([a-z]{2})/', f)
            if m:
                yaz(f, blog_kapak(o, m.group(1), T), o)
                o = open(f, encoding='utf-8').read()
        if 'data-numune="1"' not in o:
            if GA_ESKI in o or TIK_ESKI in o or TIK_V1 in o:
                yaz(f, kodlar(o), o)
            continue
        L = dil(o)
        if not L:
            m = re.search(r'/([a-z]{2})/hijyenlab-numune-bolumu\.html$', f)
            L = m.group(1) if m else 'tr'
        yaz(f, isle(o, L), o)
