# film2.py "liste|a:b" CIKTI [W]  : 8.2 sn sonrasi (kare = genel zaman*24)
import sys,json,glob; sys.path.insert(0,'/tmp/claude-0/s/063606834060/scratchpad/kn'); from kus import *
cv2.setNumThreads(1); FPS=24; F=[int(x) for x in sys.argv[1].split(',') if x] if ':' not in sys.argv[1] else list(range(*[int(x) for x in sys.argv[1].split(':')])); CI=sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 1080; H=W*16//9; O=W/540
TT,TM,TE,TU,TB,TS_=8.35,10.95,13.60,16.30,22.45,25.05     # tepsi, mangal, el, urun, bina, son
def gur(n,h,w,sd): r=np.random.default_rng(sd); f=np.zeros((h,w),'f4'); [f.__iadd__(cv2.resize(r.normal(0,1,(k*h//w+1,k)).astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC)/k**.8) for k in n]; f-=f.min(); return f/f.max()
NW=cv2.resize(gur((6,12,24,48,96,190),1920,1080,7),(W,H)); DUM=gur((3,6,12,24,48),2400,900,9); DUM=np.vstack([DUM[:1200],DUM[:1200][::-1]]); N1=gur((4,9,18),960,540,31); N2=gur((4,9,18),960,540,32); IN=gur((60,130,260,500),1920,1080,5)
fo=lambda p:cv2.cvtColor(cv2.imread(K+p),cv2.COLOR_BGR2RGB).astype('f4')/255
Xn,Yn=np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H)); Xn=Xn.astype('f4'); Yn=Yn.astype('f4')
def cam(a,cx,cy,z,rot=0,kay=None):      # cx,cy 0-1 merkez, z buyutme, rot derece; kay: ek yer degistirme (px)
    h,w=a.shape[:2]; s_=w/z/W; c,n=np.cos(np.radians(rot))*s_,np.sin(np.radians(rot))*s_; M=np.array([[c,-n,cx*w-c*W/2+n*H/2],[n,c,cy*h-n*W/2-c*H/2]],'f4')
    if kay is None: return cv2.warpAffine(a,M,(W,H),flags=(cv2.INTER_AREA if s_>1.6 else cv2.INTER_CUBIC)|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
    x,y=np.meshgrid(np.arange(W,dtype='f4'),np.arange(H,dtype='f4')); mx=M[0,0]*x+M[0,1]*y+M[0,2]; my=M[1,0]*x+M[1,1]*y+M[1,2]; return cv2.remap(a,mx+kay[0]*s_,my+kay[1]*s_,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def duman(t,hiz,sx=1.,es=.45,kuv=1.6,w0=900):
    a=np.roll(DUM,-int(t*hiz),0)[:1600]; b=np.roll(DUM[:,::-1],-int(t*hiz*1.45+700),0)[:1600]; q=(a*.6+b*.5)[:, :int(900*sx)]; q=cv2.resize(q,(W,H),interpolation=cv2.INTER_LINEAR); return np.clip((q-es)/(1-es),0,1)**kuv
def isla(o,k,renk_=(1.,.93,.86)): return 1-(1-o)*(1-np.clip(k,0,1)[...,None]*np.array(renk_,'f4'))
def akim(t,g):      # sicak hava titremesi / duman akisi
    a=cv2.resize(np.roll(N1,-int(t*70),0),(W,H)); b=cv2.resize(np.roll(N2,-int(t*90),0),(W,H)); return (a-.5)*g*O*2,(b-.5)*g*O*2
def gec(o,n,t,cx=0,cy=0,sure=.60):       # kor kenarli gecis: o -> n
    rr=np.hypot(Xn-cx,(Yn-cy)*1.6); s_=t/sure*2.1-rr*.62-.62*NW+.22; a=np.clip(s_*7,0,1)[...,None]; ke=np.exp(-(s_/.085)**2)[...,None]; ic=(np.exp(-np.clip(s_,0,9)/.16)*(s_>0))[...,None]; hot=renk(np.clip(.38+.62*NW.ravel(),0,1)).reshape(H,W,3).astype('f4'); on=np.exp(-np.clip(-s_,0,9)/.22)[...,None]*(s_<=0)[...,None]; o=o*(1-.55*on); o=1-(1-o)*(1-np.clip(hot*on*.55,0,1)); o=o*(1-a)+n*a; return 1-(1-o)*(1-np.clip(hot*(ke*1.05+ic*.38),0,1))
def korlar(o,t,m,sd,par=1.,hiz=.5,alt=.0,kal=1.):
    r=np.random.default_rng(sd); b0=r.random(m); ya=(t*hiz*(.5+r.random(m))+b0)%1.0; P=np.c_[r.random(m)*1.15-.575+.05*np.sin(ya*9+b0*30),alt+ya*(1.95-alt)-.1,r.random(m)*.8-.1]; V=np.c_[.0022*np.cos(ya*9),hiz*.042*(.5+r.random(m)),np.zeros(m)]; e=sac(P,V,renk(.80-.40*ya+.1*r.random(m))*((.5+r.random(m)**3*3.2)*np.sin(np.pi*ya)*9*par)[:,None]*O**1.2,W,H,adim=8); return 1-(1-o)*(1-ton(parla(cv2.GaussianBlur(e,(0,0),.8*O*kal),W))*.95)
KU=None
def kus_(t,mx,my,ol,faz=0,hz=1.15,eg=0,par=.055,om0=None):
    global KU,ISI
    if KU is None: KU=Kus(170000,1); ISI=KU.isi()
    def poz(t):
        f=2*np.pi*hz*t+faz; om=.42+.82*np.sin(f)+.12*np.sin(2*f); om2=.42+.82*np.sin(f-.62)+.12*np.sin(2*f-1.1); X,Y,L=mx(t),my(t),ol(t); P=KU.konum(om,.25+(om2-om)*1.15-.22*(om<0),1.30+.16*np.sin(f-.5),0,0,L,t,.05-.15*np.sin(f),.17*np.sin(f-1.7),.28*max(0,-np.sin(f)))
        c,n=np.cos(eg),np.sin(eg); x=P[:,0]*c-P[:,1]*n+X; y=P[:,0]*n+P[:,1]*c+Y; P[:,0],P[:,1]=x,y; return P
    P=poz(t); V=P-poz(t-1/FPS); n=170000; C=renk(ISI*(.92+.10*np.sin(t*13+P[:,0]*20+P[:,1]*14)))*par*1.55*(270/170)*O**2
    im=sac(P,V,C.astype('f4'),W,H,adim=6)
    # kuyruktan savrulan korlar
    r=np.random.default_rng(8); q=r.integers(0,n,9000); a=r.random(9000)*1.1; E=[]
    for k in range(6):
        s_=(a>=k*.183)&(a<(k+1)*.183); tt=t-(k+.5)*.183; Q=poz(tt)[q[s_]]; aa=a[s_]; Q[:,0]+=.05*np.sin(Q[:,1]*17+aa*5)*aa+r.normal(0,.03,len(aa))*aa; Q[:,1]+=.10*aa**1.4+r.normal(0,.04,len(aa))*aa; E.append(np.c_[Q,aa])
    E=np.concatenate(E); im+=sac(E[:,:3],np.tile([[.001,.006,0]],(len(E),1)),renk(.85*(1-E[:,3]/1.1)**.7)*(.9*(1-E[:,3]/1.1)*r.random(len(E))**2*O**2)[:,None],W,H,adim=5)
    return parla(np.maximum(im,0),W)
def bas(im): return ton(np.maximum(im,0)**1.12)
def grade(o,ky=1.05): return np.clip((o-.5)*ky+.5,0,1)
# ---------------- sahneler (hepsi yerel t alir)
_c={}
def al(n,f):
    if n not in _c: _c[n]=f()
    return _c[n]
def tepsi(t):
    a=al('tepsi',lambda:fo('k/tepsi.png')); z=1.62-.17*t/2.6*1.6; o=cam(a,.56+.01*t,.53-.012*t,max(1.12,z),-7+3.0*t); q=np.clip(1-abs(Xn*.8+Yn*.5-(-1.5+1.35*t))/.55,0,1)**2; o=np.clip(o*(.90+.30*q[...,None]*np.array([1.05,1,.86],'f4')),0,1)
    o=isla(grade(o,1.06),duman(t+3,120,1.,.50,1.5)*.42); return korlar(o,t+5,150,41,.55,.38)
def kmask():
    a=fo('k/mangal.png'); g=cv2.GaussianBlur(a,(0,0),3); v=g.max(2); s_=(v-g.min(2))/(v+1e-3); y,x=np.mgrid[:1920,:1080].astype('f4'); m=np.clip((.30-s_)/.10,0,1)*np.clip((v-.20)/.10,0,1)*np.clip((y-1180-.12*x*0)/60,0,1); m=cv2.GaussianBlur(m,(0,0),2.5); ld=a.mean(2); yar=np.clip((cv2.GaussianBlur(ld,(0,0),14)-ld)*6+.45,0,1); return m,yar
def mangal(t,tk):    # tk: korun yandigi an dalgasi sagdan sola
    a=al('mangal',lambda:fo('k/mangal.png')); m,yar=al('km',kmask); yn=al('en',lambda:IN)
    x=np.linspace(0,1,1080)[None]; dal=np.clip((tk-(1-x)*.55)/.5,0,1).astype('f4'); kp=.80+.20*np.sin(tk*7+x*9)+.10*np.sin(tk*17+x*23); nz=np.clip(np.roll(yn,-int(t*26),0)*1.5-.45+.10*np.sin(t*5),0,1); E=m*dal*kp*np.clip(.25+1.0*nz*yar*1.8,0,1.25); em=np.power(np.clip(E*.95,0,1.2)[...,None],np.array([.9,2.0,4.2],'f4'))*np.array([1.1,.66,.30],'f4')
    is_=cv2.resize(cv2.GaussianBlur(cv2.resize(em,(135,240),interpolation=cv2.INTER_AREA),(0,0),17),(1080,1920)); dg=dal.mean(); b=(a**1.15)*(.60+.40*dg*0+.0)+0; b=a**1.12*.92; b=b*(1-.55*np.clip(m*dal,0,1)[...,None])*(1+is_*np.array([2.6,1.9,1.0],'f4'))+em; ust=np.clip((900-np.arange(1920))/700,0,1)[:,None,None]; b=b*(1-.62*ust); b=np.clip(b,0,1.3); b=b/(1+np.maximum(b-.85,0)*.8)
    kx,ky=akim(t,15.); du=np.clip((.12-Yn)/.5,0,1)+.12; o=cam(b.astype('f4'),.50+.012*t,.545-.010*t,1.10+.035*t,0,(kx*du,ky*du)); o=np.clip(o,0,1)
    d=duman(t+1,330,.9,.42,1.4)*np.clip(1.25-.5*(Yn+.2),0,1); o=isla(o,d*(.20+.12*dg),(1.,.80-.10*dg,.62-.16*dg)); return korlar(o,t+2,230,43,.75*dg+.1,.62,.25)
def el(t):
    a=al('el',lambda:fo('k/el.png')); o=cam(a,.52+.020*t,.545+.012*t,1.12+.045*t,1.2-.8*t); o=np.clip(o,0,1)**1.02*np.array([1.09,1.07,.80],'f4'); fl=1+.07*np.sin(t*9)+.05*np.sin(t*23); hl=np.exp(-((Xn-.35)**2+(Yn-.25)**2)/.55)[...,None]; o=np.clip(o*(.84+.34*hl*fl),0,1); d=duman(t+6,150,1.,.50,1.5)*np.clip(1-abs(Xn-.15)*.9,0,1)*np.clip(.9-Yn,0,1); o=isla(grade(o,1.05),d*.34); return korlar(o,t+9,170,47,.6,.42)
def beyaz(o):
    k=np.clip((o.min(2)-.33)/.25,0,1)[...,None]*.72; g=(o@np.array([.33,.5,.17],'f4'))[...,None]; return o*(1-k)+np.minimum(g*1.05,1)*np.array([1.,.985,.965],'f4')*k
def urun(t):
    f=int(np.clip(round(t*24),0,93)); a=cv2.cvtColor(cv2.imread(K+f'uk/{f:04d}.png'),cv2.COLOR_BGR2RGB).astype('f4')/255; o=cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC if a.shape[1]<W else cv2.INTER_AREA); o=np.clip(o,0,1); u_=max(0,t-3.875); o=np.clip(cam(o,.5,.5,1+.030*(np.sqrt(u_*u_+.36)-.6)),0,1) if u_>0 else o; v=al('v',lambda:{int(k):q for p in glob.glob(K+'uk/v_*.json') for k,q in json.load(open(p)).items()}); v=v[max(k for k in v if k<=f)]; o=beyaz(o)
    cv=lambda q:np.array([q[0]-.5,q[1]*H/W]); C,L_,R_,G1,G2=[cv(q) for q in v[:5]]; bx=(R_-L_)/2
    if t<2.2:
        n=60000; r=np.random.default_rng(3)
        z_=np.load(K+'k/horoz.npz'); pt=np.concatenate([z_[f'v{i}'][:,[0,2]] for i in range(int(z_['n']))]); pt=pt[r.integers(0,len(pt),n)]; pt[:,1]-=(pt[:,1].max()+pt[:,1].min())/2; ol=1.10*(R_[0]-L_[0])/2*.0139/.013; HD=np.c_[C[0]+pt[:,0]*ol*1.0,C[1]+pt[:,1]*ol*.70,np.zeros(n)]
        global KU,ISI
        if KU is None: KU=Kus(170000,1); ISI=KU.isi()
        q=r.integers(0,170000,n); fz=2*np.pi*1.15*t; om=.42+.82*np.sin(fz+1.2); B=KU.konum(om,.2,1.4,0,C[1]+.62,.62,t,.0,.1*np.sin(fz),.1)[q]
        gec_=r.random(n)*.42; ruloya=r.random(n)<.42; RU=np.c_[G1[0]+(G2[0]-G1[0])*r.random(n),G1[1]+r.normal(0,.014,n),np.zeros(n)]
        def yer(t):
            e=np.clip((t-.10-gec_)/.62,0,1); e=e*e*(3-2*e); k=np.sin(np.pi*e); an=e*5+r0; P=B*(1-e[:,None])+HD*e[:,None]; P[:,0]+=k*.07*np.cos(an); P[:,1]+=k*.03*np.sin(an)
            g=np.where(ruloya,np.clip((t-.98-gec_*.35)/.36,0,1),0); g=g*g*(3-2*g); P=P*(1-g[:,None])+RU*g[:,None]; P[:,1]+=np.sin(np.pi*g)*.05*(1+.5*np.sin(r0)); return P
        r0=r.random(n)*6.28; P=yer(t); V=P-yer(t-1/FPS); so=np.where(ruloya,1-np.clip((t-1.45-gec_*.6)/.45,0,1),1-np.clip((t-.95-gec_)/.45,0,1)); gir=np.clip(t/.12,0,1)*0+1
        im=sac(P,V,renk(.80+.15*np.sin(r0+t*20))*(.085*so*gir*(.5+r.random(n)))[:,None]*O**2,W,H,adim=6); is_=cv2.resize(cv2.GaussianBlur(cv2.resize(im,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),W/8*.09),(W,H)); o=np.clip(o*(1+is_*np.array([9,4,1.5],'f4')),0,1.2); o=np.clip(o,0,1); o=1-(1-o)*(1-bas(parla(np.maximum(im,0),W)))
    if t>1.9: g=np.clip((t-1.9)/1.2,0,1); d=duman(t,170,.8,.46,1.5)*np.clip(1-abs(Xn-.02)*1.05,0,1)*np.clip(1-abs(Yn+.02)*1.0,0,1); o=isla(o,d*.42*g,(1,.95,.92))
    return korlar(o,t+20,130,51,.55,.40)
def bmask():
    a=al('bina',bina0); y,x=np.mgrid[:1920,:1080].astype('f4'); v=a.min(2); g=a.max(2)
    ust=1000+x*(1090-1000)/1080-6; alt=ust+145; hr=np.clip((v-.60)/.16,0,1)*(y>ust)*(y<alt+10)*(x>22); sr=np.clip((a[...,0]-a[...,2]-.38)/.15,0,1)*(y>ust+90)*(y<1290)*(x>20); lg=np.clip((v-.62)/.15,0,1)*(y>1285)*(y<1540)*(x<200); return cv2.GaussianBlur(hr,(0,0),.8),cv2.GaussianBlur(sr,(0,0),.8),lg
def bina0():
    a=fo('k/bina.png'); yz=cv2.imread(K+'yz2/tel.png',-1).astype('f4')/255; q=np.float32([[748,1222],[1055,1242],[1055,1279],[748,1258]]); h,w=yz.shape[:2]; M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),q); z=cv2.warpPerspective(yz,M,(1080,1920),flags=cv2.INTER_AREA); al_=z[...,3:]; return (a*(1-al_)+z[...,2::-1]*al_).astype('f4')
def bina(t,xk):    # xk: kusun ekrandaki yeri (-.5 .5), tabela kustan sonra yanar
    a=al('bina',bina0); hr,sr,lg=al('bm',bmask); y,x=np.mgrid[:1920,:1080].astype('f4'); lin=a**2.2
    ak=lin*np.array([.105,.125,.215],'f4'); vit=np.clip((y-1290)/60,0,1)*np.clip((1760-y)/90,0,1); ak=ak*(1-vit[...,None])+lin*np.array([.62,.40,.20],'f4')*vit[...,None]
    yan=np.clip((x/1080-.5-xk)/.10,0,1); yan=yan*(1-.45*(np.sin(t*60)>.6)*(yan<1)); E=(hr*yan)[...,None]*np.array([1.5,1.38,1.22],'f4')+(sr*yan)[...,None]*np.array([1.5,.26,.05],'f4')+(lg*yan)[...,None]*np.array([.9,.85,.8],'f4'); kk=cv2.resize(E,(135,240),interpolation=cv2.INTER_AREA); b1=cv2.resize(cv2.GaussianBlur(kk,(0,0),2.2),(1080,1920)); b2=cv2.resize(cv2.GaussianBlur(kk,(0,0),11),(1080,1920)); ak=ak*(1-np.clip(hr+sr,0,1)[...,None]*yan[...,None]*.9)+E+b1*.30+b2*.45+ak*b2*7
    return ton(cam(ak.astype('f4'),.5,.514-.002*t,1.035-.012*t)*1.35)
def son(t):
    a=al("son",lambda:beyaz(fo("uk/son.png"))); o=np.clip(cam(a,.5,.5,1.10-.012*t),0,1); o=o*(1-.42*np.clip(-(Yn+.10)/.6,0,1)[...,None])*(1-.45*np.clip((Yn-.32)/.5,0,1)[...,None]); return korlar(o,t+31,190,57,.7,.36)
def kare(f):
    T=f/FPS; o=None
    if T<TT+.75:
        q=cv2.imread(f'{K}kare2/{min(f,215):04d}.png'); q=cv2.cvtColor(cv2.resize(q,(W,H),interpolation=cv2.INTER_AREA) if W!=1080 else q,cv2.COLOR_BGR2RGB).astype('f4')/255; o=gec(q,tepsi(T-TT),T-TT,.1,.1) if T>=TT else q
    elif T<TM+1.0:
        o=tepsi(T-TT); o=o*(1-.62*float(yum(T,TM-1.05,TM-.55)))
        if T>TM-.75:     # kus sagdan sola gecer, arkasinda mangal acilir
            t=T-TM; X=lambda u:1.05-1.45*(u+.75) if 0 else 1.10-1.32*(u+.75); xk=X(t); k=(Xn*.5-xk-.02-.10*(NW-.5)-.05*np.sin(Yn*4+t*3)); a=np.clip(k/.05,0,1)[...,None]; m=mangal(t+.8,t+.55); hot=renk(np.clip(.35+.65*NW.ravel(),0,1)).reshape(H,W,3).astype('f4'); o=o*(1-a)+m*a; o=1-(1-o)*(1-np.clip(hot*np.exp(-(k/.055)**2)[...,None]*1.0,0,1))
            if xk>-1.1: b=kus_(T,lambda s_:X(s_-TM),lambda s_:.98+.06*np.sin(s_*5),lambda s_:1.02,0,1.35,.10,.075); o=np.clip(o*(1-.30*np.clip(b.max(2,keepdims=True)*1.5,0,1)),0,1); o=1-(1-o)*(1-bas(b))
    elif T<TE: o=mangal(T-TM+.8,T-TM+.55)
    elif T<TE+.7: o=gec(mangal(T-TM+.8,3.),el(T-TE),T-TE,.0,.1)
    elif T<TU: o=el(T-TE)
    elif T<TU+.7: o=gec(el(T-TE),urun(T-TU),T-TU,0,-.25,.5)
    elif T<TB: o=urun(T-TU)
    elif T<TS_+.7:
        t=T-TB; X=lambda s_:.95-1.05*(s_-TB)*.92; o=bina(t,X(T)-.05)
        if X(T)>-1.0: b=kus_(T,X,lambda s_:.80+.05*np.sin(s_*5),lambda s_:.50,1.,1.5,.10,.05); o=1-(1-o)*(1-bas(b)); 
        o=korlar(o,t+40,110,61,.5,.36)
        if t<.7: o=gec(urun(min(T-TU,6.45)),o,t,.3,0)
        if T>=TS_: o=gec(o,son(T-TS_),T-TS_,0,.05)
    else: o=son(T-TS_)
    vg=1-.22*np.clip(np.hypot(Xn,Yn)-.80,0,1)[...,None]; o=np.clip(o,0,1)*vg+np.random.default_rng(f).normal(0,.007,(H,W,1)); cv2.imwrite(f'{CI}/{f:04d}.png',(np.clip(o,0,1)[:,:,::-1]*255+.5).astype('u1'))
for f in F: kare(f)
