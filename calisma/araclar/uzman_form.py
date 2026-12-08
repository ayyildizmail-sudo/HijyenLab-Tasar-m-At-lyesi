# 08.12.2026 · Ana sayfa iletişim formu sadeleştirildi (kullanıcı onayı):
# "İşletme tipi" seçenekleri ve "İlgilendiğiniz ürün" listesi çıkarıldı; formun üstündeki cümle
# "Bilgilerinizi bırakın, sizi arayalım." olarak değişti. Gönderim kodu bu alanlar olmadan da çalışır.
# Birden çok kez çalıştırmak güvenlidir.
import re, glob, os

AKTIF = True
ALT = {
    'tr': ('İşletmenizi ve ilgilendiğiniz ürünü yazın, sizi arayalım.', 'Bilgilerinizi bırakın, sizi arayalım.'),
    'en': ('Tell us about your business and the product you need, and we will get back to you.', 'Leave your details and we will call you.'),
    'de': ('Nennen Sie uns Ihren Betrieb und das gewünschte Produkt – wir melden uns bei Ihnen.', 'Hinterlassen Sie Ihre Kontaktdaten – wir rufen Sie an.'),
    'fr': ('Présentez-nous votre établissement et le produit recherché, nous vous recontactons.', 'Laissez-nous vos coordonnées, nous vous rappelons.'),
    'es': ('Cuéntenos sobre su negocio y el producto que necesita, y nos pondremos en contacto con usted.', 'Déjenos sus datos y le llamaremos.'),
    'ru': ('Расскажите о Вашем бизнесе и нужном продукте — мы свяжемся с Вами.', 'Оставьте свои данные — мы Вам перезвоним.'),
    'ro': ('Spuneți-ne despre afacerea dumneavoastră și produsul de care aveți nevoie, iar noi vă vom contacta.', 'Lăsați-ne datele dumneavoastră și vă sunăm noi.'),
    'ar': ('أخبرونا عن نشاطكم والمنتج الذي تحتاجونه، وسنتواصل معكم.', 'اتركوا بياناتكم وسنتصل بكم.'),
    'el': ('Πείτε μας για την επιχείρησή σας και το προϊόν που χρειάζεστε και θα επικοινωνήσουμε μαζί σας.', 'Αφήστε μας τα στοιχεία σας και θα σας καλέσουμε.'),
    'bg': ('Разкажете ни за Вашия бизнес и продукта, от който се нуждаете, и ще се свържем с Вас.', 'Оставете данните си и ще Ви се обадим.'),
    'it': ('Parlateci della vostra attività e del prodotto che vi serve: vi ricontatteremo.', 'Lasciateci i vostri dati e vi richiameremo.'),
}


def aktif():
    return AKTIF


def isle(t, L):
    t = re.sub(r'\n?[ \t]*<fieldset class="hl-cip">.*?</fieldset>', '', t, flags=re.S)
    t = re.sub(r'\n?[ \t]*<label>[^<]*<select class="hl-urun-sec">.*?</select></label>', '', t, flags=re.S)
    e, y = ALT[L]
    return t.replace(e, y)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in ALT:
        fs = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            fs += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                fs += glob.glob(f'{ek}/ana.html')
        for f in fs:
            if os.path.exists(f):
                o = open(f, encoding='utf-8').read()
                yaz(f, isle(o, L), o)
