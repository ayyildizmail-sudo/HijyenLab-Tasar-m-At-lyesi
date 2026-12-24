import cv2,numpy as np
s=open('hazir.py').read().replace("film/a/","mev/a/"); s=s[:s.index("zemin('european")]+s[s.index("def urun("):s.index("for n,v in((")]+s[s.index("# pencere golgeleri"):s.index("pencere(0,")]; exec(s)
zemin('european_walnut_veneer_05',1000,300,900,(.66,.80,1.0),1.15,'kis',1.)
zemin('rough_linen',270.7,0,0,(1.06,1.00,.86),.66,'yaz',.95)
zemin('rough_linen',270.7,900,300,(.235,.42,.98),1.0,'son',.92)
L=lambda p:cv2.imread(K+p,-1).astype('f4')/255
def logolu(ad,cik,w,cev,oran_w):   # gercek 25x30 rulo paketi + musteri logosu
    b=L('musteriler_20x25/rulo_25x30_zehra_bora.png'); h,g=b.shape[:2]; c=b[...,:3]; m=np.zeros((h,g),'f4'); q=(slice(int(h*.20),int(h*.82)),slice(int(g*.18),int(g*.84))); gr=c.mean(2); bg=cv2.medianBlur((cv2.dilate(gr,np.ones((41,41)))*255).astype('u1'),61)/255.; m[q]=((c.max(2)-c.min(2)>.045)|(gr<bg-.10))[q]; m=(cv2.dilate(m,np.ones((27,27),'u1'))>.5).astype('f4'); mm=G(m,3)[...,None]
    n_=c*(1-m[...,None]); dol=(G(n_,22)+.03*G(n_,90))/(G(1-m,22)+.03*G(1-m,90))[...,None]; c=c*(1-mm)+dol*mm; al=b[...,3:]
    if cev: c=c[::-1,::-1].copy(); al=al[::-1,::-1].copy()
    k=L(f'musteriler_20x25/katli_20x25_{ad}.png'); H2,W2=k.shape[:2]; k=k[int(H2*.2):int(H2*.8),int(W2*.16):int(W2*.84),:3]; lm=((k.max(2)-k.min(2)>.05)|(k.mean(2)<.72)); y,x=np.where(lm); k=k[max(0,y.min()-8):y.max()+9,max(0,x.min()-8):x.max()+9]; kag=np.percentile(k.reshape(-1,3),92,0); r=np.minimum(k/kag,1.); r=np.where(r.min(2,keepdims=True)>.90,1.,r)
    f=oran_w*g/r.shape[1]; f=min(f,h*.50/r.shape[0]); r=cv2.resize(r,None,fx=f,fy=f,interpolation=cv2.INTER_AREA); y0,x0=(h-r.shape[0])//2,(g-r.shape[1])//2; c[y0:y0+r.shape[0],x0:x0+r.shape[1]]*=r
    kaydet(np.dstack([c,al]),cik,w)
def kaydet(a,cik,w,koyu=.16):
    s=w/a.shape[1]; a=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); al=a[...,3]; c=a[...,:3]*np.float32([.965,.985,1.])
    i=1-koyu*np.clip(1-(cv2.distanceTransform((al>.5).astype('u1'),2,5)/(w*.025)),0,1)[...,None]**2; c=c*i; p=90
    al=cv2.copyMakeBorder(al,p,p,p,p,0); c=cv2.copyMakeBorder(c,p,p,p,p,1); cv2.imwrite(f'mev/a/{cik}.png',np.dstack([np.clip(c,0,1)*255,al*255]).astype('u1'))
    k=lambda s,dx,dy,g:G(np.roll(np.roll(al,dy,0),dx,1),s)*g; g=1-(1-k(1.8,2,3,.85))*(1-k(8,9,13,.62))*(1-k(26,26,38,.42)); cv2.imwrite(f'mev/a/{cik}_g.png',np.dstack([np.full(g.shape+(3,),(8,12,20),'f4'),g*255]).astype('u1')); print(cik,a.shape)
logolu('vom','vom',900,False,.34); logolu('cotto','cotto',900,True,.40); kaydet(L('paket_d_resort.png'),'dresort',900)
kaydet(L('rulo_kapali_dogru.png'),'rulo',688,.30); kaydet(L('rulo_yari_acik_dogru.png'),'acik',688,.10)
pencere(0,230,420,300,90,0,1,165); pencere(1,120,1400,1300,0,46,3); pencere(2,260,560,430,640,14,4)
# buhar: gercek cekim diklestirilir, rulonun boyunca 3 kol
import subprocess as sp
v=cv2.VideoCapture('buhar/s.mp4'); F=[]
while 1:
    ok,f=v.read()
    if not ok: break
    F.append(cv2.cvtColor(f,6).astype('f4'))
_y,_x=np.mgrid[0:F[0].shape[0],0:F[0].shape[1]].astype('f4'); _m=np.clip((F[0].shape[0]-_y)/170,0,1)**1.2*np.clip((F[0].shape[1]-_x)/150,0,1); F=[f*_m for f in F]
N=5*30; w,h=1080,900; o=sp.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt gray -s {w}x{h} -r 30 -i - -c:v libx264 -crf 12 -g 15 -pix_fmt yuv420p mev/a/buhar.mp4'.split(),stdin=sp.PIPE)
Y,X=np.mgrid[0:h,0:w].astype('f4')
def kol(f,bx,ol,ay):   # taban (1230,720) -> (bx,860)
    a=np.radians(40)*1; R=cv2.getRotationMatrix2D((1230,720),-40,ol); 
    if ay: R=np.float32([[-1,0,2*1230],[0,1,0]])@np.vstack([R,[0,0,1]])
    R=R.copy(); R[:,2]+=[bx-1230,870-720]; z=cv2.warpAffine(f,np.float32(R),(w,h),flags=1); d=(870-Y)/870; gen=120+330*np.clip(d,0,1)
    return np.clip(z-16,0,None)*np.exp(-((X-bx-(-40 if ay else 40)*d)/gen)**2)*np.clip(d*9,0,1)*np.clip(1-d,0,1)**1.35
for i in range(N):
    n=len(F); z=sum(kol(F[(s+i)%n],x,o_,a)*g for s,x,o_,a,g in((60,330,.80,0,.62),(200,480,.92,1,.55),(130,640,.86,0,.62),(270,790,.80,1,.55),(320,560,1.05,0,.35))); z=G(z,2.2); o.stdin.write((255*(1-np.exp(-z/78))).clip(0,235).astype('u1').tobytes())
o.stdin.close(); o.wait()

a=cv2.imread('mev/a/pen1.png'); cv2.imwrite('mev/a/pen1.png',a[...,::-1])
