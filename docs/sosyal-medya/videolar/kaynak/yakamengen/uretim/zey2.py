# daldaki diğer gerçek zeytinleri ayrı ayrı kes (hep aynı zeytin tekrar etmesin)
import cv2,numpy as np
m=cv2.imread('dal_tam.png',-1)
for i,(cx,cy,a,b,r) in enumerate([(410,434,53,66,35),(709,437,52,67,20)]):
    k=np.zeros(m.shape[:2],'u1');cv2.ellipse(k,(cx,cy),(a,b),r,0,360,255,-1,cv2.LINE_AA)
    k=cv2.GaussianBlur(k,(0,0),1.0);q=m.copy();q[...,3]=np.minimum(q[...,3],k)
    cv2.imwrite(f'zey{i+2}.png',q[cy-92:cy+92,cx-90:cx+90])
W=np.full((552,1656,3),(46,176,240),'f4')
for i,q in enumerate([cv2.imread(f,-1) for f in('zeytin.png','zey2.png','zey3.png')]):
    q=cv2.resize(q,(552,552)).astype('f4');al=q[...,3:]/255;W[:,i*552:i*552+552]=W[:,i*552:i*552+552]*(1-al)+q[...,:3]*al
cv2.imwrite('../b7.png',W)
