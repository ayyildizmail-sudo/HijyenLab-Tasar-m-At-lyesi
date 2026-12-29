import cv2,numpy as np
def gen(p):
    a=cv2.imread(p).astype('f4')/255
    L,R,T,B=70,110,73,262
    a=np.hstack([cv2.resize(a[:,:14],(14+L,1920),interpolation=3),a[:,14:-90],cv2.resize(a[:,-90:],(90+R,1920),interpolation=3)])
    w=a.shape[1]
    a=np.vstack([cv2.resize(a[:12],(w,12+T),interpolation=3),a[12:-40],cv2.resize(a[-40:],(w,40+B),interpolation=3)])
    return cv2.resize(a,(1080,round(a.shape[0]*1080/w)),interpolation=cv2.INTER_AREA)[:1920]
g,n=gen('f_2.8.png'),gen('f_6.9.png'); H,W=g.shape[:2]; print(H,W)
g=np.clip(g*1.03,0,1); n=np.clip(n*.92,0,1)
y,x=np.mgrid[0:H,0:W].astype('f4'); s=655-150*(y/H); m=np.clip((x-s)/2+.5,0,1)[...,None]
o=g*(1-m)+n*m
sh=np.exp(-np.clip(x-s,0,None)/26)*(x>s)*.35; o*=1-sh[...,None]
t=np.clip((470-y)/330,0,1)[...,None]; o*=1-t*np.where(x[...,None]<s[...,None],.0,.1)
cv2.imwrite('taban.png',(o.clip(0,1)*255).astype('u1'))
