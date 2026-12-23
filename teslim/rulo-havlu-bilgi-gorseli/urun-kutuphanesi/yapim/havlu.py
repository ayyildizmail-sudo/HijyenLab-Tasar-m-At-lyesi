"""Urun parcasi: ic havlu (yari acik ve kapali). Bicim: kullanicinin rulo fotograflari. Doku: kullanicinin yakin cekim kumasi (doku.npy)."""
import cv2, numpy as np
D=np.load('doku.npy'); sm=lambda t:t*t*(3-2*t)
def spl(P,n=3000,kapali=True):
    C=np.float32(P); N=len(C); t=np.linspace(0,N if kapali else N-1,n,endpoint=not kapali); i=t.astype(int); f=(t-i)[:,None]
    ix=(lambda k:(i+k)%N) if kapali else (lambda k:np.clip(i+k,0,N-1)); a,b,c,d=[C[ix(k)] for k in(-1,0,1,2)]
    return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f**2+(3*b-a-3*c+d)*f**3)
def fill(C,sz): m=np.zeros(sz,'u1'); cv2.fillPoly(m,[np.int32(C*16)],255,cv2.LINE_AA,4); return m
def nz(sz,s,seed): r=cv2.GaussianBlur(np.random.default_rng(seed).normal(size=sz).astype('f4'),(0,0),s); return r/r.std()
def tex(u,v): return cv2.remap(D,u.astype('f4'),v.astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def kenar(C,amp,seed):   # kumas kenarinin dogal lifli titremesi
    n=len(C); r=np.random.default_rng(seed).normal(size=n+400); k=np.exp(-np.linspace(-2.5,2.5,31)**2); r=np.convolve(r,k/np.sqrt((k*k).sum()),'same')[200:200+n]; t=np.roll(C,-3,0)-np.roll(C,3,0); t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-3); return C+np.c_[-t[:,1],t[:,0]]*r[:,None]*amp
def rulo(L,A,P,sz,scale,seed,ofs):
    """P: rulo dis hatti. Doku silindire sarilir: ust/alt kenara dogru siklasir."""
    C=kenar(spl(P),.5,seed); m=fill(C,sz); mm=m>128; X=np.arange(sz[1]); k=np.where(mm.any(0))[0]; a,b=k[0]+70,k[-1]-70
    top=mm.argmax(0).astype('f4'); bot=(sz[0]-1-mm[::-1].argmax(0)).astype('f4'); G=lambda v:cv2.GaussianBlur(np.interp(X,np.arange(a,b),v[a:b]).reshape(1,-1).astype('f4'),(0,0),25)[0]
    top,bot=G(top),G(bot); yy,xx=np.mgrid[0:sz[0],0:sz[1]].astype('f4'); R=(bot-top)/2+3; c=((yy-(top+bot)/2)/R).clip(-.995,.995); th=np.arcsin(c)
    d=tex((xx-k[0])*scale+ofs[0],th*R*scale+ofs[1]); cos=np.sqrt(1-c*c); d=d*(.35+.65*cos)
    # isik: ustten soldan yumusak
    n=.86*np.cos(th+.62)+.14*cos; sh=np.interp(n,[-.2,.1,.4,.7,1],[-104,-74,-38,-12,0]).astype('f4')
    e=np.minimum(xx-k[0],k[-1]-xx); sh-=26*(1-sm(np.clip(e/52,0,1)))**1.5
    N=238+sh+d*2.05+nz(sz,34,seed)*2.2+nz(sz,9,seed+1)*.9; w=(m/255.).astype('f4'); return L*(1-w)+N*w, np.maximum(A,m)
def yaz(ad,L,A):
    n=np.random.default_rng(1).normal(0,.9,L.shape); L=(L+n).clip(0,251); s=((255-L)/255.)
    bgr=np.dstack([L*.982-s*1,L*.993,L]).clip(0,255).astype('u1'); y,x=np.where(A>8); o=np.dstack([bgr,cv2.GaussianBlur(A,(0,0),.7)])[max(y.min()-3,0):y.max()+4,max(x.min()-3,0):x.max()+4]; cv2.imwrite(ad,o); print(ad,o.shape)
# --- yari acik (IMG_6885)
K=1.257; S=lambda P,dx=0,dy=0:[((x-60)*K,(y-500)*K) for x,y in P]; sz=(1340,1750)
ust=S([(178,575),(260,570),(360,566),(480,563),(600,560),(740,554),(860,552),(980,552),(1100,550),(1200,551),(1328,553)]); sag=S([(1324,640),(1318,740),(1317,820),(1323,930),(1329,1040),(1334,1150),(1337,1280)]); sol=S([(190,1300),(189,1200),(191,1080),(194,980),(195,880),(192,780),(186,680)])
c=[spl([ust[0]]+q+[z],900,False) for q,z in ((ust[1:-1],ust[-1]),)]; c=c+[spl([ust[-1]]+sag,700,False),spl(sol+[ust[0]],700,False)]
A=fill(kenar(np.vstack(c),.9,5),sz); yy,xx=np.mgrid[0:sz[0],0:sz[1]].astype('f4')
wav=6*np.sin(yy/210+.6)+4*np.sin(xx/260+1); d=tex(xx-60+wav,yy+40+.4*wav)
sh=224+nz(sz,95,3)*3.2+nz(sz,30,8)*1.6+7*(1-yy/950)+6*np.sin(xx/235+yy/520+.4)        # cok hafif dalga: gercek kumas dumduz durmaz
ic=cv2.distanceTransform((A>128).astype('u1'),cv2.DIST_L2,5); sh+=7*np.exp(-((ic-7)/5)**2)-9*np.exp(-ic/2.5)     # kenar kalinligi
RP=S([(150,1279),(270,1270),(400,1257),(640,1250),(900,1246),(1150,1243),(1330,1242),(1372,1244),(1400,1262),(1416,1295),(1425,1340),(1429,1395),(1426,1450),(1415,1484),(1390,1497),(1300,1503),(1180,1510),(1000,1518),(800,1527),(600,1534),(400,1537),(240,1537),(145,1533),(114,1516),(99,1478),(94,1420),(97,1360),(105,1312),(123,1288)])
rt=np.interp(np.arange(sz[1]),[p[0] for p in RP[:8]],[p[1] for p in RP[:8]]).astype('f4'); q=(rt[None]-yy); sh-=62*np.exp(-np.clip(q,0,None)/11)+26*np.exp(-np.clip(q,0,None)/46)      # rulonun kumasa dusen golgesi
L=sh+d*2.1; L,A=rulo(L,A,RP,sz,1.,21,(30,900)); yaz('havlu_yari_acik.png',L,A)
# --- kapali (IMG_6886)
K2=1.07*1.25; P=[(143,1003),(230,1000),(262,995),(350,990),(500,979),(600,970),(700,964),(850,960),(1000,959),(1150,957),(1230,954),(1305,952),(1340,957),(1368,972),(1385,994),(1397,1030),(1406,1060),(1411,1110),(1407,1160),(1398,1190),(1384,1207),(1360,1215),(1300,1219),(1200,1226),(1130,1234),(1000,1243),(850,1254),(700,1266),(560,1275),(430,1281),(330,1283),(270,1284),(165,1284),(130,1276),(112,1240),(104,1180),(102,1100),(106,1060),(118,1025)]
t=np.radians(1.95); P=[((( x-750)*np.cos(t)-(y-1118)*np.sin(t)+700)*K2,((x-750)*np.sin(t)+(y-1118)*np.cos(t)+200)*K2) for x,y in P]; sz=(540,1880)
L=np.zeros(sz,'f4')+200; L,A=rulo(L,np.zeros(sz,'u1'),P,sz,.8,33,(20,520))
yy,xx=np.mgrid[0:sz[0],0:sz[1]].astype('f4'); x0=np.where(A.any(0))[0][0]+118; h=x0+5*np.sin(yy/70); L-=15*np.exp(-np.abs(xx-h)/5)+9*np.exp(-np.clip(xx-h,0,None)/16)*(xx>=h)   # sarimin kat kenari
yaz('havlu_kapali.png',L,A)
# --- tam acik, 25x30 oraninda (IMG_6895)
W,H=1433,1194; sz=(H+80,W+80); T=lambda P:[(x+40,y+40) for x,y in P]
P=[T([(0,6),(240,0),(520,5),(800,1),(1130,6),(W,2)]),T([(W,2),(W-5,300),(W+3,620),(W-3,930),(W,H)]),T([(W,H),(1080,H-6),(700,H),(330,H-5),(3,H-2)]),T([(3,H-2),(-3,850),(4,540),(-2,260),(0,6)])]
A=fill(kenar(np.vstack([spl(p,900,False) for p in P]),.9,9),sz); yy,xx=np.mgrid[0:sz[0],0:sz[1]].astype('f4')
d=tex(xx+240+5*np.sin(yy/230),yy+120+3*np.sin(xx/270)); L=228+nz(sz,110,5)*3.4+nz(sz,34,6)*1.5+6*(1-yy/900)
for k in (1/3,2/3): r=yy-40-H*k-5*np.sin(xx/300+k*9); L+=4.5*np.exp(-(r/16)**2)-5.5*np.exp(-((r-26)/22)**2)     # rulodan kalan cok hafif iz
ic=cv2.distanceTransform((A>128).astype('u1'),cv2.DIST_L2,5); L+=7*np.exp(-((ic-7)/5)**2)-9*np.exp(-ic/2.5); yaz('havlu_tam_acik.png',L+d*2.1,A)
def on(f,bg):
    r=cv2.imread(f,-1).astype('f4'); k=r[...,3:]/255; return (r[...,:3]*k+np.array(bg)*(1-k)).astype('u1')
a,b=on('havlu_yari_acik.png',(70,84,74)),on('havlu_kapali.png',(96,70,40)); w=1900; f=lambda x:cv2.copyMakeBorder(x,15,15,15,w-15-x.shape[1],cv2.BORDER_CONSTANT,value=(60,60,60)); cv2.imwrite('chk.png',np.vstack([f(a),f(b)]))
