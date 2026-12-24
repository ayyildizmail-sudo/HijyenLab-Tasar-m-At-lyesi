import cv2,numpy as np
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
T=[l.split(' ',1)[1].split('@')[0] for l in open('/tmp/claude-0/s/063606834060/scratchpad/tara.txt').read().splitlines() if l]
def desen():
    """gercek havlu fotografindan (90) delikli yuzey, isigi duzlenmis"""
    b=cv2.imread('in/bez90.png',-1).astype('f4'); h,w=b.shape[:2]
    src=np.float32([[330,95],[760,30],[700,345],[340,300]]); W,H=430,270
    p=cv2.warpPerspective(b[...,:3].mean(2),cv2.getPerspectiveTransform(src,np.float32([[0,0],[W,0],[W,H],[0,H]])),(W,H),flags=cv2.INTER_CUBIC)
    p=p/G(p,16); p=p[14:-14,14:-14]; q=np.vstack([np.hstack([p,p[:,::-1]]),np.hstack([p[::-1],p[::-1,::-1]])]); return np.tile(q,(4,4))
def maske(a,kutu=(360,780,710,1360)):
    lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(int); L,A_,B_=cv2.split(lab); m=((L>168)&(abs(A_-128)<9)&(abs(B_-128)<11)).astype('u1')
    k=np.zeros_like(m); x0,y0,x1,y1=kutu; k[y0:y1,x0:x1]=1; m*=k; m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7))); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15)))
    n,l,st,_=cv2.connectedComponentsWithStats(m); o=np.zeros_like(m)
    for i in range(1,n):
        if st[i,4]>2500 and st[i,0]+st[i,2]<x1+1: o|=(l==i).astype('u1')
    return o
if __name__=='__main__':
    a=cv2.imread('out/kareA.png'); m=maske(a); d=desen(); cv2.imwrite('out/desen.png',(d[:900,:900]*150).clip(0,255))
    H,W=m.shape; f=a.astype('f4')
    def w(ac,s): return cv2.warpAffine(d,cv2.getRotationMatrix2D((700,480),ac,s)+np.float32([[0,0,-300],[0,0,300]]),(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)
    ust,alt=w(28,.62),w(-8,.62); y=np.arange(H)[:,None]; t=np.where(y<1035,ust,alt)
    e=G(cv2.erode(m,np.ones((3,3))).astype('f4'),1.6)[...,None]
    sh=G(f,2.2); r=sh*(np.clip(t,.45,1.25)[...,None]**1.15); r=(r-0)*.975; o=(f*(1-e)+r*e).clip(0,255).astype('u1'); cv2.imwrite('in/anaA.png',o)
    v=a.copy(); v[m>0]=(0,0,255); cv2.imwrite('t.jpg',np.hstack([v,o,cv2.resize(cv2.imread('out/desen.png'),(768,768))[:, :] if 0 else o[780:1360,330:768][:, :].repeat(1,0) if 0 else cv2.resize(o[780:1360,330:768],(1027,1360))]))
