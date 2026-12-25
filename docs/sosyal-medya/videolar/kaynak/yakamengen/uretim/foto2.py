import cv2,numpy as np
U='/root/.claude/uploads/766df3c1-e4dd-53b9-8899-15f76e9a6136/'
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
m=cv2.imread(U+'fc5a269b-image.jpg').astype('f4')
a=m[2136:2772,0:700];b=m[2136:2772,560:1262][:,::-1]      # tabelanın altındaki gerçek duvar, iki ayrı bölge
f=1.66;a=cv2.resize(a,None,fx=f,fy=f,interpolation=cv2.INTER_LANCZOS4)[:,:1130];b=cv2.resize(b,None,fx=f,fy=f,interpolation=cv2.INTER_LANCZOS4)[:,:1130]
h=a.shape[0];H=2010;ov=2*h-H;w=min(a.shape[1],b.shape[1]);a=a[:,:w];b=b[:,:w]
rng=np.random.default_rng(4);e=G(rng.normal(size=(ov,w)).astype('f4'),16);e/=e.std()
k=np.clip((np.linspace(-1,1,ov)[:,None]*2.4+.35*e)*1.6+.5,0,1)[...,None]
z=np.vstack([a[:h-ov],a[h-ov:]*(1-k)+b[:ov]*k,b[ov:]]);d=G(z,150);z=z*(d.mean((0,1))/d)**.7
z=z*np.float32((.90,.955,.985))*.93;z=z+.5*(z-G(z,2));cv2.imwrite('f_tas.jpg',z.clip(0,255),[1,94]);print(z.shape)
