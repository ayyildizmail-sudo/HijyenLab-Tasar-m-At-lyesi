# Denetim-3 (10.12.2026) · ürün adları (kullanıcı onaylı: 11 dilin hepsinde).
# son_duzeltmeler.py kancası; her derlemede çıktıların üstüne yeniden uygulanır (kaynak blog/itblog/dil_paket
# dosyalarına dokunulmaz), tekrar çalıştırmak güvenlidir (yeni adlar eski kalıplara uymaz).
#  EN  roll wet towel → rolled wet towel · (wet) towel warmer → hot towel warmer · Cologne versions → Alcohol-based (Turkish cologne) versions
#  DE  (feuchtes) Rolltuch → gerolltes Feuchttuch (çekim ekleri korunur; "Erfrischungstücher" sitede ıslak mendil adı olduğu için
#      rulo için "gerollte Feuchttücher" seçildi — katlı "Gefaltete Feuchttücher" ile koşut) · Handtuchwärmer → Heißtuchwärmer
#  FR  serviette … en rouleau → serviette … roulée(s) · chauffe-serviettes → réchauffeur de serviettes chaudes
#  ES  toalla … en rollo → toalla … enrollada(s) · "(nonwoven)" kalkar (blog hariç)
#  IT  salvietta … in rotolo → … arrotolata/e · scaldasalviette → riscaldatore per salviette (lo → il, nello → nel …)
#  RU  рулонн- → свёрнут- (sıfat ekleri aynı) · "(nonwoven)" kalkar (blog hariç)
#  RO  șervețel … rulou → … rulat / rulate
#  EL  (υγρή) πετσέτα ρολό → τυλιγμένη (υγρή) πετσέτα (cinsiyet/hâl uyumlu, sıfat öne)
#  AR  السلوفان → طبقة الحماية (لامينيشن) · "(nonwoven)" kalkar (blog hariç)
#  BG  değişiklik yok ("Навити" zaten "sarılmış").
# Adresler, href/src/srcset, data-*, id/class/value ve https://… dizileri korunur; atölye (cok-dil) hariç.
import os, re, glob

AKTIF = True


def aktif():
    return AKTIF


KORU = re.compile(
    r'<style[\s\S]*?</style>'
    r'|\s(?:href|src|srcset|data-[\w-]+|id|class|style|action|value|name|for|rel|type|itemprop|lang|hreflang|xlink:href|poster|content-id)\s*=\s*(?:"[^"]*"|\'[^\']*\')'
    r'|https?://[^\s"\'<>)\]]+'
    r'|(?<![\w/])/[a-z]{2}/[\w\-/%.#?=&]*'      # site içi yol (/en/roll-wet-towels/)
    r'|\b[\w-]+\.(?:html|webp|jpg|png|svg)\b')   # dosya adları


def metin(t, fn):
    """fn yalnız korunmayan aralıklara uygulanır."""
    out, i = [], 0
    for m in KORU.finditer(t):
        out.append(fn(t[i:m.start()]))
        out.append(m.group(0))
        i = m.end()
    out.append(fn(t[i:]))
    return ''.join(out)


def bas(ornek, yeni):
    """Örnek büyük harfle başlıyorsa yeni de öyle."""
    return yeni[:1].upper() + yeni[1:] if ornek[:1].isupper() else yeni


def cumle_basi(s, i):
    j = i - 1
    while j >= 0 and s[j] in ' \t\n ':
        j -= 1
    return j < 0 or s[j] in '.!?:>"“„«(\n'


# ---------------- EN ----------------
def en(s):
    s = s.replace('The roll towel is rolled up in its pack', 'In the rolled version, the towel is rolled up in its pack')
    s = re.sub(r'\b([Rr])oll\b(?=(?: [Ww]et| hot)? [Tt]owel|,? (?:and |or )?folded| · 1)', lambda m: m.group(1) + 'olled', s)

    def isitici(m):
        on, tw, wa = m.group(1), m.group(2), m.group(3)
        if on:
            return bas(on, 'hot') + ' ' + tw + 'owel ' + wa + 'armer'
        if tw == 'T':   # cümle başı ya da başlık
            return ('Hot ' if wa == 'w' else 'Hot ') + ('Towel ' if wa == 'W' else 'towel ') + wa + 'armer'
        return 'hot towel ' + wa + 'armer'
    s = re.sub(r'\b(?:([WwHh](?:et|ot)) )?([Tt])owel ([Ww])armer', isitici, s)
    s = s.replace('<th>25×30 roll, cartons', '<th>Rolled towel 25×30, cartons')
    s = s.replace('Cologne versions', 'Alcohol-based (Turkish cologne) versions')
    return s


# ---------------- DE ----------------
DE_AD = {'Rolltuch': 'Feuchttuch', 'Rolltuchs': 'Feuchttuchs', 'Rolltuches': 'Feuchttuches',
         'Rolltücher': 'Feuchttücher', 'Rolltüchern': 'Feuchttüchern'}
DE_ADR = r'(Rolltuch(?:es|s)?|Rolltücher(?:n)?)'
DE_PL_EN = {'die', 'diese', 'unsere', 'ihre', 'keine', 'alle', 'welche', 'den', 'meine', 'ihren', 'unseren', 'beiden', 'eure'}
DE_SG_E = {'das', 'dieses', 'jedes', 'welches', 'jenes'}
DE_SG_ES = {'ein', 'kein', 'ihr', 'unser', 'mein', 'euer'}
DE_SG_EN = {'dem', 'einem', 'beim', 'zum', 'vom', 'im', 'am', 'diesem', 'ihrem', 'unserem', 'keinem', 'jedem', 'des', 'eines'}
DE_SG_EM = {'bei', 'mit', 'von', 'zu', 'aus', 'nach', 'seit'}


def de(s):
    s = s.replace('>Rolltuch · ', '>Gerollt · ')
    s = re.sub(r'\bRolltuch-', 'Feuchttuch-', s)
    s = re.sub(r'\b(Feuchttuch|Feuchttüchern|Feuchttücher) auf der Rolle\b',
               lambda m: {'Feuchttuch': 'gerolltes Feuchttuch', 'Feuchttüchern': 'gerollten Feuchttüchern',
                          'Feuchttücher': 'gerollte Feuchttücher'}[m.group(1)], s)
    s = s.replace('-Päckchen (Rolle)', '-Päckchen (gerollt)')
    s = re.sub(r'\b([Ff])eucht(e|es|en|em|er)\s+' + DE_ADR + r'\b',
               lambda m: ('G' if m.group(1) == 'F' else 'g') + 'erollt' + m.group(2) + ' ' + DE_AD[m.group(3)], s)
    s = re.sub(r'\b([Hh]eiß|[Gg]roß|[Vv]erpackt)(e|es|en|em|er)\s+' + DE_ADR + r'\b',
               lambda m: m.group(1) + m.group(2) + ' gerollt' + m.group(2) + ' ' + DE_AD[m.group(3)], s)

    def ciplak(m):
        ad, st = m.group(1), m.start()
        onceki = re.search(r'(\S+)\s+$', s[max(0, st - 40):st])
        w = re.sub(r'^.*>', '', onceki.group(1)).lower() if onceki else ''
        w = w if w[-1:].isalpha() else ''
        if ad.startswith('Rolltücher'):
            ek = 'en' if (w in DE_PL_EN or ad == 'Rolltüchern') else 'e'
        elif w in DE_SG_E:
            ek = 'e'
        elif w in DE_SG_ES:
            ek = 'es'
        elif w in DE_SG_EN or ad != 'Rolltuch':
            ek = 'en'
        elif w in DE_SG_EM:
            ek = 'em'
        else:
            ek = 'es'
        return ('G' if cumle_basi(s, st) else 'g') + 'erollt' + ek + ' ' + DE_AD[ad]
    s = re.sub(r'\b' + DE_ADR + r'\b', ciplak, s)
    s = s.replace('Handtuchwärmer', 'Heißtuchwärmer')
    return s


# ---------------- FR ----------------
def fr(s):
    s = re.sub(r'\b([Ss])erviette(s?)((?:\s+(?:humides?|chaudes?))?)\s+en rouleau\b',
               lambda m: m.group(1) + 'erviette' + m.group(2) + m.group(3) + ' roulée' + m.group(2), s)
    s = s.replace('>Rouleau · ', '>Roulée · ').replace('<th>Rouleau 25×30', '<th>Serviette roulée 25×30')
    s = re.sub(r'\b([Cc])hauffe-serviettes?\b', lambda m: bas(m.group(1), 'réchauffeur de serviettes chaudes'), s)
    s = re.sub(r'([Rr]échauffeur de serviettes chaudes)( BM41)? pour serviettes chaudes', r'\1\2', s)
    return s


# ---------------- ES ----------------
def es(s):
    s = s.replace('Adecuado en rollo, plegada', 'Adecuado para toalla enrollada, plegada')
    s = s.replace('>Rollo · ', '>Enrollada · ').replace('<th>Rollo 25×30', '<th>Toalla enrollada 25×30')
    s = re.sub(r'\b([Tt])oall(a|as|ita|itas)((?:\s+(?:húmedas?|refrescantes?|calientes?))?)\s+en rollo\b',
               lambda m: m.group(1) + 'oall' + m.group(2) + m.group(3) + ' enrollada' + ('s' if m.group(2).endswith('s') else ''), s)
    return s


# ---------------- IT ----------------
IT_ART = {'lo': 'il', 'uno': 'un', 'nello': 'nel', 'dello': 'del', 'sullo': 'sul', 'dallo': 'dal', 'allo': 'al',
          'gli': 'i', 'degli': 'dei', 'negli': 'nei', 'agli': 'ai', 'dagli': 'dai', 'sugli': 'sui'}


def it(s):
    s = s.replace('>In rotolo · ', '>Arrotolata · ').replace('<th>Rotolo 25×30', '<th>Salvietta arrotolata 25×30')
    s = re.sub(r'\b([Ss])alviett(a|e|ina|ine)((?:\s+(?:rinfrescant[ei]|cald[ae]|personalizzat[ae]))*)\s+in rotolo\b',
               lambda m: m.group(1) + 'alviett' + m.group(2) + m.group(3) + ' arrotolat' + m.group(2)[-1], s)
    s = re.sub(r'\b(quell)([ae]) in rotolo\b', lambda m: m.group(1) + m.group(2) + ' arrotolat' + m.group(2), s)

    def art(m):
        a = m.group(1)
        pl = a.lower() in ('gli', 'degli', 'negli', 'agli', 'dagli', 'sugli')
        return bas(a, IT_ART[a.lower()]) + ' ' + ('riscaldatori per salviette' if pl else 'riscaldatore per salviette')
    s = re.sub(r'\b(' + '|'.join(k.capitalize() + '|' + k for k in IT_ART) + r')\s+scaldasalviette\b', art, s)
    s = re.sub(r'\b([Ss])caldasalviette\b', lambda m: bas(m.group(1), 'riscaldatore per salviette'), s)
    s = re.sub(r'([Rr]iscaldatore) per salviette( BM41)? per salviette calde', r'\1\2 per salviette calde', s)
    return s


# ---------------- RU ----------------
def ru(s):
    s = s.replace('Рулонное полотенце сворачивают в рулон', 'Свёрнутое полотенце упаковано в виде рулона')
    s = re.sub(r'([Рр])улонн(?=[а-яё])', lambda m: 'Свёрнут' if m.group(1) == 'Р' else 'свёрнут', s)
    return s


# ---------------- RO ----------------
def ro(s):
    s = s.replace('>Rulou · ', '>Rulat · ').replace('<th>Rulou 25×30', '<th>Șervețel rulat 25×30')
    s = s.replace('alegeți rulou, pliat', 'alegeți șervețel rulat, pliat')
    s = s.replace('Oshibori sau rulou', 'Oshibori sau șervețel rulat')
    s = s.replace('Potrivit pentru rulou, pliat', 'Potrivit pentru șervețel rulat, pliat')
    s = s.replace(' cel rulou ', ' cel rulat ').replace(' ca la rulou', ' ca la șervețelul rulat')
    s = re.sub(r'\b([Șș]ervețel(?:ului|ul|elelor|elele|ele|elor|e|or)?|[Pp]rosop(?:ul|ului)?|[Pp]rosoape(?:le)?)'
               r'((?:\s+(?:umed|umede|umezi|noastre|noastră|nostru|dumneavoastră|calde|cald))*)\s+rulou\b',
               lambda m: m.group(1) + m.group(2) + ' ' + ('rulate' if re.search(r'(e|or|ele|oapele)$', m.group(1)) else 'rulat'), s)
    return s


# ---------------- EL ----------------
EL_SIF = {'πετσέτα': 'τυλιγμένη', 'πετσέτες': 'τυλιγμένες', 'πετσέτας': 'τυλιγμένης', 'πετσετών': 'τυλιγμένων'}


def el(s):
    s = s.replace('>Ρολό · ', '>Τυλιγμένη · ').replace('<th>Ρολό 25×30', '<th>Τυλιγμένη πετσέτα 25×30')
    s = s.replace('Ύφασμα ποιότητας ρολό', 'Ύφασμα ποιότητας τυλιγμένης πετσέτας')

    def f(m):
        sif, ad, mas = m.group(1), m.group(2), m.group(3) or ''
        ilk = sif or ad
        yeni = EL_SIF[ad.lower()]
        govde = ((sif.lower() + ' ') if sif else '') + ad.lower() + mas
        return bas(ilk, yeni) + ' ' + govde
    s = re.sub(r'\b(?:([ΥυΔδΖζ](?:γρή|γρές|γρής|γρών|ροσιστική|ροσιστικές|ροσιστικής|εστή|εστές))\s+)?'
               r'([Ππ](?:ετσέτα|ετσέτες|ετσέτας|ετσετών))(\s+μας)?\s+ρολό\b', f, s)
    return s


# ---------------- AR ----------------
def ar(s):
    s = s.replace('طبقة سلوفان واقية', 'طبقة حماية (لامينيشن)')
    s = s.replace('بالسلوفان', 'بطبقة حماية (لامينيشن)')
    s = s.replace('السلوفان', 'طبقة الحماية (لامينيشن)')
    return s


# Google başlığı ≤60 / açıklama ≤155 (uzman_d2_metin kuralı): yeni adlar uzadığında yalnız SEO satırları kısaltılır.
SEO_ADIM = [
    ('Come usare e pulire il riscaldatore per salviette', 'Uso e pulizia del riscaldatore per salviette'),
    (' : utilisation et nettoyage', ' : usage et nettoyage'),
    ('? Wet Towel vs Wet Wipe', '? Towel vs Wet Wipe'),
    ('échauffeur de serviettes chaudes', 'échauffeur de serviettes'),
    ('iscaldatore per salviette', 'iscaldatore'),
    ('utilisation et nettoyage |', 'usage et nettoyage |'),
    ('Installation, utilisation et nettoyage', 'Installation, usage et nettoyage'),
    ('Chauds au réchauffeur de serviettes, froids', 'Chauds au réchauffeur, froids'),
    ('le réchauffeur de serviettes et le bon moment', 'le réchauffeur et le bon moment'),
    ('et réchauffeur de serviettes, étape par étape', 'et réchauffeur, étape par étape'),
    ('Mit gerollten Feuchttüchern, gefalteten Tüchern und', 'Mit gerollten und gefalteten Feuchttüchern und'),
    ('wie das gerollte Feuchttuch, mit Logo', 'wie das gerollte Tuch, mit Logo'),
    ('Τυλιγμένες πετσέτες, διπλωμένες και Oshibori', 'Τυλιγμένες, διπλωμένες και Oshibori'),
    ('ca la șervețelul rulat, ambalaj', 'ca la cel rulat, ambalaj'),
]
SEO_SATIR = re.compile(r'^(\s*(?:[A-Z]{2}\s+)?(Başlık|Açıklama|Meta açıklama)\s*:\s*)(.*)$', re.M)


def seo_kisalt(t):
    def f(m):
        lim = 60 if m.group(2) == 'Başlık' else 155
        v = m.group(3)
        for a, b in SEO_ADIM:
            if len(v) <= lim:
                break
            v = v.replace(a, b)
        return m.group(1) + v
    return SEO_SATIR.sub(f, t)


def nonwoven(s):
    return re.sub(r'\s*\(nonwoven\)', '', s)


# FR kısa ad (kullanıcı kararı 10.12): başlıklarda (h1-h3, title) ve ürün adında ("… BM41") tam ad kalır;
# düğme ve gövde metinde "réchauffeur de serviettes".
FR_TAM = re.compile(r'<(h[1-3]|title)\b[^>]*>[\s\S]*?</\1>')


def fr_kisa(t):
    def kisalt(x):
        x = re.sub(r'([Rr]échauffeur de serviettes) chaudes(?! BM41)', r'\1', x)
        # kart düğmesi telefonda 2 satıra insin (EN "Ask about the warmer" gibi; kullanıcı kararı 10.12)
        return x.replace('>Se renseigner sur le réchauffeur de serviettes</a>', '>Se renseigner sur le réchauffeur</a>')
    out, i = [], 0
    for m in FR_TAM.finditer(t):
        out.append(kisalt(t[i:m.start()]))
        out.append(m.group(0))
        i = m.end()
    out.append(kisalt(t[i:]))
    return ''.join(out)


KURAL = {'en': [en], 'de': [de], 'fr': [fr], 'es': [es], 'it': [it], 'ru': [ru], 'ro': [ro], 'el': [el], 'ar': [ar],
         'tr': [], 'bg': []}
# "(nonwoven)": kullanıcı kararı 10.12 — TR, RO, EL, BG'de de kalkar (terim yazısı hariç)
NONWOVEN = ('es', 'ru', 'ar', 'tr', 'ro', 'el', 'bg')
# "(nonwoven)" yalnız terimi anlatan yazıda kalır (blog 14: nonwoven, spunlace, g/m²)
TERIM_YAZISI = re.compile(r'/14-|spunlace|spanleys')
DILLER = 'tr en de fr es ru ro ar el bg it'.split()


def isle(t, L, blog=False):
    fns = list(KURAL.get(L, []))
    if L in NONWOVEN and not blog:
        fns.append(nonwoven)
    for fn in fns:
        t = metin(t, fn)
    if L == 'fr':
        t = fr_kisa(t)
    if L == 'it':
        # ısıtıcı kart düğmesi telefonda 2 satıra insin (kullanıcı kararı 10.12, FR gibi)
        t = t.replace('>Chiedete informazioni sul riscaldatore per salviette</a>', '>Informazioni sul riscaldatore</a>')
    return t


def isle_hepsi(t):
    """Çok dilli metin dosyaları (llms.txt, MENU_LISTESI, ürün SEO listesi)."""
    # (BG metinlerinde "рулонн-" kökü geçmiyor; RU kuralı güvenle hepsine uygulanır)
    for L in ('en', 'de', 'fr', 'es', 'it', 'ro', 'el', 'ar', 'ru'):
        t = metin(t, KURAL[L][0])
    return t


def _isle(f, yaz, fn):
    if not os.path.exists(f):
        return
    eski = open(f, encoding='utf-8').read()
    t = fn(eski)
    if t != eski:
        yaz(f, t, eski)


def dil_yol(f, T):
    r = os.path.relpath(f, T).replace(os.sep, '/')
    m = re.match(r'(?:yeni-sayfalar|blog-diller)/([a-z]{2})/', r) or re.match(r'([a-z]{2})/', r)
    if m:
        return m.group(1)
    m = re.search(r'-([a-z]{2})\.html$', r)
    if m and m.group(1) in DILLER:
        return m.group(1)
    return 'tr'


def uygula(T, yaz, ekler):
    T = T.rstrip('/')
    fs = (glob.glob(T + '/*.html') + glob.glob(T + '/[a-z][a-z]/*.html') + glob.glob(T + '/yeni-sayfalar/*/*.html')
          + glob.glob(T + '/blog/*.html') + glob.glob(T + '/blog-diller/*/*.html'))
    for f in sorted(set(fs)):
        L = dil_yol(f, T)
        if L == 'tr' and os.path.dirname(f) == T:
            # kökteki TR bölüm dosyaları + başlık kodu/şema: içlerinde çok dilli sözlükler (SD, ürün listeleri) var
            _isle(f, yaz, lambda t: metin(isle_hepsi(t), nonwoven))
        elif L in KURAL:
            blog = bool(TERIM_YAZISI.search(f))
            _isle(f, yaz, lambda t, L=L, blog=blog: isle(t, L, blog))
    # blog SEO listeleri (dil başına)
    for f in glob.glob(T + '/blog-diller/*/seo-basliklar-ve-adresler.txt'):
        L = f.split('/blog-diller/')[1][:2]
        if L in KURAL:
            _isle(f, yaz, lambda t, L=L: seo_kisalt(isle(t, L, True)))
    # çok dilli metinler
    for f in (T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt', T + '/hijyenlab-seo-basliklar.txt',
              T + '/llms.txt', T + '/MENU_LISTESI.txt', T + '/EK_AYRINTILI_TALIMAT.txt', T + '/ELLE_KURULUM_TALIMATI.txt',
              T + '/WEBMASTER_TALIMATI.txt'):
        _isle(f, yaz, lambda t: seo_kisalt(isle_hepsi(t)))
    # önizleme (atölye klasörü cok-dil hariç); dil <html lang> üzerinden
    for ek in ekler:
        for f in sorted(glob.glob(ek + '/**/*.html', recursive=True)):
            r = os.path.relpath(f, ek).replace(os.sep, '/')
            if '/cok-dil/' in f or ('/' not in r and not os.path.basename(ek).startswith('it_')) \
                    or not (r.startswith(('ana-sayfa/', 'sayfa/')) or '/' not in r):
                continue   # atölye ve önizleme kökü (atölye uygulaması) hariç
            if os.path.basename(ek.rstrip('/')).startswith('it_'):
                L = 'it'   # İtalyanca önizleme kaynağı (parça dosyalar, <html lang> yok)
            else:
                m = re.search(r'<html[^>]*\blang="([a-z]{2})', open(f, encoding='utf-8').read(2000))
                L = m.group(1) if m else ''
            if L in KURAL:
                blog = bool(TERIM_YAZISI.search(f))
                # önizleme kabuğu başka dilin sayfasından alınabiliyor (IT sayfalarında EN <title>): tüm kurallar
                if KURAL[L]:
                    _isle(f, yaz, lambda t, L=L, blog=blog: isle_hepsi(isle(t, L, blog)))
                else:
                    _isle(f, yaz, lambda t, L=L, blog=blog: isle(t, L, blog))
