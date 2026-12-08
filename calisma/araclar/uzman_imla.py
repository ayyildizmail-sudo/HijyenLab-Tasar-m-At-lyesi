# 08.12.2026 · Yazım (imla) düzeltmeleri: imla/duzelt-<dil>.json içindeki {"eski","yeni"} çiftleri
# o dilin ana sayfası, ürün sayfaları, blogları ve önizleme kopyalarında uygulanır.
# Metin HTML'de etiketlerle bölünmüş olabilir: önce düz arama, olmazsa etiketlere izin veren arama yapılır.
# Birden çok kez çalıştırmak güvenlidir (yeni metin zaten varsa dokunmaz).
import os, re, glob, json, html

AKTIF = False  # kullanıcı onayından sonra True
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'imla')
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
BULUNAMAYAN = {}


def aktif():
    return AKTIF


def dosyalar(T, L, ekler):
    fs = [f'{T}/hijyenlab-ana-sayfa-{L}.html'] + glob.glob(f'{T}/yeni-sayfalar/{L}/*.html')
    fs += glob.glob(f'{T}/blog/*.html') if L == 'tr' else glob.glob(f'{T}/blog-diller/{L}/*.html')
    for ek in ekler:
        fs += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
        if L == 'it':
            fs += glob.glob(f'{ek}/ana.html')
    return [f for f in fs if os.path.exists(f)]


def desen(s):
    """Karakterler arasında satır içi etiketlere ve HTML karşılıklarına izin veren düzenli ifade."""
    parca = []
    for ch in s:
        if ch == ' ':
            parca.append(r'(?:\s|&nbsp;|\xa0)+')
        else:
            alt = {re.escape(ch), re.escape(html.escape(ch, quote=True))}
            if ch == "'":
                alt |= {'&#39;', '&#x27;', '&rsquo;'}
            if ch == '\xa0':
                alt |= {'&nbsp;', ' '}
            parca.append('(?:' + '|'.join(sorted(alt)) + ')')
    ara = r'(?:</?(?:b|strong|em|i|a|span|small|bdi|abbr)\b[^>]*>)*'
    return re.compile(ara.join(parca))


def uygula_metin(t, eski, yeni):
    if eski in t:
        return t.replace(eski, yeni), True
    e2, y2 = html.escape(eski, quote=False), html.escape(yeni, quote=False)
    if e2 in t:
        return t.replace(e2, y2), True
    # etiketlerle bölünmüş: yalnız değişen kısmı bul ve orada değiştir
    i = 0
    while i < min(len(eski), len(yeni)) and eski[i] == yeni[i]:
        i += 1
    j = 0
    while j < min(len(eski), len(yeni)) - i and eski[-1 - j] == yeni[-1 - j]:
        j += 1
    rx = desen(eski)
    m = rx.search(t)
    if not m:
        return t, False
    # eşleşen bölümü düz metinle karşılaştırarak değişen karakter konumunu bul
    bolum = t[m.start():m.end()]
    sade_konum = []  # bolum içindeki her görünür karakterin konumu
    k = 0
    while k < len(bolum):
        if bolum[k] == '<':
            k = bolum.index('>', k) + 1
            continue
        if bolum[k] == '&':
            s = bolum.find(';', k)
            sade_konum.append((k, s + 1))
            k = s + 1
            continue
        sade_konum.append((k, k + 1))
        k += 1
    if len(sade_konum) != len(eski) or i + j > len(eski):
        return t, False
    bas = sade_konum[i][0] if i < len(eski) else len(bolum)
    son = sade_konum[len(eski) - j - 1][1] if len(eski) - j - 1 >= i else bas
    orta = html.escape(yeni[i:len(yeni) - j], quote=False)
    bolum = bolum[:bas] + orta + bolum[son:]
    return t[:m.start()] + bolum + t[m.end():], True


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in DILLER:
        f = f'{KOK}/duzelt-{L}.json'
        if not os.path.exists(f):
            continue
        ciftler = json.load(open(f, encoding='utf-8'))
        for d in dosyalar(T, L, ekler):
            t = o = open(d, encoding='utf-8').read()
            for c in ciftler:
                if c['yeni'] in t and (c['eski'] not in t or c['eski'] in c['yeni']):
                    continue
                t, ok = uygula_metin(t, c['eski'], c['yeni'])
            yaz(d, t, o)
