"""Kullanicinin 25x30/30x30/30x35 ic havlu fotografindan (IMG_6885) yari acik rulo. Bicim ve doku fotograftir; isik ve beyaz ayari yapilir."""
import cv2, numpy as np, re
src=open('kes4.py').read(); exec(src[:src.index('# D Resort')])
T=cv2.imread('yeni2.png')
P=[(178,576),(260,570),(360,566),(480,563),(600,560),(740,554),(860,552),(980,553),(1100,550),(1200,550),(1328,553),(1324,640),(1318,740),(1317,820),(1324,930),(1330,1040),(1335,1150),(1338,1242),(1372,1243),(1398,1262),(1412,1290),(1422,1330),(1428,1390),(1428,1450),(1418,1485),(1402,1498),(1300,1503),(1180,1510),(1000,1518),(800,1529),(600,1540),(400,1541),(240,1540),(140,1538),(112,1520),(98,1480),(94,1420),(97,1360),(104,1310),(122,1288),(150,1280),(188,1276),(188,1200),(190,1080),(194,980),(196,880),(192,780),(186,680)]
m=gc(T,P,5); T=cv2.fastNlMeansDenoisingColored(T,None,1.6,6,5,21); L,a,b=lab(T); L=cv2.GaussianBlur(cv2.cvtColor(T.astype("f4")/255,cv2.COLOR_BGR2LAB)[...,0]*2.55,(0,0),.9); M=(m>0).astype('f4')
roll=np.zeros_like(M); cv2.fillPoly(roll,[np.array([(0,1290),(150,1279),(400,1256),(640,1249),(900,1245),(1340,1242),(1512,1242),(1512,1700),(0,1700)],'i4')],1.)
out=np.zeros_like(L)
def bl(X,w,sx,sy): return cv2.GaussianBlur(X*w,(0,0),sigmaX=sx,sigmaY=sy)/np.maximum(cv2.GaussianBlur(w,(0,0),sigmaX=sx,sigmaY=sy),1e-3)
yy,xx=np.mgrid[0:L.shape[0],0:L.shape[1]].astype('f4')
w=M*(1-roll); B=bl(L,w,55,5); G=cv2.GaussianBlur(L-B,(0,0),1)*.5+(L-B)*.5   # telefon golgesinin bandi silinir, delik/kivrim kalir
out+=(1-roll)*(G*2.5+218+bl(L-B,w,14,14)*.9)
w=M*roll; B=bl(L,w,60,14); top=np.interp(xx,[94,150,400,640,900,1338,1428],[1300,1279,1256,1249,1245,1242,1300]); bot=np.interp(xx,[94,400,800,1200,1428],[1535,1541,1529,1508,1490])
t=np.clip((yy-top)/(bot-top),0,1); sil=np.where(t<.38,-16*((.38-t)/.38)**2,-58*np.clip((t-.38)/.62,0,1)**2)   # silindir isigi
uc=np.minimum(xx-94,1428-xx); sil-=22*np.clip(1-uc/60,0,1)**2
out+=roll*((L-B)*2.4+236+sil)
# kirisiklar: cizgi bandi, ayni havlunun temiz bolgesinden en iyi oturan doku ile kapatilir (delik duzeni korunur)
CR=[([(545,905),(600,880),(645,862),(690,866),(790,893)],44),
    ([(735,945),(820,968),(900,985)],54),([(880,980),(980,1006),(1070,1034)],58),([(1050,1028),(1130,1058),(1200,1092)],70),
    ([(1180,1080),(1235,1125),(1270,1175)],84),([(1225,1130),(1275,1190),(1296,1236)],80),
    ([(380,1262),(480,1243),(590,1220)],46),([(570,1222),(680,1202),(810,1200)],46),([(1120,1190),(1170,1215),(1215,1244)],50)]
F=M*(1-roll); allc=np.zeros_like(L)
for p,t in CR: cv2.polylines(allc,[np.array(p,'i4')],False,1.,t)
src=cv2.GaussianBlur(out,(0,0),30)*0+out; fab=cv2.erode(F,np.ones((9,9)))
hp=out-bl(out,F,12,12)
for p,t in CR:
    m1=np.zeros_like(L); cv2.polylines(m1,[np.array(p,'i4')],False,1.,t); m1*=F
    ys,xs=np.where(m1>0); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; q=m1[y0:y1,x0:x1]
    ring=np.zeros_like(L); cv2.polylines(ring,[np.array(p,'i4')],False,1.,t+50); ring=(ring*F*(1-allc)); pad=26
    Y0,Y1,X0,X1=y0-pad,min(y1+pad,1300),x0-pad,min(x1+pad,1400); R=ring[Y0:Y1,X0:X1]; T0=hp[Y0:Y1,X0:X1]; best=None
    for dy in range(-620,-60,2):
        for dx in range(-420,421,3):
            a0,a1,b0,b1=y0+dy,y1+dy,x0+dx,x1+dx
            if a0<585 or b0<215 or b1>1290: continue
            if (allc[a0:a1,b0:b1]*q).any() or (fab[a0:a1,b0:b1][q>0]<1).any(): continue
            if Y0+dy<0 or X1+dx>1500 or X0+dx<0: continue
            c=(R*T0*hp[Y0+dy:Y1+dy,X0+dx:X1+dx]).sum()
            if best is None or c>best[0]: best=(c,dy,dx)
    _,dy,dx=best; print('kirisik',p[0],'kaynak',dy,dx)
    W=cv2.GaussianBlur(cv2.erode(m1,np.ones((9,9))),(0,0),5)*F; Z=np.zeros_like(L); Z[Y0:Y1,X0:X1]=hp[Y0+dy:Y1+dy,X0+dx:X1+dx]
    clean=bl(out,F*(1-allc),45,45); out=out*(1-W)+(clean+Z)*W
lo=bl(out,F,16,16); ge=bl(out,F,90,90); out=np.where(F>0,out-(lo-ge)*.6,out)   # buyuk ton dalgalari yumusar
# rulonun altinda dogal yakin golge
d=np.clip(1-np.abs(cv2.distanceTransform((1-roll).astype('u1'),cv2.DIST_L2,5))/34,0,1)*(1-roll); out-=40*d**1.8
out=np.where(out>238,238+(out-238)*.4,out)
o=bgr(np.clip(out,0,250),np.full_like(a,128),np.full_like(b,130.3)); save('rulo_ic.png',o,al(m,1.6))
