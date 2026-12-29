# ates kusu: parcacik iskeleti. Birim: genis kare genisligi=1, y yukari (0 alt, 1.778 ust), d derinlik (+ kameraya)
import numpy as np,cv2
K='/tmp/claude-0/s/063606834060/scratchpad/kn/'
def yum(t,a,b): u=np.clip((t-a)/(b-a),0,1); return u*u*(3-2*u)
def ar(t,*P):
    T=[p[0] for p in P]; V=[p[1] for p in P]; i=int(np.clip(np.searchsorted(T,t)-1,0,len(T)-2)); return V[i]+(V[i+1]-V[i])*yum(t,T[i],T[i+1])
def bez(p,u): a,b,c,d=[np.asarray(x,'f8') for x in p]; u=u[:,None]; return a*(1-u)**3+3*b*u*(1-u)**2+3*c*u*u*(1-u)+d*u**3
def bezt(p,u): a,b,c,d=[np.asarray(x,'f8') for x in p]; u=u[:,None]; return 3*(b-a)*(1-u)**2+6*(c-b)*u*(1-u)+3*(d-c)*u*u
class Kus:
    # her parcacik: tur (0 govde logo,1 kanat tuyu,2 kuyruk), tuy no, u (boy), w (en -1..1)
    def __init__(s,N,sd=1):
        R=np.random.default_rng(sd); s.N=N; s.R=R
        nb,nk=int(N*.23),int(N*.56); nt=N-nb-nk
        # govde: logonun kendi cizgileri (ibik, boyun, gaga, gogus, govde)
        z=np.load(K+'k/horoz.npz'); H=569/617; P=[]; A=[]
        m=cv2.imread(K+'k/horoz_maske.png',0); m=m if m is not None else 0
        for i in(0,1,2,5,6):
            v=z[f'v{i}']; f=z[f'f{i}']; q=v[f][:,:,[0,2]]; ar_=.5*abs((q[:,2,0]-q[:,0,0])*(q[:,3,1]-q[:,1,1])-(q[:,3,0]-q[:,1,0])*(q[:,2,1]-q[:,0,1])); P.append(q); A.append(ar_)
        q=np.concatenate(P); a=np.concatenate(A); j=R.choice(len(q),nb,p=a/a.sum()); r1,r2=R.random(nb),R.random(nb); b=(q[j,0]*((1-r1)*(1-r2))[:,None]+q[j,1]*(r1*(1-r2))[:,None]+q[j,2]*(r1*r2)[:,None]+q[j,3]*((1-r1)*r2)[:,None]); 
        kc=lambda i,n:(lambda v:v[R.integers(0,len(v),n)][:,[0,2]].astype('f8'))(z[f'v{i}'])
        nd=int(nb*.50); a5=kc(5,nd*6); a6=np.r_[kc(6,nd*3),kc(1,nd*3)]; o1=np.argsort(a5[:,1]+R.normal(0,.03,nd*6)); o2=np.argsort(a6[:,1]+R.normal(0,.03,nd*6)); y5=a5[o1]; y6=a6[o2]; j6=np.clip(np.searchsorted(y6[:,1],y5[:,1]),0,nd*6-1); sec=R.permutation(nd*6)[:nd]; r=R.random(nd)[:,None]; dl=y5[sec]*(1-r)+y6[j6[sec]]*r+R.normal(0,.006,(nd,2)); dl[:,1]+=.05*np.sin(dl[:,0]*25)*(dl[:,1]<.35); b[:nd]=dl; s.dol=np.zeros(nb,bool); s.dol[:nd]=True; s.gov=b-np.array([-.10,.40])
        # kanat tuyleri: iki kanat x 3 sira
        s.TU=[]  # (kanat, konum kol boyunca, aci payi, boy, en, sira)
        for kn in(0,1):
            for i in range(15): h=i/14; s.TU.append((kn,.20+.80*h,h,.225+.215*np.sin(np.pi*(.22+.62*h)),.0165,0))
            for i in range(12): h=i/11; s.TU.append((kn,.10+.78*h,h*.92,.135+.085*h,.0135,1))
            for i in range(9): h=i/8; s.TU.append((kn,.06+.74*h,h*.85,.070+.03*h,.0110,2))
        W=np.array([t[3]*t[4]**.6 for t in s.TU]); s.kt=R.choice(len(s.TU),nk,p=W/W.sum())
        s.ku=R.random(nk)**.85; s.kw=np.clip(R.normal(0,.42,nk),-1,1); kenar=R.random(nk)<.35; s.kw[kenar]=np.sign(s.kw[kenar])*(1-abs(R.normal(0,.08,kenar.sum())))
        s.kr=R.random(nk)<.10; s.ku[s.kr]=R.random(s.kr.sum())*.45; s.kh=R.random(s.kr.sum()); s.kn1=R.normal(0,.8,(s.kr.sum(),2))       # kol cizgisi
        # kuyruk: 9 uzun tuy
        s.tt=R.integers(0,9,nt); s.tu=R.random(nt)**.9; s.tw=np.clip(R.normal(0,.45,nt),-1,1); kk=R.random(nt)<.35; s.tw[kk]=np.sign(s.tw[kk])*(1-abs(R.normal(0,.08,kk.sum())))
        s.tur=np.r_[np.zeros(nb),np.ones(nk),2*np.ones(nt)].astype(int); s.derin=R.normal(0,.010,N)
    def konum(s,om,bi,ac,mx,my,ol,t,bas=0,kuy=0,ders=0):
        # om omuz acisi, bi bilek (gecikmeli), ac tuy acilimi, (mx,my) merkez, ol olcek
        o=np.zeros((s.N,3)); nb=len(s.gov); nk=len(s.kt)
        g=s.gov*np.array([.50,.46]); bz=np.clip((g[:,1]-.00)/.16,0,1)*bas; c,n=np.cos(bz),np.sin(bz); o[:nb,0]=g[:,0]*c-g[:,1]*n; o[:nb,1]=g[:,0]*n+g[:,1]*c; o[:nb,2]=.03
        TU=np.array(s.TU); f=TU[s.kt]; yon=np.where(f[:,0]==0,-1.,1.); h=f[:,1]
        ofs=np.where(f[:,0]==0,0,.0)
        # kol: omuz -> dirsek -> bilek -> uc (egri)
        A1=om; L1,L2=.13,.27
        dr=np.array([np.cos(A1)*L1,np.sin(A1)*L1]); A2=A1+bi; uc=dr+np.array([np.cos(A2)*L2,np.sin(A2)*L2])
        kp=((0,0),dr*.9,dr*1.15+np.array([0,.03]),uc); kol=bez(kp,h); tg=np.arctan2(*bezt(kp,h).T[::-1])
        # tuy yonu: govdede asagi, ucta kol dogrultusunda
        q=f[:,2]; y0=tg-ac*(1-.80*q)-.10*np.sin(t*5+q*3); eg=.55*(1-q)+.22
        u=s.ku; boy=f[:,3]*(1.-.12*f[:,5])
        kiv=y0+eg*u*np.sign(.6-q)*.55+.07*np.sin(u*5-t*9+f[:,0]*2+q*7)*u       # uca dogru kivrim ve dalga
        x=kol[:,0]+np.cos(kiv)*boy*u; y=kol[:,1]+np.sin(kiv)*boy*u
        en=f[:,4]*np.sin(np.pi*np.clip(u*.90+.08,0,1))**.75*s.kw*(1-.35*u); x-=np.sin(kiv)*en; y+=np.cos(kiv)*en
        kr=s.kr; ck=bez(kp,s.kh); x[kr]=ck[:,0]+s.kn1[:,0]*(.012-.008*s.kh); y[kr]=ck[:,1]+s.kn1[:,1]*(.013-.008*s.kh)-.004
        o[nb:nb+nk,0]=yon*(x*.92+.004)-.012; o[nb:nb+nk,1]=y+.030; r=np.hypot(x,y); o[nb:nb+nk,2]=-.02+ders*r
        # kuyruk
        k=s.tt-4; u=s.tu; b0=-1.18+k*.20; L=.46-.028*abs(k)+.03*(k%2); ki=b0+np.sign(k+.01)*u*.55*(.4+.18*abs(k))+.16*np.sin(u*4.2-t*4.5+k)*u+kuy*u
        x=.045+np.cos(ki)*L*u; y=-.115+np.sin(ki)*L*u; en=(.020*np.sin(np.pi*np.clip(u*.9+.06,0,1))**.7*(1-.75*u))*s.tw; x-=np.sin(ki)*en; y+=np.cos(ki)*en
        o[nb+nk:,0]=x; o[nb+nk:,1]=y; o[nb+nk:,2]=-.03-.05*u
        o[:,2]+=s.derin; o*=ol; o[:,0]+=mx; o[:,1]+=my; return o
    def isi(s):   # sicaklik: govde ve tuy kokleri akkor, uclar kizil
        nb,nk=len(s.gov),len(s.kt); return np.r_[np.where(s.dol,.42,.70)+.22*np.sin(s.gov[:,1]*38+s.gov[:,0]*17),.93-.55*s.ku-.12*abs(s.kw),.85-.50*s.tu]+s.R.normal(0,.05,s.N)
RAMP=np.array([(0,0,0),(.34,.010,.002),(.95,.060,.006),(1.,.19,.014),(1.,.42,.06),(1.,.74,.32)]) # 0..1 RGB
def renk(i): i=np.clip(i,0,.999)*5; k=i.astype(int); f=(i-k)[:,None]; return RAMP[k]*(1-f)+RAMP[k+1]*f
def sac(P,V,C,W,Hh,zoom=(.5,.889,1.),adim=5):
    # P(n,3) V kare basina hiz; C renk*parlaklik; zoom=(cx,cy,z) kirpma
    im=np.zeros((Hh*W,3),'f4'); n=len(P); D=1.9
    for a in range(adim):
        q=P-V*(a/adim)*.8; s=D/np.maximum(D-q[:,2],.12); x=(q[:,0])*s; y=(q[:,1]-.95)*s+.95
        X=((x+.5-zoom[0])*zoom[2]+.5)*W; Y=Hh-((y-zoom[1])*zoom[2]*W+Hh/2); ix=np.floor(X).astype(int); iy=np.floor(Y).astype(int); fx,fy=X-ix,Y-iy
        for dx,dy,w in((0,0,(1-fx)*(1-fy)),(1,0,fx*(1-fy)),(0,1,(1-fx)*fy),(1,1,fx*fy)):
            jx,jy=ix+dx,iy+dy; ok=(jx>=0)&(jx<W)&(jy>=0)&(jy<Hh); id_=jy[ok]*W+jx[ok]; ww=(w[ok]/adim)
            for k in range(3): im[:,k]+=np.bincount(id_,ww*C[ok,k],Hh*W).astype('f4')
    return im.reshape(Hh,W,3)
def parla(im,W):
    k=W/1080; o=im.copy()
    for s,w in((1.1,.5),(3,.35),(9,.30),(28,.26),(80,.22)):
        d=max(1,int(s*k/3)); z=cv2.resize(im,None,fx=1/d,fy=1/d,interpolation=cv2.INTER_AREA) if d>1 else im; z=cv2.GaussianBlur(z,(0,0),s*k/d); o+=w*(cv2.resize(z,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_LINEAR) if d>1 else z)
    return o
def ton(x): x=np.maximum(x,0); y=1-np.exp(-x*1.25); return np.clip(y,0,1)**(1/2.2)
if __name__=='__main__':
    import time; t0=time.time(); k=Kus(260000); C=renk(k.isi()*1.02); W,H=540,960; L=[]
    for om,bi,ac in((.95,.25,1.35),(.45,-.05,1.45),(-.05,-.35,1.35),(-.45,-.15,1.1)):
        P=k.konum(om,bi,ac,0,.98,1.12,1.); P2=k.konum(om+.03,bi,ac,0,.98,1.12,1.04); im=sac(P,P2-P,C*.05*(W/540)**2,W,H); L.append(ton(parla(im,W)))
    cv2.imwrite('/dev/shm/m.jpg',np.hstack(L)[:,:,::-1]*255); print(time.time()-t0)
