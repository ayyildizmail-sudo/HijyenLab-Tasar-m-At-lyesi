from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, os, sys
W,H,FPS,DUR = 1920,1080,30,7.5
F='site3/fonts/Blinker-'
def bez(x1,y1,x2,y2):
    def f(t):
        if t<=0: return 0.
        if t>=1: return 1.
        lo,hi=0.,1.
        for _ in range(40):
            m=(lo+hi)/2; bx=3*x1*m*(1-m)**2+3*x2*m*m*(1-m)+m**3
            lo,hi=(m,hi) if bx<t else (lo,m)
        m=(lo+hi)/2; return 3*y1*m*(1-m)**2+3*y2*m*m*(1-m)+m**3
    return f
EO = bez(.23,1,.32,1)          # Emil: strong ease-out for entrances
EIO = bez(.77,0,.175,1)        # Emil: ease-in-out for on-screen movement
def k(t,a,d,e=EO): return e(min(1,max(0,(t-a)/d)))
# background
yy,xx=np.mgrid[0:H,0:W]; dd=np.clip(np.hypot((xx-W*.64)/(W*.9),(yy-H*.56)/(H*.8)),0,1)
c0,c1,c2=np.array([24,51,143]),np.array([12,31,102]),np.array([4,10,40])
BG=Image.fromarray(np.where(dd[...,None]<.45,c0+(c1-c0)*np.clip(dd/.45,0,1)[...,None],c1+(c2-c1)*np.clip((dd-.45)/.55,0,1)[...,None]).astype(np.uint8)).convert('RGBA')
# photo layer (original rolls on wooden plate)
ph=Image.open('pk/rulolar_site.png').convert('RGBA'); a=np.array(ph.split()[3]).astype(np.float32); a[560:][a[560:]<235]=0
ph.putalpha(Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))); ph=ph.crop(ph.getbbox())
PW0=1080; ph=ph.resize((PW0,int(ph.height*PW0/ph.width)),Image.LANCZOS); PCX,PBY=1300,860
shadow=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(shadow).ellipse((PCX-410,840,PCX+430,905),fill=(0,4,24,170)); shadow=shadow.filter(ImageFilter.GaussianBlur(22))
pk=Image.open('site3/img/bordo.webp').convert('RGBA').resize((470,214),Image.LANCZOS)
def packet(rot):
    p=pk.rotate(rot,resample=Image.BICUBIC,expand=True)
    s=Image.new('RGBA',p.size,(0,4,20,0)); s.putalpha(p.split()[3].point(lambda v:v*.6)); return p,s.filter(ImageFilter.GaussianBlur(16))
# text layers
def txt(text,font,fill,spacing=2):
    f=ImageFont.truetype(F+font,0) if False else font
    im=Image.new('RGBA',(900,220),(0,0,0,0)); ImageDraw.Draw(im).multiline_text((0,0),text,font=f,fill=fill,spacing=spacing); return im.crop(im.getbbox() and (0,0,im.getbbox()[2]+4,im.getbbox()[3]+6))
T=[(txt('HİJYENLAB',ImageFont.truetype(F+'SemiBold.ttf',24),'#9fe2ff'),(120,388),.15),
   (txt('Islak havlu, mendil\nve oshibori.',ImageFont.truetype(F+'Bold.ttf',82),'white'),(120,428),.22),
   (txt('Logonuzu gönderin, tasarımı ücretsiz hazırlayalım.',ImageFont.truetype(F+'Regular.ttf',30),'#c9f0ff'),(122,630),.29)]
btn=Image.new('RGBA',(402,80),(0,0,0,0)); bd=ImageDraw.Draw(btn); bd.rounded_rectangle((0,0,400,78),radius=39,fill='#25d366')
bd.text((200,39),'WhatsApp 0542 569 98 69',font=ImageFont.truetype(F+'SemiBold.ttf',28),fill='white',anchor='mm'); T.append((btn,(120,700),.36))
logo=txt('HijyenLab',ImageFont.truetype(F+'SemiBold.ttf',30),'white')
def fade(img,o):
    if o>=1: return img
    c=img.copy(); c.putalpha(img.split()[3].point(lambda v:int(v*o))); return c
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
N=int(DUR*FPS)
for i in range(N):
    t=i/FPS; im=BG.copy()
    im.alpha_composite(logo,(60,42))
    # photo: rises in (ease-out), then a slow push-in for depth
    e=k(t,.45,1.2); push=k(t,1.8,5.7,EIO)
    sc=(.96+.04*e)*(1+.035*push); w=int(PW0*sc); h=int(ph.height*sc)
    p=ph.resize((w,h),Image.BILINEAR); y=int(PBY-h+90*(1-e)+8*push)
    im.alpha_composite(fade(shadow,e)); im.alpha_composite(fade(p,e),(int(PCX-w/2-12*push),y))
    # packet slides in after the plate, moves a touch more (parallax)
    ke=k(t,1.45,.9); pp,ps=packet(3+6*(1-ke))
    px=int(1390+140*(1-ke)-26*push); py=int(800+6*(1-ke)+14*push)
    if ke>0: im.alpha_composite(fade(ps,ke),(px+14,py+22)); im.alpha_composite(fade(pp,ke),(px,py))
    # copy: staggered ease-out reveal
    for img,(x,y0),a0 in T:
        kk=k(t,a0,.7)
        if kk>0: im.alpha_composite(fade(img,kk),(x,int(y0+16*(1-kk))))
    im.convert('RGB').save(f'{out}/f{i:04d}.png')
print(N)
