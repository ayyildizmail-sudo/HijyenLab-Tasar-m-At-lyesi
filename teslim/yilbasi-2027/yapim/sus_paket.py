"""Yilbasi baskili paketler (gercek paket filmi + kirmizi/altin baski, logo kendi renginde) ve gercek kadife fiyonk -> ag/"""
import cv2,numpy as np,bas,bas_rulo
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
# --- fiyonk: fotografin saglam sag yarisi + aynasi
a=cv2.imread('/tmp/claude-0/s/063606834060/scratchpad/yb/hed/13.jpg')[0:700,4300:5000]; kx,ky=338,97
lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype('f4'); m=((lab[...,1]>146)|((lab[...,2]>150)&(np.hypot(*(np.mgrid[0:700,0:700]-np.array([ky,kx])[:,None,None]))<70))).astype('u1')
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),'u1')); k,l,st,_=cv2.connectedComponentsWithStats(m); m=(l==1+np.argmax(st[1:,4])).astype('u1'); c_,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); m=cv2.drawContours(m*0,c_,-1,1,-1); m=cv2.erode(m,np.ones((3,3),'u1'))
b=np.dstack([a.astype('f4')*m[...,None],m*255.]); N=1100; M=cv2.getRotationMatrix2D((kx,ky),39,1); M[:,2]+=[N/2-kx,300-ky]; r=cv2.warpAffine(b,M,(N,N),flags=2)
R=r.copy(); R[:,:N//2-2]=0; Lf=R[:,::-1]*1.0; Lf[...,:3]*=.86; Lf=cv2.warpAffine(Lf,cv2.getRotationMatrix2D((N/2,300),-5,1),(N,N)); al=R[...,3:]/255; f=Lf*(1-al)+R
ys,xs=np.where(f[...,3]>60); f=f[ys.min()-4:ys.max()+4,xs.min()-4:xs.max()+4]; f[...,:3]=f[...,:3]/np.maximum(f[...,3:]/255,1e-3); f[...,3]=G(f[...,3],1.1); cv2.imwrite('ag/fiyonk.png',f.clip(0,255).astype('u1')); print('fiyonk',f.shape)
# --- baski
def yildiz(z,x,y,r,kol=6):
    for j in range(kol):
        q=j*2*np.pi/kol+.3; d=np.float32([np.cos(q),np.sin(q)]); n=np.float32([-d[1],d[0]]); p=np.float32([x,y]); L=lambda a,b,t:cv2.line(z,tuple(int(v*16) for v in a),tuple(int(v*16) for v in b),1.,t,cv2.LINE_AA,4)
        L(p,p+d*r,max(int(r*.09),2))
        for u in(.5,.76): L(p+d*r*u,p+d*r*(u+.2)+n*r*.2,max(int(r*.08),2)); L(p+d*r*u,p+d*r*(u+.2)-n*r*.2,max(int(r*.08),2))
def baski(mod,logo,cikis,renk='kirmizi',pan=.29,tohum=1,buyut=1.):
    L,al,h,w,s=mod.L,mod.al,mod.h,mod.w,mod.s; rng=np.random.default_rng(tohum); cx=mod.cx; ys,xs=np.where(al>128); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); en=x1-x0
    zem=np.float32({'kirmizi':[26,16,172],'altin':[96,176,222],'krem':[226,240,248]}[renk]); Z=np.ones((h,w,3),'f4')*zem; yal=np.zeros((h,w),'f4'); P=pan*en
    krem=np.zeros((h,w),'f4'); cv2.rectangle(krem,(int(cx-P),0),(int(cx+P),h),1.,-1); t=int(en*.011)
    if renk=='krem':
        for sg in(-1,1): cv2.rectangle(yal,(int(cx+sg*en*.40)-t//2,0),(int(cx+sg*en*.40)+t//2,h),1.,-1)
        desen=np.zeros_like(yal)
    else:
        for sg in(-1,1):
            cv2.rectangle(yal,(int(cx+sg*P)-t,0),(int(cx+sg*P)+t,h),1.,-1); cv2.rectangle(yal,(int(cx+sg*(P+en*.024))-2,0),(int(cx+sg*(P+en*.024))+2,h),1.,-1)
        desen=np.zeros((h,w),'f4'); ad=en*.092; j=0
        for yy_ in np.arange(y0-ad*.3,y1+ad,ad*.86):
            j+=1
            for xx_ in np.arange(x0-ad*.5+(j%2)*ad*.5,x1+ad,ad):
                if abs(xx_-cx)<P+en*.075: continue
                if (int(xx_/ad)+j)%2: yildiz(desen,xx_,yy_,ad*.30)
                else: cv2.circle(desen,(int(xx_),int(yy_)),max(int(ad*.055),2),1.,-1,cv2.LINE_AA)
    lg=cv2.imread(logo,-1); q,p=np.where(lg[...,3]>20); lg=lg[q.min():q.max()+1,p.min():p.max()+1].astype('f4'); lg[...,:3]*=lg[...,3:]/255
    kk=min(P*2*.80/lg.shape[1],(y1-y0)*.55/lg.shape[0]); lg=cv2.resize(lg,None,fx=kk,fy=kk,interpolation=3 if kk<1 else 2).clip(0,255); lh,lw=lg.shape[:2]; X,Y=int(cx-lw/2),int(mod.cy-lh/2)
    Z=Z*(1-krem[...,None])+np.float32([232,243,250])*krem[...,None]; dsn=desen*(1-krem)
    if renk=='altin': Z=Z*(1-dsn[...,None])+np.float32([22,14,150])*dsn[...,None]
    else: yal=np.maximum(yal,dsn)
    Z[Y:Y+lh,X:X+lw]=lg[...,:3]+Z[Y:Y+lh,X:X+lw]*(1-lg[...,3:]/255)
    wr=lambda z:G(cv2.remap(z,mod.xx+mod.gx*25,mod.yy+mod.gy*25,1),.8); Z=np.dstack([wr(Z[...,i]) for i in range(3)])/255; yal=wr(yal)[...,None]
    sk=s[...,None]; film=np.dstack([L]*3); o=film*Z*1.02
    pr=(1-Z.min(2,keepdims=True)); o+=pr*np.clip((sk-1.0)*2.6,0,.30)*170          # mat filmde yumusak parlama
    u=mod.xx/w; gol=.84+.20*np.sin(u*9+mod.yy/h*2.2)+1.9*(G(s,3)[...,]-1); altin=np.float32([86,170,226])*np.clip(gol,.62,1.28)[...,None]+np.clip(gol-1.02,0,.4)[...,None]*np.float32([170,150,90])
    o=o*(1-yal)+altin*np.clip(sk,.6,1.15)*yal; cv2.imwrite(cikis,np.dstack([o.clip(0,252),al.astype('f4')]).astype('u1'))
    fo=np.maximum(yal[...,0],(1-wr(krem))*.55 if renk=='altin' else 0); cv2.imwrite(cikis.replace('/y_','/f_'),(fo*255*(al/255.)).clip(0,255).astype('u1'))
D,E=bas.D,bas.E
LS=[('divan',bas,E+'fourseasons','kirmizi',.29),('mehmet',bas,E+'marriott','kirmizi',.27),('cotto',bas,E+'sheraton','altin',.29),('mov',bas,E+'movenpick','kirmizi',.30),('garson',bas,'ag/lg_hyatt','krem',.36),('sahan',bas,E+'total','kirmizi',.28),('zehra',bas_rulo,E+'doubletree','kirmizi',.29),('ajlan',bas,E+'tui','altin',.31),('vom',bas,E+'hilton','kirmizi',.28)]   # anahtar = agactaki yer, logo = marka
if __name__=='__main__':
    for i,(n,md,lg,rk,p) in enumerate(LS): baski(md,lg+'.png',f'ag/y_{n}.png',rk,p,i)
    T=[]
    for n in [x[0] for x in LS]+['']:
        q=cv2.imread(f'ag/y_{n}.png' if n else 'ag/fiyonk.png',-1).astype('f4'); k=min(620/q.shape[1],400/q.shape[0]); q=cv2.resize(q,None,fx=k,fy=k,interpolation=3); c=np.ones((420,640,3),'f4')*[30,38,28]; hh,ww=q.shape[:2]; al=q[...,3:]/255; c[10:10+hh,10:10+ww]=c[10:10+hh,10:10+ww]*(1-al)+q[...,:3]*al; T.append(c)
    cv2.imwrite('t.jpg',np.vstack([np.hstack(T[:4]),np.hstack(T[4:8]),np.hstack(T[8:]+[T[0]*0]*2)]).clip(0,255).astype('u1'))
