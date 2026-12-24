"""Yilbasi agaci: gercek agac cekimleri, gercek suslerin arasinda sallanan gercek paketler. python3 agac.py bas adim"""
import sys; from motor import *
F=24; YB='/tmp/claude-0/s/063606834060/scratchpad/yb/k/'; L='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
e5v=lambda t:(lambda t:t*t*t*(t*(6*t-15)+10))(np.clip(t,0,1)); Yaz={k:cv2.imread(f'y_agac_{k}.png',-1).astype('f4') for k in json.load(open('yazi_agac.json'))['agac']}
IZ=np.load('ag/iz.npy'); _c={}
def oku(ad,f):
    c,p,im=_c.get(ad,(None,-1,None)); f=int(max(f,0))
    if c is None: c=cv2.VideoCapture(YB+ad+'.mp4'); p=-1
    if f<p or f>p+60: c.set(1,f); p=f-1
    while p<f:
        if not c.grab(): break
        p+=1; ok,a=c.retrieve() if p==f else (0,0); im=a if ok else im
    _c[ad]=(c,p,im); return im
def kes(a,M): return cv2.warpAffine(a.astype('f4'),np.float32(M),(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=1).clip(0,255)
class T3:   # asili nesne: doku + baglanti
    def __init__(s,yol,en,ip=1):
        a=cv2.imread(yol,-1).astype('f4'); a[...,:3]*=a[...,3:]/255; a=cv2.copyMakeBorder(a,6,6,6,6,0); s.en=en; s.k=en/(a.shape[1]-12); s.L=[a]; s.ip=ip
        while s.L[-1].shape[1]>120: b=s.L[-1]; s.L.append(cv2.resize(b,None,fx=.7,fy=.7,interpolation=3))
        s.h=(a.shape[0]-12)*s.k
rng=np.random.default_rng(4); FAZ=cv2.resize(G(rng.normal(0,1,(48,27)),1.0),(W,H),interpolation=2)*14
def ip_ciz(z,p,q,kal,op=.9):
    p,q=np.float32(p),np.float32(q); x0,x1=int(max(min(p[0],q[0])-6,0)),int(min(max(p[0],q[0])+7,W)); y0,y1=int(max(min(p[1],q[1])-6,0)),int(min(max(p[1],q[1])+7,H))
    if x1<=x0 or y1<=y0: return
    m=np.zeros((y1-y0,x1-x0),'f4'); cv2.line(m,tuple(int(v*8) for v in(p-[x0,y0])),tuple(int(v*8) for v in(q-[x0,y0])),1.,max(int(round(kal)),1),cv2.LINE_AA,3)
    yy=np.arange(y0,y1)[:,None]; c=np.float32([104,178,222])*(.62+.45*np.sin(yy*.9)**2*.6+.25*np.sin(yy/97.)**2)[...,None]; z[y0:y1,x0:x1]=z[y0:y1,x0:x1]*(1-m[...,None]*op)+c*m[...,None]*op
def as_(z,o,px,uz,th,ph,yaw,isik=.86,bl=0,op=1.,yans=None):
    """px: ipin ust noktasi x (y=-400), uz: ip boyu, th: ip acisi, ph: paketin ek acisi, yaw: kendi ekseninde donus"""
    A=np.float32([px,-400]); d=np.float32([np.sin(th),np.cos(th)]); B=A+d*uz      # dugum
    a=th*.6+ph; ca,sa=np.cos(-a),np.sin(-a); R=np.float32([[ca,-sa],[sa,ca]]); w,h=o.en,o.h; cy,sy_=np.cos(yaw),np.sin(yaw); up=(w*.20 if o.ip==2 else 0)
    Q=[]
    for x,y in((-w/2,0),(w/2,0),(w/2,h),(-w/2,h)):
        pz=1+x*sy_/1500.; Q.append(R@np.float32([x*cy*pz,up+(y-h/2)*pz+h/2])+B)
    Q=np.float32(Q); kal=2.4*(1+bl*.12)
    ip_ciz(z,A,B,kal,.9*op/(1+bl*.15))
    if o.ip==2:
        for u in(.07,.93): ip_ciz(z,B,Q[0]*(1-u)+Q[1]*u+(Q[3]-Q[0])*.045,kal*.8,.9*op)
    sc=np.linalg.norm(Q[1]-Q[0])/w*o.k
    k=0
    while k+1<len(o.L) and sc*(1/.7)**(k+1)<=1.0: k+=1
    im=o.L[k]; hh,ww=im.shape[:2]; e=6*.7**k; pad=int(bl*3+4); x0,y0=int(max(Q[:,0].min()-pad,0)),int(max(Q[:,1].min()-pad,0)); x1,y1=int(min(Q[:,0].max()+pad,W)),int(min(Q[:,1].max()+pad,H))
    if x1-x0<3 or y1-y0<3: return
    M=cv2.getPerspectiveTransform(np.float32([[e,e],[ww-e,e],[ww-e,hh-e],[e,hh-e]]),Q-np.float32([x0,y0])); q=cv2.warpPerspective(im,M,(x1-x0,y1-y0),flags=1)
    if bl: q=G(q,bl)
    al=q[...,3:]/255*op; g=np.linspace(0,1,x1-x0)[None,:,None]; gy=np.linspace(0,1,y1-y0)[:,None,None]; s=isik*(1.04-.16*gy+.55*sy_*(g-.5)); c=q[...,:3]*op*s*np.float32([.86,.95,1.02])
    if yans is not None and o.ip==2: c=c+al*np.clip(yans[y0:y1,x0:x1][:,::-1]-18,0,None)*.34      # agac isiklarinin filmde yansimasi
    z[y0:y1,x0:x1]=z[y0:y1,x0:x1]*(1-al)+c
P={n:(f,b) for n,f,b in[('divan','mp/divan.png',430),('sariyer','ag/p7_sariyer_borekcisi.png',370),('cotto','mp/cotto.png',430),('mehmet','mp/yedi_mehmet.png',430),('dresort',L+'paket_d_resort.png',520),('mov','mp/movenpick.png',430),('muy','ag/p7_muyessera.png',370),('garson','mp/garson_sukru.png',430),('sahan','mp/sahan.png',430),('zehra','mp/rulo_zehra_bora.png',520),('vom','mp/vom.png',430)]}
OB={n:T3(f,b,2) for n,(f,b) in P.items()}
TB={n:T3(f'ag/t_{n}.png',400) for n in 'kirmizi_sim pembe turuncu altin zeytin kirmizi_par yesil_sim kirmizi_mat'.split()}
def topp(n,cap): o=T3.__new__(T3); b=TB[n]; o.__dict__.update(b.__dict__); s=cap/220; o.en=400*s; o.k=b.k*s; o.h=b.h*s; return o
def led(z,t,guc=1.,esik=150):
    """gercek isik noktalarini kisip acar, etrafina isik yayar"""
    m=np.clip((z.max(2)-esik)/60,0,1); m=G(m,2.5); f=.5+.5*np.sin(t*4.2+FAZ); f=f*f*(3-2*f); z=z*(1-m*.72*(1-f))[...,None]; h=np.clip(z-esik,0,None)*(m*(.4+f))[...,None]
    k=cv2.resize(h,(W//4,H//4),interpolation=3); return np.clip(z+guc*(1.5*cv2.resize(G(k,3),(W,H))+1.6*cv2.resize(G(k,11),(W,H))),0,255)
TB1=2.9; TB2=15.0; SON=20.4
def sus_agac(z,src,t,g,ts):
    """butun agac: paketler dallarda sus gibi. src: kaynak kareye afin"""
    ham=z.copy(); YR=[('mov',638,128,0),('cotto',590,215,1),('mehmet',688,232,2),('dresort',622,318,3),('divan',552,384,4),('sariyer',716,372,5),('garson',636,418,6)]
    for n,x,y,j in YR:
        q=eb((t-ts-.13*j)/.55,1.8)
        if t<ts+.13*j: continue
        A=g@np.float32([x,y,1]); s=np.linalg.norm(g[:,0]); o=T3.__new__(T3); o.__dict__.update(OB[n].__dict__); w=(82 if n in('dresort','zehra') else 60 if n in('sariyer','muy') else 68)*s; r=w/o.en; o.en=w; o.k*=r; o.h*=r
        a=.10*np.sin(t*2.3+j*1.9)+.25*np.exp(-(t-ts-.13*j)*1.6)*np.cos(t*7+j)
        bx0,by0=int(max(A[0]-w*.75,0)),int(max(A[1]-20,0)); bx1,by1=int(min(A[0]+w*.8,W)),int(min(A[1]+o.h+w*.5,H)); zz=z[by0:by1,bx0:bx1]
        if zz.size: gm=np.zeros(zz.shape[:2],'f4'); cv2.rectangle(gm,(int(w*.27),int(w*.24)+20),(int(w*1.2),int(w*.24+o.h)+22),1.,-1); zz*=1-.45*G(gm,w*.07)[...,None]*min(q,1)
        # kisa ip: ust noktasi dalda
        B=T3.__new__(T3); B.__dict__.update(o.__dict__); as_kisa(z,B,A,a,.35*np.sin(t*1.1+j*2.2),1-(1-q)*.8,ham)
    m=np.clip((ham.max(2)-205)/40,0,1)[...,None]*.55; z[:]=z*(1-m)+np.maximum(z,ham)*m
def as_kisa(z,o,A,a,yaw,olc,yans):
    d=np.float32([np.sin(a),np.cos(a)]); o.en*=max(olc,.05); o.k*=max(olc,.05); o.h*=max(olc,.05); uz=26; px=A[0]; 
    # as_ ip ustunu y=-400 kabul eder; kaydirarak kullan
    th=0; Zs=z; w=o.en
    B=A+d*uz; ip_ciz(z,A,B,2,.85); ca,sa=np.cos(-a),np.sin(-a); R=np.float32([[ca,-sa],[sa,ca]]); up=w*.2; cy,sy_=np.cos(yaw),np.sin(yaw); Q=np.float32([R@np.float32([x*cy*(1+x*sy_/600),up+y])+B for x,y in((-w/2,0),(w/2,0),(w/2,o.h),(-w/2,o.h))])
    for u in(.07,.93): ip_ciz(z,B,Q[0]*(1-u)+Q[1]*u,1.6,.85)
    k=0
    while k+1<len(o.L) and o.k*(1/.7)**(k+1)<=1.0: k+=1
    im=o.L[k]; hh,ww=im.shape[:2]; e=6*.7**k; x0,y0=int(max(Q[:,0].min()-3,0)),int(max(Q[:,1].min()-3,0)); x1,y1=int(min(Q[:,0].max()+4,W)),int(min(Q[:,1].max()+4,H))
    if x1-x0<3 or y1-y0<3: return
    M=cv2.getPerspectiveTransform(np.float32([[e,e],[ww-e,e],[ww-e,hh-e],[e,hh-e]]),Q-np.float32([x0,y0])); q=cv2.warpPerspective(im,M,(x1-x0,y1-y0),flags=1); al=q[...,3:]/255; gx=np.linspace(-.5,.5,x1-x0)[None,:,None]; z[y0:y1,x0:x1]=z[y0:y1,x0:x1]*(1-al)+q[...,:3]*(.80+.4*sy_*gx)*np.float32([.80,.93,1.03])
def uzak(t,f0,hiz,zm,ts,t0=0):
    f=f0+hiz*(t-t0)*25; i=int(min(f,382)); a=oku('46407',i); T=IZ[i]; s=np.hypot(T[0,0],T[1,0])
    c=np.float32(T@np.float32([640,370,1])); w=405*zm; k=w/W; cy=min(max(c[1]-10,k*H/2),720-k*H/2); M=np.float32([[k,0,c[0]-w/2],[0,k,cy-k*H/2]]); z=kes(a,M); g=np.float32([[T[0,0]/k,T[0,1]/k,(T[0,2]-M[0,2])/k],[T[1,0]/k,T[1,1]/k,(T[1,2]-M[1,2])/k]]); return z,g
def yakin_fon(t):
    u=(t-TB1); i=int(min(20+u*22,420)); a=oku('46406',i); w=330-3*u; k=w/W; cx=520-u*7; cy=230+u*22; cy=min(max(cy,k*H/2),720-k*H/2); z=kes(a,[[k,0,cx-w/2],[0,k,cy-k*H/2]]); z=G(z,5.0); return led(z,t,1.25,135)
# dalga: (ad, x, ip ucu y, gecikme, faz)  ; toplar (ad,x,y,cap,blur,isik,gecikme)
DAL=[(TB1+.15,6.45,[('divan',330,470,0,0),('sariyer',770,860,.28,1.7),('cotto',340,1090,.5,3.1)],[('kirmizi_sim',830,420,190,0,.8,.1),('altin',120,900,150,0,.8,.35),('zeytin',930,1300,170,0,.85,.45),('pembe',560,300,105,2.5,.6,.2),('yesil_sim',610,1010,100,3,.6,.3),('kirmizi_par',60,300,300,13,.55,.0)]),
     (6.75,10.35,[('dresort',620,430,0,.8),('mov',330,790,.25,2.4),('garson',740,1080,.5,4.0)],[('altin',160,420,180,0,.82,.1),('kirmizi_sim',820,790,200,0,.8,.3),('pembe',150,1290,170,0,.8,.45),('zeytin',560,700,100,3,.6,.2),('kirmizi_mat',500,1240,95,3,.55,.3),('turuncu',1040,300,320,14,.5,0)]),
     (10.65,TB2-.75,[('muy',310,420,0,.4),('mehmet',740,740,.25,2.0),('zehra',420,1090,.5,3.6)],[('zeytin',800,360,190,0,.85,.1),('kirmizi_par',150,800,170,0,.8,.3),('altin',880,1220,170,0,.82,.45),('kirmizi_sim',560,620,105,3,.55,.2),('yesil_sim',90,1330,120,2.5,.6,.35),('kirmizi_sim',40,250,310,13,.5,0)])]
_L=[]
for (y0,y1,sark,n,b,s) in((250,120,170,9,0,1),(760,900,150,10,3,.8),(1330,1190,150,9,0,1)):
    u=np.linspace(-.04,1.04,220); _L.append((np.stack([u*W,y0+(y1-y0)*u+4*sark*u*(1-u)],1),n,b,s))
def ledtel(z,t):
    isi=np.zeros((H//4,W//4,3),'f4'); cek=np.zeros((H,W,3),'f4'); sal=np.sin(t*.9)*6
    for j,(p,n,b,s) in enumerate(_L):
        q=p+np.float32([0,sal*(1-.3*j)]); m=np.zeros((H,W),'f4'); cv2.polylines(m,[np.int32(q*8)],False,1.,3,cv2.LINE_AA,3); m=G(m,.7+b)[...,None]; z=z*(1-.8*m)+np.float32([16,34,22])*.8*m
        for i in range(n):
            x,y=q[int((i+.5)/n*219)]; y+=9; g=.5+.5*np.sin(t*3.6+i*2.4+j*1.3); g=g*g*(3-2*g); g=(.18+.82*g)*np.clip((t-TB1-.05*i)/.35,0,1)*s
            r=np.float32([[70,176,255],[95,200,255],[60,150,255]][(i+j)%3]); cv2.ellipse(cek,((x,y),(13+3*b,21+3*b),(i*37)%50-25),tuple(float(v) for v in (r*.45+np.float32([215,240,255])*.75)*g),-1,cv2.LINE_AA)
            cv2.circle(isi,(int(x/4),int(y/4)),4,tuple(float(v) for v in r*g),-1)
    cek=G(cek,1.6)+G(cek,5)*.7; h=4.2*G(isi,5)+7*G(isi,17); return np.clip(z+cek+cv2.resize(h,(W,H))*.62,0,255)
def yakin(t):
    z=ledtel(yakin_fon(t)*1.22,t); yan=cv2.resize(G(cv2.resize(z,(W//6,H//6),interpolation=3),5),(W,H))
    for tur in(0,1,2):   # arka toplar, keskin nesneler, on bulanik
        for t0,t1,PS,TS in DAL:
            if t<t0 or t>t1+.9: continue
            cik=e5((t-t1)/.85)*-2300
            if tur==1: PS=sorted(PS,key=lambda p:-p[2])
            for n,x,y,cap,bl,isk,gc in TS:
                if (tur==0 and 0<bl<8) or (tur==1 and bl==0) or (tur==2 and bl>8):
                    v=t-t0-gc
                    if v<=0: continue
                    iniş=1-np.exp(-4.2*v)*np.cos(5.2*v); uz=y+400-(1-iniş)*1500+cik*(1.25 if bl>8 else .8 if bl else 1)*(1+.1*(x/W)); th=(.045*np.exp(-.5*v)+.012)*np.sin(1.75*v+x*.01); as_(z,topp(n,cap),x-(y+400)*.0,max(uz,1),th,.05*np.sin(3.1*v+x),0,isk,bl)
            if tur==1:
                for n,x,y,gc,fz in PS:
                    v=t-t0-gc
                    if v<=0: continue
                    iniş=1-np.exp(-3.8*v)*np.cos(4.8*v); uz=y+400-(1-iniş)*1500+cik; th=(.055*np.exp(-.45*v)+.014)*np.sin(1.6*v+fz); ph=(.16*np.exp(-.8*v)+.02)*np.sin(3.4*v+fz); yaw=(.85*np.exp(-.55*v)+.16)*np.sin(1.5*v+fz)
                    o=OB[n]; as_(z,o,x,max(uz,1),th,ph,yaw,.90,0,1,yan)
    return z
def yz(z,ad,t,t0,t1=None):
    S=Sahne.__new__(Sahne); S.z=z; c=1-e5((t-t1+.3)/.3) if t1 else 1
    for j in(1,2,3):
        if ad+str(j) in Yaz: S.yaz(Yaz,ad+str(j),eo((t-t0-.13*(j-1))/.6),c)
def kare(i):
    t=i/F
    if t<TB1+.5:   # karanlik agac, isiklar yukaridan asagi yanar
        z0,g=uzak(t,0,.35,1-.05*t-(.45*e5((t-TB1+.45)/.95)),0); z=led(z0*1.18,t,1.25,160); c=-250+2700*e5(t/2.0); m=e5v((c-np.arange(H,dtype='f4'))/420)[:,None]; kap=np.clip((z0.max(2)-120)/70,0,1); kap=np.minimum(1,G(kap,3)*1.5)
        kr=z0*np.float32([.55,.44,.38])*(1-.92*kap[...,None]); z=kr*(1-m[...,None])+z*m[...,None]; sus_agac(z,None,t+3,g,-5) if 1 else 0
        z*=(.42+.58*m[...,None]) if t<2.4 else 1
        a=z
    if t>=TB1:
        b=yakin(t) if t<TB2+.7 else None
        if t<TB1+.5: q=e5((t-TB1)/.5); z=G(a,.5+16*q)*(1-q)+b*q
        elif b is not None: z=b
    if t>=TB2:
        u=t-TB2; z2,g=uzak(t,215,.55,.80+.2*e5(u/1.6),0,TB2); z2=led(z2*1.18,t,1.25,160); sus_agac(z2,None,t,g,TB2-3)
        if u<.7 : q=e5(u/.7); z=z*(1-q)+G(z2,.5+16*(1-q))*q
        else: z=z2
    alt=1-(.62 if t<TB2 else .74)*e5v((sy-.70)/.16); z=z*alt[...,None]; yz(z,'a',t,.35,TB1+.1); yz(z,'b',t,3.5,6.9); yz(z,'c',t,7.4,10.8); yz(z,'d',t,11.3,TB2); yz(z,'e',t,TB2+.9)
    return (z+np.random.default_rng(i).normal(0,1.6,(H,W,1)).astype('f4')).clip(0,255).astype('u1')
if __name__=='__main__': calis('e_agac',kare,int(SON*F))
