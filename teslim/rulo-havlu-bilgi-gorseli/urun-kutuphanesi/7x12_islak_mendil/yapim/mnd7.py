"""18x16 mendil: gercek kumas ve kat cizgileri; masa lekesi, golge ve burusuk temiz."""
import sys; sys.argv=['x']
src=open('../k20/hv2.py').read().split("K={")[0]; exec(src)
sp=[(215,1295,125),(1435,1540,32),(1040,1648,30),(1180,1780,30),(995,1945,32),(1050,1935,22),(1255,1930,34),(1545,1920,32),(1555,1980,30),(1220,1990,30),(1235,1470,26),(1480,1800,30),(480,2170,120),(460,2240,120),(1160,115,120),(1080,90,60),(1570,2230,110),(1330,2000,70)]
K={'6931':('katli_kapali',[(68,72),(400,70),(762,74),(752,300),(746,800),(748,1200),(756,1550),(762,1905),(744,1912),(740,1944),(660,1948),(165,1920),(74,1908),(70,1690),(46,1668),(34,1640),(38,1300),(42,600),(44,116),(66,112)],[('v',72,1,(110,1690)),('h',1910,1,(74,762))],[]),
'6932':('katli_uzun',[(72,80),(290,76),(560,80),(563,500),(560,1000),(562,1500),(566,2000),(564,2580),(300,2594),(74,2584),(70,1500),(68,700)],[('h',1388,1,(68,562)),('v',122,1,(80,2585)),('v',495,1,(80,2585))],[]),
'6933':('acik',[(74,70),(700,66),(1300,70),(1660,76),(1656,900),(1658,1700),(1662,2290),(1100,2292),(480,2288),(68,2296),(64,1600),(66,900)],[('h',378,1,(66,1660)),('h',680,.7,(66,1660)),('h',914,1,(66,1660)),('h',1112,.8,(66,1660)),('h',1425,.7,(66,1660)),('h',2064,1,(66,1660))],[((1302,40),(1276,440),44),((1218,55),(1204,160),34)]+[((x,y),(x+1,y),d) for x,y,d in [(p,q,max(s,52)) for p,q,s in sp]])}
for k,(ad,P,F,lk) in K.items():
    r=cv2.imread(f'h{k}.png').astype('f4'); h,w=r.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4')
    L=cv2.cvtColor(r/255,cv2.COLOR_BGR2LAB)[...,0]*2.55
    al=np.zeros((h*2,w*2),'u1'); cv2.fillPoly(al,[np.int32(spl(P)*2)],255); al=cv2.resize(al,(w,h),interpolation=3).astype('f4')/255
    n=(cv2.erode(al,np.ones((11,11)))>.9).astype('f4'); nb=lambda z,a,b=None:G(np.float32(z*n),a,b)/np.maximum(G(n,a,b),1e-3)
    lo=nb(L,26); hi=np.where(n>0,L/np.maximum(lo,1)-1,0).astype('f4'); hi=np.where(n>0,hi,cv2.remap(hi,np.float32(xx+(xx<w/2)*46-(xx>=w/2)*46),yy,1,borderMode=1))
    M=np.zeros((h,w),'f4')
    for a,b,t in lk:
        m=np.zeros((h,w),'f4'); cv2.line(m,a,b,1,t); m=G(m,5); dx=330 if a[0]>700 else -330; hi=hi*(1-m)+np.roll(hi,dx,1)*m; M=np.maximum(M,m)
    sd=np.sqrt(np.maximum(nb(hi*hi,60),1e-7)); hi=np.clip(hi*np.clip(.026/sd,.6,1.7),-.09,.07)
    prof=np.zeros((h,w),'f4'); big=nb(L,48); rel=(nb(L,1.5)/np.maximum(big,1)-1)*(1-M)
    for t,c,g,(a,b) in F:
        H=t=='h'; W=60 if (k=='6932' and H) else 24; q=nb(rel,110,1.8) if H else nb(rel,1.8,110); d=(yy-c) if H else (xx-c); u=xx if H else yy
        prof+=np.clip(q,-.11,.075)*np.exp(-(d/W)**4)*np.clip((u-a)/10+.5,0,1)*np.clip((b-u)/10+.5,0,1)*g*1.1
    e=cv2.distanceTransform((al>.5).astype('u1'),2,5); N=237*(1+.012-.03*xx/w-.02*yy/h-.075*np.exp(-e/6)-.03*np.exp(-e/45)+prof+hi)
    if k=='6931': N*=np.where(xx<68,.93,1)*np.where(yy>1914,.94,1)
    N=N+(N-G(N,1.8))*.25; N=np.where(N>243,243+(N-243)*.3,N).clip(0,252)
    o=np.dstack([N*.988,N*.995,N,G(al,.8)*255]).clip(0,255).astype('u1'); y,x=np.where(al>.03); o=o[y.min()-3:y.max()+4,x.min()-3:x.max()+4]
    if ad=='acik': o=cv2.resize(o,(1600,1800),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'mendil7_{ad}.png',o); print(ad,o.shape)
