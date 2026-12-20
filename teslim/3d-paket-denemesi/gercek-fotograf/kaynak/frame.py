from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import math
W,H = 1920,1080
F='site3/fonts/Blinker-'
# background: site navy radial
bg = Image.new('RGB',(W,H)); px = bg.load()
cx,cy = W*.62, H*.58
for y in range(H):
    for x in range(0,W):
        d = math.hypot((x-cx)/(W*.9),(y-cy)/(H*.8)); t = min(1,d)
        c0,c1,c2 = (24,51,143),(12,31,102),(4,10,40)
        if t<.45: k=t/.45; c=[c0[i]+(c1[i]-c0[i])*k for i in range(3)]
        else: k=(t-.45)/.55; c=[c1[i]+(c2[i]-c1[i])*k for i in range(3)]
        px[x,y]=tuple(int(v) for v in c)
im = bg.convert('RGBA')
# plate (3D render), transparent
pl = Image.open('plate.png'); pl = pl.crop(pl.getbbox()); s = 980/pl.width; pl = pl.resize((980,int(pl.height*s)), Image.LANCZOS)
PX, PY = 1290-490, 900-pl.height
im.alpha_composite(pl,(PX,PY))
top_y = PY + int(pl.height*.36)   # plate top centre line
# real towel cut from the warehouse photo
r = Image.open('roll_cut.png'); r = r.crop(r.getbbox()); r = r.rotate(-31, resample=Image.BICUBIC, expand=True); r = r.crop(r.getbbox())
s = 720/r.width; r = r.resize((720,int(r.height*s)), Image.LANCZOS)
RX, RY = 1290-r.width//2-10, top_y - r.height + 70
# brighten the photo to a clean white, keep the texture
from PIL import ImageEnhance
rgb = r.convert('RGB'); rgb = ImageEnhance.Brightness(rgb).enhance(1.12); rgb = ImageEnhance.Contrast(rgb).enhance(1.12)
r = Image.merge('RGBA', (*rgb.split(), r.split()[3]))
# soft contact shadow: an ellipse under the roll
sh = Image.new('RGBA', (W, H), (0,0,0,0)); sd = ImageDraw.Draw(sh)
sd.ellipse((RX+40, RY+r.height-70, RX+r.width-20, RY+r.height-10), fill=(50,28,8,150))
sh = sh.filter(ImageFilter.GaussianBlur(18)); im.alpha_composite(sh)
im.alpha_composite(r,(RX,RY))
# packet leaning at the front
pk = Image.open('site3/img/bordo.webp').convert('RGBA'); pk = pk.resize((470,214), Image.LANCZOS).rotate(3, resample=Image.BICUBIC, expand=True)
pa = pk.split()[3]
psh = Image.new('RGBA', pk.size, (0,4,20,0)); psh.putalpha(pa.point(lambda v: v*.6)); psh = psh.filter(ImageFilter.GaussianBlur(16))
KX, KY = 1380, 800
im.alpha_composite(psh,(KX+14,KY+22)); im.alpha_composite(pk,(KX,KY))
# text, same as the page
d = ImageDraw.Draw(im)
d.text((120,388),'HİJYENLAB',font=ImageFont.truetype(F+'SemiBold.ttf',24),fill='#9fe2ff',spacing=4)
d.multiline_text((120,428),'Islak havlu, mendil\nve oshibori.',font=ImageFont.truetype(F+'Bold.ttf',82),fill='white',spacing=2)
d.text((122,630),'Logonuzu gönderin, tasarımı ücretsiz hazırlayalım.',font=ImageFont.truetype(F+'Regular.ttf',30),fill='#c9f0ff')
d.rounded_rectangle((120,700,520,778),radius=39,fill='#25d366')
d.text((320,739),'WhatsApp 0542 569 98 69',font=ImageFont.truetype(F+'SemiBold.ttf',28),fill='white',anchor='mm')
d.text((60,42),'HijyenLab',font=ImageFont.truetype(F+'SemiBold.ttf',30),fill='white')
im.convert('RGB').save('Kare_GercekHavlu.png')
