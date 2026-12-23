from motor import *
N=510; Y=yazilar('imza'); PW=560
A=[('../otel/katli_20x25_hilton.png',(140,78,31)),('../otel/katli_20x25_marriott.png',(120,150,178)),('../otel/katli_20x25_hyatt.png',(92,66,48)),('../k20/paket20_fresko.png',(108,130,116)),('../k20/paket20_yirmibir.png',(128,158,180)),('../k20/paket20_cemcem.png',(62,56,54)),('../k20/paket20_inspera.png',(150,112,40)),('../k20/paket20_meshur_aydin.png',(38,128,204))]
P=[Parca(a,PW) for a,_ in A]; B=Parca('bos20.png',PW); r=np.random.default_rng(11)
ACI=[-4,7,-9,5,-6,10,-3,4]; OX=[0,16,-22,24,-14,10,-20,6]; OY=[0,-14,18,10,-20,22,-8,4]; T0=[-1]+[1.5+.82*i for i in range(7)]; SON=(134,34,11)
yon=[(np.cos(a),np.sin(a)) for a in (0,.45,2.7,0.05,3.1,1.1,2.2,.2)]
GX=[-1,1]*4; GY=[-1.5,-1.5,-.5,-.5,.5,.5,1.5,1.5]; TG=7.9; TC=11.3    # yayil, dagil
def kare(i):
    t=i/FPS; z=np.float32(A[0][1])*np.ones((H,W,1),'f4'); yy,xx=np.mgrid[0:H,0:W].astype('f4') if any(0<(t-b-.3)<.7 for b in T0+[TC+.1]) else (0,0)
    def dal(z,b,c):
        g=(t-b-.3)/.62
        if g<=0: return z
        if g>=1: return np.float32(c)*np.ones((H,W,1),'f4')
        R=1300*eo(g*.9)+60*g; m=np.clip((R-np.hypot(xx-540,yy-1010))/3,0,1)[...,None]; return z*(1-m)+np.float32(c)*m
    for b,(_,c) in zip(T0[1:],A[1:]): z=dal(z,b,c)
    z=dal(z,TC+.1,SON)
    S=Sahne(z*ISIK[...,None],540,960,key(t,[(0,1.42),(1.5,1.2),(7.6,1.14),(9.0,1.0),(17,1.035)]))
    ya=e5((t-TG)/1.15); 
    for k,p in enumerate(P):
        g=(t-T0[k])/.42
        if g<=0: continue
        e=eo(g); h=150*(1-e5(g*1.05)); dx,dy=yon[k]; x=540+OX[k]+dx*1100*(1-e); y=1010+OY[k]+dy*1300*(1-e); a=ACI[k]+(1-eb(g,1.6))*38*(1 if k%2 else -1)
        yk=e5((t-TG-.05*(7-k))/1.05); x=x*(1-yk)+(540+GX[k]*256)*yk; y=y*(1-yk)+(1040+GY[k]*312)*yk; a=a*(1-yk)+0*yk; olc=1-.14*yk; h+=70*np.sin(np.pi*yk)
        ck=e5((t-TC-.03*(k//2))/.8); x+=GX[k]*620*ck; a+=GX[k]*22*ck
        if ck<1: S.koy(p,x,y,a,h,olc,yuk=9+(k*1.0)*(1-yk))
    g=(t-TC-.25)/.6
    if g>0: S.koy(B,540,1010+(1-eo(g))*900,(1-eb(g,1.8))*-24,170*(1-e5(g)),1.3,yuk=11)
    # yazi: yigin sirasinda
    c1=1-e5((t-TG)/.35); S.yaz(Y,'a',eo((t-.35)/.8),c1); S.yaz(Y,'b',eo((t-.75)/.8),c1)
    for n,b in(('c',12.0),('d',12.35),('e',13.0),('f',13.5)): S.yaz(Y,n,eo((t-b)/.8))
    return S.son(i)
calis('imza',kare,N)
