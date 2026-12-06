# Ana sayfa kısaltma (06.12.2026, onaylı): 11 dilde Ürünler / Baskı / Baskısız bölümleri.
# Onaylanan seçimler: ürünler tek ızgarada kısa kart; koku bölümü kalıyor (kompakt 2×2);
# "Oshibori kimler için?" kalıyor (mavi bant, küçük kartlar); Baskı 4 adım sıkı;
# Pantone kompakt ızgara; Baskısız telefonda yana kayan raf. İletişim formuna dokunulmaz.
# son_duzeltmeler.py tarafından çağrılır. Birden çok kez çalıştırmak güvenlidir.
import re

URUN_SAYFASI = {
    'tr': 'Ürün sayfası →', 'en': 'Product page →', 'de': 'Zur Produktseite →', 'fr': 'Page produit →',
    'es': 'Página del producto →', 'ru': 'Страница товара →', 'ro': 'Pagina produsului →',
    'ar': 'صفحة المنتج ←', 'el': 'Σελίδα προϊόντος →', 'bg': 'Страница на продукта →', 'it': 'Pagina prodotto →',
}
MENDIL = {
    'tr': 'Cebe sığan paketiyle markanızı müşterinizin yanına taşır; promosyonda da çok tercih edilir.',
    'en': 'The pocket-size pack carries your brand to your customer; a popular promotional item too.',
    'de': 'Die handliche Packung bringt Ihre Marke zum Kunden; auch als Werbeartikel sehr beliebt.',
    'fr': 'Son sachet de poche emmène votre marque chez le client ; très apprécié aussi en objet promotionnel.',
    'es': 'Su paquete de bolsillo lleva su marca hasta el cliente; también muy solicitado como artículo promocional.',
    'ru': 'Карманная упаковка доносит ваш бренд до клиента; популярна и как промопродукция.',
    'ro': 'Plicul de buzunar duce brandul dvs. până la client; foarte apreciat și ca produs promoțional.',
    'ar': 'عبوته بحجم الجيب تحمل علامتك التجارية إلى عميلك، وهو مطلوب أيضًا كمنتج ترويجي.',
    'el': 'Η συσκευασία τσέπης φέρνει τη μάρκα σας κοντά στον πελάτη· δημοφιλές και ως διαφημιστικό προϊόν.',
    'bg': 'Джобната опаковка носи марката ви до клиента; търсена е и като рекламен продукт.',
    'it': 'La confezione tascabile porta il vostro marchio al cliente; molto apprezzata anche come prodotto promozionale.',
}
ISITICI = {
    'tr': "Islak havluyu termostatla 70–80°C'de sıcak tutar.",
    'en': 'Keeps wet towels hot at 70–80°C with a thermostat.',
    'de': 'Hält Feuchttücher per Thermostat bei 70–80 °C warm.',
    'fr': 'Garde les serviettes humides chaudes à 70–80 °C grâce au thermostat.',
    'es': 'Mantiene las toallas húmedas calientes a 70–80 °C con termostato.',
    'ru': 'Держит влажные полотенца горячими при 70–80°C благодаря термостату.',
    'ro': 'Menține șervețelele umede calde la 70–80°C cu termostat.',
    'ar': 'يحافظ على المناشف المبللة ساخنة عند نحو 70–80 درجة مئوية بواسطة منظم حرارة.',
    'el': 'Διατηρεί τις υγρές πετσέτες ζεστές στους 70–80°C με θερμοστάτη.',
    'bg': 'Поддържа мокрите кърпи топли при 70–80°C с термостат.',
    'it': 'Mantiene calde le salviette a 70–80°C grazie al termostato.',
}
ISITICI_ETIKET = {
    'tr': 'Isıtıcı · ayrıca satılır', 'en': 'Towel warmer · sold separately', 'de': 'Handtuchwärmer · separat erhältlich',
    'fr': 'Chauffe-serviettes · vendu séparément', 'es': 'Calentador · se vende por separado',
    'ru': 'Подогреватель · продаётся отдельно', 'ro': 'Încălzitor · se vinde separat', 'ar': 'جهاز تسخين · يُباع بشكل منفصل',
    'el': 'Θερμαντήρας · πωλείται χωριστά', 'bg': 'Нагревател · продава се отделно', 'it': 'Scaldasalviette · venduto separatamente',
}

U = ':is(#urunler,#product)'
CSS = '''<style id="hl-kisaltma">
U .hl-izgara.hl-kisa{grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
U .hl-kisa .hl-kart,U .hl-kisa .hl-kart.hl-genis{grid-column:auto;flex-direction:column}
U .hl-kisa .hl-gorsel,U .hl-kisa .hl-genis .hl-gorsel{height:150px;padding:10px;flex:none}
U .hl-kisa .hl-gorsel img{width:auto;max-width:100%;max-height:100%;height:auto}
U .hl-kisa #hl-isitici .hl-gorsel{height:150px;padding:10px}
U .hl-kisa #hl-isitici .hl-gorsel img{width:auto;max-height:100%}
U .hl-kisa .hl-rozet{transform:scale(.7);transform-origin:top left}
U .hl-kisa .hl-govde{padding:14px 14px 16px;gap:6px}
U .hl-kisa h3{font-size:20px;margin:0}
U .hl-kisa p{font-size:15px;line-height:1.4;margin:0}
U .hl-kisa .hl-etiket{font-size:12px}
U .hl-kisa .hl-adet{display:block}
U .hl-kisa .hl-adet svg{margin-inline-end:6px;vertical-align:-2px}
U .hl-kisa .hl-adet small{display:block;font-size:12.5px}
U .hl-kisa .hl-kart-buton{font-size:15px;padding:10px 14px;margin-top:auto}
U .hl-kisa-alt{text-align:center;margin:18px 0 0;font-size:15.5px}
U .hl-kisa-alt a{color:#1638c4;font-weight:600}
@media(max-width:1100px){U .hl-izgara.hl-kisa{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:700px){
U .hl-izgara.hl-kisa{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
U .hl-kisa .hl-kart.hl-genis{grid-column:1/-1}
U .hl-kisa .hl-gorsel,U .hl-kisa .hl-genis .hl-gorsel,U .hl-kisa #hl-isitici .hl-gorsel{height:110px;padding:8px}
U .hl-kisa .hl-genis .hl-gorsel{height:140px}
U .hl-kisa .hl-govde{padding:10px 10px 12px}
U .hl-kisa h3{font-size:17px}
U .hl-kisa p{font-size:14px}
U .hl-kisa .hl-kart:not(.hl-genis) .hl-govde>p:not(.hl-olcu):not(.hl-adet){display:none}
U .hl-kisa .hl-etiket{display:none}
U .hl-kisa .hl-kart-buton{font-size:14px;padding:9px 10px;align-self:stretch;text-align:center}
}
U .hl-koku2{margin-top:26px;background:#fff;border:1px solid #e3e9ef;border-radius:20px;padding:18px}
U .hl-koku2 .bas{margin-bottom:12px}
U .hl-koku2 h3{font-size:24px;margin:6px 0 4px}
U .hl-koku2 .bas p{font-size:15px}
U .hl-koku2 .g{gap:10px}
U .hl-koku2 .k{min-height:0;padding:12px 10px 14px;text-align:center;display:flex;flex-direction:column;align-items:center}
U .hl-koku2 .k .aile{order:3;margin-top:4px}
U .hl-koku2 .k img.gk{position:static;order:0;width:72px;height:72px;margin-bottom:4px}
U .hl-koku2 .k span.gl{display:none}
U .hl-koku2 .k b{order:1;font-size:17px;margin:2px 0 0;max-width:none}
U .hl-koku2 .k p{display:none}
U .hl-koku2 .k .hl-kmrozet{order:2;margin:4px auto 0}
U .hl-koku2 .altsira{margin-top:12px;grid-template-columns:1fr 1fr;gap:10px}
U .hl-koku2 .ifra{padding:10px 12px}
U .hl-koku2 .muhur{width:40px;height:40px}
U .hl-koku2 .ifra p{font-size:13px;line-height:1.4}
U .hl-koku2 .oz{padding:10px 12px;font-size:13.5px}
@media(max-width:700px){
U .hl-koku2{padding:14px 12px}
U .hl-koku2 .g{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
U .hl-koku2 .k{padding:8px 4px 10px}
U .hl-koku2 .k img.gk{width:52px;height:52px}
U .hl-koku2 .k b{font-size:15px;line-height:1.15}
U .hl-koku2 .k .aile{display:none}
U .hl-koku2 .k .hl-kmrozet{font-size:10.5px;padding:1px 5px}
U .hl-koku2 .altsira{grid-template-columns:1fr}
U .hl-koku2 h3{font-size:21px}
}
U .hl-osk{margin-top:22px;background:#1638c4;border-radius:20px;padding:18px 18px 16px}
U .hl-osk-b{color:#fff;font-size:20px;margin:0 0 12px}
U .hl-osk-kl{gap:10px}
U .hl-osk .k{border-radius:12px}
U .hl-osk img{aspect-ratio:16/9}
U .hl-osk b{font-size:15.5px;margin:7px 10px 0}
U .hl-osk span{font-size:13px;margin:0 10px 9px}
@media(max-width:700px){U .hl-osk{padding-block:14px 12px;padding-inline:14px 0}U .hl-osk-b{font-size:18px;padding-inline-end:14px}U .hl-osk-kl{margin:0;padding:0 0 4px;padding-inline-end:14px}U .hl-osk .k{flex:0 0 40%}}
#baski .hl-ist .hl-g{height:120px}
#baski .hl-hat::before{top:52px}
#baski .hl-ist p{font-size:15px}
@media(max-width:700px){
#baski .hl-hat{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#baski .hl-ist .hl-g{height:80px}
#baski .hl-ist h3{font-size:17px;margin:4px 0}
#baski .hl-ist p{font-size:13.5px;line-height:1.35}
}
#baski .hl-yr{padding:22px 24px 18px;margin-top:34px}
#baski .hl-yr .yr-bas{margin-bottom:14px}
#baski .hl-yr .yr-bas p{font-size:15px}
#baski .hl-yr .yr-iz{grid-template-columns:repeat(6,minmax(0,1fr)) 1.9fr;grid-template-rows:auto;gap:10px}
#baski .hl-yr .yr-r{height:56px}
#baski .hl-yr .yr-m small{display:none}
#baski .hl-yr .yr-m strong{font-size:14px}
#baski .hl-yr .yr-c.yr-on{grid-column:auto;grid-row:auto;flex-direction:row}
#baski .hl-yr .yr-on .yr-r{min-height:0;height:auto;padding:30px 8px 8px;flex:1 1 55%}
#baski .hl-yr .yr-on img{width:100%}
#baski .hl-yr .yr-on .yr-m{border-top:0;border-inline-start:5px solid #85CED1;flex:1 1 45%;display:flex;flex-direction:column;justify-content:center}
#baski .hl-yr .yr-on .yr-m strong{font-size:17px}
#baski .hl-yr .yr-not{font-size:12px;margin-top:10px}
@media(max-width:700px){
#baski .hl-yr{padding:16px 14px 12px}
#baski .hl-yr .yr-bas p{font-size:14px;line-height:1.45}
#baski .hl-yr .yr-iz{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#baski .hl-yr .yr-c.yr-on{grid-column:1/-1}
#baski .hl-yr .yr-r{height:40px}
#baski .hl-yr .yr-m{padding:6px 8px 8px}
#baski .hl-yr .yr-m strong{font-size:13px}
#baski .hl-yr .yr-on .yr-r{padding:28px 8px 8px}
}
@media(max-width:700px){
#baskisiz .hl-raf{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px 12px 0;gap:10px}
#baskisiz .hl-raf li{flex:0 0 46%;scroll-snap-align:start}
#baskisiz .hl-raf .hl-p{height:90px}
#baskisiz .hl-raf .hl-yazi{padding:10px 2px 14px}
}
</style>
'''.replace('U ', U + ' ')


def kisalt(t, L):
    if 'id="hl-kisaltma"' in t or L not in URUN_SAYFASI:
        return t
    s = t.find('<section class="hl-urunler"')
    if s < 0:
        return t
    e = t.find('</section>', s)
    seg = t[s:e]
    need = ['<div class="hl-izgara">', '<div class="hl-koku2"', '<div class="hl-ozel">', '<div class="hl-osk">',
            'data-urun="BM21"', 'id="hl-isitici"']
    if not all(n in seg for n in need):
        return t
    az = re.search(r'<a class="hl-az"[^>]*>.*?</a>', seg, flags=re.S).group(0)

    # bloklar
    ki = seg.find('<div class="hl-koku2"'); oz = seg.find('<div class="hl-ozel">')
    koku = seg[ki:oz].rstrip()
    oi = seg.find('<div class="hl-osk">'); oe = seg.find('</div></div>', oi) + len('</div></div>')
    osk = seg[oi:oe]
    a1 = seg.find('<article', oz)
    kart_son = seg.rfind('</article>', oz, oi) + len('</article>')
    kartlar = seg[a1:kart_son].replace(' hl-buyuk', '')
    ozel_son = seg.find('</div>', oe) + len('</div>')  # hl-ozel kapanışı
    seg = seg[:ki] + seg[ozel_son:]

    gi = seg.find('<div class="hl-izgara">'); ge = seg.find('\n  </div>', gi)
    seg = (seg[:ge] + '\n' + kartlar + seg[ge:ge + len('\n  </div>')]
           + '\n  <p class="hl-kisa-alt">' + az.replace('class="hl-az"', 'class="hl-az-tek"') + '</p>\n  '
           + koku + '\n  ' + osk + seg[ge + len('\n  </div>'):])
    seg = seg.replace('<div class="hl-izgara">', '<div class="hl-izgara hl-kisa">', 1)

    # kart içleri
    seg = re.sub(r'\s*<ul class="hl-ozellik">.*?</ul>', '', seg, flags=re.S)
    seg = re.sub(r'\s*<details class="hl-teknik">.*?</details>', '', seg, flags=re.S)
    seg = re.sub(r'\s*<a class="hl-az"[^>]*>.*?</a>', '', seg, flags=re.S)
    seg = re.sub(r'\s*<p class="hl-sart">.*?</p>', '', seg, flags=re.S)

    def olcu(m):
        x = re.sub(r'<span class="hl-mrozet">.*?</span>', '', m.group(0))
        return re.sub(r'\s*<small>.*?</small>', '', x)
    seg = re.sub(r'<p class="hl-olcu">.*?</p>', olcu, seg, count=1, flags=re.S)
    seg = re.sub(r'(<a class="hl-detay"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + URUN_SAYFASI[L] + m.group(2), seg)

    m = seg.find('data-urun="BM21"'); a = seg.rfind('<article', 0, m)
    art = re.sub(r'<p>.*?</p>', '<p>' + MENDIL[L] + '</p>', seg[a:m], count=1, flags=re.S)
    seg = seg[:a] + art + seg[m:]
    i = seg.find('id="hl-isitici"'); j = seg.find('</article>', i)
    art = re.sub(r'<p>.*?</p>', '<p>' + ISITICI[L] + '</p>', seg[i:j], count=1, flags=re.S)
    art = re.sub(r'<span class="hl-etiket">.*?</span>', '<span class="hl-etiket">' + ISITICI_ETIKET[L] + '</span>', art, count=1)
    seg = seg[:i] + art + seg[j:]

    t = t[:s] + seg + t[e:]
    return CSS + t
