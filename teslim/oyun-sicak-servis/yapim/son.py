# cizimleri siteye hazirla
from PIL import Image; import numpy as np,json,glob,os
D='/dev/shm/oy/'; O='site/'; H='../seo/onizleme/hl-gorsel/'
Image.open(D+'bos.png').convert('RGB').save(O+'sahne.jpg',quality=86,optimize=True)
kut={}
for f in sorted(glob.glob(D+'[012][imk][ab].png')):
    n=os.path.basename(f)[:3]; a=np.array(Image.open(f).convert('RGBA')).astype(float); al=a[...,3]/255; koyu=a[...,:3].max(2)<14
    al2=np.where(koyu&(al<.92),al*.32,al); al2[al2<.012]=0; a[...,3]=al2*255; im=Image.fromarray(a.astype('uint8'))
    for j in(0,1):
        s=(0 if n[2]=='a' else 2)+j; y0,y1=(270,860) if s<2 else (480,1010); x0,x1=(60,540) if j==0 else (540,1020)
        im.crop((x0,y0,x1,y1)).save(f'{O}m{s}{n[0]}{n[1]}.webp',quality=84,method=5); kut[s]=[x0/1080,y0/1800,(x1-x0)/1080,(y1-y0)/1800]
for p in('rulo','osh','katli'):
    a=np.array(Image.open(D+f'paket_{p}.png').convert('RGBA')).astype(float); al=a[...,3]/255; k=(a[...,:3].max(2)<14)&(al<.92); al=np.where(k,al*.6,al); al[al<.012]=0; a[...,3]=al*255
    Image.fromarray(a.astype('uint8')).save(f'{O}p_{p}.webp',quality=88,method=5)
b=Image.open('c_rulo_beyaz2.png').convert('RGBA'); a=np.array(b); m=a[...,3]>235; ys,xs=np.where(m); al=Image.fromarray((a[...,3]*(m)).astype('uint8')).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
w=Image.open(H+'baskisiz-rulo.webp').convert('RGB'); q=np.array(w).astype(int); print('bos paket',w.size,al.size)
json.dump(kut,open('kut.json','w')); print(kut); print(sum(os.path.getsize(x) for x in glob.glob(O+'*'))//1024,'KB')
