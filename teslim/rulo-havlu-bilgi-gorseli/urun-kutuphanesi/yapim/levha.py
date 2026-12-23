import cv2,numpy as np
c=np.zeros((1900,2900,3),'f4'); c[:]=(92,96,100); c*=np.linspace(1.12,.82,1900)[:,None,None]
def put(f,x,y,s=1):
    r=cv2.imread(f,-1).astype('f4'); r[...,:3]*=r[...,3:]/255; r=cv2.resize(r,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); h,w=r.shape[:2]; k=np.zeros(c.shape[:2],'f4'); k[y:y+h,x:x+w]=r[...,3]/255
    for d,b,a in((26,26,.4),(8,8,.4),(2,3,.4)): c[:]=c*(1-a*cv2.GaussianBlur(np.roll(k,(d,d),(0,1)),(0,0),b)[...,None])
    q=c[y:y+h,x:x+w]; q[:]=q*(1-r[...,3:]/255)+r[...,:3]
put('havlu_tam_acik.png',70,60,.76); put('havlu_yari_acik.png',70,1050,.62); put('havlu_kapali.png',1475,1575,.6)
for i,f in enumerate(('paket_dresort_duz.png','paket_fs.png','paket_fix.png')): put(f,1440,50+i*500)
cv2.imwrite('levha.jpg',c.clip(0,255).astype('u1'),[1,94]); cv2.imwrite('chk.png',cv2.imread('levha.jpg')[530:1050,1400:2870])
