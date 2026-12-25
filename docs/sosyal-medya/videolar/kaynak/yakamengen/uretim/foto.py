import cv2,numpy as np
U='/root/.claude/uploads/766df3c1-e4dd-53b9-8899-15f76e9a6136/'
m=cv2.imread(U+'fc5a269b-image.jpg');b=m[1000:2778,205:1262].astype('f4')   # arayüz yazılarının altı, kaydırma çubuğunun solu
n=int(1057*1.86)-b.shape[0]+4;ust=b[:n][::-1]   # üstte eksik kalan şerit: duvarın aynası
w=np.vstack([ust,b]);print(w.shape)
w=np.clip(w*np.float32((.97,1.0,1.03)),0,255);w=cv2.resize(w,None,fx=1.35,fy=1.35,interpolation=cv2.INTER_LANCZOS4);w=w+.5*(w-cv2.GaussianBlur(w,(0,0),2));cv2.imwrite('f_tabela.jpg',w.clip(0,255),[1,95])
m=cv2.imread(U+'8fbbce31-image.jpg');b=m[400:1868,180:1120].astype('f4')
b=np.clip(b*np.float32((.86,.97,1.10))*1.04,0,255);b=cv2.resize(b,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_LANCZOS4);b=b+.6*(b-cv2.GaussianBlur(b,(0,0),2.4));cv2.imwrite('f_cark.jpg',b.clip(0,255),[1,95]);print(b.shape)
