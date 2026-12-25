import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
m=cv2.imread('B_arka.png',-1);a=m[...,3];ar=m[...,0].astype('f4')/190;H,W=ar.shape;C=7.697
yy=np.mgrid[:H,:W][0]/H*C;xx=np.mgrid[:H,:W][1]/W*17
q=(yy-C/2-.03*np.sin(xx*.9)-.018*np.sin(xx*2.7+1))/.62
rng=np.random.default_rng(3);nz=cv2.resize(G(rng.normal(size=(1,300)).astype('f4'),4),(W,1));nz/=nz.std()
cz=.5+.5*np.cos(q*np.pi*5+.25*nz);st=np.clip((1-np.abs(q))/.05,0,1);der=.13+.05*np.sin(xx*3.1)+.03*nz
sh=1.02+der*(cz-.62)-.05*q
kat=np.clip(1-np.abs(q-1)/.055,0,1)*.42;gol=np.where(q>1,.34*np.exp(-(q-1)/.16),0)+np.where(q<-1,.16*np.exp((q+1)/.10),0)
ga=.35+.65*np.clip(np.minimum(xx-.95,16.05-xx)/.5,0,1)
b=ar*(1-gol*ga);b=b*(1-st)+ar*sh*st;b*=1-kat*ga
v=(b*190).clip(0,255).astype('u1');cv2.imwrite('B_arka_serit.png',np.dstack([v,v,v,a]))
