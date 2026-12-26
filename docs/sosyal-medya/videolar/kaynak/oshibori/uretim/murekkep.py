# おしぼり: her harf için mürekkep (kıl izli) + yazılış zamanı haritası
import cv2,numpy as np
from multiprocessing import Pool
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
Y=[[[(88,190),(160,193),(252,160)],[(198,98),(195,200),(193,300),(197,408),(140,400),(100,375),(140,328),(230,288),(320,274),(385,308),(400,350),(368,400),(312,412),(262,366)],[(360,126),(388,160),(416,196)]],
[[(193,84),(232,140),(220,220),(217,320),(242,402),(300,432),(360,428),(410,408)]],
[[(118,106),(127,200),(122,300),(125,385),(150,442)],[(226,152),(310,130),(412,136),(355,150),(314,186)],[(233,258),(300,262),(392,234)],[(338,178),(333,250),(334,330),(322,388),(265,408),(195,378),(245,358),(320,378),(412,432)],[(394,162),(418,195),(442,224)],[(436,142),(462,172),(486,203)]],
[[(195,96),(182,200),(166,275),(178,326),(200,250),(240,162),(278,124),(312,180),(318,270),(305,390),(252,472)]]]
def cr(P,n=60):
    P=np.array([P[0]]+P+[P[-1]],float)*2;o=[]
    for i in range(1,len(P)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None];a,b,c,d=P[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[P[-2][None]])
def yap(i):
    r=np.random.default_rng(20+i);im=255-cv2.imread('harf4.png',0)[:,i*1000:(i+1)*1000].astype('f4');im/=255
    # kenarı lif lif boz
    f=lambda s:(lambda z:z/z.std())(G(r.normal(size=(1000,1000)).astype('f4'),s));yy,xx=np.mgrid[:1000,:1000].astype('f4')
    im=cv2.remap(im,xx+f(5)*1.6+f(1.5)*.7,yy+f(5)*1.6+f(1.5)*.7,cv2.INTER_LINEAR)
    S=[cr(p) for p in Y[i]];uz=[np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))] for p in S];top=sum(u[-1] for u in uz)+90*(len(S)-1)
    ys,xs=np.where(im>.02);q=np.c_[xs,ys].astype('f4');bd=np.full(len(q),1e9);TE=np.full(len(q),1e9);T=np.zeros(len(q));D=np.zeros(len(q));N=np.zeros(len(q));SI=np.zeros(len(q),int);b0=0
    for k,(p,u) in enumerate(zip(S,uz)):
        tg=np.gradient(p,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None]+1e-6
        for a in range(0,len(q),20000):
            z=q[a:a+20000];d2=((z[:,None]-p[None])**2).sum(2);j=d2.argmin(1);m=d2[np.arange(len(z)),j];ic1=d2<41**2;va=ic1.any(1);jj=ic1.argmax(1);TE[a:a+20000]=np.where(va,np.minimum(TE[a:a+20000],b0+u[jj]+np.sqrt(d2[np.arange(len(z)),jj])*.6),TE[a:a+20000]);w=m<bd[a:a+20000];ix=np.where(w)[0]+a
            bd[ix]=m[w];T[ix]=b0+u[j[w]];N[ix]=u[j[w]]/u[-1];SI[ix]=k;v=z[w]-p[j[w]];D[ix]=v[:,0]*tg[j[w],1]-v[:,1]*tg[j[w],0]
        b0+=u[-1]+90
    # kıl izleri: yol boyunca uzun, enine ince
    tab=cv2.GaussianBlur(r.normal(size=(400,1600)).astype('f4'),(0,0),sigmaX=38,sigmaY=1.1);tab/=tab.std()
    tx=((T*.45+SI*311)%1599).astype('f4');ty=np.clip(D*1.6+200,0,399).astype('f4');n0=len(tx);pd=(-n0)%1000;kil=cv2.remap(tab,np.pad(tx,(0,pd)).reshape(-1,1000),np.pad(ty,(0,pd)).reshape(-1,1000),cv2.INTER_LINEAR).ravel()[:n0]
    kuru=np.clip((N-.50)/.5,0,1)**1.3*(np.array([p[-1] for p in uz])[SI]>260)
    al=np.clip(1-np.clip((kil-(2.6-2.5*kuru))*1.6,0,1),0,1);ton=np.clip(.55+kil*.16,0,1)
    A=np.zeros((1000,1000),'f4');A[ys,xs]=al;A=G(A,.7)*im;C=np.zeros((1000,1000),'f4')+.5;C[ys,xs]=ton;ic=G((im>.5).astype('f4'),9);C=C*(.55+.45*ic)
    ko=np.array([42,24,16.]);ac=np.array([92,56,36.]);rgb=ko+(ac-ko)*np.clip(C-.25,0,1)[...,None]
    cv2.imwrite(f'h_{i}.png',np.dstack([rgb,A*255]).astype('u1'))
    Z=np.full((1000,1000),1.,'f4');Z[ys,xs]=(np.minimum(T,TE)+kil*9-np.abs(D)*.25)/top;Z=np.clip(Z,0,1);v=(Z*65535).astype('u2');cv2.imwrite(f'hz_{i}.png',np.dstack([v*0,v&255,v>>8]).astype('u1'))
    return i,round(top)
if __name__=='__main__':
    with Pool(4) as p:print(p.map(yap,range(4)))
    cv2.imwrite('../b9.png',np.hstack([(lambda z:(z[...,:3]*(z[...,3:]/255.)+np.array([190,215,232])*(1-z[...,3:]/255.)))(cv2.imread(f'h_{i}.png',-1)) for i in range(4)])[100:980:1,::1][::2,::2])
