# -*- coding: utf-8 -*-
"""Ana sayfa kaynaklarında atölye kutusu kapağını görsel + video yapar (11 dil). Tekrar çalıştırmak güvenlidir."""
import re, glob, os
K = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/kaynak/sayfalar/'
U = '/wp-content/uploads/hijyenlab-site/'
JS = ('<script>/* 17.12.2026 atölye kapağı: kutu ekrana gelince video yüklenir ve oynar; ilk tur adımları gösterir, sonra '
      '8. saniyeden itibaren yalnızca logolar döner. Hareket azaltma / veri tasarrufu tercihinde sabit görsel kalır. */'
      "(function(){var v=document.querySelector('.hl-at .hl-baslat-g video');if(!v)return;var s=v.parentNode,"
      "az=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,"
      "tas=navigator.connection&&navigator.connection.saveData;if(az||tas||!('IntersectionObserver' in window)||!v.canPlayType('video/mp4; codecs=\"avc1.640028\"'))return;"
      "var yuk=false,oyna=function(){var p=v.play();if(p&&p.catch)p.catch(function(){});};"
      "v.addEventListener('playing',function(){s.classList.add('hl-oynuyor');});"
      "v.addEventListener('ended',function(){v.currentTime=8;oyna();});"
      "new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!yuk){yuk=true;v.src=v.getAttribute('data-src');}oyna();}"
      "else if(yuk)v.pause();},{rootMargin:'200px 0px'}).observe(s);})();</script>")
n = 0
for f in sorted(glob.glob(K + 'hijyenlab-ana-sayfa-*.html')):
    dil = f[-7:-5]
    t = open(f, encoding='utf-8').read()
    eski = re.search(r'<img class="hl-baslat-g" src="' + re.escape(U) + r'atolye-onizleme-' + dil + r'\.webp" alt="" width="840" height="430" loading="lazy" decoding="async">', t)
    if eski:
        yeni = ('<span class="hl-baslat-g"><img src="' + U + 'atolye-onizleme-' + dil + '.webp" alt="" width="840" height="430" loading="lazy" decoding="async">'
                '<video muted playsinline preload="none" width="840" height="430" aria-hidden="true" tabindex="-1" data-src="' + U + 'atolye-kapak-' + dil + '.mp4"></video></span>')
        t = t[:eski.start()] + yeni + t[eski.end():]
    assert 'atolye-kapak-' + dil + '.mp4' in t, f
    t = re.sub(r'<script>/\* 17\.12\.2026 atölye kapağı.*?</script>', '', t, flags=re.S)
    if True:
        m = re.search(r'<button type="button" class="hl-baslat"><span class="hl-baslat-g">.*?</button>', t, re.S)
        t = t[:m.end()] + JS + t[m.end():]
    open(f, 'w', encoding='utf-8').write(t)
    n += 1
print(n, 'sayfa')
