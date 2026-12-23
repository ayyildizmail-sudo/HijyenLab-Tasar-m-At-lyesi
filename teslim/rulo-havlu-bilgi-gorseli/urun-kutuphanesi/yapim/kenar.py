"""Paketlerin ust ve alt kenarini puruzsuzlestirir; uc dislerine ve logoya dokunmaz."""
import cv2, numpy as np
for f,e in (('paket_dresort_duz.png',50),('paket_fs.png',50),('paket_fix.png',25)):
    o=cv2.imread(f,-1); A=o[...,3].astype('f4'); h,w=A.shape; X=np.arange(w); q=np.clip(np.minimum(X-e,w-e-X)/25,0,1)[None]
    m=A>128; top=np.where(m.any(0),m.argmax(0),0).astype('f4'); bot=np.where(m.any(0),h-1-m[::-1].argmax(0),h-1).astype('f4'); G=lambda v:cv2.GaussianBlur(v.reshape(1,-1),(0,0),9)[0]
    y=np.arange(h)[:,None]; S=255*np.clip((y-G(top)[None]-1)/1.6+.5,0,1)*np.clip((G(bot)[None]-1-y)/1.6+.5,0,1); o[...,3]=(A*(1-q)+S*q).clip(0,255)
    
    if 'fs' in f: q=q.copy(); q[:,540:900]=0   # alttaki yari gorunen yazi oldugu gibi kalir
    k=o[...,3]>0; c=o[...,:3]; ic=cv2.erode((A>250).astype('u1'),np.ones((5,5))); o[...,:3]=np.where((ic==0)[...,None],cv2.inpaint(c.copy(),((ic==0)&k).astype('u1'),4,cv2.INPAINT_TELEA)*q[...,None]+c*(1-q[...,None]),c); cv2.imwrite(f,o)

    if 'fs' in f:      # ust kenardaki kirik izleri: cevredeki temiz film tonuyla kapatilir
        o=cv2.imread(f,-1); m=np.zeros(A.shape,'u1')
        for x,y,rx,ry in ((400,88,26,17),(1147,76,26,15),(430,354,12,10)): cv2.ellipse(m,(x,y),(rx,ry),0,0,360,255,-1)
        ok=((cv2.erode((o[...,3]>250).astype('u1'),np.ones((13,13)))>0)&(m==0)&(o[...,1]>195)).astype('f4'); c=o[...,:3].astype('f4'); b=lambda z:cv2.GaussianBlur(z,(0,0),9); F=b(c*ok[...,None])/np.maximum(b(ok),1e-4)[...,None]
        w=cv2.GaussianBlur(m,(0,0),4)[...,None]/255.; o[...,:3]=(c*(1-w)+F*w).clip(0,252); cv2.imwrite(f,o)
