# Ürün ve blog sayfalarındaki Türkçe yazılı paket görsellerinin her dil için kendi dilinde sürümünü üretir
# ve yabancı dil sayfalarını bu görsellere bağlar. teslim3.py / blog_teslim.py / derle_it.py SONRASINDA çalıştırın.
# Kaynak: mock2/w_<dil> (diller/cevir/mockup.sh <dil> ile üretilir). Konumlandırma: TR görsel ↔ mock2/w2 (TR).
import sys, os, re, glob
sys.path.insert(0, os.path.dirname(__file__))
from dil_paket_es import uret, M
from PIL import Image
S = '/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/'
C = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/'
T = C + 'teslim/'
DILLER = sys.argv[1:] or ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']
J = {'rulo-islak-havlu-paketi': (S + 'urun_rulo/g/olcek-rulo.jpg', ['m_rulo.jpg']),
     'katli-islak-havlu-paketi': (S + 'urun_katli/g/olcek-katli.jpg', ['m_katli.jpg']),
     'islak-mendil-paketi': (S + 'urun_mendil/g/olcek-mendil.jpg', ['m_mendil.jpg']),
     'oshibori-paketi': (C + 'blog/g/olcek-oshibori.jpg', ['osh-paket.jpg']),
     'rulo-islak-havlu-paketi-olcek': (C + 'blog/g/olcek-rulo-k.jpg', ['m_rulo.jpg']),
     'katli-islak-havlu-paketi-olcek': (C + 'blog/g/olcek-katli-k.jpg', ['m_katli.jpg']),
     'islak-mendil-paketi-olcek': (C + 'blog/g/olcek-mendil-k.jpg', ['m_mendil.jpg']),
     'oshibori-paketi-olcek': (C + 'blog/g/olcek-oshibori-k.jpg', ['osh-paket.jpg']),
     'logolu-rulo-islak-havlu': (S + 'urun_rulo/g/rulo.jpg', ['m_rulo.jpg', 'm_rulo_renkli.jpg']),
     'logolu-katli-islak-havlu': (S + 'urun_katli/g/katli.jpg', ['m_katli.jpg', 'm_katli_renkli.jpg']),
     'logolu-islak-mendil': (S + 'urun_mendil/g/mendil.jpg', ['m_mendil.jpg', 'm_mendil_renkli.jpg']),
     'logolu-rulo-islak-havlu-beyaz-renkli': (C + 'blog/g/rulo-cift.jpg', ['m_rulo.jpg', 'm_rulo_renkli.jpg']),
     'logolu-oshibori': (S + 'sicaksoguk_taslak/g/oshibori.jpg', ['oshibori_sahne3.jpg']),
     'logolu-oshibori-renkli-zemin': (S + 'oshibori_taslak/g/renkli.jpg', ['oshibori_sahne3_renkli.jpg']),
     'logolu-oshibori-beyaz-renkli': (None, 'cikti/urunler/oshibori-hijyenlab-cift.jpg')}
KLASOR = {'yeni-sayfalar': T + 'yeni-sayfalar/gorseller/', 'blog': T + 'blog/gorseller/'}
SAYFA = {'yeni-sayfalar': 'yeni-sayfalar/{L}/*.html', 'blog': 'blog-diller/{L}/*.html'}
ad_re = '|'.join(sorted(map(re.escape, J), key=len, reverse=True))
for L in DILLER:
    lazim = set()
    for tip, desen in SAYFA.items():
        for p in glob.glob(T + desen.format(L=L)):
            t = open(p, encoding='utf-8').read()
            rx = re.compile(r'(/wp-content/uploads/hijyenlab-(yeni-sayfalar|blog)/)(' + ad_re + r')\.webp')
            for m in rx.finditer(t): lazim.add((m.group(2), m.group(3)))
            t2 = rx.sub(lambda m: m.group(1) + L + '-' + m.group(3) + '.webp', t)
            if t2 != t: open(p, 'w', encoding='utf-8').write(t2)
            # zaten bağlı olanlar
            for m in re.finditer(r'/wp-content/uploads/hijyenlab-(yeni-sayfalar|blog)/' + L + '-(' + ad_re + r')\.webp', t2): lazim.add((m.group(1), m.group(2)))
    for tip, ad in sorted(lazim):
        tr, src = J[ad]
        if tr is None: im = Image.open(M + f'w_{L}/' + src).convert('RGB')
        else: _, im = uret(tr, src, L)
        im.save(KLASOR[tip] + f'{L}-{ad}.webp', 'WEBP', quality=84, method=6)
    print(L, len(lazim), 'görsel')
