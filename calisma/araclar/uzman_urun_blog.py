# Uzman incelemesi düzeltmeleri (07.12.2026, kullanıcı onaylı): ürün ve blog sayfaları.
# son_duzeltmeler.py en sonda uygula(T, yaz, ekler) işlevini çağırır. Birden çok kez çalıştırmak güvenlidir:
# her dönüşüm, zaten uygulanmışsa hiçbir şey değiştirmez.
#
#  1) İç bağlantılar: ürün sayfalarına "İlgili yazılar" kutusu (2–3 blog yazısı); ürün sayfasına bağlanmayan
#     blog yazılarına "İlgili ürünler" satırı (11 dil, o dilin adresleri).
#  2) Ürün sayfalarına JSON-LD Product (sıcak/soğuk servis sayfasına Service) — fiyat/offers/puan YOK.
#  3) Arapça ürün ve blog sayfalarında sayı/sıcaklık/ölçü ifadeleri <bdi dir="ltr"> ile yalıtılır (70–80°C, +4°C, 25×30).
#  4) Google Fonts bağlantıları kaldırılır (tema Blinker'ı zaten yerelden yüklüyor); Arapçada sistem yazı tipleri.
#  5) 60 karakteri aşan Google başlıkları kısaltılır (seo-basliklar-ve-adresler.txt + ürün sayfası başındaki not).
#  6) Yabancı dillerde "CE uyumlu" → "AB mevzuatına uygun" anlamında ifade (TR olduğu gibi kalır).
#  7) Erişilebilirlik: blog kırıntı bağlantılarında alt çizgi; düşük kontrastlı küçük metinler koyulaştırıldı;
#     ısıtıcı videosuna durdur/oynat düğmesi.
#  (Türkçe blogdaki "anında fiyat / Tasarım Atölyesi" ifadeleri kaynakta düzeltildi: calisma/blog/blog-taslak-tr.html)
import os, re, glob, json, html

SITE = 'https://www.hijyenlab.com'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']
URUNLER = ['oshibori', 'isitici', 'sicak-soguk', 'rulo', 'katli', 'mendil']  # txt'deki bölüm sırası


def oku(f):
    return open(f, encoding='utf-8').read()


# ---------------------------------------------------------------- 5) Başlıklar (60 karakter üstü → kısa)
BASLIK = {
    # ürün sayfaları
    'Oshibori con logotipo · Toalla caliente 100% algodón | HijyenLab': 'Oshibori con logotipo · Toalla caliente 100% algodón',
    'Осибори с логотипом: горячие полотенца из 100% хлопка | HijyenLab': 'Осибори с логотипом: горячие полотенца из 100% хлопка',
    'Oshibori με λογότυπο · Ζεστή πετσέτα 100% βαμβάκι | HijyenLab': 'Oshibori με λογότυπο · Ζεστή πετσέτα 100% βαμβάκι',
    'Islak Havlu Isıtıcısı BM41 · Sıcak Havlu Makinesi | HijyenLab': 'Islak Havlu Isıtıcısı BM41 · Sıcak Havlu Makinesi',
    'Handtuchwärmer BM41 · Wärmer für Erfrischungstücher | HijyenLab': 'Handtuchwärmer BM41 · Wärmer für Erfrischungstücher',
    'Calentador de toallas húmedas BM41 con termostato | HijyenLab': 'Calentador de toallas húmedas BM41 con termostato',
    'Sıcak Havlu ve Soğuk Havlu Servisi · Restoran ve Oteller | HijyenLab': 'Sıcak Havlu ve Soğuk Havlu Servisi · Restoran ve Oteller',
    'Hot and Cold Towel Service for Restaurants & Hotels | HijyenLab': 'Hot and Cold Towel Service for Restaurants & Hotels',
    'Heiße und kalte Tücher für Restaurants und Hotels | HijyenLab': 'Heiße und kalte Tücher für Restaurants und Hotels',
    'Serviettes chaudes et froides\u00a0: restaurants et hôtels | HijyenLab': 'Serviettes chaudes et froides\u00a0: restaurants et hôtels',
    'Toallas calientes y frías para restaurantes y hoteles | HijyenLab': 'Toallas calientes y frías para restaurantes y hoteles',
    'Горячие и холодные полотенца для ресторанов и отелей | HijyenLab': 'Горячие и холодные полотенца для ресторанов и отелей',
    'Șervețele calde și reci pentru hoteluri, restaurante | HijyenLab': 'Șervețele calde și reci pentru hoteluri, restaurante',
    'Logolu Rulo Islak Havlu · Rulo Islak Mendil 25×30 | HijyenLab': 'Logolu Rulo Islak Havlu · Rulo Islak Mendil 25×30',
    'Logolu Islak Mendil · Restoran ve Paket Servis İçin | HijyenLab': 'Logolu Islak Mendil · Restoran ve Paket Servis İçin',
    # Türkçe blog
    'Blog · Islak Havlu, Oshibori ve Sıcak Havlu Rehberi | HijyenLab': 'Blog · Islak Havlu, Oshibori ve Sıcak Havlu Rehberi',
    'Sıcak Havlu mu Soğuk Havlu mu? Mevsime Göre Servis | HijyenLab': 'Sıcak Havlu mu Soğuk Havlu mu? Mevsime Göre Servis',
    'Islak Havlu Teklifi İsterken Neler Gönderilir? Kontrol Listesi | HijyenLab': 'Islak Havlu Teklifi İçin Kontrol Listesi | HijyenLab',
    'Restoran İçin Ayda Kaç Islak Havlu Gerekir? Hesaplama Örnekleri | HijyenLab': 'Restoran İçin Ayda Kaç Islak Havlu Gerekir? | HijyenLab',
    'Paket Serviste Islak Mendil: Neden ve Sipariş Başına Kaç Tane? | HijyenLab': 'Paket Serviste Islak Mendil: Siparişe Kaç Tane? | HijyenLab',
    'Islak Havlu Kumaşı: Nonwoven, Spunlace ve gr/m² Nedir? | HijyenLab': 'Islak Havlu Kumaşı: Nonwoven, Spunlace ve gr/m² Nedir?',
    'Islak Havlu Isıtıcısı Nasıl Kullanılır ve Temizlenir? | HijyenLab': 'Islak Havlu Isıtıcısı Nasıl Kullanılır ve Temizlenir?',
    'Uçakta ve Yatta Sıcak Havlu Servisi: Ne Zaman, Hangi Havlu? | HijyenLab': 'Uçakta ve Yatta Sıcak Havlu Servisi: Ne Zaman, Hangisi?',
    'Kongre, Fuar ve Etkinlik İçin Logolu Islak Mendil | HijyenLab': 'Kongre, Fuar ve Etkinlik İçin Logolu Islak Mendil',
    'Islak Havlu Ne Kadar Dayanır? Raf Ömrü ve Saklama | HijyenLab': 'Islak Havlu Ne Kadar Dayanır? Raf Ömrü ve Saklama',
    # diğer dillerde blog
    'قماش المناشف المبللة: nonwoven و spunlace وغرام/م² | HijyenLab': 'قماش المناشف المبللة: nonwoven و spunlace وغرام/م²',
    'المناشف الساخنة على الطائرات واليخوت: متى وأي منشفة؟ | HijyenLab': 'المناشف الساخنة على الطائرات واليخوت: متى وأي منشفة؟',
    'Топли кърпи в самолета и на яхтата: кога и каква? | HijyenLab': 'Топли кърпи в самолета и на яхтата: кога и каква?',
    'Verpackungsdesign für Erfrischungstücher: 7 Tipps | HijyenLab': 'Verpackungsdesign für Erfrischungstücher: 7 Tipps',
    'Ύφασμα υγρής πετσέτας: nonwoven, spunlace και g/m² | HijyenLab': 'Ύφασμα υγρής πετσέτας: nonwoven, spunlace και g/m²',
    'Ζεστή πετσέτα σε αεροπλάνο και σκάφος: πότε και ποια; | HijyenLab': 'Ζεστή πετσέτα σε αεροπλάνο και σκάφος: πότε και ποια;',
    'What Is Oshibori? A Guide to the Cotton Hot Towel | HijyenLab': 'What Is Oshibori? A Guide to the Cotton Hot Towel',
    'How to Choose Wet Towels for Hotels & Restaurants | HijyenLab': 'How to Choose Wet Towels for Hotels & Restaurants',
    'How Long Do Wet Towels Last? Shelf Life and Storage | HijyenLab': 'How Long Do Wet Towels Last? Shelf Life and Storage',
    'Tejido de toallas húmedas: nonwoven, spunlace, g/m² | HijyenLab': 'Tejido de toallas húmedas: nonwoven, spunlace, g/m²',
    'Toallas calientes en aviones y yates: cuándo y cuál | HijyenLab': 'Toallas calientes en aviones y yates: cuándo y cuál',
    'Non-tissé, spunlace, g/m²\u00a0: la matière des serviettes | HijyenLab': 'Non-tissé, spunlace, g/m²\u00a0: la matière des serviettes',
    'Serviette chaude en avion et sur un yacht\u00a0: guide | HijyenLab': 'Serviette chaude en avion et sur un yacht\u00a0: guide',
    'Tessuto delle salviette: non tessuto, spunlace, g/m² | HijyenLab': 'Tessuto delle salviette: non tessuto, spunlace, g/m²',
    'Design della confezione di salviettine: 7 consigli | HijyenLab': 'Design della confezione di salviettine: 7 consigli',
    'Salviettine personalizzate per congressi ed eventi | HijyenLab': 'Salviettine personalizzate per congressi ed eventi',
    'Quanto durano le salviette? Durata e conservazione | HijyenLab': 'Quanto durano le salviette? Durata e conservazione',
    'Material șervețele umede: nonwoven, spunlace, g/m² | HijyenLab': 'Material șervețele umede: nonwoven, spunlace, g/m²',
    'Încălzitor de șervețele umede: utilizare și curățare | HijyenLab': 'Încălzitor de șervețele umede: utilizare și curățare',
    'Design de ambalaj pentru șervețele umede: 7 sfaturi | HijyenLab': 'Design de ambalaj pentru șervețele umede: 7 sfaturi',
    'Влажные полотенца с логотипом: заказ, цена, сроки | HijyenLab': 'Влажные полотенца с логотипом: заказ, цена, сроки',
    'Сколько влажных полотенец нужно ресторану в месяц | HijyenLab': 'Сколько влажных полотенец нужно ресторану в месяц',
    'Материал влажных полотенец: nonwoven, спанлейс, г/м² | HijyenLab': 'Материал влажных полотенец: nonwoven, спанлейс, г/м²',
    'Горячие полотенца в самолёте и на яхте: когда и какие | HijyenLab': 'Горячие полотенца в самолёте и на яхте: когда и какие',
    'Влажные полотенца для кебабной и рыбного ресторана | HijyenLab': 'Влажные полотенца для кебабной и рыбного ресторана',
}


def basliklar_txt(t):
    def r(m):
        return m.group(1) + BASLIK.get(m.group(2).strip(), m.group(2))
    return re.sub(r'^(\s*Başlık:\s+)(.+)$', r, t, flags=re.M)


# ---------------------------------------------------------------- SEO listelerini okuma
def urun_seo(T):
    """{dil: {urun: {adres, baslik, aciklama}}} — yeni-sayfalar/seo-basliklar-ve-adresler.txt"""
    t = oku(T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt')
    bloklar = re.split(r'\n=+\n[^\n=]+\n=+\n', t)[1:]
    assert len(bloklar) == len(URUNLER), len(bloklar)
    d = {}
    for urun, b in zip(URUNLER, bloklar):
        for m in re.finditer(r'^([A-Z]{2})\s+Adres:\s+(\S+)\n\s+Başlık:\s+(.+)\n\s+Açıklama:\s+(.+)$', b, re.M):
            d.setdefault(m.group(1).lower(), {})[urun] = dict(adres=m.group(2), baslik=m.group(3).strip(), aciklama=m.group(4).strip())
    return d


def blog_klasor(T, L):
    return T + '/blog' if L == 'tr' else f'{T}/blog-diller/{L}'


def blog_seo(T, L):
    """{numara: {adres, dosya, h1}}"""
    k = blog_klasor(T, L)
    d = {}
    for m in re.finditer(r'^(\d\d)\s+Adres:\s+(\S+)\n\s+Dosya:\s+(\S+)\n', oku(k + '/seo-basliklar-ve-adresler.txt'), re.M):
        f = k + '/' + m.group(3)
        h1 = ''
        if os.path.exists(f):
            mm = re.search(r'<h1[^>]*>(.*?)</h1>', oku(f), re.S)
            h1 = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', mm.group(1))).strip() if mm else ''
        d[int(m.group(1))] = dict(adres=m.group(2), dosya=f, h1=h1)
    return d


def h1_ana(t):
    m = re.search(r'<h1[^>]*>(.*?)(?:<small>.*?)?</h1>', t, re.S)
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.group(1)))).strip()


# ---------------------------------------------------------------- 4) Yazı tipi
GF = re.compile(r'[ \t]*<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\n?')
AR_YIGIN = 'Blinker,Tahoma,"Segoe UI","Geeza Pro","Noto Naskh Arabic","Noto Sans Arabic",Helvetica,Arial,sans-serif'


def yazi_tipi(t, L):
    t = GF.sub('', t)
    if L == 'ar':
        t = t.replace('font-family:"Noto Sans Arabic",Blinker,Helvetica,Arial,sans-serif', 'font-family:' + AR_YIGIN)
        t = t.replace('font:18px/1.65 Blinker,Helvetica,Arial,sans-serif', 'font:18px/1.65 ' + AR_YIGIN)
    return t


# ---------------------------------------------------------------- 6) CE ifadesi (yalnızca yabancı diller)
CE = {
    'en': [('CE and GMP compliant', 'Compliant with GMP and EU regulations'),
           (', with GMP and CE compliance.', ', and complies with GMP and EU regulations.')],
    'de': [('CE- und GMP-konform', 'Konform mit GMP und EU-Vorschriften'),
           ('zertifiziert und GMP- sowie CE-konform.', 'zertifiziert und konform mit GMP und EU-Vorschriften.')],
    'fr': [('Conforme CE et GMP', 'Conforme aux GMP et à la réglementation de l’UE'),
           ('et conforme GMP et CE.', 'et conforme aux GMP et à la réglementation européenne.')],
    'es': [('Conforme a CE y GMP', 'Conforme a GMP y a la normativa de la UE'),
           ('y cumple con GMP y CE.', 'y cumple con GMP y con la normativa de la UE.')],
    'it': [('Conformità CE e GMP', 'Conformità GMP e alle normative UE'),
           ('con conformità GMP e CE.', 'in conformità con le GMP e le normative UE.')],
    'ro': [('Conform CE și GMP', 'Conform GMP și reglementărilor UE'),
           ('și este conformă GMP și CE.', 'și este conformă cu GMP și cu reglementările UE.')],
    'ru': [('Соответствие CE и GMP', 'Соответствие GMP и нормам ЕС'),
           ('и соответствует требованиям GMP и CE.', 'и соответствует требованиям GMP и нормам ЕС.')],
    'bg': [('Съответствие с CE и GMP', 'Съответствие с GMP и нормите на ЕС'),
           ('и съответства на GMP и CE.', 'и съответства на GMP и на нормите на ЕС.')],
    'el': [('Συμμόρφωση CE και GMP', 'Συμμόρφωση με GMP και κανονισμούς της ΕΕ'),
           ('και συμμορφώνεται με GMP και CE.', 'και συμμορφώνεται με GMP και τους κανονισμούς της ΕΕ.')],
    'ar': [('مطابق لمعايير CE وGMP', 'مطابق لمعايير GMP ولوائح الاتحاد الأوروبي'),
           ('ومطابق لمعايير GMP وCE.', 'ومطابق لمعايير GMP ولوائح الاتحاد الأوروبي.')],
}


def ce(t, L):
    for a, b in CE.get(L, []):
        t = t.replace(a, b)
    return t


# ---------------------------------------------------------------- 3) Arapça: sayı ve aralıkları yalıt
_NUM = r'\d+(?:[.,:]\d+)*'
SAYI = re.compile(r'\+?' + _NUM + r'(?:\s?[–×]\s?\+?' + _NUM + r')*(?:\s?°C)?')
ATLA = ('script', 'style', 'bdi', 'title', 'textarea', 'svg')


def bidi(t):
    # büyük rakam kutusu: <b>70–80<small>°C</small></b> → birim de yalıtılmış parçanın içinde kalsın
    t = re.sub(r'<b>(\+?' + _NUM + r'(?:\s?[–×]\s?\+?' + _NUM + r')*)<small>(°C|°)</small></b>',
               r'<b><bdi dir="ltr">\1<small>\2</small></bdi></b>', t)
    parca = re.split(r'(<!--.*?-->|<[^>]+>)', t, flags=re.S)
    yigin = []
    for i, p in enumerate(parca):
        if i % 2:  # etiket
            m = re.match(r'<(/?)([a-zA-Z][\w-]*)', p)
            if not m:
                continue
            ad = m.group(2).lower()
            if ad in ATLA:
                if m.group(1):
                    if ad in yigin:
                        while yigin and yigin.pop() != ad:
                            pass
                elif not p.endswith('/>'):
                    yigin.append(ad)
            continue
        if yigin or not re.search(r'\d', p):
            continue

        def r(m):
            s = m.group(0)
            if s.startswith('+') or '°' in s or '–' in s or '×' in s:
                return '<bdi dir="ltr">' + s + '</bdi>'
            return s
        parca[i] = SAYI.sub(r, p)
    return ''.join(parca)


# ---------------------------------------------------------------- 1) İç bağlantılar
URUN_YAZI = {'oshibori': [2, 16, 8], 'isitici': [15, 3, 10], 'sicak-soguk': [10, 3, 20],
             'rulo': [1, 4, 12], 'katli': [4, 14, 18], 'mendil': [5, 13, 17]}
YAZI_URUN = {1: ['rulo'], 2: ['oshibori'], 3: ['sicak-soguk', 'isitici'], 4: ['rulo', 'katli', 'mendil', 'oshibori'],
             5: ['mendil'], 6: ['rulo', 'katli', 'mendil', 'oshibori'], 7: ['rulo', 'katli', 'mendil'],
             8: ['oshibori', 'rulo', 'isitici'], 9: ['rulo', 'mendil'], 10: ['sicak-soguk', 'isitici'],
             11: ['rulo', 'katli', 'mendil', 'oshibori'], 12: ['rulo', 'mendil'], 13: ['mendil'],
             14: ['rulo', 'katli', 'mendil'], 15: ['isitici'], 16: ['oshibori', 'sicak-soguk'], 17: ['mendil'],
             18: ['rulo', 'katli'], 19: ['mendil'], 20: ['sicak-soguk', 'oshibori'], 21: ['rulo', 'mendil']}
YAZILAR_BASLIK = {'tr': "Blog'dan ilgili yazılar", 'en': 'Related blog articles', 'de': 'Passende Artikel aus dem Blog',
                  'fr': 'À lire aussi sur le blog', 'es': 'Artículos relacionados del blog', 'ru': 'Статьи по теме в блоге',
                  'ro': 'Articole similare din blog', 'ar': 'مقالات ذات صلة من المدونة', 'el': 'Σχετικά άρθρα από το blog',
                  'bg': 'Свързани статии от блога', 'it': 'Articoli correlati dal blog'}
URUNLER_ETIKET = {'tr': 'İlgili ürünler:', 'en': 'Related products:', 'de': 'Passende Produkte:', 'fr': 'Produits associés\u00a0:',
                  'es': 'Productos relacionados:', 'ru': 'Продукция по теме:', 'ro': 'Produse asociate:', 'ar': 'منتجات ذات صلة:',
                  'el': 'Σχετικά προϊόντα:', 'bg': 'Свързани продукти:', 'it': 'Prodotti correlati:'}


def urun_yazilar(t, L, urun, blog):
    yazilar = [blog[n] for n in URUN_YAZI[urun] if n in blog and blog[n]['h1']]
    ok = ' ←' if L == 'ar' else ' →'
    kutu = ('<div class="hl-ilgili-yazilar"><b>' + YAZILAR_BASLIK[L] + '</b><div class="ilgili">'
            + ''.join(f'<a href="{y["adres"]}">{html.escape(y["h1"], quote=False)}{ok}</a>' for y in yazilar) + '</div></div>')
    if 'class="hl-ilgili-yazilar"' in t:
        return re.sub(r'<div class="hl-ilgili-yazilar">.*?</div></div>', lambda m: kutu, t, count=1, flags=re.S)
    m = re.search(r'<div class="ilgili">.*?</div>', t, re.S)
    if not m or not yazilar:
        return t
    return t[:m.end()] + '\n  ' + kutu + t[m.end():]


def blog_urunler(t, L, n, urun):
    istenen = YAZI_URUN.get(n)
    if not istenen or '<article class="hl-yazi">' not in t:
        return t
    bas = t.find('<article class="hl-yazi">')
    govde = re.sub(r'<p class="hl-urun-bag">.*?</p>', '', t[bas:], flags=re.S)
    eksik = [u for u in istenen if f'href="{urun[u]["adres"]}"' not in govde]
    if not eksik and 'class="hl-urun-bag"' not in t:
        return t
    satir = ('<p class="hl-urun-bag"><b>' + URUNLER_ETIKET[L] + '</b> '
             + ' · '.join(f'<a class="ic-l" href="{urun[u]["adres"]}">{html.escape(urun[u]["ad"], quote=False)}</a>' for u in istenen) + '</p>')
    if 'class="hl-urun-bag"' in t:
        return re.sub(r'<p class="hl-urun-bag">.*?</p>', lambda m: satir, t, count=1, flags=re.S)
    i = t.find('<div class="diger">')
    if i < 0:
        i = t.find('</article>')
    return t[:i] + satir + '\n' + t[i:]


# ---------------------------------------------------------------- 2) Product şeması
def urun_sema(t, L, urun, bilgi):
    url = SITE + bilgi['adres']
    # sayfadaki ilk ürün görseli: alt metni boş olmayan ilk <img> (süs/animasyon kareleri alt="" taşır)
    img = next((m for m in re.finditer(r'<img\b[^>]*\bsrc="([^"]+)"[^>]*>', t) if not re.search(r'\balt=""', m.group(0))), None)
    dugum = {'@type': 'Service' if urun == 'sicak-soguk' else 'Product', '@id': url + '#urun', 'name': bilgi['ad'],
             'description': bilgi['aciklama']}
    if img:
        dugum['image'] = img.group(1) if img.group(1).startswith('http') else SITE + img.group(1)
    if urun == 'sicak-soguk':
        dugum.update({'serviceType': bilgi['ad'], 'brand': {'@type': 'Brand', 'name': 'HijyenLab'},
                      'provider': {'@id': SITE + '/#kurum'}, 'url': url, 'inLanguage': L})
    else:
        dugum.update({'brand': {'@type': 'Brand', 'name': 'HijyenLab'}, 'manufacturer': {'@id': SITE + '/#kurum'},
                      'url': url, 'inLanguage': L})
    m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', t, re.S)
    if m:
        try:
            veri = json.loads(m.group(2))
        except ValueError:
            veri = None
        if isinstance(veri, dict) and isinstance(veri.get('@graph'), list):
            veri['@graph'] = [d for d in veri['@graph'] if d.get('@id') != dugum['@id']] + [dugum]
            yeni = json.dumps(veri, ensure_ascii=False)
            return t[:m.start(2)] + yeni + t[m.end(2):]
    blok = '<script type="application/ld+json" id="hl-urun-sema">' + json.dumps({'@context': 'https://schema.org', '@graph': [dugum]}, ensure_ascii=False) + '</script>'
    if 'id="hl-urun-sema"' in t:
        return re.sub(r'<script type="application/ld\+json" id="hl-urun-sema">.*?</script>', lambda x: blok, t, count=1, flags=re.S)
    i = t.rfind('</div>')
    return t[:i] + blok + '\n' + t[i:]


# ---------------------------------------------------------------- 7) Erişilebilirlik
# Kontrast (beyaz zemin üzerinde, WCAG 4,5:1): koku etiketleri #d6457a 4,2 → #b02d5e 6,2; #b88a00 3,1 → #8a6700 5,2;
# #e06a12 3,4 → #b4520a 5,1; #4f8a3c 4,2 → #3f7a2e 5,2. Sıcak/soğuk çipleri: #c2541a/#ffe7d6 3,9 → #9c3f0c 5,6;
# #7a8089/#f1f2f4 3,6 → #5b6570 5,3. Tablo "hafif" #b0711a 4,0 → #8a5710 6,1.
# Turuncu (#e8692c): 40 px rakam açık turuncu degrade üzerinde 2,6:1 ve beyaz adım numarası 3,2:1 → #b8501c (4,0 / 5,0).
# Sıcak/soğuk seçici: seçili "Sıcak" düğmesi beyaz yazı / #e8692c 3,2:1 → #b8501c 5,0:1.
# Ölçek kartlarında uzun sözcükler (DE "Feuchtes Rolltuch") telefonda 12 px taşıyordu → heceleme.
URUN_CSS = ('.hl-yeni .kk.f .ai{color:#b02d5e}.hl-yeni .kk.l .ai{color:#8a6700}.hl-yeni .kk.m .ai{color:#b4520a}.hl-yeni .kk.c .ai{color:#3f7a2e}'
            '.hl-yeni .ss:not([data-mod=serin]) .sec button[aria-pressed=true]{background:#b8501c}.hl-yeni .olcek3 b,.hl-yeni .olcek3 span{hyphens:auto;overflow-wrap:break-word}'
            '.hl-yeni .adim3[style*="#e8692c"] li::before{background:#b8501c}.hl-yeni .ch.s{color:#9c3f0c}.hl-yeni .ch.y{color:#5b6570}.hl-yeni .tablo-s .h{color:#8a5710}.hl-yeni .sv.s b{color:#b8501c}'
            '.hl-yeni .hl-ilgili-yazilar{margin-top:22px}.hl-yeni .hl-ilgili-yazilar>b{color:var(--lac)}'
            '.hl-yeni .hl-ilgili-yazilar .ilgili{flex-direction:column;align-items:flex-start;gap:8px}'
            '.hl-yeni .galeri figure{position:relative}'
            '.hl-yeni .hl-vid{position:absolute;top:10px;inset-inline-end:10px;z-index:2;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;'
            'background:rgba(11,34,134,.88);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(11,34,134,.25)}'
            '.hl-yeni .hl-vid:hover{background:#0b2286}.hl-yeni .hl-vid:focus-visible{outline:3px solid #9fe2ff;outline-offset:2px}'
            '.hl-yeni .hl-vid svg{width:18px;height:18px;display:block}.hl-yeni .hl-vid .o{display:none}'
            '.hl-yeni .hl-vid.dur .o{display:block}.hl-yeni .hl-vid.dur .d{display:none}')
URUN_CSS_AR = '.hl-yeni .koken{border-left:0;padding-left:0;border-inline-start:3px solid var(--buz);padding-inline-start:12px}'
BLOG_CSS = ('.hl-blog .yol a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}'
            '.hl-blog .kk4 .tur{color:#b02d5e}.hl-blog .kk4.l .tur{color:#8a6700}.hl-blog .kk4.m .tur{color:#b4520a}.hl-blog .kk4.c .tur{color:#3f7a2e}'
            '.hl-blog .hl-urun-bag{margin:26px 0 0;font-size:17px}.hl-blog .hl-urun-bag b{color:#0b2286}')

VIDEO_AD = {'tr': ('Videoyu durdur', 'Videoyu oynat'), 'en': ('Pause video', 'Play video'), 'de': ('Video anhalten', 'Video abspielen'),
            'fr': ('Mettre la vidéo en pause', 'Lire la vidéo'), 'es': ('Pausar el vídeo', 'Reproducir el vídeo'),
            'ru': ('Остановить видео', 'Воспроизвести видео'), 'ro': ('Opriți videoclipul', 'Redați videoclipul'),
            'ar': ('إيقاف الفيديو مؤقتًا', 'تشغيل الفيديو'), 'el': ('Παύση βίντεο', 'Αναπαραγωγή βίντεο'),
            'bg': ('Спрете видеото', 'Пуснете видеото'), 'it': ('Metti in pausa il video', 'Riproduci il video')}
VIDEO_JS = ('<script>(function(){document.querySelectorAll(".hl-vid").forEach(function(b){var f=b.closest("figure");var v=f&&f.querySelector("video");if(!v)return;'
            'function d(){var o=!v.paused&&!v.ended;b.setAttribute("aria-label",o?b.getAttribute("data-dur"):b.getAttribute("data-oyn"));b.classList.toggle("dur",!o);}'
            'v.addEventListener("play",d);v.addEventListener("pause",d);v.addEventListener("ended",d);d();'
            'b.addEventListener("click",function(){if(v.dataset.hlSrc){v.src=v.dataset.hlSrc;delete v.dataset.hlSrc;}'
            'if(v.paused||v.ended){var p=v.play();if(p&&p.catch)p.catch(function(){});}else{v.pause();}});});})();</script>')


def video_dugme(t, L):
    if '<video' not in t or 'class="hl-vid' in t:
        return t
    dur, oyn = VIDEO_AD[L]
    btn = (f'<button type="button" class="hl-vid dur" aria-label="{oyn}" data-dur="{dur}" data-oyn="{oyn}">'
           '<svg class="d" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
           '<svg class="o" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></button>')
    t = re.sub(r'(<video\b[^>]*>\s*</video>)', lambda m: m.group(1) + btn, t, count=1)
    i = t.find('</figure>', t.find('class="hl-vid'))
    return t[:i] + VIDEO_JS + t[i:]


def stil_blok(t, kimlik, css):
    blok = f'<style id="{kimlik}">{css}</style>'
    if f'<style id="{kimlik}">' in t:
        return re.sub(r'<style id="' + kimlik + r'">.*?</style>', lambda m: blok, t, count=1, flags=re.S)
    # sayfadaki son stil bloğunun ardına (aynı özgüllükte sonra gelen kural geçerli olur)
    i = t.rfind('</style>')
    if i < 0:
        return t
    i += len('</style>')
    return t[:i] + '\n' + blok + t[i:]


# ---------------------------------------------------------------- Türkçe ürün sayfaları: "anında fiyat" kalıntıları
# (Denetimde ürün sayfalarında bulunmadı; derleme kaynaklarına geri gelirse yakalansın diye.)
TR_ANINDA = [
    (r"Tasarım Atölyesi[’']nde (?:ürün(?:ünüzü)? ve adedi(?:nizi)? seçip|logonuzla) fiyat(?:ınızı|ı) (?:hemen |anında )?görün\.?",
     "Logonuzu gönderin (WhatsApp veya e-posta); ambalaj tasarımı ve fiyat teklifi en geç 2 saatte."),
    (r"fiyat(?: teklif)?(?:iniz|ınız) anında hazır", "ambalaj tasarımınız ve fiyat teklifiniz en geç 2 saatte hazır"),
    (r"fiyatınızı (?:hemen|anında) görün", "logonuzu gönderin, fiyat teklifiniz en geç 2 saatte hazır"),
]


# ---------------------------------------------------------------- uygula
def uygula(T, yaz, ekler=()):
    # 5) başlık listeleri
    txtler = [T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt', T + '/blog/seo-basliklar-ve-adresler.txt'] + \
        sorted(glob.glob(T + '/blog-diller/*/seo-basliklar-ve-adresler.txt'))
    for f in txtler:
        if os.path.exists(f):
            o = oku(f)
            yaz(f, basliklar_txt(o), o)

    useo = urun_seo(T)
    # ürün adları (sayfa h1'i, <small> hariç)
    for L in useo:
        for u in useo[L]:
            f = f'{T}/yeni-sayfalar/{L}/hijyenlab-{u}-{L}.html'
            useo[L][u]['ad'] = h1_ana(oku(f)) if os.path.exists(f) else useo[L][u]['baslik']

    # ürün sayfaları
    for L in DILLER:
        if L not in useo:
            continue
        blog = blog_seo(T, L) if os.path.exists(blog_klasor(T, L) + '/seo-basliklar-ve-adresler.txt') else {}
        for u in URUNLER:
            f = f'{T}/yeni-sayfalar/{L}/hijyenlab-{u}-{L}.html'
            if not os.path.exists(f) or u not in useo[L]:
                continue
            t = o = oku(f)
            b = useo[L][u]
            # başlık notu (ilk satır): Google başlığı ve adres listeyle aynı olsun
            t = re.sub(r'^(<!-- HijyenLab · ).*?( · adres: )\S+( · )', lambda m: m.group(1) + b['baslik'] + m.group(2) + b['adres'] + m.group(3), t, count=1)
            t = yazi_tipi(t, L)
            if L != 'tr':
                t = ce(t, L)
            else:
                for a, y in TR_ANINDA:
                    t = re.sub(a, y, t)
            t = urun_yazilar(t, L, u, blog)
            t = urun_sema(t, L, u, b)
            t = video_dugme(t, L)
            t = stil_blok(t, 'hl-uzman-urun', URUN_CSS + (URUN_CSS_AR if L == 'ar' else ''))
            if L == 'ar':
                t = bidi(t)
            assert t.count('<div') == t.count('</div>'), f
            yaz(f, t, o)

    # blog sayfaları
    for L in DILLER:
        k = blog_klasor(T, L)
        if not os.path.isdir(k):
            continue
        urun = useo.get(L, {})
        for f in sorted(glob.glob(k + '/[0-9][0-9]-*.html')):
            n = int(os.path.basename(f)[:2])
            t = o = oku(f)
            t = yazi_tipi(t, L)
            if L != 'tr':
                t = ce(t, L)
            if urun and len(urun) == len(URUNLER):
                t = blog_urunler(t, L, n, urun)
            t = stil_blok(t, 'hl-uzman-blog', BLOG_CSS)
            if L == 'ar':
                t = bidi(t)
            assert t.count('<div') == t.count('</div>'), f
            yaz(f, t, o)
