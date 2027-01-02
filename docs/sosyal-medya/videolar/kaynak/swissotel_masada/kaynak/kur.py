# Filmi birlestirir: renk + buhar + yazi. kullanim: kur.py KLASOR [kare,kare]
import sys,os,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from multiprocessing import Pool
W,H=1080,1920
N1,N2,N3,HOLD=56,76,66,92
TOP=N1+N2+N3+HOLD
F='/usr/share/fonts/opentype/inter/'
def fnt(n,s): return ImageFont.truetype(F+n+'.otf',s)
ease=lambda u:(lambda v:v*v*(3-2*v))(np.clip(u,0,1))
def ham(pl,k): return np.asarray(Image.open(f'kr/p{pl}_{k:03d}.png').convert('RGB')).astype(np.float32)/255
def kazanc():
    a=ham(3,66);c=a.shape[1]/1080
    p=a[int(860*c):int(890*c),int(300*c):int(700*c)].reshape(-1,3).mean(0);return p.max()/p
G=kazanc()
def ton(a):
    L=a.mean(2,keepdims=True);sat=a.max(2,keepdims=True)-a.min(2,keepdims=True)
    w=np.clip((.20-sat)/.10,0,1)*np.clip((L-.35)/.3,0,1);x=a*(1+w*(G-1));c=np.clip(x,0,1)
    x=np.clip(x+.07*w*np.sin(c*np.pi)-.03*np.sin(c*2*np.pi),0,1)
    # paket ve rulo temiz beyaz: kahverengi/gri ton alinir, aydinlik acilir, kivrim kontrasti kalir
    L=x.mean(2,keepdims=True);sat=x.max(2,keepdims=True)-x.min(2,keepdims=True)
    q=np.clip((.17-sat)/.07,0,1)*np.clip((L-.34)/.16,0,1)
    Y=np.where(L<.89,.958-(.89-L)*1.17,.958+(L-.89)*.35)
    x=x*(1-q)+q*(Y*np.array([.994,1,1.008],np.float32)+(x-L)*.12)
    return np.clip(x,0,1),w[...,0]
def yazi(satir,y,boy,ara,renk=(255,255,255)):
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    for s,fn,b,dy in satir:
        d.text((W/2,y),s,font=fnt(fn,b),fill=255,anchor='ma');y+=dy
    return im
SB='InterDisplay-SemiBold';BO='InterDisplay-Bold'
K=[('Send us your logo.',BO,80,98),('Free design in 2 hours at most.',SB,50,104),('Logonuzu gönderin.',BO,80,98),('En geç 2 saatte ücretsiz tasarım.',SB,50,60)]
A=[('Wet towels with your logo.','InterDisplay-Bold',68,92),('Logonuza özel ıslak havlu.','InterDisplay-Bold',68,90)]
A2=[('Your guests see your logo',BO,58,66),('before the menu.',BO,58,82),('Misafiriniz menüden önce',BO,58,66),('logonuzu görsün.',BO,58,60)]
U=[('WhatsApp',SB,44,0),('+90 542 569 98 69',BO,54,0)]
def kat(im): 
    g=np.asarray(im.filter(ImageFilter.GaussianBlur(16))).astype(np.float32)/255;return np.asarray(im).astype(np.float32)/255,g
X=bool(os.environ.get('X45'))
TK,TA=kat(yazi(K,312 if X else 262,0,0)),kat(yazi(A,1190 if X else 1425,0,0))
TA2=kat(yazi(A2,1285 if X else 1335,0,0))
iu=Image.new('L',(W,H),0);du=ImageDraw.Draw(iu)
for n,(t_,f_,b_,_) in enumerate(U): du.text((430,1485+n*60),t_,font=fnt(f_,b_),fill=255,anchor='lm')
TU=kat(iu)
lg=Image.open('/tmp/claude-0/s/730220905889/scratchpad/sabah/logo-kobalt.png').convert('RGBA');lg=lg.crop(lg.getbbox());lw=250;lg=lg.resize((lw,round(lg.height*lw/lg.width)),Image.LANCZOS)
li=Image.new('L',(W,H),0);li.paste(lg.getchannel('A'),(150,1460));TL=kat(li)
yy=np.linspace(0,1,H,dtype=np.float32)[:,None]*H
def bas(x,T,a,golge=.45):
    if a<=0:return x
    m,g=T;x=x*(1-g[...,None]*golge*a);return x*(1-m[...,None]*a)+m[...,None]*a
_U={}
def ustd(j):
    if not _U: 
        xs=[];ys=[]
        for k in range(1,N3+1,3):
            a=ham(3,k);h,w=a.shape[:2];o=a[:,int(w*.42):int(w*.58)];L=o.mean(2);sa=o.max(2)-o.min(2)
            r=((L>.42)&(sa<.12)).mean(1);o=[y for y in range(int(h*.2),h-20) if r[y:y+20].min()>.8]
            if o: xs.append(k-1);ys.append(o[0]*H/h)
        ys=np.array(ys);_U['p']=np.polyfit(xs,ys,4);_U['d']=(xs,ys)
    return np.polyval(_U['p'],min(j,N3-1))
def kare(i):
    if i<N1: pl,k,z=1,i+1,1
    elif i<N1+N2: pl,k,z=2,i-N1+1,1
    else:
        j=i-N1-N2;pl,k=3,min(j+1,N3);u=max(0,j-N3+14)/(HOLD+14);z=1+.045*u*u*(3-2*u) if u<1 else 1.045
    x,w=ton(ham(pl,k))
    im=Image.fromarray((x*255+.5).astype('uint8'))
    h=w.shape
    cx,cy=W/2,1000
    box=(0,0,im.width,im.height)
    s=im.width/W
    b=((cx-cx/z)*s,(cy-cy/z)*s,(cx+(W-cx)/z)*s,(cy+(H-cy)/z)*s)
    im=im.resize((W,H),Image.LANCZOS,box=b).filter(ImageFilter.UnsharpMask(1.2,45,2))
    x=np.asarray(im).astype(np.float32)/255
    if pl==3:
        # beyaz nesneler (paket+havlu) maskesi; logo delikleri kapatilir
        m=Image.fromarray((np.clip(w,0,1)*255).astype('uint8')).resize((W,H),Image.BILINEAR,box=b).resize((270,480))
        m=m.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(17))
        ma=np.asarray(m).astype(np.float32)/255;ma[:140]=0
        sat=np.where(ma.mean(1)>.35)[0];ust=sat.min()*4 if len(sat) else 800;alt=sat.max()*4 if len(sat) else 1250
        m=Image.fromarray((ma*255).astype('uint8')).filter(ImageFilter.GaussianBlur(4)).resize((W,H),Image.BICUBIC)
        ma=np.asarray(m).astype(np.float32)/255
        sk=sorted(os.listdir('son/b'));st=Image.open('son/b/'+sk[min(int(j*.94),len(sk)-1)]).convert('L')
        gw=1180;gh=900;tab=int(ustd(j)+190)
        t=Image.new('L',(W,H),0);t.paste(st.resize((gw,gh),Image.BICUBIC),((W-gw)//2-20,tab-gh))
        t=np.asarray(t).astype(np.float32)/255
        gb=np.asarray(Image.fromarray((t*255).astype('uint8')).resize((270,480)).filter(ImageFilter.GaussianBlur(22)).resize((W,H),Image.BICUBIC)).astype(np.float32)/255
        t=np.clip(t*.55+(t-gb)*3.2,0,1)*1.45*(1-.92*ma)*ease(j/30)
        t*=1-.55*ease((720-0-yy)/260)   # yazinin arkasinda azalir
        x=1-(1-x)*(1-np.clip(t,0,.6)[...,None]*np.array([1,.985,.96],np.float32))
        a=ease((j-46)/14)
        gr=a*.42*ease((yy-150)/120)*ease((790-yy)/200);x=x*(1-gr[...,None])
        x=bas(x,TK,a);b2=ease((j-76)/14);x=bas(x,TL,b2);x=bas(x,TU,b2)
    if pl==1: x=bas(x,TA,1-ease((i-N1+5)/5))
    if pl==2: q=i-N1;x=bas(x,TA2,ease((q-3)/9)*(1-ease((q-N2+7)/7)))
    return x
def tam(i):
    x=kare(i)
    for s in():  # keskin gecis, vurusta
        if s-0<=i<s+5:
            o=kare(s-1);a=ease((i-s+1)/6);x=o*(1-a)+x*a
    return Image.fromarray((np.clip(x,0,1)*255+.5).astype('uint8'))
def kes(im,i):
    if not X:return im
    o=110 if i<N1 else 265
    return im.crop((0,o,W,o+1350))
def yap(a): i,kl=a;kes(tam(i),i).save(f'{kl}/{i:04d}.jpg',quality=96,subsampling=0);return i
if __name__=='__main__':
    kl=sys.argv[1];os.makedirs(kl,exist_ok=True)
    l=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 else range(TOP)
    with Pool(4) as p:
        for i in p.imap_unordered(yap,[(i,kl) for i in l]):pass
    print('tamam',TOP,TOP/24)
