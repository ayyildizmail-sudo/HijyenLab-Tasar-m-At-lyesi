from PIL import Image, ImageFilter, ImageEnhance, ImageChops
import numpy as np, sys, os
G=os.path.dirname(os.path.abspath(__file__))
K=G+'/kes/'; W,H=1680,860
def zemin(ad,ofs=(0.5,0.5),parl=1.0):
    im=Image.open(G+'/bg/h'+ad+'.jpg').convert('RGB')
    s=max(W/im.width,H/im.height)*1.02
    im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
    x=int((im.width-W)*ofs[0]); y=int((im.height-H)*ofs[1])
    return ImageEnhance.Brightness(im.crop((x,y,x+W,y+H))).enhance(parl)
def golge(al,ofs,blur,op):
    a=al.filter(ImageFilter.GaussianBlur(blur)).point(lambda v:int(v*op))
    return a,ofs
def koy(sahne,ad,cx,cy,boy,aci,isik=1.0):
    p=Image.open(K+ad+'.png').convert('RGBA')
    s=boy/p.width; p=p.resize((int(p.width*s),int(p.height*s)),Image.LANCZOS)
    p=ImageEnhance.Brightness(p).enhance(isik)
    p=p.rotate(aci,resample=Image.BICUBIC,expand=True)
    al=p.split()[3]
    x=int(cx-p.width/2); y=int(cy-p.height/2)
    sh=Image.new('L',sahne.size,0)
    for (dx,dy,bl,op) in [(3,4,3,.55),(10,14,12,.34),(26,36,34,.22)]:
        a=al.filter(ImageFilter.GaussianBlur(bl)).point(lambda v,op=op:int(v*op))
        tmp=Image.new('L',sahne.size,0); tmp.paste(a,(x+dx,y+dy))
        sh=ImageChops.lighter(sh,tmp) if False else Image.fromarray(np.clip(np.array(sh,np.float32)+np.array(tmp,np.float32)*(1-np.array(sh,np.float32)/255),0,255).astype(np.uint8))
    koyu=Image.new('RGB',sahne.size,(8,12,28))
    sahne=Image.composite(koyu,sahne,sh)
    sahne.paste(p,(x,y),p)
    return sahne
def bitir(s,sicak=0.06,vin=0.28):
    a=np.array(s,np.float32)/255
    a[:,:,0]*=1+sicak; a[:,:,1]*=1+sicak*.45; a[:,:,2]*=1-sicak*.35
    yy,xx=np.mgrid[0:H,0:W]; d=np.sqrt(((xx-W*.45)/W)**2+((yy-H*.38)/H)**2)
    a*= (1-vin*np.clip(d-.2,0,1)**1.4)[:,:,None]
    # ışık: sol üstten hafif
    a*= (1+.06*(1-xx/W)*(1-yy/H))[:,:,None]
    return Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))
DUZEN=[('dt2',520,610,560,-12,1.13),('mi1',1170,600,560,11,1.0),('mi2',560,300,580,9,1.02),
       ('dt1',1130,290,560,-6,1.13),('mv',840,470,610,2,1.12)]
for ad,ofs,parl,sic in [('15307542',(0.5,0.5),1.0,.05),('531905',(0.5,0.35),.92,.03),('5912576',(0.5,0.5),1.15,.08)]:
    s=zemin(ad,ofs,parl)
    for d in DUZEN: s=koy(s,*d)
    s=bitir(s,sic)
    s.save(G+'/sahne_'+ad+'.jpg',quality=92)
    s.resize((840,430),Image.LANCZOS).save(G+'/kucuk_'+ad+'.jpg',quality=88)
print('tamam')
