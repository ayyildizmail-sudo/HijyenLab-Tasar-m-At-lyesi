"""Ortak motor: gercek foto parcalari, tepeden kamera, yumusak golge, yazi. 1080x1920 30fps."""
import cv2,numpy as np,sys,os,json
cv2.setNumThreads(1); W,H,FPS=1080,1920,30; V='/tmp/claude-0/s/063606834060/scratchpad/bilgi/v4/'
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s) if s>.2 else np.float32(z)
kl=lambda t:min(max(t,0.),1.); e5=lambda t:(lambda t:t*t*t*(t*(6*t-15)+10))(kl(t)); eo=lambda t:1-(1-kl(t))**4
def eb(t,c=1.25): t=kl(t)-1; return 1+(c+1)*t**3+c*t*t     # hafif geri yaylanma
def key(t,ks):
    for (a,u),(b,v) in zip(ks,ks[1:]):
        if t<=b: return u+(v-u)*e5((t-a)/(b-a))
    return ks[-1][1]
sx=np.linspace(0,1,W,dtype='f4')[None]; sy=np.linspace(0,1,H,dtype='f4')[:,None]; ISIK=1.07-.17*np.hypot(sx-.28,sy-.22)
_r=np.random.default_rng(5); GR=G(_r.normal(0,1,(H,W)),1.0)*3+cv2.resize(G(_r.normal(0,1,(H//4,W//4)),6),(W,H))*9
class Parca:
    """en: dunya genisligi (px)"""
    def __init__(s,im,en,ton=True):
        im=cv2.imread(im,-1) if isinstance(im,str) else im; im=im.astype('f4').copy()
        if ton: im[...,:3]*=np.float32([.955,.985,1])
        im[...,:3]*=im[...,3:]/255; im=cv2.copyMakeBorder(im,4,4,4,4,0); s.k=en/(im.shape[1]-8); s.L=[(im,s.k)]
        while s.L[-1][0].shape[1]>90: a,k=s.L[-1]; f=.75; b=cv2.resize(a,(round(a.shape[1]*f),round(a.shape[0]*f)),interpolation=cv2.INTER_AREA); s.L.append((b,s.k*im.shape[1]/b.shape[1]))
class Sahne:
    def __init__(s,zemin,cx=540,cy=960,cs=1.,isik=ISIK): s.z=np.float32(zemin)*isik[...,None] if np.ndim(zemin)==1 else zemin; s.z=s.z+GR[...,None]; s.c=(cx,cy,cs); s.isik=isik
    def koy(s,p,x,y,rot=0,h=0,olc=1.,op=1.,yuk=9,zm=None):
        """x,y: merkez (dunya); h: yerden yukseklik"""
        cx,cy,cs=s.c; g=cs*olc*(1+h/900.)
        for im,k in p.L[::-1]:
            if k*g<=1.0: break
        sc=k*g; hh,ww=im.shape[:2]; X,Y=(x-cx)*cs+W/2,(y-cy)*cs+H/2; a=np.deg2rad(rot); c_,s_=np.cos(a)*sc,np.sin(a)*sc
        ex=(abs(c_)*ww+abs(s_)*hh)/2; ey=(abs(s_)*ww+abs(c_)*hh)/2; yu=(yuk+h*.35)*cs; pad=int(yu*7+8)
        x0,x1,y0,y1=int(max(X-ex-pad,0)),int(min(X+ex+pad,W)),int(max(Y-ey-pad,0)),int(min(Y+ey+pad,H))
        if x1-x0<3 or y1-y0<3 or op<=0: return
        M=np.float32([[c_,-s_,X-c_*ww/2+s_*hh/2-x0],[s_,c_,Y-s_*ww/2-c_*hh/2-y0]]); q=cv2.warpAffine(im,M,(x1-x0,y1-y0),flags=1,borderMode=0)*op; al=q[...,3]/255
        # golge: kirpilan kenardan etkilenmesin diye alfa ayrica genis tuvalde
        R=s.z[y0:y1,x0:x1]
        for d,b,c in((yu*2.2,yu*2.4,.26),(yu*.8,yu*.9,.24*np.exp(-h/60)),(1.4*cs+.3,1.6*cs+.3,.28*np.exp(-h/15))):
            if c<.01: continue
            D=int(min(max(b/2.5,1),24)); qd=int(b*3+d)//D+2; pw,ph=(x1-x0)//D+2*qd+2,(y1-y0)//D+2*qd+2; Ms=M.copy(); Ms[:,2]+=d; Ms/=D; Ms[:,2]+=qd+.5/D-.5
            # buyuk golgede kucuk mip: orneklem hatasi olmasin
            ia,ka=next(((a_,k_) for a_,k_ in p.L[::-1] if k_*g/D<=1.0),p.L[0]); rr=k/ka; Ma=Ms.copy(); Ma[:,:2]*=im.shape[1]/ia.shape[1]
            sh=G(cv2.warpAffine(ia[...,3],Ma,(pw,ph),flags=1,borderMode=0)/255*op,max(b/D,.5))
            if D>1: sh=cv2.warpAffine(sh,np.float32([[1/D,0,qd+.5/D-.5],[0,1/D,qd+.5/D-.5]]),(x1-x0,y1-y0),flags=1|cv2.WARP_INVERSE_MAP)
            else: sh=sh[qd:qd+y1-y0,qd:qd+x1-x0]
            R*=1-c*(sh[...,None]*np.float32([1.05,1,.95]))
        L=np.clip(s.isik[y0:y1,x0:x1,None]+.02,.9,1.02); s.z[y0:y1,x0:x1]=R*(1-al[...,None])+q[...,:3]*L; return al,(x0,y0)
    def yaz(s,Y,ad,g,c=1.,renk=None):
        """g: giris 0-1 (alttan maske), c: gorunurluk"""
        if g<=0 or c<=0: return
        im=Y[ad]; ys=np.where(im[...,3].max(1)>0)[0]; y0,y1=max(ys[0]-4,0),ys[-1]+5; n=y1-y0; p=cv2.warpAffine(im[y0:y1],np.float32([[1,0,0],[0,1,(1-g)*n*1.05]]),(W,n),flags=1,borderMode=0); q=p[...,3:]/255*min(1,g*1.6)*c
        s.z[y0:y1]=s.z[y0:y1]*(1-q)+(p[...,:3] if renk is None else np.float32(renk))*q
    def son(s,i): return (s.z+np.random.default_rng(i).normal(0,1.1,(H,W,1)).astype('f4')).clip(0,255).astype('u1')
def yazilar(ad): return {k:cv2.imread(f'y_{ad}_{k}.png',-1).astype('f4') for k in json.load(open('yazi.json'))[ad]}
def calis(ad,kare,N):
    os.makedirs(ad,exist_ok=True); a=sys.argv[1]; L=[int(v) for v in a.split(',') if v] if ',' in a else range(int(a),N,int(sys.argv[2]))
    for i in L: cv2.imwrite(f'{ad}/{i:04d}.png',kare(i),[cv2.IMWRITE_PNG_COMPRESSION,1])
