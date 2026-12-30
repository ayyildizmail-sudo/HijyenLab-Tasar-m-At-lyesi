# son.py KARE_KLASORU CIKTI ADIM GEN [kareler] : profil sayfasi + paket katmani + celenk
import cv2,numpy as np,sys,os,subprocess,math
d,cik,AD,G=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); TEK=[int(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 else None
H=G*16//9; q=G/1080; oku=lambda f,w=G,h=H:cv2.resize(cv2.imread(f,-1),(w,h),interpolation=cv2.INTER_AREA).astype('f4')/255
A,AB,KB=[oku(f)[...,:3] for f in('xa.png','xa_bos.png','xk_bos.png')]; d0,d1=[oku(f,int(1800*q),H) for f in('dal0.png','dal1.png')]
_w=int(1800*q); _k=np.clip((_w-np.arange(_w))/(160*q),0,1)[None,:]*np.clip(np.arange(_w)/(160*q),0,1)[None,:]
for _d in(d0,d1): _d[...,3]*=_k
yy,xx=np.mgrid[:H,:G].astype('f4'); X=xx/q; Y=yy/q
T_AC,T_SON,T_DON,SURE=8.82,16.72,18.90,20.25
def yum(t,a,b): u=min(1,max(0,(t-a)/(b-a))); return u*u*(3-2*u)
sys.path.insert(0,'.'); src=open('film_x.py').read(); ns={'np':np}; exec('from bisect import bisect_right\n'+src[src.index('def cr('):src.index("DAL=")].replace('CK=CK0; ',''),ns); exec(src[src.index('HY=['):src.index('KRo=')],ns); HY=ns['HY']; cr=ns['cr']
Wd=int(1800*q)
bl=np.clip((d1[...,:3].max(2)*d1[...,3]-.80)/.20,0,1); n_,lab,st,ce=cv2.connectedComponentsWithStats((bl>.25).astype('u1')); faz=np.random.default_rng(3).random(n_)*6.28
labd=cv2.dilate(lab.astype('f4'),np.ones((max(3,int(9*q)),)*2)).astype('i4'); bk=cv2.GaussianBlur((d1[...,:3]*d1[...,3:])*bl[...,None],(0,0),1*q+.3)
def bulan(im): return sum(cv2.GaussianBlur(cv2.resize(im,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),s*q/4)*w for s,w in((14,1.0),(48,1.5),(150,2.0)))
def daire(b,al,t,ic):  # profil resmi: oynama ve geri gelis
    pass
def kare(f):
    t=f/24; gc=yum(t,T_AC,T_AC+.55)*(1-yum(t,T_SON+.25,T_SON+.7))
    # isik soldan saga yurur
    on=np.clip(((t-T_AC)/.60*1500-X-.35*np.clip(Y-150,0,None)*.6+250)/260,0,1) if t<T_AC+2 else np.ones_like(X)
    if t>T_SON: on=np.full_like(X,1-yum(t,T_SON+.25,T_SON+.7))
    if t<T_AC: on=np.zeros_like(X)
    on=(on*on*(3-2*on))[...,None]
    var=t<.60 or t>=T_DON; ba=(A if var else AB)
    b=ba*(1-on)+KB*on
    if t<.60 or t>=T_DON:   # profil resmi kipirdar / yerine oturur
        if t<.60: u=max(0,t-.12); s=1+.055*math.sin(u*38)*min(1,u*5)+.10*yum(t,.45,.60); an=7*math.sin(u*44)*min(1,u*5)
        else: u=t-T_DON; s=1+.22*math.exp(-6*u)*math.cos(u*20) if u>0 else 1; an=0
        M=cv2.getRotationMatrix2D((136*q,506*q),an,s); g=cv2.warpAffine(A,M,(G,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); m=np.clip((100*s-np.hypot(X-136,Y-506))*q+.5,0,1)[...,None]; b=(b if t>=T_DON or 1 else b)*(1-m)+g*m
    # paketler
    fn=f'{d}/{(f//AD)*AD:04d}.png'; sp=None
    if os.path.exists(fn):
        sp=oku(fn); sp[...,:3]*=sp[...,3:]; g_=fn[:-4]+'_g.png'
        if os.path.exists(g_):
            ga=(.72+.28*gc)*yum(t,.62,.85)*(1-yum(t,18.68,18.86))*cv2.resize(cv2.GaussianBlur(cv2.imread(g_,-1).astype('f4')/255,(0,0),.8),(G,H),interpolation=cv2.INTER_CUBIC).clip(0,1)[...,3:]; sp=np.dstack([sp[...,:3],sp[...,3:]+ga*(1-sp[...,3:])])
    # celenk
    ce=None
    if 3.60<t<T_SON+1.1:
        if t<5.5: uc=cr(t,HY)[0]; dx=min(0,uc-1215); dy=14*math.sin(t*9)*yum(t,3.6,4.2)
        else: u=t-5.5; dx=0; dy=0
        u=t-5.35; 
        if u>0: dy=26*math.exp(-3.2*u)*math.sin(u*12); 
        dy+=2.0*math.sin(t*1.7); cu=max(0,t-T_SON-.12); dy+=-14*math.sin(min(1,cu/.2)*math.pi)*1 if cu<.2 else 0; dy-=2600*max(0,cu-.15)**2
        # sarkma: ortada fazla, uclarda az ; cekilirken arkaya dogru dalga
        kx=np.clip((X-dx+60)/1200,0,1); eg=1-(2*kx-1)**2; W_=np.where(True,dy*(.35+.75*eg),0)+(9*np.sin(X/140-t*11)*(1-yum(t,5.0,5.9)) if t<5.9 else 1.6*np.sin(X/210+t*1.3))
        W_=np.where(W_>0,W_*np.clip(Y/110,0,1),W_)
        mx=(X+360-dx)*q; my=(Y-W_)*q; gu=on[:, :,0]
        def al_(im): return cv2.remap(im,mx.astype('f4'),my.astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0)
        p0=al_(np.dstack([d0[...,:3]*d0[...,3:],d0[...,3]])); tw=(.88+.12*np.sin(t*3.1+faz))[labd]; tw[labd==0]=1; tw=tw[...,None]**np.float32([2.6,1.3,.7])
        p1=al_(np.dstack([d1[...,:3]*d1[...,3:]*tw,d1[...,3]])); ce=p0*(1-on)+p1*on; pb=al_(bk*tw)*on
    def ust(b,p): return b*(1-p[...,3:])+p[...,:3]
    spp=None if sp is None else sp
    if gc>.001 and ce is not None:
        g=cv2.resize(bulan(pb),(G,H),interpolation=cv2.INTER_LINEAR)
        b=b+g*np.float32([.50,.82,1.])*.9
    if t<5.55:
        if ce is not None: b=ust(b,ce)
        if spp is not None: b=ust(b,spp)
    else:
        if spp is not None: b=ust(b,spp)
        if ce is not None: b=ust(b,ce)
    if gc>.001 and ce is not None: b=b+g*np.float32([.55,.82,1.])*.32
    return (b.clip(0,1)*255+.5).astype('u1')[int(60*q):int(60*q)+int(1350*q)]
if TEK:
    for f in TEK: cv2.imwrite(f'{cik}_{f:04d}.png',kare(f))
else:
    from multiprocessing import Pool
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{G}x{int(1350*q)}','-r','24','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-crf','15' if G>900 else '20','-preset','slow' if G>900 else 'fast','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',cik],stdin=subprocess.PIPE)
    cv2.setNumThreads(1)
    with Pool(3) as P:
        for k in P.imap(kare,range(int(SURE*24)),chunksize=4): p.stdin.write(k.tobytes())
    p.stdin.close(); p.wait()
