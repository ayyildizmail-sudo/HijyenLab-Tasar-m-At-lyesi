import cv2,numpy as np,sys
g=cv2.imread(sys.argv[1]).astype('f4')/255; g=cv2.resize(g,(1080,1920),interpolation=cv2.INTER_CUBIC).clip(0,1); l=g**2.2
L=l.max(2); br=l*np.clip((L-.80)/.2,0,1)[...,None]; YY,XX=np.mgrid[:1920,:1080]; br*=np.clip((620-YY)/80,0,1)[...,None]
gl=sum(cv2.GaussianBlur(br,(0,0),a)*w for a,w in((8,.8),(28,1.2),(90,1.8))); l=l+gl*np.float32([.35,.72,1.])*.9
v=1-.42*np.clip(np.hypot((XX-540)/760,(YY-760)/1250)-.45,0,1)**1.4; l*=v[...,None]
o=(l.clip(0,1)**(1/2.2)); o=o+(o-cv2.GaussianBlur(o,(0,0),1.2))*.35
t=cv2.imread('yazi.png',-1).astype('f4')/255; a=t[...,3:]; o=o*(1-a)+t[...,:3]*a
cv2.imwrite(sys.argv[2],(o.clip(0,1)*255).astype('u1'),[1,96])
