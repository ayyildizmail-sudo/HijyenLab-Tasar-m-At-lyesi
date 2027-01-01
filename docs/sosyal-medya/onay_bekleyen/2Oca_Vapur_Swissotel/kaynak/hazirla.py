import numpy as np
from PIL import Image,ImageDraw,ImageFilter
def sil(im,x0,y0,x1,y1):
  a=np.asarray(im).astype(float).copy();t=a[y0-4:y0,x0:x1].mean(0);b=a[y1:y1+4,x0:x1].mean(0);k=np.linspace(0,1,y1-y0)[:,None,None];a[y0:y1,x0:x1]=t*(1-k)+b*k;return Image.fromarray(a.astype('uint8'))
S=.45
def gemi(im,pol,alt,flip,ad):
  m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(pol,fill=255);m=m.filter(ImageFilter.GaussianBlur(2.2));A=np.asarray(m).astype(float)
  y=np.arange(im.size[1])[:,None];A*=np.clip((alt-y)/34,0,1);im=im.convert('RGBA');im.putalpha(Image.fromarray(A.astype('uint8')))
  if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
  im.resize((int(im.width*S),int(im.height*S)),Image.LANCZOS).save(ad);print(ad,im.size)
f=Image.open('k/279.jpg').convert('RGB').crop((1150,1260,3600,1820))
for r in((250,366,585,416),(1196,328,1530,368),(1055,328,1196,366),(1530,330,1665,368)): f=sil(f,*r)
gemi(f,[(28,335),(58,258),(360,255),(385,225),(362,208),(510,152),(535,95),(492,92),(495,80),(620,66),(860,70),(1110,88),(2340,130),(2300,208),(2345,215),(2345,240),(2450,262),(2450,560),(90,560),(95,455)],520,False,'g1.png')
f=Image.open('k/30.jpg').convert('RGB').crop((50,1300,2100,1860))
for r in((575,32,612,98),(175,346,345,412),(215,284,298,304),(1670,180,1730,196)): f=sil(f,*r)
gemi(f,[(70,425),(62,335),(80,268),(118,262),(100,185),(72,178),(112,108),(150,100),(215,45),(430,26),(600,24),(1722,84),(1730,152),(1790,160),(1800,205),(1830,248),(1898,252),(1912,300),(1830,385),(1790,440),(1700,560),(95,560)],462,True,'g2.png')
# zemin
b=Image.open('k/212.jpg').convert('RGB');med=np.median(np.stack([np.asarray(Image.open(f'k/{i}.jpg').convert('RGB')) for i in(204,206,208,212,214,216)]),0).astype('uint8')
q=1693;X0=1290;W=2400
up=Image.fromarray(med).crop((X0,0,X0+W,q+6)).resize((1080,int((q+6)*S)),Image.LANCZOS);wa=b.crop((X0,q,X0+W,2160)).resize((1080,int((2160-q)*S)),Image.LANCZOS)
Z=Image.new('RGB',(1080,1920),tuple(int(v) for v in np.asarray(up)[:30].mean((0,1))));Y=1210;top=Y-int(q*S)
sky=np.asarray(up)[:30].mean((0,1));yy=np.arange(top+61)[:,None,None];g=np.broadcast_to(sky*(.90+.10*yy/(top+61)),(top+61,1080,3)).copy();g+=np.random.default_rng(1).normal(0,1.2,g.shape)
Z.paste(Image.fromarray(g.clip(0,255).astype('uint8')),(0,0));
m=Image.new('L',up.size,255);ImageDraw.Draw(m).rectangle((0,0,1080,2),fill=0);r=np.linspace(0,255,60);M=np.asarray(m).copy();M[:60]=r[:,None];Z.paste(up,(0,top),Image.fromarray(M))
big=b.crop((1000,1760,2400,2160)).resize((1400,400)).resize((1540,620),Image.LANCZOS).crop((200,0,1280,620))
mid=b.crop((700,1740,2500,2160)).resize((1260,330),Image.LANCZOS).crop((60,0,1140,330))
def koy(im,y,f):
  M=np.full((im.height,1080),255.);M[:f]*=np.linspace(0,1,f)[:,None];Z.paste(im,(0,y),Image.fromarray(M.astype('uint8')))
Z.paste(wa,(0,Y));koy(mid,Y+120,70);koy(big,Y+330,90)
a=np.asarray(Z).astype(float);a[Y+500:]=a[Y+500:]*np.linspace(1,.72,1920-Y-500)[:,None,None];Z=Image.fromarray(a.astype('uint8'));print(Z.size,Y);Z.save('z1.png')
