# film1.py "a:b" ya da liste | W | CIKTI
import sys,os; sys.path.insert(0,'/tmp/claude-0/s/063606834060/scratchpad/kn'); from kus import *
cv2.setNumThreads(1); FPS=24; W=int(sys.argv[2]); H=W*16//9; CI=sys.argv[3]; F=[int(x) for x in sys.argv[1].split(',')] if ':' not in sys.argv[1] else list(range(*[int(x) for x in sys.argv[1].split(':')]))
R=np.random.default_rng(4); oku=lambda n:(cv2.cvtColor(cv2.imread(K+f'pl/{n}.png',-1),cv2.COLOR_BGR2RGB)/65535.).astype('f4')**2.2
PL={g:oku(g+'_nizam') for g in('baz','ust','sol','sag','on','koz')}; bos=oku('on_nizambos'); PH,PW=bos.shape[:2]; UL=PW
sil=np.clip((np.arange(PH)/PH-.50)/.05,0,1)[:,None,None].astype('f4'); PL={g:a*sil for g,a in PL.items()}
# kus baskisinin yeri: iki baski farki
d=np.clip(((bos[...,1]-PL['on'][...,1])/(bos[...,1]+.02)-.06)/.30,0,1); by0=int(PH*.68); d[:by0]=0; d[int(PH*.82):]=0; d[:,:int(PW*.40)]=0; d[:,int(PW*.60):]=0; d=cv2.GaussianBlur(d,(0,0),1.2)
ys,xs=np.where(d>.6); LX,LY=(xs.min()+xs.max())/2/PW-.5,(PH-(ys.min()+ys.max())/2)/PW; ORAN=np.ones_like(bos); m_=cv2.dilate((d>.03).astype('f4'),np.ones((9,9))); m_=cv2.GaussianBlur(m_,(0,0),3)[...,None]; ORAN=1+m_*(np.clip((bos+.004)/(PL['on']+.004),1,8)-1)
print('logo',LX,LY,xs.max()-xs.min()) if 0 in F else 0
DX,DY=(xs.min()+(xs.max()-xs.min())*.30)/PW-.5,(PH-ys.min())/PW-.010      # kivilcimin dustugu nokta (ibik)
Yp,Xp=np.mgrid[:PH,:PW].astype('f4'); UZ=np.hypot(Xp/PW-.5-DX,(PH-Yp)/PW-DY)
def gur(n,h,w,sd): r=np.random.default_rng(sd); f=np.zeros((h,w),'f4'); [f.__iadd__(cv2.resize(r.normal(0,1,(k*h//w+1,k)).astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC)/k**.8) for k in n]; f-=f.min(); return f/f.max()
NG=gur((90,180,360,700),PH//2,PW//2,3); NG=cv2.resize(NG,(PW,PH)); ng2=gur((6,12,24,48,96,190),1920,1080,7); DUM=gur((3,6,12,24,48),2400,900,9); DUM=np.vstack([DUM[:1200],DUM[:1200][::-1]])
UZn=UZ/ .075+.35*(NG-.5)
KU=Kus(270000,1); ISI=KU.isi(); N=KU.N
# baslangic noktalari: baski uzerinden
j=R.choice(len(ys),N); P0=np.c_[(xs[j]+R.random(N))/PW-.5,(PH-ys[j]-R.random(N))/PW,np.zeros(N)]
uz0=UZn[ys[j],xs[j]]; TK=1.62+.42*uz0+R.random(N)*.28; SU=1.15+R.random(N)*.45; FA=R.random(N)*6.28; SA=.05+.09*R.random(N)
def rig(t):
    om=ar(t,(2.2,-.95),(3.05,-.85),(3.62,1.12),(3.85,1.05),(4.22,-.30),(4.42,-.22),(4.84,1.18),(5.0,1.12),(5.36,-.38),(5.5,-.3),(6.1,.75),(7,.75)); om2=ar(t-.085,(2.2,-.95),(3.05,-.85),(3.62,1.12),(3.85,1.05),(4.22,-.30),(4.42,-.22),(4.84,1.18),(5.0,1.12),(5.36,-.38),(5.5,-.3),(6.1,.75),(7,.75))
    ac=ar(t,(2.2,.35),(3.05,.5),(3.62,1.45),(4.22,1.25),(4.84,1.5),(5.36,1.25),(6.1,1.4),(7,1.4)); my=ar(t,(2.2,.80),(3.3,.90),(3.85,.93),(4.22,1.03),(4.84,.99),(5.36,1.10),(5.62,1.06),(6.2,.86),(7,.86)); ol=.90*ar(t,(2.2,.8),(3.6,1.),(5.45,1.),(5.62,.94),(6.32,6.5),(7,9)); mx=ar(t,(2.2,.01),(5.4,.02),(6.2,.10),(7,.1))
    return dict(om=om,bi=.25+(om2-om)*1.25-.25*(om<0),ac=ac,mx=mx,my=my,ol=ol,t=t,bas=ar(t,(2.2,.35),(3.05,.40),(3.62,-.22),(4.22,.10),(4.84,-.15),(5.36,.12),(5.8,-.1),(7,-.1)),kuy=ar(t,(2.2,0),(3.6,-.18),(4.3,.16),(4.95,-.18),(5.45,.16),(7,0)),ders=ar(t,(2.2,0),(3.62,-.10),(4.22,.40),(4.84,-.10),(5.36,.42),(6.1,.1),(7,.1)))
def cekir(t):
    B=KU.konum(**rig(max(t,2.2))); u=np.clip((t-TK)/SU,0,1); e=(u*u*(3-2*u))[:,None]; k=np.sin(np.pi*u); a=FA*.35+5.2*u+P0[:,1]*30
    P=P0*(1-e)+B*e; P[:,0]+=k*SA*np.cos(a); P[:,2]+=k*SA*np.sin(a); P[:,1]+=k*(.05*np.sin(a*1.3+FA)+.04); return P,u
def cek2(t): a,u=cekir(t); b,_=cekir(t-1/FPS); return a,(a-b),u
# savrulan korlar: kapali bicim
EM=[]
def yay(t,sel,P,V,om,g,yuk): n=len(sel); EM.append(np.c_[np.full(n,t),P[sel],V[sel]*FPS*g+R.normal(0,1,(n,3))*np.array([.05,.05,.03]),R.gamma(2.2,om/2.2,n),yuk*R.random(n)**2.2+.05,R.random(n)*6.28,ISI[sel]])
for f in range(int(1.6*FPS),int(6.4*FPS)):
    for ss in(0,.5):
        t=(f+ss)/FPS; P,V,u=cek2(t); can=np.where((u>.02))[0]; hz=np.linalg.norm(V[can],axis=1); w=.0010+hz; n=min(3600,len(can)//14)
        if n>50: yay(t,R.choice(can,n,p=w/w.sum()),P,V,.42,.42,1.)
EM=np.concatenate(EM)
def kor(t):
    a=t-EM[:,0]; k=(a>0)&(a<EM[:,7]*2.2); E=EM[k]; a=a[k]
    def yer(a):
        s_=(1-np.exp(-2.6*a))/2.6; Q=E[:,1:4]+E[:,4:7]*s_[:,None]; b=a**1.4; x,y=E[:,1],E[:,2]; Q[:,0]+=.10*b*np.sin(y*11+E[:,0]*3.1+a*3)+.045*b*np.sin(x*37+a*7+E[:,9]*.5); Q[:,1]+=.16*a**1.25+.05*b*np.cos(x*13-a*4+E[:,0]); Q[:,2]+=.10*b*np.sin(x*9+y*7+a*2); return Q
    P=yer(a); V=P-yer(np.maximum(a-1/FPS,0)); u=a/(E[:,7]*2.2); return P,V,(E[:,10]*.95)*(1-u)**.8,E[:,8]*(1-u)**1.2*(.65+.35*np.sin(E[:,9]+a*23))
def kivilcim(t):     # ilk dusen kivilcim
    if t>1.06: return None
    n=900; r=np.random.default_rng(5); g=r.random(n)**2*.34; tt=np.maximum(t-g,-.3); y=lambda q:DY+.46*(1.02-np.minimum(q,1.02))**1.0; x=lambda q:DX+.030*np.sin((1.02-q)*5.2)*(1.02-q)*2.2
    s_=.0016+.010*g; P=np.c_[x(tt)+r.normal(0,1,n)*s_*(g>.004),y(tt)+r.normal(0,1,n)*s_*(g>.004),np.zeros(n)+.01]; i=np.where(g<.012,1.,.75-1.6*g); return P,np.zeros((n,3)),i,np.where(g<.012,1.6,.35*np.exp(-g*7))
kn_=cv2.cvtColor(cv2.imread(K+'k/kanat.png'),cv2.COLOR_BGR2RGB).astype('f4')/255; kn_=cv2.resize(kn_,(1080,1920),interpolation=cv2.INTER_LANCZOS4) if kn_.shape[:2]!=(1920,1080) else kn_
def kes(a,cx,cy,z,hw): w=hw/z; x0,y0=cx*hw-w/2,(a.shape[0]-cy*hw)-w*16/9/2; M=np.array([[w/W,0,x0],[0,w/W,y0]],'f4'); return cv2.warpAffine(a,M,(W,H),flags=(cv2.INTER_AREA if w/W>1.6 else cv2.INTER_CUBIC)|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
def kare(f):
    t=f/FPS; z=np.exp(ar(t,(0,np.log(2.75)),(1.5,np.log(2.95)),(3.35,0),(9,0))) if t<3.35 else 1.0; g=float(np.clip((2.95-z)/(1.95),0,1)); g=np.log(2.95/min(z,2.95))/np.log(2.95); cx=.5+LX*(1-g); cy=(LY-.02)*(1-g)+.889*g; ZM=(cx,cy,z)
    O=W/540
    if t<6.45:
        L=[]; ys_=1.
        if t<1.06: L.append(kivilcim(t))
        if t>1.6:
            P,V,u=cek2(t); y=u>0; pr=.055*np.minimum(1,.10+u*1.2)*ar(t,(3,.8),(3.7,1.15),(5.4,1.15),(6.2,2.2),(7,3)); tw=.75+.5*np.sin(FA*3+t*19); L.append((P[y],V[y],ISI[y]*(.90+.10*np.sin(t*13+P[y,0]*20+P[y,1]*14))+.18*(1-u[y]),(pr*tw)[y])); 
            q=kor(t); L.append((q[0],q[1],q[2],q[3]*.30))
        im=np.zeros((H,W,3),'f4')
        for P,V,i,p in L: im+=sac(P,V,renk(i)*(p*O**2*(z**1.3 if len(P)>1000 else 26*O**0))[:,None].astype('f4') if np.ndim(p) else 0,W,H,ZM,6)
        kk=cv2.resize(im,(W//8,H//8),interpolation=cv2.INTER_AREA); en=float(im.mean()); sol=float(im[:,:W//2].mean()); sag=float(im[:,W//2:].mean()); alt=float(im[H//2:].mean())
        im=parla(im,W)
        # paket ve zemin
        kp=1.6+.35*np.sin(t*2.3)+.18*np.sin(t*7.1); yan=yum(t,1.0,1.15)*(1-yum(t,2.4,3.3)); Lb=ar(t,(0,2.5),(1.5,2.1),(3.2,1.9),(9,1.9)); up=min(2.4,en*26)*yum(t,2.2,3.2)
        if t<=1.06: spk=.35*np.exp(-((1.02-t)/.35)**2)
        else: spk=0
        z0=PL['baz']*Lb+PL['koz']*(.55*kp/1.6+up*.12)
        z0=z0+PL['ust']*(up*.55)+PL['sol']*(min(2,sol*22)*yum(t,2.2,3.2)*.35)+PL['sag']*(min(2,sag*22)*yum(t,2.2,3.2)*.35)+PL['on']*np.array([.95,.62,.85],'f4')*(yan*(1.0+.12*np.sin(t*31)+.10*np.sin(t*47))*.36+spk*.7)
        if t>1.0:
            on=np.clip((t-1.02)*2.1-UZn+.28,0,1)*(1 if t<3.4 else 0); git=np.clip(((t-1.70)/.42-UZn)*3.5,0,1)[...,None]; z0=z0*(1+(ORAN-1)*git)
            if t<3.2:
                ke=np.exp(-((t-1.02)*2.1-UZn-.02)**2/.012); ic=np.clip(.42+.50*NG+.16*np.sin(NG*22-t*9)+.55*ke,0,1.05); A=(d*np.clip(on*4,0,1)*(1-git[...,0])); z0+=renk(ic.ravel()).reshape(PH,PW,3).astype('f4')*(A*1.25)[...,None]
        b=kes(z0,cx,cy,z,PW)
        # zeminde yansima
        yer=H-((.262-cy)*z*W+H/2); 
        if yer<H and t>1.6:
            M=np.array([[1,0,0],[0,-1,2*yer]],'f4'); ya=cv2.warpAffine(cv2.GaussianBlur(cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),2*O,sigmaY=9*O),np.array([[1,0,0],[0,-1,2*yer/4]],'f4'),(W//4,H//4)); ya=cv2.resize(ya,(W,H)); yy=np.arange(H)[:,None,None]; b+=ya*np.clip((yy-yer)/(W*.03),0,1)*.16*(.6+.8*np.clip(kes(PL['baz'],cx,cy,z,PW)*9,0,1))
        dm=kes(np.roll(DUM,-int(t*60),0)[:1600],.5,.889,1.,900)[...,None]; is_=cv2.resize(cv2.GaussianBlur(kk,(0,0),W/8*.10),(W,H)); b+=is_*np.clip(dm*1.9-.55,0,1)**1.6*np.array([1.15,.55,.22],'f4')*.8
        im=np.maximum(im,0)**1.18*1.55; o=ton(b*1.0+im)
    else: o=np.zeros((H,W,3),'f4')
    if t>5.95:
        y=t-6.1; zz=1.16-.045*max(0,y)+.10*np.exp(-max(0,y)*3.2); fo=kes(kn_,.5,.889,zz,1080); fo=np.clip((fo-.5)*1.06+.5,0,1); n=cv2.resize(ng2,(W,H)); rr=np.hypot(np.linspace(-1,1,W)[None],np.linspace(-1.5,1.5,H)[:,None]); s_=(t-6.12)/.52*1.75-rr*.55-.62*n+.22; a=np.clip(s_*7,0,1)[...,None]; ke=np.exp(-(s_/.085)**2)[...,None]; ic=np.exp(-np.clip(s_,0,9)/.16)[...,None]*(s_>0)[...,None]
        be=ar(t,(5.95,0),(6.25,1.),(6.45,.9),(6.8,0),(9,0)); o=o*(1-a)+fo*a; hot=renk(np.clip(.38+.62*n.ravel(),0,1)).reshape(H,W,3); fl=ar(t,(5.95,0),(6.2,.85),(6.5,.45),(6.85,0),(9,0)); o=1-(1-o)*(1-np.clip(hot*(ke*1.0+ic*.35)+hot*fl*(1-a*.6),0,1))
        # ustunde yukselen korlar
        r=np.random.default_rng(21); m=420; b0=r.random(m)*3.4; ya=((t*.55*(.5+r.random(m))+b0)%1.0); P=np.c_[r.random(m)*1.1-.55+.05*np.sin(ya*9+b0*5),ya*2.1-.15,r.random(m)*.7-.1]; V=np.c_[.002*np.cos(ya*9),np.full(m,.022),np.zeros(m)]; e=sac(P,V,renk(.75-.35*ya+.1*r.random(m))*((.6+r.random(m)*2.2)*np.sin(np.pi*ya)*9*yum(t,6.3,6.7))[:,None]*O**1.2,W,H,adim=8); o=1-(1-o)*(1-ton(parla(cv2.GaussianBlur(e,(0,0),.8*O),W))*.9)
    vg=1-.28*np.clip(np.hypot(np.linspace(-1,1,W)[None],np.linspace(-1,1,H)[:,None])-.75,0,1)[...,None]; o=o*vg; o=o+np.random.default_rng(f).normal(0,.008,(H,W,1)); cv2.imwrite(f'{CI}/{f:04d}.png',(np.clip(o,0,1)[:,:,::-1]*255+.5).astype('u1'))
for f in F: kare(f)
