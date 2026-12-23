import os; os.environ['AD']='hilton'; _c=os.getcwd(); os.chdir('/tmp/claude-0/s/063606834060/scratchpad/bilgi/v4/post')
import sys; sys.path.insert(0,'.'); sys.path.append(_c); import film; os.chdir(_c)
from motor import *
N=600; Y=yazilar('gun'); C=40.; M=film.M
p7=Parca('../otel/mendil_7x12_hilton.png',12*C); a7=Parca('../k7/mendil7_acik.png',16*C); p20=Parca('../otel/katli_20x25_hilton.png',13.7*34); p20b=Parca('../otel/katli_20x25_hilton.png',13.7*C); pr=Parca('../otel/rulo_25x30_hilton.png',17*C)
KU='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
T=cv2.imread('serit.png',-1).astype('f4')   # serit; paket 17 cm olcusune gore ekranda 12,1 cm en
PXC=T.shape[1]/10.; TAM=25*PXC; R0=1.15*PXC; TS_=54
def rulo(p):
    """p: acilma 0-1; gercek kumas serit, ucta kalan rulo"""
    n,w=T.shape[:2]; ac=int(p*.43*TAM); R=np.sqrt(1-ac/TAM)*R0; HH=int(.43*TAM+2*R0+60); o=np.zeros((HH,w+2*TS_,4),'f4'); y0=26; X=w+2*TS_-8
    y=np.arange(-int(R),int(R)+1,dtype='f4'); c=y0+max(ac,int(R)); 
    if ac>4: d=T[:ac].copy(); d[...,:3]*=(1-.20*np.exp(-(ac-R*.9-np.arange(ac)).clip(0)/34.))[:,None,None]; o[y0:y0+ac,TS_:TS_+w]=d
    u=np.clip(y/R,-1,1); s=(ac+R*np.arcsin(u)+R*1.7)%(n-60)+30; m=cv2.remap(T,np.repeat(np.arange(X,dtype='f4')[None]*(w-60)/X+30,len(y),0),np.repeat(np.float32(s)[:,None],X,1),1); g=np.sqrt(1-u*u)
    m[...,:3]*=(.66+.37*g-.09*u)[:,None,None]; e=np.minimum(np.arange(X),np.arange(X)[::-1]).astype('f4'); m[...,:3]*=(1-.15*np.exp(-e/14.))[None,:,None]; q=np.clip((40-e)/40,0,1); lim=.60+.40*np.sqrt(1-q*q)
    m[...,3]=255*np.clip((lim[None]-np.abs(u)[:,None])*R+.5,0,1); a=c-int(R); al=m[...,3:]/255; Z=o[a:a+len(y),4:4+X]; ao=Z[...,3:]/255; ya=al+ao*(1-al); o[a:a+len(y),4:4+X]=np.dstack([(m[...,:3]*al+Z[...,:3]*ao*(1-al))/np.maximum(ya,1e-4),ya*255]); return o
def isik(t):
    """gun isigi: pencere + yaprak golgesi kayar, aksam lamba"""
    dg=key(t,[(0,0),(9.6,1),(11.6,1.0)]); ak=e5((t-10.0)/1.6); w,h=W//4,H//4; m=np.zeros((h,w),'f4'); ox=-150+330*dg; eg=.62-.75*dg
    for a in range(-1,4):
        for b in range(-1,4):
            x,y=ox+a*118,b*150-20; q=np.float32([[x,y],[x+104,y],[x+104,y+134],[x,y+134]]); q[:,0]+=(q[:,1]-h/2)*-eg; cv2.fillPoly(m,[np.int32(q*8)],1.,shift=3)
    sa=1.6*np.sin(t*1.1)
    for k in range(3):   # palmiye yaprak golgesi
        bx,by,an=((w*1.02,h*.06,2.55),(w*1.05,h*.50,2.9),(w*-.02,h*.93,-.55))[k]; an+=np.deg2rad(sa*(1+.4*k))
        for j in range(16):
            u=j/15; px_,py_=bx+np.cos(an+u*.35)*210*u,by+np.sin(an+u*.35)*210*u
            for sg in(-1,1):
                l=74*np.sin(np.pi*(.12+.84*u)); aa=an+u*.35+sg*(.95-.35*u); e=(px_+np.cos(aa)*l,py_+np.sin(aa)*l); nx,ny=-np.sin(aa)*3.4,np.cos(aa)*3.4; mx,my=px_+np.cos(aa)*l*.4,py_+np.sin(aa)*l*.4
                cv2.fillPoly(m,[np.int32(np.float32([[px_,py_],[mx+nx,my+ny],e,[mx-nx,my-ny]])*8)],0.,shift=3)
    m=cv2.resize(G(m,2.6),(W,H),interpolation=3).clip(0,1)[...,None]
    sab=np.float32([.80,.80,.80])+m*np.float32([.22,.27,.31]); ogl=np.float32([.90,.89,.88])+m*np.float32([.16,.19,.21]); g=sab*(1-dg)+ogl*dg
    lam=np.exp(-(((sx-.5)**2/.42+(sy-.52)**2/.15)**1.3))[...,None]; gec=np.float32([.36,.30,.28])+lam*np.float32([.60,.69,.77]); return g*(1-ak)+gec*ak
def kare(i):
    t=i/FPS; cx=key(t,[(4.3,0),(5.7,1300),(9.9,1300),(11.3,2600),(15.0,2600),(16.3,3900)]); cs=key(t,[(0,1.12),(3.8,1.0),(5.7,1.04),(9.5,1.0),(11.3,1.087),(14.8,1.03),(16.3,1.03),(20,1.0)])
    S=Sahne((172,194,210),cx,0,cs)
    v=lambda x:abs(x-cx)<1150
    if v(0):
        S.koy(a7,40,-10,-3,0,yuk=3); g=(t-.25)/.6
        if g>0: S.koy(p7,-120+(1-eo(g))*-900,330,-9+(1-eb(g,1.7))*-40,170*(1-e5(g)),yuk=9)
    if v(1300):
        px,pu,pd=e5((t-5.7)/.8),e5((t-6.4)/1.0),e5((t-6.85)/1.0); o,zz=film.havlu(px,pu,pd); k=film.K; hz=float(np.percentile(zz[o[...,3]>120],90)) if px*pu*pd<1 else 0; S.koy(Parca(o,o.shape[1]*k,False),1300,5,0,0,yuk=3+hz*.10)
        g=(t-7.9)/.6
        if g>0: S.koy(p20,1300+130,470+(1-eo(g))*900,7+(1-eb(g,1.7))*36,170*(1-e5(g)),yuk=11)
    if v(2600):
        o=rulo(e5((t-11.4)/1.9)); S.koy(Parca(o,(12.1*C)*o.shape[1]/T.shape[1]),2600+73,49,3,0,yuk=6); g=(t-13.1)/.6
        if g>0: S.koy(pr,2600-134+(1-eo(g))*-1100,480,-7+(1-eb(g,1.7))*-36,170*(1-e5(g)),yuk=13)
    if v(3900):
        for k,(p,y,a) in enumerate(((p7,-320,-4),(p20b,12,3),(pr,335,-3))):
            g=(t-15.6-.28*k)/.6
            if g>0: S.koy(p,3900+(1-eo(g))*(900 if k%2 else -900),y,a+(1-eb(g,1.7))*30,170*(1-e5(g)),yuk=11)
    S.z*=isik(t)
    for k,(a,b) in(('s',(.5,4.2)),('o',(5.6,9.8)),('a',(11.2,14.9))):
        c=1-e5((t-b)/.4); rk=None if k=='a' else (24,30,66)
        S.yaz(Y,k+'1',eo((t-a)/.8),c,rk); S.yaz(Y,k+'2',eo((t-a-.25)/.8),c,rk); S.yaz(Y,k+'3',eo((t-a-.6)/.8),c,rk)
    for n,b in(('g1',16.2),('g2',16.5),('g3',17.2)): S.yaz(Y,n,eo((t-b)/.8))
    return S.son(i)
calis('gun',kare,N)
