# -*- coding: utf-8 -*-
"""Sadeleştirme turu (11.12.2026) site geneli temizlik — kullanıcı kararları.

1) Numune kargo günü bilgisi sitenin hiçbir yerinde yer almaz ("en geç ertesi gün", "pazartesi günü",
   "by the next business day" ...). Gün ifadesi dilin nötr "kargoyla / by courier" karşılığıyla değişir,
   .hl-kargo-gun kapsayıcısı ve gün hesaplayan küçük betik silinir.
2) Türkçe oshibori yazımı: kesme işareti yok (oshiboride, oshiboriyi); cümle ortasında küçük harf.
   "HijyenLab Oshibori" ve "Logolu Oshibori" ürün adı olarak kalır. Yalnızca Türkçe dosyalar; Arapça ve
   Almanca'ya dokunulmaz.
3) Beyaz zeminli ürün/ambalaj kesitleri (mockup) renkli zeminde beyaz dikdörtgen bırakmasın: görsel adına
   göre genel bir mix-blend-mode:multiply kuralı. Gerçek fotoğraflar (otel, restoran, sahne) kurala girmez.

Kaynak dosyalar (bölüm taslakları, çeviri json'ları, üretici betikler) eski ifadeleri taşıyabilir; bu modül
son_duzeltmeler zincirinin sonunda çalıştığı için derlemede geri gelmezler. Birden çok çalıştırmak güvenlidir.
"""
import glob
import os
import re

AKTIF = True
YABANCI = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']

# ---------------------------------------------------------------- 1) kargo günü
KARGO_BETIK = re.compile(r'<script>(?:(?!</script>).)*?hl-kargo-gun(?:(?!</script>).)*?</script>\n?', re.S)
KARGO_SPAN = re.compile(r'<span class="hl-kargo-gun">([^<]*)</span>')
# (eski, yeni) — uzun/özel kalıplar önce
KARGO = [
    # TR
    ('En geç ertesi iş günü kargoda', 'Kargoyla gönderilir'),
    ('en geç ertesi iş günü kargoda', 'kargoyla gönderilir'),
    ('En geç ertesi gün kargoda', 'Kargoyla gönderilir'),
    ('en geç ertesi gün kargoda', 'kargoyla gönderilir'),
    ('Pazartesi günü kargoda', 'Kargoyla gönderilir'),
    ('pazartesi günü kargoda', 'kargoyla gönderilir'),
    # EN
    (' by the next business day', ' by courier'),
    # DE
    ('gehen spätestens am nächsten Werktag in den Versand', 'werden per Paketdienst verschickt'),
    ('werden bis zum nächsten Werktag verschickt', 'werden per Paketdienst verschickt'),
    (' spätestens am nächsten Werktag', ' per Paketdienst'),
    (' bis zum nächsten Werktag', ' per Paketdienst'),
    # FR
    (' au plus tard le jour ouvré suivant', ' par transporteur'),
    # ES
    (' a más tardar el siguiente día hábil', ' por mensajería'),
    (' como muy tarde el siguiente día hábil', ' por mensajería'),
    # RU
    (' не позднее следующего рабочего дня', ' курьерской службой'),
    # RO
    (' cel târziu în următoarea zi lucrătoare', ' prin curier'),
    # AR
    (' في يوم العمل التالي كحدّ أقصى', ' عبر شركة الشحن'),
    # EL
    (' το αργότερα την επόμενη εργάσιμη ημέρα', ' μέσω courier'),
    (' το αργότερα την επόμενη εργάσιμη', ' μέσω courier'),
    (' έως την επόμενη εργάσιμη ημέρα', ' μέσω courier'),
    (' έως την επόμενη εργάσιμη', ' μέσω courier'),
    # BG
    (' най-късно на следващия работен ден', ' с куриер'),
    (' до следващия работен ден', ' с куриер'),
    # IT
    (' entro il giorno lavorativo successivo', ' tramite corriere'),
]
KARGO_KALINTI = re.compile(r'ertesi (iş )?gün(ü)? kargo|pazartesi günü kargo|next business day|nächsten Werktag|'
                           r'jour ouvré suivant|siguiente día hábil|следующего рабочего дня|următoarea zi lucrătoare|'
                           r'يوم العمل التالي|επόμενη εργάσιμη|следващия работен ден|giorno lavorativo successivo')


def kargo(t):
    t = KARGO_BETIK.sub('', t)
    t = KARGO_SPAN.sub(r'\1', t)
    for a, b in KARGO:
        t = t.replace(a, b)
    return t


# ---------------------------------------------------------------- 2) Türkçe oshibori
def turkce_mi(f):
    p = f.replace('\\', '/').split('/')
    if any(x in YABANCI for x in p) or 'blog-diller' in p:
        return False
    b = os.path.basename(f)
    if re.search(r'-(%s)\.(html|txt)$' % '|'.join(YABANCI), b):
        return False
    return True


TR_ONCEKI = re.compile(r'(?:\b(?:ve|da|de|ile|logolu|pamuklu|zeminli|tabakta|Restoranda|paketli|Baskısız)|[,;:])$')


def oshibori(t):
    def kesme(m):
        once = t[:m.start()].rstrip()
        bas = (not once) or once[-1] in '.>"!?' or once.endswith('<br>')
        return ('Oshibori' if bas else 'oshibori') + m.group(1)
    t = re.sub(r"(?<![\w/-])Oshibori['’](\w+)", kesme, t)

    def orta(m):
        once = t[max(0, m.start() - 40):m.start()].rstrip()
        if not TR_ONCEKI.search(once):
            return m.group(0)
        kelime = re.sub(r'[,;:]$', '', once.split()[-1] if once.split() else '')
        if kelime[:1].isupper() and kelime not in ('Restoranda', 'Baskısız'):
            return m.group(0)  # başlık yazımı ("Islak Havlu, Oshibori ve Sıcak Havlu Rehberi")
        return 'oshibori' + m.group(1)
    # yalnızca metin içinde (etiket/özellik adı değil); ürün adları dokunulmaz
    t = re.sub(r'(?<=[\wçğıöşü,;:] )Oshibori(\w*)(?![\w-]*\.(?:webp|jpg|png|html))', orta, t)
    return t


# ---------------------------------------------------------------- 3) beyaz zeminli kesitler
KESIT = ['katli-islak-havlu-paketi', 'rulo-islak-havlu-paketi', 'islak-mendil-paketi', 'oshibori-paketi',
         'baskisiz-', 'isiticisi-bm41.', 'isiticisi-bm41-480', 'isiticisi-bm41-on', 'isiticisi-oshibori', 'soguk-havlu-buzdolabi', 'logolu-islak-mendil-7x12',
         'logolu-islak-mendil.', 'logolu-rulo-islak-havlu-25x30', 'logolu-rulo-islak-havlu-beyaz-renkli',
         'logolu-katli-islak-havlu-20x25', 'logolu-oshibori-pamuklu', 'logolu-islak-havlu-referans-', 'ifra-logo']


def _kesit_yeni_adlar(kesit):
    """12.12.2026: gorseller SEO adlarina gecti. Eski adlardan birini yakalayan her parca icin, yeni adi
    listedeki hicbir parcayla yakalanmayan gorselin yeni kokunu (genislik eki olmadan) listeye ekler."""
    try:
        from uzman_d9_gorsel_ad import hedef, _ESKI_LISTE
    except ImportError:
        return []
    if not os.path.exists(_ESKI_LISTE):
        return []
    ek = set()
    for a in (x.strip() for x in open(_ESKI_LISTE, encoding='utf-8')):
        y = hedef(a) if a else None
        if not y or y == a or not any(k in a for k in kesit) or any(k in y for k in kesit):
            continue
        ek.add(re.sub(r'-(?:480|600|800|1200)$', '', y.rsplit('.', 1)[0]))
    return sorted(ek)


KESIT = KESIT + _kesit_yeni_adlar(KESIT)
CARPMA_ISARET = '<style id="hl-kesit">'
CARPMA = (CARPMA_ISARET + '/* beyaz zeminli ürün kesitleri renkli zeminde beyaz dikdörtgen bırakmasın (d6) */'
          + ','.join('img[src*="%s"]' % k for k in KESIT)
          + ',.hl-sd-bz img,.hl-kesit{mix-blend-mode:multiply}'
          # fotoğraf üstündeki beyaz çerçeveli paket kartı (ürün sayfası .sahne) bilerek beyaz kalır
          + '.sahne img,.foto img{mix-blend-mode:normal}</style>\n')
KESIT_RE = re.compile(r'<img[^>]+src="[^"]*(?:%s)' % '|'.join(re.escape(k) for k in KESIT))


def carpma(t):
    if CARPMA_ISARET in t:
        return re.sub(re.escape(CARPMA_ISARET) + r'.*?</style>\n?', lambda m: CARPMA, t, count=1, flags=re.S)
    if not (KESIT_RE.search(t) or 'hl-sd-bz' in t):
        return t
    i = t.find('<style')
    if i < 0:
        i = t.find('</head>')
    if i < 0:
        return CARPMA + t
    return t[:i] + CARPMA + t[i:]


def dosyalar(T, ekler):
    fs = glob.glob(f'{T}/**/*.html', recursive=True) + [f'{T}/llms.txt']
    for ek in ekler:
        if os.path.exists(f'{ek}/ana.html'):
            fs += glob.glob(f'{ek}/*.html')
    return [f for f in fs if os.path.exists(f)]


def temizle(f, t, tr_olabilir=True):
    t = kargo(t)
    if tr_olabilir and turkce_mi(f):
        t = oshibori(t)
    if f.endswith('.html'):
        t = carpma(t)
    return t


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    teslim = os.path.abspath(T)
    for f in dosyalar(T, ekler):
        o = open(f, encoding='utf-8').read()
        yaz(f, temizle(f, o, os.path.abspath(f).startswith(teslim + os.sep)), o)
