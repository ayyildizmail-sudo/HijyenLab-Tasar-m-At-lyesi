import cv2,numpy as np
K='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/musteriler_20x25/katli_20x25_'
b0=cv2.imread('uc/bos_renk.png').astype('f4')/255; h,W=b0.shape[:2]
def koy(ad,gen,yuk):
    k=cv2.imread(K+ad+'.png',-1).astype('f4')/255; H,w=k.shape[:2]; k=k[int(H*.18):int(H*.82),int(w*.16):int(w*.84),:3]; m=((k.max(2)-k.min(2)>.06)|(k.mean(2)<.70)); y,x=np.where(m); k=k[max(0,y.min()-10):y.max()+11,max(0,x.min()-10):x.max()+11]
    r=np.minimum(k/np.percentile(k.reshape(-1,3),90,0),1); r=np.where(r.min(2,keepdims=True)>.90,1.,r); r=r**1.12; f=min(gen*W/r.shape[1],yuk*h/r.shape[0]); r=cv2.resize(r,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC if f>1 else cv2.INTER_AREA).clip(0,1)
    b=b0.copy(); y0,x0=(h-r.shape[0])//2,(W-r.shape[1])//2; b[y0:y0+r.shape[0],x0:x0+r.shape[1]]*=r; s=np.full((h,W),.38,'f4'); s[y0:y0+r.shape[0],x0:x0+r.shape[1]]=np.where(r.min(2)<.75,0,.38)
    cv2.imwrite(f'uc/{ad}_renk.png',(b*255).astype('u1')); cv2.imwrite(f'uc/{ad}_spek.png',(cv2.GaussianBlur(s,(0,0),1)*255).astype('u1')); print(ad,round(f,2),r.shape)
koy('cotto',.5,.5); koy('vestel',.48,.4)
