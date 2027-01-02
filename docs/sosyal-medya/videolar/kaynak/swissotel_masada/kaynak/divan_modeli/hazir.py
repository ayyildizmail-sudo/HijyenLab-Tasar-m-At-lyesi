# cv2 yerine numpy/PIL ile r9.py + h1.py/pkt.py karsiligi (Divan videosundaki doku)
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
def g1(a,s,ax):
    r=int(4*s+1);k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();a=np.moveaxis(a,ax,0);n=a.shape[0]
    p=np.concatenate([np.repeat(a[:1],r,0),a,np.repeat(a[-1:],r,0)]).astype('f4');m=p.shape[0]+2*r;m=2**int(np.ceil(np.log2(m)))
    F=np.fft.rfft(p,m,axis=0)*np.fft.rfft(k,m).reshape((-1,)+(1,)*(a.ndim-1));o=np.fft.irfft(F,m,axis=0)[2*r:2*r+n];return np.moveaxis(o.astype('f4'),0,ax)
def G(a,s,t=None):return g1(g1(a.astype('f4'),s,1),t or s,0)
s1=lambda v,s:g1(v[None],s,1)[0]
dil=lambda m,n:np.asarray(Image.fromarray(m.astype('u1')*255).filter(ImageFilter.MaxFilter(n)))>127
ero=lambda m,n:np.asarray(Image.fromarray(m.astype('u1')*255).filter(ImageFilter.MinFilter(n)))>127
sav=lambda p,a:Image.fromarray((np.clip(a,0,1)*255).astype('u1')).save(p)
def sav16(p,a):Image.fromarray((np.clip(a,0,1)*65535).astype('u2')).save(p)
def rulo():
    a=np.asarray(Image.open('c89.png')).astype('f4')/255;h,w=a.shape[:2]
    ust=[(40,210),(44,165),(55,130),(80,105),(200,95),(400,85),(600,73),(800,63),(1000,60),(1150,57),(1270,56),(1318,80),(1340,130),(1348,200)]
    alt=[(40,210),(42,290),(54,355),(80,380),(200,379),(400,371),(600,358),(800,346),(1000,334),(1200,316),(1300,307),(1338,262),(1348,200)]
    k=np.polyfit([200,1200],[(95+379)/2,(56.5+316)/2],1)[0];x0,x1=48,1342;X0=np.arange(x0,x1+1)
    top=np.interp(X0,*zip(*ust)).astype('f4');bot=np.interp(X0,*zip(*alt)).astype('f4')
    e=np.minimum(np.arange(len(top)),np.arange(len(top))[::-1]);f=np.clip(e/70,0,1);top=s1(top,2)*(1-f)+s1(top,14)*f;bot=s1(bot,2)*(1-f)+s1(bot,14)*f
    W,H=2600,1100;X=np.linspace(0,len(top)-1,W);T=np.interp(X,range(len(top)),top);B=np.interp(X,range(len(bot)),bot);v=np.linspace(0,1,H)[:,None]
    mx=np.repeat((X+x0)[None],H,0);my=T+(B-T)*(.018+.964*v);ix=np.clip(mx.astype(int),0,w-2);iy=np.clip(my.astype(int),0,h-2);fx=(mx-ix)[...,None];fy=(my-iy)[...,None]
    c=(a[iy,ix]*(1-fx)+a[iy,ix+1]*fx)*(1-fy)+(a[iy+1,ix]*(1-fx)+a[iy+1,ix+1]*fx)*fy
    L=c.mean(2);k_=dil((G(L,1.2)-G(L,9)<-.085),9);km=G(k_.astype('f4'),4)[...,None];print('kir',k_.sum())
    lo=G(L,55);cl=G(c,40);det=L/lo;renk=cl/cl.mean(2,keepdims=True);renk=1+(renk/renk.mean((0,1))-1)*.10
    det=1+(det-1)*2.1;d=det[...,None]*renk*np.float32([.915,.915,.908]);yum=G(d,12);d=(d*(1-km)+yum*km).clip(0,1);sav('uc/r9_renk.png',d)
    q=d.mean(2);z=G(q,1.6)-G(q,24);sav16('uc/r9_kab.png',.5+z*2.6);ppc=len(top)/13.
    cc=(T+B)/2;cc=cc-np.polyval(np.polyfit(np.arange(W),cc,1),np.arange(W))
    np.savez('uc/r9.npz',R=(B-T)/2/ppc,C=-cc/ppc);print('cap',((B-T)/ppc).max());return d
r=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def paket(us=2.0,duz=.30):
    a=np.asarray(Image.open('d.png')).astype('f4')/255;c,al=a[...,:3],a[...,3];h,W=al.shape;L=c.mean(2)
    bas=(c.max(2)-c.min(2)>.06)|(L<.62);bas[:,:int(W*.13)]=0;bas[:,int(W*.86):]=0;gen=dil(bas,9);w=((al>.9)&~gen).astype('f4')
    lo=(G(L*w,60)+1e-3)/(G(w,60)+1e-3);d=c/(lo[...,None]**duz)
    m=dil(bas,23).astype('f4')*(al>.9);mm=G(m,3)[...,None];n=d*((1-m)*(al>.9))[...,None];q=(1-m)*(al>.9);dol=((G(n,14)+.03*G(n,70))/(G(q,14)+.03*G(q,70)+1e-4)[...,None]);d=d*(1-mm)+dol*mm;gen=gen|(m>0)
    ic=ero(al>.95,11).astype('f4')[...,None];dol=(G(d*ic,5)+1e-4)/(G(ic[...,0],5)+1e-4)[...,None];d=d*ic+dol*(1-ic)
    m=1-gen.astype('f4');b=(G(L*m*al,2)+1e-4)/(G(m*al,2)+1e-4);kap=G(dil(gen,61).astype('f4'),14);b=(b-G(b,26))*G(m*(al>.95),4)*(1-.6*kap)
    sav16('uc/p_kabart.png',.5+b*2.2);sav('uc/p_alfa.png',al)
    LL=d.mean(2,keepdims=True);d=LL*.9+d*.1;d=(d/np.percentile(d,92)*.93).clip(0,1)
    lg=np.asarray(Image.open('../uc/a/on.png').convert('RGB')).astype('f4')/255;H_,W_=lg.shape[:2]
    lg=lg[int(H_*.15):int(H_*.85),int(W_*.15):int(W_*.85)];mk=(lg.min(2)<.55);y,x=np.where(mk);lg=lg[y.min()-8:y.max()+9,x.min()-8:x.max()+9];z=np.percentile(lg.reshape(-1,3),90,0);lg=np.clip(lg/z,0,1);lg=np.where(lg.min(2,keepdims=True)>.9,1,lg)
    K=3;D=np.asarray(Image.fromarray((d*255).astype('u1')).resize((W*K,h*K),Image.LANCZOS)).astype('f4')/255;gw=int(W*K*.46);gh=int(lg.shape[0]*gw/lg.shape[1]);li=np.asarray(Image.fromarray((lg*255).astype('u1')).resize((gw,gh),Image.LANCZOS)).astype('f4')/255
    y0,x0=(h*K-gh)//2,(W*K-gw)//2;D=D.copy();D[y0:y0+gh,x0:x0+gw]*=li;sav('uc/p_renk.png',D);print('logo',gw,gh,lg.shape)
    z=np.zeros((h,W),'f4');M=al>.5
    for x in range(W):
        y=np.where(M[:,x])[0]
        if len(y)>5:u=(np.arange(h)-(y[0]+y[-1])/2)/((y[-1]-y[0])/2+1);z[:,x]=np.sqrt(np.clip(1-np.abs(u)**us,0,1))
    x=np.arange(W)/W;z*=(.07+.93*r((x-.075)/.17)*r((.925-x)/.17))[None];z=G(z,16,3)*M;np.save('uc/p.npy',G(z,3));return D
A=rulo();B=paket()
m=Image.new('RGB',(1400,1150));m.paste(Image.fromarray((A*255).astype('u1')).resize((1400,592)),(0,0));m.paste(Image.fromarray((B*255).astype('u1')).resize((1400,484)),(0,620));m.save('../mon.jpg')
