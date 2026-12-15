# 15.12.2026 · Kod toparlama 3. adım (bir kerelik, tekrar çalıştırmak güvenli): bölüm adresleri.
# Kullanıcı kararı: TR Türkçe kalır; diğer 10 dilde bölüm kimlikleri İngilizce olur. Eski adresler (ör. /en/#product,
# /ru/#urunler) küçük bir betikle yeni bölüme yönlenir. Ortak stil parçalarında eski kimlik #x → :is(#x,#yeni)
# (özgüllük aynı kalır). Kullanım: python3 araclar/bolum_adresleri.py
import os, re, glob, json
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kaynak')
T = os.path.join(K, '..', 'teslim')
ESLE = {  # eski kimlik -> yabancı dillerdeki yeni kimlik
    'referanslar': 'references', 'urunler': 'products', 'product': 'products', 'baskisiz': 'unprinted',
    'tasarim-atolyesi': 'design-studio', 'baski': 'printing', 'ucretsiz-numune': 'free-sample',
    'sertifikalar': 'certificates', 'sss': 'faq', 'iletisim': 'contact',
}
SON = r'(?![\w-])'
TAKMA = ('<script>/* eski bölüm adresleri yeni bölüme gider */(function(){var m=' + json.dumps(ESLE, separators=(',', ':')) +
         ';function g(){var h=decodeURIComponent(location.hash.slice(1));if(!m[h]||document.getElementById(h))return;'
         'var e=document.getElementById(m[h]);if(!e)return;history.replaceState(null,"",location.pathname+location.search+"#"+m[h]);'
         'e.scrollIntoView();}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",g);else g();'
         'window.addEventListener("hashchange",g);})();</script>')


def dil(rel):
    m = re.match(r'hijyenlab-ana-sayfa-([a-z]{2})\.html$', rel) or re.match(r'(?:yeni-sayfalar|blog-diller)/([a-z]{2})/', rel)
    return m.group(1) if m else 'tr'


def sayfa_cevir(s):
    for a, y in ESLE.items():
        s = re.sub(r'\bid="' + re.escape(a) + '"', 'id="' + y + '"', s)
        s = re.sub(r'#' + re.escape(a) + SON, '#' + y, s)
        s = re.sub(r"'" + re.escape(a) + "'", "'" + y + "'", s)
        s = re.sub(r'getElementById\("' + re.escape(a) + r'"\)', 'getElementById("' + y + '")', s)
    if 'eski bölüm adresleri' not in s:
        s = s.rstrip('\n') + '\n' + TAKMA + '\n'
    return s


def css_cevir(c):
    for a, y in ESLE.items():
        if a == y:
            continue
        if a == 'product':  # yalnız yabancı dillerde vardı, artık hiçbir sayfada yok
            c = re.sub(r'#product' + SON, '#products', c)
        else:
            hazir = ':is(#' + a + ',#' + y + ')'
            c = c.replace(hazir, '\0')  # önceki çalıştırmanın çıktısı korunur
            c = re.sub(r'#' + re.escape(a) + SON, hazir, c).replace('\0', hazir)
    return c


n = 0
for f in sorted(glob.glob(K + '/sayfalar/**/*.html', recursive=True)):
    rel = os.path.relpath(f, K + '/sayfalar')
    if dil(rel) == 'tr':
        continue
    s = open(f, encoding='utf-8').read()
    y = sayfa_cevir(s)
    if y != s:
        open(f, 'w', encoding='utf-8').write(y); n += 1
p = 0
for f in sorted(glob.glob(K + '/stil/parca/*.css')):
    c = open(f, encoding='utf-8').read()
    y = css_cevir(c)
    if y != c:
        open(f, 'w', encoding='utf-8').write(y); p += 1
# Menü listesi ve talimat: yabancı dillerde ürünler çapası #products
for ad in ['MENU_LISTESI.txt', 'WEBMASTER_TALIMATI.txt']:
    yol = os.path.join(T, ad)
    t = open(yol, encoding='utf-8').read()
    u = re.sub(r'(/[a-z]{2}/)#(product|urunler)' + SON, r'\1#products', t)
    u = u.replace('tr, ru, ro → #urunler; en, de, fr, es, ar, el, bg, it → #product.', 'tr → #urunler; diğer 10 dil → #products.')
    if u != t:
        open(yol, 'w', encoding='utf-8').write(u)
print('yabancı dil sayfası', n, '· stil parçası', p)
