import cv2, numpy as np, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from grade import grade
cv2.setNumThreads(4)
W,H,FPS=1080,1920,30
FD='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
fB=lambda n:ImageFont.truetype(FD+'Bold.ttf',n); fS=lambda n:ImageFont.truetype(FD+'SemiBold.ttf',n); fR=lambda n:ImageFont.truetype(FD+'Regular.ttf',n)
def bez(x1,y1,x2,y2):
    def f(t):
        t=min(max(t,0),1); lo,hi=0.,1.
        for _ in range(30):
            m=(lo+hi)/2; bx=3*x1*m*(1-m)**2+3*x2*m*m*(1-m)+m**3
            lo,hi=(m,hi) if bx<t else (lo,m)
        m=(lo+hi)/2; return 3*y1*m*(1-m)**2+3*y2*m*m*(1-m)+m**3
    return f
EO=bez(.23,1,.32,1); EIO=bez(.77,0,.175,1); EI=bez(.55,0,1,.45)
cl=lambda x:min(max(x,0.),1.)

SRC=np.load('srcf.npy'); NS=len(SRC)
GC={}
def gsrc(i):
    i=min(max(i,0),NS-1)
    if i not in GC:
        if len(GC)>200: GC.clear()
        GC[i]=grade(SRC[i]).astype(np.float32)
    return GC[i]
def src_at(t):
    x=t*30; i=int(np.floor(x)); a=x-i
    if a<0.05: return gsrc(i)
    if a>0.95: return gsrc(i+1)
    return gsrc(i)*(1-a)+gsrc(i+1)*a

# chapters: list of (pieces[(s,e,speed)], label, head, sub, fx)
CH=[([(0.3,3.8,1.4)],None,None,None,'hook'),
    ([(3.8,8.8,1.25)],'01 — AMBALAJ','Tek tek\npaketli.','Her misafire kendi kapalı paketi.','opp'),
    ([(9.6,15.6,1.15)],'02 — AÇILIŞ','İlk dokunuş\nmisafirin.','Paketi masada kendisi açar.','scent'),
    ([(15.6,17.5,1.0),(17.5,19.5,0.7),(19.5,20.6,1.0)],'03 — RULO','İnce rulo,\ngeniş havlu.','Açılınca 25 × 30 cm.','size'),
    ([(22.4,26.6,0.75)],'04 — DOKU','Yumuşak,\nince, hafif.','Nonwoven kumaş, çapraz dokulu yüzey.','mag'),
    ([(28.5,34.6,1.3)],'05 — SERVİS','Sıcak ya da\nsoğuk servis.','Isıtıcıda ısıtılır, dolapta soğutulur.',None)]
XF=0.35
chap=[]; t=0
for k,(pcs,lab,hd,sb,fx) in enumerate(CH):
    d=sum((e-s)/sp for s,e,sp in pcs)
    cont = k>0 and abs(CH[k-1][0][-1][1]-pcs[0][0])<1e-6
    start = t if cont or k==0 else t-XF
    chap.append(dict(a=start,b=start+d,pcs=pcs,lab=lab,hd=hd,sb=sb,fx=fx,cont=cont,k=k))
    t=start+d
MAIN=t; ES=MAIN-0.7; END=5.8; TOT=ES+END
print('MAIN',MAIN,'TOT',TOT)

def ch_src(c,tt):
    u=tt-c['a']
    for s,e,sp in c['pcs']:
        d=(e-s)/sp
        if u<=d: return s+u*sp
        u-=d
    return c['pcs'][-1][1]

def kb(img,scale,cx=W/2,cy=H/2):
    M=np.float32([[scale,0,(1-scale)*cx],[0,scale,(1-scale)*cy]])
    return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)

def up(f):
    im=cv2.resize(f,(W,H),interpolation=cv2.INTER_CUBIC)
    bl=cv2.GaussianBlur(im,(0,0),2.0); return cv2.addWeighted(im,1.5,bl,-.5,0)

def chap_frame(c,tt):
    f=up(src_at(ch_src(c,tt)))
    p=(tt-c['a'])/(c['b']-c['a'])
    return kb(f,1.0+0.06*p)

def footage(tt):
    act=[c for c in chap if c['a']<=tt<c['b']]
    if not act: act=[chap[-1]]; tt=min(tt,chap[-1]['b']-1/FPS)
    if len(act)==1: return chap_frame(act[0],tt)
    c0,c1=act[0],act[1]; w=EIO((tt-c1['a'])/XF)
    return chap_frame(c0,tt)*(1-w)+chap_frame(c1,tt)*w

# ---------- graphics helpers
def rgba(text,font,fill,track=0):
    d=ImageDraw.Draw(Image.new('L',(1,1)))
    if track:
        ws=[d.textlength(ch,font=font) for ch in text]; tw=int(sum(ws)+track*(len(text)-1))
    else: tw=int(d.textlength(text,font=font))
    asc,desc=font.getmetrics(); h=asc+desc
    im=Image.new('RGBA',(tw+8,h+8),(0,0,0,0)); dd=ImageDraw.Draw(im)
    if track:
        x=4
        for ch,wc in zip(text,ws): dd.text((x,4),ch,font=font,fill=fill); x+=wc+track
    else: dd.text((4,4),text,font=font,fill=fill)
    return np.array(im).astype(np.float32)/255
def comp(base,ov,x,y,alpha=1.0,clip=None):
    h,w=ov.shape[:2]; x,y=int(round(x)),int(round(y))
    x0,y0=max(x,0),max(y,0); x1,y1=min(x+w,W),min(y+h,H)
    if clip is not None: y0=max(y0,clip[0]); y1=min(y1,clip[1])
    if x1<=x0 or y1<=y0 or alpha<=0: return
    o=ov[y0-y:y1-y,x0-x:x1-x]; a=o[...,3:4]*alpha
    base[y0:y1,x0:x1]=base[y0:y1,x0:x1]*(1-a)+o[...,:3][...,::-1]*255*a

ICE=(159,226,255,255); WHITE=(255,255,255,255); SOFT=(214,226,255,255)
yy=np.linspace(0,1,H)[:,None,None]
GRAD=(np.clip((yy-.52)/.48,0,1)**1.3*.88).astype(np.float32)
GTOP=(np.clip((.16-yy)/.16,0,1)**1.5*.55).astype(np.float32)
NAVYBG=np.array([60,22,11],np.float32)  # BGR #0b163c

LOGO=np.array(Image.open('logo_w.png').convert('RGBA')).astype(np.float32)/255
LOGO=LOGO[3:615,4:1604]
def lsz(w): return cv2.resize(LOGO,(w,int(LOGO.shape[0]*w/LOGO.shape[1])),interpolation=cv2.INTER_AREA)
LS=lsz(200)

BLK={}
for c in chap:
    if not c['lab']: continue
    BLK[c['k']]=dict(lab=rgba(c['lab'],fS(36),ICE,track=5),
                    hd=[rgba(l,fB(118),WHITE) for l in c['hd'].split('\n')],
                    sb=rgba(c['sb'],fR(46),SOFT))
HOOK=[rgba(l,fB(132),WHITE) for l in ['Hijyen,','ambalajında','başlar.']]
HOOKL=rgba('HIJYENLAB · ISLAK HAVLU',fS(34),ICE,track=6)

def text_block(im,k,u,dur):
    B=BLK[k]; X=80
    ys=H-560; out=cl((u-(dur-0.45))/0.4); oa=1-EI(out); oy=-40*EI(out)
    # label
    p=EO(cl((u-0.15)/0.6))
    bw=int(70*p)
    if bw>1: im[int(ys+22+oy):int(ys+26+oy),X:X+bw]=im[int(ys+22+oy):int(ys+26+oy),X:X+bw]*(1-oa)+np.array([255,226,159],np.float32)*oa
    comp(im,B['lab'],X+(90 if bw else 0)-4+20*(1-p),ys+oy,p*oa)
    y=ys+70
    for i,L in enumerate(B['hd']):
        q=EO(cl((u-0.3-0.12*i)/0.75)); h=L.shape[0]
        comp(im,L,X-4,y+oy+(1-q)*h*0.9,oa,clip=(int(y+oy),int(y+oy+h)))
        y+=h-22
    q=EO(cl((u-0.75)/0.7))
    comp(im,B['sb'],X-4,y+18+oy+20*(1-q),q*oa)

def progress(im,k,u,dur,alpha):
    n=5; dw,gap=44,10; x0=W-64-(n*dw+(n-1)*gap); y=112
    for i in range(n):
        x=x0+i*(dw+gap)
        im[y:y+4,x:x+dw]=im[y:y+4,x:x+dw]*(1-.35*alpha)+255*.35*alpha
        if i<k-1: fr=1
        elif i==k-1: fr=cl(u/dur)
        else: fr=0
        e=int(dw*fr)
        if e>0: im[y:y+4,x:x+e]=im[y:y+4,x:x+e]*(1-alpha)+np.array([255,226,159],np.float32)*alpha

# magnifier
CR=200
yy2,xx2=np.mgrid[0:2*CR,0:2*CR]; rr=np.sqrt((xx2-CR+.5)**2+(yy2-CR+.5)**2)
CMASK=np.clip(CR-rr,0,1)[...,None].astype(np.float32)
RING=(np.clip(1-abs(rr-(CR-3))/3.5,0,1))[...,None].astype(np.float32)
SHAD=cv2.GaussianBlur(np.pad(CMASK[...,0],40),(0,0),18)[...,None]
MAGL=rgba('Çapraz doku',fS(34),WHITE,track=2)
MAGF=None
def magnifier(im,frame,u,dur):
    p=EO(cl((u-1.9)/0.7))*(1-EI(cl((u-(dur-0.6))/0.45)))
    if p<=0.01: return
    global MAGF
    if MAGF is None:
        ph=cv2.imread('../canva4/elde_tutulan.jpg'); c=ph[480:760,720:1000].astype(np.float32)
        MAGF=cv2.resize(c,(2*CR,2*CR),interpolation=cv2.INTER_AREA)
    crop=MAGF
    s=0.6+0.4*p; R=int(CR*s)
    if R<10: return
    cm=cv2.resize(CMASK,(2*R,2*R))[...,None]; rg=cv2.resize(RING,(2*R,2*R))[...,None]
    cr=cv2.resize(crop,(2*R,2*R)); sh=cv2.resize(SHAD,(2*R+int(80*s),2*R+int(80*s)))[...,None]
    X,Y=int(W-90-CR-R),int(560-R)
    # shadow
    ys0,xs0=Y-int(40*s)+14,X-int(40*s)
    hh,ww=sh.shape[:2]; sub=im[ys0:ys0+hh,xs0:xs0+ww]
    sub[:]=sub*(1-sh[:sub.shape[0],:sub.shape[1]]*.55*p)
    a=cm*p; sub=im[Y:Y+2*R,X:X+2*R]; sub[:]=sub*(1-a)+cr*a
    a=rg*p; sub[:]=sub*(1-a)+255*a
    # connector dot + label
    comp(im,MAGL,X+R-MAGL.shape[1]/2,Y+2*R+18,p)

SIZEB=rgba('25 × 30',fB(150),WHITE); SIZEC=rgba('cm',fS(52),ICE)
def sizebadge(im,u,dur):
    p=EO(cl((u-2.3)/0.8))*(1-EI(cl((u-(dur-0.5))/0.4)))
    if p<=0: return
    X=W-80-SIZEB.shape[1]-SIZEC.shape[1]; Y=300
    # dimension line
    L=int((SIZEB.shape[1]-8)*p); y=Y-24
    im[y:y+3,X+4:X+4+L]=im[y:y+3,X+4:X+4+L]*(1-p)+np.array([255,226,159],np.float32)*p
    for xx in (X+4,X+4+L-3):
        im[y-12:y+15,xx:xx+3]=im[y-12:y+15,xx:xx+3]*(1-p)+np.array([255,226,159],np.float32)*p
    comp(im,SIZEB,X,Y+30*(1-p),p)
    comp(im,SIZEC,X+SIZEB.shape[1]-2,Y+SIZEB.shape[0]-SIZEC.shape[0]-24+30*(1-p),p)

NOISE=[np.random.default_rng(i).normal(0,1,(H//2,W//2)).astype(np.float32) for i in range(6)]
def grain(im,i):
    n=cv2.resize(NOISE[i%6],(W,H),interpolation=cv2.INTER_LINEAR)[...,None]*3.2
    return im+n


# ---- glass info cards
def card_assets(lab,big,small,w=470):
    L=rgba(lab,fS(30),ICE,track=5); B=rgba(big,fB(64),WHITE); S=rgba(small,fR(34),SOFT)
    h=40+L.shape[0]+B.shape[0]-6+S.shape[0]+30
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),radius=34,fill=255)
    M=np.array(m).astype(np.float32)[...,None]/255
    bd=Image.new('L',(w,h),0); ImageDraw.Draw(bd).rounded_rectangle((0,0,w-1,h-1),radius=34,outline=255,width=2)
    BD=np.array(bd).astype(np.float32)[...,None]/255
    return dict(L=L,B=B,S=S,M=M,BD=BD,w=w,h=h)
def glass(im,A,X,Y,p,icon=None):
    if p<=0: return
    w,h=A['w'],A['h']; X,Y=int(X),int(Y)
    Y=int(Y+30*(1-p))
    reg=im[Y:Y+h,X:X+w]
    bl=cv2.GaussianBlur(reg,(0,0),18)
    tint=bl*0.55+NAVYBG*0.45
    a=A['M']*p
    reg[:]=reg*(1-a)+tint*a
    reg[:]=reg*(1-A['BD']*0.35*p)+255*A['BD']*0.35*p
    x=X+34; y=Y+30
    if icon is not None: icon(im,X+w-34-90,Y+34,p)
    comp(im,A['L'],x-4,y,p); y+=A['L'].shape[0]
    comp(im,A['B'],x-4,y,p); y+=A['B'].shape[0]-6
    comp(im,A['S'],x-4,y,p)

OPPC=card_assets('AMBALAJ','50 mikron OPP','Tekli, kapalı, hijyenik.',w=590)
def opp_icon(im,x,y,p):
    # two film layers with thickness arrows
    c=np.array([255,226,159],np.float32)
    for k,yy0 in enumerate((y+18,y+40)):
        im[yy0:yy0+4,x:x+90]=im[yy0:yy0+4,x:x+90]*(1-p)+c*p
    cx=x+45
    im[y:y+16,cx-1:cx+2]=im[y:y+16,cx-1:cx+2]*(1-p)+c*p
    im[y+46:y+62,cx-1:cx+2]=im[y+46:y+62,cx-1:cx+2]*(1-p)+c*p
def oppcard(im,u,dur):
    p=EO(cl((u-1.0)/0.7))*(1-EI(cl((u-(dur-0.5))/0.4)))
    glass(im,OPPC,W-64-OPPC['w'],230,p,opp_icon)

SCC=card_assets('KOKU','Flambeau çiçeği','En çok tercih edilen koku.',w=590)
PINK=np.array([226,198,255],np.float32)  # BGR soft floral pink-lilac
rngp=np.random.default_rng(11)
PETALS=[(rngp.uniform(0,1),rngp.uniform(-1,1),rngp.uniform(7,15),rngp.uniform(0,6.28),rngp.uniform(.6,1.2)) for _ in range(22)]
def scent(im,u,dur):
    p=EO(cl((u-1.4)/0.8))*(1-EI(cl((u-(dur-0.5))/0.4)))
    if p<=0: return
    # flowing scent ribbons rising from the opened pack (lower centre) towards the card
    lay=np.zeros((H,W),np.float32)
    ox,oy=W*0.40,H*0.42
    for r in range(3):
        pts=[]
        for j in range(60):
            s_=j/59
            if s_>cl((u-1.2-0.15*r)/1.6): break
            x=ox+ (W*0.36)*s_ + 60*np.sin(s_*7+u*1.6+r*2.1)*(1-s_*0.5)
            y=oy- (H*0.24)*s_ + 18*r
            pts.append((x,y))
        if len(pts)>1:
            cv2.polylines(lay,[np.int32(pts)],False,0.8,6,cv2.LINE_AA)
    for fx,fy,sz,ph,sp in PETALS:
        tt=(u*0.35*sp+fx)%1.0
        x=ox+W*0.36*tt+40*np.sin(tt*9+ph); y=oy-H*0.24*tt+30*fy
        a=np.sin(np.pi*tt)*0.9
        cv2.ellipse(lay,(int(x),int(y)),(int(sz),int(sz*0.55)),np.degrees(ph+u),0,360,a,-1,cv2.LINE_AA)
    lay=cv2.GaussianBlur(lay,(0,0),2.2)
    glow=cv2.GaussianBlur(lay,(0,0),14)*1.2
    al=np.clip(lay*0.9+glow*0.8,0,1)[...,None]*p
    im[:]=im*(1-al)+PINK*al
    glass(im,SCC,W-64-SCC['w'],230,p,flower_icon)
def flower_icon(im,x,y,p):
    lay=np.zeros((80,90),np.float32)
    for k in range(5):
        a=k*2*np.pi/5-np.pi/2
        cv2.ellipse(lay,(45+int(17*np.cos(a)),38+int(17*np.sin(a))),(14,9),np.degrees(a),0,360,1,-1,cv2.LINE_AA)
    cv2.circle(lay,(45,38),7,0.0,-1,cv2.LINE_AA)
    lay=cv2.GaussianBlur(lay,(0,0),0.8)[...,None]*p
    reg=im[y:y+80,x:x+90]; reg[:]=reg*(1-lay)+PINK*lay
    c=np.zeros((80,90),np.float32); cv2.circle(c,(45,38),6,1,-1,cv2.LINE_AA); c=c[...,None]*p
    reg[:]=reg*(1-c)+np.array([159,226,255],np.float32)*c

def main_frame(tt,i):
    im=footage(tt).astype(np.float32)
    raw=im.copy()
    im=im*(1-GRAD)+NAVYBG*GRAD
    im=im*(1-GTOP)+NAVYBG*GTOP
    la=EO(cl((tt-.2)/.8)); comp(im,LS,64,86,la)
    for c in chap:
        if not (c['a']<=tt<c['b']): continue
        u=tt-c['a']; dur=c['b']-c['a']
        # stagger text start after crossfade
        if c['fx']=='hook':
            out=EI(cl((u-(dur-0.5))/0.45))
            q=EO(cl((u-0.05)/0.6)); comp(im,HOOKL,80,H-760+20*(1-q),q*(1-out))
            y=H-700
            for j,L in enumerate(HOOK):
                q=EO(cl((u-0.15-0.13*j)/0.7)); h=L.shape[0]
                comp(im,L,76,y-40*out+(1-q)*h*.9,1-out,clip=(int(y-40*out),int(y-40*out+h)))
                y+=h-26
            continue
        if c['k'] in BLK:
            uu=u-(XF*0.6 if not c['cont'] else 0)
            if uu>0: text_block(im,c['k'],uu,dur-(XF*0.6 if not c['cont'] else 0)-(0 if c is not chap[-1] else 0.3))
            progress(im,c['k'],u,dur,EO(cl(u/0.5)))
        if c['fx']=='mag': magnifier(im,raw,u,dur)
        if c['fx']=='size': sizebadge(im,u,dur)
        if c['fx']=='opp': oppcard(im,u,dur)
        if c['fx']=='scent': scent(im,u,dur)
    return im

# ---------- end card
YY,XX=np.mgrid[0:H,0:W].astype(np.float32)
RAD=np.sqrt((XX-W/2)**2+(YY-H*.43)**2)
G=np.clip(RAD/1350,0,1)[...,None]
BG=np.array([0xc4,0x38,0x16],np.float32)*(1-G)+np.array([0x5a,0x18,0x08],np.float32)*G
LB=lsz(600)
E1=[rgba(l,fB(92),WHITE) for l in ['Logonuzla basılı','ıslak havlu.']]
E2=rgba('RESTORAN · KAFE · OTEL · KURUMSAL',fS(32),ICE,track=5)
def pill(text):
    f=fS(48); d=ImageDraw.Draw(Image.new('L',(1,1))); tw=d.textlength(text,font=f)
    w,h=int(tw+150),108
    im=Image.new('RGBA',(w+60,h+60),(0,0,0,0)); sh=Image.new('RGBA',im.size,(0,0,0,0))
    ImageDraw.Draw(sh).rounded_rectangle((30,40,30+w,40+h),radius=54,fill=(0,8,40,130)); im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(12)))
    d=ImageDraw.Draw(im); d.rounded_rectangle((30,30,30+w,30+h),radius=54,fill=(255,255,255,255))
    cx=30+48; cy=30+h/2
    d.ellipse((cx-17,cy-17,cx+17,cy+17),fill=(37,211,102,255))
    d.text((30+w/2+22,30+h/2),text,font=f,fill=(0x16,0x38,0xc4,255),anchor='mm')
    return np.array(im).astype(np.float32)/255
PILL=pill('WhatsApp  0542 569 98 69')
def end_frame(te,under):
    rv=EIO(cl(te/.8)); rad=rv*2300
    m=np.clip((rad-RAD)/50,0,1)[...,None]
    bg=BG.copy()
    # slow diagonal light
    ph=(te*0.25)%1.0; band=np.exp(-(((XX+YY*0.6)/ (W+H*0.6))-ph*1.4+0.2)**2/0.02)[...,None]
    bg=bg+band*np.array([60,40,25],np.float32)*0.35
    under=kb(under,1+0.25*rv)
    im=under*(1-m)+bg*m
    p=EO(cl((te-.6)/1.0))
    if p>0:
        sc=.9+.1*p; L=cv2.resize(LB,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA)
        sw=cl((te-1.55)/0.9)
        if 0<sw<1:
            h,w=L.shape[:2]; xs=np.arange(w)[None,:]; ys=np.arange(h)[:,None]
            pos=-150+sw*(w+300); bnd=np.exp(-((xs+ys*.5-pos)/45)**2)
            L=L.copy(); L[...,:3]=np.clip(L[...,:3]*(1-bnd[...,None]*.5)+np.array([0.62,0.89,1.0])*bnd[...,None]*.5,0,1)
        comp(im,L,W/2-L.shape[1]/2,H*.33-L.shape[0]/2+30*(1-p),p)
    y=H*.33+190
    for j,L in enumerate(E1):
        q=EO(cl((te-1.3-.12*j)/.75)); h=L.shape[0]
        comp(im,L,W/2-L.shape[1]/2,y+(1-q)*h*.9,1,clip=(int(y),int(y+h))); y+=h-18
    q=EO(cl((te-1.9)/.7)); comp(im,E2,W/2-E2.shape[1]/2,y+30+20*(1-q),q)
    q=EO(cl((te-2.3)/.7)); comp(im,PILL,W/2-PILL.shape[1]/2,y+130+40*(1-q),q)
    return im

if __name__=='__main__':
    import sys
    only=[float(x) for x in sys.argv[1:]]
    def render(t,i):
        if t<ES: im=main_frame(t,i)
        else:
            under=main_frame(min(t,MAIN-1/FPS),i) if t<MAIN else main_frame(MAIN-1/FPS,i)
            im=end_frame(t-ES,under)
        if t<.4: im=im*EO(t/.4)
        if t>TOT-.4: im=im*(1-EI((t-(TOT-.4))/.4))
        im=grain(im,i)
        return np.clip(im,0,255).astype(np.uint8)
    if only:
        ims=[cv2.resize(render(t,0),(360,640)) for t in only]
        cv2.imwrite('p2chk.png',np.vstack([np.hstack(ims[r*6:(r+1)*6]) for r in range((len(ims)+5)//6)]) if len(ims)%6==0 else np.hstack(ims))
        raise SystemExit
    out=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
        '-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','v2_noaudio.mp4'],stdin=subprocess.PIPE)
    N=int(round(TOT*FPS))
    for i in range(N):
        out.stdin.write(render(i/FPS,i).tobytes())
        if i%90==0: print(i,N,flush=True)
    out.stdin.close(); out.wait()
    tl=[(c['a'],c['b'],c['pcs']) for c in chap]
    open('timeline2.txt','w').write(repr((tl,MAIN,TOT,ES)))
