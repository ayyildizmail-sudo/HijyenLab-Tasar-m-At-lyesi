# 15.12.2026 · Kod toparlama 3. adım (bir kerelik): bölüm adresleri her dilde o dilin kelimesi.
# Kullanıcı kararı: TR aynı kalır; diğer 10 dilde kendi kelimesi, Kiril/Yunan/Arap dillerinde Latin harfli okunuş.
# Eski adresler (TR adları, #product/#references/#certificates/#contact ve ara sürümdeki İngilizce adlar) her yabancı
# dil sayfasının sonundaki küçük betikle yeni bölüme gider. Stil parçalarında #eski → :is(#eski,#dil1,#dil2,…)
# (özgüllük aynı). Çalıştırmadan önce kaynak 15.12 ffe53d4 halinde olmalı (TR/İngilizce eski adlar).
import os, re, glob, json
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kaynak')
T = os.path.join(K, '..', 'teslim')
ANAHTAR = ['referanslar', 'urunler', 'baskisiz', 'tasarim-atolyesi', 'baski', 'ucretsiz-numune', 'sertifikalar', 'sss', 'iletisim']
D = {
    'en': 'references products unprinted design-studio printing free-sample certificates faq contact',
    'de': 'referenzen produkte unbedruckt designstudio druck gratis-muster zertifikate faq kontakt',
    'fr': 'references produits sans-impression atelier-design impression echantillon-gratuit certificats faq contact',
    'es': 'referencias productos sin-impresion taller-diseno impresion muestra-gratis certificados preguntas contacto',
    'it': 'referenze prodotti senza-stampa atelier-design stampa campione-gratuito certificazioni faq contatti',
    'ro': 'referinte produse fara-imprimare atelier-design imprimare mostra-gratuita certificate intrebari contact',
    'ru': 'referentsii produktsiya bez-pechati dizain-studiya pechat besplatnyi-obrazets sertifikaty voprosy kontakty',
    'bg': 'referentsii produkti bez-pechat dizain-studio pechat bezplatna-mostra sertifikati vaprosi kontakti',
    'el': 'anafores proionta choris-ektyposi ergastirio-schediasmou ektyposi dorean-deigma pistopoiitika erotiseis epikoinonia',
    'ar': 'marajie muntajat bidun-tibaa warshat-tasmim tibaa ayyina-majjaniyya shahadat asila ittisal',
}
D = {L: dict(zip(ANAHTAR, v.split())) for L, v in D.items()}
# eski ad -> anahtar
ESKI = {a: a for a in ANAHTAR}
ESKI.update({'product': 'urunler', 'references': 'referanslar', 'certificates': 'sertifikalar', 'contact': 'iletisim'})
ARA = dict(zip(D['en'].values(), ANAHTAR))  # ara sürüm (yalnız dalda kaldı) İngilizce adlar → yalnız takma betikte
SON = r'(?![\w-])'


def takma(L):
    m = {}
    for a, k in list(ESKI.items()) + list(ARA.items()):
        if a != D[L][k]:
            m[a] = D[L][k]
    return ('<script>/* eski bölüm adresleri yeni bölüme gider */(function(){var m=' + json.dumps(m, separators=(',', ':')) +
            ';function g(){var h=decodeURIComponent(location.hash.slice(1));if(!m[h]||document.getElementById(h))return;'
            'var e=document.getElementById(m[h]);if(!e)return;history.replaceState(null,"",location.pathname+location.search+"#"+m[h]);'
            'e.scrollIntoView();}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",g);else g();'
            'window.addEventListener("hashchange",g);})();</script>')


ALT = '|'.join(sorted(map(re.escape, ESKI), key=len, reverse=True))


def dil(rel):
    m = re.match(r'hijyenlab-ana-sayfa-([a-z]{2})\.html$', rel) or re.match(r'(?:yeni-sayfalar|blog-diller)/([a-z]{2})/', rel)
    return m.group(1) if m else 'tr'


def sayfa_cevir(s, L):
    if 'eski bölüm adresleri' in s:
        return s
    y = lambda a: D[L][ESKI[a]]
    s = re.sub(r'\bid="(' + ALT + ')"', lambda m: 'id="' + y(m.group(1)) + '"', s)
    s = re.sub(r'#(' + ALT + ')' + SON, lambda m: '#' + y(m.group(1)), s)
    s = re.sub(r"'(" + ALT + ")'", lambda m: "'" + y(m.group(1)) + "'", s)
    return s.rstrip('\n') + '\n' + takma(L) + '\n'


def css_cevir(c):
    if ':is(#iletisim,' in c or ':is(#urunler,' in c and '#produkte' in c:
        return c
    def f(m):
        a = m.group(1); k = ESKI[a]
        ad = [a] + [D[L][k] for L in D]
        if a == 'product':
            ad = ad[1:]  # #product artık hiçbir sayfada yok
        ad = list(dict.fromkeys(ad))
        return ':is(' + ','.join('#' + x for x in ad) + ')'
    return re.sub(r'#(' + ALT + ')' + SON, f, c)


n = 0
for f in sorted(glob.glob(K + '/sayfalar/**/*.html', recursive=True)):
    L = dil(os.path.relpath(f, K + '/sayfalar'))
    if L == 'tr':
        continue
    s = open(f, encoding='utf-8').read(); y = sayfa_cevir(s, L)
    if y != s:
        open(f, 'w', encoding='utf-8').write(y); n += 1
p = 0
for f in sorted(glob.glob(K + '/stil/parca/*.css')):
    c = open(f, encoding='utf-8').read(); y = css_cevir(c)
    if y != c:
        open(f, 'w', encoding='utf-8').write(y); p += 1
for ad in ['MENU_LISTESI.txt', 'WEBMASTER_TALIMATI.txt']:
    yol = os.path.join(T, ad); t = open(yol, encoding='utf-8').read()
    u = re.sub(r'/([a-z]{2})/#(product|urunler)' + SON, lambda m: '/' + m.group(1) + '/#' + D[m.group(1)]['urunler'], t)
    u = u.replace('tr, ru, ro → #urunler; en, de, fr, es, ar, el, bg, it → #product.',
                  'her dil kendi kelimesi: tr #urunler, en #products, de #produkte, fr #produits, es #productos, it #prodotti, '
                  'ro #produse, ru #produktsiya, bg #produkti, el #proionta, ar #muntajat.')
    if u != t:
        open(yol, 'w', encoding='utf-8').write(u)
json.dump(D, open(K + '/bolum_adresleri.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('yabancı dil sayfası', n, '· stil parçası', p)
