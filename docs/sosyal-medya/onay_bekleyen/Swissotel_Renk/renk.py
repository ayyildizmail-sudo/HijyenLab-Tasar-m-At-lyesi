import numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageFont
im=Image.open('kr/p3_066.png').convert('RGB').resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,45,2))
a=np.asarray(im).astype(np.float32)/255
p=a[850:870,300:700].reshape(-1,3).mean(0);t=a[1150:1190,250:750].reshape(-1,3).mean(0);print('ham paket',(p*255).round(),'havlu',(t*255).round())
def sm(u):u=np.clip(u,0,1);return u*u*(3-2*u)
def var(hedef,par,kon):
    L=a.mean(2,keepdims=True);s=a.max(2,keepdims=True)-a.min(2,keepdims=True)
    q=sm((.26-s)/.10)*sm((L-.22)/.25)
    h=np.array(hedef,np.float32);x=a*(1-q)+q*(a*(h/p))
    c=x; Y=c.mean(2,keepdims=True); Z=np.where(Y<.62,Y*par*(Y/.62)**kon,Y*par); x=x*(1-q)+q*c*(Z/np.maximum(Y,1e-3))
    return Image.fromarray((np.clip(x,0,1)*255).astype('uint8'))
V=[('simdiki',Image.open('son/f/0199.jpg')),('1',im),('2',var((.91,.885,.85),1,.35)),('3',var((.90,.865,.81),1,.5))]
m=Image.new('RGB',(4*560,760))
for n,(k,i) in enumerate(V):
    m.paste(i.crop((0,560,1080,1480)).resize((556,474)),(n*560,0))
m.crop((0,0,2240,474)).save('../mon.jpg',quality=95)
from PIL import ImageFilter as F
def isik(hedef):
    b=np.asarray(var(hedef,1,.5)).astype(np.float32)/255
    L=a.mean(2,keepdims=True);s=a.max(2,keepdims=True)-a.min(2,keepdims=True);q=sm((.26-s)/.10)*sm((L-.22)/.25)
    q=np.asarray(Image.fromarray((q[...,0]*255).astype('uint8')).filter(F.GaussianBlur(2))).astype(np.float32)[...,None]/255
    Y=b.mean(2);bl=np.asarray(Image.fromarray((Y*255).astype('uint8')).filter(F.GaussianBlur(26))).astype(np.float32)/255
    d=np.clip(Y-bl,-.12,.12)[...,None]*.55
    yy,xx=np.mgrid[0:1920,0:1080].astype(np.float32)
    g=1.045-.15*sm((xx-250)/800)-.05*sm((yy-880)/380)
    g=g[...,None]*np.stack([np.ones_like(xx),1-.012*sm((xx-250)/800),1-.03*sm((xx-250)/800)],2)
    x=b*(1-q)+q*np.clip((b+d)*g,0,.985)
    return Image.fromarray((np.clip(x,0,1)*255).astype('uint8'))
A=isik((.945,.915,.875))
S=Image.open('son/kapak.jpg')
m=Image.new('RGB',(2180,1500),(20,20,20));d=ImageDraw.Draw(m);f=ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf',64)
src=Image.open('kr/p3_066.png')
for n,i in enumerate((Image.open('son/f/0199.jpg'),A)):
    m.paste(i.crop((0,560,1080,1960 if 0 else 1900)).crop((0,0,1080,1340)),(n*1100,130));d.text((n*1100+540,66),('1  Şimdiki','2  Mum ışığında')[n],font=f,fill='white',anchor='mm')
m.crop((0,0,2180,1150)).save('son/renk_secenek.jpg',quality=94);A.save('son/A.png')
