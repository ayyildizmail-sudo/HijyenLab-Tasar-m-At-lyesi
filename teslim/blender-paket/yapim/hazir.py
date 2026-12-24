import cv2,numpy as np
K='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
a=cv2.imread(K+'paket_d_resort.png',-1).astype('f4')/255; c,al=a[...,:3],a[...,3]
bas=((c.max(2)-c.min(2)>.10)|(c.mean(2)<.50)).astype('u1'); bas[:, :180]=0; bas[:,1150:]=0; bas=cv2.dilate(bas,np.ones((9,9),'u1'))
L=c.mean(2); w=(al>.9)*(1-bas).astype('f4'); lo=(G(L*w,60)+1e-3)/(G(w,60)+1e-3)
d=c/(lo[...,None]**.75)*.93                       # fotograftaki genis isik gecisi azaltilir, kirisik ve baski kalir
f=al[...,None]; ic=(cv2.erode((al>.95).astype('u1'),np.ones((11,11),'u1'))).astype('f4'); dol=(G(d*ic[...,None],5)+1e-4)/(G(ic,5)+1e-4)[...,None]; d=d*ic[...,None]+dol*(1-ic[...,None])
cv2.imwrite('renk.png',(np.clip(d,0,1)*255).astype('u1')); cv2.imwrite('alfa.png',(al*255).astype('u1'))
b=L*(1-bas)+0; m=1-bas.astype('f4'); b=(G(b*m*al,2.0)+1e-4)/(G(m*al,2.0)+1e-4); b=b-G(b,26); b*=G((1-bas).astype('f4')*(al>.95),4); cv2.imwrite('kabart.png',(np.clip(.5+b*2.2,0,1)*65535).astype('u2'))
# yukseklik: uzun kenarlara uzaklik (her sutunda), uclarda dikis yassi
h,W=al.shape; z=np.zeros((h,W),'f4'); M=al>.5
for x in range(W):
    y=np.where(M[:,x])[0]
    if len(y)<5: continue
    u=(np.arange(h)-(y[0]+y[-1])/2)/((y[-1]-y[0])/2+1); z[:,x]=np.sqrt(np.clip(1-np.abs(u)**2.3,0,1))
x=np.arange(W)/W; r=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1)); z*=(.07+.93*r((x-.075)/.17)*r((.925-x)/.17))[None]
z=cv2.GaussianBlur(z,(0,0),sigmaX=16,sigmaY=3)*(al>.5); z=G(z,2)
cv2.imwrite('yuk.png',(G(z,3)*65535).clip(0,65535).astype('u2')); np.save('yuk.npy',G(z,3)); print(al.shape)

cv2.imwrite('spek.png',(np.where(G(bas.astype('f4')*(L<.6),1.5)>.3,.0,.38)*255).astype('u1'))
