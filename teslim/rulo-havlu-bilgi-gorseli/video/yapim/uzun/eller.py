"""Gercek eller, gercek urun (kullanicinin videosu). python3 eller.py pizza|bahce bas adim"""
import sys; AD=sys.argv.pop(1)
from motor import *
F=24; Y=yazilar({'pizza':'el4','bahce':'bahce'}[AD]); _c={}
def oku(ad,f):
    c,p,im=_c.get(ad,(None,-1,None)); f=int(max(f,0))
    if c is None or f<p or f>p+60: c=cv2.VideoCapture('klip2/'+ad); c.set(1,f); p=f-1
    while p<f:
        if not c.grab(): break
        p+=1
    ok,a=c.retrieve(); im=a if ok else im; _c[ad]=(c,p,im); return im
def kes(ad,f,cx,cy,w,ow,oh,ton):
    a=oku(ad,f); 
    if ad=='eller.mov': a=cv2.bilateralFilter(a,5,14,3)
    a=a.astype('f4'); z=w/ow; HH,WW=a.shape[:2]; h=oh*z; cx=min(max(cx,w/2),WW-w/2); cy=min(max(cy,h/2),HH-h/2)
    a=cv2.warpAffine(a,np.float32([[z,0,cx-w/2],[0,z,cy-h/2]]),(ow,oh),flags=cv2.INTER_CUBIC if z>.9 else cv2.INTER_LANCZOS4|0,borderMode=1) if 0 else cv2.warpAffine(a,np.float32([[z,0,cx-w/2],[0,z,cy-h/2]]),(ow,oh),flags=cv2.INTER_LANCZOS4|cv2.WARP_INVERSE_MAP,borderMode=1); a=a.clip(0,255)
    a+=(.9 if ad=='eller.mov' else .5)*(a-G(a,2.4)); a=a.clip(0,255); g_,sat,r=ton; a=255*(a/255)**g_; m=a.mean(2,keepdims=True); return ((m+(a-m)*sat)*np.float32(r)).clip(0,255)
EL=(.88,1.12,(1.0,1.0,1.04)); NT=(.92,1.1,(1,1,1.02))
if AD=='pizza':
    # klip, bas kare, hiz(kaynak kare/sn), sure, cx, cy, genislik, ton, yazi
    SH=[('pz0.mp4',150,24,2.7,1150,540,607,NT,'a'),('pz28.mp4',395,34,2.3,840,540,607,(.8,1.15,(.97,1,1.05)),'b'),('pz35.mp4',150,22,2.2,1130,540,607,NT,'c'),('pz0.mp4',262,22,1.9,900,540,607,NT,'d'),
        ('eller.mov',340,28,2.5,240,424,470,EL,'e'),('eller.mov',482,30,2.5,240,424,470,EL,'f'),('eller.mov',834,26,3.6,240,424,470,EL,'g')]
    ZS=(30,36,142); pk=Parca('../otel/rulo_25x30_hyatt.png',860); UZ=3.8
else:
    G_=(100,178,222)
    SH=[('eller.mov',138,24,2.9,None,'a'),('eller.mov',342,27,2.5,('ko95.mp4',20,20,1000,540,1150,NT),'b'),('eller.mov',480,18,2.5,('ko70.mp4',345,20,1010,560,900,(.85,1.1,(.93,1,1.0))),'c'),('eller.mov',528,26,2.7,('ko35.mp4',4,20,1050,560,1100,NT),'d'),('eller.mov',834,28,3.1,('ko6.mp4',90,20,950,540,1150,NT),'e'),('eller.mov',958,14,2.8,None,'f'),('eller.mov',2,5,3.9,None,'g')]; UZ=0
T=np.r_[0,np.cumsum([s[3] for s in SH])]; N=int(round((T[-1]+UZ)*F))
def yz(S,ad,t,sure,gec=0,b=.12):
    c=1-e5((t-sure+.3)/.3) if sure else 1
    for j in(1,2,3):
        if ad+str(j) in Y: S.yaz(Y,ad+str(j),eo((t-gec-b-.13*(j-1))/.6),c)
def pizza(i):
    t=i/F; k=int(np.searchsorted(T,t+1e-6,'right')-1)
    def tam(k,u): s=SH[k]; return kes(s[0],s[1]+u*s[2],s[4],s[5],s[6]*(1-.012*u),W,H,s[7])*(1-.55*np.clip((sy-.56)/.22,0,1)*np.clip((1.12-sy)/.2,0,1))[...,None]
    zem=lambda: np.ones((H,W,1),'f4')*np.float32(ZS)*ISIK[...,None]
    if k<len(SH):
        u=t-T[k]; a=tam(k,u)
        if k==4 and u<.4:   # pizza yukari kayar, eller gelir
            q=e5(u/.4); y=int(H*(1-q)); b=tam(3,SH[3][3]+u); n=np.empty_like(a); n[:y]=b[H-y:]; n[y:]=a[:H-y]; a=n
        S=Sahne(a-GR[...,None]*1.0); yz(S,SH[k][8],u,SH[k][3],.25 if k==4 else 0); return S.son(i)
    v=t-T[-1]; S=Sahne(zem()); g=(v-.2)/.6
    if g>0: S.koy(pk,540,960,-5+(1-eb(g,1.6))*-28,260*(1-e5(g)),yuk=13)
    yz(S,'h',v,0,.25)
    if v<.45: y=int(H*(1-e5(v/.45))); a=tam(6,SH[6][3]+v); S.z[:y]=a[H-y:]
    return S.son(i)
def bahce(i):
    t=i/F; k=min(int(np.searchsorted(T,t+1e-6,'right')-1),len(SH)-1); u=t-T[k]; s=SH[k]
    cy={0:190,1:150,2:200,3:210,4:215,5:215,6:230}[k]; ust=kes(s[0],s[1]+u*s[2],240,cy,474*(1-.012*u),W,960,EL)
    def alt(k,u):
        d=SH[k][4]
        if d is None: return np.ones((960,W,1),'f4')*np.float32(G_)*ISIK[960:,:,None]+GR[960:,:,None]
        a=kes(d[0],d[1]+u*d[2],d[3],d[4],d[5]*(1-.012*u),W,960,d[6]); return a*(1-.5*np.clip((np.linspace(0,1,960,dtype='f4')-.42)/.3,0,1))[:,None,None]
    a=alt(k,u)
    if k>0 and u<.5 and not(SH[k][4] is None and SH[k-1][4] is None):   # bahce soldan saga acilir, egik kenar
        b=alt(k-1,SH[k-1][3]+u); e=-260+(W+520)*e5(u/.5); X=np.arange(W,dtype='f4')[None]+(np.arange(960,dtype='f4')[:,None]-480)*.25; m=np.clip((e-X)/3,0,1)[...,None]; sg=np.exp(-np.clip(X-e,0,None)/26)[...,None]*.35; a=b*(1-sg)*(1-m)+a*m
    z=np.vstack([ust,a]); z[960:990]*=(1-.28*np.exp(-np.arange(30)/9.))[:,None,None]
    S=Sahne(z-GR[...,None]); yz(S,s[5],u,s[3] if k<6 else 0,.12); return S.son(i)
if __name__=='__main__': print(AD,N,N/F,T.round(2)) if ',' in sys.argv[1] else 0; calis('e_'+AD,{'pizza':pizza,'bahce':bahce}[AD],N)
