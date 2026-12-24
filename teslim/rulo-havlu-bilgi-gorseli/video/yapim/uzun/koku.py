"""Koku: nefes cami bugular, gercek havlu cami siler, koku ortaya cikar. 24 fps"""
from motor import *
F=24; Y=yazilar('koku'); KL='/tmp/claude-0/s/063606834060/scratchpad/insan/cov/k/'
# klip, bas kare, kaynak kare/film karesi, merkez x, merkez y, bugu rengi (BGR), kazanc, yazilar
S_=[('ko100',243,.78,965,540,(214,222,232),(1.22,1.0,1.02,1.18),'a'),('ko81',60,1.6,1030,600,(206,178,236),(1.25,1.0,1.1,1.3),'b'),('ko72',330,1.,930,540,(186,222,190),(1.12,1.0,1.0,1.02),'c'),('ko35',58,.62,1180,540,(150,196,250),(1.08,1.0,1.02,1.05),'d'),('ko3',16,.9,1090,500,(160,232,250),(1.05,1.0,1.02,1.08),'e')]
I0=3.0; BU,SI,DU=.5,1.25,1.75; D=BU+SI+DU; T0=[0]+[I0+D*k for k in range(5)]   # T0[k]: k. sahneye bugu baslangici
SON=T0[5]; N=int((SON+BU+SI+3.0+3.8)*F); CR=np.float32([206,222,234]); _c={}
hv=cv2.rotate(cv2.imread('../post/acik.png',-1),cv2.ROTATE_90_CLOCKWISE); hv=cv2.rotate(hv,cv2.ROTATE_90_COUNTERCLOCKWISE); hw=20*34.; havlu=Parca(hv,hw); hh=hw*hv.shape[0]/hv.shape[1]
pk=Parca('bos20.png',13.7*34)
def klip(k,t):
    ad,b,h,cx,cy,_,(kz,_a,_b,sat),_y=S_[k]; f=b+int(round(max(t,0)*F*h)); c,p,im=_c.get(ad,(None,-1,None))
    if c is None or f<p: c=cv2.VideoCapture(KL+ad+'.mp4'); p=-1; c.set(1,max(f-1,0)); p=max(f-1,0)-1
    while p<f:
        if not c.grab(): break
        p+=1
    ok,a=c.retrieve(); im=a if ok else im; _c[ad]=(c,p,im); a=im.astype('f4'); HH=a.shape[0]
    z=(HH/H)/(1.03+.012*t); M=np.float32([[z,0,cx-z*W/2],[0,z,min(max(cy,z*H/2),HH-z*H/2)-z*H/2]]); a=cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=1).clip(0,255)
    if k==0:   # kolyedeki yazi silinir, yuz aydinlanir
        y0,y1,x0,x1=1230,1640,440,960; r=a[y0:y1,x0:x1]; o=G(cv2.morphologyEx(r,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(41,41))),7); q=np.zeros((y1-y0,x1-x0),'f4'); q[45:-45,45:-45]=1; q=G(q,16)[...,None]; a[y0:y1,x0:x1]=r*(1-q)+o*q
        a=255*(a/255)**.80
    a+=.55*(a-G(a,2.2)); g=a.mean(2,keepdims=True); a=((g+(a-g)*sat)*kz).clip(0,255); return a*(1-(.45*np.clip(1-np.abs(sy-.67)/.24,0,1)**.8 if k==4 else .55*np.clip((sy-.52)/.25,0,1) if k==0 else .42*np.clip(1-sy*2.6,0,1))[...,None])
_n=np.random.default_rng(8); BN=cv2.resize(G(_n.normal(0,1,(48,27)),2.2),(W,H),interpolation=2); BN=BN/BN.std()
def bugu(a,k,g):
    """g 0-1: cam bugusu"""
    if g<=0: return a
    s=cv2.resize(a,(W//8,H//8),interpolation=3); s=cv2.resize(G(s,1+7*g),(W,H),interpolation=1); q=(g*(.60+.05*BN))[...,None]; b=s*(1-q)+np.float32(S_[k][5])*q; m=min(1,g*1.6); return a*(1-m)+b*m
# silme yolu: ustten alta S. 4 ucta doner
YOL=np.float32([[-420,300],[1500,430],[1420,900],[-380,980],[-300,1440],[1560,1560]]); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(YOL,axis=0),axis=1))]; L/=L[-1]
_u=np.linspace(0,1,1200); PY=np.stack([np.interp(_u,L,YOL[:,j]) for j in(0,1)],1); k_=np.hanning(141); k_/=k_.sum(); PY=np.stack([np.convolve(np.pad(PY[:,j],70,'edge'),k_,'valid') for j in(0,1)],1)
def yer(u,son=False):
    u=kl(u); p=np.array([np.interp(u*1199,np.arange(1200),PY[:,j]) for j in(0,1)])
    d=np.interp(min(u+.02,1)*1199,np.arange(1200),PY[:,0])-np.interp(max(u-.02,0)*1199,np.arange(1200),PY[:,0]); r=-9*np.tanh(d/60)
    if son: q=e5((u-.80)/.20); p=p*(1-q)+np.array([540,1010])*q; r*=1-q
    return p[0],p[1],r
_mk={}
def silik(u,son):
    """silinmis alan (1=temiz), 1/4 olcek"""
    m=np.zeros((H//4,W//4),'u1'); n=int(150*kl(u))
    for j in range(n+1):
        x,y,r=yer(j/150.,son); b=cv2.boxPoints(((x/4,y/4),(hw*.94/4,hh*.95/4),r)); cv2.fillConvexPoly(m,np.int32(b),255)
    m=G(m/255.,2.2); m=cv2.resize(m,(W,H),interpolation=1)
    if u>.88: m=np.maximum(m,e5((u-.88)/.12))
    return m
SR=cv2.resize(G(_n.normal(0,1,(480,20)),.7),(W,H),interpolation=1)   # su izi
def yz(S,ad,t,b,s,renk=None):
    c=1-e5((t-s+.35)/.35)
    for j in(1,2,3):
        if ad+str(j) in Y: S.yaz(Y,ad+str(j),eo((t-b-.14*(j-1))/.7),c)
def kare(i):
    t=i/F; k=max(j for j in range(6) if T0[j]<=t+1e-6); u=t-T0[k]
    if k==0: a=klip(0,t); si=2
    elif u<BU: a=bugu(klip(k-1,t-(T0[k-1]+(BU if k>1 else 0))),k-1,e5(u/BU)); g=e5((u-BU*.55)/(BU*.45)); si=2
    else: si=(u-BU)/SI; a=None
    if k>0 and si<=1.0 or (k>0 and u<BU):
        if k<5: yeni=klip(k,max(u-BU,0))
        else: yeni=np.ones((H,W,1),'f4')*CR*ISIK[...,None]
        if u<BU:     # tam buguda klip degisir
            if k<5 and g>0: a=a*(1-g)+bugu(yeni,k,1.)*g
        else:
            m=silik(si,k==5)[...,None]; m=(m+.05*SR[...,None]*m*(1-m)*4).clip(0,1); a=(bugu(yeni,k,1.) if k<5 else bugu(klip(4,t-T0[4]-BU),4,1.))*(1-m)+yeni*m
    elif a is None: a=klip(k,u-BU) if k<5 else np.ones((H,W,1),'f4')*CR*ISIK[...,None]
    gr=GR[...,None]; S=Sahne(a-gr if k<5 else a-gr*0); 
    if k==5 and u<BU+.01: S.z-=gr
    # yazi sirasi: goruntunun ustunde, havlunun altinda
    if k==0: yz(S,'a',t,.25,I0)
    elif k<5: yz(S,S_[k][7],u,BU+SI*(.9 if k==4 else .42),D)
    if k<5 and k>0 and u<BU: pass
    if k>0 and 0<=si<=1 and k<5: 
        n=5; xs=[yer(si+(q/n-.5)*.5/(SI*F),False) for q in range(n)]; x,y,r=xs[n//2]; S.koy(havlu,x,y,r,10,yuk=5)
    if k==5 and u>=BU:
        v=u-BU-SI; x,y,r=yer(min(si,1),True); q2=e5((v-2.9)/.7); S.koy(havlu,x,y-1900*q2,r,10*(1-kl(v/.3)),yuk=5)
        g=(v-.15)/.6
        if g>0: S.koy(pk,300+240*q2,1420-620*q2+10*0,-7+3*q2+(1-eb(g,1.6))*-30,260*(1-e5(g)),olc=1+.66*q2,yuk=12)
        yz(S,'f',v,.1,3.0)
        for ad,b in(('g1',3.25),('g2',3.45),('g3',3.8)): S.yaz(Y,ad,eo((v-b)/.7))
    return S.son(i)
if __name__=='__main__': print(N,N/F,T0) if sys.argv[1]!='1' else 0; calis('koku_k',kare,N)
