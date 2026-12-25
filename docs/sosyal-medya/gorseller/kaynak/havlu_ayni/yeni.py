import cv2,numpy as np,glob
exec(open('film.py').read().split("for n,p in dict(")[0])
P=[cv2.imread(f,-1).astype('f4') for f in glob.glob('mus/*/katli_*.png') if 'marriott' not in f]
bl=np.max([p[...,:3] for p in P],0); A0=P[0][...,3]; Rr=r[...,None]
def isik(c): return c*(1+.62*np.minimum(Rr,0))+np.maximum(Rr,0)*170
def yaz(ad,c): cv2.imwrite(ad,np.dstack([isik(c),A0])[1:-1,1:-1].clip(0,254).astype('u1'))
def koy(a,col,w,cx,cy):   # alfa+renk -> paket boyu
    k=w/a.shape[1]; sz=(w,round(a.shape[0]*k)); a=cv2.resize(a,sz,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,1); col=cv2.resize(col,sz) if isinstance(col,np.ndarray) and col.ndim==3 else col
    Am=np.zeros((H,W,1),'f4'); C=np.zeros((H,W,3),'f4'); x,y=round(cx-w/2),round(cy-sz[1]/2); Am[y:y+sz[1],x:x+w,0]=a; C[y:y+sz[1],x:x+w]=col; return Am,C
def kirp(a): ys,xs=np.where(a>.15); return slice(max(ys.min()-3,0),ys.max()+4),slice(max(xs.min()-3,0),xs.max()+4)
# BOTAS
t=cv2.imread('bo/tan.jpg').astype('f4')[70:385,250:510]; t=cv2.resize(t,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC); g_=t[...,:2].mean(2); bg=G(cv2.dilate(g_,np.ones((75,75))),25); a=np.clip((1-g_/bg-.10)/.52,0,1); a=np.clip((G(a,1.8)-.42)*2.4+.5,0,1); s_=kirp(a)
Am,C=koy(a[s_],(26,14,216),270,650,350); yaz('g_botas.png',bl*(1-Am)+C*Am*(bl/250))
# Hurrem Sultan Hamami: resmi arma + resmi yazi
L=1-cv2.imread('hsl.png',0).astype('f4')/255; ar=L[:800]; ya=cv2.rotate(L[900:],cv2.ROTATE_90_COUNTERCLOCKWISE); ar=ar[kirp(ar)]; ya=ya[kirp(ya)]
A1,_=koy(ar,(0,0,0),330,650,310); A2,_=koy(cv2.dilate(ya,np.ones((5,5))),(0,0,0),640,650,495); Am=np.clip(A1+A2,0,1)
film=np.float32([92,84,18]); sh=(bl/np.median(bl[A0>250]))
c=film*np.clip(1+(sh-1)*2.2,.45,1.3); c=c*(1-Am)+np.float32([244,247,248])*Am
o=c*(1+1.0*np.minimum(Rr,0))+np.maximum(Rr,0)*np.float32([330,330,300]); cv2.imwrite('g_hurrem.png',np.dstack([o,A0])[1:-1,1:-1].clip(0,254).astype('u1'))
yaz('g_akbank.png',cv2.imread('mus/musteriler_20x25/katli_20x25_akbank.png',-1).astype('f4')[...,:3])
