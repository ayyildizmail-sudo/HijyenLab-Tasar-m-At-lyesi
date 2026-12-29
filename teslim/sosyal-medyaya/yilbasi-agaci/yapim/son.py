# son.py : kareleri tam boya getirir, kivilcim + parilti + renk + yazi
import cv2,numpy as np,os,sys,bisect
S='/tmp/claude-0/s/063606834060/scratchpad/agac/'; W,H=1080,1920; FPS=24; SURE=28.0; SON=636; V=np.load(S+'veri.npz'); KK,II=V['K'],V['I']
def yum(t,a,b): u=min(1,max(0,(t-a)/(b-a))); return u*u*(3-2*u)
YZ={k:cv2.imread(S+f'yz/{k}.png',-1).astype('f4')/255 for k in 'abcdef'}
XX_=os.environ.get('X')=='1'
if XX_:
    for k,d in dict(a=-105,b=-105,c=-105,d=-105,e=35,f=-70).items(): YZ[k]=np.roll(YZ[k],d,0)
    YZ['e']=cv2.warpAffine(np.roll(YZ['e'],-35,0),np.float32([[.72,0,540*.28],[0,.72,192-215*.72]]),(W,H),flags=cv2.INTER_AREA)
GOL={k:cv2.GaussianBlur(v[...,3],(0,0),14) for k,v in YZ.items()}
ZAM={'a':(.15,4.0),'b':(5.7,8.6),'c':(10.1,13.0),'d':(14.5,17.0),'e':(21.75,99),'f':(24.1,99)}
VAR=sorted(int(x[:4]) for x in os.listdir(S+'k') if x.endswith('.png') and os.path.getsize(S+'k/'+x)>0)
def oku(f): return cv2.imread(S+f'k/{f:04d}.png')
DIS=None; YY,XX=np.mgrid[0:H,0:W].astype('f4')
def taban(f):
    global DIS
    f=min(f,SON); i=bisect.bisect_left(VAR,f)
    if i<len(VAR) and VAR[i]==f: g=oku(f).astype('f4')
    elif i==0 or i==len(VAR): g=oku(VAR[min(i,len(VAR)-1)]).astype('f4')
    else:
        a,b=VAR[i-1],VAR[i]; u=(f-a)/(b-a); A,B=oku(a),oku(b)
        if b-a>4: g=(A if u<.5 else B).astype('f4')
        else:
            if DIS is None: DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
            ga,gb=[cv2.cvtColor(x,cv2.COLOR_BGR2GRAY) for x in(A,B)]; fl=DIS.calc(ga,gb,None); h,w=ga.shape; y,x=np.mgrid[0:h,0:w].astype('f4'); bl=DIS.calc(gb,ga,None)
            p=cv2.remap(A,x-fl[...,0]*u,y-fl[...,1]*u,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype('f4'); q=cv2.remap(B,x-bl[...,0]*(1-u),y-bl[...,1]*(1-u),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype('f4'); g=p*(1-u)+q*u
    g=cv2.resize(g.clip(0,255),(W,H),interpolation=cv2.INTER_LANCZOS4); b=cv2.GaussianBlur(g,(0,0),1.3); return (g+.55*(g-b)).clip(0,255)
def nokta(im,x,y,r,c,g):   # yumusak parlak benek
    R=int(r*4+2); x0,x1,y0,y1=max(0,int(x)-R),min(W,int(x)+R+1),max(0,int(y)-R),min(H,int(y)+R+1)
    if x0>=x1 or y0>=y1: return
    d=((XX[y0:y1,x0:x1]-x)**2+(YY[y0:y1,x0:x1]-y)**2)/(r*r); im[y0:y1,x0:x1]+=(np.exp(-d*1.4)*g)[...,None]*c
AL=np.array([.28,.62,1.],'f4'); BE=np.array([.75,.93,1.],'f4'); rg=np.random.default_rng(5); TN=rg.random((170,3))
def bitir(f):
    t=f/FPS; g=(taban(f)/255.)**2.2
    P=np.zeros_like(g); fi=min(f,SON-1)
    if t<18.82:
        x,y,z=KK[fi]; 
        if z>0:
            tt=.88+.12*np.sin(t*31)*np.sin(t*17); X,Y=x*W,y*H; nokta(P,X,Y,8.5,BE,4*tt); nokta(P,X,Y,26,AL,1.1*tt); nokta(P,X,Y,95,AL,.20*tt)
            for a in(0,1): # ince isin
                if a: d=abs(XX-X)/75+abs(YY-Y)/2.0
                else: d=abs(YY-Y)/75+abs(XX-X)/2.0
                P+=(np.exp(-d)*1.1*tt)[...,None]*BE
    for i in np.nonzero(II[fi,:,3]>0)[0]:
        x,y,r,_=II[fi,i]
        if -.05<x<1.05 and -.05<y<1.05: rr=1.1+r*2600; pr=.35+.65*abs(np.sin(t*(9+14*TN[i,0])+TN[i,1]*6)); nokta(P,x*W,y*H,rr,AL*(1-TN[i,2]*.4)+BE*TN[i,2]*.4,1.7*pr*min(1,r*1800+.25))
    if t>18.6:   # yildiz isini
        q=t-18.78; X,Y=yildiz(t); gu=yum(t,18.65,18.82)*(.34+2.6*np.exp(-max(0,q)/.38))*(1-.55*yum(t,21,23)); ol=np.interp(t,[18.8,23],[1,.42])
        nokta(P,X,Y,150*ol,AL,.22*gu); 
        for a in range(4):
            th=a*np.pi/4; u=(XX-X)*np.cos(th)+(YY-Y)*np.sin(th); v=-(XX-X)*np.sin(th)+(YY-Y)*np.cos(th); P+=(np.exp(-abs(u)/((230 if a%2==0 else 110)*ol)-abs(v)/(3.2*ol+.6))*.75*gu)[...,None]*BE
    for k_ in 'abcd':
        a,b=ZAM[k_]; o=yum(t,a,a+.6)*(1-yum(t,b,b+.35)); al_=np.exp(-((YY-(1305 if XX_ else 1410))/200.)**2)*o if o>0 else 0; g=g*(1-.80*al_[...,None]) if o>0 else g
    ham=g+P; k=np.clip(ham-.62,0,3); k4=cv2.resize(k,(W//4,H//4),interpolation=cv2.INTER_AREA); hal=sum(w*cv2.GaussianBlur(k4,(0,0),s) for s,w in((2.2,.55),(7,.40),(22,.30))); hal=cv2.resize(hal,(W,H)); hal*=np.array([.45,.75,1.],'f4'); ham=ham*1.42+hal*1.1
    ham=np.where(ham<.6,ham,.6+.4*(1-np.exp(-(ham-.6)/.4))); g=ham.clip(0,1)**(1/2.2); ly=g.mean(2,keepdims=True); g=ly+(g-ly)*1.10
    kr=yum(t,23.7,24.5)
    if kr>0: gg=cv2.resize(cv2.GaussianBlur(cv2.resize(g.astype('f4'),(W//2,H//2)),(0,0),.4+7*kr),(W,H)); g=gg*(1-.36*kr)
    r=np.hypot((XX-W/2)/W,(YY-H/2)/H*1.0); g=g*(1-.42*np.clip(r-.30,0,1)**1.3*1.6)[...,None]
    alt=np.exp(-((YY-1410)/210.)**2)
    if XX_ and t>20.6:
        u=yum(t,20.6,22.7); sc=1-.20*u; y0=170+42*u; M=np.float32([[sc,0,540*(1-sc)],[0,sc,170-y0*sc]]); g=cv2.warpAffine(g.astype('f4'),M,(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT); kn=540*(1-sc)
        if kn>2: bl=cv2.GaussianBlur(cv2.resize(g,(W//4,H//4)),(0,0),7); bl=cv2.resize(bl,(W,H)); m=np.clip((np.minimum(XX,W-1-XX)-kn)/(kn*.6+1),0,1)[...,None]; g=g*m+bl*(1-m)
    for k_,(a,b) in ZAM.items():
        if a<=t<=b+.4:
            w=yum(t,a,a+.95) if k_!='a' or t>.0 else 0; o=1-yum(t,b,b+.35); sn=-160+w*1500; m=np.clip((sn-XX)/170,0,1)*o; y=YZ[k_]
            g=g*(1-.55*GOL[k_]*m)[...,None]; al=(y[...,3]*m)[...,None]; ren=y[...,:3]; pr=(np.exp(-((XX-sn+60)/70)**2)*y[...,3]*(0<w<1))[...,None]*np.array([.35,.7,1.])*.9; g=g*(1-al)+ren*al+pr
    g=g+(rg.normal(0,.006,(H,W,1)).astype('f4')); return (g.clip(0,1)*255+.5).astype('u1')
def yildiz(t):   # yildizin ekrandaki yeri (KV 18.75 sonrasi yildizda durur)
    x,y,_=KK[min(int(round(t*FPS)),SON-1)]; return x*W,y*H
if __name__=='__main__':
    if ',' in sys.argv[1] or sys.argv[1].isdigit():
        for f in map(int,sys.argv[1].split(',')): cv2.imwrite(f'/dev/shm/ag/s_{f:04d}.png',bitir(f)[170:1520] if XX_ else bitir(f))
    else:
        a,b=map(int,sys.argv[1].split(':')); 
        for f in range(a,b): g=bitir(f); cv2.imwrite(f"/dev/shm/ag/{'fx' if XX_ else 'f'}/{f:04d}.jpg",g[170:1520] if XX_ else g,[1,97])
