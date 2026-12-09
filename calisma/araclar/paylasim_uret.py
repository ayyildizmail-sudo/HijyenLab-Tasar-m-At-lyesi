# 09.12.2026 · Paylaşım (Open Graph) görselleri, 1200×630 JPG — teslim/paylasim/ altına yazılır.
# - Ana sayfa kartı her dilde kendi dilinde: hijyenlab-paylasim-1200x630-<dil>.jpg (tr ve en mevcut kartlarla aynı tasarım)
# - Ürün sayfası kartı: ürün adı + o dilin ürün görseli: paylasim-<urun>-<dil>.jpg
# Bloglar yazının kendi ilk görselini kullanır (yeni dosya gerekmez; eklenti_paketle.py ayarlar).
# Kullanım: python3 araclar/paylasim_uret.py   (Chromium + Playwright ve Google Fonts erişimi gerekir)
import os, re, glob, json, base64, subprocess, html, tempfile
from PIL import Image

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = K + '/teslim'
OUT = T + '/paylasim'
os.makedirs(OUT, exist_ok=True)

KART = {
    'tr': ('Logolu ıslak havlu ve Oshibori', 'Otel, restoran ve kurumlar için, kendi tesisimizde üretim.', 'Ücretsiz numune', '2 saatte tasarım'),
    'en': ('Custom printed wet towels & Oshibori', 'For hotels, restaurants and companies. Made in our own factory.', 'Free samples', 'Design in 2 hours'),
    'de': ('Erfrischungstücher mit Logo & Oshibori', 'Für Hotels, Restaurants und Unternehmen. Aus eigener Produktion.', 'Kostenlose Muster', 'Entwurf in 2 Stunden'),
    'fr': ('Serviettes rafraîchissantes personnalisées & Oshibori', 'Pour hôtels, restaurants et entreprises. Fabriqué dans notre usine.', 'Échantillons gratuits', 'Maquette en 2 heures'),
    'es': ('Toallitas húmedas con logo y Oshibori', 'Para hoteles, restaurantes y empresas. Fabricación propia.', 'Muestras gratuitas', 'Diseño en 2 horas'),
    'ru': ('Влажные полотенца с логотипом и Oshibori', 'Для отелей, ресторанов и компаний. Собственное производство.', 'Бесплатные образцы', 'Макет за 2 часа'),
    'ro': ('Șervețele umede personalizate și Oshibori', 'Pentru hoteluri, restaurante și companii. Producție proprie.', 'Mostre gratuite', 'Design în 2 ore'),
    'ar': ('مناشف مبللة مطبوعة بشعاركم', 'للفنادق والمطاعم والشركات، من إنتاج مصنعنا.', 'عينات مجانية', 'تصميم خلال ساعتين'),
    'el': ('Υγρές πετσέτες με λογότυπο και Oshibori', 'Για ξενοδοχεία, εστιατόρια και επιχειρήσεις. Δική μας παραγωγή.', 'Δωρεάν δείγματα', 'Σχέδιο σε 2 ώρες'),
    'bg': ('Мокри кърпи с лого и Oshibori', 'За хотели, ресторанти и фирми. Собствено производство.', 'Безплатни мостри', 'Дизайн за 2 часа'),
    'it': ('Salviette rinfrescanti personalizzate e Oshibori', 'Per hotel, ristoranti e aziende. Prodotte nel nostro stabilimento.', 'Campioni gratuiti', 'Bozza in 2 ore'),
}
FONT = {'ru': 'Commissioner', 'el': 'Commissioner', 'bg': 'Commissioner', 'ar': 'Noto Kufi Arabic'}


def veri(yol, tip):
    return f'data:{tip};base64,' + base64.b64encode(open(yol, 'rb').read()).decode()


LOGO = veri(T + '/hijyenlab-logo-kobalt.svg', 'image/svg+xml')
SAG = os.path.join(tempfile.gettempdir(), 'hl-kart-sag.jpg')
Image.open(T + '/hijyenlab-paylasim-1200x630.jpg').crop((600, 0, 1200, 630)).save(SAG, quality=92)


def sayfa(L, baslik, alt, c1, c2, gorsel, tam):
    f = FONT.get(L, 'Blinker')
    fam = f.replace(' ', '+')
    sag = (f'<div class="sag" style="background:url({gorsel}) center/cover"></div>' if tam else
           f'<div class="sag urun"><img src="{gorsel}"></div>')
    boy = 52 if len(baslik) <= 40 else 44 if len(baslik) <= 56 else 38
    return f'''<!doctype html><html lang="{L}" dir="{'rtl' if L == 'ar' else 'ltr'}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family={fam}:wght@400;700&display=block" rel="stylesheet"><style>
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;display:flex;font-family:'{f}',Arial,sans-serif;background:#fff}}
.sol{{width:600px;padding:56px 56px 48px;display:flex;flex-direction:column}}.logo{{height:72px;width:auto;align-self:flex-start}}
h1{{margin-top:auto;font-size:{boy}px;line-height:1.12;color:#1638c4;font-weight:700}}p{{margin-top:18px;font-size:23px;line-height:1.45;color:#333c46}}
.c{{margin-top:26px;display:flex;gap:10px;flex-wrap:wrap}}.c span{{background:#c9f0ff;color:#0b2286;font-weight:700;font-size:18px;padding:10px 18px;border-radius:999px}}
.sag{{width:600px;height:630px}}.urun{{background:#eef4ff;display:flex;align-items:center;justify-content:center;padding:40px}}.urun img{{max-width:100%;max-height:100%;object-fit:contain}}
</style></head><body><div class="sol"><img class="logo" src="{LOGO}"><h1>{html.escape(baslik)}</h1><p>{html.escape(alt)}</p>
<div class="c"><span>{html.escape(c1)}</span><span>{html.escape(c2)}</span></div></div>{sag}</body></html>'''


isler = []
for L, (b, a, c1, c2) in KART.items():
    if L in ('tr', 'en'):
        continue  # mevcut kartlar korunur
    isler.append((sayfa(L, b, a, c1, c2, veri(SAG, 'image/jpeg'), True), f'{OUT}/hijyenlab-paylasim-1200x630-{L}.jpg'))

for f in sorted(glob.glob(T + '/yeni-sayfalar/*/hijyenlab-*-*.html')):
    L = f.split('/')[-2]
    if L not in KART:
        continue
    urun = re.match(r'hijyenlab-(.+)-' + L + r'\.html', os.path.basename(f)).group(1)
    t = open(f, encoding='utf-8').read()
    m = re.search(r'<h1>(.*?)(?:<small>(.*?)</small>)?</h1>', t, re.S)
    g = (re.search(r'<div class="gorsel"><img src="/wp-content/uploads/hijyenlab-yeni-sayfalar/([^"]+)"', t)
         or re.search(r'<img [^>]*src="/wp-content/uploads/hijyenlab-yeni-sayfalar/([^"]+)"', t))
    if not m or not g:
        print('atlandı', f)
        continue
    yol = T + '/yeni-sayfalar/gorseller/' + g.group(1)
    png = os.path.join(tempfile.gettempdir(), 'hl-' + g.group(1) + '.png')
    Image.open(yol).convert('RGBA').save(png)
    bas = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
    alt = html.unescape(re.sub(r'<[^>]+>', '', m.group(2) or '')).strip() or KART[L][1]
    isler.append((sayfa(L, bas, alt, KART[L][2], KART[L][3], veri(png, 'image/png'), 'paketi' not in g.group(1) and 'isiticisi' not in g.group(1)), f'{OUT}/paylasim-{urun}-{L}.jpg'))

js = os.path.join(tempfile.gettempdir(), 'hl-kart.js')
iş = os.path.join(tempfile.gettempdir(), 'hl-kart.json')
json.dump([[h, o] for h, o in isler], open(iş, 'w'))
open(js, 'w').write('''const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
for(const [h,o] of JSON.parse(fs.readFileSync(process.argv[2]))){await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const png=await p.screenshot({type:'png'});fs.writeFileSync(o+'.png',png);}await b.close();})();''')
subprocess.run(['node', js, iş], check=True)
for _, o in isler:
    Image.open(o + '.png').convert('RGB').save(o, quality=84, optimize=True, progressive=True)
    os.remove(o + '.png')
print(len(isler), 'paylaşım görseli yazıldı →', OUT)
