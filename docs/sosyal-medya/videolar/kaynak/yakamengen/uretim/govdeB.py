# depodaki resmi 25x30 rulo mockup'ı (HijyenLab beyaz) -> boş ışık haritası
import cv2,numpy as np,json
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
D='/home/user/HijyenLab-Tasar-m-At-lyesi/docs/sosyal-medya/google/kaynak/cut/rulo_beyaz2_hd.png'
m=cv2.imread(D,-1).astype('f4');g=m[...,:3].mean(2);a=m[...,3];h,w=g.shape
ms=np.zeros((h,w),'f4');cv2.rectangle(ms,(330,255),(1345,500),1,-1);ms=G(ms,16)
yy,xx=np.mgrid[:h,:w].astype('f4');X=(xx-w/2)/(w/2);Y=(yy-h/2)/(h/2)
ring=(ms<.06)&(xx>250)&(xx<1420)&(yy>130)&(yy<620)&(a>250)
B=np.stack([X**i*Y**j for i in range(6) for j in range(6) if i+j<=5],-1);c,*_=np.linalg.lstsq(B[ring],g[ring],rcond=None)
g=g*(1-ms)+(B@c)*ms;g=cv2.bilateralFilter(g.astype('f4'),9,10,5)
# dış hat: orta kısımda kırıkları yumuşat
al=a>128;t=np.array([np.argmax(al[:,i]) if al[:,i].any() else 0 for i in range(w)],'f4');b=np.array([h-np.argmax(al[::-1,i]) if al[:,i].any() else h for i in range(w)],'f4')
def yum(v,s):return G(cv2.copyMakeBorder(v.reshape(1,-1),0,0,150,150,cv2.BORDER_REPLICATE),s)[0,150:-150]
k=np.clip(np.minimum(np.arange(w)-130,w-130-np.arange(w))/60,0,1);t2=yum(t,5)*(1-k)+(yum(t,38)+3)*k;b2=yum(b,5)*(1-k)+(yum(b,38)-3)*k
A=np.clip(yy-t2+.5,0,1)*np.clip(b2-yy+.5,0,1)*np.clip(xx-5,0,1)*np.clip(w-6-xx,0,1)
ic=(cv2.erode((a>250).astype('u1'),np.ones((9,9)))>0);g8=cv2.inpaint(g.clip(0,255).astype('u1'),(~ic).astype('u1'),7,cv2.INPAINT_TELEA).astype('f4');g=np.where(ic,g,g8)
s=g/np.percentile(g[A>.9],62);print(np.percentile(s[A>.9],[1,10,50,90,99]))
s=np.clip(1+(s-1)*1.5,.35,1.22)
def yaz(f,s):
    v=cv2.resize((s*190).astype('f4'),None,fx=1.6,fy=1.6,interpolation=cv2.INTER_CUBIC).clip(0,255);q=cv2.resize(A.astype('f4')*255,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_LINEAR);cv2.imwrite(f,np.dstack([v,v,v,q]).astype('u1'))
yaz('B_on.png',s);yaz('B_arka.png',np.flipud(s).copy());H=17*h/w
json.dump([[H/2-t2[i]/h*H,H/2-b2[i]/h*H] for i in np.linspace(0,w-1,241).astype(int)],open('B_hat.json','w'));print(H)
