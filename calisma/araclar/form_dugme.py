# -*- coding: utf-8 -*-
# 01.01.2027 (kullanıcı onayı, denetim 7–9. madde). Tekrar çalıştırmak güvenlidir. Sonra: python3 araclar/yap.py
#  a) Islak mendil yazılarındaki (05, 13, 17, 19) fiyat düğmeleri atölyeyi mendille açar (?urun=BM21).
#  b) "Baskısız fiyat alın" ve "veya e-postayla isteyin": formdaki mesaj kutusu hazır yazıyla açılır (ziyaretçinin yazdığı silinmez).
#  c) Form "ad@firma" gibi uzantısız e-posta adresini kabul etmez.
#  d) Yabancı formun WhatsApp açılış cümlesi, WhatsApp düğmeleriyle aynı (wa_mesaj.py).
# Kullanım: python3 araclar/form_dugme.py [dil ...]   (boşsa 11 dil)
import glob, html, os, re, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/kaynak/sayfalar/'
M = {  # baskısız, numune
 'tr': ('Baskısız ürün için fiyat almak istiyorum. Ürün ve koli sayısı: ', 'Ücretsiz numune istiyorum. İlgilendiğim ürünler: '),
 'en': ('I would like a quote for plain (unprinted) products. Product and quantity: ', 'I would like free samples. Products I am interested in: '),
 'de': ('Ich möchte ein Angebot für unbedruckte Produkte. Produkt und Menge: ', 'Ich möchte kostenlose Muster. Gewünschte Produkte: '),
 'fr': ('Je souhaite un devis pour des produits sans impression. Produit et quantité : ', 'Je souhaite des échantillons gratuits. Produits souhaités : '),
 'es': ('Quiero un presupuesto de productos sin impresión. Producto y cantidad: ', 'Quiero muestras gratuitas. Productos que me interesan: '),
 'it': ('Vorrei un preventivo per prodotti senza stampa. Prodotto e quantità: ', 'Vorrei dei campioni gratuiti. Prodotti di mio interesse: '),
 'ru': ('Нужна цена на продукцию без печати. Товар и количество: ', 'Нужны бесплатные образцы. Интересующие товары: '),
 'ro': ('Doresc o ofertă pentru produse fără imprimare. Produs și cantitate: ', 'Doresc mostre gratuite. Produse de interes: '),
 'el': ('Θα ήθελα προσφορά για προϊόντα χωρίς εκτύπωση. Προϊόν και ποσότητα: ', 'Θα ήθελα δωρεάν δείγματα. Προϊόντα που με ενδιαφέρουν: '),
 'bg': ('Желая оферта за продукти без печат. Продукт и количество: ', 'Желая безплатни мостри. Продукти, които ме интересуват: '),
 'ar': ('أودّ عرض سعر لمنتجات غير مطبوعة. المنتج والكمية: ', 'أودّ الحصول على عينات مجانية. المنتجات التي تهمّني: '),
}
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
GENEL = dict(re.findall(r"^ '(\w\w)': \((?:'|\")(.+?)(?:'|\"), ", open(os.path.dirname(os.path.abspath(__file__)) + '/wa_mesaj.py', encoding='utf-8').read(), re.M))
URUN = dict(re.findall(r"^ '(\w\w)': \((?:'[^']*'|\"[^\"]*\"), '([^']*)'", open(os.path.dirname(os.path.abspath(__file__)) + '/wa_mesaj.py', encoding='utf-8').read(), re.M))
DINLE = ("/* denetim 8: konusu belli bağlantıdan gelince mesaj kutusu hazır yazıyla açılır; ziyaretçinin yazdığı silinmez */"
 "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-hl-mesaj]'),k=a&&f.querySelector('textarea');"
 "if(!k||(k.value&&k.value!==f.hlHazir))return;k.value=f.hlHazir=a.getAttribute('data-hl-mesaj');for(var d=k;d&&d!==document.body;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true;});")
KONTROL = ("/* denetim 9: uzantısız adres (ad@firma) kabul edilmez */var em0=f.querySelector('input[type=email]'),ev0=em0?em0.value.trim():'';"
 "if(em0&&ev0&&!/^[^@\\s]+@[^@\\s]+\\.[^@\\s.]{2,}$/.test(ev0)){em0.setCustomValidity(hlUyari[2]);var ed0=em0.closest('details');if(ed0)ed0.open=true;}")

def degis(t, e, y, ad):
    if y in t: return t
    assert t.count(e) == 1, (ad, e[:60], t.count(e))
    return t.replace(e, y)

for d in sys.argv[1:] or M:
    f = K + f'hijyenlab-ana-sayfa-{d}.html'
    t = ilk = open(f, encoding='utf-8').read()
    b, n = (html.escape(x, quote=True) for x in M[d])
    if 'data-hl-mesaj' not in t:
        i = t.index('hl-sd-bz-k'); j = t.index('<a href="#', i)
        t = t[:j] + f'<a data-hl-mesaj="{b}"' + t[j + 2:]
        t, k = re.subn(r'(<p class="hl-nm-eposta"><a href="#[^"]*" data-numune="1")>', lambda m: m.group(1) + f' data-hl-mesaj="{n}">', t); assert k == 1, d
    t = degis(t, "if(!f)return;var t0=Date.now();", "if(!f)return;var t0=Date.now();" + DINLE, d)
    t = degis(t, "if(!f.reportValidity())return;", KONTROL + "if(!f.reportValidity())return;", d)
    if d != 'tr': t = re.sub(r'(hl-wa-bas" hidden>)[^<]*', lambda m: m.group(1) + GENEL[d].format(URUN[d]), t)
    if t != ilk: open(f, 'w', encoding='utf-8').write(t)
    k = 0
    for g in glob.glob(K + ('blog/' if d == 'tr' else f'blog-diller/{d}/') + '*.html'):
        if os.path.basename(g)[:2] not in ('05', '13', '17', '19'): continue
        t = open(g, encoding='utf-8').read()
        y, s = re.subn(r'href="(/(?:\w\w/)?)#hl-atolye-uygulama"', r'href="\1?urun=BM21#hl-atolye-uygulama"', t)
        if s: open(g, 'w', encoding='utf-8').write(y); k += s
    print(d, 'form', t is not None, '| mendil düğmesi', k)
