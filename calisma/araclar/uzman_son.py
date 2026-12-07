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
