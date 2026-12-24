"""Yilbasi agaci v3 (yaldiz parilti, altin tozu, eller, 2027): gercek cekimde dala asili gercek paketler. python3 sus.py bas adim"""
import sys; import agac as A; from agac import *
A.Yaz=Yaz={k:cv2.imread(f'y_sus4_{k}.png',-1).astype('f4') for k in json.load(open('yazi_sus4.json'))['sus4']}
def led(z,t,guc=1.,esik=175):
    """gercek ampuller parlayip soner: yalniz isik eklenir, goruntu karartilmaz"""
    k=cv2.resize(z,(W//4,H//4),interpolation=3); m=np.clip((k.max(2)-esik)/50,0,1); m=np.clip(m-cv2.GaussianBlur(m,(0,0),14)*1.6,0,1); f=.5+.5*np.sin(t*4.2+cv2.resize(FAZ,(W//4,H//4))); f=f*f*(3-2*f); h=k*(m*f)[...,None]
    return np.clip(z+guc*(1.1*cv2.resize(G(h,2.5),(W,H))+1.5*cv2.resize(G(h,10),(W,H))),0,255)
def yukle(f):
    a=cv2.imread(f,-1).astype('f4'); a[...,:3]*=a[...,3:]/255; a=cv2.copyMakeBorder(a,8,8,8,8,0); L=[a]
    while L[-1].shape[1]>70: L.append(cv2.resize(L[-1],None,fx=.75,fy=.75,interpolation=3))
    return L
def yukle1(f):   # yaldiz maskesi
    a=cv2.copyMakeBorder(cv2.imread(f,0).astype('f4')/255,8,8,8,8,0); L=[a]
    while L[-1].shape[1]>70: L.append(cv2.resize(L[-1],None,fx=.75,fy=.75,interpolation=3))
    return L
AD='divan mehmet cotto mov garson sahan zehra ajlan vom'.split(); YA={n:yukle1(f'ag/f_{n}.png') for n in AD}; NOK={}
for q,n in enumerate(AD):   # yildizcik noktalari: paket uzerinde yaldizli yerler (0-1)
    yy,xx=np.where(YA[n][3]>.8); r=np.random.default_rng(q); i=r.choice(len(yy),9); hh,ww=YA[n][3].shape; NOK[n]=np.stack([xx[i]/ww,yy[i]/hh],1)
def yildizcik(z,x,y,r,g):
    R=int(r*3)+2; x0,y0=int(x)-R,int(y)-R
    if g<=.02 or x0<0 or y0<0 or x0+2*R+1>W or y0+2*R+1>H: return
    v,u=np.mgrid[0:2*R+1,0:2*R+1].astype('f4'); u-=x-x0; v-=y-y0; s=np.exp(-np.abs(u)/(r*.75)-np.abs(v)/(r*.07))+np.exp(-np.abs(v)/(r*.75)-np.abs(u)/(r*.07))+.55*np.exp(-(u*u+v*v)/(r*r*.10)); z[y0:y0+2*R+1,x0:x0+2*R+1]+=s[...,None]*np.float32([150,222,255])*g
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
    ton=np.float32([.98,.99,1.0]); c=p[...,:3]*gol*ton*(1-.35*dal)+pa*par*(p[...,:3]/np.maximum(pa*255,1))
    fo=koy(YA[ad],Q,x0,y0,bw,bh,bl*.6)[...,None]; per=3.1; kay=((t+fz*.7)%per)/per*3.4-1.2+.5*sy_; u_=(gx*cy+gy*.28); par2=np.exp(-((u_-kay)/.10)**2)+.35*np.exp(-((u_-kay+.23)/.05)**2); c=c+fo*(1-ig)*0+fo*par2*np.float32([120,205,255])*1.05+pa*(1-fo)*par2*np.float32([26,30,32])
    v=pa*(1-ig); dst[:]=dst*(1-v)+c*(1-ig)
    if fiy: v=fa*(1-ig); dst[:]=dst*(1-v)+f[...,:3]*isik*1.55*np.float32([.85,.9,1.05])*(1-ig)
    if W_>230:
        for q,(a_,b_) in enumerate(NOK[ad]):
            f_=(t*.62+q*.37+fz)%1.6; g_=np.sin(np.pi*f_/.55)**2 if f_<.55 else 0
            if g_>.02: p_=(Q[0]*(1-a_)+Q[1]*a_)*(1-b_)+(Q[3]*(1-a_)+Q[2]*a_)*b_; yildizcik(z,p_[0],p_[1],min(W_*.030,20),g_*.75)
def pirilti(z,af,t,ad,asma,w,ip,fz,**_): pass
def gor(k,sf,cx,w):
    """k cekiminden kaynak kare sf; ref koordinatini cikisa tasiyan afin"""
    q=IZ2[k]; f0=int(q['f0']); i=int(np.clip(round(sf)-f0,0,len(q['T'])-1)); a=oku(str(q['v']),f0+i); hh,ww=a.shape[:2]; s=w/W; cy=hh/2; M=np.float32([[s,0,cx-w/2],[0,s,cy-H*s/2]]); z=cv2.warpAffine(a.astype('f4'),M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=1).clip(0,255); T=q['T'][i]; af=np.float32([[T[0,0]/s,T[0,1]/s,(T[0,2]-M[0,2])/s],[T[1,0]/s,T[1,1]/s,(T[1,2]-M[1,2])/s]]); return z,af
ac=lambda z,g:255*(z/255)**g
def genis(t,f0,hiz,zm,t0,yn=0):
    z,g=uzak(t,f0,hiz,zm,0,t0); z=ac(z,.88); h=z.copy()
    for ad,x,y,w,fz in(('mov',640,120,46,0),('cotto',597,196,48,1),('mehmet',683,214,48,2),('zehra',628,292,60,3),('divan',560,352,52,4),('ajlan',712,350,50,5),('sahan',645,404,52,6)):
        as2(z,h,g,t,ad,(x,y),w,9,fz,.06,.60,.5,[(x,y+9,w*.55,9)],.46,(44,40),0,.6)
    return led(z,t,.9,175)
CE,C1,C2,C3,C4,C5=2.9,5.1,8.5,11.7,14.9,18.3; SON=23.6
def sahne(j,t):
    if j==0: return genis(t,0,.35,1-.055*t,0)
    if j==1:   # gercek eller susu asar
        u=t-CE; a=oku('44568',282+u*60*1.0); s=1-.035*u; w=1080*s; z=kes(a,[[s,0,(1080-w)*.62],[0,s,(1920-1920*s)*.45]]); return led(ac(z,1.0)*np.float32([.97,.98,1.0])*.92,t,.4,200)
    if j==2:
        u=t-C1; s=1080-34*u; z,a=gor('a',86-u*22,540-10*u,s); z=ac(z,.76); h=z.copy(); as2(z,h,a,t,'divan',(560,650),640,85,.4,.050+.05*np.exp(-u),.80,1.0,[(850,790,140,140),(560,690,150,80),(330,755,110,45)],.40,(58,24),.0); return led(z,t,.55,190)
    if j==3:
        u=t-C2; z,a=gor('b',40+u*60*.9,1345-14*u,596-15*u); z=ac(z,.76); h=z.copy(); as2(z,h,a,t,'cotto',(1335,430),400,75,1.4,.050+.06*np.exp(-u),.82,.9,[(1320,455,120,50)],.40,(48,26),.0); return led(z,t,.55,190)
    if j==4:
        u=t-C3; z,a=gor('c',222+u*30*.9,1240+5*u,606-15*u); z=ac(z,.88); h=z.copy(); as2(z,h,a,t,'mehmet',(1262,505),425,70,2.2,.045+.06*np.exp(-u),.86,.8,[(1240,540,150,50),(1430,615,80,45)],.40,(68,30),.0); return led(z,t,.45,200)
    if j==5:
        u=t-C4; z,a=gor('d',4+u*25,528+3*u,402-11*u); z=ac(z,.80); h=z.copy()
        for ad,x,y,w,fz,o in(('garson',640,288,104,1.,[(640,296,60,16)]),('mov',398,322,108,2.3,[(398,330,60,16)]),('zehra',455,430,122,3.6,[(450,438,60,14)]),('ajlan',598,452,106,5.,[(598,462,60,16)]),('vom',470,196,100,.2,[(470,206,60,18)])): as2(z,h,a,t,ad,(x,y),w,17,fz,.075,.70,.8,o,.42,(46,40))
        return led(z,t,1.1,165)
    z=genis(t,205,.5,.80+.2*e5((t-C5)/1.8),C5); return led(z*1.14,t+1,1.2*e5((t-C5-.9)/.7),165)
# altin tozu: uc derinlik, net ve bulanik
_r=np.random.default_rng(27); TOZ=[(_r.uniform(0,1),_r.uniform(0,1),d_,_r.uniform(.7,1.3),_r.uniform(0,6.28)) for d_,n_ in((0,46),(1,26),(2,9)) for _ in range(n_)]
def toz(z,t,guc):
    if guc<=0: return z
    k=[np.zeros((H,W),'f4'),np.zeros((H//2,W//2),'f4'),np.zeros((H//4,W//4),'f4')]
    for x,y,d_,o,f in TOZ:
        v=(26,48,95)[d_]*o; Y=(y*1.12+t*v/H)%1.12-.06; X=(x*1.1+.018*np.sin(t*.8*o+f)+t*.006*(d_+1))%1.1-.05; g=(.35+.65*np.sin(t*(2.6-d_*.7)*o+f)**2)*(1.,.42,.17)[d_]; s=1<<d_; r=((1.6,7,26)[d_]*o)/s
        cv2.circle(k[d_],(int(X*W/s*8),int(Y*H/s*8)),int(r*8),float(g),-1,cv2.LINE_AA,3)
        if d_: cv2.circle(k[d_],(int(X*W/s*8),int(Y*H/s*8)),int(r*8),float(g*1.35),1,cv2.LINE_AA,3)
    m=G(k[0],.8)*1.15+cv2.resize(G(k[0][::4,::4]*0+cv2.resize(k[0],(W//4,H//4),interpolation=3),1.6),(W,H))*1.2+cv2.resize(G(k[1],.8),(W,H))+cv2.resize(G(k[2],1.),(W,H))
    return z+(255-z.clip(0,255))*np.clip(m*guc,0,1)[...,None]*np.float32([.40,.74,1.])
VG=1-.34*np.clip(np.hypot((sx-.5)/.72,(sy-.46)/.74)-.55,0,1)[...,None]**1.4
def renk(z):   # isik tasmasi + sinema rengi
    q=cv2.resize(np.clip(z-185,0,None),(W//6,H//6),interpolation=3); z=z+.42*cv2.resize(G(q,4),(W,H))+.38*cv2.resize(G(q,16),(W,H)); L=(z@np.float32([.114,.587,.299]))[...,None]; z=L+(z-L)*1.13; a=np.clip(L/255,0,1); z=z*(1-a*np.float32([.05,.005,-.03]))+np.float32([3.5,1.2,-.5])*(1-a)**3; z=255*np.clip(z/255,0,1.6); x=z/255; z=np.where(x<.75,x,.75+.25*(1-np.exp(-(x-.75)/.25)))*255; return z*VG
def altin(im,t,t0):   # altin yaldiz harf, uzerinden parilti gecer
    o=im.copy(); ys=np.where(im[...,3].max(1)>0)[0]; y0,y1=ys[0],ys[-1]; yy,xx=np.mgrid[0:H,0:W].astype('f4'); v=(yy-y0)/max(y1-y0,1); g=np.interp(v,[0,.30,.50,.56,.80,1],[1.12,.98,.80,1.10,.92,.70]).astype('f4'); s=((t-t0)%2.6)/2.6*2.2-.5; p=np.exp(-((xx/W+.18*v-s)/.06)**2)
    o[...,:3]=np.clip(np.float32([92,182,236])*g[...,None]+p[...,None]*np.float32([150,90,40]),0,255); return o
def _gol(a):
    m=sum(Yaz[a+q][...,3] for q in '1234' if a+q in Yaz)/255; return cv2.resize(cv2.GaussianBlur(cv2.resize(m,(W//4,H//4),interpolation=3),(0,0),6),(W,H))[...,None]
GOL={a:_gol(a) for a in 'agbcdf'}
_y,_x=np.where(Yaz['e1'][...,3]>40); E1=(_x.min(),_x.max(),_y.min(),_y.max())
def yz(z,ad,t,t0,t1=None):
    S=Sahne.__new__(Sahne); S.z=z; c=1-e5((t-t1+.3)/.3) if t1 else 1
    if c>0 and t>t0-.01:   # yazinin arkasinda yumusak golge
        z*=(1-(.72 if ad=='a' else .50)*np.minimum(1,GOL[ad]*1.6)*min(1,max(0,(t-t0)/.6))*c)
    for j in(1,2,3,4):
        if ad+str(j) in Yaz: S.yaz(Yaz,ad+str(j),eo((t-t0-.13*(j-1))/.6),c)
def kare(i):
    t=i/F; K=[0,CE,C1,C2,C3,C4,C5]; j=max(n for n in range(7) if t>=K[n]); z=sahne(j,t)
    if j<6 and t>K[j+1]-.17: q=(t-K[j+1]+.17)/.34; z=z*(1-e5(q))+sahne(j+1,max(t,K[j+1]))*e5(q)
    elif j and t<K[j]+.17: q=(t-K[j]+.17)/.34; z=sahne(j-1,t)*(1-e5(q))+z*e5(q)
    z=toz(z,t,.75*e5((t-.9)/1.2)*(1 if j<6 else 1+.7*e5((t-C5-.8)/.8))); z=renk(z)
    b,s=((.71,.10) if j<4 else (.745,.10)) if j<6 else (.615,.09); z=z*(1-(.72 if j<6 else .84)*e5v((sy-b)/s))[...,None]
    yz(z,'a',t,-3,CE); yz(z,'g',t,CE+.3,C1); yz(z,'b',t,C1+.45,C2); yz(z,'c',t,C2+.45,C3); yz(z,'d',t,C3+.45,C4); yz(z,'f',t,C4+.45,C5)
    if t>C5+.8:
        S=Sahne.__new__(Sahne); S.z=z; g=eo((t-C5-.8)/.7); A2=altin(Yaz['e1'],t,C5+.9); hl=cv2.resize(G(cv2.resize(A2[...,3]/255,(W//6,H//6),interpolation=3),7),(W,H))[...,None]; z+=hl*np.float32([40,95,140])*.55*g; S.yaz({'e1':A2},'e1',g)
        for n,ge in(('e2',.95),('e3',1.15),('e4',1.3),('e5',1.3)): S.yaz(Yaz,n,eo((t-C5-ge)/.6))
        for q,(x,y) in enumerate(((236,1322),(470,1490),(655,1318),(838,1335),(905,1475))): f_=(t*.7+q*.43)%1.9; yildizcik(z,E1[0]+(x-267)/555*(E1[1]-E1[0]),E1[2]+(y-1330)/198*(E1[3]-E1[2]),15,(np.sin(np.pi*f_/.6)**2 if f_<.6 else 0)*.95*g)
    return (z+np.random.default_rng(i).normal(0,1.5,(H,W,1)).astype('f4')).clip(0,255).astype('u1')
if __name__=='__main__': calis('e_sus4',kare,int(SON*F))
