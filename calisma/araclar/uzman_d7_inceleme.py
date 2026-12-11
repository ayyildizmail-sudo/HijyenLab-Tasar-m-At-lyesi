"""Üç Claude modelinin incelemesinden kullanıcının onayladığı site düzeltmeleri (11.12.2026).

1. Telefonda çerez şeridi ince: yalnız "Çerezler · Aydınlatma metni" satırı ve düğmeler (açıklama metni
   ekran okuyucuda ve "Ayarlar" açılınca görünür). İlk ekrandaki düğmeleri örtmez. 11 dil, RTL dahil.
2. ISO rozetleri: masaüstünde numara (9001:2015 …) dairenin altına, etiketin üstüne yazılır (telefondaki gibi).
3. Google açıklamaları (meta): cümle ortasında "oshibori" küçük harf (Almanca hep büyük, Arapça dokunulmaz).
   Rusça/Bulgarca açıklamalarda ve görsel açıklamalarında (alt) Kiril "осибори/ошибори" yerine sayfa metnindeki
   gibi Latin "oshibori"; "Oshibori (осибори)" türü açıklamalı yazımlar korunur.
4. Bulgarca birimler Kiril: cm → см, g → г, kg → кг, g/m² → г/м² (adresler, dosya adları, stil ve kod hariç).

Arapça sayılar sitede zaten tutarlı (binlik virgül 14,400; ondalık nokta 22.5); değişiklik yok.
Rumence rulo adı sitede "șervețel umed rulat" (yüzlerce yerde aynı); "rulou" kalıntısı yalnız atölyede.
Birden çok kez çalıştırmak güvenlidir.
"""
import glob
import json
import os
import re

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()

# ---------------------------------------------------------------- 1) çerez şeridi (telefon)
CEREZ_ID = 'hl-d7-cerez'
CEREZ = ('<style id="' + CEREZ_ID + '">/* telefonda ince çerez şeridi (inceleme 11.12.2026) */'
         '@media(max-width:600px){'
         'html body .hl-cerez.hl-cerez{left:6px!important;right:6px!important;bottom:6px!important}'
         'html body .hl-cerez .hl-cerez-ic.hl-cerez-ic{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;'
         'padding:8px 10px!important;border-radius:14px!important}'
         'html body .hl-cerez .hl-cerez-b.hl-cerez-b{display:block!important;margin:0!important;font-size:15px!important;line-height:1.3}'
         'html body .hl-cerez .hl-cerez-m.hl-cerez-m{flex:1 1 0;min-width:0;font-size:0!important;line-height:1.3!important;margin:0!important}'
         'html body .hl-cerez .hl-cerez-m.hl-cerez-m a{font-size:14px;padding-block:6px}'
         'html body .hl-cerez .hl-cerez-ayar{flex:1 1 100%;margin-top:8px!important}'
         'html body .hl-cerez .hl-cerez-d.hl-cerez-d{flex:1 1 100%;margin-top:6px!important;gap:6px!important;flex-wrap:nowrap!important}'
         'html body .hl-cerez .hl-cerez-d.hl-cerez-d button{flex:1 1 0!important;min-width:0;min-height:44px;padding:0 6px!important;font-size:14px!important}'
         'html body .hl-cerez .hl-cerez-ic:has(.hl-cerez-ayar:not([hidden])) .hl-cerez-m{flex-basis:100%;font-size:13.5px!important;margin-top:2px!important}'
         'body.hl-cerez-acik{padding-bottom:110px!important}html:has(body.hl-cerez-acik){scroll-padding-bottom:110px!important}'
         '}</style>')
CEREZ_YER = re.compile(r'<div class="hl-cerez" ')


def cerez(t):
    if CEREZ_ID in t or not CEREZ_YER.search(t):
        return t
    return CEREZ_YER.sub(lambda m: CEREZ + m.group(0), t, count=1)


# ---------------------------------------------------------------- 2) ISO rozetleri
ISO_ID = 'hl-d7-iso'
ISO = ('<style id="' + ISO_ID + '">/* ISO numarası dairenin dışına taşmasın: numara etiketin üstünde (inceleme 11.12.2026) */'
       'html body .hl-sr .hl-belgeler li:has(.hl-no) .hl-muhur b small{display:none!important}'
       'html body .hl-sr .hl-belgeler li .hl-no{display:block;font-style:normal;font-weight:700;color:#fff;margin-bottom:2px}'
       '</style>')
ISO_YER = re.compile(r'<ul class="hl-belgeler">')


def iso(t):
    if ISO_ID in t or not ISO_YER.search(t):
        return t
    return ISO_YER.sub(lambda m: ISO + m.group(0), t, count=1)


# ---------------------------------------------------------------- 3) oshibori yazımı (meta açıklamaları)
LAT_ORTA = re.compile(r'(?<=\S\s)(?<![.!?·:]\s)Oshibori\b(?![-‑])')
KIRIL = re.compile(r'(?<!\()\b([Оо])(?:си|ши)бори\b(?!\s*\(Oshibori\))')


def osh(s, L):
    if L in ('de', 'ar'):
        return s
    if L in ('ru', 'bg'):
        s = KIRIL.sub(lambda m: 'Oshibori' if m.group(1) == 'О' else 'oshibori', s)
    s = LAT_ORTA.sub('oshibori', s)
    # cümle başına gelen Kiril dönüşümü büyük kalmalı; ortada kalan büyük harf küçülür
    return s


ETIKET = r'(?:Açıklama|Description|Beschreibung|Descripción|Описание|Descriere|الوصف|Περιγραφή|Descrizione):'


def seo_txt(t, dil_bul):
    """dil_bul(satır_no, satırlar) → o açıklama satırının dili."""
    sat = t.split('\n')
    for i, s in enumerate(sat):
        m = re.match(r'^(\s*' + ETIKET + r'\s+)(.*)$', s)
        if m:
            L = dil_bul(i, sat)
            if L:
                sat[i] = m.group(1) + osh(m.group(2), L)
    return '\n'.join(sat)


def dil_yukari(i, sat):
    for j in range(i, -1, -1):
        m = re.match(r'^([A-Z]{2})\s', sat[j])
        if m and m.group(1).lower() in DILLER:
            return m.group(1).lower()
    return None


ALT_KIRIL = re.compile(r'(\salt=")([^"]*)(")')


def alt_kiril(t, L):
    if L not in ('ru', 'bg'):
        return t
    return ALT_KIRIL.sub(lambda m: m.group(1) + KIRIL.sub(lambda k: 'Oshibori' if k.group(1) == 'О' else 'oshibori', m.group(2)) + m.group(3), t)


def meta_html(t, L):
    """Sayfadaki <meta name=description> ve og:description (önizleme kabuğu)."""
    return re.sub(r'(<meta (?:name="description"|property="og:description") content=")([^"]*)(")',
                  lambda m: m.group(1) + osh(m.group(2), L) + m.group(3), t)


# ---------------------------------------------------------------- 4) Bulgarca birimler
KORU = re.compile(
    r'<style[\s\S]*?</style>|<script(?![^>]*ld\+json)[\s\S]*?</script>|<!--[\s\S]*?-->'
    r'|\s(?:href|src|srcset|data-[\w-]+|id|class|style|action|value|name|for|rel|type|itemprop|lang|hreflang|poster|width|height|viewBox|d)\s*=\s*(?:"[^"]*"|\'[^\']*\')'
    r'|https?://[^\s"\'<>)\]]+|\b[\w-]+\.(?:html|webp|jpg|png|svg|woff2)\b')
BIRIM = [(re.compile(r'(?<=\d)(\s?)g/m²'), r'\1г/м²'),
         (re.compile(r'(?<=\d)(\s?)cm(?![\w/])'), r'\1см'),
         (re.compile(r'(?<=\d)(\s?)kg(?![\w/])'), r'\1кг'),
         (re.compile(r'(?<=\d)(\s)g(?![\w/])'), r'\1г')]


def bg_birim(t):
    def fn(s):
        for r, y in BIRIM:
            s = r.sub(y, s)
        return s
    out, i = [], 0
    for m in KORU.finditer(t):
        out.append(fn(t[i:m.start()]))
        out.append(m.group(0))
        i = m.end()
    out.append(fn(t[i:]))
    return ''.join(out)


# ---------------------------------------------------------------- uygula
def oku(f):
    return open(f, encoding='utf-8').read()


def dil_dosyalari(T, L):
    fs = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
    if L == 'tr':
        fs += glob.glob(f'{T}/hijyenlab-*-bolumu.html') + glob.glob(f'{T}/blog/*.html')
    else:
        fs += glob.glob(f'{T}/{L}/*.html') + glob.glob(f'{T}/blog-diller/{L}/*.html')
    fs += glob.glob(f'{T}/yeni-sayfalar/{L}/*.html')
    return [f for f in fs if os.path.isfile(f)]


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in DILLER:
        for f in dil_dosyalari(T, L):
            t = o = oku(f)
            t = cerez(t)
            t = iso(t)
            t = alt_kiril(t, L)
            if L == 'bg':
                t = bg_birim(t)
            yaz(f, t, o)
    # Google başlık/açıklama kaynakları (eklenti ve önizleme bunları okur)
    for f in [f'{T}/hijyenlab-seo-basliklar.txt', f'{T}/yeni-sayfalar/seo-basliklar-ve-adresler.txt']:
        if os.path.isfile(f):
            t = o = oku(f)
            yaz(f, seo_txt(t, dil_yukari), o)
    for L in DILLER:
        f = f'{T}/blog/seo-basliklar-ve-adresler.txt' if L == 'tr' else f'{T}/blog-diller/{L}/seo-basliklar-ve-adresler.txt'
        if os.path.isfile(f):
            t = o = oku(f)
            t = seo_txt(t, lambda i, s, L=L: L)
            if L == 'bg':
                t = bg_birim(t)
            yaz(f, t, o)
    f = f'{T}/hijyenlab-baslik-kodu.html'
    if os.path.isfile(f):
        t = o = oku(f)
        m = re.search(r'var BAS=(\{.*?\});', t)
        if m:
            bas = json.loads(m.group(1))
            for L, v in bas.items():
                v[1] = osh(v[1], L)
            t = t[:m.start(1)] + json.dumps(bas, ensure_ascii=False) + t[m.end(1):]
        yaz(f, t, o)
    # önizleme kopyaları (ana sayfalar; onizleme_uret.py yine teslimden yeniden üretir)
    for ek in ekler:
        for L in DILLER:
            for f in glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else []):
                t = o = oku(f)
                t = meta_html(alt_kiril(iso(cerez(t)), L), L)
                if L == 'bg':
                    t = bg_birim(t)
                yaz(f, t, o)
