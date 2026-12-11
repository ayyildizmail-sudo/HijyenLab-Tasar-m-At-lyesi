"""Telefonda kısa ana sayfa (11.12.2026, kullanıcı onaylı: "Uygula ve önizlemeye koy").

Taslak: araclar/taslak_mobil.py (yalnız Türkçe, 86f551a; özet reports/mobil-taslak/OZET.md).
Bu modül aynı kuralları 11 dilin ana sayfasına uygular. Bölüm kimlikleri (id) dile göre değiştiği için
seçiciler bölüm sınıflarıyla yazıldı (hl-ref, hl-urunler, hl-bka, hl-ek-b, hl-nm, hl-sr, hl-sss, hl-ilb).
Bütün kurallar @media (max-width:600px) içindedir; betik yalnız telefon genişliğinde çalışır: masaüstü değişmez.
Hiçbir metin silinmez; yalnız gizlenir ya da yatay kaydırmalı şeride alınır. Arapçada şeritler sağdan sola kayar
(tarayıcı yön kuralı; ek kural gerekmez). Birden çok kez çalıştırmak güvenlidir.
"""
import re
import glob
import os

AKTIF = True
ISARET = 'hl-d7-mobil'
DILLER = 'tr en de fr es ru ro ar el bg it'.split()

ETIKET = {
    'tr': 'Mesaj formunu açın', 'en': 'Open the message form', 'de': 'Nachrichtenformular öffnen',
    'fr': 'Ouvrir le formulaire de message', 'es': 'Abrir el formulario de mensaje', 'ru': 'Открыть форму сообщения',
    'ro': 'Deschideți formularul de mesaj', 'ar': 'افتحوا نموذج الرسالة', 'el': 'Ανοίξτε τη φόρμα μηνύματος',
    'bg': 'Отворете формата за съобщение', 'it': 'Apri il modulo di messaggio',
}

CSS = '''<style id="hl-d7-mobil">
.hl-d7-isk{display:none}
@media (max-width:600px){
/* Bölümler arası boşluk biraz daralır */
html body section.hl-ref.hl-ref,html body section.hl-urunler.hl-urunler,html body section.hl-at.hl-at,html body section.hl-bka.hl-bka,html body section.hl-ek-b.hl-ek-b,html body section.hl-nm.hl-nm,html body section.hl-sr.hl-sr,html body section.hl-sss.hl-sss{padding-top:36px!important;padding-bottom:36px!important}
/* Ürünler: kartlar yatay kaydırmalı şerit */
html body section.hl-urunler.hl-urunler .hl-izgara{display:flex!important;grid-template-columns:none!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px!important;padding-bottom:8px;-webkit-overflow-scrolling:touch}
html body section.hl-urunler.hl-urunler .hl-izgara>.hl-kart{flex:0 0 68%!important;max-width:68%!important;scroll-snap-align:start;grid-column:auto!important}
/* "En çok tercih edilen" rozeti telefonda: görselin üstünde ayrılmış şeritte küçük etiket; mockup'ın üstüne binmez, kesilmez */
html body section.hl-urunler.hl-urunler .hl-izgara>.hl-kart .hl-gorsel{height:136px!important;padding-top:28px!important;position:relative}
html body section.hl-urunler.hl-urunler .hl-izgara .hl-rozet{position:absolute!important;top:6px!important;left:12px!important;right:auto!important;width:auto!important;height:auto!important;clip-path:none!important;border-radius:999px!important;padding:3px 10px!important;transform:none!important;display:inline-block!important;line-height:1.2!important}
html body section.hl-urunler.hl-urunler .hl-izgara .hl-rozet>span{font-size:12px!important;display:inline!important;white-space:nowrap}
html body section.hl-urunler.hl-urunler .hl-izgara .hl-rozet br{display:none}
html body section.hl-urunler.hl-urunler .hl-izgara .hl-rozet b{display:inline!important;font-size:12px!important;margin:0!important;margin-inline-start:5px!important;direction:ltr;unicode-bidi:isolate}
html body[dir=rtl] section.hl-urunler.hl-urunler .hl-izgara .hl-rozet,html[dir=rtl] body section.hl-urunler.hl-urunler .hl-izgara .hl-rozet{left:auto!important;right:12px!important}
/* Isıtıcı kartı boş kalmasın: kısa açıklama + %10 indirim cümlesi */
html body section.hl-urunler.hl-urunler #hl-isitici .hl-govde>p{display:block!important}
html body section.hl-urunler.hl-urunler #hl-isitici .hl-govde>p.hl-d7-isk{color:#a5441c;font-weight:600}
html body section.hl-urunler.hl-urunler .hl-giris{display:none!important}
/* Tekrarlanan fiyat düğmeleri: kartlarda yalnız ısıtıcınınki kalır */
html body section.hl-urunler.hl-urunler .hl-sd-kucuk:not([data-urun="BM41"]){display:none!important}
html body section.hl-urunler.hl-urunler .hl-sd-fiyat{display:none!important}
html body section.hl-urunler.hl-urunler .hl-sd-bz img{display:none!important}
html body section.hl-urunler.hl-urunler .hl-sd-daha{font-size:14px!important;margin-top:8px!important}
/* Referanslar: dört sıra yerine iki */
html body section.hl-ref.hl-ref .hl-ref-sira:nth-child(n+3){display:none!important}
html body section.hl-ref.hl-ref .hl-giris{display:none!important}
/* Baskı adımları: yatay şerit */
html body section.hl-bka.hl-bka .hl-hat{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px!important;grid-template-columns:none!important;padding-bottom:8px}
html body section.hl-bka.hl-bka .hl-hat>.hl-ist{flex:0 0 62%!important;scroll-snap-align:start}
/* Pantone: renkler yatay şerit */
html body section.hl-ek-b.hl-ek-b .yr-iz{display:flex!important;overflow-x:auto;gap:8px!important;grid-template-columns:none!important;padding-bottom:6px}
html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c{flex:0 0 96px!important;grid-column:auto!important}
html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c.yr-on{flex:0 0 220px!important}
/* Pantone: en yeni yıl solda, sağa doğru eski yıllar (kaynakta yıllar eskiden yeniye sıralı) */
html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(1){order:1}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(2){order:2}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(3){order:3}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(4){order:4}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(5){order:5}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(6){order:6}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(7){order:7}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(8){order:8}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(9){order:9}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(10){order:10}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(11){order:11}html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c:nth-last-child(12){order:12}
/* Numune: fotoğraf tepsisi gizlenir, metin ve düğme kalır */
html body section.hl-nm.hl-nm .hl-sahne{display:none!important}
/* Belgeler: rozetler tek sıra kaydırmalı, geri dönüşüm görselleri küçülür */
html body section.hl-sr.hl-sr .hl-belgeler{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:10px!important;grid-template-columns:none!important;padding-bottom:6px}
html body section.hl-sr.hl-sr .hl-belgeler>li{flex:0 0 76px!important}
html body section.hl-sr.hl-sr .hl-cevre-oge img{display:none!important}
html body section.hl-sr.hl-sr .hl-cevre-oge{min-height:0!important}
/* İletişim: tekrar eden satırlar ve form kapalı kutu */
html body details.hl-mt-form>summary{display:block;cursor:pointer;font:600 17px/1.3 Blinker,Helvetica,Arial,sans-serif;color:#1638c4;padding:14px 16px;border:1.5px solid #1638c4;border-radius:12px;list-style:none;text-align:center;background:#fff}
html body details.hl-mt-form>summary::-webkit-details-marker{display:none}
html body details.hl-mt-form[open]>summary{margin-bottom:12px}
/* SSS: sorular daha sıkı */
html body section.hl-sss.hl-sss details.hl-s>summary{padding-top:11px!important;padding-bottom:11px!important}
/* Ürün kartları: daha kısa */
html body section.hl-urunler.hl-urunler .hl-sd-bz-b{font-size:15px!important}
/* Alt bilgi: menü tek sıra kaydırmalı; iletişim üstte zaten var */
html body footer.hl-alt nav.hl-alt-k{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;max-width:100%;overflow-x:auto;gap:8px!important;grid-template-columns:none!important;padding-bottom:6px}
html body footer.hl-alt nav.hl-alt-k>b{display:none!important}
html body footer.hl-alt nav.hl-alt-k>a{flex:0 0 auto!important;white-space:nowrap;width:auto!important}
html body footer.hl-alt nav.hl-alt-k>a[href="#hl-atolye-uygulama"]{display:none!important}
html body footer.hl-alt .hl-alt-k:has(a[href^="tel:"]){display:none!important}
}
</style>'''

JS = ('<script id="hl-d7-mobil-js">(function(){try{if(!window.matchMedia("(max-width:600px)").matches)return;'
      'var f=document.querySelector("section.hl-ilb .hl-alt2 .hl-form-yeri");if(!f||f.closest("details"))return;'
      'var d=document.createElement("details");d.className="hl-mt-form";var s=document.createElement("summary");'
      's.textContent=%s;d.appendChild(s);f.parentNode.insertBefore(d,f);d.appendChild(f);}catch(e){}})();</script>')


def isitici_cumle(t, L):
    """Isıtıcı kartına (yalnız telefonda görünen) %10 indirim cümlesi; idempotent."""
    if 'hl-d7-isk' in t:
        return t
    from uzman_d6_isitici import CUMLE
    i = t.find('id="hl-isitici"')
    if i < 0 or L not in CUMLE:
        return t
    j = t.find('<div class="hl-sd-ba">', i)
    k = t.find('</article>', i)
    if j < 0 or j > k:
        return t
    return t[:j] + '<p class="hl-d7-isk">' + CUMLE[L] + '</p>\n          ' + t[j:]


def rozet_bosluk(t):
    """Rozet içindeki <br>'den sonra boşluk: masaüstünde satır başında görünmez, telefonda <br> gizlenince kelimeler ayrı kalır."""
    def f(m):
        return re.sub(r'<br>(?! )', '<br> ', m.group(0))
    return re.sub(r'<span class="hl-rozet"[^>]*>.*?</span></span>', f, t, flags=re.S)


def isle(t, L):
    if 'class="hl-urunler"' not in t:
        return t
    t = isitici_cumle(t, L)
    t = rozet_bosluk(t)
    if ISARET in t:
        # stil güncellenmişse eski bloğu yenisiyle değiştir (idempotent)
        return re.sub(r'<style id="hl-d7-mobil">.*?</style>', lambda m: CSS, t, count=1, flags=re.S)
    import json
    js = JS % json.dumps(ETIKET[L], ensure_ascii=False)
    if '</head>' in t:
        t = t.replace('</head>', CSS + '</head>', 1)
    else:
        t = CSS + '\n' + t
    i = t.rfind('</body>')
    return t[:i] + js + t[i:] if i >= 0 else t + '\n' + js + '\n'


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    hedef = [(f'{T}/hijyenlab-ana-sayfa-{L}.html', L) for L in DILLER]
    for ek in ekler:
        # önizleme ana sayfaları (ana-sayfa/…) onizleme_uret.py ile teslimden yeniden üretilir; burada yazılırsa
        # stil önizleme kabuğuna (<head>) kopyalanıp ürün sayfalarına da taşınırdı.
        hedef += [(f, 'it') for f in glob.glob(f'{ek}/ana.html')]
    for f, L in hedef:
        if os.path.isfile(f):
            t = o = open(f, encoding='utf-8').read()
            yaz(f, isle(t, L), o)
