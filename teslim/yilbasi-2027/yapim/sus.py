"""Yilbasi agaci v2: gercek cekimde dala asili gercek paketler. python3 sus.py bas adim"""
import sys; import agac as A; from agac import *
A.Yaz=Yaz={k:cv2.imread(f'y_sus_{k}.png',-1).astype('f4') for k in json.load(open('yazi_sus.json'))['sus']}
def led(z,t,guc=1.,esik=175):
    """gercek ampuller parlayip soner: yalniz isik eklenir, goruntu karartilmaz"""
    k=cv2.resize(z,(W//4,H//4),interpolation=3); m=np.clip((k.max(2)-esik)/50,0,1); m=np.clip(m-cv2.GaussianBlur(m,(0,0),14)*1.6,0,1); f=.5+.5*np.sin(t*4.2+cv2.resize(FAZ,(W//4,H//4))); f=f*f*(3-2*f); h=k*(m*f)[...,None]
    return np.clip(z+guc*(1.1*cv2.resize(G(h,2.5),(W,H))+1.5*cv2.resize(G(h,10),(W,H))),0,255)
def yukle(f):
    a=cv2.imread(f,-1).astype('f4'); a[...,:3]*=a[...,3:]/255; a=cv2.copyMakeBorder(a,8,8,8,8,0); L=[a]
    while L[-1].shape[1]>70: L.append(cv2.resize(L[-1],None,fx=.75,fy=.75,interpolation=3))
    return L
OB={n:yukle(f'ag/y_{n}.png') for n in 'divan mehmet cotto mov garson sahan zehra ajlan vom'.split()}; FY=yukle('ag/fiyonk.png')
IZ2={k:np.load(f'ag/iz_{k}.npz') for k in 'abcd'}
def koy(L,Q,x0,y0,bw,bh,bl):
    en=np.linalg.norm(Q[1]-Q[0]); k=0
    while k+1<len(L) and L[k+1].shape[1]-16*.75**(k+1)>=en: k+=1
    im=L[k]; h,w=im.shape[:2]; e=8*w/L[0].shape[1]; M=cv2.getPerspectiveTransform(np.float32([[e,e],[w-e,e],[w-e,h-e],[e,h-e]]),np.float32(Q)-np.float32([x0,y0])); q=cv2.warpPerspective(im,M,(bw,bh),flags=1); return G(q,bl) if bl>.3 else q
def as2(z,ham,af,t,ad,asma,w,ip,fz,sal=.05,isik=.70,bl=.8,ort=(),fiy=.42,esik=(34,34),egim=0.,golge=.55,yaw0=.0,ref=1.):
    """asma: kaynak karede dalin noktasi, w: kaynakta paket eni, ort: onden gecen dal bolgeleri (cx,cy,rx,ry) kaynak koordinati"""
    ol=np.hypot(af[0,0],af[1,0]); P=af@np.float32([*asma,1]); W_=w*ol; h0,w0=[v-16 for v in OB[ad][0].shape[:2]]; H_=W_*h0/w0; I=ip*ol
    a=egim+sal*np.sin(1.9*t+fz); ph=sal*.55*np.sin(3.1*t+fz*1.7); yaw=yaw0+.16*np.sin(1.05*t+fz*2.1); d=np.float32([np.sin(a),np.cos(a)]); B=P+d*I; aa=a+ph; ca,sa=np.cos(aa),np.sin(-aa); R=np.float32([[ca,-sa],[sa,ca]]); cy,sy_=np.cos(yaw),np.sin(yaw)
    kose=lambda X,Y:R@np.float32([X*cy*(1+X*sy_/(W_*4)),Y*(1+X*sy_/(W_*4))])+B
    Q=np.float32([kose(-W_/2,0),kose(W_/2,0),kose(W_/2,H_),kose(-W_/2,H_)]); fw=min(W_*fiy,H_*.60); fh=fw*(FY[0].shape[0]-16)/(FY[0].shape[1]-16); FQ=np.float32([kose(x,y) for x,y in((-fw/2,-fh*.52),(fw/2,-fh*.52),(fw/2,fh*.48),(-fw/2,fh*.48))])
    al_=np.concatenate([Q,FQ,P[None]]); m=int(W_*.16+12); x0,y0=np.maximum(al_.min(0)-m,0).astype(int); x1,y1=np.minimum(al_.max(0)+m,[W,H]).astype(int); bw,bh=x1-x0,y1-y0
    if bw<8 or bh<8: return
    arka=ham[y0:y1,x0:x1]; dst=z[y0:y1,x0:x1]; Lm=arka@np.float32([.114,.587,.299])
    p=koy(OB[ad],Q,x0,y0,bw,bh,bl); pa=p[...,3:]/255; f=koy(FY,FQ,x0,y0,bw,bh,bl*.8) if fiy else p*0; fa=f[...,3:]/255
    yy,xx=np.mgrid[y0:y1,x0:x1].astype('f4')
    # dallar onde: yumusak bolge x igne parlakligi
    ig=np.zeros((bh,bw),'f4')
    for ox,oy,rx,ry in ort:
        c=af@np.float32([ox,oy,1]); ig=np.maximum(ig,np.clip(1.6-1.6*np.hypot((xx-c[0])/(rx*ol),(yy-c[1])/(ry*ol)),0,1))
    ig=ig*np.clip((Lm-esik[0])/esik[1],0,1)*(1-np.clip((G(Lm,3)-135)/35,0,1))
    if len(ort): ig=G(ig,.6)
    ig=ig[...,None]
    # golge: arkadaki dallara
    dx,dy=W_*.03,W_*.055; gm=cv2.warpAffine(pa[...,0],np.float32([[1,0,dx],[0,1,dy]]),(bw,bh)); dst*=1-golge*G(gm,max(W_*.045,1))[...,None]*(1-ig*.6)
    # ip
    im=np.zeros((bh,bw),'f4'); pt=lambda v:tuple(int(q*8) for q in np.float32(v)-[x0,y0]); cv2.line(im,pt(P),pt(B+d*H_*.02),1.,max(int(round(W_*.006)),1),cv2.LINE_AA,3); im=G(im,max(bl*.7,.5))[...,None]*(1-ig); dst[:]=dst*(1-im)+np.float32([70,140,190])*isik*im
    # isik: ustten golgeli, yakindaki isiklarin sicak parlamasi
    gx=((xx-B[0])/W_)[...,None]; gy=((yy-B[1])/max(H_,1))[...,None]; gol=isik*(.80+.24*np.clip(gy,0,1)+.6*sy_*gx); dal=G(np.clip((62-Lm)/62,0,1)*0+np.float32(ig[...,0]),W_*.02)[...,None]
    par=cv2.resize(cv2.GaussianBlur(cv2.resize(np.clip(arka-120,0,None),(max(bw//6,2),max(bh//6,2)),interpolation=3),(0,0),max(W_/45,1)),(bw,bh))*.95*ref
    if fiy:  # fiyonk paketin ustune golge
        fg=cv2.warpAffine(fa[...,0],np.float32([[1,0,W_*.008],[0,1,W_*.018]]),(bw,bh)); gol=gol*(1-.45*G(fg,W_*.012)[...,None])
    ton=np.float32([.90,.97,1.03]); c=p[...,:3]*gol*ton*(1-.35*dal)+pa*par*(p[...,:3]/np.maximum(pa*255,1))
    v=pa*(1-ig); dst[:]=dst*(1-v)+c*(1-ig)
    if fiy: v=fa*(1-ig); dst[:]=dst*(1-v)+f[...,:3]*isik*1.45*np.float32([.85,.9,1.05])*(1-ig)
def gor(k,sf,cx,w):
    """k cekiminden kaynak kare sf; ref koordinatini cikisa tasiyan afin"""
    q=IZ2[k]; f0=int(q['f0']); i=int(np.clip(round(sf)-f0,0,len(q['T'])-1)); a=oku(str(q['v']),f0+i); hh,ww=a.shape[:2]; s=w/W; cy=hh/2; M=np.float32([[s,0,cx-w/2],[0,s,cy-H*s/2]]); z=cv2.warpAffine(a.astype('f4'),M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=1).clip(0,255); T=q['T'][i]; af=np.float32([[T[0,0]/s,T[0,1]/s,(T[0,2]-M[0,2])/s],[T[1,0]/s,T[1,1]/s,(T[1,2]-M[1,2])/s]]); return z,af
ac=lambda z,g:255*(z/255)**g
def genis(t,f0,hiz,zm,t0,yn=0):
    z,g=uzak(t,f0,hiz,zm,0,t0); z=ac(z,.88); h=z.copy()
    for ad,x,y,w,fz in(('mov',640,120,46,0),('cotto',597,196,48,1),('mehmet',683,214,48,2),('zehra',628,292,60,3),('divan',560,352,52,4),('ajlan',712,350,50,5),('sahan',645,404,52,6)):
        as2(z,h,g,t,ad,(x,y),w,9,fz,.06,.60,.5,[(x,y+9,w*.55,9)],.46,(44,40),0,.6)
    return led(z,t,.9,175)
C1,C2,C3,C4,C5=3.0,6.7,10.1,13.5,17.0; SON=21.6
def sahne(j,t):
    if j==0: return genis(t,0,.35,1-.05*t,0)
    if j==1:   # Divan: kamera suse dogru kayar
        u=t-C1; z,a=gor('a',86-u*22,540,1080); z=ac(z,.78); h=z.copy(); as2(z,h,a,t,'divan',(560,650),640,85,.4,.050+.05*np.exp(-u),.72,1.1,[(790,800,190,150),(560,690,150,85),(330,760,130,60)],.40,(48,38),.0); return led(z,t,.5,190)
    if j==2:
        u=t-C2; z,a=gor('b',40+u*60*.9,1345-14*u,590); z=ac(z,.78); h=z.copy(); as2(z,h,a,t,'cotto',(1335,430),400,75,1.4,.050+.06*np.exp(-u),.74,1.0,[(1320,455,120,50),(1475,585,70,60)],.40,(40,36),.0); return led(z,t,.5,190)
    if j==3:
        u=t-C3; z,a=gor('c',222+u*30*.9,1235+6*u,600); z=ac(z,.90); h=z.copy(); as2(z,h,a,t,'mehmet',(1262,505),425,70,2.2,.045+.06*np.exp(-u),.80,.9,[(1240,540,150,50),(1420,620,90,55)],.40,(62,46),.0); return led(z,t,.4,200)
    if j==4:
        u=t-C4; z,a=gor('d',4+u*25,528+3*u,400-6*u); z=ac(z,.86); h=z.copy()
        for ad,x,y,w,fz,o in(('garson',640,288,104,1.,[(640,296,60,16)]),('mov',392,322,108,2.3,[(392,330,60,16)]),('zehra',455,430,122,3.6,[(450,438,60,14)]),('ajlan',598,452,106,5.,[(598,462,60,16)]),('vom',470,196,100,.2,[(470,206,60,18)])): as2(z,h,a,t,ad,(x,y),w,17,fz,.075,.70,.9,o,.42,(46,40))
        return led(z,t,1.0,170)
    z=genis(t,205,.5,.80+.2*e5((t-C5)/1.8),C5); return z
def yz(z,ad,t,t0,t1=None):
    S=Sahne.__new__(Sahne); S.z=z; c=1-e5((t-t1+.3)/.3) if t1 else 1
    for j in(1,2,3):
        if ad+str(j) in Yaz: S.yaz(Yaz,ad+str(j),eo((t-t0-.13*(j-1))/.6),c)
def kare(i):
    t=i/F; K=[0,C1,C2,C3,C4,C5]; j=max(n for n in range(6) if t>=K[n]); z=sahne(j,t)
    if j==0 and t<2.4:   # isiklar yukaridan asagi yanar
        c=-150+2600*e5(t/2.0); m=e5v((c-np.arange(H,dtype='f4'))/420)[:,None,None]; kap=np.minimum(1,G(np.clip((z.max(2)-150)/60,0,1),3)*1.4)[...,None]; z=z*(m+(1-m)*(1-.9*kap)*np.float32([.42,.34,.30]))
    if j<5 and t>K[j+1]-.17: q=(t-K[j+1]+.17)/.34; z=z*(1-e5(q))+sahne(j+1,max(t,K[j+1]))*e5(q)
    elif j and t<K[j]+.17: q=(t-K[j]+.17)/.34; z=sahne(j-1,t)*(1-e5(q))+z*e5(q)
    z=z*(1-(.70 if j<5 else .78)*e5v((sy-.745)/.13))[...,None]
    yz(z,'a',t,.4,C1); yz(z,'b',t,C1+.45,C2); yz(z,'c',t,C2+.45,C3); yz(z,'d',t,C3+.45,C4); yz(z,'f',t,C4+.45,C5); yz(z,'e',t,C5+.8)
    return (z+np.random.default_rng(i).normal(0,1.6,(H,W,1)).astype('f4')).clip(0,255).astype('u1')
if __name__=='__main__': calis('e_sus',kare,int(SON*F))
