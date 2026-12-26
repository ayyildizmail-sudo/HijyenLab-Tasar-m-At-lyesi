import cv2,numpy as np,segno
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
# --- ışık haritası: çizimdeki gibi, yapıştırma şeridi ortanın biraz altında
m=np.flipud(cv2.imread('../yk/B_arka.png',-1)).copy();a=m[...,3];ar=m[...,0].astype('f4')/190;H,W=ar.shape;C=7.697
yy=np.mgrid[:H,:W][0]/H*C;xx=np.mgrid[:H,:W][1]/W*17;S0=4.12
q=(yy-S0-.02*np.sin(xx*.9)-.012*np.sin(xx*2.7+1))/.55
nz=cv2.resize(G(np.random.default_rng(3).normal(size=(1,300)).astype('f4'),4),(W,1));nz/=nz.std()
cz=.5+.5*np.cos(q*np.pi*5+.25*nz);st=np.clip((1-np.abs(q))/.05,0,1);der=.13+.05*np.sin(xx*3.1)+.03*nz;sh=1.02+der*(cz-.62)-.05*q
kat=np.clip(1-np.abs(q-1)/.055,0,1)*.40;gol=np.where(q>1,.32*np.exp(-np.clip(q-1,0,50)/.16),0)+np.where(q<-1,.16*np.exp(np.clip(q+1,-50,0)/.10),0);ga=.35+.65*np.clip(np.minimum(xx-.95,16.05-xx)/.5,0,1)
z=ar*(1-gol*ga);z=z*(1-st)+ar*sh*st;z*=1-kat*ga
v=(z*190).clip(0,255).astype('u1');cv2.imwrite('R_arka.png',np.flipud(np.dstack([v,v,v,a])))
# --- karekod
segno.make('https://sekercihacicevat.com/',error='m',micro=False).save('qr.png',scale=20,border=0,dark='#6d1230',light=None)
q=cv2.imread('qr.png',-1);print(q.shape)
# --- belge satırı: gönderilen teknik çizimden
u=cv2.imread('/root/.claude/uploads/766df3c1-e4dd-53b9-8899-15f76e9a6136/5d79ac20-image.png')[210:276,252:604].astype('f4').min(2)
u=cv2.resize(u,None,fx=5,fy=5,interpolation=cv2.INTER_LANCZOS4);k=np.clip((235-u)/150,0,1);k=np.clip((G(k,1.6)-.5)*1.9+.5,0,1)
o=np.zeros(k.shape+(4,),'u1');o[...,:3]=(48,18,109);o[...,3]=k*255;cv2.imwrite('belge.png',o)
