import sys; _a=sys.argv; sys.argv=['x']; import el; sys.argv=_a
from motor import *
F_=24; UST=570; PH=H-UST; Y=yazilar('el'); E0=6.2; N=int((E0+3.6)*F_); pe=Parca('../otel/mendil_7x12_marriott.png',760)
def kare(i):
    t=i/F_; S=Sahne((196,220,236),0,0,1.); al=1-e5((t-E0)/.6)
    if t>E0+.45: g=(t-E0-.45)/.6; S.koy(pe,0,20,-4+(1-eb(g,1.7))*-32,260*(1-e5(g)),yuk=13)
    c=1-e5((t-E0+.3)/.3); S.yaz(Y,'a1',eo((t-.12)/.6),c); S.yaz(Y,'a2',eo((t-.28)/.6),c)
    for k,b in(('b1',.5),('b2',.66),('b3',.95)): S.yaz(Y,k,eo((t-E0-b)/.6))
    if al>.002:
        a=el.kare(min(i,300))/255; p=kl(t/E0); z=1.02+.05*p; w,h=864/z,1080/z; cx=625+50*e5(p); a=cv2.warpAffine(np.float32(a),np.float32([[1080/w,0,540-cx*1080/w],[0,PH/h,PH/2-560*PH/h]]),(W,PH),flags=cv2.INTER_CUBIC,borderMode=1).clip(0,1)
        b=a+.3*(a-G(a,1.6)); b=((b-.03)/.80).clip(0,1); b=b*b*(3-2*b)*.35+b*.65; g=b.mean(2,keepdims=True); b=(g+(b-g)*1.10)*np.float32([.96,1,1.03])
        y=int(round(H-PH*al)); y0=max(y-60,0); k=np.exp(-np.arange(60,0,-1)/16.)*.30*al; S.z[y0:y]*=(1-k[60-(y-y0):])[:,None,None]; S.z[y:]=(b*255).clip(0,255)[:H-y]
    return S.son(i)
calis('el',kare,N)
