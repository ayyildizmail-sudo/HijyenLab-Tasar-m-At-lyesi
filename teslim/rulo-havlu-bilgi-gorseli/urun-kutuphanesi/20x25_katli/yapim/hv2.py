"""20x25 katli havlu: gercek fotograf dokusu + gercek kat cizgileri; golge, burusuk ve lekeler temiz."""
import cv2,numpy as np
G=lambda z,a,b=None:cv2.GaussianBlur(z,(0,0),sigmaX=a,sigmaY=b or a)
def spl(P,n=40):
    P=np.float32(P); N=len(P); o=[]
    for i in range(N):
        p0,p1,p2,p3=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N]; k=p2-p1
        a,b=(p2-p0)/2,(p3-p1)/2; L=np.linalg.norm(k)
        for v,q in((a,p1-p0),(b,p3-p2)):
            if np.dot(k,q)<.7*L*max(np.linalg.norm(q),1): v[:]=k
        for t in np.linspace(0,1,n,endpoint=False): o.append((2*t**3-3*t*t+1)*p1+(t**3-2*t*t+t)*a+(-2*t**3+3*t*t)*p2+(t**3-t*t)*b)
    return np.float32(o)
K={
'6921':('katli_kapali',[(62,66),(480,61),(1060,64),(1062,700),(1056,1300),(1054,1650),(1062,1656),(1062,1726),(560,1730),(62,1722),(60,1652),(44,1646),(52,1100),(58,500)],[('v',480,.8,(62,1630))],[]),
'6922':('katli_uzun',[(66,72),(450,66),(818,68),(820,1200),(822,2000),(818,2520),(600,2522),(300,2512),(68,2512),(64,1900),(62,1200)],[('h',1272,1,(62,820)),('v',778,1,(66,2520))],[((420,2290),(640,2290),90),((330,2440),(640,2470),110),((420,540),(620,540),40)]),
'6923':('katli_yarim_acik',[(62,68),(480,66),(765,64),(1462,66),(1464,1200),(1462,2434),(1100,2432),(765,2436),(400,2438),(64,2430),(62,1700),(56,1200)],[('h',1240,1,(56,770)),('h',1212,1,(765,1464)),('v',476,1,(66,2436)),('v',766,1,(64,2436))],[((1190,2210),(1390,2215),90),((1080,2370),(1400,2390),90)]),
'6924':('acik',[(66,64),(700,60),(1300,60),(1888,64),(1890,900),(1886,1700),(1888,2508),(1200,2508),(600,2506),(72,2510),(76,1800),(78,1000)],[('h',497,.9,(66,1890)),('h',1037,.9,(66,1890)),('h',1598,.9,(66,1890)),('h',2165,.9,(66,1890)),('v',985,.5,(62,2508))],[((1180,40),(1127,480),40),((1127,480),(1080,810),40),((1040,520),(1025,590),20),((70,1540),(190,1620),42),((812,1925),(822,1960),18),((1190,2065),(1200,2095),18)])}
for k,(ad,P,F,lk) in K.items():
    r=cv2.imread(f'h{k}.png').astype('f4'); h,w=r.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4')
    if k=='6921':    # on katin alt kenari egik: 46 px, yalniz alt bolum yavasca duzeltilir
        s=np.clip((yy-900)/720,0,1); s=s*s*(3-2*s); r=cv2.remap(r,xx,(yy+s*(-23+46*(xx-35)/1030)).astype("f4"),cv2.INTER_CUBIC,borderMode=1); F=F+[('h',1645,1,(44,1060))]
    L=cv2.cvtColor(r/255,cv2.COLOR_BGR2LAB)[...,0]*2.55
    al=np.zeros((h*2,w*2),'u1'); cv2.fillPoly(al,[np.int32(spl(P)*2)],255); al=cv2.resize(al,(w,h),interpolation=3).astype('f4')/255
    n=(cv2.erode(al,np.ones((13,13)))>.9).astype('f4')
    def nb(z,a,b=None): return G(z*n,a,b)/np.maximum(G(n,a,b),1e-3)
    lo=nb(L,15); hi=L/np.maximum(lo,1)-1; hi=np.where(n>0,hi,0)
    hi=np.where(n>0,hi,cv2.remap(hi.astype("f4"),(xx+(xx<w/2)*52-(xx>=w/2)*52).astype("f4"),yy,1,borderMode=1))
    for (a,b,t) in lk:   # leke: komsu kumastan doku
        m=np.zeros((h,w),'f4'); cv2.line(m,a,b,1,t); m=G(m,3); R=(lambda z:np.roll(z,-130,1)) if k=='6924' else (lambda z:np.roll(z,340,0)); hi=hi*(1-m)+R(hi)*m; lo=lo*(1-m)+R(lo)*m
    sd=np.sqrt(np.maximum(nb(hi*hi,45),1e-7)); hi=hi*np.clip(.036/sd,.7,1.7); hi=np.clip(hi,-.17,.09)
    prof=np.zeros((h,w),'f4'); big=nb(L,42); lo5=nb(L,1.5); rel=lo5/np.maximum(big,1)-1
    for t,c,g,(a,b) in F:
        H=t=='h'; q=nb(rel,130,1.6) if H else nb(rel,1.6,130); d=(yy-c) if H else (xx-c); u=xx if H else yy
        win=np.exp(-(d/26)**4)*np.clip((u-a)/12+.5,0,1)*np.clip((b-u)/12+.5,0,1); prof+=np.clip(q,-.12,.09)*win*g*1.15; hi*=1-.35*win
    e=cv2.distanceTransform((al>.5).astype('u1'),2,5); sh=-.075*np.exp(-e/7)-.03*np.exp(-e/45)
    lg=.012-.03*(xx/w)-.02*(yy/h)
    N=236*(1+lg+sh+prof+hi*1.0+(np.clip(big/np.median(big[n>0])-1,-.3,.2))*.05)
    if k=='6921': N*=1-.09*np.clip((yy-1650)/4,0,1)*np.exp(-np.clip(yy-1652,0,None)/40)
    N=N+(N-G(N,1.8))*.2; N=np.where(N>243,243+(N-243)*.3,N).clip(0,252)
    o=np.dstack([N*.988,N*.995,N,G(al,.8)*255]).clip(0,255).astype('u1'); y,x=np.where(al>.03); o=o[y.min()-3:y.max()+4,x.min()-3:x.max()+4]; cv2.imwrite(f'havlu20_{ad}.png',o); print(ad,o.shape)
v=[]
for ad in('katli_kapali','katli_uzun','katli_yarim_acik','acik'):
    o=cv2.imread(f'havlu20_{ad}.png',-1); s=.55; o=cv2.resize(o,None,fx=s,fy=s,interpolation=3); H,W=o.shape[:2]; z=np.full((1480,W+80,3),(96,100,104),'f4'); A=np.zeros(z.shape[:2],'f4'); A[30:30+H,30:30+W]=o[...,3]/255.
    for d,g,c in((14,14,.4),(4,5,.4)): z*=1-c*G(np.roll(A,(d,d),(0,1)),g)[...,None]
    q=o[...,3:]/255.; z[30:30+H,30:30+W]=z[30:30+H,30:30+W]*(1-q)+o[...,:3]*q; v.append(z)
cv2.imwrite('c4.png',np.hstack(v))
