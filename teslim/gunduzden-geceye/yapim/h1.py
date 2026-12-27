import cv2,numpy as np
K='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s); r=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def yap(ad,a,duz,ton,bask,us,sil=False):
    a=a.astype('f4')/255; c,al=a[...,:3],a[...,3]; h,W=al.shape; L=c.mean(2); bas=bask(c,L).astype('u1'); bas[:,:int(W*.13)]=0; bas[:,int(W*.86):]=0
    gen=cv2.dilate(bas,np.ones((9,9),'u1')); w=((al>.9)*(1-gen)).astype('f4')
    if duz: lo=(G(L*w,60)+1e-3)/(G(w,60)+1e-3); d=c/(lo[...,None]**duz)*ton
    else: d=c*ton
    b1=G(bas.astype('f4'),1.2)[...,None]; d=d*(1-b1)+np.minimum(d,c*.92)*b1            # baski rengi fotograftakinden acik olmasin
    if sil:
        m=(cv2.dilate(bas,np.ones((23,23),'u1'))>0).astype('f4')*(al>.9); mm=G(m,3)[...,None]; n=d*(1-m[...,None])*(al>.9)[...,None]; q=((1-m)*(al>.9)); dol=(G(n,14)+.03*G(n,70))/(G(q,14)+.03*G(q,70)+1e-4)[...,None]; d=d*(1-mm)+dol*mm; gen=np.maximum(gen,(m>0).astype('u1'))
    ic=(cv2.erode((al>.95).astype('u1'),np.ones((11,11),'u1'))).astype('f4')[...,None]; dol=(G(d*ic,5)+1e-4)/(G(ic,5)+1e-4)[...,None]; d=d*ic+dol*(1-ic)
    cv2.imwrite(f'uc/{ad}_renk.png',(np.clip(d,0,1)*255).astype('u1')); cv2.imwrite(f'uc/{ad}_alfa.png',(al*255).astype('u1'))
    m=1-gen.astype('f4'); b=(G(L*m*al,2)+1e-4)/(G(m*al,2)+1e-4); kap=(G(cv2.dilate(gen,np.ones((61,61),'u1')).astype('f4'),14) if sil else 0); b=(b-G(b,26))*G(m*(al>.95),4)*(1-kap); cv2.imwrite(f'uc/{ad}_kabart.png',(np.clip(.5+b*2.2,0,1)*65535).astype('u2'))
    cv2.imwrite(f'uc/{ad}_spek.png',(np.where(G(bas.astype('f4'),1.5)>.3,0. if not sil else .38,.38)*255).astype('u1'))
    z=np.zeros((h,W),'f4'); M=al>.5
    for x in range(W):
        y=np.where(M[:,x])[0]
        if len(y)>5: u=(np.arange(h)-(y[0]+y[-1])/2)/((y[-1]-y[0])/2+1); z[:,x]=np.sqrt(np.clip(1-np.abs(u)**us,0,1))
    x=np.arange(W)/W; z*=(.07+.93*r((x-.075)/.17)*r((.925-x)/.17))[None]; z=cv2.GaussianBlur(z,(0,0),sigmaX=16,sigmaY=3)*M; np.save(f'uc/{ad}.npy',G(z,3)); print(ad,W,h)
R=lambda p:cv2.imread(K+p,-1); koyu=lambda c,L:(c.max(2)-c.min(2)>.10)|(L<.50)
yap('dresort',R('paket_d_resort.png'),.75,.93,koyu,2.3); yap('bos',R('paket_d_resort.png'),.75,.93,lambda c,L:(c.max(2)-c.min(2)>.06)|(L<.62),2.3,True)

a=R('rulo_kapali_dogru.png'); yap('rulo',a,.35,.95,lambda c,L:np.zeros(L.shape,bool),2.0)
al=a[...,3].astype('f4')/255; h,W=al.shape; u=(np.arange(h)-(h-1)/2)/(h/2); x=np.arange(W)/W; uc=np.clip(np.minimum(x,1-x)/.045,0,1); uc=np.sqrt(1-(1-uc)**2)
z=np.sqrt(np.clip(1-np.abs(u)**2.2,0,1))[:,None]*(.25+.75*uc)[None]*(al>.5); np.save('uc/rulo.npy',G(z.astype('f4'),4))
L=a[...,:3].astype('f4').mean(2)/255; b=L-G(L,10); cv2.imwrite('uc/rulo_kabart.png',(np.clip(.5+b*1.6,0,1)*65535).astype('u2')); cv2.imwrite('uc/rulo_spek.png',np.full((h,W),30,'u1'))
