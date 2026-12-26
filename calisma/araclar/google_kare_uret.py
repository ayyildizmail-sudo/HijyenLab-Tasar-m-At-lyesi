# 25.12.2026 · Google için kare sayfa görselleri (1200×1200 WebP) → teslim/google-kare/
# Google arama sonucunda küçük fotoğrafı kare gösterir; geniş paylaşım kartları yarım kalıyordu. Kural: konu ortada ve
# tam görünür, üzerine yazı eklenmez (paketin kendi baskısı hariç).
# Ürünler birbirine göre gerçek oranda: rulo paket 17 cm · sarılı rulo 13 cm (çap ~3) · ıslak mendil paketi 12 cm · koli 60×40×20 cm. Ziyaretçi sayfada görmez; eklenti arama motoruna bildirir.
# Dosya adı: google-<sayfa grubu>-<dil>.webp; her dilde aynı olan görsel tek dosyadır: google-<sayfa grubu>.webp
# Kullanım: python3 araclar/google_kare_uret.py [çıktı klasörü]
import os
import sys
from concurrent.futures import ProcessPoolExecutor

from PIL import Image, ImageFilter

sys.path.insert(0, os.environ.get('ARACLAR') or os.path.dirname(os.path.abspath(__file__)))
from uzman_d9_gorsel_ad import tr_karsilik  # noqa: E402

T = os.path.join(os.path.dirname(sys.path[0]), 'teslim')
OUT = sys.argv[1] if len(sys.argv) > 1 else T + '/google-kare'
DILLER = 'tr en de fr es it ro ru bg el ar'.split()
N = 1200
KL = {'g': 'gorseller', 'y': 'yeni-sayfalar/gorseller', 'b': 'blog/gorseller'}

AD = {}  # (klasör, dil, Türkçe ad) -> dosya
for k, d in KL.items():
    for f in sorted(os.listdir(f'{T}/{d}')):
        if f.endswith('.webp'):
            L = f[:2] if f[2:3] == '-' and f[:2] in DILLER else 'tr'
            AD.setdefault((k, L, tr_karsilik(f)), f'{T}/{d}/{f}')
for (k, L, a), y in list(AD.items()):  # 26.12.2026: blogdaki eş kopyalar kaldırıldı, tek kopya yeni-sayfalar/gorseller'de
    if k == 'y':
        AD.setdefault(('b', L, a), y)


def ac(k, L, ad):
    return Image.open(AD[(k, L, ad + '.webp')]).convert('RGBA')


def dolu(i):  # gölge dışındaki dolu alan
    return i.getchannel('A').point(lambda v: 255 if v > 200 else 0).getbbox()


def zemin():
    g = Image.linear_gradient('L').resize((N, N))
    return Image.composite(Image.new('RGB', (N, N), (214, 227, 247)), Image.new('RGB', (N, N), (240, 246, 254)), g).convert('RGBA')


def koy(z, i, w, cy, cx=600):
    b = dolu(i)
    o = w / (b[2] - b[0])
    j = i.resize((round(i.width * o), round(i.height * o)), Image.LANCZOS)
    t = Image.new('RGBA', z.size)
    t.paste(j, (round(cx - (b[0] + b[2]) / 2 * o), round(cy - (b[1] + b[3]) / 2 * o)))
    z.alpha_composite(t)


HAVLU = os.path.join(sys.path[0], 'kaynak', 'google-kare')  # gerçek ürün fotoğraflarından hazırlanmış havlular


def havlu(ad, w, cy, cx=600):  # gölgeli havlu
    def f(z, L):
        i = Image.open(f'{HAVLU}/{ad}.png').convert('RGBA')
        i = i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
        x, y = round(cx - w / 2), round(cy - i.height / 2)
        s = Image.new('L', z.size)
        s.paste(i.getchannel('A').point(lambda v: v * 105 // 255), (x, y + 20))
        s = s.filter(ImageFilter.GaussianBlur(20))
        z.alpha_composite(Image.merge('RGBA', [Image.new('L', z.size, v) for v in (40, 58, 95)] + [s]))
        t = Image.new('RGBA', z.size)
        t.paste(i, (x, y))
        z.alpha_composite(t)
    return f


def sahne(yol, x=.5):  # fotoğraf zemini; x: yatay odak
    i = Image.open(yol).convert('RGB')
    s = min(i.size)
    a = round((i.width - s) * x)
    u = round((i.height - s) / 2)
    return i.crop((a, u, a + s, u + s)).resize((N, N), Image.LANCZOS).convert('RGBA')


def foto(k, ad, x=.5):
    return lambda L: sahne(f'{T}/{KL[k]}/{ad}.webp', x)


def paket(*p, z=None):
    def f(L):
        r = z(L).filter(ImageFilter.GaussianBlur(5)) if z else zemin()  # arka plan hafif bulanık: ürün öne çıkar, dosya küçülür
        for q in p:
            if callable(q):
                q(r, L)
                continue
            (k, ad), *y = q
            koy(r, ac(k, L if (k, L, ad + '.webp') in AD else 'tr', ad), *y)
        return r
    return f


R = ('y', 'rulo-islak-havlu-paketi')
M = ('g', 'renkli-baskili-islak-havlu-paketi')
KT = ('y', 'katli-islak-havlu-paketi')
MN = ('y', 'islak-mendil-paketi')
ACIK = havlu('yari-acik-rulo-havlu', 676, 320)
OSH = ('y', 'oshibori-paketi')
OSHR = ('y', 'logolu-oshibori-renkli-zemin')
ISI = ('y', 'islak-havlu-isiticisi-bm41')
AHS = ('b', 'ahsap-tabakta-rulo-sicak-havlu')
LIM = ('b', 'limon-kokulu-islak-havlu')

# grup: (çizim, dile göre değişir mi)
SAYFA = {
    'ana': (paket((M, 960, 335), (R, 960, 865)), 1),
    'urun-rulo': (paket(ACIK, (R, 884, 870)), 1),
    'urun-katli': (paket((KT, 960, 600)), 1),
    'urun-mendil': (paket((MN, 960, 600)), 1),
    'urun-oshibori': (paket((OSH, 1000, 400), havlu('oshibori-havlu', 727, 850)), 1),
    'urun-isitici': (paket((ISI, 1080, 600)), 0),
    'urun-sicak-soguk': (paket((AHS, 1060, 600)), 0),
    'blog-01': (paket((R, 960, 335), (M, 960, 865)), 1),
    'blog-02': (foto('y', 'pamuklu-oshibori-havlu-yesil-cay'), 0),
    'blog-03': (paket((AHS, 900, 365, 625), (R, 770, 900)), 1),
    'blog-04': (paket((('y', 'rulo-islak-havlu-paketi-gercek-boyut'), 690, 215), (('y', 'katli-islak-havlu-paketi-gercek-boyut'), 568, 600), (('y', 'islak-mendil-paketi-gercek-boyut'), 487, 975)), 1),
    'blog-05': (paket((('g', 'islak-havlu-ambalaj-tasarimi'), 960, 330), (M, 960, 865)), 1),
    'blog-06': (paket((('g', 'selefonlu-baskili-islak-havlu-paketi'), 1080, 600)), 1),
    'blog-07': (paket((('b', 'flambeau-cicegi-kokulu-islak-havlu'), 460, 325, 325), (LIM, 440, 325, 875), (('b', 'mandalina-kokulu-islak-havlu'), 440, 875, 325), (('b', 'yesil-cay-kokulu-islak-havlu'), 460, 875, 875)), 0),
    'blog-08': (paket((R, 1000, 860), z=foto('y', 'otelde-oshibori-karsilama-havlusu')), 1),
    'blog-09': (paket((LIM, 470, 325), (MN, 800, 855)), 1),
    'blog-10': (paket((OSHR, 1000, 600)), 1),
    'blog-11': (paket((R, 1080, 600)), 1),
    'blog-12': (paket((R, 660, 255), (R, 660, 600), (R, 660, 945)), 1),
    'blog-13': (paket((MN, 780, 830), z=foto('g', 'restoran-logolu-islak-mendil-1200')), 1),
    'blog-14': (paket(ACIK, (('g', 'baskisiz-rulo-islak-havlu'), 884, 870)), 0),
    'blog-15': (foto('y', 'islak-havlu-isiticisi-bm41-tezgah'), 0),
    'blog-16': (paket((R, 1000, 880), z=foto('y', 'ucakta-oshibori-sicak-havlu', .35)), 1),
    'blog-17': (paket((M, 1030, 350), (MN, 727, 880)), 1),
    'blog-18': (paket((LIM, 410, 310), (R, 1000, 850)), 1),
    'blog-19': (paket((MN, 780, 850), z=foto('y', 'restoranda-oshibori-servisi', .5)), 1),
    'blog-20': (paket((R, 980, 850), z=foto('y', 'spada-oshibori-sicak-havlu', .5)), 1),
    'blog-21': (paket((('b', 'blog-koli-20x40x60-cm'), 980, 440, 640), (R, 290, 960, 265), (R, 290, 960, 600), (R, 290, 960, 935)), 1),
}


ADLAR = dict(x.rstrip('\n').split('\t') for x in list(open(sys.path[0] + '/google_kare_adlari.tsv', encoding='utf-8'))[1:])


def yap(a):
    g, L = a
    f, d = SAYFA[g]
    ad = ADLAR[f'{g}-{L}' if d else g]  # 26.12.2026: açıklayıcı dosya adları (google_kare_adlari.tsv)
    f(L).convert('RGB').save(f'{OUT}/{ad}', quality=62, method=6)
    return ad


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    isler = [(g, L) for g, (_, d) in SAYFA.items() for L in (DILLER if d else ['tr'])]
    with ProcessPoolExecutor() as x:
        r = list(x.map(yap, isler))
    print(len(r), 'kare görsel →', OUT, round(sum(os.path.getsize(f'{OUT}/{a}') for a in r) / 1e6, 1), 'MB')
