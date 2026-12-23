"""Four Seasons ve Fixclean: gercek paket fotografindan kesim + hafif kirisik/kenar duzeltme. Logo bukulmez, yeniden cizilmez."""
import cv2, numpy as np
sm=lambda t:t*t*(3-2*t); lb=lambda im:[c.astype('f4') for c in cv2.split(cv2.cvtColor(im,cv2.COLOR_BGR2LAB))]
def yap(src,out,poly,quad,koyu,kb,ke,ust,alt,inkbox):
    D=cv2.imread(src); L,a,b=lb(D)
    if koyu: a=128+(a-128)*.1; b=128+(b-128)*.1
    else:
        ref=cv2.GaussianBlur(L,(0,0),2); a=128+(a-128)*.12; b=129+(b-128)*.1; L=np.where(L>60,60+(L-60)*1.36,L*.75)
        L=np.where(L>232,232+(L-232)*.3,L)
    col=cv2.merge([L,a,b]); m=np.zeros(L.shape,'u1'); k=8
    cv2.fillPoly(m,[np.int32(np.float32(poly)*k)],255,cv2.LINE_AA,3)
    W,Hh=1335,468; q=np.float32([(60,60),(60+W,60),(60+W,60+Hh),(60,60+Hh)]); H=cv2.getPerspectiveTransform(np.float32(quad),q); sz=(W+120,Hh+120)
    col=cv2.warpPerspective(col,H,sz,flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE); m=cv2.warpPerspective(m,H,sz,flags=cv2.INTER_CUBIC)
    col[...,0]=cv2.addWeighted(col[...,0],1.45,cv2.GaussianBlur(col[...,0],(0,0),2),-.45,0)
    y,x=np.where(m>40); s=np.s_[max(y.min()-4,0):y.max()+5,max(x.min()-4,0):x.max()+5]; col=col[s]; A=cv2.GaussianBlur(m[s],(0,0),.9)
    L,a,b=[col[...,i] for i in range(3)]; h,w=L.shape; yy,xx=np.mgrid[0:h,0:w].astype('f4'); print(out,(w,h))
    x0,y0,x1,y1=inkbox; bx=(xx>x0)&(xx<x1)&(yy>y0)&(yy<y1); loc=cv2.medianBlur(L.clip(0,255).astype('u1'),61).astype('f4')
    ink=((L>loc+16) if koyu else (L<loc-28))&bx; ink=cv2.dilate(ink.astype('u1'),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))
    S=cv2.inpaint(L.clip(0,255).astype('u1'),ink,5,cv2.INPAINT_TELEA).astype('f4'); S=np.where(ink>0,S,L); M=(A>200).astype('f4')
    def bl(X,sx,sy): return cv2.GaussianBlur(X*M,(0,0),sigmaX=sx,sigmaY=sy)/np.maximum(cv2.GaussianBlur(M,(0,0),sigmaX=sx,sigmaY=sy),1e-3)
    low=bl(np.minimum(S,75) if koyu else S,130,40); DD=S-low; e=np.minimum(xx-(20 if koyu else 120),w-(62 if koyu else 120)-xx); g=sm(np.clip(e/170,0,1)); g0=np.clip(e/30,0,1)
    soft=bl(np.clip(DD,-26,30 if koyu else 22),9,9); D2=DD*(1-g0)+g0*(soft*(ke+(kb-ke)*g)+(DD-soft)*(.35+(.22-.35)*g))
    S2=low+D2; N=S2+(L-S) if koyu else np.where(ink>0,S2*np.clip(L/np.maximum(S,1),0,1),S2)
    if koyu: N=np.maximum(N,0)*1.0+5
    col=cv2.merge([N.clip(0,250),a,b]); X=np.arange(w); mm=A>128
    top=mm.argmax(0).astype('f4'); bot=(h-1-mm[::-1].argmax(0)).astype('f4'); ok=(X>40)&(X<w-40); u=(X-w/2)/(w/2)
    tt=np.polyval(np.polyfit(u[ok],top[ok],ust),u); tb=np.polyval(np.polyfit(u[ok],bot[ok],alt),u); G=lambda v:cv2.GaussianBlur(v.reshape(1,-1).astype('f4'),(0,0),4)[0]
    f=np.clip(np.minimum(X-40,w-40-X)/70,0,1); dt=G((top-tt)*f); db=G((bot-tb)*f); print('kayma',abs(dt).max(),abs(db).max(), 'logo altinda',abs(db[(X>x0)&(X<x1)]).max())
    wt=1-sm(np.clip((yy-tt)/42,0,1)); wb=1-sm(np.clip((tb-yy)/(60 if koyu else 30),0,1)); my=(yy+dt*wt+db*wb).astype('f4')
    c8=cv2.cvtColor(col.clip(0,255).astype('u1'),cv2.COLOR_LAB2BGR); o=cv2.remap(np.dstack([c8,A]),xx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
    rgb=cv2.remap(cv2.inpaint(c8,(A<90).astype('u1')*255,3,cv2.INPAINT_TELEA) if 0 else c8,xx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); o[...,:3]=rgb; cv2.imwrite(out,o); return np.dstack([cv2.cvtColor(cv2.merge([L,a,b]).clip(0,255).astype('u1'),cv2.COLOR_LAB2BGR),A]),o
zl=[(80,857),(62,872),(56,892),(50,913),(39,938),(47,960),(34,982),(42,1003),(31,1025),(40,1045),(28,1068),(38,1090),(26,1113),(38,1137),(26,1158),(37,1180),(25,1203),(35,1222),(24,1245),(37,1268),(25,1293),(40,1315),(29,1340),(42,1363)]
ys=list(range(848,1370,22)); zr=[(1511 if i%2 else 1501,y) for i,y in enumerate(ys)]
FT=[(90,856),(127,858),(170,868),(220,881),(290,882),(410,879),(450,879),(560,878),(640,879),(760,879),(880,874),(940,871),(990,870),(1060,875),(1130,881),(1190,882),(1260,879),(1330,864),(1400,853),(1470,846)]
FB=[(1511,1371),(1470,1367),(1440,1365),(1420,1352),(1350,1331),(1310,1317),(1290,1320),(1250,1328),(1200,1336),(1150,1339),(1080,1338),(1000,1333.5),(940,1332),(700,1333),(570,1335),(300,1339),(275,1339),(145,1352),(128,1350),(80,1358)]
r1=yap('fs.png','paket_fs.png',FT+zr+FB+zl[::-1],[(62,857),(1511,845),(1511,1372),(28,1363)],0,.42,.7,4,2,(330,20,1180,480))
XT=[(117,728),(150,724),(200,733),(250,743),(330,766),(370,783),(395,784),(420,778),(480,763),(520,757),(600,760),(760,764),(900,769),(1060,774),(1100,774),(1180,780),(1260,782),(1275,784),(1330,773),(1400,764),(1440,761),(1461,769)]
XR=[(1460,830),(1457,900),(1453,960),(1449,1040),(1445,1100),(1440,1180),(1437,1240),(1439,1290),(1443,1305)]
XB=[(1400,1306),(1380,1283),(1372,1270),(1330,1274),(1290,1271),(1245,1259),(1200,1239),(1140,1229),(1115,1225),(1100,1217),(900,1213),(860,1205),(760,1202),(700,1198),(560,1198),(420,1192),(340,1190),(300,1192),(240,1195),(200,1197),(150,1199),(120,1206),(105,1209),(85,1209)]
XL=[(93,1160),(101,1080),(108,920),(114,800)]
r2=yap('fix.png','paket_fix.png',XT+XR+XB+XL,[(117,725),(1462,762),(1443,1305),(85,1211)],1,.26,.42,4,2,(330,40,1190,480))
v=[]
for x in r1+r2:
    k=x[...,3:]/255.; q=np.full((620,1420,3),(60,70,110),'f4'); hh,ww=x.shape[:2]; q[10:10+hh,10:10+ww]=q[10:10+hh,10:10+ww]*(1-k)+x[...,:3]*k; v.append(q)
cv2.imwrite('chk.png',np.vstack([np.hstack(v[:2]),np.hstack(v[2:])]).astype('u1'))
# Four Seasons: ust kenardaki kucuk kirik izleri silinir, beyaz biraz acilir (yazi rengi degismez)
o=cv2.imread('paket_fs.png',-1); m=np.zeros(o.shape[:2],'u1')
for x,y,rx,ry in ((400,82,30,24),(1140,74,34,24),(1068,52,16,14),(810,73,26,22),(430,354,10,8)): cv2.ellipse(m,(x,y),(rx,ry),0,0,360,255,-1)
m[o[...,3]<250]=0; f=cv2.inpaint(o[...,:3].copy(),m,9,cv2.INPAINT_TELEA); f=cv2.GaussianBlur(f,(0,0),6); w=cv2.GaussianBlur(m,(0,0),3)[...,None]/255.
c=o[...,:3]*(1-w)+f*w; k=np.clip((c-90)/90,0,1); c=c+k*(250-c)*.36; o[...,:3]=c.clip(0,252); cv2.imwrite('paket_fs.png',o)
