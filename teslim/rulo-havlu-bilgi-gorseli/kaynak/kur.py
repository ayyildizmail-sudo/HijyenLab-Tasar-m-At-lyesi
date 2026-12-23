from PIL import Image, ImageFilter, ImageChops, ImageEnhance
import numpy as np
W,H=1620,2025; K=1.5
def bg(c1,c2,lx=.2,ly=.1,seed=1):
    y,x=np.mgrid[0:H,0:W]; d=np.hypot((x/W-lx),(y/H-ly)*1.1); t=np.clip(d/1.15,0,1)[...,None]
    a=np.array(c1)*(1-t)+np.array(c2)*t; r=np.random.default_rng(seed)
    p=np.asarray(Image.fromarray((r.random((H//3,W//3))*255).astype('u1')).resize((W,H),3)).astype('f4')/255-.5
    return Image.fromarray((a+p[...,None]*5+r.normal(0,1.6,(H,W,1))).clip(0,255).astype('u1')).convert('RGBA')
def put(c,im,w,xy,rot=0,sh=.5,dx=18,dy=26,bl=30,col=(0,0,0),tint=None):
    im=im.resize((int(w*K),int(w*K*im.height/im.width)),3).rotate(rot,3,expand=True); x,y=int(xy[0]*K),int(xy[1]*K)
    if tint: 
        a=im.split()[3]; t=Image.new('RGB',im.size,tint); im=ImageChops.multiply(im.convert('RGB'),t); im.putalpha(a)
    A=Image.new('L',c.size,0); A.paste(im.split()[3],(x,y))
    for o,b,s in ((1,bl,sh),(.22,7,sh*.9)):
        m=ImageChops.offset(A,0,0); q=Image.new('L',c.size,0); q.paste(A,(int(dx*o*K),int(dy*o*K))); q=q.filter(ImageFilter.GaussianBlur(b*K/1.5)).point(lambda v:int(v*s)); c.paste(Image.new('RGBA',c.size,col+(255,)),(0,0),q)
    L=Image.new('RGBA',c.size,(0,0,0,0)); L.paste(im,(x,y)); c.alpha_composite(L); return c
o=lambda f:Image.open(f).convert('RGBA')
def crop(im): return im.crop(im.split()[3].point(lambda v:255 if v>30 else 0).getbbox())
PB,PK=crop(o('../y/mk_beyaz.png')),crop(o('../y/mk_kobalt.png')); RX,GS,NV=crop(o('p_rixos.png')),crop(o('p_gurkan.png')),crop(o('p_novikov.png')); ac=o('acik.png'); a2=o('acik2.png').transpose(0)
# 1 zumrut: gercek acik havlu + beyaz paket
c=bg((30,92,78),(9,40,34),.15,.2)
put(c,ac,960,(130,350),0,.5,16,34,44,(2,18,14),(255,253,248)); put(c,RX,660,(60,744),5,.5,12,20,24,(2,18,14))
c.convert('RGB').resize((1080,1350),1).save('bg_zumrut.png')
# 2 antrasit: sitedeki ahsap altlikta rulo havlular + musteri paketi
from PIL import ImageDraw
t=o('tahta.webp'); a=t.split()[3].point(lambda v:max(0,min(255,int((v-215)*6.4)))); a=a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)); t.putalpha(a); t=crop(t)
c=bg((92,84,80),(30,27,27),.5,.40)
q=Image.new('L',c.size,0); ImageDraw.Draw(q).ellipse([int(v*K) for v in (70,800,1030,925)],fill=205); q=q.filter(ImageFilter.GaussianBlur(34)); c.paste(Image.new('RGBA',c.size,(8,6,5,255)),(0,0),q)
put(c,t,940,(70,372),0,.35,0,14,26,(8,6,5)); put(c,NV,640,(372,780),3,.6,10,20,24,(8,6,5))
c.convert('RGB').resize((1080,1350),1).save('bg_antrasit.png')
# 3 kiremit: iki gercek rulo + beyaz paket
c=bg((206,122,92),(160,78,56),.2,.15)
put(c,a2,800,(-2,330),0,.45,16,30,40,(70,22,10),(255,253,248)); put(c,GS,640,(366,750),-5,.48,12,20,24,(70,22,10))
c.convert('RGB').resize((1080,1350),1).save('bg_kiremit.png')
