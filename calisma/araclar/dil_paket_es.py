# TR hedef görseli TR kaynağa (w2) göre konumlandır, aynı dönüşümü dil kaynağına uygula
from PIL import Image
import numpy as np
M='/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/mock2/'
def bb(a,th=238):
    m=(np.asarray(a.convert('L'))<th); ys=np.where(m.any(1))[0]; xs=np.where(m.any(0))[0]
    return xs[0],ys[0],xs[-1]+1,ys[-1]+1
def bolum(T,n):
    if n==1: return [(0,T.width)]
    m=(np.asarray(T.convert('L'))<238).any(0); xs=np.where(m)[0]
    # ortadaki en geniş boşluk
    gaps=[(xs[i+1]-xs[i],xs[i],xs[i+1]) for i in range(len(xs)-1)]; g=max(gaps)
    c=(g[1]+g[2])//2; return [(0,c),(c,T.width)]
def cizim(T,S,Sl,x0,x1):
    sub=T.crop((x0,0,x1,T.height)); a=bb(sub); a=(a[0]+x0,a[1],a[2]+x0,a[3]); b=bb(S)
    sx=(a[2]-a[0])/(b[2]-b[0]); sy=(a[3]-a[1])/(b[3]-b[1]); s=(sx+sy)/2
    # T çerçevesinin S koordinatları
    L=b[0]-a[0]/s; U=b[1]-a[1]/s; R=L+T.width/s; D=U+T.height/s
    big=Image.new('RGB',(Sl.width+4000,Sl.height+4000),'white'); big.paste(Sl.convert('RGB'),(2000,2000))
    return big.transform(T.size,Image.EXTENT,(L+2000,U+2000,R+2000,D+2000),Image.BICUBIC),s,sx,sy
def uret(T,src,dil):
    T=Image.open(T).convert('RGB'); out=Image.new('RGB',T.size,'white'); parcalar=bolum(T,len(src))
    for (x0,x1),f in zip(parcalar,src):
        r,*_=cizim(T,Image.open(M+'w2/'+f),Image.open(M+f'w_{dil}/'+f) if dil!='tr' else Image.open(M+'w2/'+f),x0,x1)
        out.paste(r.crop((x0,0,x1,T.height)),(x0,0))
    return T,out
