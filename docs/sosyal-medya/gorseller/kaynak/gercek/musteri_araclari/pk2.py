import numpy as np, cv2, sys
from PIL import Image
K=sys.argv[1]
BM={'25x30':'bm12','25x25':'bm15','20x25':'bm545','7x12':'bm21'}
def hx(c): return np.array([int(c[i:i+2],16) for i in (1,3,5)],np.float32)
def make(logo,sz,base,ink=None,wf=0.5,hf=0.55,out=None):
    p=np.array(Image.open('videolar/kaynak/assets/'+BM[sz]+'.png').convert('RGBA')).astype(np.float32)
    rgb=p[...,:3]; al=p[...,3]; lum=rgb.mean(-1); ref=np.percentile(lum[al>200],60); S=lum/ref
    b=hx(base)/255; dark=b.mean()<0.5
    if b.min()>0.93: col=np.clip(rgb*np.array([b])/1.0,0,255)  # white: keep original
    else:
        col=b[None,None,:]*(np.clip(S,0,1.3)**(1.8 if dark else 1.4))[...,None]
        col=np.clip(col+np.clip(S-1,0,1)[...,None]*(0.9 if dark else 0.6),0,1)*255
    L=np.array(Image.open(f'{K}/logo/{logo}.png').convert('RGBA')).astype(np.float32)
    ys,xs=np.where(al>200); cx=(xs.min()+xs.max())/2; cy=(ys.min()+ys.max())/2
    bw=xs.max()-xs.min(); bh=ys.max()-ys.min()
    sc=min(bw*wf/L.shape[1], bh*hf/L.shape[0]); w=int(L.shape[1]*sc); h=int(L.shape[0]*sc)
    L=cv2.resize(L,(w,h),interpolation=cv2.INTER_AREA)
    lc=L[...,:3] if ink is None else np.broadcast_to(hx(ink),L[...,:3].shape)
    A=(L[...,3:4]/255)
    y0=int(cy-h/2); x0=int(cx-w/2)
    sh=np.clip(S[y0:y0+h,x0:x0+w],0.8,1.12)[...,None]
    reg=col[y0:y0+h,x0:x0+w]; col[y0:y0+h,x0:x0+w]=reg*(1-A)+np.clip(lc*sh,0,255)*A
    o=Image.fromarray(np.dstack([col,al]).astype(np.uint8)); o=o.crop(o.getbbox()); o.save(f'{K}/pk/{out}.png')
J=[('sahan','7x12','#ffffff',None,0.42,0.72,'sahan_beyaz_7x12'),
   ('sahan','7x12','#1f4b35',None,0.42,0.72,'sahan_yesil_7x12'),
   ('kazancilar','20x25','#ffffff',None,0.62,0.6,'kazancilar_beyaz_20x25'),
   ('kazancilar','20x25','#b5232b','#ffffff',0.62,0.6,'kazancilar_kirmizi_20x25'),
   ('novikov','25x25','#ffffff','#c21f2a',0.5,0.62,'novikov_beyaz_25x25'),
   ('novikov','25x25','#6d1f2c','#ffffff',0.5,0.62,'novikov_bordo_25x25'),
   ('gurkan_sef','25x30','#ffffff',None,0.36,0.72,'gurkan_beyaz_25x30')]
for j in J: make(*j[:6],out=j[6])
print('ok')
