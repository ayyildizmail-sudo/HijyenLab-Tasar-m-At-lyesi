"""Ana paylaşım kartlarının (1200x630) sağ yarısına o dilin renkli HijyenLab paketini yerleştirir.

paylasim_uret.py sonunda çağrılır; tek başına da çalışır: python3 araclar/paylasim_paket.py
Sol yarı (yazı) aynen kalır; sağ yarı açık mavi geçiş + hafif eğik paket + gölge olur.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gorsel_adlari as g  # noqa: E402

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(KOK, 'teslim')


def kart(src, pkt, out, rtl=False):
    im = Image.open(src).convert('RGB')
    W, H = im.size
    x0 = 600
    yer = 0 if rtl else x0  # 19.12.2026: Arapçada (sağdan sola) yazı sağ yarıda, paket sol yarıya
    sag = Image.new('RGB', (W - x0, H))
    d = ImageDraw.Draw(sag)
    for y in range(H):  # açık mavi dikey geçiş
        t = y / H
        c = tuple(int(a + (b - a) * t) for a, b in zip((238, 244, 252), (222, 233, 248)))
        d.line([(0, y), (W - x0, y)], fill=c)
    p = Image.open(pkt).convert('RGBA')
    w = 540
    p = p.resize((w, int(p.height * w / p.width)), Image.LANCZOS).rotate(-8, expand=True, resample=Image.BICUBIC)
    gol = Image.new('RGBA', p.size, (0, 0, 0, 0))
    gol.putalpha(p.split()[3].point(lambda v: int(v * 0.28)))
    gol = gol.filter(ImageFilter.GaussianBlur(18))
    sag = sag.convert('RGBA')
    px, py = (sag.width - p.width) // 2, (H - p.height) // 2
    sh = Image.new('RGBA', sag.size, (0, 0, 0, 0))
    sh.paste((20, 40, 120, 255), (px + 10, py + 26), gol.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(6))
    sh.putalpha(sh.split()[3].point(lambda v: int(v * 0.5)))
    sag.alpha_composite(sh)
    sag.alpha_composite(p, (px, py))
    im.paste(sag.convert('RGB'), (yer, 0))
    im.save(out, quality=88)


def hepsi():
    for L in ['tr'] + g.DILLER:
        pkt = os.path.join(T, 'gorseller', 'renkli-baskili-islak-havlu-paketi.webp' if L == 'tr'
                           else g.yeni_ad(L + '-renkli-baskili-islak-havlu-paketi.webp'))
        if L == 'tr':
            fs = [T + '/hijyenlab-paylasim-1200x630.jpg']
        elif L == 'en':
            fs = [T + '/hijyenlab-paylasim-1200x630-en.jpg', T + '/paylasim/hijyenlab-paylasim-1200x630-en.jpg']
        else:
            fs = [T + '/paylasim/hijyenlab-paylasim-1200x630-%s.jpg' % L]
        for f in fs:
            if os.path.exists(f):
                kart(f, pkt, f, rtl=(L == 'ar'))
    print('ana paylaşım kartlarına paket yerleştirildi')


if __name__ == '__main__':
    hepsi()
