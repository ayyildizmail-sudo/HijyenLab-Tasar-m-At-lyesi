"""Gercek paket ve gercek yari acik rulo fotografindan seffaf parcalar (cizim/mockup yok)."""
import cv2, numpy as np
def gc(im,poly,band):
    h,w=im.shape[:2]; M=np.zeros((h,w),'u1'); cv2.fillPoly(M,[np.array(poly,'i4')],255)
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*band+1,)*2); i,o=cv2.erode(M,k),cv2.dilate(M,k)
    x0,y0,x1,y1=[int(v) for v in (*np.min(poly,0)-60,*np.max(poly,0)+60)]; x0=max(x0,0); y0=max(y0,0)
    g=np.zeros((h,w),'u1'); g[o>0]=2; g[M>0]=3; g[i>0]=1; s=np.s_[y0:y1,x0:x1]; q=g[s].copy()
    cv2.grabCut(im[s].copy(),q,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    m=np.zeros((h,w),'u1'); m[s]=np.where((q==1)|(q==3),255,0); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),'u1'))
    c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea); m[:]=0; cv2.drawContours(m,[c],-1,255,-1); return m
def al(m,s=1.1): return np.clip((cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),'u1')),(0,0),s).astype('f4')-64)*1.5,0,255).astype('u1')
def lab(im): return [c.astype('f4') for c in cv2.split(cv2.cvtColor(im,cv2.COLOR_BGR2LAB))]
def bgr(L,a,b): return cv2.cvtColor(cv2.merge([x.clip(0,255).astype('u1') for x in (L,a,b)]),cv2.COLOR_LAB2BGR)
def save(n,o,m):
    y,x=np.where(m>8); r=np.dstack([o,m])[y.min():y.max()+1,x.min():x.max()+1]; cv2.imwrite(n,r); print(n,r.shape)
# D Resort paketi
D=cv2.imread('2dd193a1.png')
zl=[(490,563),(480,577),(486,590),(478,602),(484,617),(476,630),(481,645),(472,660),(477,677),(468,692),(474,708),(464,722),(470,738),(460,755),(466,772),(457,788),(461,806),(452,822),(449,846)]
zr=[(1356,641),(1364,652),(1354,664),(1363,680),(1354,694),(1363,708),(1353,722),(1361,736),(1352,750),(1361,766),(1351,780),(1359,794),(1350,808),(1358,822),(1348,838),(1357,852),(1347,866),(1355,880),(1346,896),(1354,912),(1345,926),(1351,942),(1343,956),(1343,974)]
top=[(553,570),(600,592),(640,604),(700,612),(800,625),(900,635),(1000,643),(1080,650),(1170,640),(1288,645),(1300,638)]
bot=[(1290,968),(1240,950),(1100,928),(980,915),(850,895),(720,873),(660,862),(600,845),(540,843),(490,848)]
m=gc(D,zl[::-1]+top+zr+bot,7); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))); pz=np.zeros_like(m); cv2.fillPoly(pz,[np.array(zl[::-1]+top+zr+bot,'i4')],255); m[:,:500]=pz[:,:500]; m[:,1335:]=pz[:,1335:]
L,a,b=lab(D); mv=np.clip((122-b)/10,0,1)  # lacivert baski korunur, beyaz filmdeki yesil yansima silinir
mv=np.maximum(mv,np.clip((95-L)/25,0,1)); mv=cv2.GaussianBlur(mv,(0,0),1)
a=a*mv+(128+(a-128)*.1)*(1-mv); b=b*mv+(128+(b-128)*.15)*(1-mv); L=np.where(L>60,60+(L-60)*1.2,L)
b=b+1.2*(1-mv); o=bgr(np.where(L>232,232+(L-232)*.45,L),a,b)
S=1.5; q=np.float32([(490,562),(1358,641),(1343,976),(448,849)]); W,Hh=890*S,312*S
H=cv2.getPerspectiveTransform(q,np.float32([(60,60),(60+W,60),(60+W,60+Hh),(60,60+Hh)])); sz=(int(W)+120,int(Hh)+120)
o=cv2.warpPerspective(o,H,sz,flags=cv2.INTER_LANCZOS4); m=cv2.warpPerspective(m,H,sz,flags=cv2.INTER_CUBIC); o=cv2.addWeighted(o,1.5,cv2.GaussianBlur(o,(0,0),2),-.5,0)
save('paket_dresort.png',o,al(m,1.6))
# yari acik rulo havlu
T=cv2.imread('64947bda.png')
P=[(214,682),(300,678),(420,672),(540,662),(640,664),(720,672),(860,670),(960,678),(1060,696),(1180,708),(1234,726),(1218,820),(1204,900),(1199,1000),(1200,1200),(1199,1440),(1218,1445),(1250,1462),(1266,1500),(1264,1580),(1246,1620),(1100,1620),(900,1617),(700,1613),(500,1604),(300,1592),(150,1586),(118,1572),(102,1520),(104,1465),(126,1428),(140,1418),(164,1412),(172,1300),(178,1100),(190,950),(184,782),(222,780)]
m=gc(T,P,12); L,a,b=lab(T); a=128+(a-128)*.25; b=130.5+(b-128)*.14
L=np.clip((L-14)*1.06,0,246)
save('rulo_acik.png',bgr(L,a,b),al(m,1.6))
g=np.full((1500,1500,3),(72,107,93),'u1')
y=20
for f in('rulo_acik.png','paket_dresort.png'):
    r=cv2.imread(f,-1); h,w=r.shape[:2]; r=cv2.resize(r,None,fx=min(1,1460/w),fy=min(1,1460/w)) if f[0]=='p' else cv2.resize(r,None,fx=.85,fy=.85); h,w=r.shape[:2]; A=r[...,3:]/255.; g[y:y+h,20:20+w]=g[y:y+h,20:20+w]*(1-A)+r[...,:3]*A; y+=h+40
cv2.imwrite('chk.png',g)
