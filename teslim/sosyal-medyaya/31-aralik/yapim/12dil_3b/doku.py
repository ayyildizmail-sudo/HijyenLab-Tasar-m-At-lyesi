import cv2,numpy as np
K='/dev/shm/d12/'; hx=lambda h:np.float32([int(h[i:i+2],16) for i in(5,3,1)])
Q=[cv2.imread(K+f'q{i}.png',-1).astype('f4') for i in range(4)]; TC=['#7f1d2e','#f3e2bd','#4b1522','#f0dcae']
q=Q[0]; h,w=q.shape[:2]; al=q[...,3]; L=cv2.cvtColor(q[...,:3],cv2.COLOR_BGR2GRAY); ref=np.median(L[int(h*.3):int(h*.6),int(w*.3):int(w*.7)]); ic=(al>250); sh=np.where(ic,L/ref,1.)
sh=np.clip(sh,.45,1.12)**.75
g=cv2.GaussianBlur(L,(0,0),2); kb=np.clip(128+(g-cv2.GaussianBlur(L,(0,0),18))*4,0,255)
R=[('#c60c1b','#ffe3a0',1),('#f4e6cc','#ae0715',0),('#0b5a3c','#ffe3a0',1),('#f3c463','#960512',0)]   # kirmizi, fildisi, cam, altin
X=np.arange(w)[None]
def yap(ad,kp,i,r,buy=1.):
    P=cv2.imread(kp,-1).astype('f4'); B=Q[i][...,:3]; c=hx(TC[i]) ; c=np.float32(c)[:]; d=(c-B); m=((P[...,:3]-B)*d).sum(-1)/np.maximum((d*d).sum(-1),1); m=np.clip((m-.08)/.84,0,1); m[:,:int(w*.09)]=0; m[:,int(w*.91):]=0
    m[:int(h*.16)]=0; m[int(h*.86):]=0; ys,xs=np.nonzero(m>.5); ys,xs=(ys,xs) if len(ys) else (np.array([0,9]),np.array([0,9])); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1; f=min(.60*w/(x1-x0),(.52 if ad=='logonuz' else .40)*h/(y1-y0)) if buy else 1; M=np.float32([[f,0,w/2-f*(x0+x1)/2],[0,f,h*.49-f*(y0+y1)/2]]); m=cv2.warpAffine(m,M,(w,h),flags=cv2.INTER_CUBIC).clip(0,1)
    ze,ya,fo=R[r]; ze=hx(ze); ya=hx(ya)
    bant=np.zeros((h,w),'f4')
    for x0,ww in((.143,.013),(.163,.003)):
        for a in(x0,1-x0-ww): bant[:,int(a*w):int((a+ww)*w)]=1
    bant=cv2.GaussianBlur(bant,(0,0),.8)
    o=ze*sh[...,None]; o=o*(1-m[...,None])+ya*sh[...,None]**.5*m[...,None]; o=o*(1-bant[...,None])+hx('#ffcf70')*bant[...,None]
    met=np.maximum(bant,m*fo*.45); 
    if r==3: met=np.maximum(met,.75*(1-m))
    cv2.imwrite(f'd/{ad}_renk.png',o.clip(0,255)); cv2.imwrite(f'd/{ad}_yaldiz.png',met*255); cv2.imwrite(f'd/{ad}_kabart.png',kb+22*cv2.GaussianBlur(m*fo+bant,(0,0),1.5)); cv2.imwrite(f'd/{ad}_alfa.png',al)
RN=[0,1,3,2]
for k in range(12): yap(f'p{k}',K+f'kp{k}.png',k%4,RN[k%4] if k else 0,1.12)
yap('logonuz',K+'v/hlogo.png',0,1); yap('y27',K+'v/h2027.png',1,0)
for r in range(4): yap(f'b{r}',K+'q0.png',0,r)
import glob; S=[cv2.resize(cv2.imread(f'd/p{k}_renk.png'),(480,217)) for k in range(12)]; cv2.imwrite('/dev/shm/tmp/p.jpg',np.vstack([np.hstack(S[i:i+4]) for i in(0,4,8)]))
# hikaye paketi: fildisi, gercek HijyenLab logosu (kobalt)
r=cv2.imread('d/logonuz_renk.png').astype('f4'); b=cv2.imread('d/b1_renk.png').astype('f4'); lg=cv2.imread(K+'logo-w.png',-1).astype('f4')/255; W_=int(w*.40); lg=cv2.resize(lg,(W_,int(lg.shape[0]*W_/lg.shape[1])),interpolation=cv2.INTER_AREA if lg.shape[1]>W_ else cv2.INTER_CUBIC); a=lg[...,3:].clip(0,1); hh=lg.shape[0]; x0=(w-W_)//2; y0=int(h*.49-hh/2); b[y0:y0+hh,x0:x0+W_]=b[y0:y0+hh,x0:x0+W_]*(1-a)+hx('#1638c4')*a
cv2.imwrite('d/hlab_renk.png',b.clip(0,255))
import shutil; [shutil.copy(f'd/b1_{e}.png',f'd/hlab_{e}.png') for e in('yaldiz','kabart','alfa')]
print('logo',cv2.imread(K+'logo-w.png',-1).shape)
