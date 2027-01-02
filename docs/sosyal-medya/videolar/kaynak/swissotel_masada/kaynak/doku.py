import numpy as np
from PIL import Image,ImageFilter,ImageDraw
im=Image.open('../swiss/film/paket.png').convert('RGB');print(im.size)
W,H=4250,1500
# logo alani
b=im.crop((215,150,985,450));A=np.asarray(b).astype(float)
mx=A.max(2);mn=A.min(2);red=np.clip((A[...,0]-A[...,1]-35)/110,0,1);blk=np.clip((150-mx)/110,0,1)
s=3.55*.74
def up(m):
  i=Image.fromarray((m*255).astype('uint8')).resize((int(b.width*s),int(b.height*s)),Image.BICUBIC).filter(ImageFilter.GaussianBlur(3));v=np.asarray(i).astype(float)/255;return np.clip((v-.5)*5+.5,0,1)
R=up(red);K=up(blk);K=K*(R<.5)
ys,xs=np.where((R+K)>.5);print(xs.min(),xs.max(),ys.min(),ys.max())
c=np.ones((H,W,3))*np.array([.93,.93,.925]);x0=W//2-(xs.min()+xs.max())//2;y0=H//2-(ys.min()+ys.max())//2
r=c[y0:y0+R.shape[0],x0:x0+R.shape[1]];r[:]=r*(1-R[...,None])+np.array([.80,.07,.09])*R[...,None];r[:]=r*(1-K[...,None])+np.array([.015]*3)*K[...,None]
Image.fromarray((c*255).astype('uint8')).save('a/on.png')
# mühür: kabartma + testere kenar
x=np.arange(W)/W*17.;y=np.arange(H)/H*6.
e=np.minimum(x,17-x);rb=(np.sin(x*2*np.pi/.25)*.5+.5)*(e<.98)+.5*(e>=.98)
Image.fromarray((np.broadcast_to(rb,(H,W))*255).astype('uint8')).save('a/kabar.png')
z=.2*np.abs(((y/.46)%1)*2-1);al=(e[None]>z[:,None]+.01);Image.fromarray((al*255).astype('uint8')).save('a/alfa.png')
Image.open('a/on.png').resize((1000,353)).save('on_k.png')

# havlu kabartma: sira sira kabarcik
rng=np.random.default_rng(2);n=2000;yy,xx=np.mgrid[0:n,0:n]/n*10. # 10 cm
px,py=.26,.34;row=np.floor(yy/py);x2=xx/px+.5*(row%2);cx=np.floor(x2);j=rng.random((60,80));a=.45+.55*j[(row%60).astype(int),(cx%80).astype(int)]
u=(x2-cx-.5)*2;v=(yy/py-row-.5)*2;h=np.clip(1-(u*u*1.1+v*v*1.25),0,1)**.6*a
ns=np.asarray(Image.fromarray((rng.random((500,500))*255).astype('uint8')).resize((n,n),Image.BICUBIC))/255.
h=h*.82+ns*.18;Image.fromarray((h*255).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(2)).save('a/kabarcik.png')
