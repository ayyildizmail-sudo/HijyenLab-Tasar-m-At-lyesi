import cv2,numpy as np
Y='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027/yapim/agac/'; F=Y+'uluslararasi/'
def yaz(ad,y,f):
    al=y[...,3]; m=(al>127).astype('u1'); ic=cv2.erode(m,np.ones((5,5))); c=y[...,:3].copy(); k=c.astype('f4')*ic[...,None]; s=ic.astype('f4')
    for r in(2,5,12,30): g=cv2.GaussianBlur(k,(0,0),r); q=cv2.GaussianBlur(s,(0,0),r); e=s<.01; yer=(q>.01)&e; k[yer]=(g/np.maximum(q,1e-6)[...,None])[yer]; s[yer]=1
    cv2.imwrite(f'd/{ad}_renk.png',k.clip(0,255)); cv2.imwrite(f'd/{ad}_alfa.png',cv2.GaussianBlur(al,(3,3),0)); fm=(f if f.ndim==2 else f[...,:3].max(2)).astype('f4'); cv2.imwrite(f'd/{ad}_yaldiz.png',np.clip(fm,0,255))
    L=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY).astype('f4'); a=cv2.GaussianBlur(L,(0,0),2); d=a-cv2.GaussianBlur(L,(0,0),14); d[cv2.dilate((abs(d)>16).astype('u1'),np.ones((9,9)))>0]*=.15; cv2.imwrite(f'd/{ad}_kabart.png',np.clip(128+d*7,0,255))
for a in 'ajlan cotto divan garson mehmet sahan vom'.split(): yaz(a,cv2.imread(Y+f'y_{a}.png',-1),cv2.imread(F+f'f_{a}.png',-1))
y=cv2.imread(Y+'y_divan.png',-1); f=cv2.imread(F+'f_divan.png',-1); h,w=y.shape[:2]; print(w,h)
c=y[...,:3].astype('f4'); x0,x1,y0,y1=int(w*.24),int(w*.755),int(h*.24),int(h*.72); b=c.copy()
# logo yerine ustteki ve alttaki kagit tonunun gecisi
ust=c[y0-14:y0-2,x0:x1].mean(0); alt=c[y1+2:y1+14,x0:x1].mean(0); ust=cv2.GaussianBlur(ust[None],(0,0),9)[0]; alt=cv2.GaussianBlur(alt[None],(0,0),9)[0]; t=np.linspace(0,1,y1-y0)[:,None,None]; g=ust[None]*(1-t)+alt[None]*t+np.random.default_rng(1).normal(0,1.,(y1-y0,x1-x0,1))
M=np.zeros((h,w),'f4'); M[y0:y1,x0:x1]=1; M=cv2.GaussianBlur(cv2.erode(M,np.ones((9,9))),(0,0),3)[...,None]; G=c.copy(); G[y0:y1,x0:x1]=g; b=c*(1-M)+G*M; bo=y.copy(); bo[...,:3]=b.clip(0,255); yaz('bos',bo,f)
lg=cv2.imread('hl.png',-1); W=int(w*.42); lg=cv2.resize(lg,(W,int(lg.shape[0]*W/lg.shape[1])),interpolation=cv2.INTER_AREA); a=lg[...,3:]/255.; hh=lg.shape[0]; X=(w-W)//2; Yy=(h-hh)//2; q=bo.copy(); r=q[Yy:Yy+hh,X:X+W,:3].astype('f4'); q[Yy:Yy+hh,X:X+W,:3]=r*(1-a)+np.float32([172,42,0])*a; yaz('hl',q,f)
cv2.imwrite('chk.jpg',cv2.resize(np.hstack([bo[...,:3],q[...,:3]]),None,fx=.6,fy=.6))
t=cv2.imread('yz.png',-1); a=t[...,3:]/255.; hh,W=t.shape[:2]; X=int(w*.4975-W/2); Yy=(h-hh)//2+58; q=bo.copy(); r=q[Yy:Yy+hh,X:X+W,:3].astype('f4'); q[Yy:Yy+hh,X:X+W,:3]=r*(1-a)+np.float32([26,16,163])*a; yaz('sira',q,f); cv2.imwrite('chk.jpg',cv2.resize(q[...,:3],None,fx=.6,fy=.6))
