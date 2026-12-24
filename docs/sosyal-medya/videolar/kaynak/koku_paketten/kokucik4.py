"""Koku paketten cikar: gercek paket yirtilir, havlunun kokusu akar. python3 kokucik.py bas adim"""
from motor import *
import glob
F=24; L='../../../urun-kutuphanesi/'
def mip(im):
    a=im.astype('f4'); a[...,:3]*=a[...,3:]/255; R=[a]
    while max(R[-1].shape[:2])>24: h,w=R[-1].shape[:2]; R.append(cv2.resize(R[-1],(max(w*3//4,2),max(h*3//4,2)),interpolation=3))
    return R
E_={a:[mip(cv2.imread(f,-1)) for f in sorted(glob.glob(f'par/{a}*.png'))] for a in('cicek','cay','mandalina','limon')}
SC=[('limon','mp/divan.png',(222,196,158),2.0,'e'),('cicek','mp/movenpick.png',(196,200,236),.4,'b'),('cay','mp/cotto.png',(150,186,170),.4,'c'),('mandalina','mp/garson_sukru.png',(172,208,244),.4,'d')]
TH={'cicek':40,'cay':41,'mandalina':42,'limon':43}   # begenilen dizilisler sahne sirasindan bagimsiz
T=np.float32([0,5.1,8.5,11.9,15.4,20.2]); N=int(round(T[-1]*F))
Y=yazilar('cik')
def ciz(z,M4,x,y,sc,rot,yat,yac=0.,bl=0.,op=1.,gol=0.):
    """M4 mip; yat: 3B donme acisi, yac: donme ekseni"""
    c_=np.cos(yat); c_=np.sign(c_)*max(abs(c_),.2) if c_ else .2; im=M4[0]; S0=im.shape[1]
    for q in M4:
        im=q
        if S0*sc/q.shape[1]>=.8: break
    k=sc*S0/im.shape[1]; h,w=im.shape[:2]; a,b=rot,yac; R=lambda t:np.float32([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])
    A=R(a)@R(b)@np.diag([1,c_]).astype('f4')@R(-b)*k; r=.5*np.hypot(w,h)*k+bl*3+3+gol*3; x0,x1,y0,y1=int(max(x-r,0)),int(min(x+r+gol*2,W)),int(max(y-r,0)),int(min(y+r+gol*2,H))
    if x1-x0<3 or y1-y0<3: return
    d=np.float32([x-x0,y-y0])-A@np.float32([w/2,h/2]); q=cv2.warpAffine(im,np.hstack([A,d[:,None]]),(x1-x0,y1-y0),flags=1)
    if bl>.4:
        D=int(max(bl//4,1)); q=G(q,bl) if D==1 else cv2.resize(G(cv2.resize(q,None,fx=1/D,fy=1/D,interpolation=3),bl/D),(x1-x0,y1-y0),interpolation=1)
    if gol: g=G(cv2.warpAffine(q[...,3],np.float32([[1,0,gol],[0,1,gol*1.5]]),(x1-x0,y1-y0)),gol*.7); z[y0:y1,x0:x1]*=(1-.2*op*g[...,None]/255)
    isk=.86+.2*abs(np.cos(yat+.5)); m=q[...,3:]/255*op; z[y0:y1,x0:x1]=z[y0:y1,x0:x1]*(1-m)+q[...,:3]*isk*op
def paket_hazirla(f,en):
    a=cv2.imread(f,-1); s=en/a.shape[1]; a=cv2.resize(a,None,fx=s,fy=s,interpolation=3).astype('f4'); h,w=a.shape[:2]; r=np.random.default_rng(3)
    yy=np.arange(h); kes=w*.895+np.interp(yy,np.linspace(0,h,15),r.normal(0,5,15))+G(r.normal(0,1,(h,1)),1.5)[:,0]*5; X=np.arange(w)[None]; m=np.clip(kes[:,None]-X,0,1)
    on=a.copy(); on[...,3]*=m; kn=np.clip(1-(kes[:,None]-X)/3.5,0,1)*m; on[...,:3]=on[...,:3]*(1-kn[...,None]*.75)+250*kn[...,None]*.75     # yirtikta beyaz film kenari
    se=a.copy(); se[...,3]*=1-m; kn=np.clip(1-(X-kes[:,None])/3.5,0,1)*(1-m); se[...,:3]=se[...,:3]*(1-kn[...,None]*.7)+250*kn[...,None]*.7
    ic=np.zeros_like(a); m2=np.clip(kes[:,None]+16+4*np.sin(yy/23.)[:,None]-X,0,1); ic[...,3]=a[...,3]*m2; ic[...,:3]=np.float32([214,212,210])*(1-.35*np.clip(1-(X-kes[:,None])/14,0,1))[...,None]
    return on,se,ic,kes.mean()-w/2
hv=cv2.imread(L+'20x25_katli/havlu20_acik_20x25_oranli.png',-1)
def havlu(h):   # gercek kumastan katli havlu ucu
    b=hv[470:1370,60:1000,:3].astype('f4'); s=h/900; b=cv2.resize(b,None,fx=s,fy=s,interpolation=3); w=b.shape[1]; al=np.full(b.shape[:2],255,'f4'); y=np.linspace(0,1,h)[:,None]
    b*=(.9+.12*np.sin(np.pi*y)**.6)[...,None]*np.float32([.99,.985,.98]); X=np.linspace(0,1,w)[None]; b*=(1-.1*np.exp(-((X-.93)/.012)**2)-.1*np.exp(-((X-.965)/.01)**2))[...,None]
    q=np.dstack([b,al]); q=cv2.copyMakeBorder(q,3,3,3,3,0); q[...,3]=G(q[...,3],1); return q
PK=[]; EN=720
def al(k,en=EN):
    on,se,ic,mx=paket_hazirla(SC[k][1],en); hh=int(on.shape[0]*.80); tm=on.copy(); a_=cv2.imread(SC[k][1],-1); tm=cv2.resize(a_,(on.shape[1],on.shape[0]),interpolation=3).astype('f4'); return dict(tam=mip(tm),on=mip(on),se=mip(se),ic=mip(ic),mx=mx,w=en,h=on.shape[0],hv=mip(havlu(hh)),hw=havlu(hh).shape[1])
def par(k,n,seed):
    r=np.random.default_rng(seed); return dict(i=r.integers(0,99,n),g=r.normal(0,1,n),g2=r.normal(0,1,n),s=r.uniform(.6,1.25,n),r=r.uniform(0,6.28,n),dr=r.uniform(-1.6,1.6,n),y=r.uniform(0,6.28,n),dy=r.uniform(-2.6,2.6,n),b=r.uniform(0,3.1,n),v=r.uniform(.8,1.25,n),d=r.uniform(0,1,n))
def bez(P,s):
    P=np.float32(P); s=np.float32(s)[...,None]; return ((1-s)**3*P[0]+3*(1-s)**2*s*P[1]+3*(1-s)*s*s*P[2]+s**3*P[3])
BOY={'cicek':.86,'cay':.66,'mandalina':.56,'limon':.58}
def kokuyol(z,P,ac,renk,t,g=1.):    # yumusak koku izi
    if ac<=0: return
    D=6; hh,ww=H//D,W//D; m=np.zeros((hh,ww),'f4')
    for j in range(3):
        s=np.linspace(0,min(ac,1),60); p=bez(P,s); d=np.gradient(p,axis=0); n=np.stack([-d[:,1],d[:,0]],1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-6; o=(34+190*s)*np.sin(s*6.5-t*1.9+j*2.1); q=((p+n*o[:,None])/D).astype(int)
        for a in range(59): cv2.line(m,tuple(map(int,q[a])),tuple(map(int,q[a+1])),float(.75*(1-s[a])**.6+.1),int(4+15*s[a]))
    m=cv2.resize(G(m,8.5),(W,H),interpolation=1)[...,None]*.8*min(1,ac)**2*g; z[:]=z*(1-m)+np.float32(renk)*m
def sahne(k,u,sur,PKk):
    """u: sahne ani, paket cx,cy sabit; donen z"""
    ad,_,bg,ty,_y=SC[k]; z=np.ones((H,W,3),'f4')*np.float32(bg)*(ISIK**1.3)[...,None]+GR[...,None]
    ro=np.deg2rad(-24); ax=np.float32([np.cos(ro),np.sin(ro)]); up=np.float32([-ax[1],ax[0]]); C=np.float32([412,1110]); v=u-ty
    tit=0
    if v<0: tit=np.sin(u*31)*.012*np.clip((u-ty+.75)/.75,0,1)
    elif v<.5: tit=.035*np.exp(-v*9)*np.sin(v*42)
    C=C-ax*(16*np.exp(-max(v,0)*5) if v>0 else 0); R_=ro+tit; ax=np.float32([np.cos(R_),np.sin(R_)]); w=PKk['w']; A=C+ax*(PKk['mx']+4)
    P=[A,A+ax*250+np.float32([0,-70]),np.float32([960,330]),np.float32([330,-90])]
    y=e5(v/.5); acm=max(v-.02,0)
    # golge
    g=np.zeros((H//6,W//6),'f4'); bx=cv2.boxPoints(((float(C[0])/6+3,float(C[1])/6+6),(w/6*.97,PKk['h']/6*.95),float(np.rad2deg(R_)))); cv2.fillPoly(g,[bx.astype(int)],1.); z*=1-.3*cv2.resize(G(g,5),(W,H))[...,None]; z*=1-.2*cv2.resize(G(np.roll(g,(-4,-2),(0,1)),1.6),(W,H))[...,None]
    q=PK_P[k]; n=len(q['b']); boy=BOY[ad]; es=E_[ad]
    kokuyol(z,P,e5(v/1.7) if v>0 else 0,np.float32(bg)*.35+255*.68,u)
    # parcalar: agizdan cikar, aralikli zarif bir yay cizer, orada suzulur (yigilma yok)
    L_=[]
    if v>0:
        a0=np.float32([np.cos(ro),np.sin(ro)]); YL=yay(k,np.float32([412,1110])+a0*(PKk['mx']+4),a0)   # dizilis paketin sabit durusuna gore: her karede ayni
        for j,(s1,hd,sc,ro_,ya,ii,gc) in enumerate(YL):
            a=v-gc
            if a<=0: continue
            g_=1-(1-min(a/1.45,1))**3; s=s1*g_; p=YOL(A,ax,s)+hd*g_**1.4+np.float32([7*np.sin(u*.9+j),9*np.sin(u*.75+j*1.7)])*g_
            L_.append((max(s,.0905) if g_>.32 else s*.28,p,sc*(.3+.7*g_),ro_+(1-g_)*2.2*(-1)**j+.05*np.sin(u*.8+j),ya*(.35+.65*g_)+(1-g_)*3+.12*np.sin(u*.7+j*2),ii%len(es),0,.25+.5*sc))
    L_.sort(key=lambda e:e[7])
    ciz(z,PKk['ic'],*(C),1,R_,0) if v>0 else None
    if v>0: # havlu ucu
        c=C+ax*(PKk['mx']-PKk['hw']/2+92*e5((v-.1)/.8)); ciz(z,PKk['hv'],*c,1,R_,0,gol=5)
    G1=[e for e in L_ if e[0]<.09]; G2=[e for e in L_ if e[0]>=.09]
    for s,p,sc,ro_,ya,i,bl,yk in G1: ciz(z,es[i],*p,sc,ro_,ya,s*3,op=min(1,s/.02))
    ciz(z,PKk['on'] if v>0 else PKk['tam'],*C,1,R_,0)
    if v>0 and y<1: # kopan serit
        o=y; c=C+ax*(150*o+330*o*o)+np.float32([80,520])*o*o; ciz(z,PKk['se'],*c,1+.25*o,R_+1.5*o,1.0*o,.4,bl=5*o*o,gol=2+10*o)
    for s,p,sc,ro_,ya,i,bl,yk in G2: ciz(z,es[i],*p,sc,ro_,ya,i,bl=bl,gol=4+16*yk if bl<4 else 0)
    return cv2.warpAffine(z,np.float32([[1,0,0],[0,1,-60]]),(W,H),flags=0,borderMode=cv2.BORDER_REFLECT)
PK_P=[par(k,{'cicek':190,'cay':170,'mandalina':105,'limon':105}[SC[k][0]],11+k) for k in range(4)]
def final(u):
    z=np.ones((H,W,3),'f4')*np.float32((232,226,222))*(ISIK**1.3)[...,None]+GR[...,None]
    r=np.random.default_rng(8); yer=[(300,690,-13),(780,830,-9),(300,995,-13),(780,1135,-9)]
    for j,(x,y,a) in enumerate(yer):
        g=eo((u-.05-.1*j)/.8)
        if g<=0: continue
        P=KP[j]; R_=np.deg2rad(a); ax=np.float32([np.cos(R_),np.sin(R_)]); C=np.float32([x-36,y+(1-g)*500]); A=C+ax*P['mx']; ad=SC[j][0]; es=E_[ad]; q=PK_P[j]
        sh=np.zeros((H//6,W//6),'f4'); cv2.fillPoly(sh,[cv2.boxPoints(((float(C[0])/6+2,float(C[1])/6+4),(P['w']/6*.96,P['h']/6*.93),float(a))).astype(int)],1.); z*=1-.32*cv2.resize(G(sh,3),(W,H))[...,None]
        ciz(z,P['ic'],*C,1,R_,0); ciz(z,P['hv'],*(C+ax*(P['mx']-P['hw']/2+44)),1,R_,0,gol=3)
        S=[]
        for m in range(13):
            t0=q['b'][m]*.35+.35; a_=eo((u-t0-.1*j)/1.5)
            if a_<=0: continue
            an=R_+q['g'][m]*.5; di=(40+175*q['d'][m]**.7)*a_*(1+.03*u); p=A+np.float32([np.cos(an),np.sin(an)])*di+np.float32([0,-26*np.sin(u*.9+q['r'][m])*a_*.5]); S.append((q['d'][m],p,BOY[ad]*.36*q['s'][m]*(.4+.6*a_),q['r'][m]+q['dr'][m]*.35*a_+.12*np.sin(u+m),q['y'][m]*.35,q['i'][m]))
        S.sort(key=lambda e:e[0]); ciz(z,P['on'],*C,1,R_,0)
        for _,p,sc,ro,ya,i in S: ciz(z,es[i%len(es)],*p,sc,ro,ya,0,gol=6)
    return z
GEC=.62
def YOL(A,ax,s):   # agiz -> sag ust -> tepe -> sola kivrilan hilal
    P=np.float32([A,A+ax*110+[10,-60],[985,690],[930,440],[720,285],[470,265],[275,370],[205,560]]); n=len(P); P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); x=min(max(s,0),1)*(n-1); i=min(int(x),n-2); t=x-i; a,b,c,d=P[i:i+4]
    return (.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)).astype('f4')
_y={}
def yay(k,A,ax):
    if k in _y: return _y[k]
    ad=SC[k][0]; es=E_[ad]; r=np.random.default_rng(TH[SC[k][0]]); R=[]; D=[]
    for _ in range(9000):
        s=r.uniform(.10,1); gn=1-abs(s-.55)/.55; gn=max(gn,0)**.8; sc=(.2+.5*gn*r.uniform(.45,1.1))*BOY[ad]/.6*(1.15 if ad=='cay' else .92); ii=int(r.integers(99)); im=es[ii%len(es)][0]; rr=.5*sc*(max(im.shape[:2])*.62 if ad=='cay' else max(im.shape[:2])*.96)
        d=(YOL(A,ax,min(s+.01,1))-YOL(A,ax,max(s-.01,0))); d/=np.linalg.norm(d); hd=np.float32([-d[1],d[0]])*float(np.clip(r.normal(0,.55),-1,1))*(26+125*gn); p=YOL(A,ax,s)+hd
        if not(rr+22<p[0]<W-rr-22 and p[1]>rr+110) : continue
        if any(np.hypot(*(p-q))<rr+q2+12 for q,q2 in D): continue
        D.append((p,rr)); yo=np.arctan2(d[1],d[0]); R.append((s,hd,sc,(yo+r.normal(0,.45)) if ad=='cay' else r.uniform(0,6.28),r.uniform(-.75,.75),ii,.02+.75*r.uniform(0,1)*(1-.55*s)))
        if len(R)>=46: break
    _y[k]=R; return R
def kare(i):
    t=i/F; k=min(int(np.searchsorted(T,t+1e-6,'right')-1),4); u=t-T[k]
    al_=lambda k,u: sahne(k,u,0,PKH(k)) if k<4 else final(u)
    z=al_(k,u)
    if k>0 and u<GEC:   # eski kokunun dalgasi ekrani supurur, arkasindan yeni sahne
        o=al_(k-1,T[k]-T[k-1]+u); q=e5(u/GEC); X=np.arange(W,dtype='f4')[None]; Yy=np.arange(H,dtype='f4')[:,None]; e=(Yy+.35*X+70*np.sin(X/150+k))-(H+W*.35+520)*(1-q)+260; m=np.clip(e/8+.5,0,1)[...,None]; z=o*(1-m)+z*m
        ad=SC[k-1][0]; es=E_[ad]; r=np.random.default_rng(70+k)
        for j in range(120):
            x=r.uniform(-80,W+80); y=(H+W*.35+520)*(1-q)-260-.35*x-70*np.sin(x/150+k)+r.normal(0,85); sc=r.uniform(.75,1.35)*(1.25 if ad=='cay' else .95); ro=r.uniform(0,6.28)+q*r.uniform(-2,2); ya=r.uniform(-.7,.7); n=r.integers(99); ciz(z,es[n%len(es)],x,y,sc,ro,ya,0,gol=12)
    S=Sahne(z-GR[...,None]*1.)
    def y(ad,t0,sure): 
        c=1-e5((u-sure+.25)/.25) if sure else 1
        for j in(1,2,3):
            if ad+str(j) in Y: S.yaz(Y,ad+str(j),eo((u-t0-.13*(j-1))/.6),c)
    if k==0: y('a',-1,2.05); y(SC[0][4],2.35,5.1)
    elif k<4: y(SC[k][4],.75,T[k+1]-T[k])
    else: y('f',.7,0)
    return S.son(i)
_k={}
def PKH(k):
    if k not in _k: _k[k]=al(k)
    return _k[k]
if any(True for _ in[0]): KP=[al(j,470) for j in range(4)]
if __name__=='__main__': calis('e_cik4',kare,N)
