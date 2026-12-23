import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s)
S=2; W,H=1080*S,1350*S; yy,xx=np.mgrid[0:H,0:W].astype('f4')
isik=1.07-.17*np.hypot((xx-W*.7)/W,(yy-H*.22)/H); z=np.float32([118,140,126])*isik[...,None]
r=np.random.default_rng(5); n=G(r.normal(0,1,(H,W)),1.1)*3+cv2.resize(G(r.normal(0,1,(H//4,W//4)),6),(W,H))*9; z+=n[...,None]
def koy(ad,x,y,w,yuk):
    global z
    o=cv2.imread(ad,-1).astype('f4'); w=int(w*S); k=w/o.shape[1]; o=cv2.resize(o,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,255); h=o.shape[0]; x,y=int(x*S),int(y*S); A=np.zeros((H,W),'f4'); A[y:y+h,x:x+w]=o[...,3]/255
    for d,g,c in((yuk*2.2,yuk*2.4,.26),(yuk*.8,yuk*.8,.24),(1.5,2,.28)):
        z*=1-c*(G(np.roll(A,(int(d*S),int(d*S)),(0,1)),max(g*S,1))[...,None]*np.float32([1.05,1,.95]))
    q=o[...,3:]/255; f=o[...,:3]*np.float32([.955,.985,1.0])*np.clip(isik[y:y+h,x:x+w,None]+.02,.9,1.02); z[y:y+h,x:x+w]=z[y:y+h,x:x+w]*(1-q)+f*q; print(ad,w/S,h/S)
# yarim.png: film.havlu(1,1,0) = 20x25 havlunun ust katlari acilirken hali
c=33.5; o_=cv2.imread('yarim.png',-1); a_=o_[...,3]>8; ys,xs=np.where(a_.any(1))[0],np.where(a_.any(0))[0]; o_=o_[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]; cv2.imwrite('yarim_k.png',o_)
k=c*20/(1831*.62); w=o_.shape[1]*k
koy('yarim_k.png',1026-w,64,w,7)
koy('../otel/katli_20x25_hilton.png',64,520,13.7*c,11)
koy('../otel/katli_20x25_hilton.png',250,758,13.7*c,13)
cv2.imwrite('sahne_hilton.png',z.clip(0,255).astype('u1'))
