"""Cekimdeki dali izler: ref kareden her kareye afin -> ag/iz_<ad>.npy"""
import cv2,numpy as np,sys
YB='/tmp/claude-0/s/063606834060/scratchpad/yb/k/'
S={'a':('2720',12,0,140,(300,430,900,1080)),'b':('2710',60,0,300,(1130,200,1560,640)),'c':('44579',270,215,340,(930,470,1520,1000)),'d':('46406',50,0,160,(200,60,900,700))}
ad=sys.argv[1]; v,rf,f0,f1,(x0,y0,x1,y1)=S[ad]; c=cv2.VideoCapture(YB+v+'.mp4'); c.set(1,f0); g=[]; cl=cv2.createCLAHE(3)
for f in range(f0,f1):
    ok,a=c.read()
    if not ok: break
    g.append(cl.apply(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY)))
r=rf-f0; m=np.zeros_like(g[0]); m[y0:y1,x0:x1]=255; p0=cv2.goodFeaturesToTrack(g[r],500,.01,8,mask=m); T=np.zeros((len(g),2,3)); T[r]=[[1,0,0],[0,1,0]]
for yon in(1,-1):
    p=p0.copy(); ok=np.ones(len(p),bool); i=r
    while 0<=i+yon<len(g):
        q,s,_=cv2.calcOpticalFlowPyrLK(g[i],g[i+yon],p,None,winSize=(31,31),maxLevel=4); b,_,_=cv2.calcOpticalFlowPyrLK(g[i+yon],g[i],q,None,winSize=(31,31),maxLevel=4); ok&=(s[:,0]==1)&(np.abs(b-p).max((1,2))<1.2); p=q; i+=yon
        A,inl=cv2.estimateAffinePartial2D(p0[ok],p[ok],ransacReprojThreshold=2.5); T[i]=A
print(ad,len(g),ok.sum(),T[0].round(2).tolist(),T[-1].round(2).tolist())
T=cv2.GaussianBlur(cv2.copyMakeBorder(T.reshape(-1,6),0,0,0,0,1),(1,9),0,sigmaY=1.6,borderType=cv2.BORDER_REPLICATE).reshape(-1,2,3) if ad!='c' else T
np.savez(f'ag/iz_{ad}.npz',T=T,f0=f0,ref=rf,v=v)
if ad=='d':
    c.set(1,rf); a=c.read()[1]; a=cv2.resize(a[:,150:1000],None,fx=2,fy=2,interpolation=2); a=(255*(a/255.)**.7).astype('u1')
    for x in range(200,1000,100): cv2.line(a,((x-150)*2,0),((x-150)*2,1440),(255,255,0),1); cv2.putText(a,str(x),((x-150)*2+3,22),0,.7,(0,255,255),2)
    for y in range(0,720,100): cv2.line(a,(0,y*2),(1700,y*2),(255,255,0),1); cv2.putText(a,str(y),(3,y*2+22),0,.7,(0,255,255),2)
    cv2.imwrite('t2.jpg',a)
