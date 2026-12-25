import cv2,numpy as np
from PIL import Image,ImageOps
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
raw=cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open('ham/insp.jpg')).convert('RGB')),cv2.COLOR_RGB2BGR)
b=cv2.imread('insp.png',-1); H,W=b.shape[:2]; ref=b[...,:3].copy(); ref[b[...,3]<200]=230
s=cv2.SIFT_create(8000); g=lambda z:cv2.createCLAHE(3,(8,8)).apply(cv2.cvtColor(z,cv2.COLOR_BGR2GRAY)); k1,d1=s.detectAndCompute(g(raw),None); k2,d2=s.detectAndCompute(g(ref),None)
m=[x for x,y in cv2.BFMatcher().knnMatch(d1,d2,k=2) if x.distance<.75*y.distance]
M,inl=cv2.findHomography(np.float32([k1[x.queryIdx].pt for x in m]),np.float32([k2[x.trainIdx].pt for x in m]),cv2.RANSAC,4); print('eslesme',len(m),int(inl.sum()))
w=cv2.warpPerspective(raw,M,(W,H),flags=cv2.INTER_CUBIC).astype('f4'); L=w.mean(2); al=b[...,3].astype('f4')/255
baski=cv2.dilate(((ref.astype(int).max(2)-ref.astype(int).min(2)>22)|(ref.mean(2)<150)).astype('u1'),np.ones((13,13))); 
q=((al>.98)&(baski==0)).astype('f4'); f=lambda s:G(L*q,s)/np.maximum(G(q,s),1e-3)
dolu=np.where(baski>0,f(9),L)
q2=(al>.98).astype('f4'); f2=lambda s:G(dolu*q2,s)/np.maximum(G(q2,s),1e-3)
r=f2(1.6)/f2(75)-1; r=np.where(baski>0,G(r,4),r); r=np.where(r>0,np.tanh(r*3.2)/3.2*1.0,np.tanh(r*4)/4*.62)*cv2.erode(q2,np.ones((5,5)))
cv2.imwrite('isik.png',(128+r*400).clip(0,255).astype('u1'))
for n,p in dict(hilton='oteller',hyatt='oteller',divan='musteriler_20x25',movenpick='musteriler_20x25',cotto='musteriler_20x25',garson_sukru='musteriler_20x25').items():
    a=cv2.imread(f'mus/{p}/katli_20x25_{n}.png',-1).astype('f4'); o=a.copy(); o[...,:3]=a[...,:3]*(1+.62*np.minimum(r,0))[...,None]*1.0
    o[...,:3]+=(np.maximum(r,0)*170)[...,None]
    cv2.imwrite(f'q_{n}.png',o[1:-1,1:-1].clip(0,254).astype('u1'))
a=b.astype('f4'); o=a.copy(); rr=G(r,1.2); o[...,:3]=a[...,:3]*(1+.5*np.minimum(rr,0))[...,None]; o[...,:3]+=(np.maximum(rr,0)*150*(1-baski))[...,None]
cv2.imwrite('g_inspera.png',o.clip(0,254).astype('u1'))
# yirmibir: sag uctaki beyaz sizinti temizlenir
y=cv2.imread('g_yirmibir.png',-1); f=y[...,:3].astype(int); bad=((f.min(2)>95)|((f[...,1]-f[...,2])<12))&(np.arange(y.shape[1])[None]>1262)
for row in range(y.shape[0]):
    z=np.where(bad[row])[0]
    if len(z): y[row,z,:3]=y[row,max(z[0]-6,0),:3] if z[0]>1262 else y[row,1255,:3]
cv2.imwrite('g_yirmibir2.png',y)
