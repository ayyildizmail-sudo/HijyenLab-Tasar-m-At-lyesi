import cv2,re,json,numpy as np
O=[]
for k in'123':
    q=cv2.imread(f'o{k}.png',-1).astype('f4');A=q[...,3]/255;rgb=q[...,:3].max(2)
    golge=1-np.clip((rgb-6)/50,0,1);A=A*(1-golge*.42);A=np.clip((A-.022)/.978,0,1)
    y,x=np.where(A>.004);hh,ww=A.shape;ex=np.zeros_like(A);bx=(x.min(),x.max(),y.min(),y.max());ix=np.arange(ww)[None];iy=np.arange(hh)[:,None]
    sol=np.clip(np.minimum(np.minimum(ix-bx[0],bx[1]-ix),np.minimum(iy-bx[2],bx[3]-iy))/90,0,1)**1.3;A=A*(1-golge*(1-sol));q[...,3]=A*255;O.append(q)
def ustu(T,q,dx,dy):
    q=cv2.warpAffine(q,np.float32([[1,0,dx],[0,1,dy]]),(T.shape[1],T.shape[0]));a=q[...,3:]/255;b=T[...,3:]/255;o=a+b*(1-a);T[...,:3]=np.where(o>0,(q[...,:3]*a+T[...,:3]*b*(1-a))/np.maximum(o,1e-5),0);T[...,3:]=o*255;return T
T=np.zeros((760,2100,4),'f4')
for q,dx in zip(O,(20,45,95)):T=ustu(T,q,dx,-62)
cv2.imwrite('sahne.png',T.clip(0,255).astype('u1'));cv2.imwrite('www/v/sahne.webp',T.clip(0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,84])
for n,q in zip(('p1','p2','p3'),O):
    y,x=np.where(q[...,3]>6);cv2.imwrite(f'www/v/{n}.webp',q[y.min():y.max()+1,x.min():x.max()+1].clip(0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,84])
d=json.load(open('stil/calisma/kaynak/stil/paketler.json'))['paketler']['urun-10']
css='\n'.join(re.sub(r'^\s*<style[^>]*>|</style>\s*$','',open('stil/calisma/kaynak/stil/parca/'+f).read()) for f in d)
css+='''
.pr{max-width:1100px;margin:0 auto}.pr .gn{display:block;width:100%;height:auto;margin:6px 0 2px}.pr .tl{display:none}
.pr ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:32% 26% 42%}.pr li{text-align:center;padding:0 10px}.pr li b{display:block;color:#1638c4;font-size:19px;margin-bottom:4px}.pr li span{color:#4a5568;font-size:15px}
@media(max-width:760px){.pr .gn{display:none}.pr ol{grid-template-columns:1fr 1fr;row-gap:22px}.pr li{padding:0 4px;display:flex;flex-direction:column;justify-content:flex-end}.pr li:nth-child(3){grid-column:1/3}.pr .tl{display:block;width:100%;height:auto;margin:0 0 10px}.pr ol{margin-top:22px}.pr li:nth-child(1) .tl{margin-bottom:30px}.pr li:nth-child(3) .tl{max-width:340px;margin-left:auto;margin-right:auto}}
'''
S='''<section class="bolum z" id="hv"><div class="ic"><h2>Küçük paketten büyük havlu</h2><p style="margin:6px 0 0">17 cm'lik paketten 25×30 cm'lik yumuşak bir havlu çıkar.</p><div class="pr"><img class="gn" src="/v/sahne.webp" width="2100" height="760" alt="Logolu paket, ahşap altlıkta rulo havlu ve açılmış 25×30 cm havlu"><ol><li><img class="tl" src="/v/p1.webp" alt=""><b>Paketi açın</b><span>Tek tek paketli, 17 cm</span></li><li><img class="tl" src="/v/p2.webp" alt=""><b>Ruloyu alın</b><span>Sıcak ya da soğuk</span></li><li><img class="tl" src="/v/p3.webp" alt=""><b>Havluyu açın</b><span>25×30 cm, yumuşak ve dayanıklı</span></li></ol></div></div></section>
'''
h=open('rulo.html').read().replace('<section class="koku">',S+'<section class="koku">',1)
open('www/index.html','w').write('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font-family:system-ui,sans-serif}</style><style>'+css+'</style><body>'+h)
