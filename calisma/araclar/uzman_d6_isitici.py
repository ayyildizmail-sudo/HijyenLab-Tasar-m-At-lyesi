"""Isıtıcı BM41 ürün sayfası: havluyla birlikte alımda %10 indirim cümlesi (11.12.2026, kullanıcı onaylı).

Fiyat yazılmaz (fiyatlar atölyede). Cümle sayfanın sonundaki "bilgi alın" bandının açıklamasının altına eklenir.
Birden çok kez çalıştırmak güvenlidir.
"""
import glob
import os
import re

AKTIF = True

CUMLE = {
    'tr': 'Islak havluyla birlikte alırsanız ısıtıcıda %10 indirim yapıyoruz.',
    'en': 'Order the warmer together with your wet towels and get 10% off the warmer.',
    'de': 'Zusammen mit Ihren Erfrischungstüchern bestellt, erhalten Sie 10 % Rabatt auf den Wärmer.',
    'fr': 'Commandé avec vos serviettes humides, le réchauffeur bénéficie de 10 % de remise.',
    'es': 'Si lo pide junto con sus toallas húmedas, le hacemos un 10 % de descuento en el calentador.',
    'ru': 'При заказе вместе с влажными полотенцами — скидка 10 % на нагреватель.',
    'ro': 'Dacă îl comandați împreună cu șervețelele umede, primiți 10% reducere la încălzitor.',
    'ar': 'عند طلب جهاز التسخين مع المناشف المبللة تحصلون على خصم 10% على الجهاز.',
    'el': 'Αν το παραγγείλετε μαζί με τις υγρές πετσέτες σας, έχετε έκπτωση 10% στον θερμαντήρα.',
    'bg': 'При поръчка заедно с мокрите кърпи получавате 10% отстъпка за нагревателя.',
    'it': 'Ordinandolo insieme alle salviette, avete uno sconto del 10% sul riscaldatore.',
}

# 'Isıtıcıyı sorun' (WhatsApp) düğmeleri atölyenin ısıtıcı ekranına gider (atölyede BM41, 11.12.2026)
FIYAT = {
    'tr': 'Fiyat alın', 'en': 'Request a price', 'de': 'Preis anfragen', 'fr': 'Demander un prix',
    'es': 'Solicitar precio', 'ru': 'Запросить цену', 'ro': 'Cereți prețul', 'ar': 'اطلبوا السعر',
    'el': 'Ζητήστε τιμή', 'bg': 'Поискайте цена', 'it': 'Richiedi il prezzo',
}
SOR = re.compile(r'<a class="btn a" href="https://wa\.me/[^"]*BM41[^"]*" target="_blank" rel="noopener">[^<]*</a>')


def atolye_adres(L, it_on):
    if it_on:
        return 'ana.html?urun=BM41#hl-atolye-uygulama'
    return ('/' if L == 'tr' else f'/{L}/') + '?urun=BM41#hl-atolye-uygulama'


KAL = re.compile(r'<p class="hl-isitici-indirim">.*?</p>', re.S)
BANT = re.compile(r'(<div class="bant"><div><h2>[^<]*</h2><p>[^<]*</p>)')
STIL = ('<style id="hl-isitici-indirim">.bant .hl-isitici-indirim{margin:8px 0 0;font-weight:700}</style>')


MODEL = 'RTD-23A'  # kullanıcı kararı 11.12.2026: başlık ve teknik tabloda 'BM41 (RTD-23A)'


def model_kodu(t, L):
    if MODEL in t:
        return t
    ad = f'<bdi dir="ltr">BM41 ({MODEL})</bdi>' if L == 'ar' else f'BM41 ({MODEL})'
    t = re.sub(r'(<h1>[^<]*?)BM41', lambda m: m.group(1) + ad, t, count=1)
    return t.replace('<td>BM41</td>', f'<td>{ad}</td>', 1)


def isle(t, L, it_on=False):
    t = model_kodu(t, L)
    t = SOR.sub(f'<a class="btn a" href="{atolye_adres(L, it_on)}">{FIYAT[L]}</a>', t)
    t = KAL.sub('', t)
    t = t.replace(STIL, '')
    m = list(BANT.finditer(t))
    if not m:
        return t
    m = m[-1]
    ek = f'<p class="hl-isitici-indirim">{CUMLE[L]}</p>'
    return t[:m.end()] + STIL + ek + t[m.end():]


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    fs = []
    for L in CUMLE:
        fs += [(f, L) for f in glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-isitici-{L}.html')]
    for ek in ekler:
        fs += [(f, 'it*') for f in glob.glob(f'{ek}/hijyenlab-isitici-it.html')]
    for f, L in fs:
        o = open(f, encoding='utf-8').read()
        yaz(f, isle(o, L.rstrip('*'), L.endswith('*')), o)
