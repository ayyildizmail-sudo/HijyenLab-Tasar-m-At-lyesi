# Tek rulo kesimi + bos tahta katmani
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
src=Image.open('pk/rulolar_site.png').convert('RGBA'); a=np.array(src).astype(np.float32)
W,H=src.size
def chaikin(p,n=4):
    for _ in range(n):
        q=[]
        for i in range(len(p)):
            x0,y0=p[i]; x1,y1=p[(i+1)%len(p)]
            q+= [(.75*x0+.25*x1,.75*y0+.25*y1),(.25*x0+.75*x1,.25*y0+.75*y1)]
        p=q
    return p
poly=[(630,258),(650,246),(700,241),(800,241),(900,243),(1000,246),(1100,251),(1200,259),(1250,266),(1300,274),(1350,282),(1400,292),
      (1440,302),(1470,322),(1490,350),(1499,392),(1497,440),(1484,478),(1462,505),(1432,522),(1400,527),
      (1300,518),(1200,504),(1100,492),(1000,481),(900,470),(800,456),(700,439),(650,424),(622,409),(608,390),(604,350),(606,318),(614,284)]
S=4
m=Image.new('L',(W*S,H*S),0); ImageDraw.Draw(m).polygon([(x*S,y*S) for x,y in chaikin(poly)],fill=255)
m=m.resize((W,H),Image.LANCZOS)
mk=np.array(m).astype(np.float32)/255
R,G,B=a[...,0],a[...,1],a[...,2]
yy=np.arange(H)[:,None]
wood=np.clip(((R-B)-42)/22,0,1)*(np.arange(W)[None,:]>645)
xx=np.arange(W)[None,:]
wood=np.where((xx>1370)&(yy<516),0,wood)          # tahta tonlari
mk*=np.where(yy>380,1-wood,1)
mk=np.array(Image.fromarray((mk*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))).astype(np.float32)/255
roll=a.copy(); roll[...,3]=mk*255
x0,y0,x1,y1=596,234,1506,534
Image.fromarray(roll.astype(np.uint8)).crop((x0,y0,x1,y1)).save('tek/roll1.png')

# bos tahta: ust yuz sentetik, yan bant fotograftan kaydirilarak
cx,cy,rx,ry=1126,445,650,56
xs=np.arange(W); u=np.clip((xs-cx)/rx,-1,1); s=np.sqrt(np.clip(1-u*u,0,1))
yt=cy+ry*s
out=np.zeros_like(a)
# yan bant
ph=a.copy(); ph[560:,:,3]=np.where(ph[560:,:,3]<235,0,ph[560:,:,3])
sh=40
for x in range(476,1778):
    if s[x]<=0: continue
    col=ph[:,x]; al=col[:,3]
    ys=np.where(al>200)[0]
    if len(ys)==0: continue
    yb=ys.max()
    t0=int(yt[x])
    if yb<=t0+sh+5: continue
    seg=col[t0+sh:yb+1]
    n=yb+1-t0
    idx=np.linspace(0,len(seg)-1,n)
    out[t0:yb+1,x]=seg[np.round(idx).astype(int)]
# ust yuz
tex=Image.fromarray(a[560:650,500:1750].astype(np.uint8)).convert('RGB').resize((2*rx,2*ry+4),Image.LANCZOS)
t=np.array(tex).astype(np.float32)
base=np.array([233,212,172],np.float32)
t=base*.62+t*.38
gy=np.linspace(1.04,.97,t.shape[0])[:,None,None]; t*=gy
m2=Image.new('L',(W*S,H*S),0); ImageDraw.Draw(m2).ellipse([(cx-rx)*S,(cy-ry)*S,(cx+rx)*S,(cy+ry)*S],fill=255)
m2=np.array(m2.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
top=np.zeros_like(a); top[cy-ry-2:cy-ry-2+t.shape[0],cx-rx:cx+rx,:3]=t; top[...,3]=m2*255
# kenar parlama (on dudak)
rim=np.zeros((H,W),np.float32)
for x in range(cx-rx,cx+rx):
    y=yt[x]; iy=int(y)
    if 0<iy<H-3: rim[iy-1:iy+2,x]=1
rim=np.array(Image.fromarray((rim*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)/255
al=top[...,3:4]/255
res=out.copy()
res[...,:3]=res[...,:3]*(1-al)+top[...,:3]*al
res[...,3]=np.maximum(res[...,3],top[...,3])
res[...,:3]=res[...,:3]+rim[...,None]*np.array([18,16,10])*res[...,3:4]/255
Image.fromarray(np.clip(res,0,255).astype(np.uint8)).save('tek/plate_empty.png')
# onizleme
bg=Image.new('RGBA',(W,H),(12,31,102,255)); bg.alpha_composite(Image.fromarray(np.clip(res,0,255).astype(np.uint8)))
r1=Image.open('tek/roll1.png'); bg2=Image.new('RGBA',r1.size,(12,31,102,255)); bg2.alpha_composite(r1)
pv=Image.new('RGB',(W,H+r1.size[1]),(0,0,0)); pv.paste(bg.convert('RGB'),(0,0)); pv.paste(bg2.convert('RGB'),(0,H))
pv.resize((W//2,(H+r1.size[1])//2)).save('tek/prev.png')
