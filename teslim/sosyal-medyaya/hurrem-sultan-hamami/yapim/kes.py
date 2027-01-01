import cv2,numpy as np
im=cv2.imread('ref/gercek.png')[:,:,:3]; print(im.shape); a=im[830:1290,50:1185].copy(); k=3; a=cv2.resize(a,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
m=np.full(a.shape[:2],cv2.GC_PR_BGD,'u1'); P=(np.array([[88,862],[138,858],[250,890],[1088,892],[1156,894],[1118,1262],[1040,1240],[940,1205],[200,1195],[135,1210],[74,1214]])-[50,830])*2
q=np.zeros_like(m); cv2.fillPoly(q,[P.astype('i4')],1); m[q==1]=cv2.GC_PR_FGD; m[cv2.erode(q,np.ones((45,45)))==1]=cv2.GC_FGD; m[cv2.dilate(q,np.ones((41,41)))==0]=cv2.GC_BGD
cv2.grabCut(a,m,None,np.zeros((1,65)),np.zeros((1,65)),7,cv2.GC_INIT_WITH_MASK); f=((m==1)|(m==3)).astype('u1')
n,l,st,_=cv2.connectedComponentsWithStats(f); f=(l==1+np.argmax(st[1:,4])).astype('u1'); f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((9,9)))
for p in ([(81,856.4),(77,876),(82,888),(76,902),(81.6,915),(75,928),(81,939),(73.6,954),(110,954),(145,900),(145,863),(141,855)],[(690,1196),(710,1197),(740,1201),(784,1209.6),(830,1209),(830,1170),(690,1170)],[(840,1208),(896,1205),(956,1227),(1040,1246),(1060,1180),(840,1170)]): cv2.fillPoly(f,[((np.array(p)-[50,830])*2).round().astype('i4')],1)
al=cv2.GaussianBlur((f*255).astype('u1'),(0,0),1.6)
# egrilik: 2 derece duzelt
h,w=f.shape; M=cv2.getRotationMatrix2D((w/2,h/2),1.55,1); o=cv2.warpAffine(np.dstack([a,al]),M,(w,h),flags=cv2.INTER_CUBIC,borderValue=(150,140,135,0))
y,x=np.where(o[...,3]>128); o=o[y.min()-6:y.max()+6,x.min()-6:x.max()+6]; cv2.imwrite('ref/paket_hsh.png',o); print(o.shape)
b=np.uint8([40,90,60]); A=o[...,3:]/255.; cv2.imwrite('c.png',(o[...,:3]*A+b*(1-A)).astype('u1'))
