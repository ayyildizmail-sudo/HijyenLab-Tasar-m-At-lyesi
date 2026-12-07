# Ürün sayfalarına (yeni-sayfalar/<dil>/*.html) ana sayfadaki telefon alt şeridi eklenir.
# Şerit ve CSS her dilin kendi ana sayfasından kopyalanır; "fiyat al" bağlantısı ürün sayfasının
# kendi "btn f" bağlantısına çevrilir. Açılış düğmeleri ekrandan çıkınca görünür, sayfa sonundaki
# numune/WhatsApp düğmeleri ekrandayken gizlenir. Birden çok kez çalıştırmak güvenlidir.
import os, re, glob

AKTIF = True  # 07.12.2026 kullanıcı onayı

CSS_BAS = '.hl-serit{display:none}'
CSS_SON = '@media(prefers-reduced-motion:reduce){.hl-serit{transition:none}}'
EK_CSS = ('@media(max-width:760px){body.hl-serit-acik .hl-yeni .hl-yukari{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}')
JS = ("<script>/* Telefonda sabit alt şerit (ürün sayfası) */(function(){function kur(){var b=document.querySelector('.hl-serit');"
      "if(!b)return;document.body.appendChild(b);var ilt=document.querySelector('.hl-yeni .kahraman .btn'),"
      "son=document.querySelector('.hl-yeni .btn.w'),gec=false,gizle=false,g=function(){var a=gec&&!gizle;"
      "b.classList.toggle('on',a);document.body.classList.toggle('hl-serit-acik',a);};"
      "var bk=false,bak=function(){bk=false;var x=ilt?ilt.getBoundingClientRect().bottom<0:window.scrollY>400;"
      "if(x!==gec){gec=x;g();}};window.addEventListener('scroll',function(){if(!bk){bk=true;requestAnimationFrame(bak);}},{passive:true});bak();"
      "if(son&&son.parentNode&&('IntersectionObserver' in window))new IntersectionObserver(function(e){gizle=e[0].isIntersecting;g();}).observe(son.parentNode);}"
      "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kur);else kur();})();</script>")


def aktif():
    return AKTIF


def parcalar(T, L):
    t = open(f'{T}/hijyenlab-ana-sayfa-{L}.html', encoding='utf-8').read()
    m = re.search(r'<div class="hl-serit"[^>]*>(?:<a .*?</a>){3}</div>', t, re.S)
    i = t.find(CSS_BAS)
    j = t.find(CSS_SON, i)
    if not m or i < 0 or j < 0:
        return None
    return m.group(0), t[i:j + len(CSS_SON)]


def isle(s, serit, css):
    if 'class="hl-serit"' in s:
        return s
    m = re.search(r'<a class="btn f" href="([^"]*)"', s)
    if m:
        hedef = m.group(1)
    else:  # ısıtıcı sayfası: "fiyat al" düğmesi yok; numune bağlantısının dil önekiyle atölyeye git
        m = re.search(r'href="(/(?:[a-z]{2}/)?)#ucretsiz-numune"', s)
        if not m:
            return s
        hedef = m.group(1) + '#hl-atolye-uygulama'
    serit = serit.replace('href="#hl-atolye-uygulama"', 'href="' + hedef + '"')
    k = s.find('<button type="button" class="hl-yukari"')
    if k < 0:
        return s
    blok = '<style>' + css + EK_CSS + '</style>\n' + serit + '\n' + JS + '\n'
    return s[:k] + blok + s[k:]


def dosyalar(T, L):
    return sorted(glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html'))


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']:
        p = parcalar(T, L)
        if not p:
            continue
        for f in dosyalar(T, L):
            o = open(f, encoding='utf-8').read()
            yaz(f, isle(o, *p), o)
