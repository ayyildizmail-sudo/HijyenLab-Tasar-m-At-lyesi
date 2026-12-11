# Yabancı dil ana sayfalarında "Tasarım ve teklif" (WhatsApp) bölümünü çok dilli Tasarım Atölyesi ile değiştirir.
# Atölye: https://atolye.hijyenlab.com/?lang=<dil> (atölye reposu, dal ozellik/cok-dil).
# AKTIF = False iken hiçbir şey yapmaz (atölye yayına çıkmadan pakete girmesin). Önizleme: HL_ATOLYE_DIL=1.
# Birden çok kez çalıştırmak güvenlidir (zaten atölyeli bölüm atlanır).
import os, re, glob

AKTIF = True  # 07.12.2026 kullanıcı onayı
ATOLYE = 'https://atolye.hijyenlab.com/'
# Yabancı diller fiyatsız yurt dışı derlemesini açar (11.12.2026 kullanıcı onayı; atölye /yd/ sürümü Türkiye fiyatlarını içermez)
YD = ATOLYE + 'yd/'

# etiket, başlık, giriş, 3 adım, başlat, başlat alt, iframe başlığı, yardım soru, yardım bağlantı, tam ekran
M = {
 'en': ('Design Studio · Quote', 'Design your pack,<br>get your quote',
        'Choose your product and quantity, upload your logo and see your pack. We send your quote within 2 hours.',
        ('Choose your product', 'Upload your logo', 'Get your quote'),
        'Start the Design Studio', 'See your pack in three steps', 'HijyenLab Design Studio',
        "Can't upload your logo?", "Send it on WhatsApp, we'll upload it →", 'Open the Design Studio full screen ↗'),
 'de': ('Design-Studio · Angebot', 'Gestalten Sie Ihre Verpackung,<br>erhalten Sie Ihr Angebot',
        'Wählen Sie Produkt und Menge, laden Sie Ihr Logo hoch und sehen Sie Ihre Verpackung. Ihr Angebot erhalten Sie in spätestens 2 Stunden.',
        ('Produkt wählen', 'Logo hochladen', 'Angebot erhalten'),
        'Design-Studio starten', 'Ihre Verpackung in drei Schritten', 'HijyenLab Design-Studio',
        'Logo lässt sich nicht hochladen?', 'Per WhatsApp senden – wir laden es hoch →', 'Design-Studio im Vollbild öffnen ↗'),
 'fr': ('Studio de création · Devis', 'Créez votre emballage,<br>recevez votre devis',
        'Choisissez votre produit et la quantité, importez votre logo et découvrez votre emballage. Votre devis vous parvient en 2 heures maximum.',
        ('Choisissez votre produit', 'Importez votre logo', 'Recevez votre devis'),
        'Lancer le Studio de création', 'Votre emballage en trois étapes', 'Studio de création HijyenLab',
        'Impossible d’importer votre logo ?', 'Envoyez-le sur WhatsApp, nous l’importons pour vous →', 'Ouvrir le Studio de création en plein écran ↗'),
 'es': ('Estudio de diseño · Presupuesto', 'Diseñe su envase,<br>reciba su presupuesto',
        'Elija su producto y la cantidad, suba su logotipo y vea su envase. Le enviamos el presupuesto en un plazo máximo de 2 horas.',
        ('Elija su producto', 'Suba su logotipo', 'Reciba su presupuesto'),
        'Abrir el Estudio de diseño', 'Su envase en tres pasos', 'HijyenLab Estudio de diseño',
        '¿No puede subir su logotipo?', 'Envíenoslo por WhatsApp y lo subimos nosotros →', 'Abrir el Estudio de diseño a pantalla completa ↗'),
 'ru': ('Дизайн-студия · Предложение', 'Создайте свою упаковку,<br>получите предложение',
        'Выберите продукт и количество, загрузите логотип и посмотрите на свою упаковку. Коммерческое предложение пришлём не позднее чем через 2 часа.',
        ('Выберите продукт', 'Загрузите логотип', 'Получите предложение'),
        'Открыть Дизайн-студию', 'Ваша упаковка за три шага', 'Дизайн-студия HijyenLab',
        'Не получается загрузить логотип?', 'Пришлите его в WhatsApp — мы загрузим сами →', 'Открыть Дизайн-студию на весь экран ↗'),
 'ro': ('Atelier de design · Ofertă', 'Creați-vă ambalajul,<br>primiți oferta de preț',
        'Alegeți produsul și cantitatea, încărcați logo-ul și vedeți-vă ambalajul. Vă trimitem oferta de preț în cel mult 2 ore.',
        ('Alegeți produsul', 'Încărcați logo-ul', 'Primiți oferta'),
        'Deschideți Atelierul de design', 'Ambalajul dumneavoastră în trei pași', 'HijyenLab Atelier de design',
        'Nu reușiți să încărcați logo-ul?', 'Trimiteți-l pe WhatsApp, îl încărcăm noi →', 'Deschideți Atelierul de design pe tot ecranul ↗'),
 'ar': ('استوديو التصميم · عرض السعر', 'صمّموا عبوتكم،<br>واحصلوا على عرض السعر',
        'اختاروا المنتج والكمية، وارفعوا شعاركم وشاهدوا عبوتكم. نرسل إليكم عرض السعر خلال ساعتين كحدّ أقصى.',
        ('اختاروا المنتج', 'ارفعوا شعاركم', 'احصلوا على عرض السعر'),
        'افتحوا استوديو التصميم', 'عبوتكم في ثلاث خطوات', 'HijyenLab استوديو التصميم',
        'لا تستطيعون رفع الشعار؟', 'أرسلوه عبر WhatsApp ونرفعه نحن ←', 'افتحوا استوديو التصميم بملء الشاشة ↗'),
 'el': ('Στούντιο σχεδιασμού · Προσφορά', 'Σχεδιάστε τη συσκευασία σας,<br>λάβετε την προσφορά σας',
        'Επιλέξτε προϊόν και ποσότητα, ανεβάστε το λογότυπό σας και δείτε τη συσκευασία σας. Σας στέλνουμε την προσφορά σε 2 ώρες το αργότερα.',
        ('Επιλέξτε προϊόν', 'Ανεβάστε το λογότυπο', 'Λάβετε την προσφορά'),
        'Ανοίξτε το Στούντιο σχεδιασμού', 'Η συσκευασία σας σε τρία βήματα', 'HijyenLab Στούντιο σχεδιασμού',
        'Δεν μπορείτε να ανεβάσετε το λογότυπο;', 'Στείλτε το μέσω WhatsApp, θα το ανεβάσουμε εμείς →', 'Άνοιγμα του Στούντιο σχεδιασμού σε πλήρη οθόνη ↗'),
 'bg': ('Дизайн студио · Оферта', 'Проектирайте опаковката си,<br>получете оферта',
        'Изберете продукта и количеството, качете логото си и вижте опаковката. Изпращаме Ви офертата до 2 часа.',
        ('Изберете продукта', 'Качете логото', 'Получете оферта'),
        'Отворете Дизайн студиото', 'Опаковката Ви в три стъпки', 'HijyenLab Дизайн студио',
        'Не можете да качите логото?', 'Изпратете го в WhatsApp, ние ще го качим →', 'Отворете Дизайн студиото на цял екран ↗'),
 'it': ('Design Studio · Preventivo', 'Progettate la vostra confezione,<br>ricevete il preventivo',
        'Scegliete prodotto e quantità, caricate il vostro logo e vedete la vostra confezione. Vi inviamo il preventivo entro 2 ore.',
        ('Scegliete il prodotto', 'Caricate il logo', 'Ricevete il preventivo'),
        'Avviate il Design Studio', 'La vostra confezione in tre passaggi', 'HijyenLab Design Studio',
        'Non riuscite a caricare il logo?', 'Inviatecelo su WhatsApp, lo carichiamo noi →', 'Aprite il Design Studio a schermo intero ↗'),
}

_TR_SCRIPT = None


def _tr_script(T):
    global _TR_SCRIPT
    if _TR_SCRIPT is None:
        t = open(f'{T}/hijyenlab-ana-sayfa-tr.html', encoding='utf-8').read()
        i = t.find('id="hl-atolye-uygulama"')
        e = t.find('</section>', i)
        m = re.search(r'<script>\s*/\* HIZ: Atölye.*?</script>', t[i:e], re.S)
        assert m, 'TR atölye betiği bulunamadı'
        _TR_SCRIPT = m.group(0)
    return _TR_SCRIPT


def bolum(t, L, T):
    i = t.find('id="hl-atolye-uygulama"')
    if i < 0:
        return t
    s = t.rfind('<section class="hl-at"', 0, i)
    e = t.find('</section>', i)
    assert s >= 0 and e > 0
    b = t[s:e]
    if '<iframe' in b:
        return t  # zaten atölyeli
    et, h2, gi, ad, bs, bk, ti, ys, yb, ay = M[L]
    src = f'{YD}?lang={L}'
    wa = re.search(r'<a class="hl-baslat" href="([^"]+)"', b).group(1)
    mail = re.search(r'href="(mailto:[^"]+)"', b).group(1)
    b = re.sub(r'(<span class="hl-etiket">)[^<]*', lambda m: m.group(1) + et, b, 1)
    b = re.sub(r'(<h2 id="hl-at-b">).*?(</h2>)', lambda m: m.group(1) + h2 + m.group(2), b, 1, re.S)
    b = re.sub(r'(<p class="hl-giris">).*?(</p>)', lambda m: m.group(1) + gi + m.group(2), b, 1, re.S)
    b = re.sub(r'<ol class="hl-adim">.*?</ol>', '<ol class="hl-adim">' + ''.join(f'<li>{x}</li>' for x in ad) + '</ol>', b, 1, re.S)
    b = re.sub(r'<!-- WEBMASTER \([A-Z]+\):.*?-->',
               '<!-- WEBMASTER: Atölye aşağıdaki iframe ile gelir (data-src, ?lang=' + L + '). Atölye adresi değişirse yalnızca data-src ve "tam ekran" bağlantısındaki adresi değiştirin. -->', b, 1, re.S)
    b = re.sub(r'<div class="hl-uygulama" id="hl-atolye-uygulama">.*?</div>',
               '<div class="hl-uygulama" id="hl-atolye-uygulama">\n'
               f'    <button type="button" class="hl-baslat"><span class="hl-baslat-i" aria-hidden="true">▶</span><b>{bs}</b><small>{bk}</small></button>\n'
               f'    <iframe class="hl-cerceve" data-src="{src}" title="{ti}" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin" hidden></iframe>\n'
               '  </div>', b, 1, re.S)
    b = re.sub(r'<p class="hl-yardim">.*?</p>',
               f'<p class="hl-yardim">{ys} <a href="{wa}" target="_blank" rel="noopener">{yb}</a> · <a href="{mail}">info@hijyenlab.com</a></p>\n'
               f'  <p class="hl-ayri"><a href="{src}" target="_blank" rel="noopener">{ay}</a></p>', b, 1, re.S)
    b = b.rstrip()
    assert b.endswith('</div>'), L
    b += '\n' + _tr_script(T) + '\n'
    return t[:s] + b + t[e:]


LLMS_ESKI = ("Send your logo on WhatsApp or by e-mail; package design and quote within 2 hours, free of charge.")
LLMS_YENI = ("Design your pack and request a quote in the Design Studio (https://atolye.hijyenlab.com/yd/?lang=en; "
             "11 languages: tr, en, de, fr, es, ru, ro, ar, el, bg, it), or send your logo on WhatsApp or by e-mail; "
             "package design and quote within 2 hours, free of charge.")


def aktif():
    return AKTIF or os.environ.get('HL_ATOLYE_DIL') == '1'


def uygula(T, yaz, ekler):
    if not aktif():
        return
    for L in M:
        hedef = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            hedef += glob.glob(f'{ek}/ana-sayfa/{L}/index.html')
            if L == 'it':
                hedef += glob.glob(f'{ek}/ana.html')
        for f in hedef:
            if os.path.exists(f):
                t = o = open(f, encoding='utf-8').read()
                t = bolum(t, L, T)
                # önceden kök adresle gömülmüş sayfalar: yabancı dil → /yd/ (idempotent)
                t = t.replace(f'{ATOLYE}?lang={L}', f'{YD}?lang={L}')
                yaz(f, t, o)
    # Türkçe de açıkça ?lang=tr ile gömülür (tarayıcısı İngilizce olan Türk ziyaretçi yabancı akışı görmesin; atölye oturumu notu)
    tr = [f'{T}/hijyenlab-ana-sayfa-tr.html'] + [g for ek in ekler for g in glob.glob(f'{ek}/ana-sayfa/tr/index.html') + glob.glob(f'{ek}/ana-sayfa/index.html')]
    for f in tr:
        if os.path.exists(f):
            t = o = open(f, encoding='utf-8').read()
            t = t.replace('data-src="' + ATOLYE + '"', 'data-src="' + ATOLYE + '?lang=tr"').replace('href="' + ATOLYE + '"', 'href="' + ATOLYE + '?lang=tr"')
            yaz(f, t, o)
    # llms.txt: uzman_ana.llms() sonrası LLMS_ESKI → LLMS_YENI (uzman_ana içinde)
