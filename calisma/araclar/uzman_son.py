# 07.12.2026 kullanıcı cevapları (madde madde):
#  - Form düğmesi "Sizi arayalım" → "Gönder" (11 dil; form hem e-posta hem WhatsApp gönderir)
#  - Şirket bilgisinde (JSON-LD ContactPoint) çalışma saati: haftanın 7 günü 24 saat
# Birden çok kez çalıştırmak güvenlidir.
import os, re, glob

DUGME = {'tr': 'Gönder', 'en': 'Send', 'de': 'Senden', 'fr': 'Envoyer', 'es': 'Enviar', 'ru': 'Отправить',
         'ro': 'Trimiteți', 'ar': 'إرسال', 'el': 'Αποστολή', 'bg': 'Изпрати', 'it': 'Invia'}
ESKI = ['Sizi arayalım', 'Contact me', 'Kontakt aufnehmen', 'Être recontacté', 'Contáctenme', 'Свяжитесь со мной',
        'Contactați-mă', 'تواصلوا معي', 'Επικοινωνήστε μαζί μου', 'Свържете се с мен', 'Contattatemi']
SAAT = ('"hoursAvailable":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday",'
        '"Thursday","Friday","Saturday","Sunday"],"opens":"00:00","closes":"23:59"},')


def dugme(t, L):
    def f(m):
        ic = m.group(2)
        for e in ESKI:
            if e in ic:
                ic = ic.replace(e, DUGME[L])
        return m.group(1) + ic + m.group(3)
    return re.sub(r'(<button[^>]*type="submit"[^>]*>)(.*?)(</button>)', f, t, flags=re.S)


def uygula(T, yaz, ekler):
    for L in DUGME:
        hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
            if L == 'tr':
                hedef += glob.glob(f'{ek}/ana-sayfa/index.html')
            if L == 'it':
                hedef += glob.glob(f'{ek}/ana.html')
        for f in hedef:
            if os.path.exists(f):
                t = o = open(f, encoding='utf-8').read()
                yaz(f, dugme(t, L), o)
    for f in [T + '/hijyenlab-baslik-kodu.html', T + '/hijyenlab-google-sema.html']:
        if os.path.exists(f):
            t = o = open(f, encoding='utf-8').read()
            if 'hoursAvailable' not in t:
                t = t.replace('{"@type":"ContactPoint",', '{"@type":"ContactPoint",' + SAAT)
            yaz(f, t, o)


# 07.12.2026 kullanıcı onayı: yabancı dillerde slogan "otel ve restoranlar" + SSS'ye teslim şekli (Incoterms, Euro palet)
SLOGAN = {
    'en': ('The choice<br>of the best', 'Trusted by leading<br>hotels and restaurants'),
    'de': ('Die Wahl<br>der Besten', 'Erste Wahl führender<br>Hotels und Restaurants'),
    'fr': ('Le choix<br>des meilleurs', 'Le choix des grands<br>hôtels et restaurants'),
    'es': ('La elección<br>de los mejores', 'La elección de los mejores<br>hoteles y restaurantes'),
    'ru': ('Выбор<br>лучших', 'Выбор ведущих<br>отелей и ресторанов'),
    'ro': ('Alegerea<br>celor mai buni', 'Alegerea hotelurilor<br>și restaurantelor de top'),
    'ar': ('اختيار<br>الأفضل', 'اختيار أبرز<br>الفنادق والمطاعم'),
    'el': ('Η επιλογή<br>των καλύτερων', 'Η επιλογή κορυφαίων<br>ξενοδοχείων και εστιατορίων'),
    'bg': ('Изборът<br>на най-добрите', 'Изборът на водещите<br>хотели и ресторанти'),
    'it': ('La scelta<br>dei migliori', 'Scelto dai migliori<br>hotel e ristoranti'),
}
TESLIM = {
    'en': ('Which delivery terms do you offer?', 'We ship on EXW, FCA, FOB, CIF or DAP terms; just tell us your preferred term when you request a quote. Goods are shipped on Euro pallets (120×80 cm, approx. 350 kg per pallet).'),
    'de': ('Zu welchen Lieferbedingungen liefern Sie?', 'Wir liefern zu den Bedingungen EXW, FCA, FOB, CIF oder DAP; nennen Sie uns einfach Ihre bevorzugte Bedingung, wenn Sie ein Angebot anfragen. Die Ware wird auf Europaletten versandt (120×80 cm, ca. 350 kg pro Palette).'),
    'fr': ('Quelles conditions de livraison proposez-vous ?', 'Nous expédions selon les conditions EXW, FCA, FOB, CIF ou DAP ; indiquez simplement la condition souhaitée lors de votre demande de devis. Les marchandises sont expédiées sur palettes Europe (120×80 cm, environ 350 kg par palette).'),
    'es': ('¿Con qué condiciones de entrega trabajan?', 'Enviamos en condiciones EXW, FCA, FOB, CIF o DAP; basta con indicarnos la que prefiera al pedir presupuesto. La mercancía se envía en palés europeos (120×80 cm, unos 350 kg por palé).'),
    'ru': ('На каких условиях поставки Вы работаете?', 'Мы отгружаем на условиях EXW, FCA, FOB, CIF или DAP; просто укажите предпочтительное условие в запросе цены. Товар отгружается на европаллетах (120×80 см, около 350 кг на паллету).'),
    'ro': ('În ce condiții de livrare lucrați?', 'Livrăm în condițiile EXW, FCA, FOB, CIF sau DAP; este suficient să ne spuneți condiția preferată când cereți oferta. Marfa este expediată pe europaleți (120×80 cm, aproximativ 350 kg pe palet).'),
    'ar': ('ما شروط التسليم التي تعملون بها؟', 'نشحن وفق شروط EXW أو FCA أو FOB أو CIF أو DAP، ويكفي أن تذكروا الشرط الذي تفضلونه عند طلب عرض السعر. تُشحن البضائع على منصات يورو (120×80 سم، نحو 350 كغ لكل منصة).'),
    'el': ('Με ποιους όρους παράδοσης αποστέλλετε;', 'Αποστέλλουμε με όρους EXW, FCA, FOB, CIF ή DAP· αρκεί να μας πείτε τον όρο που προτιμάτε όταν ζητάτε προσφορά. Τα προϊόντα αποστέλλονται σε ευρωπαλέτες (120×80 cm, περίπου 350 kg ανά παλέτα).'),
    'bg': ('При какви условия на доставка работите?', 'Изпращаме при условия EXW, FCA, FOB, CIF или DAP; достатъчно е да посочите предпочитаното условие, когато искате оферта. Стоката се изпраща на европалети (120×80 cm, около 350 kg на палет).'),
    'it': ('Con quali condizioni di consegna spedite?', 'Spediamo con resa EXW, FCA, FOB, CIF o DAP; basta indicarci la resa preferita quando chiedete un preventivo. La merce viaggia su pallet EUR (120×80 cm, circa 350 kg per pallet).'),
}


def yabanci(t, L):
    import json
    e, y = SLOGAN[L]
    t = t.replace('<h1>' + e + '<span', '<h1>' + y + '<span')
    s, c = TESLIM[L]
    if '<span>' + s + '</span>' in t:
        return t
    blok = ('\n    <details class="hl-s"><summary><span>' + s + '</span><i aria-hidden="true"></i></summary><p>'
            + c + '</p></details>')
    son = t.rfind('<details class="hl-s">')
    if son < 0:
        return t
    k = t.index('</details>', son) + len('</details>')
    t = t[:k] + blok + t[k:]
    i = t.find('"@type": "FAQPage"')
    if i >= 0:
        j = t.index('</script>', i)
        r = t.rfind(']', i, j)
        soru = json.dumps({"@type": "Question", "name": s, "acceptedAnswer": {"@type": "Answer", "text": c}}, ensure_ascii=False)
        t = t[:r] + ', ' + soru + t[r:]
    return t


_eski_uygula = uygula


def uygula(T, yaz, ekler):
    _eski_uygula(T, yaz, ekler)
    for L in SLOGAN:
        hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
            if L == 'it':
                hedef += glob.glob(f'{ek}/ana.html')
        for f in hedef:
            if os.path.exists(f):
                t = o = open(f, encoding='utf-8').read()
                yaz(f, yabanci(t, L), o)
