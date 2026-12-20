# Profesyonel surum: tek havlu, paket -> cikis -> donerek acilma -> sarilma -> tahtaya oturma
import numpy as np, cv2, math, os, sys
from PIL import Image, ImageDraw, ImageFont
W,H=1920,1080; FPS=60; DUR=13.5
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
def pil2pm(im):                       # PIL RGBA -> premultiplied float
    a=np.asarray(im.convert('RGBA')).astype(np.float32)/255; a[...,:3]*=a[...,3:4]; return a
def over(dst,src,x,y,o=1.):           # premult over, integer-free placement via warp if needed
    if o<=0: return
    h,w=src.shape[:2]; x0,y0=int(math.floor(x)),int(math.floor(y)); fx,fy=x-x0,y-y0
    if abs(fx)>1e-3 or abs(fy)>1e-3:
        M=np.float32([[1,0,fx],[0,1,fy]]); src=cv2.warpAffine(src,M,(w+1,h+1),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT); h,w=h+1,w+1
    X0,Y0=max(0,x0),max(0,y0); X1,Y1=min(dst.shape[1],x0+w),min(dst.shape[0],y0+h)
    if X1<=X0 or Y1<=Y0: return
    s=src[Y0-y0:Y1-y0,X0-x0:X1-x0]*o; d=dst[Y0:Y1,X0:X1]
    d[...]=s+d*(1-s[...,3:4])
def xform(src,scale=1.,rot=0.):       # scale/rotate about center, returns new premult image
    h,w=src.shape[:2]; c=(w/2,h/2)
    M=cv2.getRotationMatrix2D(c,rot,scale)
    cs,sn=abs(M[0,0]),abs(M[0,1]); nw,nh=int(w*cs+h*sn)+4,int(w*sn+h*cs)+4
    M[0,2]+=nw/2-c[0]; M[1,2]+=nh/2-c[1]
    return cv2.warpAffine(src,M,(nw,nh),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
def shadow_of(src,a=.4,blur=18,col=(0,4/255,24/255)):
    al=src[...,3]*a; pad=int(blur*2.5)
    al=cv2.copyMakeBorder(al,pad,pad,pad,pad,cv2.BORDER_CONSTANT,value=0); al=cv2.GaussianBlur(al,(0,0),blur)
    s=np.zeros(al.shape+(4,),np.float32); s[...,3]=al
    for i in range(3): s[...,i]=al*col[i]
    return s,pad
# ---------- zemin ----------
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
dd=np.clip(np.hypot((xx-W*.64)/(W*.9),(yy-H*.52)/(H*.8)),0,1)[...,None]
c0,c1,c2=np.array([24,51,143],np.float32)/255,np.array([12,31,102],np.float32)/255,np.array([4,10,40],np.float32)/255
BG=np.where(dd<.45,c0+(c1-c0)*np.clip(dd/.45,0,1),c1+(c2-c1)*np.clip((dd-.45)/.55,0,1))
spot=np.exp(-(((xx-1230)/620)**2+((yy-520)/430)**2))[...,None]
BG=BG+spot*np.array([.035,.06,.13],np.float32)
VIG=(1-.28*np.clip(np.hypot((xx-W/2)/(W*.62),(yy-H/2)/(H*.62))-.45,0,1)**1.4)[...,None]
CX=1230; SW=470; SL=564; Y0=300; PCY=Y0
# ---------- rulo (fotograftaki on rulo, yatay) ----------
R1=Image.open('tek/roll1.png').convert('RGBA'); ANG=5.2
RHp=R1.rotate(ANG,resample=Image.BICUBIC,expand=True); RHp=RHp.crop(RHp.getbbox())
S0=SW/820.
RHs=np.asarray(RHp.resize((int(RHp.width*S0),int(RHp.height*S0)),Image.LANCZOS)).astype(np.float32)/255
RA=RHs[...,3]; RC=RHs[...,:3]
def lowpass(c,a,s):
    pm=cv2.GaussianBlur(c*a[...,None],(0,0),s); aa=cv2.GaussianBlur(a,(0,0),s)[...,None]; return pm/np.maximum(aa,1e-3)
RLOW=lowpass(RC,RA,2.6); RDET=(RC-RLOW).mean(-1)
YC=124*S0; R0=121*S0; CAPX,CAPY=820*S0,125*S0; AX,AY=78*S0,112*S0; CORE=(830*S0,163*S0)
RHh,RHw=RA.shape
# ---------- kumas dokusu (depodaki gercek havlunun kabartma hucreleri) ----------
def make_tex(w,h,cell=6.2,ss=2,seed=7):
    rng=np.random.default_rng(seed); W2,H2=w*ss,h*ss
    y,x=np.mgrid[0:H2,0:W2].astype(np.float32)/ss
    wx=cv2.resize(rng.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)*.9
    wy=cv2.resize(rng.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)*.9
    u=(x+wx)/cell; v=(y+wy)/(cell*1.12)
    v=v+.5*(np.floor(u)%2)*0                           # duz izgara
    hx=np.abs(np.sin(np.pi*u)); hy=np.abs(np.sin(np.pi*v))
    hgt=(hx*hy)**.55
    fib=cv2.GaussianBlur(rng.normal(0,1,(H2,W2)).astype(np.float32),(0,0),.9*ss)
    hgt=hgt+.18*fib
    gx=cv2.Sobel(hgt,cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(hgt,cv2.CV_32F,0,1,ksize=3)
    det=-(gx*.55+gy*.85)                               # isik sol ustten
    det+= .5*(hgt-hgt.mean())
    mott=cv2.resize(rng.normal(0,1,(h//60+2,w//60+2)).astype(np.float32),(W2,H2),interpolation=cv2.INTER_CUBIC)
    det=cv2.resize(det,(w,h),interpolation=cv2.INTER_AREA); mott=cv2.resize(mott,(w,h),interpolation=cv2.INTER_AREA)
    det=det/det.std()
    return det.astype(np.float32),mott.astype(np.float32)
TPER=1200
TEX,MOTT=make_tex(SW,TPER)
TEX=np.concatenate([TEX,TEX[:64]]); MOTT=np.concatenate([MOTT,MOTT[:64]])
# ---------- carsaf sabitleri ----------
sy,sx=np.mgrid[0:SL,0:SW].astype(np.float32)
rng=np.random.default_rng(11)
edgeL=1.2+.45*np.sin(sy[:,0]/23.)+.25*np.sin(sy[:,0]/5.9); edgeR=1.2+.45*np.sin(sy[:,0]/19.+1)+.25*np.sin(sy[:,0]/6.7)
SA=np.clip(sx-edgeL[:,None],0,1)*np.clip((SW-1-sx)-edgeR[:,None],0,1)
SA*=np.clip(sy+.5,0,1)
SA=cv2.GaussianBlur(SA,(0,0),.6)
def sheet_rgba(t):
    ph=t*.9
    h1=np.sin(sx/SW*math.pi*2.6+ph+sy/SL*1.3)*np.sin(sy/SL*math.pi*.9+.2)
    dh=np.cos(sx/SW*math.pi*2.6+ph+sy/SL*1.3)*np.sin(sy/SL*math.pi*.9+.2)
    base=.925+.035*(1-sy/SL)+.02*(1-sx/SW)-.035*dh+.01*h1
    det=TEX[:SL]*.022+MOTT[:SL]*.008
    for fx in (1/3,2/3):
        base-=.012*np.exp(-((sx-fx*SW)/2.4)**2); base+=.006*np.exp(-((sx-fx*SW-2.5)/2.0)**2)
    v=base+det
    rim=1-.06*(1-np.clip(np.minimum(sx-edgeL[:,None],(SW-1-sx)-edgeR[:,None])/3,0,1))
    v=v*rim
    rgb=np.stack([v*.995,v,v*1.008],-1)
    return np.dstack([rgb*SA[...,None],SA]).astype(np.float32)
def persp(y): return .955+.045*np.clip((y-Y0)/SL,0,1)
# ---------- rulo cizimi ----------
def radius(rem): rc=.13*R0; return math.sqrt(rc*rc+(R0*R0-rc*rc)*rem)
cap_box=(int(CAPX-AX-6),int(CAPY-AY-6),int(CAPX+AX+8),int(CAPY+AY+8))
cx0,cy0,cx1,cy1=max(0,cap_box[0]),max(0,cap_box[1]),min(RHw,cap_box[2]),min(RHh,cap_box[3])
CAPC=RC[cy0:cy1,cx0:cx1]; CAPA=RA[cy0:cy1,cx0:cx1]
CAPL=lowpass(CAPC,CAPA,4.0); CAPD=(CAPC-CAPL)*CAPA[...,None]
ey,ex=np.mgrid[cy0:cy1,cx0:cx1].astype(np.float32)
CAPM=np.clip((1-np.hypot((ex-CAPX)/AX,(ey-CAPY)/AY))*AX/3.5+.5,0,1)*CAPA
def roll_img(L,rem,rot):
    r=radius(rem); sq=r/R0; w=min(1.,L/40.)
    Ho=int(math.ceil(RHh*sq))+4; yco=YC*sq+2
    oy,ox=np.mgrid[0:Ho,0:RHw].astype(np.float32)
    srcy=YC+(oy-yco)/sq
    ext=np.minimum(ox,CAPX-AX-3)
    srcx=ox*(1-w)+ext*w
    low=cv2.remap(RLOW,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    al=cv2.remap(RA,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    dp=cv2.remap(RDET,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    th=np.arcsin(np.clip((oy-yco)/max(r,1),-1,1))
    s=(L+r*(th+math.pi/2))%TPER
    pd=cv2.remap(TEX,np.clip(ox,0,SW-1),s.astype(np.float32),cv2.INTER_LINEAR)*.022*np.sqrt(np.maximum(np.cos(th),0))
    col=low+(dp*(1-w)+pd*w)[...,None]
    if w>0: al=al*np.where(ox>CAPX,1-w,1)
    # uc kapak: detay doner, isik sabit
    cs=AY/AX; ccx,ccy=CORE[0]-cx0,CORE[1]-cy0
    S=np.float32([[cs,0,0],[0,1,0],[0,0,1]]); T1=np.float32([[1,0,-ccx],[0,1,-ccy],[0,0,1]]); T2=np.float32([[1,0,ccx],[0,1,ccy],[0,0,1]])
    a=math.radians(rot); Rm=np.float32([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]])
    M=(T2@np.linalg.inv(S)@Rm@S@T1)[:2]
    cd=cv2.warpAffine(CAPD,M,(CAPD.shape[1],CAPD.shape[0]),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    cap=np.clip(CAPL+cd,0,1)
    cs2=sq*(1+w*(R0/AY*1.02-1))
    # kapagi sq ile esit olcekle, yeni merkeze koy
    ncx,ncy=CAPX,yco+(CAPY-YC)*sq
    ncy=yco+(CAPY-YC)*sq*(1-w); Ms=np.float32([[cs2,0,ncx-cs2*(CAPX-cx0)],[0,cs2,ncy-cs2*(CAPY-cy0)]])
    capw=cv2.warpAffine(np.dstack([cap*CAPM[...,None],CAPM]).astype(np.float32),Ms,(RHw,Ho),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    out=np.dstack([np.clip(col,0,1)*al[...,None],al]).astype(np.float32)
    ca=capw[...,3:4]
    if w>0 or abs(rot)>1e-4 or sq<.999:
        out=capw+out*(1-ca)
    return out,yco
def roll_photo(ang,scale):            # inis asamasi: fotograftaki rulo, aci ve olcek degisir
    im=R1.rotate(ang,resample=Image.BICUBIC,expand=True); bb=im.getbbox(); im=im.crop(bb)
    im=im.resize((max(2,int(im.width*scale)),max(2,int(im.height*scale))),Image.BILINEAR)
    return pil2pm(im)
# ---------- paket ----------
pk=Image.open('ref/rulo-islak-havlu-paketi.webp').convert('RGBA'); pk=pk.crop(pk.getbbox())
p=np.asarray(pk).astype(np.float32); L_=p[...,:3].mean(-1,keepdims=True)
p[...,:3]=np.where(L_>196,p[...,:3]-(L_-196)*.45,p[...,:3])
pk=Image.fromarray(np.clip(p,0,255).astype(np.uint8))
PW=700; pk=pk.resize((PW,int(pk.height*PW/pk.width)),Image.LANCZOS); PH=pk.height
TX=int(PW*.905); rr=np.random.default_rng(3)
zz=[(TX+int(rr.integers(-6,7)),y) for y in range(0,PH+10,10)]
mb=Image.new('L',pk.size,0); ImageDraw.Draw(mb).polygon([(0,0)]+[(x,min(y,PH)) for x,y in zz]+[(0,PH)],fill=255)
mp=Image.new('L',pk.size,0); ImageDraw.Draw(mp).polygon([(PW,0)]+[(x,min(y,PH)) for x,y in reversed(zz)]+[(PW,PH)],fill=255)
from PIL import ImageChops
body=pk.copy(); body.putalpha(ImageChops.multiply(pk.split()[3],mb)); BODY=pil2pm(body)
piece=pk.copy(); piece.putalpha(ImageChops.multiply(pk.split()[3],mp)); pb=piece.getbbox(); PIECE=pil2pm(piece.crop(pb)); PIECE_X=(pb[0]+pb[2])/2-PW/2; PIECE_Y=(pb[1]+pb[3])/2-PH/2
BSH,BPAD=shadow_of(BODY,.5,18)
# ---------- tahta ----------
PL=Image.open('tek/plate_empty.png').convert('RGBA'); PS=.692
def ph2s(x,y): return CX+(x-1126)*PS, 918+(y-720)*PS
PLATE=pil2pm(PL.resize((int(PL.width*PS),int(PL.height*PS)),Image.LANCZOS)); pox,poy=ph2s(0,0)
csh=Image.new('RGBA',PL.size,(0,0,0,0)); dr=ImageDraw.Draw(csh)
dr.line([(650,436),(1000,486),(1300,518),(1440,526)],fill=(60,38,14,165),width=30)
from PIL import ImageFilter
csh=csh.filter(ImageFilter.GaussianBlur(12)); csh.putalpha(ImageChops.multiply(csh.split()[3],PL.split()[3]))
CSH=pil2pm(csh.resize((int(PL.width*PS),int(PL.height*PS)),Image.LANCZOS))
GSH=np.zeros((H,W,4),np.float32); g=np.zeros((H,W),np.float32); cv2.ellipse(g,(CX,912),(450,30),0,0,360,.62,-1); g=cv2.GaussianBlur(g,(0,0),24)
GSH[...,3]=g; GSH[...,2]=g*24/255; GSH[...,1]=g*4/255
bb=R1.getbbox(); RF_C=ph2s(596+(bb[0]+bb[2])/2,234+(bb[1]+bb[3])/2)
# ---------- yazilar ----------
def txt(text,font,fill,spacing=2,w=1100,h=300):
    im=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(im).multiline_text((0,0),text,font=font,fill=fill,spacing=spacing)
    b=im.getbbox(); return pil2pm(im.crop((0,0,b[2]+4,b[3]+6)))
fS=lambda n:ImageFont.truetype(F+'SemiBold.ttf',n); fB=lambda n:ImageFont.truetype(F+'Bold.ttf',n); fR=lambda n:ImageFont.truetype(F+'Regular.ttf',n)
CAPS=[('01','Tek tek, hijyenik paket',.55,1.95),('02','Açınca tam 25×30 cm',3.35,5.75),('03','Kullanım sonrası tekrar sarılır',6.05,7.85),('04','Masada, rulo halinde servis',8.35,9.55)]
CAPI=[(txt(n,fS(26),'#9fe2ff'),txt(s,fS(44),'white'),a,b) for n,s,a,b in CAPS]
FIN=[(txt('HİJYENLAB · RULO ISLAK HAVLU',fS(24),'#9fe2ff'),(120,366),9.85),
     (txt('Paketten çıkar,\naç, kullan.',fB(84),'white'),(120,404),9.93),
     (txt('25×30 cm · logonuz paketin üzerinde.\nTasarımı ücretsiz hazırlayalım.',fR(30),'#c9f0ff',8),(122,612),10.01)]
btn=Image.new('RGBA',(402,80),(0,0,0,0)); bd=ImageDraw.Draw(btn); bd.rounded_rectangle((0,0,400,78),radius=39,fill='#25d366')
bd.text((200,39),'WhatsApp 0542 569 98 69',font=fS(28),fill='white',anchor='mm'); FIN.append((pil2pm(btn),(120,722),10.09))
LOGO=txt('HijyenLab',fS(30),'white')
# ---------- zaman cizelgesi ----------
T_UN0,T_UN1=3.25,2.15; T_RE0,T_RE1=6.0,1.95
def Lof(t): return SL*(k(t,T_UN0,T_UN1,EIO)-k(t,T_RE0,T_RE1,EIO))
# donus acisi = integral dL / r
_ts=np.arange(0,DUR+.01,1/600.); _L=np.array([Lof(t) for t in _ts]); _r=np.array([radius(1-l/SL) for l in _L])
_rot=np.concatenate([[0],np.cumsum(np.diff(_L)/_r[1:])])*180/math.pi
def rotof(t): return float(np.interp(t,_ts,_rot))
def frame(t):
    cv_=np.zeros((H,W,4),np.float32)
    # tahta
    kp=k(t,7.55,1.15)
    if kp>0:
        dy=420*(1-kp)
        over(cv_,GSH,0,dy,kp*kp); over(cv_,PLATE,pox,poy+dy)
        ks=k(t,8.95,.55,SM)
        if ks>0: over(cv_,CSH,pox,poy+dy,ks*kp)
    L=Lof(t); rem=1-L/SL; km=k(t,7.95,1.35,EIO)
    sc=persp(Y0+L)
    # carsaf
    if L>1:
        Lh=int(L)+1; sh=sheet_rgba(t)[:Lh]
        # perspektif (ust kenar uzakta)
        oy,ox=np.mgrid[0:Lh,0:SW+20].astype(np.float32); wv=persp(Y0+oy)
        srcx=SW/2+(ox-10-SW/2)/wv
        sh=cv2.remap(sh,srcx,oy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
        # rulonun carsafa dusurdugu yumusak golge
        r=radius(rem); band=np.clip(1-(Lh-1-oy-r*.55)/(r*.9+18),0,1)**2*.22*min(1,rem/.06+.2)
        sh[...,:3]*=(1-band[...,None])
        s2,pd=shadow_of(sh,.30,22)
        over(cv_,s2,CX-SW/2-10-pd+18,Y0-pd+30)
        over(cv_,sh,CX-SW/2-10,Y0)
    # rulo
    if km<=0:
        img,yco=roll_img(L,rem,rotof(t))
        ra=min(1.,rem/.035) if rem<1 else 1
        if sc!=1: img=cv2.resize(img,(int(img.shape[1]*sc),int(img.shape[0]*sc)),interpolation=cv2.INTER_LINEAR); yco*=sc
        x0=CX-SW/2*sc; y0=Y0+L-yco
        if t>=1.2:
            s2,pd=shadow_of(img,.32*ra,16); over(cv_,s2,x0-pd+16,y0-pd+26)
        over(cv_,img,x0,y0,ra)
    else:
        sc0=persp(Y0); ang=lerp(ANG,0,km); scl=lerp(S0*sc0,PS,km)
        img=roll_photo(ang,scl)
        bx=CX-SW/2*sc0+RHw*sc0/2; by=Y0-YC*sc0+RHh*sc0/2
        cx=lerp(bx,RF_C[0],km); cy=lerp(by,RF_C[1]+420*(1-kp),km)
        s2,pd=shadow_of(img,.32*(1-km),16); over(cv_,s2,cx-img.shape[1]/2-pd+16*(1-km),cy-img.shape[0]/2-pd+26*(1-km))
        over(cv_,img,cx-img.shape[1]/2,cy-img.shape[0]/2)
    # paket (rulo onun icinde/arkasinda)
    ki=k(t,.15,1.05); kout=k(t,2.0,.95,EIO)
    if kout<1:
        pcx=CX-28+(-1100)*kout; pcy=PCY+70*(1-ki)+30*kout; psc=.96+.04*ki
        b=BODY if psc==1 else xform(BODY,psc); bs=BSH if psc==1 else xform(BSH,psc)
        over(cv_,bs,pcx-bs.shape[1]/2+12,pcy-bs.shape[0]/2+22,ki)
        over(cv_,b,pcx-b.shape[1]/2,pcy-b.shape[0]/2,ki)
        kt=k(t,1.3,.85)
        if kt<1:
            pc=xform(PIECE,psc,-38*kt)
            ex=pcx+PIECE_X*psc+150*kt; ey=pcy+PIECE_Y*psc-200*kt+60*kt*kt
            over(cv_,pc,ex-pc.shape[1]/2,ey-pc.shape[0]/2,ki*(1-k(t,1.75,.4,SM)))
    # kamera: yavas yaklasma
    z=1+.045*SM(t/DUR)
    if z!=1:
        M=np.float32([[z,0,(1-z)*CX],[0,z,(1-z)*560]]); cv_=cv2.warpAffine(cv_,M,(W,H),flags=cv2.INTER_LINEAR)
    out=BG*(1-cv_[...,3:4])+cv_[...,:3]
    # yazilar
    ov=np.zeros((H,W,4),np.float32); over(ov,LOGO,60,42)
    for num,s,a,b in CAPI:
        ki_=k(t,a,.55); ko=k(t,b,.35,SM)
        if ki_>0 and ko<1:
            o=ki_*(1-ko); dy=14*(1-ki_)-10*ko
            over(ov,num,120,470+dy,o)
            ln=np.zeros((2,int(46*ki_)+1,4),np.float32); ln[...]=[.62*o,.89*o,1*o,o]; over(ov,ln,164,486+dy)
            over(ov,s,120,506+dy,o)
    for img,(x,y0),a0 in FIN:
        kk=k(t,a0,.7)
        if kk>0: over(ov,img,x,y0+16*(1-kk),kk)
    out=out*(1-ov[...,3:4])+ov[...,:3]
    out=out*VIG
    return out
def render(t,blur):
    if blur:
        return (frame(t-1/150)+frame(t)+frame(t+1/150))/3
    return frame(t)
def fast(t): return (1.3<=t<=2.15) or (2.0<=t<=3.0) or (7.99<=t<=9.3)
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); rg=np.random.default_rng(1)
    ts=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else [i/FPS for i in range(int(DUR*FPS))]
    for i,t in enumerate(ts):
        o=render(t,fast(t))
        o=o+rg.normal(0,.006,(H,W,1)).astype(np.float32)
        img=(np.clip(o,0,1)*255+.5).astype(np.uint8)
        name=f't{t:.2f}.png' if len(sys.argv)>2 else f'f{i:04d}.png'
        cv2.imwrite(f'{out}/{name}',cv2.cvtColor(img,cv2.COLOR_RGB2BGR))
