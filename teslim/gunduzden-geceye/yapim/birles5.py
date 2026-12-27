import os,sys,math
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,bpy
from zaman4 import *
d,cik=sys.argv[1],sys.argv[2]; KA=eval(sys.argv[3]); os.makedirs(cik,exist_ok=True)
def L(a):
    i=bpy.data.images.load(f'{os.getcwd()}/{d}/{a}.exr'); w,h=i.size; b=np.empty(w*h*4,'f4'); i.pixels.foreach_get(b); bpy.data.images.remove(i); return np.nan_to_num(b.reshape(h,w,4)[::-1,:,:3],nan=30,posinf=30,neginf=0).clip(0,30)
lin=lambda h:np.float32([((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(1,3,5)])
sa,ak,ge,ay,us=[L(x) for x in('gok_sabah','gok_aksam','gok_gece','ay','ust')]; M=[L(f'mum{j}') for j in range(len(ALEVLER))]
AL=[L(f'al{j}') for j in range(21)]; ah,aw=AL[0].shape[:2]; fy=np.minimum(np.arange(ah)[::-1]/40,1); fx=np.minimum(np.arange(aw)/40,1); FE=np.float32(np.outer(fy,fx))[...,None]
H0,W0=sa.shape[:2]
KH=cv2.GaussianBlur(np.clip((1-np.sqrt(((np.mgrid[:H0,:W0][1].astype('f4')-272)/147)**2+((np.mgrid[:H0,:W0][0].astype('f4')-541)/86)**2))*25,0,1),(0,0),1.5)
KG=cv2.GaussianBlur(np.clip((1.05+.06*np.clip((np.mgrid[:H0,:W0][0].astype('f4')-541)/50,0,1)-np.sqrt(((np.mgrid[:H0,:W0][1].astype('f4')-272)/147)**2+((np.mgrid[:H0,:W0][0].astype('f4')-541)/86)**2))*25,0,1),(0,0),1.)
def eskikahve(a,ad):
    # kahve yuzeyinin koyu tonu onceki gecisten
    global d; d_=d; d='p4'; b=L(ad); d=d_; k=KH[...,None]; return a*(1-k)+b*k
sa,ak,ge=eskikahve(sa,'gok_sabah'),eskikahve(ak,'gok_aksam'),eskikahve(ge,'gok_gece')
gsa,gak,gge=sa*np.float32([.98,1,1.03])*.28,ak*np.float32([1.,.94,.88])*.30,ge*np.float32([.75,.78,.82])*.11
gece=ay*.05*lin('#9db4ff')+us*lin('#ffeacf'); mr=lin('#ffcf9f'); H,W=sa.shape[:2]
S=bpy.context.scene; v=S.view_settings; v.view_transform='AgX'; v.look='AgX - Medium High Contrast'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'
I=bpy.data.images.new('k',W,H,alpha=False,float_buffer=True); I.colorspace_settings.name='Linear Rec.709'; px=np.ones((H,W,4),'f4')
_y,_x=np.mgrid[:H,:W].astype('f4'); _d=np.sqrt(((_x-541)/401)**2+((_y-1106)/300)**2); _e=np.sqrt(((_x-279)/250)**2+((_y-656)/187)**2); TM=np.maximum(np.clip((1-_d)*80,0,1),np.clip((1-_e)*50,0,1)); TB=np.maximum(cv2.GaussianBlur(TM,(0,0),7),1e-3)
def tabak(g):
    # tabaktaki gunes yansimasi: benekler yumusar, parlaklik beyaza patlamaz
    l=g.max(2); c0=.20; fz=np.clip(l-c0,0,4)*TM; fz=np.where(TM>0,cv2.GaussianBlur(np.minimum(fz,.5),(0,0),7)/TB,0); yeni=np.minimum(l,c0)+.10*(1-np.exp(-fz/.16))
    return g*(1-TM[...,None])+(g/np.maximum(l,1e-4)[...,None]*yeni[...,None])*TM[...,None]
KM=np.zeros((H,W),'u1'); cv2.ellipse(KM,(199,1667),(24,10),-4,0,360,255,-1); KS=cv2.GaussianBlur(KM.astype('f4')/255,(0,0),2)[...,None]
def kose(f):
    a=f[1610:1730,130:290].copy(); l=a.max(2); km=KM[1610:1730,130:290]>0; w=((l>.62*np.percentile(l,85))&~km).astype('f4')
    r=cv2.GaussianBlur(a*w[...,None],(0,0),7)/np.maximum(cv2.GaussianBlur(w,(0,0),7),1e-3)[...,None]; k=KS[1610:1730,130:290]; f[1610:1730,130:290]=a*(1-k)+r*k; return f
KA0,KA1=52,100; _kt={}
def kahve(g,n):
    # gunes kahve yuzeyinde caktigi kisa arada (52-100) kahve, iki ucundaki temiz karelerden yumusak gecer
    if not KA0<n<KA1: return g
    for q in(KA0,KA1):
        if q not in _kt: _kt[q]=L(f'g{q:04d}')
    w=ss(n,KA0,KA1); k=KG[...,None]; return g*(1-k)+(_kt[KA0]*(1-w)+_kt[KA1]*w)*k
def tit(t): return .55*math.sin(t*7.3)+.3*math.sin(t*12.1+1)+.15*math.sin(t*19.7+2)
for n in KA:
    t=n/30; k=ss(t,1.2,4.9); g=ss(t,5.0,7.0); f=gsa*(1-k)+gak*k; f=f*(1-g)+gge*g
    gs=(1-ss(t,5.2,6.75))
    if gs>0 and n<=GUN_SON: r=lin('#ffeed8')*(1-k)+lin('#ffb478')*k; r=r*(1-ss(t,5,6.6))+lin('#ff9258')*ss(t,5,6.6); f=f+kahve(tabak(L(f'g{n:04d}')),n)*r*(3.9*(1-k)+3.6*k)*gs*min(1,math.sin(math.radians(28))/math.sin(math.radians(max(5,gunes(t)[1]))))**.75
    f=f+gece*g
    m=ss(t,6.35,7.35)
    if m>0:
        x=(tit(t)+1)/2*(len(M)-1); i=min(int(x),len(M)-2); w=x-i; ml=M[i]*(1-w)+M[i+1]*w
        q=x*5; c=min(int(q),19); u=q-c; al=AL[c]*(1-u)+AL[c+1]*u; ml[:ah,760:760+aw]=ml[:ah,760:760+aw]*(1-FE)+al*FE
        # alev: kati parlak yuzey yerine yumusak, asagidan yukari isinan isik
        e=ml.max(2); e[330:]=0; e[:,:760]=0; fm=np.clip((e-1.6)/.8,0,1); 
        gn=(fm>.5).sum(1); q0=np.where(gn>0)[0].min(); tp=q0+int(gn[q0:q0+75].argmax()); by=tp+int(gn[tp:tp+45].argmin())   # alevin mumla birlestigi bogum
        xb=int(np.where(fm[by]>.5)[0].mean()) if gn[by] else int(np.where(fm[tp]>.5)[0].mean())
        fm[by+1:]=0; bal=np.where(np.arange(H)>by,1,0)[:,None]*(e>.35); ml=np.where(bal[...,None]>0,ml/np.maximum(e,1e-3)[...,None]*(.35+.45*(1-np.exp(-(e-.35)/1.2)))[...,None],ml)
        fit=np.zeros((H,W),'f4'); cv2.line(fit,(xb,by+7),(xb+1,by-15),1.,3,cv2.LINE_AA); fit=cv2.GaussianBlur(fit,(0,0),1.3)
        ys=np.where((fm>.5).any(1))[0]; y0,y1=ys.min(),ys.max(); h_=(np.arange(H)-y0)/(y1-y0); ml=ml*(1-cv2.GaussianBlur(cv2.dilate(fm,np.ones((5,5),'u1')),(0,0),1.2)[...,None])
        co=cv2.GaussianBlur(fm,(0,0),2.2); ic=cv2.GaussianBlur(cv2.erode(fm,np.ones((9,9),'u1')),(0,0),4.5); bo=np.interp(h_,[0,.25,.62,.85,1],[.55,1,1.05,.55,.18])[:,None]
        al_=(co**1.3*.9*bo)[...,None]*np.float32([1,.40,.07])+(ic*3.4*bo)[...,None]*np.float32([1,.70,.26])+(cv2.GaussianBlur(fm,(0,0),26)*.16+cv2.GaussianBlur(fm,(0,0),70)*.16)[...,None]*np.float32([1,.5,.17])
        ml=ml*(1-.8*fit[...,None]); al_=al_*(1-.72*fit[...,None])
        f=f+al_*m*(1+.06*tit(t*1.1+1))
        f=f+ml*mr*m*(1+.05*tit(t*.9+3))
    f=kose(np.float32(f))
    ex=(.56*(1-k)+.3*k)*(1-g)+.72*g; z=1+.035*t/SURE
    px[...,:3]=(f*2**ex)[::-1]
    if z>1: A=cv2.getRotationMatrix2D((W/2,H*.44),0,z); px[...,:3]=np.expm1(cv2.warpAffine(np.log1p(px[::-1,:,:3]*8),A,(W,H),flags=cv2.INTER_CUBIC,borderMode=1).clip(0))[::-1]/8
    I.pixels.foreach_set(px.ravel()); I.update(); I.save_render(f'{os.getcwd()}/{cik}/{n:04d}.png',scene=S)

    # fotograf izi: isik yayilmasi, kose kararmasi, kumlanma
    p=f'{cik}/{n:04d}.png'; a=cv2.imread(p)[...,:3].astype('f4'); a+=cv2.GaussianBlur(np.clip(a-215,0,None),(0,0),14)*.35
    yy,xx=np.mgrid[:H,:W]; a*=(1-.2*((xx/W-.5)**2+(yy/H-.5)**2))[...,None]; gr=cv2.GaussianBlur(np.random.default_rng(n).normal(size=(H,W)).astype('f4'),(0,0),.8)*2.6; a+=(gr*(1.1-a.mean(2)/320))[...,None]
    cv2.imwrite(p,np.clip(a,0,255).astype('u1'))
