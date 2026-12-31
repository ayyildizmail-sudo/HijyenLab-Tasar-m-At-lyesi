import cv2,numpy as np
RENK={'bordo':((.22,.006,.014),.80)}   # dogrusal RGB, isik kazanci
def ton(l,ad):
    (r,g,b),kz=RENK[ad]; Y=(l@np.float32([.07,.72,.21]))[...,None]/.62*kz
    return Y*np.float32([b,g,r])*1.35+np.clip(Y-1.0,0,None)*.35*np.float32([.25,.30,1])*.9
def boya(g,m,ad):   # g: BGR kare, m: kadran maskesi (yarim boy)
    m=m.astype('f4')/255; s=cv2.GaussianBlur(m,(0,0),1.6); gx=cv2.Sobel(cv2.GaussianBlur(m,(0,0),1.),cv2.CV_32F,1,0,scale=1/8); gy=cv2.Sobel(cv2.GaussianBlur(m,(0,0),1.),cv2.CV_32F,0,1,scale=1/8)
    k=np.clip((np.hypot(gx,gy)-.13)/.12,0,1); k=cv2.GaussianBlur(cv2.dilate(k,np.ones((5,5))),(0,0),1.); m=m*k+s*(1-k)     # bulanik kenarda taneyi yumusat, keskinde koru
    m=cv2.resize(m,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_LINEAR).clip(0,1); l=(g.astype('f4')/255)**2.2
    M=m[...,None]; h,w=m.shape; K3=np.ones((3,3),'u1')
    def dol(ic,son):   # saf bolgeden kenara dogru renk tasi
        ic=ic.astype('f4')[...,None]; N=son*1e-4; D=1e-4
        for z,ag in((1.2,1.),(3.,.06),(7.,.004)): N=N+ag*cv2.GaussianBlur(l*ic,(0,0),z); D=D+ag*cv2.GaussianBlur(ic,(0,0),z)[...,None]
        return N/D
    F=dol(cv2.erode((m<.03).astype('u1'),K3),l); B=dol(cv2.erode((m>.97).astype('u1'),K3),l)
    o=ton(l,ad)*M+l*(1-M); e=ton(B,ad)*M+F*(1-M); u=np.clip(np.minimum(M,1-M)/.05,0,1); o=o*(1-u)+e*u
    return (o.clip(0,1)**(1/2.2)*255+.5).astype('u1')
