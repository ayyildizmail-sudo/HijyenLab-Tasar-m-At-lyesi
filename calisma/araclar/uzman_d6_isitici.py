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

KAL = re.compile(r'<p class="hl-isitici-indirim">.*?</p>', re.S)
BANT = re.compile(r'(<div class="bant"><div><h2>[^<]*</h2><p>[^<]*</p>)')
STIL = ('<style id="hl-isitici-indirim">.bant .hl-isitici-indirim{margin:8px 0 0;font-weight:700}</style>')


def isle(t, L):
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
        fs += [(f, 'it') for f in glob.glob(f'{ek}/hijyenlab-isitici-it.html')]
    for f, L in fs:
        o = open(f, encoding='utf-8').read()
        yaz(f, isle(o, L), o)
