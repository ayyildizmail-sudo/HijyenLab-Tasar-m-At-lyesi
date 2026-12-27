import cv2,numpy as np
a=cv2.imread('m/hotel_room.hdr',-1).astype('f4'); H,W=a.shape[:2]
c=np.minimum(a,a*(9/np.maximum(a.max(2),9))[...,None]); e=a-c
# fazla isik kaybolmadan genis, yumusak bir lekeye dagitilir (toplam isik ayni)
th=(np.arange(H)+.5)/H*np.pi; w=np.sin(th)[:,None,None]; e=e*w; E=e.sum((0,1))
p=np.concatenate([e[:,-600:],e,e[:,:600]],1); b=cv2.GaussianBlur(p,(0,0),110)[:,600:-600]/np.maximum(w,.15); b*=E/(b*w).sum((0,1))
o=(c+b).astype('f4'); print('enerji',(a*w).sum((0,1)),(o*w).sum((0,1)),o.max()); cv2.imwrite('m/oda5.hdr',o)
