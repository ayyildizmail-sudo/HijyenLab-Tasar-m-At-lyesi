"""Kullanicinin yakin cekim kumas fotografindan (IMG_6898) kirisiksiz surekli doku. Yeni desen cizilmez: gercek parcalar en az gorunen dikisle yan yana gelir."""
import cv2, numpy as np
from olc import g,U
x=g(U+'d42e254a-image.jpg'); x=cv2.fastNlMeansDenoising((x*1.25).clip(0,255).astype('u1'),None,3.2,5,17).astype('f4')*.5/1.25+x*.5
d=x-cv2.GaussianBlur(x,(0,0),17); d=np.where(d>9,9+(d-9)*.2,d)          # parlak toz/iplik noktalari kisilir
s=np.sqrt(cv2.GaussianBlur(d*d,(0,0),70)); d=d*(s[950:1400,300:1200].mean()/s)**.7   # her yerde ayni belirginlik
ok=np.zeros(x.shape,'u1'); ok[890:1445,250:770]=1; ok[880:1440,880:1290]=1; ok[560:1130,1395:1760]=1
B,OV=230,70; st=B-OV; rng=np.random.default_rng(4); Hh,Ww=1850,1500     # Hh: delige dik, Ww: delik boyunca (sonra 90 derece doner)
can=cv2.erode(ok,np.ones((B,B)),anchor=(0,0),borderType=cv2.BORDER_CONSTANT,borderValue=0); can[-B:]=0; can[:,-B:]=0; print('aday',can.sum())
O=np.zeros((Hh+B,Ww+B),'f4'); F=np.zeros_like(O); used=np.zeros(x.shape,'f4'); db=cv2.GaussianBlur(d,(0,0),1.5)
def cut(E):   # en ucuz dikey dikis
    C=E.copy()
    for i in range(1,len(C)): p=np.pad(C[i-1],1,constant_values=1e9); C[i]+=np.minimum(np.minimum(p[:-2],p[1:-1]),p[2:])
    j=int(C[-1].argmin()); r=[j]
    for i in range(len(C)-2,-1,-1): a=max(j-1,0); j=a+int(C[i,a:j+2].argmin()); r.append(j)
    return np.array(r[::-1])
for y in range(0,Hh,st):
    for q in range(0,Ww,st):
        W=F[y:y+B,q:q+B].copy(); T=O[y:y+B,q:q+B]
        if W.sum()==0: ys,xs=np.where(can); k=rng.integers(len(ys)); a,b=ys[k],xs[k]
        else:
            e=cv2.matchTemplate(db,cv2.GaussianBlur(T,(0,0),1.5)*W,cv2.TM_SQDIFF,mask=W); e=e/W.sum()+used[:e.shape[0],:e.shape[1]]*1.2; e[can[:e.shape[0],:e.shape[1]]==0]=1e9; a,b=np.unravel_index(e.argmin(),e.shape)
        used+=np.exp(-((np.mgrid[0:x.shape[0],0:x.shape[1]][0]-a)**2+(np.mgrid[0:x.shape[0],0:x.shape[1]][1]-b)**2)/(2*55.**2)).astype('f4')
        N=d[a:a+B,b:b+B]; M=np.ones((B,B),'f4'); E=cv2.GaussianBlur((N-T)**2,(0,0),2)
        if q>0: c=cut(E[:,:OV]); M*=(np.arange(B)[None]>c[:,None])
        if y>0: c=cut(E[:OV].T); M*=(np.arange(B)[:,None]>c[None])
        M=np.where(W>0,cv2.GaussianBlur(M,(0,0),2.2),1.); O[y:y+B,q:q+B]=T*(1-M)+N*M; F[y:y+B,q:q+B]=1
O=np.rot90(O[:Hh,:Ww]).copy(); np.save('doku.npy',O); print(O.shape,O.std())
cv2.imwrite('chk.png',(200+O*2.6).clip(0,255)[:1100].astype('u1'))
