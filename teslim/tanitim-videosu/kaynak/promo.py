import cv2, numpy as np, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
cv2.setNumThreads(4)
W,H,FPS=1080,1920,30
F='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
fB=lambda n:ImageFont.truetype(F+'Bold.ttf',n); fS=lambda n:ImageFont.truetype(F+'SemiBold.ttf',n); fR=lambda n:ImageFont.truetype(F+'Regular.ttf',n)

def bez(x1,y1,x2,y2):
    def f(t):
        t=min(max(t,0),1); lo,hi=0.,1.
        for _ in range(40):
            m=(lo+hi)/2; bx=3*x1*m*(1-m)**2+3*x2*m*m*(1-m)+m**3
            lo,hi=(m,hi) if bx<t else (lo,m)
        m=(lo+hi)/2; return 3*y1*m*(1-m)**2+3*y2*m*m*(1-m)+m**3
    return f
EO=bez(.23,1,.32,1); EIO=bez(.77,0,.175,1)
cl=lambda x:min(max(x,0.),1.)

# ---- source frames
cap=cv2.VideoCapture('src.mp4'); SRC=[]
while True:
    ok,fr=cap.read()
    if not ok: break
    SRC.append(fr)
NS=len(SRC)
def src_frame(t):
    i=min(max(int(round(t*30)),0),NS-1); return SRC[i]

# segments: (src_start, src_end, speed, caption)
SEG=[(0.6,5.6,1.25,'Tekli, hijyenik ambalaj'),
     (9.6,17.0,1.0,'Paketi misafir kendisi açar'),
     (17.0,20.6,1.0,'İnce, yumuşak rulo'),
     (22.4,27.0,1.0,'Dokunmamış kumaş · 25×30 cm'),
     (28.5,36.8,1.3,'Tek kullanımlık, ferah temizlik')]
XF=0.3  # crossfade
tl=[]; t=0
for s,e,sp,c in SEG:
    d=(e-s)/sp; tl.append((t,t+d,s,sp,c)); t+=d-XF
MAIN=t+XF
END=5.2; TOT=MAIN-0.6+END  # endcard overlaps 0.6s
print('main',MAIN,'total',TOT)

def up(fr):
    im=cv2.resize(fr,(W,H),interpolation=cv2.INTER_LANCZOS4)
    bl=cv2.GaussianBlur(im,(0,0),1.6); im=cv2.addWeighted(im,1.45,bl,-.45,0)
    return im

def footage(t):
    acc=None; wsum=0
    for a,b,s,sp,c in tl:
        if a-1e-6<=t<b:
            w=1.0
            if t<a+XF and a>0: w=EIO((t-a)/XF)
            fr=src_frame(s+(t-a)*sp).astype(np.float32)
            acc=fr*w if acc is None else acc+fr*w; wsum+=w
    if acc is None: fr=src_frame(SEG[-1][1])
    else: fr=(acc/wsum)
    fr=np.clip(fr,0,255).astype(np.uint8)
    im=up(fr).astype(np.float32)
    # gentle grade: warm, slight contrast
    im=(im-128)*1.06+128; im[...,2]*=1.03; im[...,0]*=.98
    return np.clip(im,0,255)

# ---- overlays
def rgba_text(text,font,fill,shadow=True):
    d=ImageDraw.Draw(Image.new('L',(1,1))); b=d.textbbox((0,0),text,font=font)
    w,h=b[2]-b[0]+60,b[3]-b[1]+60
    im=Image.new('RGBA',(w,h),(0,0,0,0)); dd=ImageDraw.Draw(im)
    if shadow:
        sh=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(sh).text((30-b[0],34-b[1]),text,font=font,fill=(0,10,40,150))
        im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(8)))
        dd=ImageDraw.Draw(im)
    dd.text((30-b[0],30-b[1]),text,font=font,fill=fill)
    a=np.array(im).astype(np.float32)/255; return a

def comp(base,ov,x,y,alpha=1.0):
    h,w=ov.shape[:2]; x,y=int(x),int(y)
    x0,y0=max(x,0),max(y,0); x1,y1=min(x+w,W),min(y+h,H)
    if x1<=x0 or y1<=y0: return
    o=ov[y0-y:y1-y,x0-x:x1-x]; a=o[...,3:4]*alpha
    rgb=o[...,:3][...,::-1]*255
    base[y0:y1,x0:x1]=base[y0:y1,x0:x1]*(1-a)+rgb*a

CAP=[rgba_text(c,fB(74),(255,255,255,255)) for *_,c in tl]
ACC=np.zeros((10,10,4),np.float32)
# bottom gradient
gy=np.linspace(0,1,H)[:,None,None]; GRAD=np.clip((gy-.68)/.32,0,1)**1.6*.55

LOGO=np.array(Image.open('logo_w.png').convert('RGBA')).astype(np.float32)/255
def logo_sized(w):
    h=int(LOGO.shape[0]*w/LOGO.shape[1]); return cv2.resize(LOGO,(w,h),interpolation=cv2.INTER_AREA)
LS=logo_sized(230)
LSsh=LS.copy(); LSsh[...,:3]=0; LSsh[...,3]=cv2.GaussianBlur(LS[...,3],(0,0),6)*.45

def ice_bar(w,h,alpha):
    a=np.zeros((h,w,4),np.float32); a[...,0]=0xc9/255;a[...,1]=0xf0/255;a[...,2]=1;a[...,3]=1; return a

def main_frame(t):
    im=footage(t)
    im=im*(1-GRAD)+np.array([40,10,0],np.float32)*GRAD*0  # darken bottom
    im=im*(1-GRAD)
    # small logo top-left
    la=EO(cl((t-.4)/.8))
    comp(im,LSsh,60,82,la); comp(im,LS,56,76,la)
    # captions
    for k,(a,b,s,sp,c) in enumerate(tl):
        if a<=t<b:
            st=a+(0.15 if k==0 else XF); en=b-(0.05 if k<len(tl)-1 else 0.6)
            p_in=EO(cl((t-st)/.55)); p_out=cl((t-(en-.35))/.35)
            al=p_in*(1-p_out)
            if al<=0: continue
            ov=CAP[k]; y=H-300+40*(1-p_in)-ov.shape[0]/2
            # accent bar
            bw=int(90*p_in);
            if bw>2:
                y0=int(H-300-ov.shape[0]/2-6)
                im[y0:y0+6,80:80+bw]=im[y0:y0+6,80:80+bw]*(1-al)+np.array([255,240,201],np.float32)*al
            comp(im,ov,80-30,y+14,al)
    return im

# ---- end card
def endcard_bg(t):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    cx,cy=W/2,H*.42
    r=np.sqrt((xx-cx)**2+(yy-cy)**2)/1300
    cob=np.array([0xc4,0x38,0x16],np.float32); nav=np.array([0x86,0x22,0x0b],np.float32)
    g=np.clip(r,0,1)[...,None]
    return cob*(1-g)+nav*g
BG=endcard_bg(0)
rng=np.random.default_rng(3); PART=[(rng.uniform(0,W),rng.uniform(0,H),rng.uniform(2,6),rng.uniform(.2,.6),rng.uniform(0,6.28)) for _ in range(26)]
LB=logo_sized(640)
T1=rgba_text('Hijyenik. Tek kullanımlık.',fB(70),(255,255,255,255),False)
T2=rgba_text('Logonuza özel ıslak havlu.',fR(54),(201,240,255,255),False)
def pill(text):
    f=fS(50); d=ImageDraw.Draw(Image.new('L',(1,1))); b=d.textbbox((0,0),text,font=f)
    w,h=b[2]-b[0]+120,104
    im=Image.new('RGBA',(w+40,h+40),(0,0,0,0)); sh=Image.new('RGBA',im.size,(0,0,0,0))
    ImageDraw.Draw(sh).rounded_rectangle((20,28,20+w,28+h),radius=52,fill=(0,10,50,120)); im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(10)))
    d=ImageDraw.Draw(im); d.rounded_rectangle((20,20,20+w,20+h),radius=52,fill=(255,255,255,255))
    d.text((20+w/2,20+h/2),text,font=f,fill=(0x16,0x38,0xc4,255),anchor='mm')
    return np.array(im).astype(np.float32)/255
PILL=pill('WhatsApp  0542 569 98 69')
T3=rgba_text('hijyenlab',fR(1),(255,255,255,0),False)

def end_frame(te,under):
    # circle reveal over last footage frame
    rv=EIO(cl(te/.75))
    yy,xx=np.ogrid[0:H,0:W]; R=np.sqrt((xx-W/2)**2+(yy-H*.42)**2)
    rad=rv*2300
    m=np.clip((rad-R)/40,0,1)[...,None].astype(np.float32)
    bg=BG.copy()
    # soft bokeh particles
    lay=np.zeros((H,W),np.float32)
    for x,y,s,sp,ph in PART:
        yy2=(y-te*sp*60)%H; xx2=x+np.sin(te*.8+ph)*12
        cv2.circle(lay,(int(xx2),int(yy2)),int(s*3.2),.10+.08*np.sin(te*2+ph),-1,cv2.LINE_AA)
    lay=cv2.GaussianBlur(lay,(0,0),5)[...,None]
    bg=bg*(1-lay)+np.array([255,240,201],np.float32)*lay
    im=under*(1-m)+bg*m
    # logo
    pl=EO(cl((te-.55)/.9));
    if pl>0:
        sc=.86+.14*pl; L=cv2.resize(LB,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA)
        # light sweep
        sw=te-1.5
        if 0<sw<1.0:
            h,w=L.shape[:2]; xs=np.arange(w)[None,:]; ys=np.arange(h)[:,None]
            pos=-200+sw*(w+400); band=np.exp(-((xs+ys*.4-pos)/60)**2)
            L=L.copy(); L[...,:3]=np.clip(L[...,:3]+band[...,None]*0,0,1); L[...,3]=L[...,3]*(1)
            glow=np.zeros_like(L); glow[...,:3]=1; glow[...,3]=L[...,3]*band*.0
        comp(im,L,W/2-L.shape[1]/2,H*.40-L.shape[0]/2-30*(1-pl),pl)
    p1=EO(cl((te-1.25)/.7)); comp(im,T1,W/2-T1.shape[1]/2,H*.40+230+30*(1-p1),p1)
    p2=EO(cl((te-1.55)/.7)); comp(im,T2,W/2-T2.shape[1]/2,H*.40+330+30*(1-p2),p2)
    p3=EO(cl((te-2.0)/.7)); comp(im,PILL,W/2-PILL.shape[1]/2,H*.40+500+40*(1-p3),p3)
    return im

out=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
    '-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','video_noaudio.mp4'],stdin=subprocess.PIPE)
N=int(round(TOT*FPS)); ES=MAIN-0.6
for i in range(N):
    t=i/FPS
    if t<ES: im=main_frame(t)
    else:
        under=main_frame(min(t,MAIN-1/FPS)) if t<MAIN else main_frame(MAIN-1/FPS)
        im=end_frame(t-ES,under)
    # fade in from black at start
    if t<.35: im=im*EO(t/.35)
    out.stdin.write(np.clip(im,0,255).astype(np.uint8).tobytes())
    if i%60==0: print(i,N,flush=True)
out.stdin.close(); out.wait()
open('timeline.txt','w').write(repr((tl,MAIN,TOT,ES)))
