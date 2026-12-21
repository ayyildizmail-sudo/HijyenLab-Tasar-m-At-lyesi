import numpy as np, subprocess, wave, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
os.chdir(os.path.dirname(os.path.abspath(__file__)))
W,H=1080,1920; FPS=25; SR=48000
F='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
fb=lambda s:ImageFont.truetype(F+'Bold.ttf',s); fr=lambda s:ImageFont.truetype(F+'Regular.ttf',s); fs=lambda s:ImageFont.truetype(F+'SemiBold.ttf',s)
LOGO_W=Image.open('/tmp/claude-0/s/063606834060/scratchpad/d3/promo/logo_w.png').convert('RGBA')
BRAND=os.environ.get('BRAND','')
FRD='frames_'+BRAND if BRAND else 'frames'
shots=[('s1',100,'Önce baskı.','Logonuz ambalaj filmine basılır.'),
       ('s2',112,'Her müşteriye özel rulo.','50 mikron OPP film, sizin tasarımınızla.'),
       ('s4',100,'Depoda hazır.','Baskılı rulolar dolum sırasını bekler.'),
       ('s3',125,'Sonra dolum.','Film, dolum makinesinde paketlenir.'),
       ('s5',110,'Ve koliye.','Türkiye içi kargo, yurt dışına palet.'),
       ('gercek',108,'Gerçek üretim hattımızdan.','Baskı · dolum · paketleme'),
       ('paket',90,'Ve hazır.','Logonuzla basılı, tek tek paketli.')]
XF=12; END=int(3.4*FPS)
# vignette
yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W*.75))**2+((yy-H/2)/(H*.72))**2)
VIG=np.clip(1-0.32*np.clip(r-0.35,0,1)**1.4,0,1)[...,None].astype(np.float32)
def grade(p):
    im=Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS)
    im=ImageEnhance.Color(im).enhance(0.84)
    a=np.asarray(im).astype(np.float32)*VIG
    g=np.random.default_rng().normal(0,2.2,(H,W,1)).astype(np.float32)
    return np.clip(a+g,0,255)
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
def text_layer(t1,t2,k):  # k in 0..1 visibility; animated: words rise in one by one, subtitle blurs in
    L=Image.new('RGBA',(W,H),(0,0,0,0))
    gr=np.zeros((H,W),np.float32); y0=int(H*.62)
    gr[y0:]=(np.linspace(0,1,H-y0)**0.8*215)[:,None]
    sh=Image.new('RGBA',(W,H),(6,10,28,0)); sh.putalpha(Image.fromarray((gr*min(1,k*1.5)).astype(np.uint8)))
    L=Image.alpha_composite(L,sh)
    T=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(T)
    Y=int(H*.82); f1=fb(84); x=80; words=t1.split(' ')
    for i,wd in enumerate(words):
        kw=ease(k*1.8-i*0.18); a=int(255*kw)
        d.text((x,Y+int((1-kw)*38)),wd,font=f1,fill=(255,255,255,a)); x+=d.textlength(wd+' ',font=f1)
    d.rectangle((80,Y-26,80+int(90*ease(k*1.6)),Y-20),fill=(255,255,255,int(255*ease(k*2))))
    k2=ease(k*1.6-0.35)
    S=Image.new('RGBA',(W,H),(0,0,0,0)); ds=ImageDraw.Draw(S)
    ds.text((82,Y+104),t2,font=fr(44),fill=(214,224,255,int(255*k2)))
    if k2<1: S=S.filter(ImageFilter.GaussianBlur((1-k2)*9))
    L=Image.alpha_composite(L,T); L=Image.alpha_composite(L,S)
    return L
def logo_top(k):
    L=Image.new('RGBA',(W,H),(0,0,0,0)); h=64
    gt=np.zeros((H,W),np.float32); y1=int(H*.16); gt[:y1]=(np.linspace(1,0,y1)**1.2*150)[:,None]
    sh=Image.new('RGBA',(W,H),(6,10,28,0)); sh.putalpha(Image.fromarray((gt*k).astype(np.uint8))); L=Image.alpha_composite(L,sh)
    lg=LOGO_W.resize((int(LOGO_W.width*h/LOGO_W.height),h),Image.LANCZOS)
    lg.putalpha(lg.getchannel('A').point(lambda v:int(v*.85*k))); L.paste(lg,(80,96),lg); return L
def over(a,L):
    la=np.asarray(L).astype(np.float32); al=la[...,3:]/255
    return a*(1-al)+la[...,:3]*al
def rounded(im,r=22):
    m=Image.new('L',im.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),r,fill=255); return m
def gercek_frame(j):
    bg=np.zeros((H,W,3),np.float32)
    g=np.clip(1-np.sqrt(((xx-W/2)/W)**2+((yy-H*.45)/H)**2)*1.3,0,1)[...,None]
    bg[:]=np.array([10,16,44])*(1-g)+np.array([24,40,110])*g
    L=Image.new('RGBA',(W,H),(0,0,0,0))
    cw,ch,gap=500,660,20; x0=(W-2*cw-gap)//2; y0=180
    for i in range(4):
        n=len(os.listdir(f'gercek/f{i}')); im=Image.open(f'gercek/f{i}/{min(j+1,n):04d}.png').convert('RGBA')
        k=ease((j-3*i)/10); 
        im.putalpha(rounded(im).point(lambda v:int(v*k)))
        L.paste(im,(x0+(i%2)*(cw+gap),y0+(i//2)*(ch+gap)+int(20*(1-k))),im)
    return over(bg,L)
from PIL import ImageOps
PAKET=Image.open('/tmp/claude-0/s/063606834060/scratchpad/rulo/paket_fix.jpg').convert('RGB')
PAKET=ImageEnhance.Color(PAKET).enhance(0.92)
def paket_frame(j):
    bg=np.zeros((H,W,3),np.float32)
    g=np.clip(1-np.sqrt(((xx-W/2)/W)**2+((yy-H*.45)/H)**2)*1.3,0,1)[...,None]
    bg[:]=np.array([10,16,44])*(1-g)+np.array([24,40,110])*g
    cw,ch=960,1280; z=1.0+0.07*ease(j/89)
    src=PAKET.crop((0,int(PAKET.height-PAKET.width*ch/cw),PAKET.width,PAKET.height))
    sw,sh=src.size; cw2,ch2=sw/z,sh/z; cx,cy=sw/2,sh*0.55
    t0=min(max(0,cy-ch2/2),sh-ch2); src=src.crop((int(cx-cw2/2),int(t0),int(cx+cw2/2),int(t0+ch2))).resize((cw,ch),Image.LANCZOS).convert('RGBA')
    src.putalpha(rounded(src,26)); L=Image.new('RGBA',(W,H),(0,0,0,0)); L.paste(src,((W-cw)//2,170),src)
    return over(bg,L)
def endcard(i):
    k=i/END
    bg=np.zeros((H,W,3),np.float32); 
    g=np.clip(1-np.sqrt(((xx-W/2)/W)**2+((yy-H*.45)/H)**2)*1.4,0,1)[...,None]
    bg[:]=np.array([12,20,58])*(1-g)+np.array([30,58,170])*g
    L=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(L)
    a=lambda t0:int(255*ease((i-t0)/12))
    h=150; lg=LOGO_W.resize((int(LOGO_W.width*h/LOGO_W.height),h),Image.LANCZOS)
    lg.putalpha(lg.getchannel('A').point(lambda v:int(v*a(0)/255)))
    L.paste(lg,((W-lg.width)//2,int(H*.33)-int(12*(1-a(0)/255))),lg)
    def ctext(y,s,f,col,t0):
        w=d.textlength(s,font=f); d.text(((W-w)/2,y+int(14*(1-a(t0)/255))),s,font=f,fill=col+(a(t0),))
    ctext(int(H*.33)+210,'Logonuzla basılı ıslak havlu.',fs(58),(255,255,255),8)
    ctext(int(H*.33)+300,'Baskıdan dolum ve paketlemeye, tek yerden.',fr(40),(200,214,255),14)
    ctext(int(H*.72),'WhatsApp  0542 569 98 69',fb(54),(255,255,255),20)
    ctext(int(H*.72)+80,'hijyenlab.com',fr(42),(200,214,255),24)
    return over(bg+np.random.default_rng(i).normal(0,1.6,(H,W,1)),L)
# build timeline
segs=[]; t=0
if BRAND:
    shots=[x for x in shots if x[0] not in ('gercek','paket')]+[('s6',100,'Ve hazır.','Logonuzla basılı, tek tek paketli.')]
    shots=[shots[i] for i in (0,1,2,3,4,5)]
for name,n,t1,t2 in shots: segs.append((name,t,n,t1,t2)); t+=n-XF
TOTF=t+XF+END-XF
out=sys.argv[1] if len(sys.argv)>1 else 'rulo_video_noaudio.mp4'
ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
endstart=segs[-1][1]+segs[-1][2]-XF
for f in range(TOTF):
    acc=None; wsum=0
    layers=[]
    for name,s0,n,t1,t2 in segs:
        if s0<=f<s0+n:
            j=f-s0; w=min(1,(j+1)/XF) if s0>0 else 1
            if j>n-XF and name!=segs[-1][0]: pass
            img=gercek_frame(j) if name=='gercek' else paket_frame(j) if name=='paket' else grade(f'{FRD}/{name}/{j+1:04d}.png')
            # text visibility
            k=ease((j-14)/14)*ease((n-XF-4-j)/10)
            img=over(img,text_layer(t1,t2,k)); img=over(img,logo_top(ease(j/12)*ease((n-XF-j)/8) if s0>0 or True else 1))
            layers.append((img,w))
    if f>=endstart:
        e=endcard(f-endstart); layers.append((e,min(1,(f-endstart+1)/XF)))
    fr_=layers[0][0]
    for img,w in layers[1:]: fr_=fr_*(1-w)+img*w
    ff.stdin.write(np.clip(fr_,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait()
open(f'timeline_{BRAND or "katik"}.txt','w').write(repr(([s[1]/FPS for s in segs],endstart/FPS,TOTF/FPS)))
print('frames',TOTF,TOTF/FPS)
