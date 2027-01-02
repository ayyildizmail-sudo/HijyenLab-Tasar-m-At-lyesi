import cv2,numpy as np,json
S='/tmp/claude-0/s/063606834060/scratchpad/'; G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
im=cv2.imread(S+'hsh/ref/gercek.png')[:,:,:3]
# --- arka yuz: gercek fotograftan
x0,y0=50,430; a=cv2.resize(im[y0:850,x0:1150],None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
P=[[79,466],[137,464],[250,476],[380,488],[600,497],[890,494],[1048,459],[1098,466],[1112,640],[1114,822],[1040,820],[1000,800],[740,786],[400,786],[230,790],[152,802],[136,816],[80,815]]
P=((np.array(P)-[x0,y0])*2).astype('i4'); m=np.full(a.shape[:2],cv2.GC_PR_BGD,'u1'); q=np.zeros_like(m); cv2.fillPoly(q,[P],1); m[q==1]=cv2.GC_PR_FGD; m[cv2.erode(q,np.ones((31,31)))==1]=cv2.GC_FGD; m[cv2.dilate(q,np.ones((31,31)))==0]=cv2.GC_BGD
cv2.grabCut(a,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK); f=((m==1)|(m==3)).astype('u1'); n,l,st,_=cv2.connectedComponentsWithStats(f); f=(l==1+np.argmax(st[1:,4])).astype('u1'); f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((15,15)))
y,x=np.where(f); b=a[y.min():y.max()+1,x.min():x.max()+1]; fb=f[y.min():y.max()+1,x.min():x.max()+1]
# --- on yuz
o=cv2.imread(S+'hsh/ref/paket_hsh.png',-1); fa=(o[...,3]>127).astype('u1'); H,W=fa.shape
def sinir(f):
    h,w=f.shape; t=np.zeros(w,'f4'); d=np.zeros(w,'f4')
    for i in range(w):
        k=np.where(f[:,i])[0]; t[i],d[i]=(k[0],k[-1]) if len(k) else (h*.5,h*.5)
    return t,d
ta,da=sinir(fa); tb,db=sinir(fb); wb=fb.shape[1]
# arka doku: paket uzun ekseninde cevrilince silueti alt-ust yer degistirir
xx,yy=np.meshgrid(np.arange(W,dtype='f4'),np.arange(H,dtype='f4')); ta2,da2=H-1-da,H-1-ta
sm=lambda v:cv2.GaussianBlur(v.reshape(1,-1),(0,0),30).ravel()
sx=xx*(wb-1)/(W-1); i=np.clip(sx.astype(int),0,wb-1); v=(yy-sm(ta2)[xx.astype(int)])/(sm(da2)-sm(ta2)+1)[xx.astype(int)]; v=np.clip(v,.012,.988); sy=sm(tb)[i]+v*(sm(db)-sm(tb))[i]
B=cv2.remap(b,sx,sy.astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype('f4'); A=o[...,:3].astype('f4')
def notr(c): g=c.mean(2,keepdims=True); return g+(c-g)*.3
def duz(c,al,w,k,hedef):   # buyuk isik farkini azalt, kirisik ve sedef kalsin
    L=c.mean(2); lo=(G(L*w,70)+1e-3)/(G(w,70)+1e-3); return c/(lo[...,None]**k)*hedef
def disari(c,al):           # kenar rengini disari tasi
    ic=cv2.erode((al>0).astype('u1'),np.ones((9,9))).astype('f4')[...,None]; return c*ic+(G(c*ic,6)+1e-4)/(G(ic,6)+1e-4)[...,None]*(1-ic)
def bosalt(c,m):            # baskiyi film renginden doldur
    M=cv2.dilate(m,np.ones((21,21))).astype('f4'); k=(1-M)[...,None]; a=(G(c*k,16)+.02*G(c*k,60))/(G(1-M,16)+.02*G(1-M,60)+1e-4)[...,None]; w=G(cv2.dilate(m,np.ones((15,15))).astype('f4'),3)[...,None]; w=np.maximum(w,G(m.astype('f4'),1)[...,None]).clip(0,1); return c*(1-w)+(a+np.random.default_rng(1).normal(0,.8,c.shape[:2])[...,None])*w
al=o[...,3].astype('f4')/255; alB=al[::-1]
out={}
for ad,c,al_ in(('on',notr(A),al),('arka',notr(B),alB)):
    L=c.mean(2); bas=((G(L,30)-L)>34).astype('u1')*(al_>.9)
    if ad=='on': bas[:,:int(.11*W)]=0; bas[:,int(.86*W):]=0; bas[:int(.13*H)]=0; bas[int(.80*H):]=0
    else:
        kn=(L<135).astype('u1'); kn[:,int(.05*W):int(.95*W)]=0; c=cv2.inpaint(c.clip(0,255).astype('u1'),cv2.dilate(kn,np.ones((7,7))),5,cv2.INPAINT_TELEA).astype('f4'); bas=((G(L,30)-L)>26).astype('u1'); bas[:int(.11*H)]=0; bas[int(.245*H):]=0; bas[:,:int(.27*W)]=0; bas[:,int(.69*W):]=0
    w=((al_>.9)*(1-cv2.dilate(bas,np.ones((9,9))))).astype('f4')
    c=disari(c,al_); bo=bosalt(c,bas); bo=bo
    Lb=bo.mean(2); wa=(al_>.9).astype('f4'); lo=(G(Lb*wa,70)+1e-3)/(G(wa,70)+1e-3); kat=218/(lo[...,None]**.62*200**.38)
    c=c*kat; bo=bo*kat; print(ad,np.percentile(bo[al_>.95].mean(1),[3,50,97]))
    for n,d in((ad+'_baskili',c),(ad+'_bos',bo)): cv2.imwrite(f'site/img/{n}.jpg',cv2.resize(d.clip(0,255).astype('u1'),(2048,734),interpolation=cv2.INTER_AREA),[1,90])
    Lb=bo.mean(2)/255; h=(G(Lb,1.6)-G(Lb,26))*G((al_>.95).astype('f4'),4); h=G(h,1.2)*np.clip(1,0,1); h=h.astype("f4"); gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8; k=16.; N=np.dstack([-gx*k,gy*k,np.ones_like(gx)]); N/=np.linalg.norm(N,axis=2,keepdims=True); cv2.imwrite(f'site/img/{ad}_normal.jpg',cv2.resize(((N*.5+.5)*255)[...,::-1].astype('u1'),(1536,550),interpolation=cv2.INTER_AREA),[1,92])
cv2.imwrite('site/img/alfa.png',cv2.resize((al*255).astype('u1'),(2048,734),interpolation=cv2.INTER_AREA))
# orgu siluete oturur: iki yarinin kenari ayni noktada birlesir, arada aralik kalmaz
nx,ny=220,48; X=np.linspace(0,W-1,nx+1); s2=lambda v:cv2.GaussianBlur(v.reshape(1,-1),(0,0),5,borderType=cv2.BORDER_REPLICATE).ravel()
ok=np.arange(W); ic=(da-ta)>.55*H; T_=s2(np.interp(ok,ok[ic],ta[ic])); D_=s2(np.interp(ok,ok[ic],da[ic])); r=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1)); R=[]
for x in X:
    u=x/W; uc=float(r((u-.075)/.17)*r((.925-u)/.17)); R.append(dict(ust=round(float(np.interp(x,ok,T_))/H,4),alt=round(float(np.interp(x,ok,D_))/H,4),z=round(uc,4)))
al2=(al*255).copy()
for x in range(int(.05*W),int(.94*W)): al2[max(0,int(T_[x])-5):int(D_[x])+6,x]=255
cv2.imwrite('site/img/alfa.png',cv2.resize(al2.astype('u1'),(2048,734),interpolation=cv2.INTER_AREA))
open('site/govde.json','w').write(json.dumps(R).replace('}, ','},\n'))
cv2.imwrite('c.png',np.vstack([cv2.resize(cv2.imread(f'site/img/{n}.jpg'),(1100,394)) for n in('on_bos','arka_baskili','arka_bos','on_normal')]))
