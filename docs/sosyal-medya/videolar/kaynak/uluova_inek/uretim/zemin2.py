import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
rng=np.random.default_rng(4);K=[]
for f,g in(('yonca.jpg',500),('yonca2.jpg',470)):
    a=cv2.imread(f);h,w=a.shape[:2];a=a[int(h*.12):int(h*.94),int(w*.04):int(w*.96)];a=cv2.resize(a,(g,int(g*a.shape[0]/a.shape[1])),interpolation=cv2.INTER_AREA)
    Y=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype('f4');d=Y-G(Y,28);d/=np.sqrt(G(d*d,45))+1e-3;K.append(np.clip(d,-2,2))
W,H=1080,1920;D=np.zeros((H,W),'f4')
for tur in range(2):
  for y in range(-150,H,230):
    for x in range(-150,W,230):
        k=K[rng.integers(2)];n=360;i=rng.integers(0,k.shape[0]-n);j=rng.integers(0,k.shape[1]-n);p=np.rot90(k[i:i+n,j:j+n],rng.integers(4)).copy()
        yy,xx=np.mgrid[:n,:n]-n/2;an=np.arctan2(yy,xx);r=np.hypot(yy,xx);m=np.clip((165+12*np.sin(3*an+rng.random()*6)+7*np.sin(7*an+rng.random()*6)-r)/14,0,1).astype('f4')
        X=x+rng.integers(-30,30);Q=y+rng.integers(-30,30);x0,y0=max(X,0),max(Q,0);x1,y1=min(X+n,W),min(Q+n,H)
        if x1<=x0 or y1<=y0:continue
        s=np.s_[y0-Q:y1-Q,x0-X:x1-X];D[y0:y1,x0:x1]=D[y0:y1,x0:x1]*(1-m[s])+p[s]*m[s]
D=G(D,.8);yy,xx=np.mgrid[:H,:W].astype('f4');r=np.clip(np.hypot((xx-540)/900,(yy-1000)/1000),0,1);st=[0,.55,1]
for ad,R,k0 in(('A',((35,18,10),(176,140,95),(166,134,94)),.060),('B',((92,62,34),(128,96,60),(66,46,30)),.085)):
    k=k0*(.7+.5*r);R=[np.interp(r,st,v) for v in R];o=np.dstack([R[2]*(1+D*k),R[1]*(1+D*k),R[0]*(1+D*k*1.2)]);cv2.imwrite(f'../ru/zemin_{ad}.jpg',o.clip(0,255).astype('u1'),[1,95])
