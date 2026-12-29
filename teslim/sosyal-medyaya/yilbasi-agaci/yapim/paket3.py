# foto-paketten uc boyutlu paket verisi: renk, yaldiz, kabarti
import cv2,numpy as np
for a in 'ajlan cotto divan garson mehmet mov sahan vom zehra'.split():
    y=cv2.imread(f'/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027/yapim/agac/uluslararasi/y_{a}.png',-1); f=cv2.imread(f'/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027/yapim/agac/uluslararasi/f_{a}.png',-1); h,w=y.shape[:2]; al=y[...,3]; m=(al>127).astype('u1')
    c=y[...,:3].copy(); ic=cv2.erode(m,np.ones((5,5))); c=cv2.inpaint(c,(1-ic).astype('u1'),7,cv2.INPAINT_TELEA) if 0 else c
    k=c.astype('f4')*ic[...,None]; s=ic.astype('f4')
    for r in(2,5,12,30): g=cv2.GaussianBlur(k,(0,0),r); q=cv2.GaussianBlur(s,(0,0),r); e=s<.01; yer=(q>.01)&e; k[yer]=(g/np.maximum(q,1e-6)[...,None])[yer]; s[yer]=1
    cv2.imwrite(f'd/{a}_renk.png',k.clip(0,255)); cv2.imwrite(f'd/{a}_alfa.png',cv2.GaussianBlur(al,(3,3),0))
    fm=(f if f.ndim==2 else f[...,:3].max(2)).astype('f4'); cv2.imwrite(f'd/{a}_yaldiz.png',np.clip(fm,0,255))
    L=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY).astype('f4'); d=cv2.GaussianBlur(L,(0,0),2)-cv2.GaussianBlur(L,(0,0),14); d[cv2.dilate((abs(cv2.GaussianBlur(L,(0,0),2)-cv2.GaussianBlur(L,(0,0),14))>16).astype('u1'),np.ones((9,9)))>0]*=.15; cv2.imwrite(f'd/{a}_kabart.png',np.clip(128+d*7,0,255))
    print(a,w,h)
