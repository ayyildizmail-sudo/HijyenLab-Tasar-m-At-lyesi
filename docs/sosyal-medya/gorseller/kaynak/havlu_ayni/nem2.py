import cv2,numpy as np
from PIL import Image
K='../teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/20x25_katli/havlu20_acik_20x25_oranli.png'
bb=Image.open('duz/havlu20_acik_20x25_oranli.png').convert('RGBA').getchannel('A').getbbox()
i=Image.open(K).convert('RGBA').crop(bb); 
a=cv2.imread('D_kuru.png',-1).astype('f4'); H,W=a.shape[:2]; i=i.resize((W,H),Image.LANCZOS)
G=lambda z,sx,sy=None:cv2.GaussianBlur(z,(0,0),sigmaX=sx,sigmaY=sy or sx)
S=lambda x,l,h:(lambda t:t*t*(3-2*t))(np.clip((x-l)/(h-l),0,1))
al=a[...,3]/255; ic=S(G(al,10),.6,.98)
L0=np.asarray(i).astype('f4')[...,:3].mean(2); m=np.where(al>.98,1,0).astype('f4'); f=lambda z,*s:G(z*m,*s)/np.maximum(G(m,*s),1e-3)
mid=f(L0,17)-f(L0,75); mid-=f(mid,170,2); mid-=f(mid,2,170)      # gercek kirisiklar kalir, kat cizgileri gider
mid=np.clip(mid/ mid[m>0].std(),-2.6,2.6)
L=a[...,:3].mean(2); det=L-f(L,6); det=G(det,1.0)
nok=np.clip(-det-1.2,0,9)                                          # delikler: kucuk koyu nokta
o=a.copy(); base=f(L,3.2)
v=base*.35+248*.65+np.tanh(mid*.6)*1.0*ic-nok*1.5
par=S(mid,1.1,2.4)*ic; v+=par*.8                                     # kirisik sirtinda nem parlamasi
o[...,:3]=v[...,None]
o[...,3]=al*255*(1-ic*np.clip(.075-.004*mid,.05,.10))               # saydamlik: zemin hafif gorunur
P=70
def yaz(o,ad):
    o=cv2.copyMakeBorder(o,P,P,P,P,cv2.BORDER_CONSTANT); A=cv2.copyMakeBorder(al if ad=='N.png' else cv2.rotate(al,cv2.ROTATE_90_COUNTERCLOCKWISE),P,P,P,P,cv2.BORDER_CONSTANT)
    sh=lambda dx,dy,s,k:G(cv2.warpAffine(A,np.float32([[1,0,dx],[0,1,dy]]),A.shape[::-1]),s)*k
    g=np.clip(sh(0,5,5,.22)+sh(9,20,22,.26),0,1)*(1-A); t=o[...,3]/255; ta=t+g*(1-t)
    o[...,:3]=o[...,:3]*(t/np.maximum(ta,1e-4))[...,None]+np.float32([25,30,35])*(1-t/np.maximum(ta,1e-4))[...,None]; o[...,3]=ta*255
    cv2.imwrite(ad,o.clip(0,255).astype('u1'))
yaz(o.copy(),'N.png'); yaz(cv2.rotate(o,cv2.ROTATE_90_COUNTERCLOCKWISE),'NL.png'); print(W,H)
