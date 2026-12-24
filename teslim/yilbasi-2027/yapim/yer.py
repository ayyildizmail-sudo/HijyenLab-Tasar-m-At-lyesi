import cv2,numpy as np
# (en ust murekkep satiri) hedefleri; ciftler birlikte kayar
def kut(k): a=cv2.imread(f'y_sus4_{k}.png',-1); y=np.where(a[...,3].max(1)>8)[0]; return a,y[0],y[-1]
def kay(ks,alt):
    L=[(k,)+kut(k) for k in ks]; dy=alt-max(l[3] for l in L)
    for k,a,_,_ in L: cv2.imwrite(f'y_sus4_{k}.png',cv2.warpAffine(a,np.float32([[1,0,0],[0,1,dy]]),(1080,1920),flags=0))
for ks in(('a1','a2'),('g1','g2','b1','b2','c1','c2'),('d1',),('f1','f2')): kay(ks,1597)
y=1208
for k,b in(('e1',12),('e2',13),('e3',15),('e4',15),('e5',0)): _,u,v=kut(k); kay((k,),y+v-u); y+=v-u+b
for k in 'a1 a2 g1 g2 b1 b2 c1 c2 d1 f1 f2 e1 e2 e3 e4 e5'.split(): a,u,v=kut(k); x=np.where(a[...,3].max(0)>8)[0]; print(k,u,v,'x',x[0],x[-1],end=' | ')
