import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
m=cv2.imread('../aj/ob/lokum.png',-1);a=(m[...,3]>235).astype('u1');a=cv2.morphologyEx(a,2,cv2.getStructuringElement(2,(75,75)))
d=cv2.distanceTransform(a,2,5);n,l,s,_=cv2.connectedComponentsWithStats((d>88).astype('u1'));mk=l.astype('i4');mk[(a==0)]=n+5
o=cv2.watershed(m[...,:3].copy(),mk.copy()) if 0 else None
# en yakın tohuma göre böl
D=[cv2.distanceTransform((l!=i).astype('u1'),2,5) for i in range(1,n)];L=np.argmin(D,0);k=0
for i in range(n-1):
    M=((L==i)&(a>0)).astype('u1')
    if s[i+1,4]<200:continue
    M=G(cv2.morphologyEx(M,2,cv2.getStructuringElement(2,(41,41))).astype('f4'),1.3);ys,xs=np.where(M>.05);y0,y1,x0,x1=max(ys.min()-4,0),ys.max()+4,max(xs.min()-4,0),xs.max()+4
    c=m[y0:y1,x0:x1].copy();c[...,3]=(c[...,3]*M[y0:y1,x0:x1]);cv2.imwrite(f'L{k}.png',c);print(k,x0,y0,c.shape);k+=1
