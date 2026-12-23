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
# rulonun altinda dogal yakin golge
d=np.clip(1-np.abs(cv2.distanceTransform((1-roll).astype('u1'),cv2.DIST_L2,5))/34,0,1)*(1-roll); out-=40*d**1.8
out=np.where(out>238,238+(out-238)*.4,out)
o=bgr(np.clip(out,0,250),np.full_like(a,128),np.full_like(b,130.3)); save('rulo_ic.png',o,al(m,1.6))
