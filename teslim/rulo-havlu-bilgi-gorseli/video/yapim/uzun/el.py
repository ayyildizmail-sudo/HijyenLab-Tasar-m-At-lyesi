"""Elde tutulan kart -> gercek 7x12 paket. klip/tut20.mp4"""
import cv2,numpy as np,sys
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s)
c=cv2.VideoCapture('klip/tut20.mp4'); F=[]
while 1:
    ok,a=c.read()
    if not ok: break
    F.append(a)
print(len(F))
def mavi(a):
    h=cv2.cvtColor(a,cv2.COLOR_BGR2HSV); m=((h[...,0]>100)&(h[...,0]<128)&(h[...,1]>95)&(h[...,2]>40)).astype('u1')*255; m[:, :330]=0; m[:,900:]=0
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((41,41),'u1')); n,l,s,_=cv2.connectedComponentsWithStats(m); return (l==1+s[1:,4].argmax()).astype('u1')*255
# izleme: ref kareye gore benzerlik donusumu
g0=cv2.cvtColor(F[0],cv2.COLOR_BGR2GRAY); m0=mavi(F[0]); p0=cv2.goodFeaturesToTrack(g0,120,.01,6,mask=cv2.erode(m0,np.ones((5,5)))); M=[np.eye(3)]; p=p0.copy(); gp=g0; okm=np.ones(len(p0),bool)
for a in F[1:]:
    g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY); q,st,_=cv2.calcOpticalFlowPyrLK(gp,g,p,None,winSize=(31,31),maxLevel=4); okm&=st[:,0]>0
    A,inl=cv2.estimateAffinePartial2D(p0[okm],q[okm],ransacReprojThreshold=2.5); M.append(np.vstack([A,[0,0,1]])); p=q; gp=g
M=np.array(M); k=np.hanning(9)[1:-1]; k/=k.sum(); Ms=M.copy()
for i in range(2):
    for j in range(3): Ms[:,i,j]=np.convolve(np.pad(M[:,i,j],3,'edge'),k,'valid')
print('nokta',okm.sum(),'son',M[-1].round(3).tolist())
c0=max(cv2.findContours(m0,0,2)[0],key=cv2.contourArea)[:,0]; tr=c0[(c0@[1,-.33]).argmax()]; tl=c0[(c0@[-.33,-1]).argmax()]; br=c0[(c0@[.6,1]).argmax()]; print('kose',tl,tr,br)
ux=(tr-tl)/np.linalg.norm(tr-tl); cm=np.linalg.norm(tr-tl)/5.4; uy=np.array([-ux[1],ux[0]])
PK=cv2.imread('../otel/mendil_7x12_marriott.png',-1).astype('f4'); ph,pw=PK.shape[:2]
SX,SY=-3.0,.5      # paketin sol ust kosesi, kart kosesine gore cm
o=tl+ux*cm*SX+uy*cm*SY; Q=np.float32([o,o+ux*cm*12,o+ux*cm*12+uy*cm*7,o+uy*cm*7])
def kare(i):
    a=F[i].astype('f4'); H,W=a.shape[:2]; mm=mavi(F[i]); ye=cv2.cvtColor(F[i],cv2.COLOR_BGR2YCrCb).astype('f4')
    q=cv2.perspectiveTransform(Q[None],Ms[i])[0]; P=cv2.getPerspectiveTransform(np.float32([[0,0],[pw,0],[pw,ph],[0,ph]]),np.float32(q)); s=cv2.INTER_AREA
    im=PK.copy(); im[...,:3]*=im[...,3:]/255; k=np.linalg.norm(q[1]-q[0])/pw; im=G(im,.45/k) if k<1 else im; w=cv2.warpPerspective(im,P,(W,H),flags=1); al=w[...,3:]/255
    sk=((ye[...,1]>136)&(ye[...,2]<127)&(ye[...,0]>45)).astype('u1')*255; sk[:, 850:]=0; sk=cv2.morphologyEx(sk,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(7,7))); n,l,st,_=cv2.connectedComponentsWithStats(sk); sk=(l==1+st[1:,4].argmax()).astype('u1')*255
    hs=cv2.cvtColor(F[i],cv2.COLOR_BGR2HSV); mv=((hs[...,0]>100)&(hs[...,0]<128)&(hs[...,1]>110)).astype('u1')*255; mv=cv2.morphologyEx(mv,cv2.MORPH_OPEN,np.ones((5,5),'u1')); sk=cv2.morphologyEx(sk,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(21,21))); sk[mv>0]=0
    cn,hi=cv2.findContours(sk,cv2.RETR_CCOMP,2); [cv2.drawContours(sk,cn,q_,255,-1) for q_ in range(len(cn)) if hi[0][q_][3]>=0 and cv2.contourArea(cn[q_])<2600 and cv2.mean(mv,cv2.drawContours(np.zeros_like(sk),cn,q_,255,-1))[0]<40]
    sk=(sk>0).astype('f4'); el=G(cv2.erode(sk,np.ones((3,3))),1.3)[...,None]
    kq=np.float32([tl-ux*cm*.12-uy*cm*.12,tl+ux*cm*5.55-uy*cm*.12,tl+ux*cm*5.55+uy*cm*8.9,tl-ux*cm*.12+uy*cm*8.9]); kq=cv2.perspectiveTransform(kq[None],M[i])[0]; kk=np.zeros((H,W),'u1'); cv2.fillConvexPoly(kk,np.int32(kq),255); mm=cv2.bitwise_and(cv2.dilate(mv,np.ones((13,13),'u1')),cv2.dilate(kk,np.ones((13,13),'u1')))|cv2.bitwise_and(mm,kk)
    # kart kalan kismi: arka plan ile doldur
    r=cv2.dilate(mm,np.ones((9,9),'u1')); r[(sk>0)]=0; bx=cv2.boundingRect(r); y0,y1,x0,x1=max(bx[1]-40,0),bx[1]+bx[3]+40,max(bx[0]-40,0),bx[0]+bx[2]+40; b=F[i].copy(); z=cv2.resize(b[y0:y1,x0:x1],None,fx=.25,fy=.25,interpolation=3); zm=cv2.resize(np.maximum(r,(sk*255).astype('u1'))[y0:y1,x0:x1],(z.shape[1],z.shape[0])); z=cv2.inpaint(z,(zm>20).astype('u1'),4,cv2.INPAINT_TELEA); z=cv2.resize(z,(x1-x0,y1-y0),interpolation=2).astype('f4'); rr=G(r[y0:y1,x0:x1]/255.,2)[...,None]; a[y0:y1,x0:x1]=a[y0:y1,x0:x1]*(1-rr)+G(z,6)*rr
    # el golgesi pakette, paket golgesi arkada
    a*=1-.30*np.roll(G(w[...,3]/255,22),(26,14),(0,1))[...,None]*(1-al)
    gs=np.roll(G(sk,11),(-7,9),(0,1))[...,None]; u=np.linspace(0,1,W,dtype='f4')[None,:,None]
    pk=w[...,:3]*np.float32([.97,.98,.97])*.80*(1-.42*gs)+7*al; a=a*(1-al)+pk; e=el*(al>0); org=F[i].astype('f4'); a=a*(1-el)+org*el
    bk=np.float32([tl+ux*cm*u_+uy*cm*v_ for u_,v_ in((-1.2,4.),(1.6,4.),(1.6,8.6),(-1.2,8.6))]); bk=cv2.perspectiveTransform(bk[None],Ms[i])[0]; bm=np.zeros((H,W),'u1'); cv2.fillConvexPoly(bm,np.int32(bk),1)
    iz=((org[...,0]-org[...,2]>14)&(bm>0)&(al[...,0]<.5)).astype('u1'); iz=G(cv2.dilate(iz,np.ones((5,5),'u1')),1.3)[...,None]; gr=np.minimum(a.mean(2,keepdims=True)*.6,42)*np.float32([1.04,1,1]); return (a*(1-iz)+gr*iz).clip(0,255)
if __name__=='__main__' and len(sys.argv)>1:
    R=[cv2.resize(kare(i).astype('u1'),(1100,619),interpolation=3) for i in map(int,sys.argv[1].split(','))]; cv2.imwrite('t.jpg',np.vstack([np.hstack(R[j:j+2]) for j in range(0,len(R),2)]))
