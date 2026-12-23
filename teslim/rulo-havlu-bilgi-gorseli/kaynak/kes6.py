"""Kullanicinin kapali rulo fotografi (IMG c35bf53b): kesim, beyaz denge, silindir isigi. Doku fotograftaki gibi."""
import cv2, numpy as np
D=cv2.imread('kapali.png')
P=[(143,1003),(230,1000),(262,994),(350,990),(500,978),(570,971),(700,964),(850,959),(1000,959),(1150,957),(1215,955),(1250,951),(1305,951),(1340,957),(1368,972),(1385,994),(1396,1030),(1406,1060),(1411,1110),(1407,1160),(1398,1190),(1386,1208),(1370,1214),(1300,1218),(1200,1226),(1130,1236),(1000,1242),(850,1254),(700,1266),(560,1275),(430,1281),(330,1282),(270,1284),(160,1284),(128,1276),(112,1240),(104,1180),(102,1100),(106,1060),(116,1028)]
C=np.float32(P); n=len(C); t=np.linspace(0,n,2400,endpoint=False); i=t.astype(int); f=(t-i)[:,None]
p0,p1,p2,p3=[C[(i+k)%n] for k in(-1,0,1,2)]; C=.5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f**2+(3*p1-p0-3*p2+p3)*f**3)
m=np.zeros(D.shape[:2],'u1'); cv2.fillPoly(m,[np.int32(C*8)],255,cv2.LINE_AA,3)
T=cv2.fastNlMeansDenoisingColored(D,None,1.6,6,5,21); L=cv2.cvtColor(T.astype('f4')/255,cv2.COLOR_BGR2LAB)[...,0]*2.55; L=cv2.GaussianBlur(L,(0,0),.8)
M=(m>200).astype('f4')
def bl(X,sx,sy): return cv2.GaussianBlur(X*M,(0,0),sigmaX=sx,sigmaY=sy)/np.maximum(cv2.GaussianBlur(M,(0,0),sigmaX=sx,sigmaY=sy),1e-3)
yy,xx=np.mgrid[0:L.shape[0],0:L.shape[1]].astype('f4'); mm=m>128; has=mm.any(0); X=np.arange(L.shape[1])
top=np.where(has,mm.argmax(0),0).astype('f4'); bot=np.where(has,L.shape[0]-1-mm[::-1].argmax(0),1).astype('f4'); k=np.where(has)[0]
top=np.interp(X,k[60:-60],top[k[60:-60]]); bot=np.interp(X,k[60:-60],bot[k[60:-60]])
t=np.clip((yy-top)/(bot-top),0,1); sil=np.where(t<.36,-20*(np.clip(.36-t,0,1)/.36)**2,-64*(np.clip(t-.36,0,1)/.64)**2.1)
uc=np.minimum(xx-102,1411-xx); sil-=30*np.clip(1-uc/55,0,1)**2
R=L-bl(L,45,14); sp=(np.abs(R)>16)&(M>0); R=np.where(cv2.dilate(sp.astype('u1'),np.ones((5,5)))>0,0,R)   # toz lekeleri
N=(R*2.7+236+sil).clip(0,249)
o=cv2.cvtColor(cv2.merge([N.astype('u1'),np.full(N.shape,128,'u1'),np.full(N.shape,130,'u1')]),cv2.COLOR_LAB2BGR)
A=np.degrees(np.arctan2(-37.5,1100)); c=cv2.getRotationMatrix2D((756,1110),A,1); q=np.dstack([o,cv2.GaussianBlur(m,(0,0),1)])
q=cv2.warpAffine(q,c,(1512,2016),flags=cv2.INTER_CUBIC); y,x=np.where(q[...,3]>8); cv2.imwrite('rulo_kapali.png',q[y.min():y.max()+1,x.min():x.max()+1]); print(q[y.min():y.max()+1,x.min():x.max()+1].shape)
