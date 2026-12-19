# -*- coding: utf-8 -*-
"""Atölye kapak videosu: durdur/oynat düğmesi + 3 turdan sonra son karede durma (Denetim 5 madde 5)."""
import re
ET = {'tr': ('Animasyonu durdur', 'Animasyonu oynat'), 'en': ('Pause animation', 'Play animation'),
      'de': ('Animation anhalten', 'Animation abspielen'), 'fr': ('Mettre l’animation en pause', 'Lire l’animation'),
      'es': ('Pausar la animación', 'Reproducir la animación'), 'it': ('Metti in pausa l’animazione', 'Riproduci l’animazione'),
      'ro': ('Opriți animația', 'Porniți animația'), 'ru': ('Остановить анимацию', 'Запустить анимацию'),
      'bg': ('Спрете анимацията', 'Пуснете анимацията'), 'el': ('Παύση κινούμενης εικόνας', 'Αναπαραγωγή κινούμενης εικόνας'),
      'ar': ('إيقاف الحركة مؤقتًا', 'تشغيل الحركة')}
CSS = ('<style id="hl-kapak-dur-css">.hl-at .hl-uygulama{position:relative}.hl-at .hl-kapak-dur{position:absolute;top:12px;inset-inline-end:12px;z-index:3;'
       'width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:rgba(11,34,134,.78);color:#fff;cursor:pointer;'
       'display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.25)}.hl-at .hl-kapak-dur[hidden]{display:none}'
       '.hl-at .hl-kapak-dur:hover{background:rgba(11,34,134,.95)}.hl-at .hl-kapak-dur:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 6px #0b2286}'
       '.hl-at .hl-kapak-dur span{display:block;width:12px;height:14px;border-inline:4px solid #fff;box-sizing:border-box}'
       '.hl-at .hl-kapak-dur[aria-pressed="true"] span{width:0;height:0;border:0;border-block:8px solid transparent;border-inline-start:13px solid #fff;margin-inline-start:4px}'
       '[dir="rtl"] .hl-at .hl-kapak-dur[aria-pressed="true"] span{transform:scaleX(-1)}'
       '.hl-at .hl-kapak-dur.hl-kucuk{width:32px;height:32px;border-width:1.5px}.hl-at .hl-kapak-dur.hl-kucuk span{width:10px;height:11px;border-inline-width:3px}.hl-at .hl-kapak-dur.hl-kucuk[aria-pressed="true"] span{width:0;height:0;border-block-width:6px;border-inline-start-width:10px;margin-inline-start:3px}</style>')
JS = ("<script>/* 18.12.2026 atölye kapağı: kutu ekrana gelince video yüklenir ve oynar; ilk tur adımları gösterir, sonra 8. saniyeden itibaren yalnızca logolar döner, "
      "3 turdan sonra son karede durur. Durdur/oynat düğmesi (klavyeyle de). Hareket azaltma / veri tasarrufu tercihinde sabit görsel kalır, video hiç oynamaz. */"
      "(function(){var v=document.querySelector('.hl-at .hl-baslat-g video');if(!v)return;var s=v.parentNode,d=document.querySelector('.hl-at .hl-kapak-dur'),"
      "b=document.querySelector('.hl-at .hl-baslat'),"
      "az=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,"
      "tas=navigator.connection&&navigator.connection.saveData;if(az||tas||!('IntersectionObserver' in window)||!v.canPlayType('video/mp4; codecs=\"avc1.640028\"'))return;"
      "var yer,yuk=false,gor=false,durdu=false,tur=0,oyna=function(){if(durdu||!gor)return;var p=v.play();if(p&&p.catch)p.catch(function(){});},"
      "ayar=function(){if(!d)return;d.setAttribute('aria-pressed',durdu?'true':'false');d.setAttribute('aria-label',d.getAttribute(durdu?'data-oynat':'data-dur'));};"
      "yer=function(){if(!d||d.hidden)return;var g=s.getBoundingClientRect(),u=d.offsetParent.getBoundingClientRect(),r=getComputedStyle(d).direction==='rtl',k=g.width<560,m=k?7:10;d.classList.toggle('hl-kucuk',k);d.style.top=Math.round(g.top-u.top+m)+'px';d.style.insetInlineEnd=Math.round(r?g.left-u.left+m:u.right-g.right+m)+'px';};"
      "window.addEventListener('resize',yer);"
      "v.addEventListener('playing',function(){s.classList.add('hl-oynuyor');if(d&&!(b&&b.hidden)){d.hidden=false;yer();}});"
      "v.addEventListener('ended',function(){tur++;if(tur>=3){durdu=true;ayar();return;}v.currentTime=8;oyna();});"
      "if(d)d.addEventListener('click',function(){durdu=!durdu;if(durdu)v.pause();else{if(v.ended){v.currentTime=8;tur=0;}oyna();}ayar();});"
      "if(b)b.addEventListener('click',function(){if(d)d.hidden=true;v.pause();});"
      "new IntersectionObserver(function(e){gor=e[0].isIntersecting;if(gor){if(!yuk){yuk=true;v.src=v.getAttribute('data-src');}oyna();}else if(yuk)v.pause();},{rootMargin:'200px 0px'}).observe(s);})();</script>")

def donustur(t, dil):
    dur, oyn = ET[dil]
    t = re.sub(r'<style id="hl-kapak-dur-css">.*?</style>', '', t, flags=re.S)
    t = re.sub(r'<button type="button" class="hl-kapak-dur".*?</button>', '', t, flags=re.S)
    t, n = re.subn(r'<script>/\* 1[78]\.12\.2026 atölye kapağı.*?</script>', lambda m: JS, t, flags=re.S)
    assert n == 1, (dil, n)
    m = re.search(r'<button type="button" class="hl-baslat">.*?</button>', t, re.S)
    dg = ('<button type="button" class="hl-kapak-dur" aria-pressed="false" aria-label="%s" data-dur="%s" data-oynat="%s" hidden><span aria-hidden="true"></span></button>' % (dur, dur, oyn))
    t = t[:m.end()] + dg + CSS + t[m.end():]
    return t
