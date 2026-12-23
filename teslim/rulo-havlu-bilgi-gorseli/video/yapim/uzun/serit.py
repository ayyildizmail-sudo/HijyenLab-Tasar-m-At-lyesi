"""25x30 rulo havlu seridi: uce katli (10 cm en), doku IMG_6884/6885 ust bolumlerinden (kirisiksiz). 100 px/cm.
Gercek delik araligi ~0,31 x 0,37 cm; delikler boya paralel."""
import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s); I='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/kaynak/ic_havlu/'
def duz(f,q,h):
    a=cv2.imread(I+f); M=cv2.getPerspectiveTransform(np.float32(q),np.float32([[0,0],[1000,0],[1000,h],[0,h]])); g=cv2.cvtColor(cv2.warpPerspective(a,M,(1000,h),flags=cv2.INTER_CUBIC),cv2.COLOR_BGR2GRAY).astype('f4')
    p=cv2.copyMakeBorder(g,60,60,60,60,cv2.BORDER_REFLECT); b=G(p,26)[60:-60,60:-60]; return g/b
def kenar(t):   # fotograftaki kenar parlamasini ic dokuyla degistir (3 delik araligi kaydir)
    m=np.clip((np.minimum(np.arange(1000),999-np.arange(1000))-62)/22,0,1)[None].astype('f4'); u=t.copy(); u[:,:150]=t[:,93:243]; u[:,-150:]=t[:,-243:-93]; return t*m+u*(1-m)
s=1240/1100
k=lambda x,y:(90+x*s,380+y*s)
B=duz('IMG_6885_yari_acik.jpg',[(150+44,520+72),(150+1160,520+48),(150+1152,520+318),(150+50,520+318)],238)
A=duz('IMG_6884_yari_acik_uzun.jpg',[k(102,72),k(976,42),k(974,268),k(106,268)],232)
A,B=kenar(A),kenar(B); H=1500; o=np.zeros((H,1000),'f4'); y=0; o[:238]=B; y=238; rng=np.random.default_rng(3); src=[A,B[:, ::-1],A[:, ::-1],B,A]; n=0; OV=48
while y<H:
    t=src[n%len(src)]; n+=1; best=None; ref=G(o[y-OV:y],1.2); T=G(t,1.2)
    for sy in range(0,46,2):
        for dx in range(-32,33,2):
            c=np.roll(T,dx,1)[sy:sy+OV,40:-40]; r=ref[:,40:-40]; v=float(((c-r)**2).mean())
            if best is None or v<best[0]: best=(v,sy,dx)
    _,sy,dx=best; u=cv2.warpAffine(t,np.float32([[1,0,dx],[0,1,0]]),(1000,t.shape[0]),borderMode=cv2.BORDER_REFLECT)[sy:]; m=np.clip((np.arange(OV)-8)/(OV-16),0,1)[:,None]; m=m*m*(3-2*m)
    e=min(H,y-OV+len(u)); L=e-(y-OV); w=np.ones((L,1),'f4'); w[:min(OV,L)]=m[:min(OV,L)]; o[y-OV:e]=o[y-OV:e]*(1-w)+u[:L]*w; y=e if L>OV else H
d=np.clip(1+(o-1)*1.25,.72,1.12)
x=np.arange(1000,dtype='f4'); e=np.minimum(x,999-x); kn=1+.030*np.exp(-((e-14)/11)**2)-.10*np.exp(-e/5)            # kat kenari yuvarlak
lo=cv2.resize(G(rng.normal(0,1,(30,20)),2.6),(1000,H),interpolation=3); lo/=lo.std()
L=232*d*kn[None]*(1+lo*.010); al=np.full((H,1000),255,'f4')
yy=np.arange(H,dtype='f4')[:,None]; w1=G(rng.normal(0,1,(1,1000)),5)[0]; w2=G(rng.normal(0,1,(1,1000)),1.2)[0]; ust=8+w1/w1.std()*1.6+np.abs(w2/w2.std())*1.3; al*=np.clip(yy-ust[None]+.5,0,1)   # ustte kesik lifli kenar
im=np.dstack([L*.994,L*.998,L*1.0,al]).clip(0,255); cv2.imwrite('serit.png',im.astype('u1')); print(im.shape)
