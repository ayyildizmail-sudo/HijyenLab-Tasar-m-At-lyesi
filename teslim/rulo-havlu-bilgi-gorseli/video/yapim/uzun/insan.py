"""Insanli filmler. 1080x1920, 24 fps. python3 insan.py AD bas adim | AD kare,kare"""
import sys,os; AD=sys.argv.pop(1); OT={'yol':'hilton','sicak':'hyatt','un':'marriott','dilim':'marriott'}[AD]; os.environ['AD']='hyatt' if AD=='dilim' else OT; KT=AD in('sicak','dilim')
_c=os.getcwd()
if AD=='yol': _s=sys.argv; sys.argv=['gun.py',',']; exec(open('gun.py').read().replace("calis('gun',kare,N)","")); sys.argv=_s
elif KT: os.chdir('../post'); sys.path.insert(0,'.'); sys.path.append(_c); import film; os.chdir(_c)
from motor import *
F=24; UST=570; PH=H-UST; Y=yazilar(AD)
# (klip, bas sn, sure, merkez x bas, merkez x son, yazi)
FILM={'yol':dict(z=(44,66,140),c1=[('yolcu23',4.6,2.8,900,900,'a'),('yolcu13',4.0,2.4,1080,1080,'b'),('yolcu1',.6,3.0,800,860,'c')],u=6.2,c2=[('yolcu0',4.5,2.9,930,930,'e'),('yolcu2',3.6,2.6,1000,1140,'f')]),
 'sicak':dict(z=(112,98,20),c1=[('sahil45',0,2.5,850,1000,'a'),('sahil42',17.5,2.6,860,860,'b')],u=6.4,c2=[('sahil46',4.6,2.2,900,900,'e'),('sahil43',1.0,2.8,900,980,'f')]),
 'dilim':dict(z=(92,170,222),c1=[('ye27',.9,2.6,820,800,'a'),('ye30',.15,2.8,1040,1060,'b'),('ye27',4.5,2.8,860,660,'c')],u=6.6,c2=[('ye101',2.6,3.0,800,700,'e')]),
 'un':dict(z=(196,220,236),c1=[('sofra43',.4,2.6,900,900,'a'),('sofra42',3.0,2.3,900,900,'b'),('sofra44',2.75,2.6,900,900,'c')],u=5.4,c2=[('sofra43',4.6,2.6,900,900,'e')])}[AD]
t=0; SH=[]
for g in('c1','c2'):
    for s in FILM[g]: SH.append((t,)+s); t+=s[2]
    if g=='c1': U0=t; t+=FILM['u']; U1=t
E0=t; N=int(round((t+4.0)*F)); _cap={}
def klip(ad,n):
    c,k,im=_cap.get(ad,(None,-1,None))
    if c is None or n<k: c=cv2.VideoCapture(f'klip/{ad}.mp4'); k=-1
    while k<n:
        ok=c.grab(); 
        if not ok: break
        k+=1
    ok,a=c.retrieve(); im=a if ok else im; _cap[ad]=(c,k,im); return im
def foto(t):
    s=[s for s in SH if s[0]<=t+1e-6][-1]; u=(t-s[0]); fps=25 if s[1].startswith('sofra') else 30 if s[1] in('ye27','ye30') else 24; a=klip(s[1],int(round((s[2])*fps+min(u,s[3]+.7)*24))).astype('f4')/255
    p=kl(u/s[3]); z=1+.035*p; w=864/z; h=1080/z; cx=s[4]+(s[5]-s[4])*e5(p); M=np.float32([[1080/w,0,540-cx*1080/w],[0,PH/h,PH/2-540*PH/h]]); a=cv2.warpAffine(a,M,(W,PH),flags=cv2.INTER_CUBIC,borderMode=1).clip(0,1)
    b=a+.35*(a-G(a,1.6)); lo,hi,gm,sat={'yol':(.045,.93,.90,1.22),'sicak':(.02,.97,1.,1.10),'un':(.02,.98,1.,1.06),'dilim':(.01,.95,.88,1.08)}[AD]; b=((b-lo)/(hi-lo)).clip(0,1)**gm; b=b*b*(3-2*b)*.35+b*.65; g=b.mean(2,keepdims=True); b=g+(b-g)*sat
    if s[1]=='ye101': b=(b*1.0).clip(0,1)**.72*np.float32([.93,1,1.07])
    if AD=='yol': b*=np.float32([.95,1.,1.05])
    return (b*255).clip(0,255)
P=lambda n,w:Parca('../otel/'+(n or 'katli_20x25')+f'_{OT}.png',w)
if AD=='yol': C=44.; pk=P('rulo_25x30',17*C)
if AD=='sicak': C=film.K and 40.; pk=P('katli_20x25',13.7*36)
if AD=='dilim': pk=P('',13.7*34)
if AD=='un': C=46.; pk=P('mendil_7x12',12*C); a7=cv2.imread('../k7/mendil7_acik.png',-1).astype('f4')
pe=P({'yol':'rulo_25x30','sicak':'katli_20x25','un':'mendil_7x12','dilim':''}[AD],760)
def urun(S,t,x):
    """t: urun sahnesi zamani; x: asagi kayma"""
    g=(t-.35)/.55; q=e5((t-1.75)/.9)
    if AD=='yol' and q>0:
        r=rulo(e5((t-2.6)/2.0)); S.koy(Parca(r,(12.1*C)*r.shape[1]/T.shape[1]),30,390+(3-390)*q+x,2.5*q-6*(1-q),0,yuk=6)
    if KT and q>0:
        px,pu,pd=e5((t-2.6)/.8),e5((t-3.2)/1.0),e5((t-3.7)/1.0); o,zz=film.havlu(px,pu,pd); hz=float(np.percentile(zz[o[...,3]>120],90)) if px*pu*pd<1 else 0; S.koy(Parca(o,o.shape[1]*film.K,False),125*(1-q),130*(1-q)+20*q+x,0,0,yuk=3+hz*.10)
    if AD=='un' and q>0:   # katli baslar, once yana sonra boya acilir
        fx,fy=.5+.5*e5((t-2.45)/.75),1/3+2/3*e5((t-3.0)/.95); h,w=a7.shape[:2]; m=a7[int(h*(1-fy)/2):int(h*(1+fy)/2),int(w*(1-fx)/2):int(w*(1+fx)/2)].copy()
        d=lambda n,f:1-.16*np.sin(np.pi*f)*np.abs(np.linspace(-1,1,n))**3 if f<1 else np.ones(n)
        m[...,:3]*=(d(m.shape[1],(fx-.5)*2)[None]*d(m.shape[0],(fy-1/3)*1.5)[:,None])[...,None]; S.koy(Parca(m,16*C*fx),0,60-70*q+x,-6+9*q,0,yuk=3+14*np.sin(np.pi*kl((t-2.45)/1.5)))
    if g>0: S.koy(pk,{'yol':-40,'sicak':110,'un':-90,'dilim':-120}[AD]*q,60+{'yol':490,'sicak':500,'un':400,'dilim':490}[AD]*q+x,-6+(1-eb(g,1.7))*-34+(0 if AD=='yol' else 14 if AD=='sicak' else -4 if AD=='dilim' else -3)*q,260*(1-e5(g)),olc=1+(.6*(1-q) if AD=='dilim' else 0),yuk=12)
def kare(i):
    t=i/F; S=Sahne(FILM['z'],0,0,1.); al=1.  # al: goruntu paneli gorunen oran
    if t>=U0: al=1-e5((t-U0)/.6)
    if t>=U1-.55: al=max(al if t<U1-.55 else 0,e5((t-(U1-.55))/.6))
    if t>=E0: al=1-e5((t-E0)/.6)
    if U0<=t<U1+.1: urun(S,t-U0,1500*e5((t-(U1-.55))/.6))
    if t>=E0:
        g=(t-E0-.5)/.6
        if g>0: S.koy(pe,0,20,-4+(1-eb(g,1.7))*-32,260*(1-e5(g)),yuk=13)
    rk=None
    def yz(k,a,b):
        c=1-e5((t-b+.3)/.3)
        for j in(1,2,3):
            if k+str(j) in Y: S.yaz(Y,k+str(j),eo((t-a-.12-.16*(j-1)-.1*(j==3))/.6),c,rk)
    for s in SH: yz(s[6],s[0],s[0]+s[3])
    yz('d',U0+.35,U1-.25); yz('g',E0+.4,1e3)
    if al>.002:
        ft=min(max(t,0),E0+.6) if t>=E0 else (U1 if U1-.55<=t<U1 else min(t,U0+.6) if t<U1-.55 else t)
        if t>=E0: ft=E0-.01+ (t-E0)
        if U0<=t<U1-.55: ft=t
        sh=[s for s in SH if s[0]<=ft+1e-6][-1]
        a=foto(ft) if not(U1-.55<=t<U1) else foto(U1); y=int(round(H-PH*al)); k=np.exp(-np.arange(60,0,-1)/16.)*.30*al; y0=max(y-60,0); S.z[y0:y]*=(1-k[60-(y-y0):])[:,None,None]; S.z[y:]=a[:H-y]
    return S.son(i)
print(AD,N,round(N/F,1),[round(s[0],1) for s in SH],U0,U1,E0) if len(sys.argv)<3 or sys.argv[2]=='0' else 0
if __name__=='__main__': calis('insan/'+AD,kare,N)
