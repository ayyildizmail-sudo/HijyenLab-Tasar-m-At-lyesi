import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
a=cv2.imread('govde0.png');h,w=a.shape[:2]
p=np.array([(165,390),(168,300),(185,238),(205,203),(245,168),(283,151),(340,160),(410,168),(500,167),(600,173),(720,175),(880,181),(1000,181),(1060,174),(1120,169),(1180,176),(1240,180),(1340,177),(1480,172),(1600,171),(1700,168),(1760,167),(1808,174),(1835,200),(1848,260),(1862,330),(1872,400),(1870,450),(1862,510),(1846,560),(1825,590),(1800,601),(1700,601),(1600,595),(1450,589),(1250,586),(1100,583),(900,584),(700,585),(560,582),(450,579),(350,575),(240,567),(205,534),(183,491),(170,440)],np.int32)
m=np.zeros((h,w),'u1');cv2.fillPoly(m,[p],1)
ic=cv2.erode(m,np.ones((3,3)),iterations=11);dis=cv2.dilate(m,np.ones((3,3)),iterations=8)
g=np.full((h,w),cv2.GC_BGD,'u1');g[dis>0]=cv2.GC_PR_BGD;g[m>0]=cv2.GC_PR_FGD;g[ic>0]=cv2.GC_FGD
cv2.grabCut(a,g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
k=((g==1)|(g==3)).astype('u1');k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((5,5)));k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9)))
n,l,st,_=cv2.connectedComponentsWithStats(k);k=(l==1+st[1:,4].argmax()).astype('f4')
# zayıf kontrastlı (beyaz masa) kenarda çizdiğim sınır esas
sol=np.zeros((h,w),'f4');sol[:,:640]=1;sol=G(sol,20);al=G(k,1.3)*(1-sol)+G(m.astype('f4'),1.3)*sol;al=np.clip((G(np.clip((al-.30)/.55,0,1),7)-.5)*2.2+.5,0,1);rng=np.random.default_rng(5);lf=G(rng.normal(0,1,(h,w)).astype('f4'),1.5);al=np.clip(al+(lf/lf.std())*.07*(al>.03)*(al<.97),0,1);al=G(al.astype('f4'),.7)
b=a.copy();q=np.zeros((h,w),'u1');q[350:380,1590:1614]=1;q[508:528,1418:1440]=1;b=cv2.inpaint(b,q,4,cv2.INPAINT_TELEA).astype('f4')
# kenara bulaşan ten rengini içeriden doldur
kn=(cv2.erode((al>.98).astype('u1'),np.ones((7,7)))).astype('f4');d=G(b*kn[...,None],4)/np.maximum(G(kn,4),1e-3)[...,None];b=b*kn[...,None]+d*(1-kn[...,None])
Y=b.mean(2);C=b-Y[...,None];n_=G(kn,45);Cl=np.dstack([G(C[...,i]*kn,45)/np.maximum(n_,1e-3) for i in range(3)])
C2=(C-Cl)*.5+np.array([-3.0,1.3,1.7])                       # ortam/ten yansıması çıkar, çok hafif sıcak beyaz kalır
lo=G(Y*kn,30)/np.maximum(G(kn,30),1e-3)
hed=lo*1.10;hed=np.where(hed<200,200-(200-hed)*.55,hed)      # yalnız pozlama + alt gölge açma
o=Y*(hed/np.maximum(lo,1))
o=o[...,None]+C2;r=np.dstack([o,al*255]).clip(0,255).astype('u1')
ys,xs=np.where(al>.02);r=r[ys.min()-3:ys.max()+4,xs.min()-3:xs.max()+4];cv2.imwrite('../ru/rulo_foto.png',r);print(r.shape,o[ic>0].mean(0))
z=r[...,:3]*(r[...,3:]/255.)+np.array([150,158,28.])*(1-r[...,3:]/255.);cv2.imwrite('../b5.png',np.vstack([cv2.copyMakeBorder(z,40,40,40,40,cv2.BORDER_CONSTANT,value=(150,158,28)),cv2.resize(a,(z.shape[1]+80,int(h*(z.shape[1]+80)/w)))]))
