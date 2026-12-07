# Uzman incelemesi düzeltmeleri (07.12.2026, kullanıcı onaylı) — ana sayfalar, başlık kodu, llms.txt.
# son_duzeltmeler.py sonunda çağrılır: uygula(T, yaz, ekler). Birden çok kez çalıştırmak güvenlidir.
#  1) Görseller kişisel GitHub Pages yerine sitenin kendisinden: /wp-content/uploads/hijyenlab-site/
#     (kurulum eklentisi teslim/gorseller/ içeriğini oraya kopyalar).
#  2) Türkçe Tasarım Atölyesi sitede kalır; yayındaki adresi https://atolye.hijyenlab.com/ (GitHub'daki deneme sürümü değil).
#     Atölyenin o adreste çalışması sunucu işidir (SUNUCU_IHTIYAC_LISTESI.txt, bölüm A). Yabancı dillerde WhatsApp bölümü kalır.
#  3) Yabancı dillerde "CE" → "AB mevzuatına uygun" (kullanıcı kararı). Türkçe değişmez.
#  4) Google Analytics yalnızca analiz çerezine izin verilince yüklenir; ürün/blog sayfalarında "Çerez ayarları" bağlantısı.
#  5) Açılış görseli ilk anda görünür (LCP), kontrast ve odak düzeltmeleri, şema logosu ve dilleri, llms.txt.
import os, re, glob, json

ESKI = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/hl-gorsel/'
YENI = '/wp-content/uploads/hijyenlab-site/'
MUTLAK = 'https://www.hijyenlab.com' + YENI
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']


def gorsel(t, mutlak=False):
    return t.replace(ESKI, MUTLAK if mutlak else YENI)


ATOLYE_ESKI = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'
ATOLYE_YENI = 'https://atolye.hijyenlab.com/'

# --- 2) (kullanılmıyor: kullanıcı atölyenin kalmasını istedi, 07.12) Türkçe atölye → WhatsApp -------------------------------------------------------------------
WA_TR = ('https://wa.me/905425699869?text=Merhaba%2C%20logomu%20g%C3%B6nderiyorum%2C%20ambalaj%20tasar%C4%B1m%C4%B1%20'
         've%20fiyat%20teklifi%20rica%20ediyorum.%20%C3%9Cr%C3%BCn%3A%20%20%7C%20Adet%3A%20')
TR_BAS = '''  <div class="hl-bas">
    <span class="hl-etiket">Tasarım ve fiyat teklifi</span>
    <h2 id="hl-at-b">Logonuzu gönderin,<br>tasarım ve teklifinizi alın</h2>
    <p class="hl-giris">Ürünü ve adedi yazın, logonuzu gönderin; ambalaj tasarımınızı ve fiyat teklifinizi size gönderelim.</p>
    <ol class="hl-adim"><li>Ürününüzü seçin</li><li>Logonuzu gönderin</li><li>Tasarım ve teklifinizi alın</li></ol>
    <p class="hl-guv">Logonuzla ambalajınızın tasarımını ve fiyat teklifinizi en geç 2 saatte ücretsiz hazırlıyoruz. Numune de ücretsiz, siz onay vermeden baskıya başlamıyoruz.</p>
    <p class="hl-sure">Üretim süresi: tasarım onayından sonra yaklaşık 25 gün · tekrar siparişte yaklaşık 20 gün</p>
  </div>
  <!-- WEBMASTER: Tasarım Atölyesi hazır olana kadar bu bölüm WhatsApp ve e-posta ile logo gönderme yolunu gösterir. -->
  <ul class="hl-tik"><li>Üyelik yok</li><li>Ücretsiz</li><li>Bağlayıcı değil</li><li>Onaylayana kadar değişiklik ücretsiz</li></ul>
  <p class="hl-onay2">Her logo baskıdan önce tasarımcımızın elinden geçer.</p>
  <div class="hl-uygulama" id="hl-atolye-uygulama">
    <a class="hl-baslat" href="''' + WA_TR + '''" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="hl-baslat-i" aria-hidden="true">▶</span><b>Logonuzu WhatsApp'tan gönderin</b><small>Tasarım ve teklif en geç 2 saatte</small></a>
  </div>
  <p class="hl-yardim">E-postayı mı tercih edersiniz? <a href="mailto:info@hijyenlab.com?subject=Tasar%C4%B1m%20ve%20teklif%20i%C3%A7in%20logo">Logonuzu info@hijyenlab.com adresine gönderin →</a></p>
</div>
</section>'''


def tr_atolye(t, kati=True):
    if 'hl-cerceve" data-src' not in t:
        return t
    i = t.find('id="tasarim-atolyesi"'); assert i > 0
    s = t.find('<div class="hl-bas">', i); e = t.find('</section>', i) + len('</section>')
    t = t[:s] + TR_BAS.lstrip() + t[e:]
    deg = [
        ('<p>Tasarım Atölyesi\'nde ürününüzü ve adedinizi seçip logonuzu yükleyin; fiyat teklifiniz anında hazır. Üyelik gerekmez, teklif bağlayıcı değildir.</p>',
         '<p>Logonuzu WhatsApp\'tan ya da e-postayla gönderin, ürünü ve adedi yazın; ambalaj tasarımınızı ve fiyat teklifinizi en geç 2 saatte gönderelim. Üyelik gerekmez, teklif bağlayıcı değildir.</p>'),
        ('"text": "Tasarım Atölyesi\'nde ürününüzü ve adedinizi seçip logonuzu yükleyin; fiyat teklifiniz anında hazır. Üyelik gerekmez, teklif bağlayıcı değildir."',
         '"text": "Logonuzu WhatsApp\'tan ya da e-postayla gönderin, ürünü ve adedi yazın; ambalaj tasarımınızı ve fiyat teklifinizi en geç 2 saatte gönderelim. Üyelik gerekmez, teklif bağlayıcı değildir."'),
        ('<strong>Fiyat alın · Tasarım Atölyesi</strong>', '<strong>Fiyat alın · Logonuzu gönderin</strong>'),
        ('<td>Tasarım Atölyesi\'nde ya da bize gönderdiğiniz logo', '<td>Bize gönderdiğiniz logo'),
        ('sitemizdeki iletişim formu ve Tasarım Atölyesi, WhatsApp,', 'sitemizdeki iletişim formu, WhatsApp,'),
    ]
    for a, b in deg:
        assert t.count(a) == 1 or not kati, a[:60]
        t = t.replace(a, b)
    assert not kati or 'Tasarım Atölyesi' not in re.sub(r'<!--.*?-->', '', t, flags=re.S), 'TR ana sayfada atölye kaldı'
    return t


# --- 3) CE → AB mevzuatı (yabancı diller) ------------------------------------------------------
CE = {
    'en': ('CE marking', 'European conformity marking', 'with GMP and CE compliance.', 'with GMP, and compliant with EU regulations.', 'EU regulations', 'Compliant with EU regulations'),
    'de': ('CE-Kennzeichnung', 'Europäische Konformitätskennzeichnung', 'zertifiziert und GMP- sowie CE-konform.', 'zertifiziert, GMP-konform und entspricht den EU-Vorschriften.', 'EU-Vorschriften', 'Konform mit EU-Vorschriften'),
    'fr': ('Marquage CE', 'Marquage de conformité européenne', 'et conforme GMP et CE.', 'conforme GMP et à la réglementation de l’UE.', 'Réglementation UE', 'Conforme à la réglementation de l’UE'),
    'es': ('Marcado CE', 'Marcado de conformidad europea', 'y cumple con GMP y CE.', 'y cumple con GMP y con la normativa de la UE.', 'Normativa UE', 'Conforme a la normativa de la UE'),
    'ru': ('Маркировка CE', 'Европейский знак соответствия', 'и соответствует требованиям GMP и CE.', 'и соответствует требованиям GMP и нормам ЕС.', 'Нормы ЕС', 'Соответствие нормам ЕС'),
    'ro': ('Marcaj CE', 'Marcaj european de conformitate', 'și este conformă GMP și CE.', 'și este conformă GMP și reglementărilor UE.', 'Reglementări UE', 'Conform reglementărilor UE'),
    'ar': ('علامة CE', 'علامة المطابقة الأوروبية', 'ومطابق لمعايير GMP و CE.', 'ومطابق لمعايير GMP ولأنظمة الاتحاد الأوروبي.', 'أنظمة الاتحاد الأوروبي', 'مطابق لأنظمة الاتحاد الأوروبي'),
    'el': ('Σήμανση CE', 'Ευρωπαϊκή σήμανση συμμόρφωσης', 'με συμμόρφωση GMP και CE.', 'με συμμόρφωση GMP και με τους κανονισμούς της ΕΕ.', 'Κανονισμοί ΕΕ', 'Συμμόρφωση με τους κανονισμούς της ΕΕ'),
    'bg': ('Маркировка CE', 'Европейска маркировка за съответствие', 'и отговаря на изискванията на GMP и CE.', 'и отговаря на изискванията на GMP и на правилата на ЕС.', 'Правила на ЕС', 'Съответствие с правилата на ЕС'),
    'it': ('Marcatura CE', 'Marcatura di conformità europea', 'con conformità GMP e CE.', 'con conformità GMP e alle normative UE.', 'Normative UE', 'Conforme alle normative UE'),
}
AB_IKON = ('<svg class="hl-ik" viewBox="0 0 24 24" aria-hidden="true"><g fill="#fff">'
           + ''.join(f'<circle cx="{12 + 7 * __import__("math").sin(k * 0.5236):.2f}" cy="{12 - 7 * __import__("math").cos(k * 0.5236):.2f}" r="1.25"/>' for k in range(12))
           + '</g></svg><b>EU</b>')


def ce(t, L):
    if L not in CE or 'class="hl-ce"' not in t:
        return t
    etk, alt, a, b, _kisa, uzun = CE[L]
    m = re.search(r'<svg class="hl-ce" viewBox="0 0 280 200" role="img" aria-label="' + re.escape(etk) + r'">.*?</svg></span><span>' + re.escape(alt) + '</span>', t, re.S)
    assert m, L
    t = t[:m.start()] + AB_IKON + '</span><span>' + uzun + '</span>' + t[m.end():]
    assert t.count(a) == 2, (L, t.count(a))
    t = t.replace(a, b)
    return t


def ce_genel(t, L):
    """ana sayfa dışındaki metinlerde kalan yalın 'CE' (ör. llms) — yalnızca ana sayfa kontrolü"""
    return t


# --- 5) Açılış görseli, kontrast, odak ----------------------------------------------------------
EK_CSS = ('<style id="hl-uzman">.hl-ac .hl-f.on[data-s="0"]{transition:none}'
          '.hl-yr .yr-m b,.hl-yr .yr-not{color:#5f6b76}'
          '.hl-cerez-d button:focus-visible,.hl-gz-kapat:focus-visible,.hl-yukari:focus-visible{outline:3px solid #1638c4;outline-offset:2px;box-shadow:0 0 0 5px #fff}'
          'html:has(body.hl-cerez-acik){scroll-padding-bottom:min(60vh,420px)}'
          'body.hl-cerez-acik{padding-bottom:min(60vh,420px)}</style>')


def ana_genel(t):
    # ilk slayt HTML'de görünür gelir (JS beklemeden)
    t = re.sub(r'<img class="hl-f" data-s="0"', '<img class="hl-f on" data-s="0"', t)
    if 'id="hl-uzman"' not in t:
        i = t.find('</style>')
        assert i > 0
        t = t[:i + 8] + EK_CSS + t[i + 8:]
    # yatay kaydırılan raflar klavyeyle kaydırılabilsin
    t = re.sub(r'<(div|ul) class="(hl-raf|hl-osk-kl)"(?![^>]*tabindex)', r'<\1 class="\2" tabindex="0"', t)
    # form: doldurma süresi (sunucudaki spam önlemi için; hijyenlab-form-eposta.php "sure" alanını okur)
    a = "f=document.querySelector('.hl-il .hl-form');if(!f)return;"
    if 'var t0=Date.now()' not in t and a in t:
        t = t.replace(a, a + 'var t0=Date.now();', 1)
        t = t.replace("hp:hp?hp.value:''})", "hp:hp?hp.value:'',sure:Date.now()-t0})", 1)
    return t


# --- 4) Başlık kodu: Google izinden sonra, çerez ayarları bağlantısı ------------------------------
YUKLE_ESKI = "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',yukle);else yukle();"
YUKLE_YENI = ("/* Google etiketi yalnızca analiz çerezine izin verilince yüklenir (önceki seçim ya da şeritteki onay). */"
              "var hlOk=false;try{var hlv=JSON.parse(localStorage.getItem('hl-cerez')||'null');hlOk=!!(hlv&&hlv.a);}catch(e){}"
              "var hlDl=window.dataLayer,hlPush=hlDl.push;hlDl.push=function(){var a=arguments[0];try{if(a&&a[0]==='consent'&&a[1]==='update'&&a[2]&&a[2].analytics_storage==='granted')setTimeout(yukle,0);}catch(e){}return hlPush.apply(hlDl,arguments);};"
              "if(hlOk){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',yukle);else yukle();}")
SERIT_ESKI = "if(document.querySelector('.hl-cerez'))return;var v=null;try{v=localStorage.getItem('hl-cerez');}catch(e){}if(v)return;"
AYAR = {'tr': 'Çerez ayarları', 'en': 'Cookie settings', 'de': 'Cookie-Einstellungen', 'fr': 'Paramètres des cookies',
        'es': 'Configuración de cookies', 'ru': 'Настройки cookie', 'ro': 'Setări cookie', 'ar': 'إعدادات ملفات تعريف الارتباط',
        'el': 'Ρυθμίσεις cookie', 'bg': 'Настройки за бисквитки', 'it': 'Impostazioni cookie'}
SERIT_YENI = ("if(document.querySelector('.hl-cerez'))return;"
              "var AY=" + json.dumps(AYAR, ensure_ascii=False) + "[dil];"
              "function goster(){if(document.querySelector('.hl-cz'))return;kur();}"
              "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.hl-cz-ac,a[href$=\"#cerez-ayarlari\"]');if(a){e.preventDefault();goster();}});"
              "var ac=document.createElement('p');ac.className='hl-cz-alt';ac.innerHTML='<a href=\"#cerez-ayarlari\" class=\"hl-cz-ac\">'+AY+'</a>';"
              "ac.style.cssText='text-align:center;margin:12px 0;font:14px Blinker,Helvetica,Arial,sans-serif';"
              "var ft=document.querySelector('footer');(ft||document.body).appendChild(ac);"
              "var v=null;try{v=localStorage.getItem('hl-cerez');}catch(e){}if(!v)kur();"
              "function kur(){")
SERIT_SON_ESKI = "d.querySelector('.hl-cz-r').onclick=function(){sec(0);};d.querySelector('.hl-cz-k').onclick=function(){sec(1);};\n});})();"
SERIT_SON_YENI = ("d.querySelector('.hl-cz-r').onclick=function(){sec(0);};d.querySelector('.hl-cz-k').onclick=function(){sec(1);};"
                  "document.documentElement.style.scrollPaddingBottom=(d.offsetHeight+24)+'px';var q=d.querySelector('button');if(q&&!location.hash)q.focus({preventScroll:true});}\n});})();")


def baslik(t):
    t = gorsel(t, mutlak=True)
    if YUKLE_ESKI in t and 'hlOk' not in t:
        t = t.replace(YUKLE_ESKI, YUKLE_YENI)
    assert 'hlOk' in t
    if SERIT_ESKI in t:
        assert t.count(SERIT_SON_ESKI) == 1
        t = t.replace(SERIT_ESKI, SERIT_YENI).replace(SERIT_SON_ESKI, SERIT_SON_YENI)
        # seçim yapılınca kaydırma payı sıfırlansın
        t = t.replace("ad_personalization:x?'granted':'denied'});d.remove();}",
                      "ad_personalization:x?'granted':'denied'});d.remove();document.documentElement.style.scrollPaddingBottom='';}")
    assert 'hl-cz-ac' in t and "scrollPaddingBottom=''" in t
    # şirket bilgisinde İtalyanca da
    t = t.replace('"availableLanguage":["en","de","fr","es","ru","ro","ar","el","bg"]', '"availableLanguage":["en","de","fr","es","ru","ro","ar","el","bg","it"]')
    return t


# --- llms.txt ---------------------------------------------------------------------------------
def adresler(T):
    """{ 'urun': {L: [(baslik, adres)]}, 'blog': {L: [(baslik, adres)]} }"""
    urun = {}
    t = open(T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
    for m in re.finditer(r'^([A-Z]{2})\s+Adres:\s+(\S+)\n\s+Başlık:\s+(.+)$', t, re.M):
        urun.setdefault(m.group(1).lower(), []).append((m.group(3).split(' | ')[0].strip(), m.group(2)))
    blog = {}
    for L in ('tr', 'en'):
        k = T + '/blog' if L == 'tr' else T + '/blog-diller/en'
        t = open(k + '/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
        for m in re.finditer(r'^(\d\d)\s+Adres:\s+(\S+)\n\s+Dosya:.*\n\s+Başlık:\s+(.+)$', t, re.M):
            blog.setdefault(L, []).append((m.group(3).split(' | ')[0].strip(), m.group(2)))
    return urun, blog


def llms(T):
    urun, blog = adresler(T)
    S = 'https://www.hijyenlab.com'
    tr_s = '\n'.join(f'- [{b}]({S}{a})' for b, a in urun['tr'])
    tr_b = '\n'.join(f'- [{b}]({S}{a})' for b, a in blog['tr'])
    en_s = '\n'.join(f'- [{b}]({S}{a})' for b, a in urun['en'])
    en_b = '\n'.join(f'- [{b}]({S}{a})' for b, a in blog['en'])
    return f'''# HijyenLab

> HijyenLab (İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.), İstanbul merkezli logolu ıslak havlu, ıslak mendil ve Oshibori üreticisidir. Oteller, restoranlar, kafeler, kurumlar ve şirketler için logolu, tek tek paketli ürünler üretir; ürünler sıcak ya da soğuk servis edilebilir. Site 11 dildedir: tr, en, de, fr, es, ru, ro, ar, el, bg, it.

## Ürünler
- Rulo ıslak havlu (rulo ıslak mendil olarak da bilinir): 25×25, 25×30 (en çok tercih edilen), 30×30, 30×35 cm; 60 gr/m² dokumasız (nonwoven) kumaş.
- Katlı ıslak havlu: 20×25 cm.
- Islak mendil: paket 7×12 cm, açılınca 16×18 cm.
- Oshibori: %100 pamuk, 22,5×24,5 cm.
- Isıtıcı BM41: paketli ıslak havluları 80°C'de sıcak tutar.
- Koku seçenekleri: Flambeau çiçeği, Limon, Bodrum Mandalinası, Yeşil Çay.

## En az sipariş
- Türkiye: logolu rulo 5.200 adet (25×25 cm'de 5.000), katlı 5.000, ıslak mendil 10.000, Oshibori 3.000; renkli zeminde rulo ve katlı 10.000; baskısız ürünlerde 1 koli. Markaya özel koku 20.000 adetten itibaren. Numune kargosu ücretsiz.
- Yurt dışı: en az 1 palet (36 koli; ürünler karışık olabilir): rulo 14.400 (25×25 cm'de 18.000), katlı 22.500, ıslak mendil 36.000, Oshibori 9.000 adet. Numune ücretsiz, kargo ücreti müşteriye ait; uluslararası kargo süresi üretim süresine dahil değildir.

## Sipariş ve fiyat
- Türkçe sitede fiyat, Tasarım Atölyesi'nde (https://atolye.hijyenlab.com/) ürün ve adet seçilip logo yüklenerek alınır. Logo WhatsApp'tan (+90 542 569 98 69) ya da e-postayla (info@hijyenlab.com) da gönderilebilir. Üyelik gerekmez, teklif bağlayıcı değildir.
- Logolu ambalaj tasarımı ve fiyat teklifi en geç 2 saatte ücretsiz hazırlanır; onaylanana kadar değişiklik ücretsizdir.
- Üretim süresi: tasarım onayından sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20 gün.
- Ücretsiz numune: en geç ertesi iş günü kargoda.
- Kurumsal fatura (e-fatura) kesilir.

## Belgeler
- ISO 9001:2015, ISO 14001:2026, ISO 22000:2018, ISO 45001:2018, GMP, IFRA, MSDS; Türkiye'de CE, yurt dışında AB mevzuatına uygunluk.

## İletişim
- Telefon ve WhatsApp: +90 542 569 98 69
- E-posta: info@hijyenlab.com
- Adres: Esentepe Mah. Talatpaşa Cad. No:5/6, 34394 Şişli / İstanbul
- Instagram: https://www.instagram.com/hijyenlab/
- X: https://x.com/hijyenlab

## Sayfalar (Türkçe)
- [Ana sayfa]({S}/)
{tr_s}
- [Blog]({S}/blog/)

## Blog (Türkçe)
{tr_b}

## English
HijyenLab is a manufacturer of custom-printed wet towels, wet wipes and Oshibori based in Istanbul, Turkey. Minimum order for export: 1 pallet (36 cartons, mixed products allowed). Send your logo on WhatsApp or by e-mail; package design and quote within 2 hours, free of charge.
- [Home]({S}/en/)
{en_s}
- [Blog]({S}/en/blog/)
{en_b}
'''


def uygula(T, yaz, ekler):
    for L in DILLER:
        hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
            if L == 'tr':
                hedef += glob.glob(f'{ek}/ana-sayfa/index.html')
            if L == 'it':
                hedef += glob.glob(f'{ek}/ana.html')
        for f in hedef:
            if not os.path.exists(f):
                continue
            t = o = open(f, encoding='utf-8').read()
            t = gorsel(t)
            t = t.replace(ATOLYE_ESKI, ATOLYE_YENI).replace('https://tasarim.hijyenlab.com/', ATOLYE_YENI)
            t = ce(t, L)
            t = ana_genel(t)
            assert 'github.io' not in t, f
            yaz(f, t, o)
    # diğer teslim HTML'leri (bölüm dosyaları vb.) — görsel adresleri
    for f in glob.glob(T + '/*.html'):
        if '/hijyenlab-ana-sayfa-' in f or f.endswith('hijyenlab-baslik-kodu.html'):
            continue
        t = o = open(f, encoding='utf-8').read()
        yaz(f, gorsel(t), o)
    f = T + '/hijyenlab-baslik-kodu.html'
    t = o = open(f, encoding='utf-8').read()
    yaz(f, baslik(t), o)
    f = T + '/llms.txt'
    t = o = open(f, encoding='utf-8').read()
    yeni = llms(T)
    import uzman_atolye_dil as _ad
    if _ad.aktif():
        yeni = yeni.replace(_ad.LLMS_ESKI, _ad.LLMS_YENI)
    yaz(f, yeni, o)
