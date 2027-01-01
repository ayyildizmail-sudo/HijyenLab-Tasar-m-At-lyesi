# HijyenLab Kurulum eklentisini (WordPress) teslim dosyalarından üretir.
# Çıktı: calisma/teslim/hijyenlab-kurulum.zip  (paketle.py bunu pakete "1-eklenti/" olarak koyar)
# Sıra: derleme betikleri → son_duzeltmeler.py → eklenti_paketle.py → paketle.py
import hashlib, html, os, re, glob, json, zipfile

from kurum_bilgisi import kurum

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = K + '/teslim'
KAYNAK = K + '/eklenti/hijyenlab-kurulum'
OUT = T + '/hijyenlab-kurulum.zip'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']
URUN = {'OSHIBORI': 'oshibori', 'ISLAK HAVLU ISITICISI': 'isitici', 'SICAK VE SOĞUK HAVLU SERVISI': 'sicak-soguk',
        'RULO ISLAK HAVLU': 'rulo', 'KATLI ISLAK HAVLU': 'katli', 'LOGOLU ISLAK MENDIL': 'mendil'}


def h1(dosya):
    t = open(dosya, encoding='utf-8').read()
    m = re.search(r'<h1[^>]*>(.*?)</h1>', t, re.S)
    assert m, dosya
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', m.group(1)))).strip().replace('\u00ad', '')


def bol(adres):
    """'/en/blog/x/' -> ('en', ['blog','x'])"""
    p = [x for x in adres.strip('/').split('/') if x]
    if p and p[0] in DILLER[1:]:
        return p[0], p[1:]
    return 'tr', p


def ilk_gorsel(dosya):
    m = re.search(r'<img [^>]*src="/wp-content/uploads/(hijyenlab-(?:blog|yeni-sayfalar)/[^"?]+)(?:\?[^"]*)?"', open(dosya, encoding='utf-8').read())
    return m.group(1) if m else 'hijyenlab-paylasim-1200x630.jpg'


def blog_karti(n, L, dosya):
    k = f'paylasim-blog-{n}-{L}.jpg'
    return k if os.path.isfile(f'{T}/paylasim/{k}') else ilk_gorsel(dosya)


sayfalar = []  # her biri: grup, dil, tur, adres, slug, ebeveyn, baslik, seo_baslik, seo_aciklama, dosya

# 1) Ürün sayfaları
t = open(T + '/yeni-sayfalar/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
bloklar = re.split(r'\n=+\n([^\n=]+)\n=+\n', t)
for i in range(1, len(bloklar), 2):
    anahtar = URUN[bloklar[i].strip()]
    for m in re.finditer(r'^([A-Z]{2})\s+Adres:\s+(\S+)\n\s+Başlık:\s+(.+)\n\s+Açıklama:\s+(.+)$', bloklar[i + 1], re.M):
        L = m.group(1).lower(); adres = m.group(2)
        dl, yol = bol(adres); assert dl == L and len(yol) == 1, adres
        dosya = f'yeni-sayfalar/{L}/hijyenlab-{anahtar}-{L}.html'
        sayfalar.append(dict(grup='urun-' + anahtar, dil=L, tur='urun', adres=adres, slug=yol[0], ebeveyn='',
                             baslik=h1(f'{T}/{dosya}'), seo_baslik=m.group(3).strip(), seo_aciklama=m.group(4).strip(), dosya=dosya,
                             paylasim=f'paylasim-{anahtar}-{L}.jpg'))  # 09.12.2026: ürün paylaşım kartı (paylasim_uret.py)

# 2) Blog (00 = blog ana sayfası, üst sayfa; 01–21 yazılar, üst sayfa = o dilin blogu)
for L in DILLER:
    klasor = T + '/blog' if L == 'tr' else f'{T}/blog-diller/{L}'
    t = open(klasor + '/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
    for m in re.finditer(r'^(\d\d)\s+Adres:\s+(\S+)\n\s+Dosya:\s+(\S+)\n\s+Başlık:\s+(.+)\n\s+Açıklama:\s+(.+)$', t, re.M):
        n, adres, dosya = m.group(1), m.group(2), m.group(3)
        dl, yol = bol(adres); assert dl == L, adres
        rel = os.path.relpath(f'{klasor}/{dosya}', T); assert os.path.isfile(f'{T}/{rel}'), rel
        if n == '00':
            assert len(yol) == 1, adres
            sayfalar.append(dict(grup='blog-00', dil=L, tur='blog', adres=adres, slug=yol[0], ebeveyn='',
                                 baslik='Blog', seo_baslik=m.group(4).strip(), seo_aciklama=m.group(5).strip(), dosya=rel,
                                 paylasim='hijyenlab-paylasim-1200x630.jpg' if L == 'tr' else f'hijyenlab-paylasim-1200x630-{L}.jpg'))
        else:
            assert len(yol) == 2, adres
            sayfalar.append(dict(grup='blog-' + n, dil=L, tur='yazi', adres=adres, slug=yol[1], ebeveyn='blog-00',
                                 baslik=h1(f'{T}/{rel}'), seo_baslik=m.group(4).strip(), seo_aciklama=m.group(5).strip(), dosya=rel,
                                 paylasim=blog_karti(n, L, f'{T}/{rel}')))  # 12.12.2026: 1200×630 blog kartı (paylasim_uret.py), yoksa ilk görsel

# 3) Ana sayfalar (mevcut ana sayfanın içeriği değiştirilir; el/bg/it yoksa çevirisi oluşturulur)
t = open(T + '/hijyenlab-seo-basliklar.txt', encoding='utf-8').read()
for m in re.finditer(r'^([A-Z]{2})\s+(/\S*)\n\s+[^:\n]+:\s+(.+)\n\s+[^:\n]+:\s+(.+)$', t, re.M):
    L = m.group(1).lower()
    sayfalar.append(dict(grup='ana', dil=L, tur='ana', adres=m.group(2), slug='', ebeveyn='', baslik='HijyenLab',
                         seo_baslik=m.group(3).strip(), seo_aciklama=m.group(4).strip(), dosya=f'hijyenlab-ana-sayfa-{L}.html',
                         paylasim='hijyenlab-paylasim-1200x630.jpg' if L in ('tr',) else f'hijyenlab-paylasim-1200x630-{L}.jpg'))

# WordPress/Yoast başlık ve açıklamada "%10" gibi dizileri kodlanmış karakter sanıp siler ("%100" → "0").
# Bu yüzden Google başlığı ve açıklamasında "%100" → "yüzde 100" (sayfa içeriği değişmez).
for s in sayfalar:
    for k in ('seo_baslik', 'seo_aciklama', 'baslik'):
        if s['dil'] == 'tr':
            s[k] = re.sub(r'%(?=\d)', 'yüzde ', s[k])
        assert not re.search(r'%[0-9A-Fa-f]{2}', s[k]), (s['adres'], s[k])

# 25.12.2026 madde 11: yalnız içeriği gerçekten değişen yazıya "Güncellendi" tarihi (kaynak/blog_guncelleme.json)
_gun = {k: v for k, v in json.load(open(K + '/kaynak/blog_guncelleme.json', encoding='utf-8')).items() if k != '_aciklama'}
for n_, g_ in _gun.items():
    assert re.fullmatch(r'\d{4}-\d\d-\d\d', g_) and any(s['grup'] == 'blog-' + n_ and s['tur'] == 'yazi' for s in sayfalar), (n_, g_)
for s in sayfalar:
    if s['tur'] == 'yazi' and s['grup'][5:] in _gun:
        s['guncelleme'] = _gun[s['grup'][5:]]

# 25.12.2026: Google arama sonucu için kare sayfa görseli (google_kare_uret.py); paylaşım kartı (og:image) ayrı kalır
KARE_AD = dict(x.rstrip('\n').split('\t') for x in list(open(K + '/araclar/google_kare_adlari.tsv', encoding='utf-8'))[1:])


def kare(s):
    g = 'ana' if s['grup'] == 'blog-00' else s['grup']
    ad = KARE_AD.get(f"{g}-{s['dil']}") or KARE_AD.get(g)
    if ad:  # sürüm etiketi yap.py ile aynı: sayfa, şema ve site haritası aynı adresi verir
        return ad + '?v=' + hashlib.md5(open(f'{T}/google-kare/{ad}', 'rb').read()).hexdigest()[:8]
    raise AssertionError('kare görsel yok: ' + s['adres'])


for s in sayfalar:
    s['kare'] = kare(s)

# denetim
say = {}
for s in sayfalar:
    say[s['tur']] = say.get(s['tur'], 0) + 1
    assert os.path.isfile(f"{T}/{s['dosya']}"), s['dosya']
    assert len(s['seo_baslik']) > 10 and len(s['seo_aciklama']) > 40, s
assert say == {'urun': 66, 'blog': 11, 'yazi': 231, 'ana': 11}, say
adresler = [s['adres'] for s in sayfalar]
assert len(adresler) == len(set(adresler)), 'aynı adres iki kez'
assert {s['dil'] for s in sayfalar} == set(DILLER)

GORSEL_KLASOR = {'hijyenlab-site': 'gorseller', 'hijyenlab-yeni-sayfalar': 'yeni-sayfalar/gorseller', 'hijyenlab-blog': 'blog/gorseller'}
GORSEL_UZANTI = ('.webp', '.jpg', '.jpeg', '.png', '.gif', '.svg', '.avif')


def kullanilmayan_gorseller():
    """16.12.2026 (madde 26): teslim/ altındaki hiçbir HTML/CSS (ve eklenti kodu) dosyasında adı geçmeyen görseller.
    Silinmez; yalnız eklenti zip'ine konmaz. Paylaşım kartları (paylasim/) sayfalar.json ile kullanıldığı için bu
    taramaya girmez."""
    adlar = set()
    kaynaklar = [f for f in glob.glob(T + '/**/*', recursive=True) if f.endswith(('.html', '.css', '.js'))]
    kaynaklar += [f for f in glob.glob(KAYNAK + '/**/*', recursive=True) if f.endswith(('.php', '.js', '.css'))]
    for f in kaynaklar:
        if os.path.isfile(f):
            adlar.update(re.findall(r'(?<![\w.-])([\w.-]+\.(?:webp|jpe?g|png|gif|svg|avif))', open(f, encoding='utf-8', errors='ignore').read()))
    out = set()
    for kl in GORSEL_KLASOR.values():
        for ad in os.listdir(f'{T}/{kl}'):
            if ad.lower().endswith(GORSEL_UZANTI) and ad not in adlar:
                out.add(f'{kl}/{ad}')
    return out


KULLANILMAYAN = kullanilmayan_gorseller()
if KULLANILMAYAN:
    print('Pakete konmayan (hiçbir sayfada kullanılmayan) görseller:', len(KULLANILMAYAN))
    for f in sorted(KULLANILMAYAN):
        print('   ', f)


TR_HARF = {'islak': 'ıslak', 'sicak': 'sıcak', 'soguk': 'soğuk', 'baskisiz': 'baskısız', 'baskili': 'baskılı', 'yesil': 'yeşil',
           'cay': 'çay', 'cicegi': 'çiçeği', 'katli': 'katlı', 'isiticisi': 'ısıtıcısı', 'resmi': 'resmî', 'sirket': 'şirket',
           'buzdolabinda': 'buzdolabında', 'buzdolabi': 'buzdolabı', 'ucakta': 'uçakta', 'gercek': 'gerçek', 'boyut': 'boyut',
           'ahsap': 'ahşap', 'altlikta': 'altlıkta', 'ornek': 'örnek', 'haritasi': 'haritası', 'dunya': 'dünya', 'ihracat': 'ihracat',
           'referans': 'referansı:', 'valiligi': 'Valiliği', 'istanbul': 'İstanbul', 'ankara': 'Ankara', 'ambalajsiz': 'ambalajsız'}


def insan_adi(ad):
    """Alt metni olmayan görsel için okunur başlık: 'logolu-islak-havlu-referans-hilton.webp' -> 'Logolu ıslak havlu referansı: hilton'."""
    k = ad.rsplit('.', 1)[0]
    if re.match(r'^(?:en|de|fr|es|ru|ro|ar|el|bg|it)-', k):
        return k[3:].replace('-', ' ').capitalize()
    s = ' '.join(TR_HARF.get(w, w) for w in k.split('-'))
    return s[:1].upper() + s[1:]


def gorsel_bilgi(sayfalar):
    """{'hijyenlab-site/ad.webp': {'t': başlık, 'a': alt metin}}: sayfalardaki <img> alt metinlerinden.
    Dil önekli görsel o dilin sayfasındaki metni, öneksiz görsel Türkçe metni alır; metni yoksa 'a' boştur. Telefon için küçük
    kopyalar (-480/-600/-800) kaydedilmez."""
    altlar = {}
    for s in sayfalar:
        h = open(f"{T}/{s['dosya']}", encoding='utf-8').read()
        for img in re.findall(r'<img\b[^>]*>', h):
            m = re.search(r'(?<![a-z-])(?:data-)?src="/wp-content/uploads/(hijyenlab-(?:site|yeni-sayfalar|blog))/([^"/?]+)(?:\?[^"]*)?"', img)
            a = re.search(r'alt="([^"]*)"', img)
            if m and a and a.group(1).strip():
                altlar.setdefault((m.group(1), m.group(2)), {}).setdefault(s['dil'], html.unescape(a.group(1)).strip())
    out = {}
    for k, kl in GORSEL_KLASOR.items():
        adlar = sorted(os.listdir(f'{T}/{kl}'))
        for ad in adlar:
            if not re.search(r'\.(webp|jpe?g|png)$', ad) or f'{kl}/{ad}' in KULLANILMAYAN:
                continue
            kok = re.sub(r'-(?:480|600|800)(\.[a-z]+)$', r'\1', ad)
            if kok != ad and any(x.startswith(kok.rsplit('.', 1)[0]) and x != ad for x in adlar):
                continue
            dil = ad[:2] if re.match(r'^(?:en|de|fr|es|ru|ro|ar|el|bg|it)-', ad) else 'tr'
            v = altlar.get((k, ad), {})
            alt = v.get(dil) or v.get('tr') or ''
            baslik = alt or insan_adi(ad)
            out[f'{k}/{ad}'] = {'t': baslik[:180], 'a': alt[:180]}
    # 27.12.2026: açıklaması olmayan görsel, aynı fotoğrafın başka boyundan alır; o da yoksa boş kalır (dosya adı yalnız başlıkta)
    kok_adi = lambda y: re.sub(r'(?:-ilk-ekran|-1200x1200|-\d{3,4})?\.\w+$', '', y)
    dolu = {}
    for y, b in out.items():
        if b['a']:
            dolu.setdefault(kok_adi(y), b['a'])
    for y, b in out.items():
        if not b['a'] and kok_adi(y) in dolu:
            b['a'] = b['t'] = dolu[kok_adi(y)]
    out['hijyenlab-site/hijyenlab-logo-kobalt.png'] = {'t': 'HijyenLab logosu', 'a': 'HijyenLab logosu'}
    out['hijyenlab-site/hijyenlab-site-simgesi-512.png'] = {'t': 'HijyenLab site simgesi', 'a': 'HijyenLab site simgesi'}
    return out


import datetime
_bugun = datetime.date.today()
SURUM = '1.3.' + _bugun.strftime('%Y%m%d')
PAKET = _bugun.strftime('%d.%m.%Y')

# zip: eklenti kodu + veri
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(glob.glob(KAYNAK + '/**/*', recursive=True)):
        if not os.path.isfile(f):
            continue
        if os.path.basename(f) == 'hijyenlab-kurulum.php':
            # 21.12.2026 (denetim 5 madde 25): her pakette sürüm tarihle artar, yönetim sayfasında paket tarihi görünür
            kod = open(f, encoding='utf-8').read()
            assert kod.count("'1.3.0'") == 1 and kod.count('Version:           1.3.0') == 1 and kod.count("define('HLK_PAKET', '')") == 1
            kod = (kod.replace('Version:           1.3.0', 'Version:           ' + SURUM)
                      .replace("define('HLK_SURUM', '1.3.0')", f"define('HLK_SURUM', '{SURUM}')")
                      .replace("define('HLK_PAKET', '')", f"define('HLK_PAKET', '{PAKET}')"))
            z.writestr('hijyenlab-kurulum/' + os.path.relpath(f, KAYNAK), kod)
        else:
            z.write(f, 'hijyenlab-kurulum/' + os.path.relpath(f, KAYNAK))
    z.writestr('hijyenlab-kurulum/veri/sayfalar.json', json.dumps(sayfalar, ensure_ascii=False, indent=0))
    for s in sayfalar:
        z.write(f"{T}/{s['dosya']}", 'hijyenlab-kurulum/veri/html/' + s['dosya'])
    for klasor, hedef in [('yeni-sayfalar/gorseller', 'hijyenlab-yeni-sayfalar'), ('blog/gorseller', 'hijyenlab-blog')]:
        for f in sorted(glob.glob(f'{T}/{klasor}/*')):
            if os.path.relpath(f, T) in KULLANILMAYAN:
                continue
            z.write(f, f'hijyenlab-kurulum/veri/gorseller/{hedef}/' + os.path.basename(f))
    for f in ['hijyenlab-paylasim-1200x630.jpg', 'hijyenlab-paylasim-1200x630-en.jpg', 'hijyenlab-logo-kobalt.svg', 'hijyenlab-logo-kobalt.png', 'hijyenlab-site-simgesi-512.png']:
        z.write(f'{T}/{f}', 'hijyenlab-kurulum/veri/gorseller/hijyenlab-site/' + f)
    for f in sorted(glob.glob(T + '/paylasim/*.jpg')):  # 09.12.2026: dil ve ürün paylaşım kartları
        z.write(f, 'hijyenlab-kurulum/veri/gorseller/hijyenlab-site/' + os.path.basename(f))
    for ad_ in sorted({s_['kare'].split('?')[0] for s_ in sayfalar}):
        z.write(f'{T}/google-kare/{ad_}', 'hijyenlab-kurulum/veri/gorseller/hijyenlab-site/' + ad_)
    for s_ in sayfalar:
        p_ = s_.get('paylasim', '')
        assert not p_ or '/' in p_ or os.path.isfile(f'{T}/{p_}') or os.path.isfile(f'{T}/paylasim/{p_}'), p_
    # ana sayfa görselleri: eklenti Hazırlıkta /wp-content/uploads/hijyenlab-site/ klasörüne kopyalar
    ana_gorsel = sorted(f for f in glob.glob(f'{T}/gorseller/*') if os.path.isfile(f) and os.path.relpath(f, T) not in KULLANILMAYAN)
    assert ana_gorsel, 'teslim/gorseller boş'
    for f in ana_gorsel:
        assert os.path.basename(f) not in ('hijyenlab-paylasim-1200x630.jpg', 'hijyenlab-paylasim-1200x630-en.jpg', 'hijyenlab-logo-kobalt.svg', 'hijyenlab-logo-kobalt.png', 'hijyenlab-site-simgesi-512.png'), f
        z.write(f, 'hijyenlab-kurulum/veri/gorseller/hijyenlab-site/' + os.path.basename(f))
    # 12.12.2026: Ortam Kütüphanesi için görsel başlık ve alt metinleri (eklenti Hazırlıkta okur)
    z.writestr('hijyenlab-kurulum/veri/gorsel-bilgi.json', json.dumps(gorsel_bilgi(sayfalar), ensure_ascii=False, indent=0))
    z.writestr('hijyenlab-kurulum/veri/kurum.json', json.dumps(kurum(), ensure_ascii=False))  # madde 10: şirket bilgisi
    for f in ['hijyenlab-baslik-kodu.html', 'llms.txt', 'hijyenlab-form-eposta.php']:
        z.write(f'{T}/{f}', 'hijyenlab-kurulum/veri/' + f)
print(OUT, 'sürüm', SURUM, say, 'ana sayfa görseli:', len(ana_gorsel), round(os.path.getsize(OUT) / 1e6, 1), 'MB')
