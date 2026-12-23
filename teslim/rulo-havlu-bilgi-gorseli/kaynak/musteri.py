"""Musteri 25x30 paketleri: depodaki orijinal mockup'lar, temiz siluetle. Novikov: bordo mockup zemini + orijinal beyaz logo."""
from PIL import Image
import numpy as np
S=(1400,637); al=Image.open('../y/mk_beyaz.png').split()[3].resize(S,1)
def say(p,o):
    im=Image.open(p).convert('RGBA').resize(S,3); rgb=np.asarray(im.convert('RGB')).copy(); im=Image.fromarray(rgb); im.putalpha(al); im.save(o); return rgb
say('../mus/rx_sampanya.png','p_rixos.png'); say('../ref2/gurkan_beyaz_25x30.png','p_gurkan.png')
b=np.asarray(Image.open('../mus/rx_bordo.png').convert('RGB')).astype('f4')
L=np.asarray(Image.open('../y/mk_beyaz.png').convert('RGB').resize(S,1)).mean(2)
# yazisiz govde bolgesinden parlaklik -> bordo egrisi
A=np.asarray(al); m=(A>250); m[190:440,280:1110]=False
k=np.linspace(150,250,21); lut=np.array([[np.median(b[m&(abs(L-x)<4)][:,c]) for c in range(3)] for x in k])
x=np.zeros((637,1400,3)); xx=np.arange(1400)
box=np.zeros((637,1400),'f4'); box[170:460,260:1130]=1
from PIL import ImageFilter
w=np.asarray(Image.fromarray((box*255).astype('u1')).filter(ImageFilter.GaussianBlur(22)))/255.
import importlib
# orta bolge: HijyenLab yazisiz bos ambalaj parlakligi gerekir -> satir satir kenarlardan enterpole
D=b.copy()
for y in range(150,480):
    l,r=b[y,225:255].mean(0),b[y,1135:1165].mean(0); t=np.clip((xx-240)/910,0,1)[:,None]; D[y]=l*(1-t)+r*t
D=np.asarray(Image.fromarray(D.clip(0,255).astype('u1')).filter(ImageFilter.GaussianBlur(16))).astype('f4')
F=b*(1-w[...,None])+D*w[...,None]
im=Image.fromarray(F.clip(0,255).astype('u1')).convert('RGBA'); lg=Image.open('../../rulo/logolar/novikov.png').convert('RGBA'); lg=lg.crop(lg.split()[3].point(lambda v:255 if v>60 else 0).getbbox()); W=430; lg=lg.resize((W,int(W*lg.height/lg.width)),1)
im.alpha_composite(lg,((1400-W)//2,322-lg.height//2)); im.putalpha(al); im.save('p_novikov.png')
