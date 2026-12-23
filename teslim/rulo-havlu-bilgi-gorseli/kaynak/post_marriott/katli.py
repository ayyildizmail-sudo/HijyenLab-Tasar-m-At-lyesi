"""Katli havlu: ust yuzu, acik havlunun GERCEK bir paneli (ayni kumas, ayni olcek). Acik: 1831 px = 20 cm."""
import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s)
a=cv2.imread('../k20/havlu20_acik.png',-1).astype('f4')
# acik havlu 20x25 oranina
a=cv2.resize(a,(1831,int(1831*1.25)),interpolation=cv2.INTER_AREA).clip(0,255); h,w=a.shape[:2]; ky=h/2458
yy,xx=np.mgrid[0:h,0:w].astype('f4')
# akordeon kat: her panel hafifce egik durur, isik farki
f=np.array([0,440,980,1541,2108,2458])*ky; sh=np.zeros(h,'f4')
for i in range(5):
    m=(np.arange(h)>=f[i])&(np.arange(h)<f[i+1]+1); t=(np.arange(h)[m]-f[i])/(f[i+1]-f[i]); sh[m]=(.022 if i%2 else -.022)*np.cos(t*np.pi)*(-1 if i%2 else 1)-.010*(i%2)
sh=G(sh.reshape(1,-1),5)[0]; r=np.random.default_rng(8); dal=cv2.resize(G(r.normal(0,1,(60,46)),4.5),(w,h),interpolation=3); dal/=dal.std()
b=a.copy(); b[...,:3]=a[...,:3]*(1+sh[:,None,None]+dal[...,None]*.009)
# kenar: kumas gibi cok hafif dalgali
def dalga(o,g,seed):
    H,W=o.shape[:2]; r=np.random.default_rng(seed); q=lambda n,s:(lambda v:v/max(v.std(),1e-6))(G(r.normal(0,1,(1,n)),s)[0])
    Y,X=np.mgrid[0:H,0:W].astype('f4'); d=90
    dx=(q(H,60)*g)[:,None]*np.clip(1-X/d,0,1)+(q(H,60)*g)[:,None]*np.clip(1-(W-1-X)/d,0,1); dy=(q(W,60)*g)[None]*np.clip(1-Y/d,0,1)+(q(W,60)*g)[None]*np.clip(1-(H-1-Y)/d,0,1)
    return cv2.remap(o,np.float32(X+dx),np.float32(Y+dy),1,borderMode=0)
P=30; b=dalga(cv2.copyMakeBorder(b,P,P,P,P,0),4,4); cv2.imwrite('acik.png',b.clip(0,255).astype('u1'))
# katli: panel (20 cm'nin yarisi x panel eni), 90 derece dondurulur
p=cv2.imread('../k20/havlu20_acik.png',-1)[988:1532,8:912,:3].astype('f4'); alt=cv2.imread('../k20/havlu20_acik.png',-1)[448:972,8:912,:3].astype('f4')
p=cv2.rotate(p,cv2.ROTATE_90_CLOCKWISE); alt=cv2.resize(cv2.rotate(alt,cv2.ROTATE_90_CLOCKWISE),(p.shape[1],p.shape[0])); H,W=p.shape[:2]; M=60; hh,ww=H+2*M,W+2*M
o=np.zeros((hh,ww,3),'f4'); A=np.zeros((hh,ww),'f4'); Y,X=np.mgrid[0:hh,0:ww].astype('f4'); r=np.random.default_rng(2); wv=lambda n,s,g:(lambda v:v/max(v.std(),1e-6)*g)(G(r.normal(0,1,(1,n)),s)[0])
def kat(img,l,t,rr,bb,g,golge,kiv):
    global o,A
    L=l+wv(hh,70,g)+(Y[:,0]-hh/2)*kiv; R_=rr+wv(hh,70,g)+(Y[:,0]-hh/2)*kiv; Tt=t+wv(ww,70,g); Bb=bb+wv(ww,70,g)
    d=np.minimum(np.minimum(X-L[:,None],R_[:,None]-X),np.minimum(Y-Tt[None],Bb[None]-Y)); al=np.clip(d+.5,0,1)
    if golge: s=np.roll(G(al,7),(5,4),(0,1)); o*=(1-.24*s*(A>0))[...,None]; s=np.roll(G(al,2),(2,1),(0,1)); o*=(1-.16*s*(A>0))[...,None]
    im=cv2.remap(img,np.clip(X-M,0,W-1),np.clip(Y-M,0,H-1),1)
    ic=np.clip(d,0,None); im=im*(1-.12*np.exp(-ic/5)+.028*np.exp(-((ic-13)/8)**2)-.015*np.exp(-ic/60))[...,None]     # kat donusu yuvarlak
    o=o*(1-al[...,None])+im*al[...,None]; A=np.maximum(A,al)
kat(alt,M+9,M+5,M+W+7,M+H+34,2.2,0,.004); kat(alt[::-1].copy(),M+3,M+3,M+W+4,M+H+17,2.2,1,-.003); kat(p,M,M,M+W,M+H,2.4,1,.002)
iz=np.exp(-((X-(M+W*.43)-(Y-hh/2)*.004)/2.6)**2)*.045*(Y<M+H)*(Y>M); iz2=np.exp(-((X-(M+W*.43)-7-(Y-hh/2)*.004)/3.2)**2)*.02*(Y<M+H)*(Y>M); o*=(1-iz+iz2)[...,None]
d2=cv2.resize(G(r.normal(0,1,(50,34)),4),(ww,hh),interpolation=3); o*=(1+d2/d2.std()*.010)[...,None]
cv2.imwrite('katli.png',np.dstack([o,G(A,.7)*255]).clip(0,255).astype('u1')); print(b.shape,o.shape)
