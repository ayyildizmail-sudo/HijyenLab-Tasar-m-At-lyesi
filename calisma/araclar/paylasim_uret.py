# 09.12.2026 · Paylaşım (Open Graph) görselleri, 1200×630 JPG — teslim/paylasim/ altına yazılır.
# - Ana sayfa kartı her dilde kendi dilinde: hijyenlab-paylasim-1200x630-<dil>.jpg (tr ve en mevcut kartlarla aynı tasarım)
# - Ürün sayfası kartı: ürün adı + o dilin ürün görseli: paylasim-<urun>-<dil>.jpg
# - Blog yazısı kartı (12.12.2026): yazı başlığı + yazının ilk görseli, saydamlık yok: paylasim-blog-<no>-<dil>.jpg
#   (eklenti_paketle.py bunları kullanır). Isıtıcı ve sıcak/soğuk servis kartlarında ürüne özel etiketler (CIP).
# - TR ve EN ana sayfa kartı da buradan üretilir (teslim/ kökündeki iki dosya); sağdaki fotoğraf araclar/kaynak/paylasim-sag.jpg.
# Kullanım: python3 araclar/paylasim_uret.py   (Chromium + Playwright ve Google Fonts erişimi gerekir)
import os, re, glob, json, base64, subprocess, html, tempfile
from PIL import Image
import sys as _sys; _sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uzman_d9_gorsel_ad import tr_karsilik as _tr_ad  # 12.12.2026: dile özgü görsel adı -> Türkçe ad (ürün/fotoğraf ayrımı için)

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = K + '/teslim'
OUT = T + '/paylasim'
os.makedirs(OUT, exist_ok=True)

KART = {
    'tr': ('Logolu ıslak havlu ve oshibori', 'Otel, restoran ve kurumlar için, kendi tesisimizde üretim.', 'Ücretsiz numune', '2 saatte tasarım'),
    'en': ('Custom printed wet towels & oshibori', 'For hotels, restaurants and companies. Made in our own factory.', 'Free samples', 'Design in 2 hours'),
    'de': ('Erfrischungstücher mit Logo & Oshibori', 'Für Hotels, Restaurants und Unternehmen. Aus eigener Produktion.', 'Kostenlose Muster', 'Entwurf in 2 Stunden'),
    'fr': ('Serviettes rafraîchissantes personnalisées & oshibori', 'Pour hôtels, restaurants et entreprises. Fabriqué dans notre usine.', 'Échantillons gratuits', 'Maquette en 2 heures'),
    'es': ('Toallitas húmedas con logo y oshibori', 'Para hoteles, restaurantes y empresas. Fabricación propia.', 'Muestras gratuitas', 'Diseño en 2 horas'),
    'ru': ('Влажные полотенца с логотипом и oshibori', 'Для отелей, ресторанов и компаний. Собственное производство.', 'Бесплатные образцы', 'Макет за 2 часа'),
    'ro': ('Șervețele umede personalizate și oshibori', 'Pentru hoteluri, restaurante și companii. Producție proprie.', 'Mostre gratuite', 'Design în 2 ore'),
    'ar': ('مناشف مبللة مطبوعة بشعاركم', 'للفنادق والمطاعم والشركات، من إنتاج مصنعنا.', 'عينات مجانية', 'تصميم خلال ساعتين'),
    'el': ('Υγρές πετσέτες με λογότυπο και oshibori', 'Για ξενοδοχεία, εστιατόρια και επιχειρήσεις. Δική μας παραγωγή.', 'Δωρεάν δείγματα', 'Σχέδιο σε 2 ώρες'),
    'bg': ('Мокри кърпи с лого и oshibori', 'За хотели, ресторанти и фирми. Собствено производство.', 'Безплатни мостри', 'Дизайн за 2 часа'),
    'it': ('Salviette rinfrescanti personalizzate e oshibori', 'Per hotel, ristoranti e aziende. Prodotte nel nostro stabilimento.', 'Campioni gratuiti', 'Bozza in 2 ore'),
}
FONT = {'ru': 'Commissioner', 'el': 'Commissioner', 'bg': 'Commissioner', 'ar': 'Noto Kufi Arabic'}


def veri(yol, tip):
    return f'data:{tip};base64,' + base64.b64encode(open(yol, 'rb').read()).decode()


LOGO = veri(T + '/hijyenlab-logo-kobalt.svg', 'image/svg+xml')
SAG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'paylasim-sag.jpg')  # ana sayfa kartının sağ yarısı


# Ürüne özel etiketler (12.12.2026, ajans denetimi): ısıtıcı ve sıcak/soğuk servis kartında "ücretsiz numune / 2 saatte
# tasarım" yerine ürüne uyan iki etiket.
CIP = {
    'isitici': {
        'tr': ('70–80°C · BM41', 'Havluyla birlikte %10 indirim'), 'en': ('70–80°C · BM41', '10% off with your towels'),
        'de': ('70–80 °C · BM41', '10 % Rabatt mit Ihren Tüchern'), 'fr': ('70–80 °C · BM41', '10 % de remise avec vos serviettes'),
        'es': ('70–80°C · BM41', '10 % de descuento con sus toallas'), 'ru': ('70–80 °C · BM41', 'Скидка 10 % вместе с полотенцами'),
        'ro': ('70–80°C · BM41', '10% reducere împreună cu șervețelele'), 'ar': ('BM41 · 70–80°C', 'خصم 10% مع المناشف'),
        'el': ('70–80°C · BM41', 'Έκπτωση 10% μαζί με τις πετσέτες'), 'bg': ('70–80 °C · BM41', '10% отстъпка заедно с кърпите'),
        'it': ('70–80°C · BM41', 'Sconto del 10% con le salviette'),
    },
    'sicak-soguk': {
        'tr': ('Isıtıcı + havlu birlikte', 'Isıtıcıda %10 indirim'), 'en': ('Warmer + towels together', '10% off the warmer'),
        'de': ('Wärmer + Tücher zusammen', '10 % Rabatt auf den Wärmer'), 'fr': ('Réchauffeur + serviettes ensemble', '10 % de remise sur le réchauffeur'),
        'es': ('Calentador + toallas juntos', '10 % de descuento en el calentador'), 'ru': ('Нагреватель + полотенца вместе', 'Скидка 10 % на нагреватель'),
        'ro': ('Încălzitor + șervețele împreună', '10% reducere la încălzitor'), 'ar': ('جهاز التسخين + المناشف معًا', 'خصم 10% على جهاز التسخين'),
        'el': ('Θερμαντήρας + πετσέτες μαζί', 'Έκπτωση 10% στον θερμαντήρα'), 'bg': ('Нагревател + кърпи заедно', '10% отстъпка за нагревателя'),
        'it': ('Riscaldatore + salviette insieme', 'Sconto del 10% sul riscaldatore'),
    },
}


def sayfa(L, baslik, alt, cipler, gorsel, tam):
    f = FONT.get(L, 'Blinker')
    fam = f.replace(' ', '+')
    sag = (f'<div class="sag" style="background:url({gorsel}) center/cover"></div>' if tam else
           f'<div class="sag urun"><img src="{gorsel}"></div>')
    boy = 52 if len(baslik) <= 40 else 44 if len(baslik) <= 56 else 38 if len(baslik) <= 80 else 34
    baslik = re.sub(r'(?<=[A-Z])-(?=\d)', '\u2011', baslik)  # "RTD-23A" satır sonunda bölünmez
    altp = f'<p>{html.escape(alt)}</p>' if alt else ''
    cip = ''.join(f'<span>{html.escape(c)}</span>' for c in cipler)
    return f'''<!doctype html><html lang="{L}" dir="{'rtl' if L == 'ar' else 'ltr'}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family={fam}:wght@400;700&display=block" rel="stylesheet"><style>
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;display:flex;font-family:'{f}',Arial,sans-serif;background:#fff}}
.sol{{width:600px;padding:56px 56px 48px;display:flex;flex-direction:column}}.logo{{height:72px;width:auto;align-self:flex-start}}
h1{{margin-top:auto;font-size:{boy}px;line-height:1.12;color:#1638c4;font-weight:700}}p{{margin-top:18px;font-size:23px;line-height:1.45;color:#333c46}}
.c{{margin-top:26px;display:flex;gap:10px;flex-wrap:wrap}}.c span{{background:#c9f0ff;color:#0b2286;font-weight:700;font-size:18px;padding:10px 18px;border-radius:999px}}
.sag{{width:600px;height:630px;flex:none}}.urun{{background:#eef4ff;display:flex;align-items:center;justify-content:center;padding:40px}}.urun img{{max-width:100%;max-height:100%;object-fit:contain}}
</style></head><body><div class="sol"><img class="logo" src="{LOGO}"><h1>{html.escape(baslik)}</h1>{altp}
<div class="c">{cip}</div></div>{sag}</body></html>'''


def png_yap(yol):
    """Görseli saydamlığı olmayan PNG'ye çevirir (saydam alan açık mavi zemin rengine karışır)."""
    png = os.path.join(tempfile.gettempdir(), 'hl-' + os.path.basename(yol) + '.png')
    im = Image.open(yol).convert('RGBA')
    zemin = Image.new('RGBA', im.size, (238, 244, 255, 255))
    zemin.alpha_composite(im)
    zemin.convert('RGB').save(png)
    return png, im.size


isler = []
for L, (b, a, c1, c2) in KART.items():
    hedef = (T + '/hijyenlab-paylasim-1200x630.jpg' if L == 'tr' else T + '/hijyenlab-paylasim-1200x630-en.jpg' if L == 'en'
             else f'{OUT}/hijyenlab-paylasim-1200x630-{L}.jpg')
    isler.append((sayfa(L, b, a, (c1, c2), veri(SAG, 'image/jpeg'), True), hedef))

for f in sorted(glob.glob(T + '/yeni-sayfalar/*/hijyenlab-*-*.html')):
    L = f.split('/')[-2]
    if L not in KART:
        continue
    urun = re.match(r'hijyenlab-(.+)-' + L + r'\.html', os.path.basename(f)).group(1)
    t = open(f, encoding='utf-8').read()
    m = re.search(r'<h1>(.*?)(?:<small>(.*?)</small>)?</h1>', t, re.S)
    g = (re.search(r'<div class="gorsel"><img src="/wp-content/uploads/hijyenlab-yeni-sayfalar/([^"?]+)[^"]*"', t)
         or re.search(r'<img (?![^>]*class="hl-bh")[^>]*src="/wp-content/uploads/hijyenlab-yeni-sayfalar/([^"?]+)[^"]*"', t))  # buhar katmanı değil
    if not m or not g:
        print('atlandı', f)
        continue
    png, _ = png_yap(T + '/yeni-sayfalar/gorseller/' + g.group(1))
    bas = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
    alt = html.unescape(re.sub(r'<[^>]+>', '', m.group(2) or '')).strip() or KART[L][1]
    cip = CIP.get(urun, {}).get(L, (KART[L][2], KART[L][3]))
    isler.append((sayfa(L, bas, alt, cip, veri(png, 'image/png'), 'paketi' not in _tr_ad(g.group(1)) and 'isiticisi' not in _tr_ad(g.group(1))), f'{OUT}/paylasim-{urun}-{L}.jpg'))

# Blog yazısı kartları: başlık + yazının ilk görseli (fotoğraf geniş ve saydamsızsa sağ yarıyı doldurur, değilse açık mavi zeminde)
BLOG_ETIKET = {'tr': 'HijyenLab Blog', 'ar': 'مدونة HijyenLab'}
for L in KART:
    klasor = T + '/blog' if L == 'tr' else f'{T}/blog-diller/{L}'
    st = open(klasor + '/seo-basliklar-ve-adresler.txt', encoding='utf-8').read()
    for m in re.finditer(r'^(\d\d)\s+Adres:\s+\S+\n\s+Dosya:\s+(\S+)', st, re.M):
        n, dosya = m.group(1), m.group(2)
        if n == '00':
            continue
        t = open(f'{klasor}/{dosya}', encoding='utf-8').read()
        h = re.search(r'<h1[^>]*>(.*?)</h1>', t, re.S)
        g = re.search(r'<img [^>]*src="/wp-content/uploads/(hijyenlab-blog|hijyenlab-site|hijyenlab-yeni-sayfalar)/([^"?]+)[^"]*"', t)
        if not h or not g:
            print('atlandı', dosya)
            continue
        bas = html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h.group(1)))).strip()
        kay = T + {'hijyenlab-blog': '/blog/gorseller/', 'hijyenlab-site': '/gorseller/', 'hijyenlab-yeni-sayfalar': '/yeni-sayfalar/gorseller/'}[g.group(1)] + g.group(2)
        im = Image.open(kay)
        saydam = im.mode in ('RGBA', 'LA', 'P') and 'A' in im.convert('RGBA').getbands() and im.convert('RGBA').getextrema()[3][0] < 250
        png, (w, hh) = png_yap(kay)
        tam = not saydam and w >= 600 and 0.75 <= w / hh <= 1.3  # geniş görsel kırpılmasın: açık mavi zeminde bütünüyle
        isler.append((sayfa(L, bas, '', (BLOG_ETIKET.get(L, 'HijyenLab Blog'),), veri(png, 'image/png'), tam), f'{OUT}/paylasim-blog-{n}-{L}.jpg'))

js = os.path.join(tempfile.gettempdir(), 'hl-kart.js')
iş = os.path.join(tempfile.gettempdir(), 'hl-kart.json')
json.dump([[h, o] for h, o in isler], open(iş, 'w'))
open(js, 'w').write('''const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
for(const [h,o] of JSON.parse(fs.readFileSync(process.argv[2]))){await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const png=await p.screenshot({type:'png'});fs.writeFileSync(o+'.png',png);}await b.close();})();''')
subprocess.run(['node', js, iş], check=True)
for _, o in isler:
    Image.open(o + '.png').convert('RGB').save(o, quality=82, optimize=True, progressive=True)
    os.remove(o + '.png')
print(len(isler), 'paylaşım görseli yazıldı →', OUT)

# Ana kartların sağ yarısı: o dilin renkli paketi (Yapı 18)
import paylasim_paket  # noqa: E402
paylasim_paket.hepsi()
