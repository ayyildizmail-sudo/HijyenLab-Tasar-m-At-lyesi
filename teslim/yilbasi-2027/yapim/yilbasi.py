"""Uc yilbasi filmi: python3 yilbasi.py el|saat|tombala bas adim"""
import sys; AD=sys.argv.pop(1)
from motor import *
F=24; e5v=lambda t:(lambda t:t*t*t*(t*(6*t-15)+10))(np.clip(t,0,1)); J=json.load(open('yazi_yb.json')); YB='/tmp/claude-0/s/063606834060/scratchpad/yb/'; L='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
Yaz={k:cv2.imread(f'y_{dict(el="yel",saat="ysaat",tombala="ytom")[AD]}_{k}.png',-1).astype('f4') for k in J[dict(el="yel",saat="ysaat",tombala="ytom")[AD]]}
def yz(S,ad,t,t0,t1=None):
    c=1-e5((t-t1+.3)/.3) if t1 else 1
    for j in(1,2,3):
        if ad+str(j) in Yaz: S.yaz(Yaz,ad+str(j),eo((t-t0-.13*(j-1))/.6),c)
_c={}
def oku(yol,sn):
    """sn: kaynak saniyesi"""
    c,p,im,fp=_c.get(yol,(None,-1,None,0))
    if c is None: c=cv2.VideoCapture(yol); fp=c.get(5) or 30; p=-1
    f=int(min(max(sn*fp,0),max(c.get(7)-2,1)))
    if f<p or f>p+90: c.set(1,f); p=f-1
    while p<f:
        if not c.grab(): break
        p+=1; ok,a=c.retrieve() if p==f else (0,None)
        if ok: im=a
    _c[yol]=(c,p,im,fp); return im
def kes(a,cx,cy,w,ow=W,oh=H,ton=(1,1,(1,1,1)),kes_=.5):
    a=a.astype('f4'); z=w/ow; HH,WW=a.shape[:2]; h=oh*z; cx=min(max(cx,w/2),WW-w/2); cy=min(max(cy,h/2),HH-h/2)
    a=cv2.warpAffine(a,np.float32([[z,0,cx-w/2],[0,z,cy-h/2]]),(ow,oh),flags=(cv2.INTER_LANCZOS4 if z<1.2 else cv2.INTER_AREA)|cv2.WARP_INVERSE_MAP,borderMode=1).clip(0,255); a=(a+kes_*(a-G(a,2.4))).clip(0,255)
    g_,sat,r=ton; a=255*(a/255)**g_; m=a.mean(2,keepdims=True); return ((m+(a-m)*sat)*np.float32(r)).clip(0,255)
def yakin(z,k): return z if abs(k-1)<1e-4 else cv2.warpAffine(z,np.float32([[k,0,W/2*(1-k)],[0,k,H/2*(1-k)]]),(W,H),flags=1,borderMode=1)
ekran=lambda z,a: 255-(255-z)*(1-np.clip(a,0,255)/255)
# ---------------------------------------------------------------- 1: ellerin yili
EM='klip2/eller.mov'; EL=(.86,1.12,(.96,1.0,1.05)); K=YB+'k/'
SH=[(EM,3.3,1.05,2.3,240,424,470,EL,'a'),(K+'44568.mp4',2.2,1.1,1.9,560,900,1000,(.95,1.05,(1,1,1)),'b'),(K+'45976.mp4',5.2,1,1.9,650,360,405,(.95,1.05,(.95,1,1.03)),'c'),(K+'45975.mp4',2.35,1,2.0,800,360,405,(.95,1.05,(.95,1,1.03)),'d'),(K+'20743.mp4',2.6,1,2.2,640,360,405,(.95,1.05,(1,1,1)),'e'),
    (EM,11.35,.95,2.5,240,424,470,EL,'f'),(EM,27.6,.9,3.2,240,424,470,EL,'g'),(EM,0,.03,4.6,240,330,470,EL,'h')]
TE=np.r_[0,np.cumsum([s[3] for s in SH])]
KAR=1-.6*np.clip((sy-.60)/.2,0,1)
_m=[]
def maytap(u):
    if not _m:
        for q in range(8):
            a=cv2.resize(oku(K+'20743.mp4',2.6+q*.33),(128,72)).astype('f4').mean(2); a=np.clip(a-150,0,None)**2; _m.append(float((a.sum(0)*np.arange(128)).sum()/max(a.sum(),1)*10))
    return float(np.interp(u,np.arange(8)*.33,G(np.float32(_m)[None],1)[0]))
def el(i):
    t=i/F; k=min(int(np.searchsorted(TE,t+1e-6,'right')-1),len(SH)-1); u=t-TE[k]; s=SH[k]; a=oku(s[0],s[1]+u*s[2])
    if s[0]==EM: a=cv2.bilateralFilter(a,5,14,3)
    a=kes(a,maytap(u) if k==4 else s[4],s[5],s[6]*(1-.014*u),ton=s[7],kes_=.9 if s[0]==EM else .4)
    a=a*(KAR if k<7 else 1-.72*np.clip((sy-.40)/.2,0,1))[...,None]
    S=Sahne(a-GR[...,None]); yz(S,s[8],u,.1 if k else .25,s[3] if k<7 else None); return S.son(i)
# ---------------------------------------------------------------- 2: gece yarisi saati
def saat_kur():
    global PK,OR,OR2,FON,TOW,SE
    FON=cv2.imread('yb/yaprak.png').astype('f4'); FON=255*(FON/255)**.92*.86
    m='divan zehra_bora cotto petrol_ofisi yedi_mehmet ajlan garson_sukru sahan vestel vom akbank movenpick'.split()
    PK=[Parca(f'mp/{x}.png',306) for x in m]
    D=cv2.imread(L+'paket_d_resort.png',-1); OR=Parca(D,372); h,w=D.shape[:2]; r=np.random.default_rng(3); kn=w*.885+np.interp(np.arange(h),np.linspace(0,h,13),r.normal(0,6,13))+G(r.normal(0,1,(h,1)),1.5)[:,0]*5; M=np.clip(kn[:,None]-np.arange(w)[None],0,1)
    on=D.astype('f4').copy(); on[...,3]*=M; ed=np.clip(1-(kn[:,None]-np.arange(w)[None])/4,0,1)*M; on[...,:3]=on[...,:3]*(1-.7*ed[...,None])+250*.7*ed[...,None]; se=D.astype('f4').copy(); se[...,3]*=1-M; OR2=Parca(on,372); SE=Parca(se,372)
    TOW=Parca(L+'rulo_kapali_dogru.png',300)
YER=[(890,424),(890,702),(890,980),(890,1258),(890,1536),(540,1536),(190,1536),(190,1258),(190,980),(190,702),(190,424),(540,424)]   # 1..12
AC=[np.degrees(np.arctan2(y-980,x-540)) for x,y in YER]; ACI=[AC[0]]
for a in AC[1:]: ACI.append(a+360*np.ceil((ACI[-1]-a)/360))
HF,HX=0.0,820; FT=(1.35,3.9); VUR=[1.7+.5*j for j in range(12)]; GY=VUR[-1]+.75; rk=np.random.default_rng(6).uniform(-4,4,12); _k={}
def saat_taban(n):
    if n not in _k:
        _k.clear(); S=Sahne(FON.copy()-GR[...,None])
        for j in range(n): S.koy(PK[j],*YER[j],rk[j],0,yuk=12)
        _k[n]=S.z.copy()
    return _k[n].copy()
def saat(i):
    t=i/F; n=sum(t>=v+.34 for v in VUR); S=Sahne(FON); S.z=saat_taban(n)
    for j in range(n,12):
        g=(t-VUR[j]+.02)/.36
        if g>0: S.koy(PK[j],*YER[j],rk[j]+14*(1-e5(g))*(-1)**j,330*(1-e5(g)),op=min(1,g*5),yuk=12)
    b=ACI[0]-35
    a=b
    for j in range(12): a+=(ACI[j]-(ACI[j-1] if j else b))*eb((t-VUR[j])/.34,2.2)
    v=t-GY
    if v<0: S.koy(OR,540,980,a+np.sin(max(t-GY+.4,0)*60)*1.6*(t>GY-.4),6,yuk=14)
    else:
        d=np.float32([np.cos(np.deg2rad(a)),np.sin(np.deg2rad(a))]); q=e5((v-.12)/.9); S.koy(TOW,*(np.float32([540,980])+d*(8+150*q)),a,2,yuk=6); S.koy(OR2,540,980,a,6,yuk=14)
        if v<.7: y=e5(v/.7); S.koy(SE,*(np.float32([540,980])+d*150*y+np.float32([260*y*y,120*y*y])),a+130*y,200*y,op=1-e5((v-.35)/.35),yuk=14)
    z=S.z
    if FT[0]<=v<FT[1]+.45:   # tam ekran gercek havai fisek, sonra masaya donus
        m=kes(oku(K+'28375.mp4',HF+(v-FT[0])),HX,358,374*(1-.02*(v-FT[0])),kes_=.3,ton=(.74,1.2,(.74,.93,1.18))); m=m*(1-.22*np.exp(-(((sy-.49)/.2)**2)))[...,None]
        if v<FT[1]: S.z=m-GR[...,None]*0; yz(S,'c',v,FT[0]+.1,FT[1]); return S.son(i)
        z=m*(1-e5((v-FT[1])/.45))+z*e5((v-FT[1])/.45)
    kr=.72*e5v((.215-sy)/.12)+0; al=.8*e5v((sy-.845)/.05)*(e5((v-4.0)/.6) if v>0 else 0); z=yakin(z,1+.0035*t); z=z*(1-kr[...,None])*(1-al[...,None]) if np.ndim(al) else z*(1-kr[...,None])
    S.z=z; yz(S,'a',t,.1,4.4); yz(S,'b',t,4.6,GY-.05); yz(S,'e',t,GY+4.2); yz(S,'d',t,GY+4.6); return S.son(i)
# ---------------------------------------------------------------- 3: tombala
def tas(n):
    w=cv2.imread(YB+'ph/wood_table_001.jpg'); w=cv2.resize(w[200:1000,300:1100],(400,400),interpolation=3).astype('f4'); g=w.mean(2,keepdims=True); w=np.float32([128,186,222])*(.72+.28*g/g.mean())*(1+.0*g); y,x=np.mgrid[0:400,0:400].astype('f4')-199.5; r=np.hypot(x,y)
    w*=(1-.30*np.clip((r-168)/24,0,1)*np.clip(.5+(x+y)/300,0,1)+.10*np.clip((r-168)/24,0,1)*np.clip(.5-(x+y)/300,0,1))[...,None]; h=np.exp(-((r-150)/3.2)**2); w=w*(1-.75*h[...,None])+np.float32([32,24,130])*.75*h[...,None]
    m=cv2.imread(f'yb/n{n}.png',-1).astype('f4'); a=m[...,3:]/255; hi=np.roll(a,(3,3),(0,1)); w=w*(1-a)+m[...,:3]*np.clip(w/200,.7,1.1)*a; w+=22*np.clip(hi-a,0,1); return Parca(np.dstack([w.clip(0,255),255*np.clip(192-r,0,1)]),158,ton=False)
def tom_kur():
    global MASA,KART,TAS,P7,P20,P25,HV
    MASA=cv2.imread('yb/masa.png').astype('f4'); MASA=255*(MASA/255)**.80
    k=cv2.resize(cv2.imread('yb/kart0.png'),(1340,1240),interpolation=3).astype('f4'); r=np.random.default_rng(4); n=G(r.normal(0,1,k.shape[:2]),.9)*5+cv2.resize(G(r.normal(0,1,(155,168)),5),(1340,1240))*26; k=k*.955+n[...,None]*np.float32([.8,1,1]); k=G(k,.7); yy,xx=np.mgrid[0:1240,0:1340]; k*=(1.03-.09*(xx/1340.*.6+yy/1240.*.4))[...,None]
    a=np.full((1240,1340),255,'f4'); d=np.minimum(np.minimum(xx,1339-xx),np.minimum(yy,1239-yy)).astype('f4'); c=np.hypot(np.clip(26-np.minimum(xx,1339-xx),0,None),np.clip(26-np.minimum(yy,1239-yy),0,None)); a*=np.clip(26-c,0,1); k*=(.9+.1*np.clip(d/5,0,1))[...,None]; KART=Parca(np.dstack([k.clip(0,255),a]),920,ton=False)
    TAS={n:tas(n) for n in(7,12,20,25,30)}
    s=cv2.imread(L+'7x12_islak_mendil/paket7_sariyer_borekcisi.png',-1); m=np.zeros(s.shape[:2],'u1'); m[10:58,646:886]=255; b=cv2.inpaint(s[...,:3],m,9,cv2.INPAINT_TELEA); s=np.dstack([b,s[...,3]])
    P7=Parca(s,410); P20=Parca('mp/sahan.png',480); P25=Parca('mp/rulo_zehra_bora.png',580); HV=Parca(L+'rulo_kapali_dogru.png',442)
KY=1130; CX=(271,806); RY=(939,1176,1413)
OY=[(7,0,0,1.5),(12,1,0,2.15),(20,0,1,5.0),(25,1,1,5.6),(25,0,2,8.3),(30,1,2,8.9)]; PY=[(0,2.95),(1,6.4),(2,9.8)]
def tombala(i):
    t=i/F; S=Sahne(MASA-GR[...,None]); S.koy(KART,540,KY,-1.2,0,yuk=7)
    r=np.deg2rad(-1.2); D=lambda x,y:(540+(x-540)*np.cos(r)-(y-KY)*np.sin(r),KY+(x-540)*np.sin(r)+(y-KY)*np.cos(r))
    for n,c,s,t0 in OY:   # tas yuvarlanir, oturur
        v=t-t0
        if v<=0: continue
        q=eo(v/.62); x,y=D(CX[c],RY[s]); x0=x+(520 if c else -520); y0=y-260; dp=0
        pt=PY[s][1]+.1
        if t>pt: dp=e5((t-pt)/.4)     # paket inince taslar kenara kayar
        yon=1 if c else -1; S.koy(TAS[n],x0+(x-x0)*q+yon*dp*60,y0+(y-y0)*q+dp*18,(1-q)*(320 if c else -320)+yon*dp*24,70*abs(np.sin(min(v/.62,1)*np.pi))*(1-q),yuk=9)
    for (s,t0),p,rt,(bx,by,br) in list(zip(PY,(P7,P20,P25),(3,-3,2),((205,1735,-14),(850,1716,9),(480,1782,-3)))):   # paketler bastan masada, sirasi gelince karta cikar
        q=e5((t-t0+.1)/.6); x,y=D(540,RY[s]); S.koy(p,bx+(x-bx)*q,by+(y-by)*q,br+(rt-br)*q,150*np.sin(np.pi*q),yuk=13)
    v=t-11.0
    if v>0:   # icindeki havlu yuvarlanarak gelir
        q=eo(v/1.1); S.koy(HV,-420+(560+420)*q,1735,-3,0,yuk=15)
    z=yakin(S.z,1.012+.0022*t); fl=1+.02*np.sin(t*9)+.012*np.sin(t*23.); z=z*(1+(fl-1)*np.exp(-(((sx-.56)/.3)**2+((sy-.33)/.17)**2))[...,None]*3); z*=(1-.58*e5v((.31+.10*e5((t-13)/.8)-sy)/.13))[...,None]
    S.z=z; yz(S,'a',t,.15,2.95); yz(S,'b',t,3.15,6.4); yz(S,'c',t,6.6,9.8); yz(S,'d',t,10.0,13.2); yz(S,'e',t,13.4); return S.son(i)
if AD=='saat': saat_kur()
if AD=='tombala': tom_kur()
SURE=dict(el=TE[-1],saat=GY+9.0,tombala=18.0)
if __name__=='__main__': calis('e_y'+AD,dict(el=el,saat=saat,tombala=tombala)[AD],int(round(SURE[AD]*F))); print(AD,SURE[AD])
