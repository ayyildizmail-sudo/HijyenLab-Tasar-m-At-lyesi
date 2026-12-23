"""7x12 islak mendil paketleri: gercek fotograf. Golge/kirisik azaltilir, kenar duzelir; baski yeniden cizilmez."""
import cv2,numpy as np
G=lambda z,a,b=None:cv2.GaussianBlur(np.float32(z),(0,0),sigmaX=a,sigmaY=b or a); sm=lambda t:t*t*(3-2*t)
E={'sariyer_borekcisi':('r6928.png',1,[(50,49),(180,49),(210,51),(500,52),(800,50),(1000,48),(1200,46),(1350,48)],[(50,808),(170,807),(400,805),(500,802),(650,800),(850,800),(1000,802),(1200,804),(1350,805)],[(50,49),(150,54),(300,58),(500,60),(650,57),(750,51),(805,49)],[(50,1349),(200,1345),(350,1341),(500,1345),(700,1343),(805,1349)],[[(178,40),(206,40),(192,63)],[(170,815),(199,815),(184,781)]]),
'muyessera':('rmuyessera.png',0,[(60,62),(110,66),(200,60),(400,58),(700,58),(900,55),(1100,54),(1245,57),(1340,46)],[(58,809),(210,811),(400,811),(600,808),(800,809),(1000,811),(1200,813),(1340,810)],[(60,76),(300,70),(500,66),(700,60),(810,58)],[(50,1341),(200,1341),(400,1338),(600,1335),(810,1336)],[[(212,48),(242,48),(230,84)],[(201,820),(230,820),(215,793)]])}
for ad,(src,sari,T,B,Lf,Rt,ck) in E.items():
    r=cv2.imread(src); h,w=r.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4'); X=np.arange(w); Y=np.arange(h)
    fit=lambda P,V,n:(np.interp(V,*zip(*P)),np.polyval(np.polyfit((V-V.mean())/V.mean(),np.interp(V,*zip(*P)),n),(V-V.mean())/V.mean())); g1=lambda z:G(z.reshape(1,-1),6)[0]
    (top,tt),(bot,tb)=fit(T,X,3),fit(B,X,3); (le,_),(ri,_)=fit(Lf,Y,3),fit(Rt,Y,3); tl=np.full(h,52.); tr=np.full(h,1344.)
    f=lambda d,L:1-sm(np.clip(d/L,0,1))
    my=yy+(g1(top-tt)+2.5)*f(yy-tt,55)+(g1(bot-tb)-2.5)*f(tb-yy,40); mx=xx+(g1(le-tl)+2.5)[:,None]*f(xx-52,55)+(g1(ri-tr)-2.5)[:,None]*f(1344-xx,55)
    my=np.clip(my,(top+2.5)[None],(bot-2.5)[None]); mx=np.clip(mx,(le+2.5)[:,None],(ri-2.5)[:,None]); r=cv2.remap(r,np.float32(mx),np.float32(my),cv2.INTER_CUBIC)
    lab=cv2.cvtColor(np.float32(r)/255,cv2.COLOR_BGR2LAB); L,a,b=lab[...,0]*2.55,lab[...,1],lab[...,2]
    if sari: ink=(L<G(cv2.dilate(G(L,2),np.ones((91,91))),25)*.55)
    else: ink=(b-np.median(b)>9)
    ink=cv2.morphologyEx(ink.astype('u1'),cv2.MORPH_OPEN,np.ones((2,2),'u1')); 
    nk,lb,st,_=cv2.connectedComponentsWithStats(ink); ink=np.isin(lb,[i for i in range(1,nk) if st[i,4]>25]).astype('u1')
    ink=cv2.dilate(ink,cv2.getStructuringElement(2,(9,9))); n=(1-ink).astype('f4'); soft=np.clip(G(ink,1.2),0,1)
    nb=lambda z,s,t=None:G(z*n,s,t)/np.maximum(G(n,s,t),1e-3)
    fil=lambda z:np.where(ink>0,np.where(G(n,14)>.08,nb(z,14),nb(z,60)),z)
    S=fil(L); e=np.minimum(np.minimum(xx-150,1255-xx),np.minimum(yy-125,735-yy)); g0=sm(np.clip(e/30+.3,0,1)); g=sm(np.clip(e/110,0,1))
    low=G(S,130,70); mid=G(S,10); D=mid-low; fi=S-mid; base=float(np.median(low)); hed=208. if sari else 236.
    N=base+(low-base)*(.5-.25*g)+np.clip(D,-24,30)*(1-g0)*.75+np.clip(D,-20,24)*g0*(.5-.27*g)+fi*(1-.45*g0-.15*g); N*=hed/base
    ic=np.minimum(np.minimum(yy-tt,tb-yy),np.minimum(xx-52,1344-xx)); i2=np.minimum(np.minimum(xx-125,1275-xx),np.minimum(yy-112,742-yy)); N+=-9*np.exp(-np.clip(ic,0,None)/6)+8*np.exp(-((i2-12)/12)**2)-7*np.exp(-((i2+4)/6)**2)
    t=np.clip(L/np.maximum(S,1),0,1.03); N=np.where(ink>0,N*t,N); N=np.where(N>240,240+(N-240)*.35,N); N=N+(N-G(N,1.6))*.5
    if sari: A,Bb=G(fil(a),50),G(fil(b),50); k=.35; a2=(A+(fil(a)-A)*k)*(1-soft)+a*soft; b2=(Bb+(fil(b)-Bb)*k)*(1-soft)+b*soft; a2*=1.12; b2*=1.38
    else: fa,fb=G(fil(a),20),G(fil(b),20); q=np.where(ink>0,1.42,.12); a2=(a-fa)*q; b2=(b-fb)*q+.8
    o=cv2.cvtColor(np.float32(np.dstack([N.clip(0,251)/2.55,a2,b2])),cv2.COLOR_LAB2BGR); o=(o*255).clip(0,255)
    al=np.clip(xx-52+.5,0,1)*np.clip(1344-xx+.5,0,1)*np.clip(yy-tt[None]+.5,0,1)*np.clip(tb[None]-yy+.5,0,1)
    m=np.zeros((h*4,w*4),'u1'); [cv2.fillPoly(m,[np.int32(np.array(p)*4)],255) for p in ck]; al=al*(1-cv2.resize(m,(w,h),interpolation=3)/255.)
    al=G(al,.7)*255; y,x=np.where(al>8); out=np.dstack([o,al]).clip(0,255).astype('u1')[y.min()-2:y.max()+3,x.min()-2:x.max()+3]; cv2.imwrite(f'paket7_{ad}.png',out); print(ad,out.shape,round(base))
