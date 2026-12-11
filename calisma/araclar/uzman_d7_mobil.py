"""Telefonda kısa ana sayfa (11.12.2026, kullanıcı onaylı: "Uygula ve önizlemeye koy").

Taslak: araclar/taslak_mobil.py (yalnız Türkçe, 86f551a; özet reports/mobil-taslak/OZET.md).
Bu modül aynı kuralları 11 dilin ana sayfasına uygular. Bölüm kimlikleri (id) dile göre değiştiği için
seçiciler bölüm sınıflarıyla yazıldı (hl-ref, hl-urunler, hl-bka, hl-ek-b, hl-nm, hl-sr, hl-sss, hl-ilb).
Bütün kurallar @media (max-width:600px) içindedir; betik yalnız telefon genişliğinde çalışır: masaüstü değişmez.
Hiçbir metin silinmez; yalnız gizlenir ya da yatay kaydırmalı şeride alınır. Arapçada şeritler sağdan sola kayar
(tarayıcı yön kuralı; ek kural gerekmez). Birden çok kez çalıştırmak güvenlidir.
"""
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
@media (max-width:600px){
/* Bölümler arası boşluk biraz daralır */
html body section.hl-ref.hl-ref,html body section.hl-urunler.hl-urunler,html body section.hl-at.hl-at,html body section.hl-bka.hl-bka,html body section.hl-ek-b.hl-ek-b,html body section.hl-nm.hl-nm,html body section.hl-sr.hl-sr,html body section.hl-sss.hl-sss{padding-top:36px!important;padding-bottom:36px!important}
/* Ürünler: kartlar yatay kaydırmalı şerit */
html body section.hl-urunler.hl-urunler .hl-izgara{display:flex!important;grid-template-columns:none!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px!important;padding-bottom:8px;-webkit-overflow-scrolling:touch}
html body section.hl-urunler.hl-urunler .hl-izgara>.hl-kart{flex:0 0 68%!important;max-width:68%!important;scroll-snap-align:start;grid-column:auto!important}
html body section.hl-urunler.hl-urunler .hl-izgara>.hl-kart .hl-gorsel{height:110px!important}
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
html body section.hl-ek-b.hl-ek-b .yr-iz>.yr-c.yr-on{flex:0 0 220px!important;order:-1}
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


def isle(t, L):
    if ISARET in t or 'class="hl-urunler"' not in t:
        return t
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
