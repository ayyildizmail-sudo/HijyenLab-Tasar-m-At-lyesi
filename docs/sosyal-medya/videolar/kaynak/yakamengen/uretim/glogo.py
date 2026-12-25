import cv2,numpy as np
m=cv2.imread('/root/.claude/uploads/766df3c1-e4dd-53b9-8899-15f76e9a6136/910b70be-image.png');print(m.shape)
W=m.shape[1];k=W/924;g=m[int(490*k):int(640*k),int(190*k):int(735*k)].astype('f4').mean(-1)
g=(g.max()-g)/(g.max()-g.min());ys,xs=np.where(g>.5);print(xs.min(),xs.max(),ys.min(),ys.max())
p=4;g=g[ys.min()-p:ys.max()+p+1,xs.min()-p:xs.max()+p+1];print(g.shape)
# 2520x600 tuvale, eski yerleşimle aynı genişlik
s=2379/(g.shape[1]-2*p);u=cv2.resize(g,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
u=cv2.GaussianBlur(u,(0,0),s*.42);u=np.clip((u-.5)*3.2/ (1) +.5,0,1)
A=np.zeros((600,2520),'f4');y0=int(311-u.shape[0]/2);x0=int(1260-u.shape[1]/2);A[y0:y0+u.shape[0],x0:x0+u.shape[1]]=u
n,l,st,c=cv2.connectedComponentsWithStats((A>.3).astype('u1'))
uc=np.zeros_like(A)
for i in range(1,n):
    x,y,w,h,a=st[i];print(st[i])
    if h<110: uc[l==i]=1
uc=cv2.dilate(uc,np.ones((9,9)))*A
def yaz(f,a):cv2.imwrite(f,np.dstack([np.full_like(a,255)]*3+[a*255]).round().astype('u1'))
yaz('logo_tam.png',A);yaz('logo_uc.png',uc);yaz('logo_ad.png',A-uc)
o=cv2.imread('cizim/logo_tam.png',-1)[...,3]
cv2.imwrite('../b7.png',cv2.resize(np.vstack([(A*255).astype('u1'),(uc*255).astype('u1'),o]),(1512,1080),interpolation=cv2.INTER_AREA))
