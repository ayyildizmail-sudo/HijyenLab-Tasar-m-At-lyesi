#!/usr/bin/env python3
"""Telefon taslağı: Türkçe ana sayfayı telefonda (en fazla 600 px) kısaltır.

Kullanım: python3 taslak_mobil.py girdi.html cikti.html

Yalnız taslaktır; derleme zincirinde değildir. Masaüstü görünümü değişmez:
bütün kurallar @media (max-width:600px) içindedir, küçük betik de yalnız
telefon genişliğinde çalışır.
"""
import sys

ISARET = 'hl-mobil-taslak'

CSS = '''<style id="hl-mobil-taslak">
@media (max-width:600px){
/* Bölümler arası boşluk biraz daralır */
html body section#referanslar,html body section#urunler,html body section#tasarim-atolyesi,html body section#baski,html body section#pantone,html body section#ucretsiz-numune,html body section#sertifikalar,html body section#sss{padding-top:36px!important;padding-bottom:36px!important}
/* Ürünler: kartlar yatay kaydırmalı şerit */
html body #urunler .hl-izgara{display:flex!important;grid-template-columns:none!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px!important;padding-bottom:8px;-webkit-overflow-scrolling:touch}
html body #urunler .hl-izgara>.hl-kart{flex:0 0 68%!important;max-width:68%!important;scroll-snap-align:start;grid-column:auto!important}
html body #urunler .hl-izgara>.hl-kart .hl-gorsel{height:110px!important}
html body #urunler .hl-giris{display:none!important}
/* Tekrarlanan fiyat düğmeleri: kartlarda yalnız ısıtıcınınki kalır */
html body #urunler .hl-sd-kucuk:not([data-urun="BM41"]){display:none!important}
html body #urunler .hl-sd-fiyat{display:none!important}
html body #urunler .hl-sd-bz img{display:none!important}
html body #urunler .hl-sd-daha{font-size:14px!important;margin-top:8px!important}
/* Referanslar: dört sıra yerine iki */
html body #referanslar .hl-ref-sira:nth-child(n+3){display:none!important}
html body #referanslar .hl-giris{display:none!important}
/* Baskı adımları: yatay şerit */
html body #baski .hl-hat{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px!important;grid-template-columns:none!important;padding-bottom:8px}
html body #baski .hl-hat>.hl-ist{flex:0 0 62%!important;scroll-snap-align:start}
/* Pantone: renkler yatay şerit */
html body #pantone .yr-iz{display:flex!important;overflow-x:auto;gap:8px!important;grid-template-columns:none!important;padding-bottom:6px}
html body #pantone .yr-iz>.yr-c{flex:0 0 96px!important;grid-column:auto!important}
html body #pantone .yr-iz>.yr-c.yr-on{flex:0 0 220px!important;order:-1}
/* Numune: fotoğraf tepsisi gizlenir, metin ve düğme kalır */
html body #ucretsiz-numune .hl-sahne{display:none!important}
/* Belgeler: rozetler tek sıra kaydırmalı, geri dönüşüm görselleri küçülür */
html body #sertifikalar .hl-belgeler{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:10px!important;grid-template-columns:none!important;padding-bottom:6px}
html body #sertifikalar .hl-belgeler>li{flex:0 0 76px!important}
html body #sertifikalar .hl-cevre-oge img{display:none!important}
html body #sertifikalar .hl-cevre-oge{min-height:0!important}
/* İletişim: tekrar eden satırlar ve form kapalı kutu */
html body details.hl-mt-form>summary{display:block;cursor:pointer;font:600 17px/1.3 Blinker,Helvetica,Arial,sans-serif;color:#1638c4;padding:14px 16px;border:1.5px solid #1638c4;border-radius:12px;list-style:none;text-align:center;background:#fff}
html body details.hl-mt-form>summary::-webkit-details-marker{display:none}
html body details.hl-mt-form[open]>summary{margin-bottom:12px}
/* SSS: sorular daha sıkı */
html body #sss details.hl-s>summary{padding-top:11px!important;padding-bottom:11px!important}
/* Ürün kartları: daha kısa */
html body #urunler .hl-sd-bz-b{font-size:15px!important}
/* Alt bilgi: menü tek sıra kaydırmalı; iletişim üstte zaten var */
html body footer.hl-alt nav.hl-alt-k{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;max-width:100%;overflow-x:auto;gap:8px!important;grid-template-columns:none!important;padding-bottom:6px}
html body footer.hl-alt nav.hl-alt-k>b{display:none!important}
html body footer.hl-alt nav.hl-alt-k>a{flex:0 0 auto!important;white-space:nowrap;width:auto!important}
html body footer.hl-alt nav.hl-alt-k>a[href="#hl-atolye-uygulama"]{display:none!important}
html body footer.hl-alt .hl-alt-k:has(a[href^="tel:"]){display:none!important}
}
</style>'''

JS = '''<script id="hl-mobil-taslak-js">
(function(){try{if(!window.matchMedia('(max-width:600px)').matches)return;
var f=document.querySelector('#iletisim .hl-alt2 .hl-form-yeri');if(!f||f.closest('details'))return;
var d=document.createElement('details');d.className='hl-mt-form';
var s=document.createElement('summary');s.textContent='Mesaj formunu açın';
d.appendChild(s);f.parentNode.insertBefore(d,f);d.appendChild(f);
}catch(e){}})();
</script>'''


def uygula(t):
    if ISARET in t:
        return t
    if '</head>' in t:
        t = t.replace('</head>', CSS + '</head>', 1)
    else:
        t = CSS + t
    i = t.rfind('</body>')
    t = t[:i] + JS + t[i:] if i >= 0 else t + JS
    return t


if __name__ == '__main__':
    g, c = sys.argv[1], sys.argv[2]
    t = open(g, encoding='utf-8').read()
    open(c, 'w', encoding='utf-8').write(uygula(t))
