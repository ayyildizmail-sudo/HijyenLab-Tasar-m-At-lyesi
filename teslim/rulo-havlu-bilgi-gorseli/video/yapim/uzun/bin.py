from motor import *
N=540; Y=yazilar('bin'); PW=466; DX,DY=506,296; P=Parca('../otel/katli_20x25_marriott.png',PW); ZM=(150,176,200)
HU=sorted([(a,b) for a in range(-4,5) for b in range(-13,14)],key=lambda q:np.hypot(q[0]*DX,q[1]*DY)); r=np.random.default_rng(4); RA={q:r.random(3) for q in HU}
def kare(i):
    t=i/FPS; cs=np.exp(key(t,[(0,np.log(2.02)),(2.3,np.log(1.8)),(4.4,np.log(.92)),(7.3,np.log(.88)),(9.5,np.log(.31)),(18,np.log(.29))]))
    S=Sahne(ZM,0,key(t,[(2.3,0),(4.4,DY/2)]),cs)
    # kapi: ortadan acilan bosluk (ekran px)
    gp=(key(t,[(4.6,0),(5.4,300),(6.5,300),(7.2,0)]) if t<8.6 else key(t,[(9.7,0),(10.5,300),(11.6,300),(12.3,0),(13.9,0),(15.0,760),(18,790)]))/cs
    for a,b in HU[::-1]:
        d=np.hypot(a*DX,b*DY); q=RA[a,b]; x,y=a*DX,b*DY
        if (a,b)!=(0,0):
            b0=2.45+d/1150*.62 if d<1700 else 7.35+(d-1700)/3300*1.25; g=(t-b0-q[0]*.16)/.5
            if g<=0: continue
            h=420*(1-e5(g)); rot=(1-eb(g,1.4))*(q[1]-.5)*70; op=kl(g*14)
        else: h,rot,op=0,0,1
        w=(t-12.35-(x+2100)/4200*.75-(y+3500)/7000*.45)/.95    # dalga: her paket bir tur doner
        if 0<w<1: rot+=360*e5(w); h+=130*np.sin(np.pi*w)
        w2=(t-9.35-d/4200*.8)/.5
        if 0<w2<1: h+=60*np.sin(np.pi*w2)
        # orta sira ikiye bolunmesin: ust yariya ait
        y+=(-gp if b<=0 else gp)*(.5 if True else 0)+0
        if b<=0: y-=0
        S.koy(P,x,y+(DY/2 if gp>0 and False else 0),rot,h,op=op)
    c=lambda a,b: 1-e5((t-a)/.3)
    S.yaz(Y,'a',eo((t-.5)/.8),c(2.3,0)); S.yaz(Y,'b',eo((t-5.1)/.7),c(6.4,0)); S.yaz(Y,'c',eo((t-10.2)/.7),c(11.5,0))
    for n,b in(('d',14.6),('e',14.9),('f',15.4),('g',15.8)): S.yaz(Y,n,eo((t-b)/.8))
    return S.son(i)
calis('bin',kare,N)
