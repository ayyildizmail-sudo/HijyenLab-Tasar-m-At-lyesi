# -*- coding: utf-8 -*-
"""Yabanci dil gorsellerine o dilin kendi kelimeleriyle SEO dosya adi.

Turkce adli dosya (or. de-logolu-rulo-islak-havlu-25x30.webp) ->
dile ozgu ad (or. de-gerolltes-feuchttuch-mit-logo-25x30.webp).
Rusca, Yunanca, Bulgarca Latin harfle (transliterasyon); Arapca icin
Ingilizce kelimeler (Arapca Latin harfle aranmaz, Arapca harf ise
sunucularda bozuk adrese donusebilir).
"""
import re

DILLER = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']

# ornek: logoR = logolu rulo islak havlu, Rpack = rulo islak havlu paketi
V = {
 'en': dict(rec='recyclable-wet-towel-pack', design='wet-towel-packaging-design',
   heater='hot-towel-warmer', Mpack='wet-wipe-pack', Fpack='folded-wet-towel-pack',
   Rpack='rolled-wet-towel-pack', Opack='oshibori-pack', size='actual-size',
   logoW='custom-printed-wet-towel-pack', refW='custom-wet-towel-client',
   logoM='custom-printed-wet-wipe', logoF='custom-printed-folded-wet-towel',
   logoO='custom-printed-oshibori', logoOC='custom-printed-oshibori-cotton-hot-towel',
   logoR='custom-printed-rolled-wet-towel', wc='white-and-coloured', cb='coloured-background',
   hotel='hotel-wet-towel-with-logo', W='wet-towel', colW='colour-printed-wet-towel-pack',
   lamW='laminated-printed-wet-towel-pack', sample='free-sample',
   sM='wet-wipe', sF='folded-wet-towel', sO='oshibori', sR='rolled-wet-towel'),
 'de': dict(rec='recycelbare-feuchttuch-verpackung', design='feuchttuch-verpackungsdesign',
   heater='heisstuchwaermer', Mpack='erfrischungstuch-paeckchen', Fpack='gefaltetes-feuchttuch-paeckchen',
   Rpack='gerolltes-feuchttuch-paeckchen', Opack='oshibori-paeckchen', size='originalgroesse',
   logoW='bedrucktes-feuchttuch-mit-logo', refW='feuchttuch-mit-logo-referenz',
   logoM='erfrischungstuch-mit-logo', logoF='gefaltetes-feuchttuch-mit-logo',
   logoO='oshibori-mit-logo', logoOC='oshibori-baumwolltuch-mit-logo',
   logoR='gerolltes-feuchttuch-mit-logo', wc='weiss-und-farbig', cb='farbiger-hintergrund',
   hotel='hotel-feuchttuch-mit-logo', W='feuchttuch', colW='farbig-bedrucktes-feuchttuch',
   lamW='laminiertes-feuchttuch-paeckchen', sample='kostenloses-muster',
   sM='erfrischungstuch', sF='gefaltetes-feuchttuch', sO='oshibori', sR='gerolltes-feuchttuch'),
 'fr': dict(rec='serviette-humide-emballage-recyclable', design='conception-emballage-serviette-humide',
   heater='rechauffeur-serviettes-chaudes', Mpack='sachet-lingette-humide', Fpack='sachet-serviette-humide-pliee',
   Rpack='sachet-serviette-humide-roulee', Opack='sachet-oshibori', size='taille-reelle',
   logoW='serviette-humide-personnalisee', refW='serviette-humide-personnalisee-reference',
   logoM='lingette-humide-personnalisee', logoF='serviette-humide-pliee-personnalisee',
   logoO='oshibori-personnalisee', logoOC='oshibori-serviette-coton-personnalisee',
   logoR='serviette-humide-roulee-personnalisee', wc='blanc-et-couleur', cb='fond-colore',
   hotel='serviette-humide-hotel-avec-logo', W='serviette-humide', colW='serviette-humide-imprimee-couleur',
   lamW='sachet-serviette-humide-pellicule', sample='echantillon-gratuit',
   sM='lingette-humide', sF='serviette-humide-pliee', sO='oshibori', sR='serviette-humide-roulee'),
 'es': dict(rec='toalla-humeda-envase-reciclable', design='diseno-envase-toalla-humeda',
   heater='calentador-toallas-humedas', Mpack='sobre-toallita-humeda', Fpack='paquete-toalla-humeda-plegada',
   Rpack='paquete-toalla-humeda-enrollada', Opack='paquete-oshibori', size='tamano-real',
   logoW='toalla-humeda-con-logo', refW='toalla-humeda-con-logo-referencia',
   logoM='toallita-humeda-con-logo', logoF='toalla-humeda-plegada-con-logo',
   logoO='oshibori-con-logo', logoOC='oshibori-toalla-algodon-con-logo',
   logoR='toalla-humeda-enrollada-con-logo', wc='blanco-y-color', cb='fondo-de-color',
   hotel='toalla-humeda-hotel-con-logo', W='toalla-humeda', colW='toalla-humeda-impresa-a-color',
   lamW='paquete-toalla-humeda-laminado', sample='muestra-gratis',
   sM='toallita-humeda', sF='toalla-humeda-plegada', sO='oshibori', sR='toalla-humeda-enrollada'),
 'ru': dict(rec='vlazhnoe-polotentse-pererabatyvaemaya-upakovka', design='dizain-upakovki-vlazhnogo-polotentsa',
   heater='nagrevatel-vlazhnykh-polotenets', Mpack='upakovka-vlazhnoi-salfetki', Fpack='upakovka-slozhennogo-vlazhnogo-polotentsa',
   Rpack='upakovka-svernutogo-vlazhnogo-polotentsa', Opack='upakovka-oshibori', size='realnyi-razmer',
   logoW='vlazhnoe-polotentse-s-logotipom', refW='vlazhnoe-polotentse-s-logotipom-klient',
   logoM='vlazhnaya-salfetka-s-logotipom', logoF='slozhennoe-vlazhnoe-polotentse-s-logotipom',
   logoO='oshibori-s-logotipom', logoOC='oshibori-khlopkovoe-polotentse-s-logotipom',
   logoR='svernutoe-vlazhnoe-polotentse-s-logotipom', wc='beloe-i-tsvetnoe', cb='tsvetnoi-fon',
   hotel='vlazhnoe-polotentse-dlya-otelya-s-logotipom', W='vlazhnoe-polotentse', colW='vlazhnoe-polotentse-tsvetnaya-pechat',
   lamW='laminirovannaya-upakovka-vlazhnogo-polotentsa', sample='besplatnyi-obrazets',
   sM='vlazhnaya-salfetka', sF='slozhennoe-vlazhnoe-polotentse', sO='oshibori', sR='svernutoe-vlazhnoe-polotentse'),
 'ro': dict(rec='servetel-umed-ambalaj-reciclabil', design='design-ambalaj-servetel-umed',
   heater='incalzitor-servetele-umede', Mpack='plic-servetel-umed', Fpack='pachet-servetel-umed-pliat',
   Rpack='pachet-servetel-umed-rulat', Opack='pachet-oshibori', size='marime-reala',
   logoW='servetel-umed-cu-logo', refW='servetel-umed-cu-logo-referinta',
   logoM='servetel-umed-in-plic-cu-logo', logoF='servetel-umed-pliat-cu-logo',
   logoO='oshibori-cu-logo', logoOC='oshibori-prosop-bumbac-cu-logo',
   logoR='servetel-umed-rulat-cu-logo', wc='alb-si-colorat', cb='fundal-colorat',
   hotel='servetel-umed-hotel-cu-logo', W='servetel-umed', colW='servetel-umed-imprimat-color',
   lamW='pachet-servetel-umed-laminat', sample='mostra-gratuita',
   sM='servetel-umed-in-plic', sF='servetel-umed-pliat', sO='oshibori', sR='servetel-umed-rulat'),
 'el': dict(rec='ygri-petseta-anakyklosimi-syskevasia', design='schediasmos-syskevasias-ygris-petsetas',
   heater='thermantiras-ygron-petseton', Mpack='paketo-ygrou-mantiliou', Fpack='paketo-diplomenis-ygris-petsetas',
   Rpack='paketo-tyligmenis-ygris-petsetas', Opack='paketo-oshibori', size='pragmatiko-megethos',
   logoW='ygri-petseta-me-logotypo', refW='ygri-petseta-me-logotypo-pelatis',
   logoM='ygro-mantili-me-logotypo', logoF='diplomeni-ygri-petseta-me-logotypo',
   logoO='oshibori-me-logotypo', logoOC='oshibori-vamvakeri-petseta-me-logotypo',
   logoR='tyligmeni-ygri-petseta-me-logotypo', wc='lefki-kai-chromatisti', cb='chromatisto-fonto',
   hotel='ygri-petseta-xenodocheiou-me-logotypo', W='ygri-petseta', colW='egchromi-typomeni-ygri-petseta',
   lamW='plastikopoiimeno-paketo-ygris-petsetas', sample='dorean-deigma',
   sM='ygro-mantili', sF='diplomeni-ygri-petseta', sO='oshibori', sR='tyligmeni-ygri-petseta'),
 'bg': dict(rec='mokra-karpa-retsiklirueme-opakovka', design='dizayn-na-opakovka-za-mokri-karpi',
   heater='nagrevatel-za-mokri-karpi', Mpack='paketche-mokra-karpichka', Fpack='paketche-sganata-mokra-karpa',
   Rpack='paketche-navita-mokra-karpa', Opack='paketche-oshibori', size='realen-razmer',
   logoW='mokra-karpa-s-logo', refW='mokra-karpa-s-logo-referentsiya',
   logoM='mokra-karpichka-s-logo', logoF='sganata-mokra-karpa-s-logo',
   logoO='oshibori-s-logo', logoOC='oshibori-pamuchna-karpa-s-logo',
   logoR='navita-mokra-karpa-s-logo', wc='byala-i-tsvetna', cb='tsveten-fon',
   hotel='mokra-karpa-za-hotel-s-logo', W='mokra-karpa', colW='tsvetno-otpechatana-mokra-karpa',
   lamW='laminirana-opakovka-mokra-karpa', sample='bezplatna-mostra',
   sM='mokra-karpichka', sF='sganata-mokra-karpa', sO='oshibori', sR='navita-mokra-karpa'),
 'it': dict(rec='salvietta-rinfrescante-confezione-riciclabile', design='progettazione-confezione-salviette-rinfrescanti',
   heater='riscaldatore-salviette', Mpack='confezione-salviettina-umidificata', Fpack='confezione-salvietta-rinfrescante-piegata',
   Rpack='confezione-salvietta-rinfrescante-arrotolata', Opack='confezione-oshibori', size='dimensione-reale',
   logoW='salvietta-rinfrescante-personalizzata', refW='salvietta-rinfrescante-personalizzata-referenza',
   logoM='salviettina-umidificata-personalizzata', logoF='salvietta-rinfrescante-piegata-personalizzata',
   logoO='oshibori-personalizzato', logoOC='oshibori-salvietta-cotone-personalizzata',
   logoR='salvietta-rinfrescante-arrotolata-personalizzata', wc='bianco-e-colorato', cb='fondo-colorato',
   hotel='salvietta-rinfrescante-hotel-personalizzata', W='salvietta-rinfrescante', colW='salvietta-rinfrescante-stampata-a-colori',
   lamW='confezione-salvietta-rinfrescante-laminata', sample='campione-gratuito',
   sM='salviettina-umidificata', sF='salvietta-rinfrescante-piegata', sO='oshibori', sR='salvietta-rinfrescante-arrotolata'),
}
V['ar'] = V['en']

# Turkce kok -> sablon. {x} sozluk anahtari; sabit parcalar (bm41, 25x30, referans adi) aynen kalir.
KOK = {
 'geri-donusturulebilir-islak-havlu-paketi': '{rec}',
 'islak-havlu-ambalaj-tasarimi': '{design}',
 'islak-havlu-isiticisi-bm41': '{heater}-bm41',
 'islak-mendil-paketi': '{Mpack}',
 'katli-islak-havlu-paketi': '{Fpack}',
 'rulo-islak-havlu-paketi': '{Rpack}',
 'oshibori-paketi': '{Opack}',
 'logolu-islak-havlu-paketi-ep': '{logoW}-ep',
 'logolu-islak-havlu-paketi-hilton': '{logoW}-hilton',
 'logolu-islak-havlu-paketi-ibb': '{logoW}-ibb',
 'logolu-islak-havlu-paketi-valilik': '{logoW}-istanbul-valiligi',
 'logolu-islak-havlu-referans-ep': '{refW}-ep',
 'logolu-islak-havlu-referans-ibb': '{refW}-ibb',
 'logolu-islak-havlu-referans-istanbul-valiligi': '{refW}-istanbul-valiligi',
 'logolu-islak-mendil-7x12': '{logoM}-7x12',
 'logolu-islak-mendil': '{logoM}',
 'logolu-katli-islak-havlu-20x25': '{logoF}-20x25',
 'logolu-katli-islak-havlu': '{logoF}',
 'logolu-oshibori-beyaz-renkli': '{logoO}-{wc}',
 'logolu-oshibori-renkli-zemin': '{logoO}-{cb}',
 'logolu-oshibori-pamuklu-islak-havlu': '{logoOC}',
 'logolu-oshibori': '{logoO}',
 'logolu-rulo-islak-havlu-25x30': '{logoR}-25x30',
 'logolu-rulo-islak-havlu-beyaz-renkli': '{logoR}-{wc}',
 'logolu-rulo-islak-havlu': '{logoR}',
 'otel-logolu-islak-havlu-800': '{hotel}-800',
 'otel-logolu-islak-havlu-1200': '{hotel}-1200',
 'pantone-2027-aqua-splash-islak-havlu-25x30': 'pantone-2027-aqua-splash-{W}-25x30',
 'renkli-baskili-islak-havlu-paketi': '{colW}',
 'selefonlu-baskili-islak-havlu-paketi': '{lamW}',
 'ucretsiz-numune-islak-mendil': '{sample}-{sM}',
 'ucretsiz-numune-katli-islak-havlu': '{sample}-{sF}',
 'ucretsiz-numune-oshibori': '{sample}-{sO}',
 'ucretsiz-numune-rulo-islak-havlu': '{sample}-{sR}',
}

_AD = re.compile(r'^(' + '|'.join(DILLER) + r')-(.+?)(-olcek)?(-480)?\.(webp|jpg|png)$')


def yeni_ad(dosya):
    """'de-logolu-rulo-islak-havlu-25x30-480.webp' -> yeni ad; eslesmezse None."""
    m = _AD.match(dosya)
    if not m:
        return None
    L, kok, olcek, k480, uz = m.groups()
    if kok not in KOK:
        return None
    s = KOK[kok].format(**V[L])
    if olcek:
        s += '-' + V[L]['size']
    if k480:
        s += '-480'
    return f'{L}-{s}.{uz}'
