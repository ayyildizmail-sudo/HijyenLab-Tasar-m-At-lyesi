import cv2,numpy as np,math,sys
cv2.setNumThreads(1)
W,H,FPS,SUR=1080,1920,30,29.0;OX,OY=540.,1010.
T1,AD=2.5,1.18                      # ilk dil, dil aralığı
GER=[15.9,17.08,18.26];BOM=19.44;UC=21.62;KUR=22.98;DON=24.75;SON=25.93
R=np.random.default_rng(11)
f4=np.float32;sm=lambda x:float(np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)));ex=lambda x:1-math.exp(-5*max(x,0))
def zip_(x,c=1.5):
    x=float(np.clip(x,0,1));return 1+(c+1)*(x-1)**3+c*(x-1)**2
def yuk(f,w=None):
    P=cv2.imread(f,-1).astype('f4')/255
    if w:P=cv2.resize(P,(w,int(P.shape[0]*w/P.shape[1])),interpolation=cv2.INTER_AREA)
    return np.dstack([P[...,:3]**2.2*P[...,3:],P[...,3:]])
PK=[yuk(f'kp{i}.png',760) for i in range(12)];LG=PK
AR=[]
for i in range(4):                  # paketin arkası: boydan dikiş payı
    P=yuk(f'q{i}.png',760);h,w=P.shape[:2];s=np.ones((h,1,1),'f4');c=h//2;s[c-22:c+22]*=1.05;s[c+22:c+27]*=.72;s[c-24:c-22]*=.86;P[:,60:-60,:3]*=s;AR.append(P)
RU=yuk('ru_k.png',560);PAD=lambda P:np.pad(P,((80,80),(0,0),(0,0)));T={n:PAD(yuk(f'w/{n}.png')) for n in [f's{i}' for i in range(12)]+[f'd{i}' for i in range(12)]+['n1','n2','n3','hny']}
YA,YB,YC=[PAD(yuk(f'v/{x}.png')) for x in('ya','yb2','yc')];LO=yuk('logo-w.png',200);YUZ=[yuk(f,1100) for f in('kp1.png','kp2.png','kp3.png','v/h2027.png','v/hlogo.png')]
def nokta(P,n):
    y,x=np.nonzero(P[80:-80,:,3]>.6);j=R.choice(len(x),n);return np.stack([x[j]-P.shape[1]/2,y[j]],1).astype('f4')
NK={n:nokta(P,900 if n=='hny' else 620) for n,P in T.items() if n[0]!='d'}
yy,xx=np.mgrid[0:H,0:W].astype('f4');yk=yy/H
UST=np.clip((640-yy)/170,0,1)[...,None];UST=UST*UST*(3-2*UST);SKY=(f4([.0125,.0050,.0042])*(1-yk[...,None])+f4([.044,.0165,.0125])*yk[...,None])
def bul(se,oc):
    q=np.random.default_rng(se);n=0
    for o,a in oc:n=n+a*cv2.resize(q.normal(0,1,(o*2,o)).astype('f4'),(W+240,H+240),interpolation=cv2.INTER_CUBIC)
    return np.clip((n+.5)/2.2,0,1)**1.6
DU=bul(4,((5,1),(10,.55),(22,.3),(48,.14)));DU2=bul(9,((4,1),(9,.6),(20,.3),(44,.15)))
YIL=np.zeros((H,W),'f4')
for _ in range(230):cv2.circle(YIL,(int(R.integers(0,W)),int(R.integers(0,H)*R.random()**.5)),0 if R.random()<.8 else 1,float(R.uniform(.05,.42)),-1,cv2.LINE_AA)
ALT,KIR,BUZ,BEY=f4([.15,.45,.95]),f4([.22,.27,.85]),f4([.50,.72,.93]),f4([.62,.82,1.])
RENK=[BEY,KIR,ALT,BUZ]*3
kon=lambda k,r=392:np.array([r*math.sin(math.radians(30*k)),-r*math.cos(math.radians(30*k))])
VUR=[None]+[T1+AD*(k-1) for k in range(1,12)]+[BOM]     # yelkovanın vuruş anı
VAR=[None]+[VUR[k]+.42 for k in range(1,12)]+[BOM+.12]  # paketin yerine oturuşu
# --- kamera
CK=[(0,0,-40,2.35),(1.7,0,-20,2.0)]
for k in range(1,12):c=kon(k)*.66;CK+=[(VAR[k]-.12,*c,1.62),(VAR[k]+.36,*(c*1.05),1.68)]
CK+=[(15.75,0,0,.86),(BOM-.05,0,0,.95),(BOM+.35,0,0,.86),(UC,0,0,.90),(KUR-.05,0,0,1.12),(KUR+.3,0,68,.97),(DON,0,68,1.0),(SON,0,68,.98),(SUR,0,68,1.03)]
def kam(t):
    for a,b in zip(CK,CK[1:]):
        if t<=b[0]:
            u=sm((t-a[0])/(b[0]-a[0]));v=[a[j]+(b[j]-a[j])*u for j in(1,2,3)];break
    else:v=list(CK[-1][1:])
    s=0
    for z in VAR[1:12]:
        if t>z:s+=5*math.exp(-(t-z)*11)
    for z,g in((BOM,26),(KUR,9),(SON,10)):
        if t>z:s+=g*math.exp(-(t-z)*5)
    return v[0]+s*math.sin(t*71)/v[2],v[1]+s*math.cos(t*57)/v[2],v[2]
FO=1100.
def dortgen(p,L,w,ang,fi,te,C):               # 3B dönüş + izdüşüm; ang: düzlemde, fi: uzun eksende, te: eğim
    ca,sa=math.cos(ang),math.sin(ang);cf,sf=math.cos(fi),math.sin(fi);ct,st_=math.cos(te),math.sin(te);o=[]
    for x,y in((-L/2,-w/2),(L/2,-w/2),(L/2,w/2),(-L/2,w/2)):
        z=y*sf;y=y*cf;x,z=x*ct,z+x*st_;X,Y=x*ca-y*sa+p[0],x*sa+y*ca+p[1];Z=z+p[2];g=FO/max(FO-Z,180);X,Y=(X-C[0])*C[2]*g,(Y-C[1])*C[2]*g;o.append((X+OX,Y+OY))
    return np.array(o)
def koy(im,P,D,isik=1.,op=1.,golge=0.):
    pd=60 if golge else 3;x0,y0=np.floor(D.min(0)-pd).astype(int);x1,y1=np.ceil(D.max(0)+pd).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,W),min(y1,H)
    if x1-x0<3 or y1-y0<3 or abs(cv2.contourArea(f4(D)))<40:return
    h,w=P.shape[:2];M=cv2.getPerspectiveTransform(f4([[0,0],[w,0],[w,h],[0,h]]),f4(D-[x0,y0]));A_=cv2.warpPerspective(P,M,(x1-x0,y1-y0),flags=cv2.INTER_AREA)*op;A=A_[...,3:];S=im[y0:y1,x0:x1]
    if golge:
        g=cv2.resize(cv2.GaussianBlur(cv2.resize(A[...,0],None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),4.5),(x1-x0,y1-y0));S*=1-golge*g[...,None]*(1-A)
    S[:]=S*(1-A)+A_[...,:3]*isik
def cis(im,tip,i,p,L,ang,fi,te,C,isik,alt=False,op=1.):
    if tip=='r':koy(im,RU,dortgen(p,L,L*.21,ang,0,te,C),isik,op,.5);return
    fi%=2*math.pi;on=math.cos(fi)>=0
    P=(LG if alt else PK)[i] if on else AR[i%4];koy(im,P,dortgen(p,L,L*.45,ang,fi if on else fi-math.pi,te,C),isik*(.62+.38*abs(math.cos(fi))),op,.55)
def pack(im,t,k,C,isik):
    i=k%12;a=math.radians(30*k-90);yz=a if 0<k<=6 else a+math.pi
    if k==12:yz=-math.pi/2
    p1=kon(k);t0=VUR[k]
    if t<t0:return
    u=(t-t0)/(VAR[k]-t0);e=zip_(u,1.1);sg=1 if k<=6 or k==12 else -1;TE=.42*sg
    p=np.array([*(p1*(.45+.55*e)),260*math.sin(math.pi*min(u,1))]);L=300*(.22+.78*min(e,1.06));fi=(1-sm(u))*2*math.pi*1.5*0+2*math.pi*(1-ex(u*.9)) if u<1.3 else 0;ang=yz;te=TE
    if u<1.3:fi*=(1-sm((u-.8)/.5))
    if t>BOM:q=t-BOM;p[:2]*=1+.055*math.exp(-q*4)*math.sin(min(q*9,3.14));
    p[2]+=9*math.sin(t*1.7+k)
    alt=False
    if t>UC:
        s=min((t-UC)/(KUR-UC),1.)
        if s>=1:return
        g=s**2.2;a2=math.radians(30*k)+g*7.5;rr_=392*(1+.10*math.sin(math.pi*min(s*2.2,1))-1.0*s**2.6);p=np.array([rr_*math.sin(a2),-rr_*math.cos(a2),60*g*math.sin(k)]);ang=yz+g*7.5;L=300*(1-.62*s**3);fi=g*9;te=TE*(1-s)
    cis(im,'p',i,p,L,ang,fi,te,C,isik,alt)
def saat(t):                                 # yelkovan açısı
    if t<T1-.42:n=math.floor(t/.42);return -14+2.2*n+2.2*zip_((t/.42-n)/.4,2.2)
    a=-3.
    for k in range(1,12):
        z=VUR[k];o=a;h=30*k
        if t<z-.42:return o+.7*math.sin(t*3)
        if t<z:return o+(h-o)*zip_((t-z+.42)/.42,1.0)
        a=h
    for j,z in enumerate(GER):
        if t>z:a=330+7*(j+zip_((t-z)/.25,2.2))
    if t>BOM-.12:a=351+5*zip_((t-BOM+.12)/.2,1.5)
    return a
def dev(im,t,C,isik):                         # birleşen dev paket: her yarım dönüşte yeni yüz
    global FO
    if t<KUR-.02:return
    V=[KUR,23.57,24.16,24.75,25.93];n=0;te=0.;bu=1+.35*0
    s=zip_((t-KUR+.02)/.42,1.6);
    for i in range(1,5):
        u=(t-(V[i]-.40))/.46
        if u>0:
            e=sm(u);te=math.pi*e;n=i-1
            if e>=.5:te-=math.pi;n=i
    L=930*(.25+.75*s)
    for z,g in((V[3],.05),(V[4],.07)):
        if t>z:L*=1+g*math.exp(-(t-z)*5)*math.cos((t-z)*13)
    if t>SON-.75:                              # yelkovan havlusu yerine oturur
        u=(t-SON+.75)/.75;e=zip_(u,1.0);cis(im,'r',0,np.array([-900*(1-e),412+3*math.sin(t*1.6),0.]),640,(1-sm(u))*-2.6,0,0,C,isik*1.12)
    F0=FO;FO=2600.;D=dortgen(np.array([0,4*math.sin(t*1.9),0.]),L,L*.45,.012*math.sin(t*1.3),0,te,C);FO=F0;koy(im,YUZ[n],D,isik*(.55+.45*abs(math.cos(te))),1,.6)
def rulolar(im,t,C,isik):
    if t>=KUR:return
    z=np.clip((t-UC)/(KUR-UC),0,1);dn=1100*z**2.4;kk=1-.7*z**4
    m=saat(t);ks=332+34*np.clip((m+3)/355,0,1)
    for j,(aa,L) in enumerate(((ks,182),(m,222))):
        a=math.radians(aa+dn*(1+.15*j));L*=kk;u=np.array([math.sin(a),-math.cos(a)]);p=np.array([*(u*(L/2-26)),4*j]);ang=a-math.pi/2;te=0
        cis(im,'r',0,p,L,ang,0,te,C,isik)
# --- kıvılcımlar (dünya: merkez 0,0): t0,x,y,vx,vy,ömür,güç,kalın,renk,sürtünme,yerçekimi,katman
Q=[]
SH=[(BOM+.35,-330,-620),(BOM+.6,340,-540),(BOM+.95,-300,620),(BOM+1.25,320,640),(BOM+1.6,20,-720),(BOM+2.1,-380,-430),(KUR+.3,-380,-560),(KUR+.6,390,-480),(KUR+.95,-390,640),(KUR+1.3,380,620),(DON+.25,-60,-640),(DON+.55,410,-420),(DON+.85,-420,520),(SON+.25,-390,-560),(SON+.5,400,-500),(SON+.85,-420,640),(SON+1.15,420,560),(SON+1.5,-60,-640),(SON+1.85,390,-420),(SON+2.2,-400,-380),(SON+2.5,330,640)]
def ek(t,x,y,vx,vy,om,g,kl,c,sr,yg,kat):Q.append((t,x,y,vx,vy,om,g,kl,*c,sr,yg,kat))
def kure(t,x,y,hiz,n,c,g=1.,om=1.7,kat=0):
    c2=RENK[int(R.integers(0,3))] if R.random()<.35 else c
    for _ in range(n):
        z=R.uniform(-1,1);r=math.sqrt(1-z*z);a=R.uniform(0,6.2832);v=hiz*R.uniform(.88,1.05)*r;ek(t+R.uniform(0,.04),x,y,v*math.cos(a),v*math.sin(a),om*R.uniform(.6,1.15),g*R.uniform(.4,1),1,c2 if R.random()<.3 else c,2.6,90,kat)
def roket(t,x,y,c,hiz,n,g=1.,kat=0):
    for _ in range(26):q=R.uniform(0,.55);ek(t-.6+q,x+R.normal(0,2),y+(1-q/.55)**2*520,R.normal(0,9),R.uniform(20,70),R.uniform(.2,.5),.35*g,1,ALT,2,60,kat)
    kure(t,x,y,hiz,n,c,g,kat=kat)
for k in range(1,12):
    p=kon(k);c=RENK[k]
    for _ in range(170):a=R.uniform(0,6.2832);v=R.uniform(250,1050);ek(VAR[k]-.1+R.uniform(0,.05),p[0]+110*math.cos(a)*R.random(),p[1]+110*math.sin(a)*R.random(),v*math.cos(a),v*math.sin(a),R.uniform(.4,1.1),R.uniform(.35,1),1,ALT if R.random()<.5 else c,3.4,150,0)
    u=p/392
    for _ in range(60):v=R.uniform(500,1300);w=np.array([-u[1],u[0]])*R.normal(0,.12);ek(VUR[k]+R.uniform(0,.2),u[0]*170,u[1]*170,(u[0]+w[0])*v,(u[1]+w[1])*v,R.uniform(.25,.6),R.uniform(.4,1),1,ALT,3,60,0)
    s=1 if k%2 else -1;roket(VAR[k]+.10,p[0]*.6+s*R.uniform(150,260),p[1]*.66-R.uniform(40,230),c,560,120,.55,1)
for t in np.arange(.0,BOM,1/70):             # yelkovanın ucundaki ışık izi
    a=math.radians(saat(t));u=(math.sin(a),-math.cos(a));ek(t,u[0]*214,u[1]*214,R.normal(0,42),R.normal(0,42),R.uniform(.3,1.0),R.uniform(.25,.8),1,ALT,2.5,70,0)
def patla(t,n,g):
    for _ in range(n):a=R.uniform(0,6.2832);v=R.uniform(500,2500)*g;rr=R.uniform(5,115);ek(t+R.uniform(0,.1),rr*math.sin(a),-rr*math.cos(a),v*math.sin(a),-v*math.cos(a),R.uniform(1,2.5),R.uniform(.4,1.05),1 if R.random()<.8 else 2,ALT if R.random()<.75 else BEY,2.7,120,0)
patla(BOM,1000,1.);patla(KUR,850,1.);patla(SON,700,1.)
for j,(t,x,y) in enumerate(SH):roket(t,x,y,[ALT,KIR,BUZ,BEY][j%4],720,190,.8,1)
Q=np.array(Q,'f4')
def ciz(t,C):
    L=[np.zeros((H,W,3),'u1'),np.zeros((H,W,3),'u1')];q=Q[(Q[:,0]<t)&(Q[:,0]+Q[:,5]>t)]
    if len(q):
        z=t-q[:,0];m=7;ku=np.minimum(z,.20)[:,None]*np.linspace(1,0,m)[None];zz=z[:,None]-ku;sr=q[:,11:12];e=(1-np.exp(-sr*zz))/sr
        X=(q[:,1:2]+q[:,3:4]*e-C[0])*C[2]+OX;Y=(q[:,2:3]+q[:,4:5]*e+q[:,12:13]*zz**2*.5-C[1])*C[2]+OY;son=np.clip(1-z/q[:,5],0,1)**.8*q[:,6]
        for i in range(len(q)):
            if X[i,-1]<-60 or X[i,-1]>W+60 or Y[i,-1]<-60 or Y[i,-1]>H+60:continue
            kat=int(q[i,13]);D=L[kat];b=8;c=q[i,8:11];s=son[i];tit=1+.5*math.sin(t*40+i)*(z[i]>.5*q[i,5]);P=np.stack([X[i]*b,Y[i]*b],1).astype(np.int32)
            for j in range(m-1):u=(j+1)/(m-1);cv2.line(D,(int(P[j,0]),int(P[j,1])),(int(P[j+1,0]),int(P[j+1,1])),np.minimum(c*s*tit*(.1+.9*u*u)*140,255).tolist(),2 if kat else int(q[i,7]),cv2.LINE_AA,3)
            if s>.25 and i%2:cv2.circle(D,(int(X[i,-1]),int(Y[i,-1])),2 if kat else 1,np.minimum((c*.5+.5*BEY)*s*1.7*tit*140,255).tolist(),-1,cv2.LINE_AA)
    return [cv2.GaussianBlur(l,(0,0),.9 if n else .45).astype('f4')/140 if l.any() else l.astype('f4') for n,l in enumerate(L)]
def blm(A,ks,g=1):
    o=np.zeros_like(A)
    for s,k,f in ks:l=cv2.resize(A,(A.shape[1]//f,A.shape[0]//f),interpolation=cv2.INTER_AREA);l=cv2.GaussianBlur(l,(0,0),s/f);o+=k*cv2.resize(l,(A.shape[1],A.shape[0]))
    return o
# --- kıvılcımla yazı
YZ=[(f's{k}',VAR[k]-.06,(VAR[k]+AD-.20 if k<11 else 15.55),248,kon(k),k) for k in range(1,12)]+[(f'n{3-j}',z,z+.95,250,np.zeros(2),0) for j,z in enumerate(GER)]+[('hny',BOM+.12,KUR-.12,215,np.zeros(2),12)]
def yazi_kiv(t,L,C):
    out=[]
    for n,a,b,y,src,k in YZ:
        if not(a<t<b+.45):continue
        N=NK[n];x=N[:,0]+OX;yv=N[:,1]+y;m=len(N);g=np.linspace(0,1,m);g=g[(np.arange(m)*7)%m];s=np.clip((t-a-.10*g)/.30,0,1);s=1-(1-s)**3;kx=(src[0]-C[0])*C[2]+OX;ky=(src[1]-C[1])*C[2]+OY
        egr=np.sin(np.pi*s)*60*np.cos(g*50);X=kx+(x-kx)*s+egr;Y=ky+(yv-ky)*s;gu=(1-sm((t-a-.35)/.35))
        if t>b:q=t-b;X=x+q*np.sin(g*90)*130;Y=yv+q*np.cos(g*70)*70+260*q*q;gu=1-q/.45
        if gu>.02:
            for i in range(m):cv2.circle(L,(int(X[i]),int(Y[i])),1 if i%4 else 2,((ALT*.6+BEY*.5)*gu*140).tolist(),-1,cv2.LINE_AA)
        out.append((n,y,sm((t-a-.26)/.18)*(1-sm((t-b)/.12)),k,t-a))
    return out
def yaz(im,P,y,op,hal=0.):
    if op<=0:return
    y-=80 if P.shape[0]>200 and P is not LO else 0;h,w=P.shape[:2];x=(W-w)//2;S=im[y:y+h,x:x+w];A=P[...,3:]*op
    g=cv2.resize(cv2.GaussianBlur(cv2.resize(A[...,0],(w//4,h//4),interpolation=cv2.INTER_AREA),(0,0),4),(w,h))[...,None];S*=1-.7*np.clip(g*1.3,0,1);S[:]=S*(1-A)+P[...,:3]*op+hal*g*ALT
def kare(t):
    C=kam(t);im=SKY+YIL[...,None]*f4([1,.85,.75])*.5
    isi=0.;ic=f4([0,0,0])
    for z,g,c in [(VAR[k],.45,RENK[k]) for k in range(1,12)]+[(BOM,1.2,ALT),(KUR,.95,ALT),(SON,.8,ALT)]:
        if t>z:e=g*math.exp(-(t-z)*2.4);isi+=e;ic=ic+e*c
    gece=sm((t-BOM)/.3);sx,sy=int(120+C[0]*.18*C[2]+30*math.sin(t*.2)),int(120+C[1]*.18*C[2]-3*t);sx,sy=np.clip(sx,0,240),np.clip(sy,0,240)
    im+=DU[sy:sy+H,sx:sx+W,None]*(f4([.020,.0125,.0125])*(1+.6*gece)+.16*ic);im+=DU2[240-sy:240-sy+H,240-sx:240-sx+W,None]*(f4([.011,.0065,.0068])+.08*ic)
    rx,ry=(0-C[0])*C[2]+OX,(0-C[1])*C[2]+OY;d2=((xx-rx)**2+(yy-ry)**2)/(C[2]**2);im+=np.exp(-d2/(2*150**2))[...,None]*f4([.036,.044,.058])*(.45+.8*gece)
    L=ciz(t,C);U=L[1];im+=U*1.1+blm(U,((9,.6,4),(38,.7,8)))
    im+=L[0]+blm(L[0],((2.5,.55,1),(12,.5,4),(40,.6,8)))
    lit=f4([.80,.86,.92])*(.94+.06*gece)+.12*np.minimum(ic,1.2)
    sira=sorted(range(1,13),key=lambda k:abs(t-VAR[k]) if t<UC else -k,reverse=True)
    rulolar(im,t,C,lit*1.12)
    kis=1-sm((t-15.5)/.5)
    for k in sira:
        so=sm((t-(VUR[k]+AD))/.35) if k<11 else 0
        pack(im,t,k,C,lit*(1-.62*so*kis))
    if kis>0:im*=1-.82*kis*sm((t-T1-.1)/.3)*UST
    dev(im,t,C,lit)
    for z,g in((BOM,1.15),(KUR,1.0),(SON,.55)):
        if t>z and t-z<1:im+=np.exp(-(d2/330**2)**.7)[...,None]*f4([.45,.78,1.])*g*math.exp(-(t-z)*7)
    K=np.zeros((H,W,3),'u1');ys=yazi_kiv(t,K,C);K=K.astype('f4')/115
    if ys:B=K[:960] ;im+=K+blm(K,((3,.8,1),(13,.6,4)))
    for n,y,o,k,z in ys:
        P=T[n];pr=1+.6*math.exp(-z*3);yaz(im,P*f4([.93,.98,1.,1]),y,o,0.62*pr)
        if 0<k<12:yaz(im,T[f'd{k}'],466,o)
    yaz(im,YA,240,1. if ACI else 1-sm((t-T1+.35)/.3));b=sm((t-DON-.20)/.35);yaz(im,YB,232,b,.3)
    b=sm((t-SON-.05)/.35);yaz(im,LO,1500,b);yaz(im,YC,1590,b)
    im=np.maximum(im,0);im=np.where(im<.75,im,.75+.25*(1-np.exp(-(im-.75)/.25)));o=np.clip(im,0,1)**(1/2.2);o+=np.random.default_rng(int(t*FPS)).normal(0,.005,(H,W)).astype('f4')[...,None]
    return (np.clip(o,0,1)*255).astype('u1')
ACI=False;kare0=kare;YZ0=YZ
def kare(t):                                  # açılış: önce sonuç (halka + havai fişek), sonra girdapla başa dönüş
    global ACI,YZ
    if t>=1.13:return kare0(t)
    ACI=True;YZ=[];o=kare0(19.86+t if t<.70 else 22.0+(min(t,1.05)-.70)/.35*.95);ACI=False;YZ=YZ0
    if t>.96:u=sm((t-.96)/.17);o=cv2.addWeighted(o,1-u,kare0(t),u,0)
    return o
if sys.argv[1]=='dene':
    ks=[cv2.resize(kare(float(x)),(360,640),interpolation=cv2.INTER_AREA) for x in sys.argv[3:]];cv2.imwrite(f'w/{sys.argv[2]}.png',np.hstack(ks))
else:
    import subprocess
    n,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-threads','1','-qp','10','-pix_fmt','yuv420p',f'w/f_{n}.mp4'],stdin=subprocess.PIPE)
    for i in range(a,b):f.stdin.write(kare(i/FPS).tobytes())
    f.stdin.close();f.wait()
