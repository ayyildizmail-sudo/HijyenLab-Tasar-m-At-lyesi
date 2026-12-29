# film2.py "liste|a:b" CIKTI [W]  : 8.2 sn sonrasi (kare = genel zaman*24)
import sys,json,glob; sys.path.insert(0,'/tmp/claude-0/s/063606834060/scratchpad/kn'); from kus import *
cv2.setNumThreads(1); FPS=24; F=[int(x) for x in sys.argv[1].split(',') if x] if ':' not in sys.argv[1] else list(range(*[int(x) for x in sys.argv[1].split(':')])); CI=sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 1080; H=W*16//9; O=W/540
TT,TM,TE,TU,TB,TS_=8.35,10.95,13.60,16.30,22.45,24.75     # tepsi, mangal, el, urun, bina, son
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
def kirmizi(a,cx,cy,r):   # baskidaki kirmizi kus maskesi
    h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]; ic=np.clip((r-np.sqrt((x/w-cx)**2+((y/h-cy)*h/w)**2*1.6))/.006,0,1); v=np.clip((a[...,0]-a[...,1]-.10)/.16,0,1)*ic; return cv2.GaussianBlur(v.astype('f4'),(0,0),w*.0006)
def ref_hazir(m,C,gen):    # maske + logoya gore olculu noktalar
    h,w=m.shape; ys,xs=np.where(m>.5); r=np.random.default_rng(3); q=r.integers(0,len(xs),170000); X=(xs[q]+r.random(170000))/w-.5; Y=(1-(ys[q]+r.random(170000))/h)*h/w; return m,C,gen,np.c_[(X-C[0])/gen,(Y-C[1])/gen,np.zeros(170000)]
def ref_koy(ref,C,gen):
    m,C0,g0,_=ref; h,w=m.shape; s_=gen/g0*W/w; x0=(C0[0]+.5)*w; y0=h-C0[1]*w; x1=(C[0]+.5)*W; y1=H-C[1]*W; return cv2.warpAffine(m,np.array([[s_,0,x1-s_*x0],[0,s_,y1-s_*y0]],'f4'),(W,H),flags=cv2.INTER_AREA if s_<1 else cv2.INTER_CUBIC)
def konus(o,t,ref,C,gen,ti,td,yol,L0,kar=.55,sd=5):
    # kus havada durur, td'de dalar, ti'de logoya konar. yol(t)->(x,y) dalis oncesi yer
    global KU,ISI
    if KU is None: KU=Kus(170000,1); ISI=KU.isi()
    n=170000; r=np.random.default_rng(sd); st=r.random(n); r0=r.random(n)*6.28; HD=ref[3]*np.array([gen,gen,1])+np.array([C[0],C[1],0])
    def poz(t):
        u=np.clip((t-td)/(ti-td),0,1); e=u**2.3; f=2*np.pi*1.45*t+.4; d=yum(t,td-.15,td+.12); om=(.42+.80*np.sin(f))*(1-d)+1.12*d; x0,y0=yol(min(t,td+.2)); y0=y0+.05*yum(t,td-.32,td)
        X=x0*(1-e)+C[0]*e+.10*np.sin(np.pi*e)*(1-u); Y=y0*(1-e)+C[1]*e; L=L0*(1-e)+gen*1.5*e; P=KU.konum(om,(.25-.4*np.sin(f-.6))*(1-d)-.15*d,1.35*(1-d)+.55*d,X,Y,L,t,.05*(1-d),.15*np.sin(f-1.7),.1)
        m=np.clip((t-(ti-.20)-st*.10)/.16,0,1); m=(m*m*(3-2*m))[:,None]; return P*(1-m)+HD*m
    bas_=yum(t,0,.30); once=float(1-yum(t,ti-.02,ti+.10)); o=o*(1-kar*bas_*once); im=np.zeros((H,W,3),'f4'); s_=t-ti
    if s_<1.25:
        P=poz(t); V=P-poz(t-1/FPS); bo=float(np.ptp(P[:,0])); par=(.060 if s_<0 else .012)*min(1,(bo/L0*1.05))**1.55*(1 if s_<0 else np.exp(-s_/.42)*float(1-yum(s_,.8,1.25))); im+=sac(P,V,(renk(np.clip(ISI*(.95+.1*np.sin(t*13+r0))+(.12 if s_>-.12 else 0),0,1))*par*1.55*(270/170)*O**2).astype('f4'),W,H,adim=7)
        q=r.integers(0,n,16000); a=r.random(16000)*.75; E=[]         # iz: kusun gecip gittigi yerde kalan korlar
        for k in range(6):
            w=(a>=k*.125)&(a<(k+1)*.125); tt=t-(k+.5)*.125
            if tt>ti: continue
            Q=poz(tt)[q[w]]; aa=a[w]; Q[:,:2]+=r.normal(0,.045,(len(aa),2))*aa[:,None]; Q[:,1]+=.05*aa; E.append(np.c_[Q,aa])
        if E: E=np.concatenate(E); im+=sac(E[:,:3],np.tile([[.001,.004,0]],(len(E),1)),renk(.90*(1-E[:,3]/.75)**.6)*(1.15*(1-E[:,3]/.75)*r.random(len(E))**2*O**2)[:,None],W,H,adim=4)
    if 0<=s_<1.3:           # konus: halka hâlinde savrulan kivilcim, yerde yayilir
        m=9000; an=r.random(m)*6.283; hz=(.25+1.15*r.random(m)**2.2); k=3.2; yl=lambda s:gen*.18+hz*(1-np.exp(-k*s))/k; z=lambda s:.10*r1*np.maximum(0,s*3.2-s*s*4.5); r1=r.random(m); po=lambda s:np.c_[C[0]+np.cos(an)*yl(s),C[1]+np.sin(an)*yl(s)*.66+z(s),np.zeros(m)]
        om_=.35+.95*r.random(m); g=np.clip(1-s_/om_,0,1); P=po(s_); im+=sac(P,P-po(max(0,s_-1/FPS)),renk(.35+.62*g)*(g*(.35+r.random(m)**3*4.5)*1.25*O**2)[:,None],W,H,adim=9)
    is_=cv2.resize(cv2.GaussianBlur(cv2.resize(im,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),W/8*.09),(W,H)); o=np.clip(o*(1+np.clip(is_*np.array([7,3.,1.1],'f4'),0,1.1)*(1-.80*np.clip((o.min(2,keepdims=True)-.22)/.2,0,1))),0,1)
    if s_>=0: d2=((Xn*.5-C[0])**2+((1-Yn)*.889-C[1])**2*1.9)[...,None]; o=np.clip(o+o*np.exp(-d2/.10)*(1-.6*np.clip((o.min(2,keepdims=True)-.22)/.2,0,1))*np.exp(-s_/.16)*np.array([1.,.72,.45],'f4'),0,1); o=1-(1-o)*(1-np.clip(np.exp(-d2/.0060)*np.exp(-s_/.055)*np.array([1.,.72,.36],'f4'),0,1)*.85)
    o=1-(1-o)*(1-bas(parla(np.maximum(im,0),W)))
    if 0<=s_<1.1:      # logodaki kus kor hâlinde yanar, sonra baskinin kirmizisina soner
        a=np.clip(ref_koy(ref,C,gen),0,1)*float(yum(s_,-.06,.05))*float(1-yum(s_,.5,1.1)); dr=cv2.dilate(a,np.ones((3,3),'u1')); hal=cv2.GaussianBlur(dr,(0,0),7*O); w_=float(yum(s_,.05,.7)); hr=np.array([1.,.50,.10],'f4')*(1-w_)+np.array([.86,.16,.09],'f4')*w_; o=o*(1-np.clip(hal*.55,0,1)[...,None]*np.array([.05,.42,.75],'f4')*(1-w_*.6)); o=o*(1-a[...,None])+hr*a[...,None]
    if s_>=0: o=np.clip(cam(o.astype('f4'),.5+C[0]*.045*np.exp(-s_/.15),.5+(.889-C[1])/1.778*.045*np.exp(-s_/.15),1+.045*np.exp(-s_/.15)),0,1)
    return o
UI,UD,GE=1.34,.72,13/24      # urun sahnesi: konus ani, dalis baslangici, cizilen kareye gecikme
def urun(t):
    a_=UI+.02; h0=a_-GE; tr=t-GE if t>=a_ else (lambda u:h0*(3*u*u-2*u**3)+a_*.35*(u**3-2*u*u+u)+a_*1.*(u**3-u*u))(max(0,t)/a_); fr=float(np.clip(tr*24,0,93)); f=int(fr); fr-=f; fr=0 if fr<.02 else (fr if fr<.98 else 1)
    oku=lambda f:cv2.cvtColor(cv2.imread(K+f'uk/{f:04d}.png'),cv2.COLOR_BGR2RGB).astype('f4')/255; a=oku(f); a=a*(1-fr)+oku(min(f+1,93))*fr if fr>0 else a; o=np.clip(cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC if a.shape[1]<W else cv2.INTER_AREA),0,1); u_=max(0,tr-3.875); o=np.clip(cam(o,.5,.5,1+.030*(np.sqrt(u_*u_+.36)-.6)),0,1) if u_>0 else o; o=beyaz(o)
    v=al('v',lambda:{int(k):q for p in glob.glob(K+'uk/v_*.json') for k,q in json.load(open(p)).items()}); g=lambda f:np.array(v[max(k for k in v if k<=f)])[:5,:2]; q=g(f)*(1-fr)+g(min(f+1,93))*fr; C=np.array([q[0,0]-.5,q[0,1]*H/W]); gen=(q[2,0]-q[1,0])*.52
    def hz():
        z=g(30); c=np.array([z[0,0]-.5,z[0,1]*H/W]); return ref_hazir(kirmizi(beyaz(oku(30)),z[0,0],1-z[0,1],(z[2,0]-z[1,0])*.42),c,(z[2,0]-z[1,0])*.52)
    ref=al('uref',hz)
    if t<UI+1.3: o=konus(o,t,ref,C,gen,UI,UD,lambda s_:(.02*np.sin(s_*4),C[1]+.50),.74)
    if tr>1.9: g=np.clip((tr-1.9)/1.2,0,1); d=duman(tr,170,.8,.46,1.5)*np.clip(1-abs(Xn-.02)*1.05,0,1)*np.clip(1-abs(Yn+.02)*1.0,0,1); o=isla(o,d*.42*g,(1,.95,.92))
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
SI,SD=1.25,.74
def son_h():      # kapanis plakasi: dolu logo ve kusun olmadigi bos hâli
    a=beyaz(fo('uk/son.png')); h,w=a.shape[:2]; m=kirmizi(a,.5,.47,.085); ys,xs=np.where(m>.5); cx,cy=(xs.min()+xs.max())/2/w,(ys.min()+ys.max())/2/h; m=kirmizi(a,cx,cy,(xs.max()-xs.min())/w*.75); gn=(xs.max()-xs.min())/w
    ge=max(3,int(w*.007)); k=cv2.dilate((m>.12).astype('u1'),np.ones((ge,ge),'u1')); b=cv2.inpaint((a*255).astype('u1'),k,ge,cv2.INPAINT_TELEA).astype('f4')/255; mm=cv2.GaussianBlur(k.astype('f4'),(0,0),1.5)[...,None]; b=b*(1-mm)+cv2.GaussianBlur(b,(0,0),w*.004)*mm; return a,b,(cx,cy,gn),ref_hazir(m,np.array([cx-.5,(1-cy)*h/w]),gn)
def son(t):
    a,b,(cx,cy,gn),ref=al("son",son_h); k=float(yum(t,SI,SI+.35)); z=1.10-.012*t; o=np.clip(cam(b*(1-k)+a*k if k<1 else a,.5,.5,z),0,1); o=o*(1-.42*np.clip(-(Yn+.10)/.6,0,1)[...,None])*(1-.45*np.clip((Yn-.32)/.5,0,1)[...,None])
    C=((cx-.5)*z,(.5+(.5-cy)*z)*1.778)
    if t<SI+1.3: o=konus(o,t,ref,C,gn*z,SI,SD,lambda s_:(-1.0+.98*yum(s_,.0,.72),C[1]+.42+.10*np.sin(s_*4)),.66,.45,6)
    return korlar(o,t+31,190,57,.7,.36)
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
