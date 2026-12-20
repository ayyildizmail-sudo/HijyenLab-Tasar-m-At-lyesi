# 09.12.2026 · Denetim 2. tur — kullanıcının onayladığı METİN / DİL / SEO düzeltmeleri (son_duzeltmeler kancası).
# O5 yabancı güven cümlesi uluslararası, ürün sayfası teslimat satırı "dünyanın her ülkesine"; O24 TR numune başlığı
# referansa dayalı; O25 telefon alanına ülke kodlu örnek + "WhatsApp ile gönder"; D15 form uyarıları sayfa dilinde;
# O26 Bulgarca см / г/м²; O27 Arapça blog yazar·tarih ayrı <bdi>; O30 Yunanca "Επανάληψη παραγγελίας";
# O29 gizlilik penceresi başlıkları H3; D3 içeriğe atla bağlantısı (+ tema main vermiyorsa role=main);
# D13 referans paketi alt metninde marka; D14 ürün bağlantısı adında ürün, Oshibori kaydırma alanına ad, blog kart
# görselinde boş alt; D17 küçük metinler; O19 başlık kodundaki şirket bilgisi dile göre; O20/D12 başlık ≤60,
# açıklama ≤155 (seo txt + başlık kodu); llms.txt "70–80 °C"; Arapça unvan noktası.
# Birden çok kez çalıştırmak güvenlidir.
import os, re, glob, json, html as H

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()


def aktif():
    return AKTIF


def metin_parcalari(t):
    out, i = [], 0
    for m in re.finditer(r'<script[^>]*>.*?</script>|<style[^>]*>.*?</style>|<!--.*?-->|<[^>]+>', t, re.S):
        if m.start() > i:
            out.append((i, m.start()))
        i = m.end()
    if i < len(t):
        out.append((i, len(t)))
    return out


def metinde(t, fn):
    yeni, son = [], 0
    for a, b in metin_parcalari(t):
        yeni.append(t[son:a]); yeni.append(fn(t[a:b])); son = b
    return ''.join(yeni) + t[son:]


def degistir(t, eski, yeni):
    """Yalnız görünür metinde birebir değiştirme."""
    return metinde(t, lambda s: s.replace(eski, yeni)) if eski in t else t


# ---- O5: yabancı ana sayfa güven cümlesi ----
GUVEN = {
    'en': ("The custom-printed wet towel and wet wipe manufacturer chosen by Türkiye's leading hotels and institutions.",
           "The custom-printed wet towel and wet wipe manufacturer trusted by hotels and restaurants, with production in our own facility."),
    'de': ("Der Hersteller von Erfrischungstüchern und Feuchttüchern mit Logo, dem die führenden Hotels und Institutionen der Türkei vertrauen.",
           "Der Hersteller von Erfrischungstüchern und Feuchttüchern mit Logo, dem Hotels und Restaurants vertrauen – produziert in unserem eigenen Werk."),
    'fr': ("Le fabricant de serviettes et lingettes humides personnalisées avec logo choisi par les grands hôtels et institutions de Turquie.",
           "Le fabricant de serviettes et lingettes humides personnalisées avec logo choisi par les hôtels et les restaurants, avec une production dans notre propre usine."),
    'es': ("El fabricante de toallas y toallitas húmedas personalizadas con logo elegido por los principales hoteles e instituciones de Turquía.",
           "El fabricante de toallas y toallitas húmedas personalizadas con logo elegido por hoteles y restaurantes, con producción en nuestras propias instalaciones."),
    'ru': ("Производитель влажных полотенец и влажных салфеток с логотипом, которого выбирают ведущие отели и учреждения Турции.",
           "Производитель влажных полотенец и влажных салфеток с логотипом, которого выбирают отели и рестораны; производство на собственном предприятии."),
    'ro': ("Producătorul de prosoape și șervețele umede personalizate cu logo ales de principalele hoteluri și instituții din Turcia.",
           "Producătorul de prosoape și șervețele umede personalizate cu logo ales de hoteluri și restaurante, cu producție în propria fabrică."),
    'ar': ("مصنّع المناشف والمناديل المبللة المطبوعة بالشعار الذي تختاره أبرز الفنادق والمؤسسات في تركيا.",
           "مصنّع المناشف والمناديل المبللة المطبوعة بالشعار الذي تختاره الفنادق والمطاعم، مع الإنتاج في منشأتنا الخاصة."),
    'el': ("Ο κατασκευαστής υγρών πετσετών και υγρών μαντηλιών με λογότυπο που επιλέγουν κορυφαία ξενοδοχεία και φορείς της Τουρκίας.",
           "Ο κατασκευαστής υγρών πετσετών και υγρών μαντηλιών με λογότυπο που επιλέγουν ξενοδοχεία και εστιατόρια, με παραγωγή στις δικές μας εγκαταστάσεις."),
    'bg': ("Производителят на мокри кърпи и мокри кърпички с лого, избран от водещите хотели и институции в Турция.",
           "Производителят на мокри кърпи и мокри кърпички с лого, избран от хотели и ресторанти, с производство в собствено предприятие."),
    'it': ("Il produttore di salviette rinfrescanti e salviettine umidificate personalizzate scelto dai principali hotel e dalle istituzioni più importanti della Turchia.",
           "Il produttore di salviette rinfrescanti e salviettine umidificate personalizzate scelto da hotel e ristoranti, con produzione nel nostro stabilimento."),
}

# ---- O5: ürün sayfası teslimat satırı ----
TESLIMAT = {
    'en': ('Across Türkiye and to every country in the world.', 'To every country in the world.'),
    'de': ('In die ganze Türkei und in jedes Land der Welt.', 'In jedes Land der Welt.'),
    'fr': ('Partout en Turquie et dans tous les pays du monde.', 'Dans tous les pays du monde.'),
    'es': ('A toda Turquía y a cualquier país del mundo.', 'A cualquier país del mundo.'),
    'ru': ('По всей Турции и в любую страну мира.', 'В любую страну мира.'),
    'ro': ('În toată Turcia și în orice țară din lume.', 'În orice țară din lume.'),
    'ar': ('إلى جميع أنحاء تركيا وإلى كل دول العالم.', 'إلى كل دول العالم.'),
    'el': ('Σε όλη την Τουρκία και σε κάθε χώρα του κόσμου.', 'Σε κάθε χώρα του κόσμου.'),
    'bg': ('Навсякъде в Турция и до всяка страна по света.', 'До всяка страна по света.'),
    'it': ('In tutta la Turchia e in tutti i paesi del mondo.', 'In tutti i paesi del mondo.'),
}

# ---- O24: TR numune başlığı (diğer diller zaten "üst düzey otellerin güvendiği") ----
NUMUNE_TR = ("Türkiye'nin en iyi ıslak havlusunu", "Önde gelen otellerin tercih ettiği ıslak havluyu")

# ---- O25: telefon örneği, gönder düğmesi, form alt yazısı ----
TEL = {'tr': '+90 5xx xxx xx xx', 'en': '+44 7xxx xxxxxx', 'de': '+49 15x xxxxxxxx', 'fr': '+33 6 xx xx xx xx',
       'es': '+34 6xx xxx xxx', 'ru': '+7 9xx xxx-xx-xx', 'ro': '+40 7xx xxx xxx', 'ar': '+971 5x xxx xxxx',
       'el': '+30 69x xxx xxxx', 'bg': '+359 8x xxx xxxx', 'it': '+39 3xx xxx xxxx'}
DUGME = {'tr': ('Gönder', 'WhatsApp ile gönder'), 'en': ('Send', 'Send via WhatsApp'), 'de': ('Senden', 'Per WhatsApp senden'),
         'fr': ('Envoyer', 'Envoyer via WhatsApp'), 'es': ('Enviar', 'Enviar por WhatsApp'), 'ru': ('Отправить', 'Отправить в WhatsApp'),
         'ro': ('Trimiteți', 'Trimiteți prin WhatsApp'), 'ar': ('إرسال', 'إرسال عبر WhatsApp'), 'el': ('Αποστολή', 'Αποστολή μέσω WhatsApp'),
         'bg': ('Изпрати', 'Изпрати през WhatsApp'), 'it': ('Invia', 'Invia tramite WhatsApp')}
ALTYAZI = {
    'tr': ('Bilgilerinizi bırakın, sizi arayalım.', "Bilgilerinizi bırakın, size WhatsApp'tan ya da telefonla dönelim."),
    'en': ('Leave your details and we will call you.', 'Leave your details and we will get back to you on WhatsApp or by phone.'),
    'de': ('Hinterlassen Sie Ihre Kontaktdaten – wir rufen Sie an.', 'Hinterlassen Sie Ihre Kontaktdaten – wir melden uns per WhatsApp oder telefonisch.'),
    'fr': ('Laissez-nous vos coordonnées, nous vous rappelons.', 'Laissez-nous vos coordonnées, nous vous répondons sur WhatsApp ou par téléphone.'),
    'es': ('Déjenos sus datos y le llamaremos.', 'Déjenos sus datos y le responderemos por WhatsApp o por teléfono.'),
    'ru': ('Оставьте свои данные — мы Вам перезвоним.', 'Оставьте свои данные — мы ответим Вам в WhatsApp или по телефону.'),
    'ro': ('Lăsați-ne datele dumneavoastră și vă sunăm noi.', 'Lăsați-ne datele dumneavoastră și vă răspundem pe WhatsApp sau telefonic.'),
    'ar': ('اتركوا بياناتكم وسنتصل بكم.', 'اتركوا بياناتكم وسنتواصل معكم عبر WhatsApp أو الهاتف.'),
    'el': ('Αφήστε μας τα στοιχεία σας και θα σας καλέσουμε.', 'Αφήστε μας τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας μέσω WhatsApp ή τηλεφωνικά.'),
    'bg': ('Оставете данните си и ще Ви се обадим.', 'Оставете данните си и ще се свържем с Вас по WhatsApp или по телефона.'),
    'it': ('Lasciateci i vostri dati e vi richiameremo.', 'Lasciateci i vostri dati e vi risponderemo su WhatsApp o per telefono.'),
}

# ---- D15: form uyarıları (boş alan, onay kutusu, e-posta) ----
UYARI = {
    'tr': ['Lütfen bu alanı doldurun.', 'Lütfen aydınlatma metnini okuduğunuzu onaylayın.', 'Lütfen geçerli bir e-posta adresi yazın.'],
    'en': ['Please fill in this field.', 'Please confirm that you have read the privacy notice.', 'Please enter a valid e-mail address.'],
    'de': ['Bitte füllen Sie dieses Feld aus.', 'Bitte bestätigen Sie, dass Sie die Datenschutzhinweise gelesen haben.', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'],
    'fr': ['Veuillez remplir ce champ.', 'Veuillez confirmer que vous avez lu la politique de confidentialité.', 'Veuillez saisir une adresse e-mail valide.'],
    'es': ['Rellene este campo.', 'Confirme que ha leído el aviso de privacidad.', 'Introduzca una dirección de correo electrónico válida.'],
    'ru': ['Пожалуйста, заполните это поле.', 'Пожалуйста, подтвердите, что Вы ознакомились с уведомлением о конфиденциальности.', 'Пожалуйста, введите корректный адрес электронной почты.'],
    'ro': ['Vă rugăm să completați acest câmp.', 'Vă rugăm să confirmați că ați citit nota de informare.', 'Vă rugăm să introduceți o adresă de e-mail validă.'],
    'ar': ['يُرجى ملء هذا الحقل.', 'يُرجى تأكيد أنكم قرأتم إشعار الخصوصية.', 'يُرجى إدخال عنوان بريد إلكتروني صحيح.'],
    'el': ['Συμπληρώστε αυτό το πεδίο.', 'Επιβεβαιώστε ότι διαβάσατε την ενημέρωση απορρήτου.', 'Εισαγάγετε μια έγκυρη διεύθυνση email.'],
    'bg': ['Моля, попълнете това поле.', 'Моля, потвърдете, че сте прочели известието за поверителност.', 'Моля, въведете валиден имейл адрес.'],
    'it': ['Compilate questo campo.', "Confermate di aver letto l'informativa sulla privacy.", 'Inserite un indirizzo e-mail valido.'],
}

# ---- D3: içeriğe atla ----
ATLA = {'tr': 'İçeriğe atla', 'en': 'Skip to content', 'de': 'Zum Inhalt springen', 'fr': 'Aller au contenu',
        'es': 'Saltar al contenido', 'ru': 'Перейти к содержимому', 'ro': 'Salt la conținut', 'ar': 'انتقل إلى المحتوى',
        'el': 'Μετάβαση στο περιεχόμενο', 'bg': 'Към съдържанието', 'it': 'Vai al contenuto'}
ATLA_CSS = ('<style id="hl-atla-css">.hl-atla{position:absolute;left:0;top:0;transform:translateY(-120%);z-index:100000;background:#0f2a9e;color:#fff!important;'
            'padding:12px 18px;border-radius:0 0 12px 0;font:600 16px/1.2 Blinker,Commissioner,Helvetica,Arial,sans-serif;text-decoration:none}'
            '.hl-atla:focus{transform:none;outline:3px solid #c9f0ff;outline-offset:-3px}#hl-icerik:focus{outline:none}</style>')
ATLA_JS = ("<script>/* D3 içeriğe atla: bağlantı sayfanın en başına alınır; tema main bölgesi vermiyorsa içerik kabı main olur */"
           "(function(){var a=document.querySelector('a.hl-atla'),h=document.getElementById('hl-icerik');if(!a||!h)return;"
           "if(document.body&&document.body.firstElementChild!==a)document.body.insertBefore(a,document.body.firstChild);"
           "var p=h.parentElement;if(!document.querySelector('main,[role=main]')&&p&&p!==document.body)p.setAttribute('role','main');})();</script>")


def atla_ekle(t, L, once):
    """once: bağlantının konacağı yerin önündeki etiket (ilk eşleşme)."""
    if 'class="hl-atla"' in t:
        # eski CSS (left:-9999px RTL'de yatay kaydırma yapıyordu) yenisiyle değiştirilir
        return re.sub(r'<style id="hl-atla-css">.*?</style>', lambda m: ATLA_CSS, t, count=1, flags=re.S)
    i = t.find(once)
    if i < 0:
        return t
    parca = (ATLA_CSS + f'<a class="hl-atla" href="#hl-icerik">{ATLA[L]}</a><span id="hl-icerik" tabindex="-1"></span>' + ATLA_JS)
    return t[:i] + parca + t[i:]


def ilk_etiket(t):
    for m in re.finditer(r'<script[^>]*>.*?</script>|<style[^>]*>.*?</style>|<!--.*?-->|<(?:div|section|header|nav|main)\b[^>]*>', t, re.S):
        if m.group(0)[:4] in ('<div', '<sec', '<hea', '<nav', '<mai'):
            return m.group(0)
    return None


# ---- D13: referans paketi alt metnine marka ----
PAKET_MARKA = {'sheraton': 'sheraton', 'swiss': 'swissotel', 'hilton': 'hilton', 'rixos': 'rixos', 'moven': 'movenpick',
               'lacivert': 'lacivert', 'divan': 'divan', 'sahan': 'sahan', 'garson': 'garson_sukru', 'botas': 'botas',
               'ibb': 'ibb', 'valilik': 'istanbul_valiligi', 'iletisim': 'iletisim_baskanligi', 'vestel': 'vestel',
               'tubitak': 'tubitak_bilgem', 'total': 'total', 'akbank': 'akbank', 'ep': 'ep'}
MARKA_YEDEK = {'sheraton': 'Sheraton', 'swissotel': 'Swissôtel', 'hilton': 'Hilton', 'rixos': 'Rixos', 'movenpick': 'Mövenpick',
               'lacivert': 'Lacivert', 'divan': 'Divan', 'sahan': 'Sahan', 'garson_sukru': 'Garson Şükrü', 'vestel': 'Vestel',
               'akbank': 'Akbank', 'total': 'TotalEnergies', 'botas': 'BOTAŞ'}


def ref_alt(t, L):
    adlar = dict(re.findall(r'class="hl-l hl-l-([a-z_]+)" role="img" aria-label="([^"]*)"', t))

    def f(m):
        img = m.group(0)
        k = PAKET_MARKA.get(m.group(1))
        ad = adlar.get(k) or MARKA_YEDEK.get(k)
        am = re.search(r'alt="([^"]*)"', img)
        if not ad or not am or ' – ' in am.group(1) or not am.group(1):
            return img
        return img.replace(am.group(0), f'alt="{am.group(1)} – {ad}"', 1)
    return re.sub(r'<img src="[^"]*logolu-islak-havlu-paketi-([a-z]+)\.webp"[^>]*>', f, t)


# ---- D14 ----
def urun_baglanti(t):
    def f(m):
        a = m.group(0)
        if 'aria-label=' in a:
            return a
        onu = t[max(0, m.start() - 2500):m.start()]
        h = list(re.finditer(r'<h3[^>]*>(.*?)</h3>', onu, re.S))
        if not h:
            return a
        ad = H.unescape(re.sub(r'<[^>]+>', '', h[-1].group(1))).strip()
        yazi = H.unescape(m.group(2)).strip().rstrip('→←').strip()
        return a.replace(m.group(1), m.group(1) + f' aria-label="{H.escape(yazi + " – " + ad)}"', 1)
    return re.sub(r'(<a class="hl-detay"[^>]*?)>([^<]*)</a>', f, t)


def kaydirma_adi(t):
    if '<h3 class="hl-osk-b">' in t:
        t = t.replace('<h3 class="hl-osk-b">', '<h3 class="hl-osk-b" id="hl-osk-b">', 1)
    if 'id="hl-osk-b"' in t:
        t = t.replace('<div class="hl-osk-kl" tabindex="0">', '<div class="hl-osk-kl" tabindex="0" role="region" aria-labelledby="hl-osk-b">')
    if 'id="hl-bz-baslik"' in t:
        t = t.replace('<ul class="hl-raf" tabindex="0">', '<ul class="hl-raf" tabindex="0" aria-labelledby="hl-bz-baslik">')
    return t


def blog_kart_alt(t):
    def f(m):
        sonra = t[m.end():m.end() + 900]
        h = re.search(r'<h2[^>]*>(.*?)</h2>', sonra, re.S)
        if h and H.unescape(re.sub(r'<[^>]+>', '', h.group(1))).strip() == H.unescape(m.group(2)).strip():
            return m.group(1) + 'alt=""'
        return m.group(0)
    return re.sub(r'(<a class="kart"[^>]*>\s*<div class="r">\s*<img [^>]*?)alt="([^"]+)"', f, t)


# ---- O29: gizlilik penceresi başlıkları H3 ----
def gizlilik_h3(t):
    i = t.find('<dialog class="hl-gizlilik"')
    if i < 0:
        return t
    j = t.find('</dialog>', i)
    d = t[i:j]
    d2 = re.sub(r'<h2>(.*?)</h2>', r'<h3>\1</h3>', d, flags=re.S)
    t = t[:i] + d2 + t[j:]
    if '.hl-kvkk h3' not in t:
        t = t.replace('.hl-kvkk h2{', '.hl-kvkk h2,.hl-kvkk h3{')
    return t


# ---- O25 / D15: form ----
def form(t, L):
    def tel(m):
        g = m.group(0)
        if 'placeholder=' in g:
            return g
        ek = f' placeholder="{TEL[L]}" inputmode="tel"' + (' dir="ltr"' if L == 'ar' else '')
        return g[:-1] + ek + '>'
    t = re.sub(r'<input type="tel" autocomplete="tel" required[^>]*>', tel, t)
    e, y = DUGME[L]
    t = t.replace(f'<button type="submit">{e}</button>', f'<button type="submit">{y}</button>')
    e, y = ALTYAZI[L]
    t = t.replace(f'<p>{e}</p>', f'<p>{y}</p>')
    if 'hlUyari' not in t and 'var t0=Date.now();' in t:
        js = ("/* D15 form uyarıları sayfa dilinde */var hlUyari=" + json.dumps(UYARI[L], ensure_ascii=False) + ";"
              "f.querySelectorAll('input[required],textarea[required],input[type=email]').forEach(function(el){"
              "el.addEventListener('invalid',function(){el.setCustomValidity(el.type==='checkbox'?hlUyari[1]:(el.validity.valueMissing?hlUyari[0]:(el.type==='email'?hlUyari[2]:'')));});"
              "['input','change'].forEach(function(ev){el.addEventListener(ev,function(){el.setCustomValidity('');});});});")
        t = t.replace('var t0=Date.now();', 'var t0=Date.now();' + js, 1)
    return t


# ---- O26: Bulgarca birimler (görünür metin) ----
def bg_birim(s):
    s = re.sub(r'(\d)(\s| |&nbsp;| )?cm(?![A-Za-zЀ-ӿ])', lambda m: m.group(1) + (m.group(2) or '') + 'см', s)
    s = re.sub(r'\bgr?/m(²|2)', 'г/м²', s)
    return s


# ---- O27: Arapça blog yazar · tarih ----
def ar_yazar(t):
    t = re.sub(r'(?<!<bdi>)(<span class="hl-yazar">[^<]*</span>)', r'<bdi>\1</bdi>', t)
    t = re.sub(r'(?<!<bdi>)(<time datetime="[^"]*">[^<]*</time>)', r'<bdi>\1</bdi>', t)
    return t


UNVAN = 'İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.'


def ar_unvan(t):
    sar = f'<bdi dir="ltr">{UNVAN}</bdi>'
    if UNVAN not in t:
        return t
    t = t.replace(sar, '\x02')
    t = metinde(t, lambda s: s.replace(UNVAN, '\x01'))
    return t.replace('\x01', sar).replace('\x02', sar)


# ---- O19: şirket bilgisi dile göre ----
SEMA = {
    'en': ['Istanbul-based manufacturer of custom-printed roll wet towels, folded wet towels, wet wipes and oshibori.', 'Products', [
        ['Custom-printed roll wet towel', '25×25, 25×30, 30×30, 30×35 cm; 60 g/m² nonwoven; individually wrapped.'],
        ['Custom-printed folded wet towel', '20×25 cm; individually wrapped.'],
        ['Custom-printed wet wipe', 'Pack 7×12 cm, unfolded 16×18 cm.'],
        ['Custom-printed Oshibori', '100% cotton, 22.5×24.5 cm; served hot or cold.'],
        ['Wet towel warmer BM41', 'Keeps packed wet towels hot at about 70–80 °C with a thermostat.']]],
    'de': ['Hersteller von feuchten Rolltüchern, gefalteten Feuchttüchern, Erfrischungstüchern und Oshibori mit Logo aus Istanbul.', 'Produkte', [
        ['Feuchtes Rolltuch mit Logo', '25×25, 25×30, 30×30, 30×35 cm; Vliesstoff 60 g/m²; einzeln verpackt.'],
        ['Gefaltetes Feuchttuch mit Logo', '20×25 cm; einzeln verpackt.'],
        ['Erfrischungstuch mit Logo', 'Päckchen 7×12 cm, geöffnet 16×18 cm.'],
        ['Oshibori mit Logo', '100 % Baumwolle, 22,5×24,5 cm; heiß oder kalt serviert.'],
        ['Handtuchwärmer BM41', 'Hält verpackte Feuchttücher per Thermostat bei etwa 70–80 °C warm.']]],
    'fr': ['Fabricant basé à Istanbul de serviettes humides en rouleau, serviettes pliées, lingettes et oshibori personnalisés avec logo.', 'Produits', [
        ['Serviette humide en rouleau avec logo', '25×25, 25×30, 30×30, 30×35 cm ; non-tissé 60 g/m² ; emballée individuellement.'],
        ['Serviette humide pliée avec logo', '20×25 cm ; emballée individuellement.'],
        ['Lingette humide avec logo', 'Sachet 7×12 cm, dépliée 16×18 cm.'],
        ['Oshibori avec logo', '100 % coton, 22,5×24,5 cm ; servi chaud ou froid.'],
        ['Chauffe-serviettes BM41', 'Maintient les serviettes humides emballées à environ 70–80 °C grâce au thermostat.']]],
    'es': ['Fabricante con sede en Estambul de toallas húmedas en rollo, toallas plegadas, toallitas húmedas y oshibori personalizados con logo.', 'Productos', [
        ['Toalla húmeda en rollo con logo', '25×25, 25×30, 30×30, 30×35 cm; no tejido de 60 g/m²; envasada individualmente.'],
        ['Toalla húmeda plegada con logo', '20×25 cm; envasada individualmente.'],
        ['Toallita húmeda con logo', 'Sobre de 7×12 cm, desplegada 16×18 cm.'],
        ['Oshibori con logo', '100 % algodón, 22,5×24,5 cm; servicio caliente o frío.'],
        ['Calentador de toallas BM41', 'Mantiene las toallas húmedas envasadas a unos 70–80 °C con termostato.']]],
    'ru': ['Производитель рулонных и сложенных влажных полотенец, влажных салфеток и oshibori с логотипом из Стамбула.', 'Продукция', [
        ['Рулонное влажное полотенце с логотипом', '25×25, 25×30, 30×30, 30×35 см; нетканый материал 60 г/м²; индивидуальная упаковка.'],
        ['Сложенное влажное полотенце с логотипом', '20×25 см; индивидуальная упаковка.'],
        ['Влажная салфетка с логотипом', 'Упаковка 7×12 см, в развёрнутом виде 16×18 см.'],
        ['Oshibori с логотипом', '100 % хлопок, 22,5×24,5 см; горячая или холодная подача.'],
        ['Подогреватель полотенец BM41', 'С термостатом держит упакованные влажные полотенца при 70–80 °C.']]],
    'ro': ['Producător din Istanbul de șervețele umede rulou, șervețele pliate, șervețele umede în plic și oshibori personalizate cu logo.', 'Produse', [
        ['Șervețel umed rulou cu logo', '25×25, 25×30, 30×30, 30×35 cm; material nețesut 60 g/m²; ambalat individual.'],
        ['Șervețel umed pliat cu logo', '20×25 cm; ambalat individual.'],
        ['Șervețel umed în plic cu logo', 'Plic 7×12 cm, desfăcut 16×18 cm.'],
        ['Oshibori cu logo', 'Bumbac 100%, 22,5×24,5 cm; servire caldă sau rece.'],
        ['Încălzitor de șervețele BM41', 'Menține șervețelele umede ambalate la circa 70–80 °C, cu termostat.']]],
    'ar': ['مصنّع في إسطنبول للمناشف المبللة الملفوفة والمطوية والمناديل المبللة و Oshibori المطبوعة بالشعار.', 'المنتجات', [
        ['منشفة مبللة ملفوفة بالشعار', '25×25، 25×30، 30×30، 30×35 سم؛ قماش غير منسوج 60 غ/م²؛ كل قطعة مغلفة على حدة.'],
        ['منشفة مبللة مطوية بالشعار', '20×25 سم؛ كل قطعة مغلفة على حدة.'],
        ['منديل مبلل بالشعار', 'العبوة 7×12 سم، وعند الفتح 16×18 سم.'],
        ['Oshibori بالشعار', 'قطن 100%، 22.5×24.5 سم؛ يُقدَّم ساخنًا أو باردًا.'],
        ['جهاز تسخين المناشف BM41', 'يحافظ على المناشف المبللة المغلفة ساخنة عند نحو 70–80 °C بواسطة منظم حرارة.']]],
    'el': ['Κατασκευαστής υγρών πετσετών ρολό, διπλωμένων υγρών πετσετών, υγρών μαντηλιών και oshibori με λογότυπο, με έδρα την Κωνσταντινούπολη.', 'Προϊόντα', [
        ['Υγρή πετσέτα ρολό με λογότυπο', '25×25, 25×30, 30×30, 30×35 cm· μη υφαντό ύφασμα 60 g/m²· ατομική συσκευασία.'],
        ['Διπλωμένη υγρή πετσέτα με λογότυπο', '20×25 cm· ατομική συσκευασία.'],
        ['Υγρό μαντηλάκι με λογότυπο', 'Πακέτο 7×12 cm, ανοιγμένο 16×18 cm.'],
        ['Oshibori με λογότυπο', '100% βαμβάκι, 22,5×24,5 cm· ζεστό ή κρύο σερβίρισμα.'],
        ['Θερμαντήρας πετσετών BM41', 'Κρατά ζεστές τις συσκευασμένες υγρές πετσέτες στους 70–80 °C με θερμοστάτη.']]],
    'bg': ['Производител от Истанбул на навити и сгънати мокри кърпи, мокри кърпички и oshibori с лого.', 'Продукти', [
        ['Навита мокра кърпа с лого', '25×25, 25×30, 30×30, 30×35 см; нетъкан текстил 60 г/м²; индивидуална опаковка.'],
        ['Сгъната мокра кърпа с лого', '20×25 см; индивидуална опаковка.'],
        ['Мокра кърпичка с лого', 'Пакетче 7×12 см, разгъната 16×18 см.'],
        ['Oshibori с лого', '100% памук, 22,5×24,5 см; топло или студено сервиране.'],
        ['Нагревател за кърпи BM41', 'Поддържа опакованите мокри кърпи топли при около 70–80 °C с термостат.']]],
    'it': ['Produttore con sede a Istanbul di salviette rinfrescanti in rotolo, salviette piegate, salviettine umidificate e oshibori personalizzati con logo.', 'Prodotti', [
        ['Salvietta rinfrescante in rotolo con logo', '25×25, 25×30, 30×30, 30×35 cm; tessuto non tessuto 60 g/m²; confezionata singolarmente.'],
        ['Salvietta rinfrescante piegata con logo', '20×25 cm; confezionata singolarmente.'],
        ['Salviettina umidificata con logo', 'Bustina 7×12 cm, aperta 16×18 cm.'],
        ['Oshibori con logo', '100% cotone, 22,5×24,5 cm; servizio caldo o freddo.'],
        ['Scaldasalviette BM41', 'Mantiene calde le salviette confezionate a circa 70–80 °C con termostato.']]],
}


def sema_dil(t):
    if 'var SD=' in t or '};var j=[o];' not in t:
        return t
    js = ('};/* O19 şirket bilgisi dile göre */var SD=' + json.dumps(SEMA, ensure_ascii=False, separators=(',', ':')) +
          ';var sd=SD[dil];if(sd){o.description=sd[0];o.hasOfferCatalog.name=sd[1];'
          'o.hasOfferCatalog.itemListElement.forEach(function(x,i){if(sd[2][i]){x.itemOffered.name=sd[2][i][0];x.itemOffered.description=sd[2][i][1];}});}'
          'var j=[o];')
    return t.replace('};var j=[o];', js, 1)


# ---- O20 / D12: başlık ≤60, açıklama ≤155 ----
SEO = {
    'Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi | HijyenLab': 'Logolu Islak Mendil, Rulo Islak Havlu Üreticisi | HijyenLab',
    'Lingettes rafraîchissantes personnalisées avec logo | HijyenLab': 'Lingettes rafraîchissantes avec logo – fabricant | HijyenLab',
    'Fabricant de serviettes humides en rouleau, serviettes chaudes et froides, lingettes et Oshibori avec votre logo pour hôtels et restaurants. Échantillons gratuits.':
        'Fabricant de serviettes en rouleau, chaudes et froides, lingettes et Oshibori avec votre logo pour hôtels et restaurants. Échantillons gratuits.',
    'Oshibori aus 100 % Baumwolle mit Ihrem Logo, einzeln verpackt, für Hotels und Restaurants. Heiß aus dem Wärmer oder kalt aus dem Kühlschrank. Gratis Muster.':
        'Oshibori aus 100 % Baumwolle mit Logo, einzeln verpackt, für Hotels und Restaurants. Heiß aus dem Wärmer oder kalt aus dem Kühlschrank. Gratis Muster.',
    'Oshibori din bumbac 100% cu logo-ul dumneavoastră, ambalat individual, pentru hoteluri și restaurante. Servire caldă cu încălzitor sau rece. Mostre gratuite.':
        'Oshibori din bumbac 100% cu logo, ambalat individual, pentru hoteluri și restaurante. Servire caldă cu încălzitor sau rece. Mostre gratuite.',
    'Oshibori από 100% βαμβάκι, ατομικά συσκευασμένο, με το λογότυπό σας για ξενοδοχεία και εστιατόρια. Ζεστό με θερμαντήρα, κρύο από το ψυγείο. Δωρεάν δείγματα.':
        'Oshibori από 100% βαμβάκι, ατομικά συσκευασμένο, με λογότυπο για ξενοδοχεία και εστιατόρια. Ζεστό με θερμαντήρα, κρύο από το ψυγείο. Δωρεάν δείγματα.',
    'Calentador BM41 que mantiene toallas húmedas envasadas y Oshibori a unos 70–80°C con termostato. Capacidad para 60–70 paquetes, dos cestas inox y lámpara UV.':
        'Calentador BM41 con termostato que mantiene toallas húmedas envasadas y Oshibori a 70–80°C. Capacidad para 60–70 paquetes, dos cestas inox y lámpara UV.',
    'Подогреватель BM41 с термостатом держит упакованные влажные полотенца и Oshibori при 70–80°C. Вместимость 60–70 упаковок, две корзины из нержавейки, УФ-лампа.':
        'Подогреватель BM41 с термостатом держит упакованные влажные полотенца и Oshibori при 70–80°C. 60–70 упаковок, две корзины из нержавейки, УФ-лампа.',
    'Încălzitorul BM41 menține șervețelele umede ambalate și Oshibori la circa 70–80°C, cu termostat. Capacitate de 60–70 de pachete, două coșuri inox, lampă UV.':
        'Încălzitorul BM41 menține șervețelele umede ambalate și Oshibori la 70–80°C, cu termostat. Capacitate de 60–70 de pachete, două coșuri inox, lampă UV.',
    'Serviettes humides en rouleau avec votre logo pour hôtels, restaurants et cafés. De 25×25 à 30×35 cm, non-tissé 60 g/m², quatre parfums. Échantillons gratuits.':
        'Serviettes humides en rouleau avec votre logo pour hôtels et restaurants. De 25×25 à 30×35 cm, non-tissé 60 g/m², quatre parfums. Échantillons gratuits.',
    'Рулонные влажные полотенца с логотипом для отелей, ресторанов и кафе. 25×25, 25×30, 30×30, 30×35 см; прочный материал 60 г/м², 4 аромата. Бесплатные образцы.':
        'Рулонные влажные полотенца с логотипом для отелей, ресторанов и кафе. 25×25, 25×30, 30×30, 30×35 см; материал 60 г/м², 4 аромата. Бесплатные образцы.',
    'Șervețele umede rulou cu logo pentru hoteluri și restaurante. De la 25×25 la 30×35 cm, material de 60 g/m² care nu se rupe, patru parfumuri. Mostre gratuite.':
        'Șervețele umede rulou cu logo pentru hoteluri și restaurante. De la 25×25 la 30×35 cm, material rezistent de 60 g/m², patru parfumuri. Mostre gratuite.',
    'Сложенное влажное полотенце 20×25 см в упаковке 14 см. Материал 60 г/м², как у рулонного, логотип на упаковке, горячая или холодная подача. Бесплатные образцы.':
        'Сложенное влажное полотенце 20×25 см в упаковке 14 см. Материал 60 г/м², логотип на упаковке, горячая или холодная подача. Бесплатные образцы.',
    'Lingettes humides avec votre logo en sachet de poche 7×12 cm. Pour restaurants, vente à emporter et promotion ; 50 g/m², quatre parfums. Échantillons gratuits.':
        'Lingettes humides avec votre logo en sachet de 7×12 cm. Pour restaurants, vente à emporter et promotion ; 50 g/m², quatre parfums. Échantillons gratuits.',
    'Restoranınızın aylık ıslak havlu ihtiyacını hesaplayın: misafir başına 3 adet, paket serviste sipariş başına 2 mendil. Tek ve çok şubeli örnek tablolar, stok önerisi.':
        'Restoranınızın aylık ıslak havlu ihtiyacını hesaplayın: misafir başına 3 adet, paket serviste sipariş başına 2 mendil. Örnek tablolar ve stok önerisi.',
    'Havayollarında ve yatlarda sıcak ve soğuk havlu servisi: ne zaman sunulur, hangi ürün seçilir, nasıl ısıtılır? Oshibori, rulo ıslak havlu ve logolu sipariş.':
        'Havayolu ve yatlarda sıcak ve soğuk havlu servisi: ne zaman sunulur, hangi ürün seçilir, nasıl ısıtılır? Oshibori, rulo ıslak havlu ve logolu sipariş.',
    'Logolu ıslak mendil ve ıslak havlu paketi tasarlarken nelere dikkat edilir? Logo boyutu, beyaz ya da renkli zemin, kontrast, Pantone rengi ve onay öncesi kontrol.':
        'Logolu ıslak mendil ve havlu paketi tasarlarken nelere dikkat edilir? Logo boyutu, beyaz ya da renkli zemin, kontrast, Pantone ve onay öncesi kontrol.',
    'Kongre, fuar, gala ve festivallerde logolu ıslak mendil: nerede dağıtılır, kaç adet gerekir, ne zaman sipariş verilir? Küçük etkinlikler için baskısız seçenek.':
        'Kongre, fuar, gala ve festivalde logolu ıslak mendil: nerede dağıtılır, kaç adet gerekir, ne zaman sipariş verilir? Küçük etkinliğe baskısız seçenek.',
    'Поставяне, ежедневна употреба и почистване на нагревателя за мокри кърпи. BM41: 70–80°C, 60–70 пакетчета, 23 литра. Без нагревател: 10 секунди в микровълнова.':
        'Поставяне, употреба и почистване на нагревателя за мокри кърпи. BM41: 70–80°C, 60–70 пакетчета, 23 литра. Без нагревател: 10 секунди в микровълнова.',
    'Топли и студени кърпи в авиокомпаниите и на яхти: кога се поднасят, кой продукт да изберете и как да ги затоплите? Oshibori, навита мокра кърпа и поръчка с лого.':
        'Топли и студени кърпи в самолети и яхти: кога се поднасят, кой продукт да изберете и как се затоплят? Oshibori, навита мокра кърпа и поръчка с лого.',
    'На какво да обърнете внимание при дизайна на пакетче мокри кърпички и мокри кърпи с лого? Размер на логото, бял или цветен фон, контраст, Pantone и проверка.':
        'На какво да обърнете внимание при дизайна на пакетче мокри кърпички и кърпи с лого? Размер на логото, бял или цветен фон, контраст, Pantone и проверка.',
    'Каква мокра кърпа, какъв размер и какъв аромат за ресторанти за кебап, скара и риба? Топло и студено сервиране, поръчки за вкъщи и съвети за поръчка с лого.':
        'Каква мокра кърпа, размер и аромат за ресторанти за кебап, скара и риба? Топло и студено сервиране, поръчки за вкъщи и съвети за поръчка с лого.',
    'Мокри кърпички с лого за конгреси, изложения, гала вечери и фестивали: къде се раздават, колко са нужни и кога да поръчате? Вариант без печат за малки събития.':
        'Мокри кърпички с лого за конгреси, изложения, гала вечери и фестивали: къде се раздават, колко са нужни и кога да поръчате? Без печат за малки събития.',
    'Worauf kommt es beim Päckchen für Erfrischungstücher mit Logo an? Logogröße, weißer oder farbiger Grund, Kontrast, Pantone-Farbe und Prüfung vor der Freigabe.':
        'Worauf kommt es beim Päckchen für Erfrischungstücher mit Logo an? Logogröße, weißer oder farbiger Grund, Kontrast, Pantone und Prüfung vor der Freigabe.',
    'Wie lange sind Feucht- und Erfrischungstücher haltbar, warum trocknen sie aus und wie lagert man sie? Verpackt behalten sie 2 Jahre Feuchtigkeit und Duft. Tipps zur Lagerung.':
        'Wie lange sind Feuchttücher haltbar, warum trocknen sie aus, wie lagert man sie? Verpackt behalten sie 2 Jahre Feuchtigkeit und Duft. Lagertipps.',
    'Ζεστή και κρύα πετσέτα σε αεροπορικές εταιρείες και θαλαμηγούς: πότε σερβίρεται, ποιο προϊόν να επιλέξετε, πώς ζεσταίνεται; Oshibori, πετσέτα ρολό, λογότυπο.':
        'Ζεστή και κρύα πετσέτα σε αεροπλάνα και θαλαμηγούς: πότε σερβίρεται, ποιο προϊόν να επιλέξετε, πώς ζεσταίνεται; Oshibori, πετσέτα ρολό, λογότυπο.',
    'Τι προσέχετε στο σχέδιο πακέτου για υγρά μαντηλάκια και υγρές πετσέτες με λογότυπο; Μέγεθος λογοτύπου, λευκό ή χρωματιστό φόντο, αντίθεση, Pantone, έλεγχος.':
        'Τι προσέχετε στο σχέδιο πακέτου για υγρά μαντηλάκια και πετσέτες με λογότυπο; Μέγεθος λογοτύπου, λευκό ή χρωματιστό φόντο, αντίθεση, Pantone, έλεγχος.',
    'Ποια υγρή πετσέτα, ποια διάσταση και ποιο άρωμα για ψητοπωλεία και ψαροταβέρνες; Ζεστό και κρύο σερβίρισμα, delivery και προτάσεις για παραγγελία με λογότυπο.':
        'Ποια υγρή πετσέτα, διάσταση και άρωμα για ψητοπωλεία και ψαροταβέρνες; Ζεστό και κρύο σερβίρισμα, delivery και προτάσεις για παραγγελία με λογότυπο.',
    'Πόση είναι η διάρκεια ζωής των υγρών πετσετών και μαντηλιών, γιατί στεγνώνουν, πώς αποθηκεύονται; Διατηρούν υγρασία και άρωμα 2 χρόνια· συμβουλές αποθήκευσης και αποθέματος.':
        'Διάρκεια ζωής υγρών πετσετών και μαντηλιών: γιατί στεγνώνουν, πώς αποθηκεύονται; Διατηρούν υγρασία και άρωμα 2 χρόνια· συμβουλές αποθήκευσης.',
    'Hot and cold towel service on airlines and yachts: when to serve, which product to choose and how to heat it. Oshibori, roll wet towels and custom printing.':
        'Hot and cold towel service on airlines and yachts: when to serve, which product to choose, how to heat it. Oshibori, roll wet towels and custom printing.',
    'What makes a good custom-printed wet wipe or wet towel pack? Logo size, white or coloured background, contrast, Pantone colour and checks before you approve.':
        'What makes a good custom-printed wet wipe or wet towel pack? Logo size, white or coloured background, contrast, Pantone and checks before you approve.',
    'Custom-printed wet wipes for conferences, trade fairs, galas and festivals: where to hand them out, how many you need and when to order, with pallet minimums.':
        'Custom-printed wet wipes for conferences, trade fairs, galas and festivals: where to hand them out, how many you need, when to order, pallet minimums.',
    'Cold towel service for the pool, beach and spa in hotels and resorts: which product and fragrance to choose, how to chill towels and how to organise service.':
        'Cold towel service for the pool, beach and spa in hotels and resorts: which product and fragrance to choose, how to chill towels and organise service.',
    'Servicio de toallas calientes y frías en aerolíneas y yates: cuándo se ofrecen, qué producto elegir y cómo calentarlas. Oshibori, toalla en rollo y logotipo.':
        'Servicio de toallas calientes y frías en aerolíneas y yates: cuándo se ofrecen, qué producto elegir y cómo calentarlas. Oshibori, toalla en rollo y logo.',
    'Qué tener en cuenta al diseñar el envase de toallitas y toallas húmedas con logotipo: tamaño del logo, fondo blanco o de color, contraste, Pantone y revisión.':
        'Qué tener en cuenta al diseñar el envase de toallitas y toallas húmedas con logo: tamaño del logo, fondo blanco o de color, contraste, Pantone y revisión.',
    'Qué toalla húmeda, qué medida y qué fragancia para restaurantes de kebab, parrilla y pescado. Servicio caliente y frío, comida para llevar y pedido con logo.':
        'Qué toalla húmeda, medida y fragancia para restaurantes de kebab, parrilla y pescado. Servicio caliente y frío, comida para llevar y pedido con logo.',
    'Toallitas húmedas con logotipo en congresos, ferias, galas y festivales: dónde repartirlas, cuántas pedir y con cuánta antelación. Pedido mínimo y calendario.':
        'Toallitas húmedas con logo en congresos, ferias, galas y festivales: dónde repartirlas, cuántas pedir y con cuánta antelación. Pedido mínimo y calendario.',
    'Serviettes chaudes et froides en avion et sur un yacht : quand les servir, quel produit choisir, comment les chauffer ? Oshibori, serviette en rouleau et logo.':
        'Serviettes chaudes et froides en avion et en yacht : quand les servir, quel produit choisir, comment les chauffer ? Oshibori, serviette en rouleau et logo.',
    'Comment bien concevoir un sachet de lingette ou de serviette humide personnalisé ? Taille du logo, fond blanc ou coloré, contraste, Pantone et relecture finale.':
        'Comment concevoir un sachet de lingette ou de serviette humide personnalisé ? Taille du logo, fond blanc ou coloré, contraste, Pantone et relecture finale.',
    'Quelle serviette humide, quel format et quel parfum pour un restaurant de kebab, de grillades ou de poisson ? Service chaud et froid, vente à emporter et logo.':
        'Quelle serviette humide, format et parfum pour un restaurant de kebab, de grillades ou de poisson ? Service chaud et froid, vente à emporter et logo.',
    'Lingettes personnalisées pour congrès, salons, galas et festivals : où les distribuer, quelle quantité prévoir et quand commander ? Commande minimum expliquée.':
        'Lingettes personnalisées pour congrès, salons, galas et festivals : où les distribuer, quelle quantité prévoir et quand commander ? Commande minimum.',
    'Combien de temps se conservent serviettes et lingettes humides, pourquoi sèchent-elles, comment les stocker ? En sachet, humidité et parfum 2 ans. Conseils de stockage.':
        'Combien de temps se conservent serviettes et lingettes humides, pourquoi sèchent-elles, comment les stocker ? En sachet, elles gardent humidité et parfum 2 ans.',
    'Come creare una buona confezione di salviettine con logo? Misura del logo, fondo bianco o colorato, contrasto, colore Pantone e controlli prima di approvare.':
        'Come creare una buona confezione di salviettine con logo? Misura del logo, fondo bianco o colorato, contrasto, Pantone e controlli prima di approvare.',
    'Instalarea, utilizarea și curățarea încălzitorului de șervețele umede. BM41: 70–80°C, 60–70 de pachete, 23 de litri. Fără încălzitor: 10 secunde la microunde.':
        'Instalarea, utilizarea și curățarea încălzitorului de șervețele umede. BM41: 70–80°C, 60–70 pachete, 23 litri. Fără încălzitor: 10 secunde la microunde.',
    'Servirea prosoapelor calde și reci în avion și pe iaht: când se oferă, ce produs alegeți și cum îl încălziți. Oshibori, șervețel umed rulou și comenzi cu logo.':
        'Servirea prosoapelor calde și reci în avion și pe iaht: când se oferă, ce produs alegeți și cum îl încălziți. Oshibori, șervețel umed rulou și logo.',
    'La ce să fiți atenți când creați ambalajul șervețelelor umede cu logo: mărimea logo-ului, fond alb sau colorat, contrast, culoare Pantone și verificarea finală.':
        'La ce să fiți atenți când creați ambalajul șervețelelor umede cu logo: mărimea logo-ului, fond alb sau colorat, contrast, Pantone și verificarea finală.',
    'Șervețele umede cu logo la congrese, târguri, gale și festivaluri: unde le oferiți, câte vă trebuie și când comandați. Comanda minimă și termenele de producție.':
        'Șervețele umede cu logo la congrese, târguri, gale și festivaluri: unde le oferiți, câte vă trebuie și când comandați. Comanda minimă și termenele.',
    'Servirea prosoapelor reci la piscină, pe plajă și la spa în hoteluri și stațiuni: ce produs, ce parfum, cum se răcesc și cum organizați servirea oaspeților.':
        'Servirea prosoapelor reci la piscină, pe plajă și la spa în hoteluri și stațiuni: ce produs, ce parfum, cum se răcesc și cum organizați servirea.',
    'Установка, ежедневное использование и чистка подогревателя влажных полотенец. BM41: 70–80 °C, 60–70 упаковок, 23 литра. Без него: 10 секунд в микроволновке.':
        'Установка, использование и чистка подогревателя влажных полотенец. BM41: 70–80 °C, 60–70 упаковок, 23 литра. Без него: 10 секунд в микроволновке.',
    'Какое влажное полотенце, размер и аромат выбрать для кебабной, гриль-ресторана и рыбного ресторана? Горячая и холодная подача, доставка и заказ с логотипом.':
        'Какое влажное полотенце, размер и аромат выбрать для кебабной, гриль- и рыбного ресторана? Горячая и холодная подача, доставка и заказ с логотипом.',
    'Влажные салфетки с логотипом на конгрессах, выставках, гала-ужинах и фестивалях: где раздавать, сколько нужно и когда заказывать. Минимальный заказ и сроки.':
        'Влажные салфетки с логотипом на конгрессах, выставках, гала-ужинах и фестивалях: где раздавать, сколько нужно и когда заказывать. Мин. заказ и сроки.',
}


def seo(t):
    # Fransızcada noktalama öncesi / sayı sonrası bölünmez boşluk olabilir: her boşluk üç biçimle eşleşir
    for e, y in SEO.items():
        desen = re.compile(''.join('[   ]' if c == ' ' else re.escape(c) for c in e))

        def f(m, y=y):
            bs = next((c for c in m.group(0) if c in '  '), None)
            return re.sub(r' (?=[:;?!])', bs, y) if bs else y
        t = desen.sub(f, t)
    return t


# ---- D17 küçük metinler ----
def kucuk(t, L, f):
    if L == 'de':
        t = t.replace('>Tuchwärmer BM41<', '>Handtuchwärmer BM41<')
    if L == 'en':
        t = t.replace('Custom printed ', 'Custom-printed ')
    if L == 'es' and f.endswith('hijyenlab-rulo-es.html'):
        t = t.replace('<h3>Higiénico</h3>', '<h3>Higiénica</h3>')
    if L == 'fr':
        t = re.sub(r'fruits de <a class="ic-l" href="[^"]*">mer</a>', 'fruits de mer', t)
    return t


# ---- dosya grupları ----
def ana_sayfa(t, L, f, tam):
    if L in GUVEN:
        t = degistir(t, *GUVEN[L])
    if L == 'tr':
        t = degistir(t, *NUMUNE_TR)
    if L == 'el':
        t = degistir(t, 'Νέα παραγγελία →', 'Επανάληψη παραγγελίας →')
    if L == 'ar':
        t = ar_unvan(t)
    if L == 'bg':
        t = metinde(t, bg_birim)
    t = kucuk(t, L, f)
    t = ref_alt(t, L)
    t = urun_baglanti(t)
    t = kaydirma_adi(t)
    t = gizlilik_h3(t)
    t = form(t, L)
    t = seo(t)
    if tam:
        ilk = ilk_etiket(t)
        if ilk:
            t = atla_ekle(t, L, ilk)
    return t


def urun(t, L, f):
    if L in TESLIMAT:
        t = degistir(t, *TESLIMAT[L])
    if L == 'bg':
        t = metinde(t, bg_birim)
    if L == 'ar':
        t = ar_unvan(t)
    return seo(kucuk(t, L, f))


def blog(t, L, f):
    if L == 'bg':
        t = metinde(t, bg_birim)
    if L == 'ar':
        t = ar_yazar(ar_unvan(t))
    t = blog_kart_alt(kucuk(t, L, f))
    t = seo(t)
    if 'class="hl-blog"' in t:
        t = atla_ekle(t, L, '<div class="hl-blog"')
    return t


def txt_bg(t, butun):
    """seo txt: Bulgarca satırlarda birimler. butun=True → dosyanın tamamı Bulgarca."""
    if butun:
        return bg_birim(t)
    return re.sub(r'^BG\s.*?(?=^[A-Z]{2}\s|\Z)', lambda m: bg_birim(m.group(0)), t, flags=re.M | re.S)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return

    def isle(f, fn):
        if not os.path.exists(f):
            return
        o = open(f, encoding='utf-8').read()
        yaz(f, fn(o), o)

    for L in DILLER:
        ana = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            ana += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                ana += glob.glob(f'{ek}/ana.html')
        for f in ana:
            isle(f, lambda t, f=f: ana_sayfa(t, L, f, True))
        # bölüm dosyaları (elle kurulum yedeği)
        bolum = glob.glob(f'{T}/hijyenlab-*-bolumu.html') if L == 'tr' else glob.glob(f'{T}/{L}/hijyenlab-*.html')
        for f in bolum:
            isle(f, lambda t, f=f: ana_sayfa(t, L, f, False))
        for f in glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html'):
            isle(f, lambda t, f=f: urun(t, L, f))
        for f in glob.glob(f'{T}/blog/*.html' if L == 'tr' else f'{T}/blog-diller/{L}/*.html'):
            isle(f, lambda t, f=f: blog(t, L, f))

    # seo metinleri
    for f in [T + '/hijyenlab-seo-basliklar.txt', T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt']:
        isle(f, lambda t: txt_bg(seo(t), False))
    for f in glob.glob(T + '/blog/seo-basliklar-ve-adresler.txt') + glob.glob(T + '/blog-diller/*/seo-basliklar-ve-adresler.txt'):
        isle(f, lambda t, f=f: txt_bg(seo(t), '/bg/' in f))

    # başlık kodu: TR/FR başlık, şirket bilgisi dile göre
    isle(T + '/hijyenlab-baslik-kodu.html', lambda t: sema_dil(seo(t)))

    # llms.txt
    isle(T + '/llms.txt', lambda t: t.replace("paketli ıslak havluları 80°C'de", "paketli ıslak havluları 70–80 °C'de"))
