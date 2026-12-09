# -*- coding: utf-8 -*-
# 09.12.2026 Atölye entegrasyonu (atölye dalı: ozellik/denetim-duzeltmeleri):
#  1) Ana sayfa ürün kartındaki "Bu ürünle fiyat alın" atölyeyi o ürün seçili açar (?urun=<kod>).
#     Atölye henüz açılmamışsa o ürünle açılır; açıldıktan sonra değiştirilmez (tasarım kaybolmasın).
#  2) Atölyenin iframe içinden gönderdiği ölçüm olayları (postMessage, type 'hl_atolye') GA'ya ve dataLayer'a yazılır.
#     Yalnız https://atolye.hijyenlab.com kaynağı kabul edilir; izin kararını mevcut ölçüm gibi GTM/consent verir.
#     Olaylar: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif (hl_adim: teklif_gorseli | talep);
#     hl_adim 'talep' olduğunda ayrıca hl_atolye_talep gönderilir (gerçek talep, anahtar olay olarak işaretlenir).
import re, glob, os

AKTIF = True
KODLAR = ('BM12', 'BM11', 'BM13', 'BM15', 'BM21', 'BM545', 'OSHIBORI')

ESKI_AC = "function ac(){if(!f||f.getAttribute('src'))return;f.setAttribute('src',f.getAttribute('data-src'));f.hidden=false;if(b)b.remove();}"
# atölye açıldıktan sonra src değiştirilmez: yeniden yükleme müşterinin o ana kadarki tasarımını siler (atölye ekibinin uyarısı)
YENI_AC = ("function ac(u){if(!f||f.getAttribute('src'))return;var s=f.getAttribute('data-src');if(u&&/^[A-Za-z0-9]+$/.test(u))s+='&urun='+encodeURIComponent(u);"
           "f.setAttribute('src',s);f.hidden=false;if(b)b.remove();}")
ESKI_YENI_AC = ("function ac(u){if(!f)return;var s=f.getAttribute('data-src');if(u&&/^[A-Za-z0-9]+$/.test(u))s+='&urun='+encodeURIComponent(u);"
                "var o=f.getAttribute('src');if(o&&(!u||o===s))return;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();}")
ESKI_TIK = "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');if(a)ac();});"
YENI_TIK = ("document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');"
            "if(a)ac(a.getAttribute('data-urun'));});")
ESKI_BAS = "if(b)b.addEventListener('click',ac);"
YENI_BAS = "if(b)b.addEventListener('click',function(){ac();});"

DINLE = ("<script>/* ATÖLYE ÖLÇÜM (09.12.2026): atölye iframe'inden gelen olaylar; yalnız atolye.hijyenlab.com kabul edilir, kişisel veri yok. "
         "Olaylar: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif, hl_atolye_talep */\n"
         "(function(){if(window.hl_atolye_olcum)return;window.hl_atolye_olcum=1;window.dataLayer=window.dataLayer||[];"
         "var IZIN={hl_atolye_logo:1,hl_atolye_urun:1,hl_atolye_teklif:1},ALAN={hl_dil:1,hl_urun:1,hl_adim:1};"
         "function g(){window.dataLayer.push(arguments);}"
         "function yaz(ad,p){var q={},d={event:ad};for(var k in p){q[k.replace(/^hl_/,'')]=p[k];d[k]=p[k];}g('event',ad,q);window.dataLayer.push(d);}"
         "window.addEventListener('message',function(e){if(e.origin!=='https://atolye.hijyenlab.com')return;var m=e.data;"
         "if(!m||m.type!=='hl_atolye'||!IZIN[m.event])return;var p={},s=m.params||{};"
         "for(var k in s){if(ALAN[k]&&(typeof s[k]==='string'||typeof s[k]==='number'))p[k]=String(s[k]).slice(0,40);}"
         "yaz(m.event,p);if(m.event==='hl_atolye_teklif'&&p.hl_adim==='talep')yaz('hl_atolye_talep',p);});})();\n</script>")


def aktif():
    return AKTIF


def isle(t):
    if 'hl-cerceve' not in t:
        return t
    t = t.replace(ESKI_YENI_AC, YENI_AC).replace(ESKI_AC, YENI_AC).replace(ESKI_TIK, YENI_TIK).replace(ESKI_BAS, YENI_BAS)
    if 'window.hl_atolye_olcum' not in t:
        i = t.find('<div class="hl-uygulama" id="hl-atolye-uygulama">')
        if i >= 0:
            t = t[:i] + DINLE + '\n' + t[i:]
    t = t.replace('hl_tekrar_siparis, hl_yazili_teklif, hl_dil_secimi */',
                  'hl_tekrar_siparis, hl_yazili_teklif, hl_dil_secimi; atölye içi: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif, hl_atolye_talep */')
    return t


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    fs = glob.glob(f'{T}/*.html') + glob.glob(f'{T}/*/*.html')
    for ek in ekler:
        fs += glob.glob(f'{ek}/**/*.html', recursive=True)
    for f in fs:
        if not os.path.isfile(f):
            continue
        o = open(f, encoding='utf-8').read()
        if 'hl-cerceve' in o:
            yaz(f, isle(o), o)
