# -*- coding: utf-8 -*-
"""Kapak için dil katmanı: metinler (11 dil) ve sitenin yazı tipleriyle çok alfabeli yazı.
Latin diller: Blinker. Rusça/Yunanca/Bulgarca: Commissioner (sitedeki gibi). Arapça: Noto Sans Arabic, sağdan sola."""
import os
from PIL import ImageFont
from fontTools.ttLib import TTFont

DIL = os.environ.get('HL_DIL', 'tr')
YON = os.environ.get('HL_YON', 'rtl' if DIL == 'ar' else 'ltr')   # Arapçada adım dizilişi
RTL = YON == 'rtl'
K = os.path.dirname(os.path.abspath(__file__)) + '/'

METIN = {
    'tr': dict(adim=['Ürünü seçin', 'Logonuzu yükleyin', 'Fiyatı görün'], urun=['Rulo', 'Katlı', 'Islak mendil', 'Oshibori'],
               hazir='Teklif hazır', logonuz='Logonuz burada'),
    'en': dict(adim=['Choose a product', 'Upload your logo', 'Get your quote'], urun=['Rolled', 'Folded', 'Wet wipe', 'Oshibori'],
               hazir='Quote ready', logonuz='Your logo here'),
    'de': dict(adim=['Produkt wählen', 'Logo hochladen', 'Angebot erhalten'], urun=['Gerollt', 'Gefaltet', 'Erfrischungstuch', 'Oshibori'],
               hazir='Angebot bereit', logonuz='Ihr Logo hier'),
    'fr': dict(adim=['Choisissez le produit', 'Importez votre logo', 'Recevez votre devis'], urun=['Rouleau', 'Pliée', 'Lingette', 'Oshibori'],
               hazir='Devis prêt', logonuz='Votre logo ici'),
    'es': dict(adim=['Elija el producto', 'Suba su logotipo', 'Pida presupuesto'], urun=['Enrollada', 'Plegada', 'Toallita', 'Oshibori'],
               hazir='Presupuesto listo', logonuz='Su logotipo aquí'),
    'it': dict(adim=['Scegliete il prodotto', 'Caricate il logo', 'Ricevete il preventivo'], urun=['Arrotolata', 'Piegata', 'Salviettina', 'Oshibori'],
               hazir='Preventivo pronto', logonuz='Il vostro logo qui'),
    'ro': dict(adim=['Alegeți produsul', 'Încărcați logo-ul', 'Primiți oferta'], urun=['Rulou', 'Pliat', 'Șervețel', 'Oshibori'],
               hazir='Ofertă gata', logonuz='Logo-ul dvs. aici'),
    'ru': dict(adim=['Выберите изделие', 'Загрузите логотип', 'Получите расчёт'], urun=['Свёрнутое', 'Сложенное', 'Салфетка', 'Осибори'],
               hazir='Предложение готово', logonuz='Ваш логотип здесь'),
    'bg': dict(adim=['Изберете продукт', 'Качете логото', 'Получете оферта'], urun=['Навита', 'Сгъната', 'Кърпичка', 'Ошибори'],
               hazir='Офертата е готова', logonuz='Вашето лого тук'),
    'el': dict(adim=['Επιλέξτε προϊόν', 'Ανεβάστε λογότυπο', 'Λάβετε προσφορά'], urun=['Τυλιγμένη', 'Διπλωμένη', 'Μαντηλάκι', 'Οσιμπόρι'],
               hazir='Προσφορά έτοιμη', logonuz='Το λογότυπό σας εδώ'),
    'ar': dict(adim=['اختاروا المنتج', 'حمّلوا شعاركم', 'اطلبوا عرض سعر'], urun=['ملفوفة', 'مطوية', 'منديل مبلل', 'Oshibori'],
               hazir='العرض جاهز', logonuz='شعاركم هنا'),
}
M = METIN[DIL]

_CM, _FC = {}, {}


def _cmap(ad):
    if ad not in _CM:
        _CM[ad] = set(TTFont(K + ad + '.ttf').getBestCmap())
    return _CM[ad]


def _font(ad, px, w):
    k = (ad, px, w)
    if k not in _FC:
        f = ImageFont.truetype(K + ad + '.ttf', int(round(px)))
        if ad.startswith('commissioner'):
            f.set_variation_by_axes([w])
        _FC[k] = f
    return _FC[k]


class Yazi:
    def __init__(self, px, w):
        self.px, self.w = px, w
        if DIL in ('ru', 'bg', 'el'):
            self.liste = ['commissioner-latin', 'commissioner-latin-ext', 'commissioner-cyrillic', 'commissioner-cyrillic-ext', 'commissioner-greek']
        else:
            b = 'blinker-%d' % (700 if w >= 700 else 600)
            self.liste = [b + '-latin', b + '-latin-ext']
        self.ar = 'noto-sans-arabic-600'
        self.taban = _font('blinker-700-latin', px, 700).getmetrics()[0]

    def parcalar(self, metin):
        if any('\u0600' <= c <= '\u06ff' for c in metin):
            return [(_font(self.ar, self.px * .92, 600), metin, 'rtl')]
        out = []
        for c in metin:
            ad = next((a for a in self.liste if ord(c) in _cmap(a)), self.liste[0])
            f = _font(ad, self.px, self.w)
            if out and out[-1][0] is f:
                out[-1] = (f, out[-1][1] + c, None)
            else:
                out.append((f, c, None))
        return out


def F(px, ad='blinker-700-latin'):
    return Yazi(px, 600 if '600' in ad else 700)


def uzunluk(metin, f):
    return sum(fo.getlength(t, direction=y) if y else fo.getlength(t) for fo, t, y in f.parcalar(metin))


def yaz(d, xy, metin, f, renk):
    x, y = xy
    for fo, t, yon in f.parcalar(metin):
        if yon:
            d.text((x, y + f.taban), t, font=fo, fill=renk, anchor='ls', direction=yon)
            x += fo.getlength(t, direction=yon)
        else:
            d.text((x, y + f.taban), t, font=fo, fill=renk, anchor='ls')
            x += fo.getlength(t)
    return x


def ortala_yaz(d, cx, y, metin, f, renk):
    yaz(d, (cx - uzunluk(metin, f) / 2, y), metin, f, renk)


def sigdir(metin, px, genislik, ad='blinker-700-latin', alt=20):
    """Metni verilen genişliğe sığana kadar küçültür; yazı tipi ve piksel boyunu döndürür."""
    while px > alt and uzunluk(metin, F(px, ad)) > genislik:
        px -= 1
    return F(px, ad), px
