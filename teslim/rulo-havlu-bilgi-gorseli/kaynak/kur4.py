"""Zemin: kullanicinin tas zeminli paket fotografi. Paket ve havlu gercek fotograf, ayni olcekte (rulo boyu = paket boyu x 0.76)."""
from PIL import Image, ImageOps, ImageFilter, ImageChops
import numpy as np, cv2, sys
W,H=1620,2025; K=1.5
def zemin(c1,c2):
    im=np.array(ImageOps.exif_transpose(Image.open('/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d/be998c52-image.jpg')).convert('L')).astype('f4')
    t=im[30:930,20:1145]; t=np.rot90(t); t=cv2.resize(t.copy(),(W,H),interpolation=cv2.INTER_CUBIC)
    d=t-cv2.GaussianBlur(t,(0,0),90)      # damar ve doku kalir, isik lekesi gider
    y,x=np.mgrid[0:H,0:W]; r=np.clip(np.hypot(x/W-.12,(y/H-.12)*1.15)/1.15,0,1)[...,None]
    a=np.array(c1)*(1-r)+np.array(c2)*r; n=np.random.default_rng(3).normal(0,2.2,(H,W,1))
    return Image.fromarray((a*(1+d[...,None]/105)+n).clip(0,255).astype('u1')).convert('RGBA')
def put(c,f,w,cx,cy,rot,h,col):
    im=Image.open(f); im=im.resize((int(w*K),int(w*K*im.height/im.width)),1).rotate(rot,3,expand=True); x,y=int(cx*K-im.width/2),int(cy*K-im.height/2)
    A=Image.new('L',c.size,0); A.paste(im.split()[3],(x,y))
    for dx,dy,b,s in ((h*.9,h*1.3,h*1.1,.42),(h*.35,h*.5,h*.4,.45),(2,3,4,.55)):
        q=ImageChops.offset(A,int(dx),int(dy)).filter(ImageFilter.GaussianBlur(b)).point(lambda v:int(v*s)); c.paste(Image.new('RGBA',c.size,col+(255,)),(0,0),q)
    L=Image.new('RGBA',c.size,(0,0,0,0)); L.paste(im,(x,y)); c.alpha_composite(L)
def yap(ad,c1,c2,s,parca):
    c=zemin(c1,c2)
    for a in parca: put(c,*a,s)
    c.convert('RGB').resize((1080,1350),1).save(f'bg_{ad}.png')
P=780; yap('zeytin',(112,122,86),(52,60,38),(16,20,8),[('rulo_ic.png',P*.76,682,578,-2,26),('paket_dresort_duz.png',P,456,950,.9,30)])
P=840; yap('petrol',(52,104,112),(14,42,50),(3,14,18),[('rulo_kapali.png',P*.76,660,535,-.6,34),('paket_fs.png',P,494,862,-.2,30)])
P=780; yap('kiremit',(186,104,68),(112,50,30),(38,12,4),[('rulo_ic.png',P*.76,682,578,-2,26),('paket_fix.png',P,456,950,0,30)])
