# Tek havlu: paket -> cikis -> acilma -> kapanma -> tahtaya oturma
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import numpy as np, os, sys, math
W,H,FPS,DUR=1920,1080,30,12.5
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
EO=bez(.23,1,.32,1); EIO=bez(.77,0,.175,1)
def k(t,a,d,e=EO): return e(min(1,max(0,(t-a)/d)))
def lerp(a,b,u): return a+(b-a)*u
def fade(img,o):
    if o>=1: return img
    c=img.copy(); c.putalpha(img.split()[3].point(lambda v:int(v*max(0,o)))); return c
def paste_c(im,img,cx,cy,o=1):
    if o<=0: return
    im.alpha_composite(fade(img,o),(int(round(cx-img.width/2)),int(round(cy-img.height/2))))
# zemin (site lacivert)
yy,xx=np.mgrid[0:H,0:W]; dd=np.clip(np.hypot((xx-W*.64)/(W*.9),(yy-H*.56)/(H*.8)),0,1)
c0,c1,c2=np.array([24,51,143]),np.array([12,31,102]),np.array([4,10,40])
BG=Image.fromarray(np.where(dd[...,None]<.45,c0+(c1-c0)*np.clip(dd/.45,0,1)[...,None],c1+(c2-c1)*np.clip((dd-.45)/.55,0,1)[...,None]).astype(np.uint8)).convert('RGBA')
CX=1230                                  # sahne ekseni
# --- paket (HijyenLab beyaz, mat) ---
pk=Image.open('ref/rulo-islak-havlu-paketi.webp').convert('RGBA'); pk=pk.crop(pk.getbbox())
p=np.array(pk).astype(np.float32); L=p[...,:3].mean(-1,keepdims=True)
p[...,:3]=np.where(L>196,p[...,:3]-(L-196)*.45,p[...,:3])            # parlakligi bastir -> mat
pk=Image.fromarray(np.clip(p,0,255).astype(np.uint8))
PW=720; pk=pk.resize((PW,int(pk.height*PW/pk.width)),Image.LANCZOS); PH=pk.height
TX=int(PW*.905)                           # yirtma cizgisi
rng=np.random.default_rng(3)
zz=[(TX+rng.integers(-7,8),y) for y in range(0,PH+12,12)]
mb=Image.new('L',pk.size,0); ImageDraw.Draw(mb).polygon([(0,0)]+[(x,min(y,PH)) for x,y in zz]+[(0,PH)],fill=255)
body=pk.copy(); body.putalpha(ImageChops.multiply(pk.split()[3],mb))
mp=Image.new('L',pk.size,0); ImageDraw.Draw(mp).polygon([(PW,0)]+[(x,min(y,PH)) for x,y in reversed(zz)]+[(PW,PH)],fill=255)
piece=pk.copy(); piece.putalpha(ImageChops.multiply(pk.split()[3],mp)); piece=piece.crop(piece.getbbox()); PCW=piece.width
def soft_shadow(img,a=.45,b=16):
    s=Image.new('RGBA',img.size,(0,4,24,0)); s.putalpha(img.split()[3].point(lambda v:int(v*a)))
    pad=Image.new('RGBA',(img.width+4*b,img.height+4*b),(0,0,0,0)); pad.alpha_composite(s,(2*b,2*b)); return pad.filter(ImageFilter.GaussianBlur(b))
body_sh=soft_shadow(body)
# --- rulo (fotograftaki on rulo) ---
R1=Image.open('tek/roll1.png')            # fotografta (596,234) koordinatinda, ~5 derece egik
ANG=5.2
RH=R1.rotate(ANG,resample=Image.BICUBIC,expand=True)
RH=RH.crop(RH.getbbox())
S0=500/RH.width                           # sahnede yatay rulo uzunlugu 500 px
def roll_img(ang,scale,squash=1.):
    im=R1.rotate(ang,resample=Image.BICUBIC,expand=True) if abs(ang)>.05 else R1
    im=im.crop(im.getbbox())
    return im.resize((max(2,int(im.width*scale)),max(2,int(im.height*scale*squash))),Image.BILINEAR)
# --- kumas dokusu: rulonun govdesinden ---
rb=np.array(RH).astype(np.float32)
h0=RH.height; band=rb[int(h0*.36):int(h0*.64), int(RH.width*.10):int(RH.width*.72),:3]
lum=band.mean(-1)
lowr=np.array(Image.fromarray(np.clip(lum,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(np.float32)
det=lum-lowr                                # sadece ince doku (kabartma hucreleri)
SW=int(RH.width*S0*.93); SL=int(SW*1.2)     # 25x30 orani
d=Image.fromarray(det.astype(np.float32)).resize((SW,int(det.shape[0]*SW/det.shape[1])),Image.BILINEAR)
d=np.array(d); tiles=[]; fl=False
while sum(x.shape[0] for x in tiles)<SL+40:
    tiles.append(d[::-1] if fl else d); fl=not fl
d=np.concatenate(tiles)[:SL]
gx=np.linspace(0,1,SW)[None,:]; gy=np.linspace(0,1,SL)[:,None]
shade=236+5*np.sin(gy*math.pi*2.3+.6)*np.sin(gx*math.pi*1.1+.3)-6*gy
for fx in (1/3,2/3):                        # katlama izleri (havlu katlanip sarilir)
    shade-=5*np.exp(-((gx-fx)*SW/2.2)**2); shade+=2.5*np.exp(-((gx-fx-.012)*SW/3)**2)
sv=shade+d*1.05
sheet_rgb=np.stack([sv-1,sv,sv+3],-1)
edge=np.ones((SL,SW),np.float32)
xs=np.arange(SW)
for side in (0,1):
    wob=1.5*np.sin(np.arange(SL)/9.0+side*2)+1.5
    for y in range(SL):
        w=int(wob[y]); 
        if side==0: edge[y,:w]=0
        else: edge[y,SW-w:]=0
edge=np.array(Image.fromarray((edge*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)/255
SHEET=np.dstack([np.clip(sheet_rgb,0,255),edge*255]).astype(np.uint8)
# --- bos tahta ---
PL=Image.open('tek/plate_empty.png')
PS=.692                                    # tahta olcegi
def ph2s(x,y): return CX+(x-1126)*PS, 905+(y-720)*PS
plate=PL.resize((int(PL.width*PS),int(PL.height*PS)),Image.LANCZOS)
pox,poy=ph2s(0,0)
csh=Image.new('RGBA',PL.size,(0,0,0,0)); dr=ImageDraw.Draw(csh)
dr.line([(650,436),(1000,486),(1300,518),(1440,526)],fill=(70,45,18,150),width=30)
csh=csh.filter(ImageFilter.GaussianBlur(13)); csh.putalpha(ImageChops.multiply(csh.split()[3],PL.split()[3]))
csh=csh.resize(plate.size,Image.LANCZOS)
gsh=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(gsh).ellipse((CX-440,880,CX+440,935),fill=(0,4,24,170)); gsh=gsh.filter(ImageFilter.GaussianBlur(22))
RF_C=ph2s(596+R1.width/2,234+R1.height/2)   # rulonun tahtadaki son yeri (fotograftaki gercek yeri)
# --- yazilar ---
def txt(text,font,fill,spacing=2):
    im=Image.new('RGBA',(1000,260),(0,0,0,0)); ImageDraw.Draw(im).multiline_text((0,0),text,font=font,fill=fill,spacing=spacing)
    bb=im.getbbox(); return im.crop((0,0,bb[2]+4,bb[3]+6))
T=[(txt('HİJYENLAB · RULO ISLAK HAVLU',ImageFont.truetype(F+'SemiBold.ttf',24),'#9fe2ff'),(120,372),9.55),
   (txt('Paketten çıkar,\naç, kullan.',ImageFont.truetype(F+'Bold.ttf',80),'white'),(120,412),9.62),
   (txt('25×30 · logonuz paket üzerinde.\nTasarımı ücretsiz hazırlayalım.',ImageFont.truetype(F+'Regular.ttf',30),'#c9f0ff',8),(122,606),9.69)]
btn=Image.new('RGBA',(402,80),(0,0,0,0)); bd=ImageDraw.Draw(btn); bd.rounded_rectangle((0,0,400,78),radius=39,fill='#25d366')
bd.text((200,39),'WhatsApp 0542 569 98 69',font=ImageFont.truetype(F+'SemiBold.ttf',28),fill='white',anchor='mm'); T.append((btn,(120,712),9.76))
logo=txt('HijyenLab',ImageFont.truetype(F+'SemiBold.ttf',30),'white')
# --- zaman cizelgesi ---
PCX0,PCY=900,330                # paket merkezi
Y0=PCY                          # carsaf ust kenari
def frame(t):
    im=BG.copy(); im.alpha_composite(logo,(60,42))
    # tahta (sonda gelir)
    kp=k(t,7.7,1.1)
    if kp>0:
        dy=110*(1-kp); sc=.96+.04*kp
        im.alpha_composite(fade(gsh,kp),(0,int(dy)))
        pl=plate if kp>=1 else plate.resize((int(plate.width*sc),int(plate.height*sc)),Image.BILINEAR)
        ox=CX-(CX-pox)*sc; oy=905-(905-poy)*sc+dy
        im.alpha_composite(fade(pl,kp),(int(ox),int(oy)))
        ks=k(t,9.25,.6)
        if ks>0: im.alpha_composite(fade(csh,ks*kp),(int(ox),int(oy)))
    # paket
    ki=k(t,.2,1.0); kout=k(t,2.75,.8)
    pcx=PCX0-420*kout; pa=ki*(1-kout)
    pcy=PCY+70*(1-ki); psc=.96+.04*ki
    # rulo durumu
    kx=k(t,1.95,1.4,EIO)                         # paketten cikis
    rcx=lerp(PCX0,CX,kx); rcy=PCY
    rem=1-k(t,3.7,2.0,EIO)+k(t,6.3,1.9,EIO)       # 1=sarili, 0=acik
    km=k(t,8.15,1.3,EIO)                         # tahtaya inis
    ang=lerp(ANG,0,km); scl=lerp(S0,PS,km)
    rcx=lerp(rcx,RF_C[0],km); 
    squash=math.sqrt(.07+.93*rem)
    L=SL*(1-rem)
    rr=roll_img(ang,scl,squash) if t>=1.9 else None
    rcy_u=Y0+L
    rcy=lerp(rcy_u,RF_C[1],km)
    # rulo paketin arkasinda (cikis)
    def draw_roll():
        if rr is None: return
        ra=min(1,rem/.05) if km==0 else 1
        if km>0: # inerken hafif golge
            pass
        paste_c(im,rr,rcx,rcy,ra)
    if t<3.6: draw_roll()
    if pa>0:
        bs=body_sh if psc==1 else body_sh.resize((int(body_sh.width*psc),int(body_sh.height*psc)))
        paste_c(im,bs,pcx+10,pcy+18,pa)
        b=body if psc==1 else body.resize((int(PW*psc),int(PH*psc)),Image.BILINEAR)
        im.alpha_composite(fade(b,pa),(int(pcx-b.width/2),int(pcy-b.height/2)))
        kt=k(t,1.45,.75)                          # ucun yirtilmasi
        pc=piece.rotate(-24*kt,resample=Image.BICUBIC,expand=True)
        ex=pcx-PW*psc/2+TX*psc+PCW*psc/2+70*kt; ey=pcy-60*kt
        if psc!=1: pc=pc.resize((int(pc.width*psc),int(pc.height*psc)))
        paste_c(im,pc,ex,ey,pa*(1-k(t,1.6,.55)))
    # carsaf
    if t>=3.6 and L>1:
        Lh=int(L)
        sh=Image.fromarray(SHEET[SL-Lh:])         # alttan acilan kisim gorunur
        g=soft_shadow(sh,.35,14); im.alpha_composite(g,(int(CX-SW/2-28+10),int(Y0-28+16)))
        im.alpha_composite(sh,(int(CX-SW/2),int(Y0)))
        # rulonun carsafa dusurdugu golge
        sg=Image.new('RGBA',(SW,40),(0,0,0,0)); sa=np.zeros((40,SW),np.float32); sa[:]=np.linspace(0,1,40)[:,None]**2*60*min(1,rem/.08)
        sg.putalpha(Image.fromarray(sa.astype(np.uint8))); 
        top=int(Y0+Lh-rr.height/2-40) if rr else 0
        if rr and top>Y0: im.alpha_composite(sg,(int(CX-SW/2),top))
    if t>=3.6: draw_roll()
    # yazilar
    for img,(x,y0),a0 in T:
        kk=k(t,a0,.7)
        if kk>0: im.alpha_composite(fade(img,kk),(x,int(y0+16*(1-kk))))
    return im
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True)
    if len(sys.argv)>2:
        for ts in sys.argv[2].split(','): frame(float(ts)).convert('RGB').save(f'{out}/t{ts}.png')
    else:
        for i in range(int(DUR*FPS)): frame(i/FPS).convert('RGB').save(f'{out}/f{i:04d}.png')
