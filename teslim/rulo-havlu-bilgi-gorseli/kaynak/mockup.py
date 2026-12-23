"""Depodaki orijinal 25x30 rulo havlu mockup'indan bos ambalaj cikarir, logo ve yaziyi net basar."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
W,H=2800,1274; R='../ref/'; R2='../ref2/'
def load(p): return Image.open(p).convert('RGBA').resize((1400,637),3)
a=np.asarray(load(R+'a2.png')).astype('f4'); g=np.asarray(load(R2+'gurkan_beyaz_25x30.png')).astype('f4'); 
la=a[...,:3].mean(2); lg=g[...,:3].mean(2)
m=np.minimum(a[...,3],g[...,3])/255
# parlaklik esitle, logolari iki resmin en acigiyla sil
x=np.zeros_like(m,bool); x[:, :330]=True; x[:,1060:]=True; ok=x&(m>.98)
k=np.polyfit(la[ok],lg[ok],1); print('esleme',k, 'fark',np.abs(la*k[0]+k[1]-lg)[ok].mean())
la=la*k[0]+k[1]; L=np.maximum(la,lg)
# kalan logo izleri: orta bolgeyi yumusat
Li=Image.fromarray(L.clip(0,255).astype('u1')); big=np.asarray(Li.filter(ImageFilter.MaxFilter(23)).filter(ImageFilter.GaussianBlur(14))).astype('f4')
yy,xx=np.mgrid[0:637,0:1400]; box=np.zeros((637,1400),'u1'); box[95:560,345:1050]=255
bw=np.asarray(Image.fromarray(box).filter(ImageFilter.GaussianBlur(26)))/255.
L=L*(1-bw)+big*bw
# temiz siluet
A=Image.fromarray((m*255).astype('u1')).point(lambda v:255 if v>200 else 0)
A=A.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(9)).resize((W,H),3).filter(ImageFilter.GaussianBlur(5)).point(lambda v:max(0,min(255,int((v-118)*12))))
L=np.asarray(Image.fromarray(L.clip(0,255).astype('u1')).resize((W,H),3).filter(ImageFilter.GaussianBlur(1.2))).astype('f4')/255
def print_(ink):
    p=Image.new('RGBA',(W,H),ink+(0,)); lg=Image.open('../logo-kobalt.png').split()[3]; w=int(.262*W); lg=lg.resize((w,int(w*lg.height/lg.width)),3)
    q=Image.new('L',(W,H),0); q.paste(lg,(int(.218*W),int(.50*H-lg.height/2)+10))
    d=ImageDraw.Draw(q); d.rectangle((int(.500*W),int(.402*H),int(.500*W)+4,int(.612*H)),fill=190)
    f=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Light.otf',145); d.text((int(.521*W),int(.475*H)),'Islak havlu',font=f,fill=255,anchor='lm')
    f=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Regular.otf',46); d.text((int(.523*W),int(.575*H)),'Rulo · 25×30 cm',font=f,fill=235,anchor='lm')
    return np.asarray(q)[...,None]/255.
mk=print_((0,0,0)); l=L[...,None]
for n,ink in (('beyaz',(11,34,134)),('kobalt',(255,255,255))):
    if n=='beyaz': c=(l**.9)*np.array([252,252,253])
    else: # orijinal mavi mockup ile ayni ton
        t=np.clip((l-.45)/.55,0,1); c=np.array([8,24,110])*(1-t)+np.array([22,54,204])*t
    c=c*(1-mk)+np.array(ink)*(.82+.18*l)*mk
    Image.fromarray(np.dstack([c.clip(0,255),np.asarray(A)]).astype('u1')).save(f'mk_{n}.png')
