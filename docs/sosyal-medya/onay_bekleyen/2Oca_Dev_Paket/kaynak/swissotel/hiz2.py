import numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageEnhance
a=Image.open('s1.jpg').convert('RGB');b=Image.open('s2.jpg').convert('RGB')
def hp(x): return x-np.asarray(Image.fromarray(x.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(6))).astype(float)
A=np.asarray(a.convert('L')).astype(float);R=(1560,760,2440,1080) # s1 bolge
ref=hp(A)[R[1]:R[3],R[0]:R[2]]
k,ox,oy=.2874,1419.,647.5
X0,Y0,S=1640,156,1.25;W,H=1080,1920
base=a.resize((W,H),Image.LANCZOS,box=(X0,Y0,X0+W/S,min(1868,Y0+H/S)))
print(Y0+H/S)
q=1/(k*S);ov=b.filter(ImageFilter.GaussianBlur(1.1)).transform((W,H),Image.AFFINE,(q,0,(X0-ox)/k,0,q,(Y0-oy)/k),Image.BICUBIC)
m=Image.new('L',(W,H),0);yb=int((oy+1868*k-Y0)*S);yt=int((oy-Y0)*S);ImageDraw.Draw(m).rectangle((-50,yt+30,1130,yb-34),fill=255);m=m.filter(ImageFilter.GaussianBlur(12));print('s2 y',yt,yb)
o=Image.composite(ov,base,m);
t=o.crop((420,1235,1080,1485)).resize((1080,409),Image.LANCZOS)
for n,(y,f) in enumerate(((1446,1),(1790,0))):
  p=t.transpose(Image.FLIP_LEFT_RIGHT) if n else t
  l=o.copy();l.paste(p,(0,y));m=Image.new('L',(W,H),0);ImageDraw.Draw(m).rectangle((-60,y+34,1140,1990),fill=255);o=Image.composite(l,o,m.filter(ImageFilter.GaussianBlur(16)))
o=ImageEnhance.Color(ImageEnhance.Contrast(o).enhance(1.05)).enhance(1.16)
g=np.zeros((H,1));y=np.arange(H);g[:,0]=np.clip((y-1440)/170,0,1)*.62
A=np.asarray(o).astype(float);o=Image.fromarray((A*(1-g[...,None])+np.array([8,22,20])*g[...,None]).astype('uint8'));o.save('film/zemin.jpg',quality=95)
