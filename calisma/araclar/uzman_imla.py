# 08.12.2026 · Yazım (imla) düzeltmeleri: imla/duzelt-<dil>.json içindeki {"eski","yeni"} çiftleri
# o dilin ana sayfası, ürün sayfaları, blogları ve önizleme kopyalarında uygulanır.
# Metin HTML'de etiketlerle bölünmüş olabilir: önce düz arama, olmazsa etiketlere izin veren arama yapılır.
# Birden çok kez çalıştırmak güvenlidir (yeni metin zaten varsa dokunmaz).
import os, re, glob, json, html

AKTIF = True  # 08.12.2026 kullanıcı onayı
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
    if len(sade_konum) != len(eski):
        return t, False
    # 09.12.2026: her değişen parça ayrı uygulanır; aradaki etiketler (bağlantı, kalın yazı) korunur
    import difflib
    ops = [o for o in difflib.SequenceMatcher(None, eski, yeni, autojunk=False).get_opcodes() if o[0] != 'equal']
    for op, a1, a2, b1, b2 in reversed(ops):
        orta = html.escape(yeni[b1:b2], quote=False)
        if a1 == a2:  # ekleme
            k = sade_konum[a1][0] if a1 < len(eski) else sade_konum[-1][1]
            bolum = bolum[:k] + orta + bolum[k:]
        else:
            bolum = bolum[:sade_konum[a1][0]] + orta + bolum[sade_konum[a2 - 1][1]:]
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
            t = kurallar(t, L)
            yaz(d, t, o)


# ---- 08.12.2026 · Kural tabanlı düzeltmeler (kullanıcı onayı) ----
# 1) Derece: de fr es it ru dillerinde sayı ile °C arasına bölünmez boşluk (70–80 °C).
# 2) Rumence: logo-ul / logo-ului → logoul / logoului.
# 3) Bulgarca: осибори → ошибори.
# 4) Oshibori büyük/küçük harf: Japonca kökenli bir cins isimdir (ıslak havlu gibi).
#    Cümle, başlık, menü ve liste öğesi başında ve "HijyenLab Oshibori" ürün adında büyük;
#    cümle içinde küçük yazılır. Almancada isimler hep büyük yazıldığından dokunulmaz;
#    Arapçada büyük/küçük harf yoktur. Türkçede cins isme kesme işareti konmaz (oshiboride).
#    Yalnız görünen metin ve yapılandırılmış veri (ld+json) değişir; adresler, dosya adları, öznitelikler değişmez.
KUCUK_DILLER = 'tr en fr es it ro ru bg el'.split()
SATIR_ICI = r'(?:a|b|strong|em|i|span|small|bdi|abbr|q)'
# ürün/sayfa/gün adı olarak geçtiği yerler: büyük harf korunur
ADLAR = ('hijyenlab', 'pagina', 'página', 'page', 'σελίδα', 'страница', 'страницата', 'страницу', 'sayfası', 'ημέρα του', 'día del', 'giornata dell’', "giornata dell'", 'ziua')
ONCESI_BUYUK = set('.!?:;"“«„(–—·|/›»•\'’')


def metin_parcalari(t):
    """(bas, son) aralıkları: etiket dışı metin; script/style atlanır (ld+json hariç)."""
    out, i = [], 0
    for m in re.finditer(r'<script[^>]*>.*?</script>|<style[^>]*>.*?</style>|<!--.*?-->|<[^>]+>', t, re.S):
        if m.start() > i:
            out.append((i, m.start()))
        g = m.group(0)
        if g.startswith('<script') and 'ld+json' in g[:80]:
            a = g.find('>') + 1
            out.append((m.start() + a, m.end() - len('</script>')))
        i = m.end()
    if i < len(t):
        out.append((i, len(t)))
    return out


def onceki_gorunen(t, k):
    """k konumundan geriye: satır içi etiketleri atlayarak önceki görünür karakter; blok başıysa ''."""
    while k > 0:
        c = t[k - 1]
        if c.isspace() or t[max(0, k - 6):k] == '&nbsp;':
            k -= 6 if t[max(0, k - 6):k] == '&nbsp;' else 1
            continue
        if c == '>':
            a = t.rfind('<', 0, k)
            if re.match(r'</?' + SATIR_ICI + r'\b', t[a:k]):
                if t[a + 1] != '/' and a > 0 and t[a - 1] == '>':
                    return ''  # bitişik ayrı öğe (menü, bağlantı listesi): öğe başı
                k = a
                continue
            return ''
        if c == '"' and t[max(0, k - 2):k] in (': "', ':"'):  # ld+json değer başı
            return ''
        if c == ';' and re.search(r'&#?\w+;$', t[max(0, k - 8):k]):
            ent = re.search(r'&#?\w+;$', t[max(0, k - 8):k]).group(0)
            return html.unescape(ent)
        return c
    return ''


def oshibori(t, L):
    if L not in KUCUK_DILLER:
        return t
    araliklar = metin_parcalari(t)
    parca, son = [], 0
    for a, b in araliklar:
        for m in re.finditer(r'\b[Oo]shibori', t[a:b]):
            k = a + m.start()
            onceki = onceki_gorunen(t, k)
            arka = re.sub(r'<[^>]+>', '', t[max(0, k - 60):k]).rstrip().lower()
            if L in ('fr', 'it') and t[k - 1] in "'’" and t[k - 2].isalpha():
                ilk = 'o'  # elizyon: l’oshibori, d’oshibori
            elif onceki == '' or onceki in '.!?¿¡':
                ilk = 'O'  # blok ya da cümle başı
            elif onceki in ONCESI_BUYUK or arka.endswith(ADLAR):
                ilk = t[k]  # iki nokta, tırnak, ayraç, liste işareti sonrası ve ürün adı: olduğu gibi
            else:
                ilk = 'o'  # cümle içi
            if t[k] != ilk:
                parca.append(t[son:k] + ilk)
                son = k + 1
    t = ''.join(parca) + t[son:]
    if L == 'tr':  # cins isme kesme işareti konmaz
        t = re.sub(r"\boshibori(</a>)?(?:'|&#39;|&#x27;|’)(?=[a-zçğıöşü])", lambda m: 'oshibori' + (m.group(1) or ''), t)
    return t


def kurallar(t, L):
    if L in ('de', 'fr', 'es', 'it', 'ru'):
        def der(m):
            return m.group(1) + ' °C'
        yeni, son = [], 0
        for a, b in metin_parcalari(t):
            yeni.append(t[son:a])
            yeni.append(re.sub(r'(\d)°C', der, t[a:b]))
            son = b
        t = ''.join(yeni) + t[son:]
    if L == 'ro':
        t = re.sub(r'\b([Ll])ogo-ul(ui)?\b', lambda m: m.group(1) + 'ogoul' + (m.group(2) or ''), t)
    if L == 'bg':
        t = t.replace('осибори', 'ошибори').replace('Осибори', 'Ошибори')
    return oshibori(t, L)
