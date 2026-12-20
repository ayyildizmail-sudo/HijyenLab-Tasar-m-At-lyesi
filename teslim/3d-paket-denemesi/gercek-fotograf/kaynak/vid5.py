# v5: tek kamera perspektifi, gercek temas, sicak/soguk sahneleri
import numpy as np, cv2, math, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
W,H=1920,1080; FPS=60; DUR=20.0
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
EO=bez(.23,1,.32,1); EIO=bez(.77,0,.175,1); SM=bez(.45,0,.55,1)
def k(t,a,d,e=EO): return e(min(1,max(0,(t-a)/d)))
def lerp(a,b,u): return a+(b-a)*u
def pil2pm(im):
    a=np.asarray(im.convert('RGBA')).astype(np.float32)/255; a[...,:3]*=a[...,3:4]; return np.ascontiguousarray(a)
def over(dst,src,x,y,o=1.):
    if o<=0: return
    h,w=src.shape[:2]; x0,y0=int(math.floor(x)),int(math.floor(y)); fx,fy=x-x0,y-y0
    if abs(fx)>1e-3 or abs(fy)>1e-3:
        M=np.float32([[1,0,fx],[0,1,fy]]); src=cv2.warpAffine(src,M,(w+1,h+1),flags=cv2.INTER_LINEAR); h,w=h+1,w+1
    X0,Y0_=max(0,x0),max(0,y0); X1,Y1=min(dst.shape[1],x0+w),min(dst.shape[0],y0+h)
    if X1<=X0 or Y1<=Y0_: return
    s=src[Y0_-y0:Y1-y0,X0-x0:X1-x0]*o; d=dst[Y0_:Y1,X0:X1]; d[...]=s+d*(1-s[...,3:4])
def over_full(dst,src,o=1.):
    if o<=0: return
    s=src*o if o<1 else src; dst[...]=s+dst*(1-s[...,3:4])
def blur_shadow(src_full,a,b,dx,dy,col=(0,4/255,24/255)):
    al=cv2.GaussianBlur(src_full[...,3],(0,0),b)*a
    M=np.float32([[1,0,dx],[0,1,dy]]); al=cv2.warpAffine(al,M,(W,H))
    s=np.zeros((H,W,4),np.float32); s[...,3]=al
    for i in range(3): s[...,i]=al*col[i]
    return s
def radial(c0,c1,c2,cx,cy,rx,ry):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    d=np.clip(np.hypot((xx-cx)/rx,(yy-cy)/ry),0,1)[...,None]
    c0,c1,c2=[np.array(c,np.float32)/255 for c in (c0,c1,c2)]
    return np.where(d<.45,c0+(c1-c0)*np.clip(d/.45,0,1),c1+(c2-c1)*np.clip((d-.45)/.55,0,1)).astype(np.float32)
BG_N=radial((24,51,143),(12,31,102),(4,10,40),W*.64,H*.52,W*.9,H*.8)
BG_H=radial((214,92,28),(110,30,14),(26,7,8),W*.5,H*.46,W*.75,H*.85)
BG_C=radial((70,178,226),(16,72,124),(3,16,38),W*.5,H*.46,W*.75,H*.85)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
VIG=(1-.3*np.clip(np.hypot((xx-W/2)/(W*.62),(yy-H/2)/(H*.62))-.45,0,1)**1.4)[...,None]
# ---------------- dunya / kamera ----------------
CX=1230; SW=470; SL=564; Y0=300; TF=.76
XL,XR=CX-SW/2,CX+SW/2
HP=cv2.getPerspectiveTransform(np.float32([[0,0],[SW,0],[SW,SL],[0,SL]]),np.float32([[XL,Y0],[XR,Y0],[XR,Y0+SL],[XL,Y0+SL*TF]]))
def Hpt(U,V):
    p=HP@np.array([U,V,1.]); return p[0]/p[2],p[1]/p[2]
# ---------------- rulo ----------------
R1=Image.open('tek/roll1.png').convert('RGBA'); ANG=5.2
RHp=R1.rotate(ANG,resample=Image.BICUBIC,expand=True); RHp=RHp.crop(RHp.getbbox())
S0=SW/820.
RHs=np.asarray(RHp.resize((int(RHp.width*S0),int(RHp.height*S0)),Image.LANCZOS)).astype(np.float32)/255
RA=RHs[...,3].copy(); RC=RHs[...,:3].copy()
def lowpass(c,a,s):
    pm=cv2.GaussianBlur(c*a[...,None],(0,0),s); aa=cv2.GaussianBlur(a,(0,0),s)[...,None]; return pm/np.maximum(aa,1e-3)
RLOW=lowpass(RC,RA,2.6); RDET=(RC-RLOW).mean(-1)
YC=124*S0; R0=121*S0; CAPX,CAPY=820*S0,125*S0; AX,AY=78*S0,112*S0; CORE=(830*S0,163*S0)
RHh,RHw=RA.shape
def make_tex(w,h,cell=6.0,ss=2,seed=7):
    rng=np.random.default_rng(seed); W2,H2=w*ss,h*ss
    y,x=np.mgrid[0:H2,0:W2].astype(np.float32)/ss
    wx=cv2.resize(rng.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)*.9
    wy=cv2.resize(rng.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)*.9
    u=(x+wx)/cell; v=(y+wy)/(cell*1.12)
    hgt=(np.abs(np.sin(np.pi*u))*np.abs(np.sin(np.pi*v)))**.55
    hgt=hgt+.18*cv2.GaussianBlur(rng.normal(0,1,(H2,W2)).astype(np.float32),(0,0),.9*ss)
    gx=cv2.Sobel(hgt,cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(hgt,cv2.CV_32F,0,1,ksize=3)
    det=-(gx*.55+gy*.85)+.5*(hgt-hgt.mean())
    mott=cv2.resize(rng.normal(0,1,(h//60+2,w//60+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)
    det=cv2.resize(det,(w,h),interpolation=cv2.INTER_AREA); mott=cv2.resize(mott,(w,h),interpolation=cv2.INTER_AREA)
    return (det/det.std()).astype(np.float32),mott.astype(np.float32)
TPER=1200; TEX,MOTT=make_tex(SW,TPER)
TEX=np.concatenate([TEX,TEX[:64]]); MOTT=np.concatenate([MOTT,MOTT[:64]])
sy,sx=np.mgrid[0:SL,0:SW].astype(np.float32)
edgeL=1.2+.45*np.sin(sy[:,0]/23.)+.25*np.sin(sy[:,0]/5.9); edgeR=1.2+.45*np.sin(sy[:,0]/19.+1)+.25*np.sin(sy[:,0]/6.7)
SA=cv2.GaussianBlur(np.clip(sx-edgeL[:,None],0,1)*np.clip((SW-1-sx)-edgeR[:,None],0,1),(0,0),.6)
def sheet_rgba(t):
    ph=t*.9
    h1=np.sin(sx/SW*math.pi*2.6+ph+sy/SL*1.3)*np.sin(sy/SL*math.pi*.9+.2)
    dh=np.cos(sx/SW*math.pi*2.6+ph+sy/SL*1.3)*np.sin(sy/SL*math.pi*.9+.2)
    base=.93+.03*(1-sy/SL)+.035*(sx/SW)-.035*dh+.01*h1          # uzak (sol) taraf hafif koyu
    v=base+TEX[:SL]*.024+MOTT[:SL]*.008
    v=v*(1-.06*(1-np.clip(np.minimum(sx-edgeL[:,None],(SW-1-sx)-edgeR[:,None])/3,0,1)))
    rgb=np.stack([v*.995,v,v*1.008],-1)
    return np.dstack([rgb*SA[...,None],SA]).astype(np.float32)
def radius(rem): rc=.13*R0; return math.sqrt(rc*rc+(R0*R0-rc*rc)*rem)
cx0,cy0=max(0,int(CAPX-AX-6)),max(0,int(CAPY-AY-6)); cx1,cy1=min(RHw,int(CAPX+AX+8)),min(RHh,int(CAPY+AY+8))
CAPC=RC[cy0:cy1,cx0:cx1]; CAPA=RA[cy0:cy1,cx0:cx1]
CAPL=lowpass(CAPC,CAPA,4.0); CAPD=(CAPC-CAPL)*CAPA[...,None]
ey,ex=np.mgrid[cy0:cy1,cx0:cx1].astype(np.float32)
CAPM=np.clip((1-np.hypot((ex-CAPX)/AX,(ey-CAPY)/AY))*AX/3.5+.5,0,1)*CAPA
def roll_img(L,rem,rot):
    r=radius(rem); sq=r/R0; w=min(1.,L/40.)
    Ho=int(math.ceil(RHh*sq))+4; yco=YC*sq+2
    oy,ox=np.mgrid[0:Ho,0:RHw].astype(np.float32)
    srcy=YC+(oy-yco)/sq; srcx=ox*(1-w)+np.minimum(ox,CAPX-AX-3)*w
    low=cv2.remap(RLOW,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    al=cv2.remap(RA,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    dp=cv2.remap(RDET,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    th=np.arcsin(np.clip((oy-yco)/max(r,1),-1,1))
    s=(L+r*(th+math.pi/2))%TPER
    pd=cv2.remap(TEX,np.clip(ox,0,SW-1),s.astype(np.float32),cv2.INTER_LINEAR)*.022*np.sqrt(np.maximum(np.cos(th),0))
    col=low+(dp*(1-w)+pd*w)[...,None]
    if w>0: al=al*np.where(ox>CAPX,1-w,1)
    cs=AY/AX; ccx,ccy=CORE[0]-cx0,CORE[1]-cy0
    S=np.float32([[cs,0,0],[0,1,0],[0,0,1]]); T1=np.float32([[1,0,-ccx],[0,1,-ccy],[0,0,1]]); T2=np.float32([[1,0,ccx],[0,1,ccy],[0,0,1]])
    a=math.radians(rot); Rm=np.float32([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]])
    M=(T2@np.linalg.inv(S)@Rm@S@T1)[:2]
    cd=cv2.warpAffine(CAPD,M,(CAPD.shape[1],CAPD.shape[0]),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    cap=np.clip(CAPL+cd,0,1); cs2=sq*(1+w*(R0/AY*1.02-1))
    ncx=CAPX; ncy=yco+(CAPY-YC)*sq*(1-w)
    Ms=np.float32([[cs2,0,ncx-cs2*(CAPX-cx0)],[0,cs2,ncy-cs2*(CAPY-cy0)]])
    capw=cv2.warpAffine(np.dstack([cap*CAPM[...,None],CAPM]).astype(np.float32),Ms,(RHw,Ho),flags=cv2.INTER_LINEAR)
    out=np.dstack([np.clip(col,0,1)*al[...,None],al]).astype(np.float32)
    if w>0 or abs(rot)>1e-4 or sq<.999: out=capw+out*(1-capw[...,3:4])
    return out,yco
def roll_photo(ang,scale):
    im=R1.rotate(ang,resample=Image.BICUBIC,expand=True); bb=im.getbbox(); im=im.crop(bb)
    im=im.resize((max(2,int(im.width*scale)),max(2,int(im.height*scale))),Image.BILINEAR); return pil2pm(im)
# ---------------- paket (ayni perspektif duzleminde) ----------------
pk=Image.open('ref/rulo-islak-havlu-paketi.webp').convert('RGBA'); pk=pk.crop(pk.getbbox())
p=np.asarray(pk).astype(np.float32); L_=p[...,:3].mean(-1,keepdims=True)
p[...,:3]=np.where(L_>196,p[...,:3]-(L_-196)*.45,p[...,:3]); pk=Image.fromarray(np.clip(p,0,255).astype(np.uint8))
PWp=pk.width; PHp=pk.height; PWW=640.; KW=PWW/PWp; PHW=PHp*KW
TX=int(PWp*.905); rr=np.random.default_rng(3)
zz=[(TX+int(rr.integers(-8,9)),y) for y in range(0,PHp+12,12)]
mb=Image.new('L',pk.size,0); ImageDraw.Draw(mb).polygon([(0,0)]+[(x,min(y,PHp)) for x,y in zz]+[(0,PHp)],fill=255)
mp=Image.new('L',pk.size,0); ImageDraw.Draw(mp).polygon([(PWp,0)]+[(x,min(y,PHp)) for x,y in reversed(zz)]+[(PWp,PHp)],fill=255)
body=pk.copy(); body.putalpha(ImageChops.multiply(pk.split()[3],mb)); BODY=pil2pm(body)
piece=pk.copy(); piece.putalpha(ImageChops.multiply(pk.split()[3],mp)); PIECE=pil2pm(piece)
# yumusak mat parlama bandi (paket uzerinde gezinen isik)
def sheen(img,u):
    h,w=img.shape[:2]; y,x=np.mgrid[0:h,0:w].astype(np.float32)
    c=-.3*w+1.6*w*u; d=(x+.45*y-c)/(w*.09); g=np.exp(-d*d)*.13
    o=img.copy(); o[...,:3]+=g[...,None]*o[...,3:4]; return o
def packet_warp(img,U0,V0=-PHW/2,extra=None):
    A=np.float32([[KW,0,U0],[0,KW,V0],[0,0,1]])
    M=HP@A if extra is None else HP@A@extra
    return cv2.warpPerspective(img,M,(W,H),flags=cv2.INTER_LINEAR)
# ---------------- tahta + gercek temasli final goruntu ----------------
PLs=Image.open('tek/plate_empty.png').convert('RGBA'); PS=.692
def ph2s(x,y): return CX+(x-1126)*PS, 918+(y-720)*PS
pw,ph_=int(PLs.width*PS),int(PLs.height*PS)
PLATE=pil2pm(PLs.resize((pw,ph_),Image.LANCZOS)); pox,poy=ph2s(0,0)
orig=Image.open('pk/rulolar_site.png').convert('RGBA')
def chaikin(pp,n=4):
    for _ in range(n):
        q=[]
        for i in range(len(pp)):
            x0,y0=pp[i]; x1,y1=pp[(i+1)%len(pp)]; q+=[(.75*x0+.25*x1,.75*y0+.25*y1),(.25*x0+.75*x1,.25*y0+.75*y1)]
        pp=q
    return pp
bot=[(1497,440),(1484,478),(1462,505),(1432,522),(1400,527),(1300,518),(1200,504),(1100,492),(1000,481),(900,470),(800,456),(700,439),(650,424),(622,409),(608,390)]
band=bot+[(x,y+30) for x,y in reversed(bot)]
mk=Image.new('L',orig.size,0); dm=ImageDraw.Draw(mk); dm.polygon(chaikin(band,3),fill=255)
roll_poly_mask=Image.open('tek/roll1.png').split()[3]; rm=Image.new('L',orig.size,0); rm.paste(roll_poly_mask,(596,234))
mk=ImageChops.lighter(mk.filter(ImageFilter.GaussianBlur(7)),rm)
hero=PLs.copy(); og=orig.copy(); og.putalpha(ImageChops.multiply(orig.split()[3],mk)); hero.alpha_composite(og)
HERO=pil2pm(hero.resize((pw,ph_),Image.LANCZOS))
csh=Image.new('RGBA',PLs.size,(0,0,0,0)); dr=ImageDraw.Draw(csh)
dr.line([(650,436),(1000,486),(1300,518),(1440,526)],fill=(60,38,14,165),width=30)
csh=csh.filter(ImageFilter.GaussianBlur(12)); csh.putalpha(ImageChops.multiply(csh.split()[3],PLs.split()[3]))
CSH=pil2pm(csh.resize((pw,ph_),Image.LANCZOS))
GSH=np.zeros((H,W,4),np.float32); g=np.zeros((H,W),np.float32); cv2.ellipse(g,(CX,912),(450,30),0,0,360,.62,-1); g=cv2.GaussianBlur(g,(0,0),24)
GSH[...,3]=g; GSH[...,2]=g*24/255; GSH[...,1]=g*4/255
bb=R1.getbbox(); RF_C=ph2s(596+(bb[0]+bb[2])/2,234+(bb[1]+bb[3])/2)
ROLL_TOP=[ph2s(x,y) for x,y in [(660,246),(800,241),(950,244),(1100,251),(1250,266),(1400,292)]]
# ---------------- efekt gurultusu ----------------
def fractal(n,seed,oct_=5):
    rng=np.random.default_rng(seed); acc=np.zeros((n,n),np.float32); amp=1.; tot=0
    for o in range(oct_):
        s=max(2,n//(64>>o) if (64>>o)>0 else n); s=2**(2+o)
        base=rng.normal(0,1,(s,s)).astype(np.float32)
        big=cv2.resize(np.tile(base,(3,3)),(n*3,n*3),interpolation=cv2.INTER_CUBIC)[n:2*n,n:2*n]
        acc+=big*amp; tot+=amp; amp*=.55
    acc/=tot; acc=(acc-acc.min())/(acc.max()-acc.min()); return acc
NZ=fractal(512,5); NZ2=fractal(512,9)
def sample(nz,x,y): return cv2.remap(nz,(x%512).astype(np.float32),(y%512).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
EX0,EX1,EY0,EY1=int(pox+40),int(pox+pw-40),40,1060       # efekt bolgesi (dunya)
ey_,ex_=np.mgrid[EY0:EY1:2,EX0:EX1:2].astype(np.float32)
def steam(t,strength):
    if strength<=0: return None
    xs=np.array([p[0] for p in ROLL_TOP]); ys=np.array([p[1] for p in ROLL_TOP])
    ybase=np.interp(ex_,xs,ys)+4
    up=ybase-ey_
    dens=np.zeros_like(ex_)
    for i,xp in enumerate([960,1060,1160,1260,1360]):
        xc=xp+16*np.sin(up/55+t*1.3+i*1.9)+.18*up*math.sin(i*2.3+.5)
        wd=9+.22*np.maximum(up,0)
        dens+=np.exp(-((ex_-xc)/wd)**2)*(.75+.25*math.sin(t*1.9+i*1.3))
    env=np.clip(up/22,0,1)*np.exp(-np.maximum(up,0)/190)
    wx=(sample(NZ2,ex_*1.1,ey_*1.1+t*60)-.5)*70
    n=sample(NZ,ex_*1.4+wx,ey_*1.2+t*110)
    a=np.clip(dens*env*(.15+1.5*n**1.5),0,1)*.62*strength
    a*=np.clip((ex_-xs[0]+40)/60,0,1)*np.clip((xs[-1]+60-ex_)/60,0,1)
    return cv2.GaussianBlur(a,(0,0),1.3)
def mist(t,strength):
    if strength<=0: return None
    # tabak kenarindan asagi dokulen soguk sis
    pcx=CX; ptop=ph2s(1126,500)[1]; pbot=ph2s(1126,720)[1]; prx=650*PS
    dx=np.abs(ex_-pcx)/prx
    inside=np.clip((1.05-dx)/.15,0,1)
    below=ey_-ptop
    vert=np.clip(below/20,0,1)*np.exp(-np.maximum(ey_-pbot,0)/140)*np.clip((pbot+150-ey_)/80,0,1)
    spread=np.clip((1.25-dx)/.3,0,1)*np.clip((ey_-pbot+40)/60,0,1)
    m=np.maximum(inside*vert,spread*np.exp(-np.maximum(ey_-pbot,0)/90))
    wx=sample(NZ2,ex_*.5+t*12,ey_*.5-t*20)*50
    n=sample(NZ,ex_*.45+wx,ey_*.45-t*45)
    # rulonun ustunde ince soguk bugu
    xs=np.array([p[0] for p in ROLL_TOP]); ys=np.array([p[1] for p in ROLL_TOP]); yb=np.interp(ex_,xs,ys)
    top=np.clip((ex_-xs[0]+20)/40,0,1)*np.clip((xs[-1]+40-ex_)/40,0,1)*np.exp(-np.abs(ey_-yb+8)/22)
    a=np.clip((m*.9+top*.7)*(.1+1.5*n**1.3),0,1)*.6*strength
    return cv2.GaussianBlur(a,(0,0),2.5)
rngp=np.random.default_rng(21)
SP=np.stack([rngp.uniform(CX-560,CX+560,170),rngp.uniform(380,960,170),rngp.uniform(0,1,170),rngp.uniform(.4,1.2,170),rngp.uniform(2,6,170)],1)
def sparkles(t,strength,layer):
    if strength<=0: return
    img=np.zeros((H,W),np.float32)
    for x,y,ph,f,s in SP:
        b=max(0.,math.sin(2*math.pi*(f*t+ph)))**8
        if b<.05: continue
        yy_=y+14*t; xi,yi=int(x),int(yy_)
        if not(4<xi<W-4 and 4<yi<H-4): continue
        L=int(s*(.6+b)); cv2.line(img,(xi-L,yi),(xi+L,yi),b,1,cv2.LINE_AA); cv2.line(img,(xi,yi-L),(xi,yi+L),b,1,cv2.LINE_AA)
        cv2.circle(img,(xi,yi),1,b,-1,cv2.LINE_AA)
    img=cv2.GaussianBlur(img,(0,0),.7)*strength
    add=np.dstack([img*.85,img*.95,img,img*0]); layer[...,:3]=np.clip(layer[...,:3]+add[...,:3],0,None); layer[...,3]=np.clip(layer[...,3]+img*.8,0,1)
def put_effect(layer,a,col):
    if a is None: return
    full=np.zeros((H,W),np.float32); up=cv2.resize(a,(EX1-EX0,EY1-EY0),interpolation=cv2.INTER_LINEAR)
    full[EY0:EY1,EX0:EX1]=up
    s=np.dstack([full*col[0],full*col[1],full*col[2],full]); over_full(layer,s)
# ---------------- yazilar ----------------
def txt(text,font,fill,spacing=2,w=1500,h=520):
    im=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(im).multiline_text((0,0),text,font=font,fill=fill,spacing=spacing)
    b=im.getbbox(); return pil2pm(im.crop((0,0,b[2]+4,b[3]+6)))
def gradtxt(text,font,c_top,c_bot):
    m=Image.new('L',(1800,560),0); ImageDraw.Draw(m).text((0,0),text,font=font,fill=255); b=m.getbbox(); m=m.crop(b)
    g=np.linspace(0,1,m.height)[:,None,None]; ct,cb=np.array(c_top,np.float32)/255,np.array(c_bot,np.float32)/255
    rgb=ct+(cb-ct)*g; a=np.asarray(m).astype(np.float32)[...,None]/255
    return np.dstack([np.broadcast_to(rgb,(m.height,m.width,3))*a,a]).astype(np.float32)
fS=lambda n:ImageFont.truetype(F+'SemiBold.ttf',n); fB=lambda n:ImageFont.truetype(F+'Bold.ttf',n); fR=lambda n:ImageFont.truetype(F+'Regular.ttf',n)
CAPS=[('01','Tek tek, hijyenik paket',.65,2.15),('02','Açınca tam 25×30 cm',3.45,6.0),('03','Kullanım sonrası tekrar sarılır',6.2,8.05),('04','Ahşap tabakta, rulo halinde',8.45,9.6)]
CAPI=[(txt(n,fS(26),'#9fe2ff'),txt(s,fS(44),'white'),a,b) for n,s,a,b in CAPS]
BIG_H=gradtxt('SICAK',fB(330),(255,214,150),(255,96,40)); BIG_C=gradtxt('SOĞUK',fB(330),(255,255,255),(120,214,255))
SUB_H=txt('Sıcak servis',fS(40),'#ffe2c4'); SUB_C=txt('Soğuk servis',fS(40),'#e6f8ff')
FIN=[(txt('HİJYENLAB · RULO ISLAK HAVLU',fS(24),'#9fe2ff'),(120,350),17.55),
     (txt('Sıcak ya da soğuk,\nher masaya yakışır.',fB(80),'white'),(120,388),17.63),
     (txt('25×30 cm · logonuz paketin üzerinde.\nTasarımı ücretsiz hazırlayalım.',fR(30),'#c9f0ff',8),(122,598),17.71)]
btn=Image.new('RGBA',(402,80),(0,0,0,0)); bd=ImageDraw.Draw(btn); bd.rounded_rectangle((0,0,400,78),radius=39,fill='#25d366')
bd.text((200,39),'WhatsApp 0542 569 98 69',font=fS(28),fill='white',anchor='mm'); FIN.append((pil2pm(btn),(120,708),17.79))
LOGO=txt('HijyenLab',fS(30),'white')
# ---------------- zaman cizelgesi ----------------
T_UN0,T_UN1=3.35,2.15; T_RE0,T_RE1=6.1,1.95
def Lof(t): return SL*(k(t,T_UN0,T_UN1,EIO)-k(t,T_RE0,T_RE1,EIO))
_ts=np.arange(0,DUR+.01,1/600.); _L=np.array([Lof(t) for t in _ts]); _r=np.array([radius(1-l/SL) for l in _L])
_rot=np.concatenate([[0],np.cumsum(np.diff(_L)/_r[1:])])*180/math.pi
def rotof(t): return float(np.interp(t,_ts,_rot))
FOC=(CX,700.)
def camera(t):
    a=k(t,9.35,1.15,EIO); b=k(t,16.55,1.1,EIO)
    z0=1+.035*SM(min(t,9.35)/9.35)
    z=lerp(lerp(z0,1.17,a),1.0,b)
    wx,wy=lerp(lerp(CX,FOC[0],a),FOC[0],b),lerp(lerp(560,FOC[1],a),FOC[1],b)
    sxp,syp=lerp(lerp(CX,960,a),1240,b),lerp(lerp(560,650,a),690,b)
    return z,wx,wy,sxp,syp
XX=np.arange(W,dtype=np.float32)[None,:]
def temp(t):   # sicak / soguk agirliklari ve silme
    h=k(t,10.1,.8,SM)*(1-k(t,13.15,1.0,EIO)); c=k(t,13.15,1.0,EIO)*(1-k(t,16.4,.9,SM)); return h,c
def frame(t):
    L=Lof(t); rem=1-L/SL; km=k(t,8.0,1.3,EIO); kp=k(t,7.65,1.1)
    sub=np.zeros((H,W,4),np.float32)
    # tahta
    if kp>0:
        dy=420*(1-kp)
        over(sub,GSH,0,dy,kp*kp); over(sub,PLATE,pox,poy+dy)
        ks=k(t,8.95,.5,SM)
        if ks>0 and t<9.5: over(sub,CSH,pox,poy+dy,ks)
    # carsaf
    if L>1:
        Lh=min(SL,int(L)+1); sh=sheet_rgba(t)[:Lh].copy()
        r=radius(rem); oy=np.arange(Lh,dtype=np.float32)[:,None]
        band=np.clip(1-(Lh-1-oy-r*.55)/(r*.9+18),0,1)**2*.22*min(1,rem/.06+.2)
        sh[...,:3]*=(1-band[...,None])
        shw=cv2.warpPerspective(sh,HP,(W,H),flags=cv2.INTER_LINEAR)
        over_full(sub,blur_shadow(shw,.30,22,22,34)); over_full(sub,shw)
    # rulo
    if km<=0 and t>=1.25:
        img,yco=roll_img(L,rem,rotof(t))
        ra=min(1.,rem/.035) if rem<1 else 1
        slope=L*(1-TF)/SW; yl=Y0+L*TF
        M=np.float32([[1,0,XL],[slope,1,yl-yco]])
        rw=cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR)
        if t>=1.2: over_full(sub,blur_shadow(rw,.32*ra,16,16,26))
        over_full(sub,rw,ra)
    elif km>0:
        sc0=1.0; ang=lerp(ANG,0,km); scl=lerp(S0,PS,km)
        img=roll_photo(ang,scl)
        bx=XL+RHw/2; by=Y0-YC+RHh/2
        cx=lerp(bx,RF_C[0],km); cy=lerp(by,RF_C[1]+420*(1-kp),km)
        if km<1:
            tmp=np.zeros((H,W,4),np.float32); over(tmp,img,cx-img.shape[1]/2,cy-img.shape[0]/2)
            over_full(sub,blur_shadow(tmp,.30*(1-km),16,16*(1-km),26*(1-km)))
            over_full(sub,tmp)
        else: over(sub,img,cx-img.shape[1]/2,cy-img.shape[0]/2)
    # gercek temasli final goruntuye yumusak gecis
    kh=k(t,9.2,.45,SM)
    if kh>0: over(sub,HERO,pox,poy,kh)
    # paket
    kin=k(t,.0,1.25); kout=k(t,2.1,1.0,EIO)
    if kout<1:
        U0=lerp(-1150,-85,kin)+lerp(0,-1250,kout)
        b=sheen(BODY,k(t,.7,1.1,SM)) if .7<t<1.8 else BODY
        bw=packet_warp(b,U0)
        al=min(1,kin*3)
        over_full(sub,blur_shadow(bw,.45,18,14,24),al); over_full(sub,bw,al)
        kt=k(t,1.35,.85)
        if kt<1:
            # yirtilan uc: dunya duzleminde donup ucar
            cxp,cyp=TX+(PWp-TX)/2,PHp/2
            a=math.radians(-40*kt)
            R=np.float32([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]])
            T1=np.float32([[1,0,-cxp],[0,1,-cyp],[0,0,1]]); T2=np.float32([[1,0,cxp+160*kt],[0,1,cyp-260*kt+80*kt*kt],[0,0,1]])
            pw_=packet_warp(PIECE,U0,extra=T2@R@T1)
            over_full(sub,pw_,al*(1-k(t,1.8,.4,SM)))
    # sicak / soguk efektleri (dunya koordinatinda)
    hw,cw=temp(t)
    if hw>0: put_effect(sub,steam(t,hw),(1,.97,.93))
    if cw>0: put_effect(sub,mist(t,cw),(.88,.95,1.)); sparkles(t,cw,sub)
    # kamera
    z,wx,wy,sxp,syp=camera(t)
    M=np.float32([[z,0,sxp-z*wx],[0,z,syp-z*wy]])
    sub=cv2.warpAffine(sub,M,(W,H),flags=cv2.INTER_LINEAR)
    # renk: sicak/soguk tonu + zemin
    pw_t=k(t,13.15,1.0,EIO)
    if 0<pw_t<1:
        xe=W+260-pw_t*(W+520)
        wc=np.clip((XX-xe)/160+.5,0,1)[...,None]; edge=np.exp(-((XX-xe)/26)**2)[...,None]
        hwm=(1-wc)*k(t,10.1,.8,SM); cwm=wc
    else:
        edge=None
        if t<13.15: hwm,cwm=np.float32(hw),np.float32(0)
        else: hwm,cwm=np.float32(0),np.float32(cw)
    nw=1-hwm-cwm
    bgm=BG_N*nw+BG_H*hwm+BG_C*cwm
    tint=nw*np.array([1,1,1],np.float32)+hwm*np.array([1.07,.96,.85],np.float32)+cwm*np.array([.9,.98,1.09],np.float32)
    sub[...,:3]*=tint
    if edge is not None: bgm=bgm+edge*np.array([.55,.75,.9],np.float32)*.35
    # dev yazilar (zeminle ozne arasinda)
    big=np.zeros((H,W,4),np.float32)
    for B,(a0,a1),sb in ((BIG_H,(10.35,13.2),SUB_H),(BIG_C,(13.8,16.35),SUB_C)):
        ki=k(t,a0,.8); ko=k(t,a1,.45,SM)
        if ki>0 and ko<1:
            o=ki*(1-ko); over(big,B,960-B.shape[1]/2,215+40*(1-ki)-20*ko,o*.95)
    out=bgm*(1-big[...,3:4])+big[...,:3]
    out=out*(1-sub[...,3:4])+sub[...,:3]
    # ust yazilar
    ov=np.zeros((H,W,4),np.float32); over(ov,LOGO,60,42)
    for num,s,a,b in CAPI:
        ki_=k(t,a,.55); ko=k(t,b,.35,SM)
        if ki_>0 and ko<1:
            o=ki_*(1-ko); dy=14*(1-ki_)-10*ko
            over(ov,num,120,470+dy,o)
            ln=np.zeros((2,int(46*ki_)+1,4),np.float32); ln[...]=[.62*o,.89*o,o,o]; over(ov,ln,164,486+dy)
            over(ov,s,120,506+dy,o)
    for sb,(a0,a1) in ((SUB_H,(10.7,13.2)),(SUB_C,(13.9,16.35))):
        ki_=k(t,a0,.6); ko=k(t,a1,.4,SM)
        if ki_>0 and ko<1:
            o=ki_*(1-ko); pill=np.zeros((64,sb.shape[1]+56,4),np.float32)
            cv2.rectangle(pill,(0,0),(pill.shape[1]-1,63),(.10*o,.10*o,.12*o,.35*o),-1)
            over(ov,pill,960-pill.shape[1]/2,960+12*(1-ki_)); over(ov,sb,960-sb.shape[1]/2,968+12*(1-ki_),o)
    for img,(x,y0),a0 in FIN:
        kk=k(t,a0,.7)
        if kk>0: over(ov,img,x,y0+16*(1-kk),kk)
    out=out*(1-ov[...,3:4])+ov[...,:3]
    return out*VIG
def fast(t): return (1.35<=t<=2.2) or (2.1<=t<=3.15) or (8.0<=t<=9.2) or (9.35<=t<=10.5) or (16.55<=t<=17.65) or (t<1.25)
def render_one(args):
    i,t,out,name=args
    o=(frame(t-1/150)+frame(t)+frame(t+1/150))/3 if fast(t) else frame(t)
    o=o+np.random.default_rng(i).normal(0,.006,(H,W,1)).astype(np.float32)
    img=(np.clip(o,0,1)*255+.5).astype(np.uint8)
    cv2.imwrite(f'{out}/{name}',cv2.cvtColor(img,cv2.COLOR_RGB2BGR)); return i
if __name__=='__main__':
    cv2.setNumThreads(1)
    out=sys.argv[1]; os.makedirs(out,exist_ok=True)
    if len(sys.argv)>2: jobs=[(i,float(x),out,f't{float(x):.2f}.png') for i,x in enumerate(sys.argv[2].split(','))]
    else: jobs=[(i,i/FPS,out,f'f{i:04d}.png') for i in range(int(DUR*FPS))]
    from multiprocessing import Pool
    with Pool(4) as pl: list(pl.imap_unordered(render_one,jobs,chunksize=4))
