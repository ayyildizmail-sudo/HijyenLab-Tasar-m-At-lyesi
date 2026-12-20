from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, math
W,H = 1920,1080; F='site3/fonts/Blinker-'
# navy radial background like the page
yy, xx = np.mgrid[0:H, 0:W]; d = np.clip(np.hypot((xx-W*.64)/(W*.9), (yy-H*.56)/(H*.8)), 0, 1)
c0,c1,c2 = np.array([24,51,143]),np.array([12,31,102]),np.array([4,10,40])
k1 = np.clip(d/.45,0,1)[...,None]; k2 = np.clip((d-.45)/.55,0,1)[...,None]
rgb = np.where(d[...,None] < .45, c0+(c1-c0)*k1, c1+(c2-c1)*k2).astype(np.uint8)
im = Image.fromarray(rgb).convert('RGBA')
# original photo: rolls on the wooden plate; drop the stray glow under the plate
ph = Image.open('pk/rulolar_site.png').convert('RGBA'); a = np.array(ph.split()[3]).astype(np.float32)
a[560:, :][a[560:, :] < 235] = 0
ph.putalpha(Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)))
ph = ph.crop(ph.getbbox()); s = 1080/ph.width; ph = ph.resize((1080, int(ph.height*s)), Image.LANCZOS)
PX, PY = 1300 - 540, 860 - ph.height
# soft floor shadow under the plate
sh = Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(sh).ellipse((PX+130, 840, PX+ph.width-110, 905), fill=(0,4,24,170))
im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(22)))
im.alpha_composite(ph, (PX, PY))
# packet
pk = Image.open('site3/img/bordo.webp').convert('RGBA').resize((470,214), Image.LANCZOS).rotate(3, resample=Image.BICUBIC, expand=True)
psh = Image.new('RGBA', pk.size, (0,4,20,0)); psh.putalpha(pk.split()[3].point(lambda v: v*.6)); psh = psh.filter(ImageFilter.GaussianBlur(16))
KX, KY = 1390, 800
im.alpha_composite(psh,(KX+14,KY+22)); im.alpha_composite(pk,(KX,KY))
dr = ImageDraw.Draw(im)
dr.text((60,42),'HijyenLab',font=ImageFont.truetype(F+'SemiBold.ttf',30),fill='white')
dr.text((120,388),'HİJYENLAB',font=ImageFont.truetype(F+'SemiBold.ttf',24),fill='#9fe2ff')
dr.multiline_text((120,428),'Islak havlu, mendil\nve oshibori.',font=ImageFont.truetype(F+'Bold.ttf',82),fill='white',spacing=2)
dr.text((122,630),'Logonuzu gönderin, tasarımı ücretsiz hazırlayalım.',font=ImageFont.truetype(F+'Regular.ttf',30),fill='#c9f0ff')
dr.rounded_rectangle((120,700,520,778),radius=39,fill='#25d366')
dr.text((320,739),'WhatsApp 0542 569 98 69',font=ImageFont.truetype(F+'SemiBold.ttf',28),fill='white',anchor='mm')
im.convert('RGB').save('Kare_AhsapOrijinal.png')
