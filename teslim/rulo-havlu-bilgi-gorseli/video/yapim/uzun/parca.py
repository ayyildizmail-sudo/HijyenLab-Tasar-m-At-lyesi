import cv2,numpy as np,glob
B='/root/.claude/projects/-home-user-HijyenLab-Tasar-m-At-lyesi/c509b059-886e-5aa6-90b7-63cad68a205d/tool-results/mcp-Huggingface_MCP-blob-'
def kes(f,ad,esik,atla=()):
    a=cv2.imread(f); hsv=cv2.cvtColor(a,cv2.COLOR_BGR2HSV); m=(hsv[...,1]>esik).astype('u1')
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9))); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5))); n,l,st,ce=cv2.connectedComponentsWithStats(m); k=0; R=[]
    for i in sorted(range(1,n),key=lambda i:(round(ce[i][1]/300),ce[i][0])):
        if st[i,4]<6000: continue
        o=(l==i).astype('u1'); c,_=cv2.findContours(o,0,1); o[:]=0; cv2.drawContours(o,c,-1,1,-1); o=cv2.morphologyEx(o,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(15,15))); hu=cv2.convexHull(np.vstack(c)); dol=o.sum()/max(cv2.contourArea(hu),1)
        if dol<.68: k+=1; continue
        o=cv2.erode(o,np.ones((3,3)),iterations=2)
        x,y,w,h=cv2.boundingRect(o); p=np.dstack([a,cv2.GaussianBlur(o*255,(0,0),1.1)])[y-4:y+h+4,x-4:x+w+4]; p=cv2.copyMakeBorder(p,6,6,6,6,0)
        if k not in atla: R.append(p)
        k+=1
    s=[cv2.resize(p,None,fx=.8,fy=.8,interpolation=3) for p in R]
    for j,p in enumerate(s): cv2.imwrite(f'par/{ad}{j}.png',p)
    return s
def ton(p,h=None,s=1,v=1):
    q=cv2.cvtColor(p[...,:3],cv2.COLOR_BGR2HSV).astype('f4'); q[...,0]=q[...,0] if h is None else h(q[...,0]); q[...,1]=(q[...,1]*s).clip(0,255); q[...,2]=(q[...,2]*v).clip(0,255); return np.dstack([cv2.cvtColor(q.astype('u1'),cv2.COLOR_HSV2BGR),p[...,3]])
def buk(p,g):   # yapragi egri buk
    h,w=p.shape[:2]; X,Y=np.meshgrid(np.arange(w,dtype='f4'),np.arange(h,dtype='f4')); return cv2.remap(p,X,Y+g*np.sin(np.pi*X/w)*h,1,borderMode=0)
F=kes(glob.glob(B+'1798106794305*')[0],'cicek',62); M=kes(glob.glob(B+'1798106809919*')[0],'mandalina',125)

[__import__('os').replace(f'par/cicek{i}.png',f'par_e3/x{i}.png') for i in(0,10)]
def soyuk(p):  # kabugu soyulmus (parcali kesilen) mandalinalari at
    q=cv2.cvtColor(p[...,:3],cv2.COLOR_BGR2HSV); m=(p[...,3]>200).astype('u1'); c,_=cv2.findContours(m,0,1); c=max(c,key=cv2.contourArea); return cv2.arcLength(c,True)**2/(4*np.pi*cv2.contourArea(c))
M=kes(glob.glob(B+'1798106809919*')[0],'mandalina',70); [__import__('os').replace(f,f.replace('par/','par_e2/x')) for f in glob.glob('par/mandalina*.png')]
def golgesil(p):
    q=cv2.cvtColor(p[...,:3],cv2.COLOR_BGR2HSV).astype(int); g=((q[...,1]<150)&(q[...,2]<250)).astype('u1'); X=np.arange(p.shape[1])[None]/p.shape[1]; Y=np.arange(p.shape[0])[:,None]/p.shape[0]
    kb=(q[...,1]>165).astype('u1'); kb=cv2.morphologyEx(kb,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(41,41))); kb=cv2.morphologyEx(kb,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(11,11))); c,_=cv2.findContours(kb,0,1); o=np.zeros_like(kb); cv2.drawContours(o,[max(c,key=cv2.contourArea)],-1,1,-1); o=cv2.erode(o,np.ones((3,3))); p=p.copy(); p[...,3]=np.minimum(p[...,3],cv2.GaussianBlur(o*255,(0,0),1)); return p
M0=M; M=[golgesil(p) for p in M]; print([round(soyuk(p),2) for p in M]); M=[M[0],M[2],M[9],M[10],M[8],M0[11]]
for j,p in enumerate(M): cv2.imwrite(f'par/mandalina{j}.png',p)
print(len(F),len(M),[m.shape for m in M])
def yap(c,ad,L):
    for j,p in enumerate(L): cv2.imwrite(f'par/{ad}{j}.png',p)
    return L
dil=[M[i] for i in(0,1,2,3,5)]
Li=yap(0,'limon',[ton(p,lambda h:np.where(h<34,h*.45+19.5,h),.84,1.0) for p in dil])
yp=max(M,key=lambda p:float((p[...,1].astype('f4')-p[...,2])[p[...,3]>200].mean())).copy(); q_=cv2.cvtColor(yp[...,:3],cv2.COLOR_BGR2HSV).astype('f4'); b_=cv2.GaussianBlur(np.minimum(q_[...,2],150),(0,0),7); q_[...,2]=(cv2.GaussianBlur(np.minimum(q_[...,2],120),(0,0),12)*.8+np.minimum(q_[...,2],125)*.3); q_[...,1]=q_[...,1]*0+185; q_[...,0]=q_[...,0].clip(44,54); yp[...,:3]=cv2.cvtColor(q_.clip(0,255).astype('u1'),cv2.COLOR_HSV2BGR); hh,ww=yp.shape[:2]; yp=cv2.warpAffine(cv2.copyMakeBorder(yp,90,90,90,90,0),cv2.getRotationMatrix2D((ww/2+90,hh/2+90),45,1),(ww+180,hh+180)); x,y,w,h=cv2.boundingRect((yp[...,3]>9).astype('u1')); yp=yp[y:y+h,x:x+w]
yp=cv2.resize(yp,(int(w*1.05),int(h*.62)),interpolation=3)
yp=cv2.copyMakeBorder(yp,70,70,4,4,0); T=[]
for g,h_,s_,v_ in((0,-3,.9,1.35),(.13,-7,.88,1.55),(-.16,0,.95,1.15),(.22,-9,.85,1.65),(-.08,-5,.9,1.45)): T.append(ton(buk(yp,g),lambda h,h_=h_:h+h_,s_,v_))
def filiz():
    C=np.zeros((620,620,4),'f4')
    for p,ac,s,dx,dy in((T[0],-150,.72,-105,30),(T[1],-32,.74,110,20),(T[3],-92,.5,2,-105)):
        h,w=p.shape[:2]; A=cv2.getRotationMatrix2D((w/2,h/2),-ac if 0 else -ac,s); A[0,2]+=310+dx-w/2; A[1,2]+=330+dy-h/2; q=cv2.warpAffine(p,A,(620,620)).astype('f4'); m=q[...,3:]/255; C[...,:3]=C[...,:3]*(1-m)+q[...,:3]*m; C[...,3:]=np.maximum(C[...,3:],q[...,3:])
    return C.clip(0,255).astype('u1')
yap(0,'cay',T+[filiz()])
def g(p):
    p=p.astype('f4'); m=p[...,3:]/255; v=p[...,:3]*m+np.float32([225,222,228])*(1-m); s=190/max(v.shape[:2]); v=cv2.resize(v,None,fx=s,fy=s,interpolation=3); return cv2.copyMakeBorder(v,0,200-v.shape[0],0,200-v.shape[1],0)
A=[cv2.imread(f,-1) for ad in('cicek','mandalina','limon','cay') for f in sorted(glob.glob(f'par/{ad}*.png'))]; R=[g(p) for p in A]
while len(R)%11: R.append(np.zeros((200,200,3),'f4'))
cv2.imwrite('t.jpg',np.vstack([np.hstack(R[i:i+11]) for i in range(0,len(R),11)]))
