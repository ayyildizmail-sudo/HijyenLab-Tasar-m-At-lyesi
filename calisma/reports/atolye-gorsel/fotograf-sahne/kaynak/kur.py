import sys
from PIL import Image, ImageFilter, ImageEnhance, ImageOps
D = '/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/'
G = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/gorseller/'
W, H = 1680, 860
# ad: (foto, crop_y0_frac, paket, cx, cy, genişlik_frac, açı, basık, ısı, ikinci paket opsiyonel)
S = {
 's1': ('p25358051', .22, 'logolu-islak-havlu-paketi-sheraton', .42, .74, .30, -7, .82, .10, None),
 's2': ('p1907642', .12, 'logolu-islak-havlu-paketi-movenpick', .26, .34, .31, -16, .85, .08, None),
 's3': ('p35492145', .22, 'logolu-islak-havlu-paketi-divan', .74, .82, .30, 6, .80, .12, None),
 's4': ('p33674436', .565, 'logolu-islak-havlu-paketi-rixos', .50, .80, .33, -4, .84, .06, None),
 's5': ('p11021165', .54, 'logolu-islak-havlu-paketi-swissotel', .30, .74, .30, -24, .86, .10, None),
}

def sahne(k):
    f, y0, pk, cx, cy, wf, aci, bas, isi, _ = S[k]
    im = Image.open(D + 'foto/' + f + '.jpg').convert('RGB')
    s = W / im.width
    im = im.resize((W, round(im.height * s)), Image.LANCZOS)
    top = round(y0 * im.height)
    top = min(top, im.height - H)
    im = im.crop((0, top, W, top + H)).convert('RGBA')
    p = Image.open(G + pk + '.webp').convert('RGBA')
    p = p.crop(p.getbbox())
    pw = round(W * wf)
    p = p.resize((pw, round(p.height * pw / p.width * bas)), Image.LANCZOS)
    p = p.filter(ImageFilter.UnsharpMask(1.2, 60, 2))
    # sahne ışığına uyum: hafif sıcaklık ve parlaklık
    r, g, b, a = p.split()
    rgb = Image.merge('RGB', (r, g, b))
    ton = Image.new('RGB', rgb.size, (255, 214, 170))
    rgb = Image.blend(rgb, Image.composite(ton, rgb, Image.new('L', rgb.size, 255)), isi)
    rgb = ImageEnhance.Brightness(rgb).enhance({'s1':.96,'s2':.97,'s3':.74,'s4':.95,'s5':.95}[k])
    p = Image.merge('RGBA', (*rgb.split(), a))
    p = p.rotate(aci, expand=True, resample=Image.BICUBIC)
    x = round(cx * W - p.width / 2); y = round(cy * H - p.height / 2)
    a = p.getchannel('A')
    # klasik 3 katman gölge
    for (dy, bl, op) in [(4, 4, .38), (14, 16, .30), (34, 40, .22)]:
        sh = Image.new('RGBA', p.size, (10, 12, 30, 0))
        sh.putalpha(a.point(lambda v: int(v * op)))
        pad = bl * 3
        big = Image.new('RGBA', (p.width + 2 * pad, p.height + 2 * pad), (0, 0, 0, 0))
        big.paste(sh, (pad, pad), sh)
        big = big.filter(ImageFilter.GaussianBlur(bl))
        im.alpha_composite(big, (x - pad, y - pad + dy)) if x - pad >= 0 and y - pad + dy >= 0 else im.paste(big, (x - pad, y - pad + dy), big)
    im.paste(p, (x, y), p)
    return im.convert('RGB')

for k in (sys.argv[1:] or S):
    sahne(k).save(D + 'foto/' + k + '.jpg', quality=88)
print('ok')
