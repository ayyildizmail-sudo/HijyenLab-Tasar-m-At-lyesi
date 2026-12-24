import cv2,numpy as np,sys
def yapistir(k,bez,cx,cy,hh,ac,ad):
    a=cv2.imread(k).astype('f4'); b=cv2.imread(bez,-1).astype('f4')
    c=b[...,:3]; g=c.mean(2,keepdims=True); c=g+(c-g)*.18; c=255*(c/255)**.72; b[...,:3]=c.clip(0,250)*(b[...,3:]/255)
    s=hh/b.shape[0]; M=cv2.getRotationMatrix2D((b.shape[1]/2,b.shape[0]/2),ac,s); M[0,2]+=cx-b.shape[1]/2; M[1,2]+=cy-b.shape[0]/2
    b=cv2.GaussianBlur(b,(0,0),max(.01,.45*(1/s-1))) if s<1 else b
    w=cv2.warpAffine(b,M,(a.shape[1],a.shape[0]),flags=cv2.INTER_LINEAR); m=w[...,3:]/255; a=(a*(1-m)+w[...,:3]).clip(0,255).astype('u1'); cv2.imwrite(ad,a); return a
if __name__=='__main__':
    A=yapistir('out/kare2.png','in/bez22.png',560,1110,700,-6,'in/y1.png'); cv2.imwrite('t.jpg',A)
