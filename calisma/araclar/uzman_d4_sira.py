# -*- coding: utf-8 -*-
# 10.12.2026 · Denetim 4, kullanıcı kararı: "Sırayı uygula, bölümleri ana sayfada bırak".
# 11 ana sayfada (ve İtalyanca önizleme kaynağı it_on2/ana.html'de) bölüm sırası:
#   açılış → referanslar → Tasarımdan pakete (Pantone bloğu hariç) → Tasarım Atölyesi → ürünler (koku ve
#   "Oshibori kimler için" blokları hariç) → baskısız → belgeler/ihracat → numune → SSS →
#   ana sayfada kalan bölümler (mevcut aralarındaki sırayla: koku + Oshibori kimler için, sıcak/soğuk, Pantone) → iletişim.
# Hiçbir bölüm silinmez. Koku/Oshibori blokları "urunler-devam" (ürünler bölümünün görünümünde), Pantone bloğu "pantone"
# (Tasarımdan pakete bölümünün görünümünde) sarmalayıcısına alınır; stillerdeki #urunler/.hl-urunler ve
# #baski/.hl-bk/.hl-bka seçicileri sarmalayıcıları da kapsayacak biçimde genişletilir.
# Ürünler altındaki "Daha az mı lazım?" bağlantısı (hl-kisa-alt) kalkar: baskısız bölüm artık ürünlerin hemen arkasında.
# İdempotent: sıra zaten yeniyse ve sarmalayıcılar varsa dosya değişmez.
import os, re, glob

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
SIRA = ['hl-ac', 'hl-ref', 'hl-bk', 'hl-at', 'hl-urunler', 'hl-bz', 'hl-sr', 'hl-nm', 'hl-sss',
        'hl-ek-u', 'hl-ss2', 'hl-ek-b', 'hl-il']


def aktif():
    return AKTIF


def bolumler(t):
    ms = list(re.finditer(r'<section class="([a-z0-9-]+)[^"]*"', t))
    bas = t[:ms[0].start()]
    d, sira = {}, []
    for i, m in enumerate(ms):
        son = ms[i + 1].start() if i + 1 < len(ms) else len(t)
        d[m.group(1)] = t[m.start():son]
        sira.append(m.group(1))
    return bas, d, sira


def blok_al(t, sinif):
    """<div class="sinif ..."> … eşleşen kapanış; (kalan metin, blok) döner. Önündeki yorum satırı blokla gider."""
    m = re.search(r'<(div|aside)\s+class="%s(?:\s[^"]*)?"[^>]*>' % re.escape(sinif), t)
    if not m:
        return t, ''
    etk, i, der = m.group(1), m.end(), 1
    r = re.compile(r'<(/?)%s\b[^>]*>' % etk)
    while der:
        n = r.search(t, i)
        der += -1 if n.group(1) else 1
        i = n.end()
    bas = m.start()
    k = re.search(r'\n[ \t]*<!--[^\n]*-->[ \t]*\n?[ \t]*$', t[:bas])
    if k:
        bas = k.start()
    else:
        s = t.rfind('\n', 0, bas)
        if s >= 0 and not t[s:bas].strip():
            bas = s
    return t[:bas] + t[i:], t[bas:i]


def stil_genislet(t):
    def css(c):
        c = c.replace(':is(#urunler,#product)', ':is(#urunler,#product,#urunler-devam)')
        c = re.sub(r'(?<![\w(,-])#urunler(?![\w-])', ':is(#urunler,#urunler-devam)', c)
        c = re.sub(r'(?<![\w(,-])\.hl-urunler(?![\w-])', ':is(.hl-urunler,.hl-ek-u)', c)
        c = re.sub(r'(?<![\w(,-])#baski(?![\w-])', ':is(#baski,#pantone)', c)
        c = re.sub(r'(?<![\w(,-])\.hl-bka(?![\w-])', ':is(.hl-bka,.hl-ek-b)', c)
        c = re.sub(r'(?<![\w(,-])\.hl-bk(?![\w-])', ':is(.hl-bk,.hl-ek-b)', c)
        return c
    return re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + css(m.group(2)) + m.group(3), t, flags=re.S)


def sirala(t):
    if '<section class="hl-ac"' not in t or '<section class="hl-at"' not in t:
        return t
    bas, d, sira = bolumler(t)
    if sira == SIRA:
        return t
    if not all(s in d for s in ('hl-ac', 'hl-ref', 'hl-bk', 'hl-at', 'hl-urunler', 'hl-bz', 'hl-sr', 'hl-nm', 'hl-sss', 'hl-ss2', 'hl-il')):
        return t
    if 'hl-ek-u' not in d:
        u, koku = blok_al(d['hl-urunler'], 'hl-koku2')
        u, osk = blok_al(u, 'hl-osk')
        u = re.sub(r'\n?[ \t]*<p class="hl-kisa-alt">.*?</p>', '', u, count=1, flags=re.S)
        d['hl-urunler'] = u
        lab = re.search(r'<h3[^>]*id="hl-koku2-b"[^>]*>', koku)
        d['hl-ek-u'] = ('<section class="hl-ek-u" id="urunler-devam"%s>\n  <div class="hl-ic">%s%s\n  </div>\n</section>\n'
                        % (' aria-labelledby="hl-koku2-b"' if lab else '', koku, osk))
    if 'hl-ek-b' not in d:
        b, yr = blok_al(d['hl-bk'], 'hl-yr')
        d['hl-bk'] = b
        d['hl-ek-b'] = ('<section class="hl-ek-b" id="pantone" aria-labelledby="hl-yr-b">\n  <div class="hl-ic">%s\n  </div>\n</section>\n' % yr) if yr else ''
    yeni = bas + ''.join(d.get(s, '') for s in SIRA)
    # SIRA dışında kalan (beklenmeyen) bölümler kaybolmasın: iletişimin önüne
    disari = [s for s in sira if s not in SIRA]
    if disari:
        i = yeni.find('<section class="hl-il')
        yeni = yeni[:i] + ''.join(d[s] for s in disari) + yeni[i:]
    return stil_genislet(yeni)


ZEMIN_RE = re.compile(r'<style id="hl-d4-sira">.*?</style>\n?', re.S)
# Yeni sırada üst üste beyaz düşen bölümler (ref→bk, ürünler→baskısız, SSS→koku, Pantone→iletişim) açık mavi zemine alınır;
# taşınan blokların bölüm içindeki üst boşluğu sıfırlanır (bölüm dolgusu zaten var).
ZEMIN = ('<style id="hl-d4-sira">/* d4-sira */'
         'html body section.hl-ref,html body section.hl-bz,html body section.hl-ek-u,html body section.hl-ek-b'
         '{background:#f4f8ff;background-image:none}'
         'html body .hl-ek-u .hl-koku2,html body .hl-ek-b .hl-yr{margin-top:0}'
         # Referans paket görsellerinin beyaz zemini mavi bölümde şerit gibi görünmesin
         'html body section.hl-ref .hl-l{mix-blend-mode:multiply}</style>\n')


def zemin(t):
    t = ZEMIN_RE.sub('', t)
    i = t.find('<section class="hl-il')
    if i < 0 or '<section class="hl-ek-u"' not in t:
        return t
    return t[:i] + ZEMIN + t[i:]


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    fs = [f'{T}/hijyenlab-ana-sayfa-{L}.html' for L in DILLER]
    for ek in ekler:
        fs += glob.glob(f'{ek}/ana.html')
    for f in fs:
        if os.path.exists(f):
            o = open(f, encoding='utf-8').read()
            yaz(f, zemin(sirala(o)), o)
