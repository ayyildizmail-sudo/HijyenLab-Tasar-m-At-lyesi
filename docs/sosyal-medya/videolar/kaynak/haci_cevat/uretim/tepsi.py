import cv2,numpy as np,sys
m=cv2.imread(sys.argv[1]).astype('f4')/255;H,W=m.shape[:2]
if W<1536:m=cv2.resize(m,(1536,2688),interpolation=cv2.INTER_LANCZOS4).clip(0,1);H,W=m.shape[:2]
hs=cv2.cvtColor(m,cv2.COLOR_BGR2HSV);k=np.clip((hs[...,1]-.28)/.25,0,1)*np.clip((np.abs((hs[...,0]+180)%360-180)<28).astype('f4'),0,1)
k=cv2.GaussianBlur(k,(0,0),W/400)[...,None]
z=m**.60;z=z*np.float32((1.10,1.02,1.0));r=.80*z+.20*np.float32((.608,.561,.898))
o=m*(1-k)+r.clip(0,1)*k;kr=(1-k)*np.float32((.955,.985,1.0))+k;o=(o*kr).clip(0,1)
# sütunları çizgilerle hizala: kenarlar 0,185,381.5,579,768 -> dörde bölünmüş
x=np.interp(np.arange(W)/W,[0,.25,.5,.75,1],np.array([0,185,381.5,579,768])/768*1.0)*W
mx,my=np.meshgrid(x.astype('f4'),np.arange(H).astype('f4'));o=cv2.remap(o,mx,my,cv2.INTER_CUBIC,borderMode=1)
cv2.imwrite('tepsi.jpg',(o*255).clip(0,255).astype('u1'),[1,95]);print(o.shape)
