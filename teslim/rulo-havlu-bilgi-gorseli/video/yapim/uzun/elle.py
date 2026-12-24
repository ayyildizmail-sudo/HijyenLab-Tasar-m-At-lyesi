"""Pizza elle yenir: stok cekim + kullanicinin el videosu + kendi havlu dokusuyla uretilen kadin sahnesi. python3 elle.py bas adim"""
import sys; sys.argv.insert(1,'pizza')
from eller import *
import eller; eller.Y=yazilar('elle'); KD=(1.0,.9,(1.02,1.0,.97)); YE=(.86,1.05,(1,1,1))
SH=[('ye30.mp4',4,24,2.6,1010,540,607,YE,'a'),('ye30.mp4',172,24,2.3,880,540,607,YE,'b'),('pz0.mp4',262,22,2.2,900,540,607,NT,'c'),
    ('eller.mov',340,28,2.4,240,424,470,EL,'d'),('eller.mov',834,26,2.9,240,424,470,EL,'e'),('kadin.mp4',0,22,2.7,540,954,1060,KD,'f'),('eller.mov',2,4,4.2,240,424,470,(.95,1.1,(1,1,1.03)),'g')]
T=np.r_[0,np.cumsum([s[3] for s in SH])]; N=int(round(T[-1]*F))
ALT=1-.55*np.clip((sy-.56)/.22,0,1)*np.clip((1.12-sy)/.2,0,1); UST=1-.45*np.clip((.3-sy)/.2,0,1)
def tam(k,u):
    s=SH[k]; g=ALT if k<5 else UST if k==5 else np.minimum(ALT,UST)*.8
    return kes(s[0],s[1]+u*s[2],s[4],s[5],s[6]*(1-.012*u),W,H,s[7])*g[...,None]
def film(i):
    t=i/F; k=min(int(np.searchsorted(T,t+1e-6,'right')-1),len(SH)-1); u=t-T[k]; a=tam(k,u)
    if k==3 and u<.4:
        q=e5(u/.4); y=int(H*(1-q)); b=tam(2,SH[2][3]+u); n=np.empty_like(a); n[:y]=b[H-y:]; n[y:]=a[:H-y]; a=n
    if k==6 and u<.35: a=a*(u/.35)+tam(5,SH[5][3]-1/F)*(1-u/.35)
    S=Sahne(a-GR[...,None]); yz(S,SH[k][8],u,SH[k][3] if k<6 else 0,.25 if k==3 else 0); return S.son(i)
if __name__=='__main__': calis('e_elle',film,N)
