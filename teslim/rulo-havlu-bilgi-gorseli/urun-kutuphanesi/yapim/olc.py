import cv2,numpy as np
from PIL import Image,ImageOps
U='/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d/'
def g(p): return cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(p)).convert('RGB')),cv2.COLOR_RGB2LAB)[...,0].astype('f4')
def holes(x,s,th=1.3):
    d=cv2.GaussianBlur(x,(0,0),s)-cv2.GaussianBlur(x,(0,0),s*3); z=-d/d.std(); k=int(s*4)|1; p=(z==cv2.dilate(z,np.ones((k,k))))&(z>th); y,q=np.where(p); return np.c_[q,y],z[y,q]
def per(x,s,R,n):
    P,_=holes(x,s); D=(P[None]-P[:,None]).reshape(-1,2); D=D[(abs(D)<R).all(1)&(abs(D).sum(1)>s*3)]
    H=np.histogram2d(D[:,1],D[:,0],bins=2*R//2,range=[[-R,R]]*2)[0].astype('f4'); H=cv2.GaussianBlur(H,(0,0),1.2); pk=(H==cv2.dilate(H,np.ones((7,7)))); y,q=np.where(pk); o=np.argsort(-H[y,q])[:12]; print(n,len(P),'ort',round(float(H.mean()),1),[(int(q[i]*2-R),int(y[i]*2-R),round(float(H[y[i],q[i]]),1)) for i in o if y[i]*2>=R-2])
if __name__=='__main__':
    for k,s in (('fca68895',np.s_[500:1300,500:1600]),('d42e254a',np.s_[600:1300,400:1500]),('924728fa',np.s_[200:750,700:1800])): x=g(U+k+'-image.jpg')[s]; per(x,4,100,k)
    a=g('yeni2.png'); per(a[620:900,250:1250],3,70,'acik'); per(a[1290:1480,200:1300],3,70,'rulo'); b=g('kapali.png'); per(b[1040:1200,250:1200],3,70,'kapali')
    c=g(U+'d42e254a-image.jpg')[500:1100,500:1500]; c=c-cv2.GaussianBlur(c,(0,0),60)+150; c=(150+(c-150)*3).clip(0,255); e=a[600:900,250:750]; e=cv2.resize(((e-cv2.GaussianBlur(e,(0,0),40))*3+150).clip(0,255),(1000,600)); cv2.imwrite('chk.png',np.hstack([c,e]))
