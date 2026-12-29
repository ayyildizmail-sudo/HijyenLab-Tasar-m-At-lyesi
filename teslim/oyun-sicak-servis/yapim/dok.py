from PIL import Image; import numpy as np
S='/tmp/claude-0/s/063606834060/scratchpad/'; H=S+'seo/onizleme/hl-gorsel/'
def kirp(im):
    a=np.array(im); m=a[...,3]>235; ys,xs=np.where(m); a[~m,3]=0; return Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1])
kirp(Image.open('c_rulo_mavi2.png').convert('RGBA')).resize((1000,int(1000*.45))).save('p_rulo.png')
k=kirp(Image.open('c_katli_beyaz2.png').convert('RGBA')); k.resize((1000,int(1000*k.height/k.width))).save('p_katli.png')
o=kirp(Image.open(H+'numune-oshibori.webp').convert('RGBA')); o=o.resize((1000,int(1000*o.height/o.width)),3)
a=np.array(o).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
bl=np.clip(((b-r)-14)/110,0,1)[...,None]             # mavi baski -> beyaz
L=a[...,:3].max(2,keepdims=True)/255
c=np.array([238,104,22.])
a[...,:3]=np.clip(c*(L**1.6)*(1-bl)+252*bl+np.clip(L-.96,0,1)*400*(1-bl),0,255); Image.fromarray(a.astype('uint8')).save('p_osh.png')
for f in ('p_rulo','p_katli','p_osh'): print(f,Image.open(f+'.png').size)
h=Image.open(S+'seo/onizleme/sayfa-gorsel/islak-havlu-isiticisi-bm41-on.webp').convert('RGBA'); print(h.size); kirp(h).save('isi_on.png'); print(Image.open('isi_on.png').size)
