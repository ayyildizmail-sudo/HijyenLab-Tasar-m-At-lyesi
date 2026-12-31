import cv2,numpy as np,sys
RENK={'bordo':((.22,.006,.014),.80),'bronz':((.42,.22,.09),1.15),'gul':((.62,.20,.16),1.2)}   # dogrusal RGB, isik kazanci
def boya(g,m,ad):   # g: uint8 BGR kare, m: uint8 maske
    (r,gg,b),kz=RENK[ad]; m=cv2.resize(m,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_CUBIC).astype('f4')/255; m=m.clip(0,1)[...,None]
    l=(g.astype('f4')/255)**2.2; Y=l@np.float32([.07,.72,.21]); Y=Y[...,None]/.62*kz          # kadran beyaz noktasi
    par=np.clip(Y-1.0,0,None)*.35; y=Y*np.float32([b,gg,r])*1.35+par*np.float32([.25,.30,1])*.9
    return ((l*(1-m)+y*m).clip(0,1)**(1/2.2)*255+.5).astype('u1')
