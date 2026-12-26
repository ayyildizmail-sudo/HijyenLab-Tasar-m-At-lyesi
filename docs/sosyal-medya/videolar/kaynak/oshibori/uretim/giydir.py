# Gerçek rulo fotoğrafını kumaşın dış yüzüne giydirir + oturma kareleri (m_00..m_15)
import cv2,numpy as np
from math import pi
try:
    from scipy.interpolate import RBFInterpolator
    def tps(a,b):
        r=RBFInterpolator(a,b,kernel='thin_plate_spline');return lambda q:r(q)
except ImportError:
    def tps(a,b):
        U=lambda d:np.where(d>0,d*d*np.log(np.maximum(d,1e-9)),0);n=len(a);K=U(np.linalg.norm(a[:,None]-a[None],axis=2));P=np.c_[np.ones(n),a];M=np.zeros((n+3,n+3));M[:n,:n]=K;M[:n,n:]=P;M[n:,:n]=P.T;w=np.linalg.solve(M,np.r_[b,np.zeros((3,2))])
        def g(q):
            o=np.empty((len(q),2))
            for i in range(0,len(q),60000):
                z=q[i:i+60000];o[i:i+60000]=U(np.linalg.norm(z[:,None]-a[None],axis=2))@w[:n]+np.c_[np.ones(len(z)),z]@w[n:]
            return o
        return g
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
FL=[(98,842),(975,842),(98,1089),(977,1089),(86,960),(986,960),(222,842),(305,818),(830,818),(900,842),(345,845),(400,875),(455,920),(500,958),(560,1008),(610,1031),(650,1010),(700,955),(750,900),(780,868),(802,850),(560,818),(300,1089),(560,1089),(780,1089),(200,1089),(430,1089),(620,1089),(690,1089),(880,1089),(200,1066),(400,1066),(610,1066),(800,1066)]
PH=[(98,842),(971,838),(98,1099),(976,1099),(97,960),(981,960),(245,842),(320,819),(800,819),(852,839),(375,842),(410,868),(447,902),(500,935),(555,980),(608,1012),(640,988),(675,940),(700,903),(730,870),(755,846),(560,827),(300,1099),(560,1099),(780,1099),(200,1099),(430,1099),(620,1099),(690,1099),(880,1099),(200,1072),(400,1072),(610,1070),(800,1072)]
FL=np.array(FL,float);PH=np.array(PH,float)
ph=cv2.imread('sonfoto.png',-1).astype('f4');al=ph[...,3:]/255
# saydam kenarı doldur (kenar rengi taşmasın)
rgb=ph[...,:3]*al;d=al.copy()
for s in(2,5,12,30,80):
    n=G(rgb,s);w=G(d[...,0],s)[...,None];f=n/np.maximum(w,1e-4);k=(d>.98);rgb=np.where(k,rgb,np.where(w>.02,f*(1-d)+rgb,rgb));d=np.where(k,d,np.where(w>.02,1.,d))
Y,X=np.mgrid[760:1150,0:1080];q=np.c_[X.ravel(),Y.ravel()].astype(float)
for i in range(16):
    v=i/15;v=v*v*(3-2*v);a=1-v;m=tps(PH+(FL-PH)*a,PH)(q).astype('f4').reshape(390,1080,2) if a>1e-6 else np.dstack([X,Y]).astype('f4')
    c=cv2.remap(np.dstack([rgb,ph[...,3]]),m[...,0],m[...,1],cv2.INTER_CUBIC,borderValue=0);cv2.imwrite(f'm_{i:02d}.png',np.clip(c,0,255).astype('u1'))
# --- kumaş noktası → son pozdaki ekran pikseli
W=848;L=2*W*24.5/22.5;RL=146;R0=26;P=pi*(RL*RL-R0*R0)/L;TH=15;D=5200;ALFA=2.62;cy=L+ALFA*RL;s=cy;OW,OH=2036,2216;UST=1250
yy,xx=np.mgrid[:UST,OW//2-30:OW].astype('f8');u=-1.5*W+(xx+.5)/OW*2*W;vv=(1-(yy+.5)/OH)*L
x,y,h=u.copy(),vv.copy(),np.zeros_like(u)
def kose(x,y,h,sg,CA,SA):
    q=sg*(x-70)*CA+(y-L)*SA;k=q>0;ro=TH*1.45;nx=sg*CA;e=ro-h;lim=ro*pi;th=np.clip(q/ro,0,pi);uu=np.maximum(q-lim,0);a=e*np.sin(th)-uu;z=ro-e*np.cos(th)
    return np.where(k,x-nx*q+nx*a,x),np.where(k,y-SA*q+SA*a,y),np.where(k,z,h)
x,y,h=kose(x,y,h,1,.809,.588);x,y,h=kose(x,y,h,-1,.707,.707)
Rr=lambda s:np.sqrt(R0*R0+np.clip(s,0,L)*P/pi);R=Rr(s);r0=Rr(y);tw=2*pi/P*(R-r0);r=r0+(np.maximum(r0,R-24*tw/6.283)-r0);th=tw+(s-L)/RL;Q=np.maximum(4,r-h*.55)
yw=s-Q*np.sin(th);zw=R-Q*np.cos(th);k=D/(D-zw);sx=540+x*k-.5;sy=960-(yw-cy)*k-.5
uv=np.fromfile('sonuv.f32','f4').reshape(1920,1080,4)[::-1].copy()
b=cv2.remap(uv[...,:2],sx.astype('f4'),sy.astype('f4'),cv2.INTER_NEAREST,borderValue=(-9,-9));err=np.hypot((b[...,0]-(xx+.5)/OW)*OW,(b[...,1]-(1-(yy+.5)/OH))*OH);gor=(err<14).astype('f4');print('görünür doku pikseli',int(gor.sum()))
gor=cv2.morphologyEx(gor,cv2.MORPH_CLOSE,np.ones((9,9)));yum=np.clip(G(cv2.dilate(gor,np.ones((5,5))),1.5),0,1)
m=tps(FL,PH);ad=np.stack([sx,sy],-1);idx=yum>.001;pm=np.zeros(sx.shape+(2,),'f4');pm[idx]=m(ad[idx])
bak=cv2.remap(rgb,pm[...,0],pm[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
# eğimden gerilen yerlerde fotoğraf yerine kendi ilmek dokumuz (renk/gölge yine fotoğraftan)
ge=np.abs(np.gradient(pm[...,1],axis=0));ge=np.where(gor>0,ge,0);ge=G(ge.astype('f4'),4)/np.maximum(G(gor,4),.05);iyi=np.clip((ge-.30)/.22,0,1);iyi=iyi*iyi*(3-2*iyi);iyi=G(cv2.erode(iyi.astype('f4'),np.ones((13,13))),4)
# düz ışıkta aynı ilmekler (fotoğrafın gölgesi çıkarılmış hâli)
g=rgb.mean(2);hp=g-G(g,5);koyu=np.clip((G(g,12)-G(g,2)-5)/7,0,1);hp=hp*(1-G(koyu,3));sd=np.sqrt(G(hp*hp,22));det=cv2.remap(np.clip(hp/(sd+4.5)*1.45,-1.7,2.2),pm[...,0],pm[...,1],cv2.INTER_CUBIC)
D2=cv2.imread('d_renk.jpg').astype('f4');T2=cv2.imread('d_ilmek.png',-1).astype('f4');OF=OW//2-30
# arka yüzün sağ yarısında ilmek uca kadar (rulo fotoğrafındaki gibi); üst köşelerde düz bant kalır
A=D2.copy();yk,xk=np.mgrid[:OH,:OW].astype('f4');g1=np.clip((yk-650)/120,0,1)*np.clip((xk-1500)/80,0,1)*np.clip((OW-22-xk)/6,0,1);A=A*(1-g1[...,None])+T2[...,None]*g1[...,None]
um=np.zeros((OH,OW),'f4');um[:UST,OF:]=yum;um=np.clip(cv2.resize(G(cv2.resize(um,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),55),(OW,OH))*2.2,0,1)
for _s in(1,):
    lf=G(A,10);A=lf+(A-lf)*(1-.42*um[...,None])
bb=A[:UST,OF:].copy();KON=20;kw=cv2.remap(np.clip(G(cv2.dilate(koyu,np.ones((9,9))),4)*2,0,1).astype('f4'),pm[...,0],pm[...,1],cv2.INTER_LINEAR);ym=G((cv2.erode(gor,np.ones((25,25)))*(1-kw)).astype('f4'),9)*iyi;dz=(234+det*KON)[...,None]*np.array([.990,.996,1],'f4');A[:UST,OF:]=bb*(1-ym[...,None])+dz*ym[...,None]
cv2.imwrite('d2_renk.jpg',np.clip(A,0,255).astype('u1'),[1,96])
B=np.zeros((OH,OW,4),'f4');B[...,:3]=A;
c=cv2.erode(gor,np.ones((3,3)));lo=bak.copy();lo=G(bak*c[...,None],5)/np.maximum(G(c,5),1e-3)[...,None];dd=np.clip(G(c,5)*4,0,1)[...,None]
for s2 in(20,60,160):
    n=G(bak*c[...,None],s2);w2=np.maximum(G(c,s2),1e-3)[...,None];lo=lo*dd+(n/w2)*(1-dd);dd=np.maximum(dd,np.clip(w2*4,0,1))
lm=lo.mean(2,keepdims=True);ust=np.clip((1010-sy)/40,0,1)[...,None].astype('f4');tb=np.maximum(lm,222+(lm-222)*.35)*ust+lm*(1-ust);lo=np.where(iyi[...,None]<1,tb*np.array([1.0,.998,.996],'f4')*(1-iyi[...,None])+lo*iyi[...,None],lo)
kd=np.clip((248-lo.mean(2))/45,.35,1.0)[...,None];ql=lo+(bb-G(bb,14))*kd
i3=iyi[...,None];ge2=np.clip(G(cv2.dilate(gor,np.ones((41,41))),18)*1.3,0,1);ge2=np.maximum(ge2,yum)
B[:UST,OF:,:3]=bak*i3*yum[...,None]+ql*(1-i3*yum[...,None]);B[:UST,OF:,3]=ge2*255;cv2.imwrite('d2_foto.png',np.clip(B,0,255).astype('u1'))
hh=G((A.mean(2)-234)/20,1.4);gx=cv2.Sobel(hh,5,1,0,ksize=3)/8*2.2;gy=cv2.Sobel(hh,5,0,1,ksize=3)/8*2.2;nz=1/np.sqrt(1+gx*gx+gy*gy);cv2.imwrite('d2_normal.png',(np.dstack([nz*.5+.5,gy*nz*.5+.5,-gx*nz*.5+.5])*255).astype('u1'))
