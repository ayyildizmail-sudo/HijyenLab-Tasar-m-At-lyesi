import cv2,re,subprocess,sys,numpy as np
BG=np.array([253,246,243],"f4")
def isle(q,kaz=1.):
    q=q.astype('f4');A=q[...,3]/255;rgb=q[...,:3].max(2);g=1-np.clip((rgb-6)/50,0,1)
    kati=np.clip((A-.9)/.06,0,1)*g;q=q.copy();q[...,:3]=q[...,:3]*(1-kati[...,None])+np.array([150,148,146])*kati[...,None];g=g*(1-kati)
    parlak=cv2.GaussianBlur(((q[...,3]>250)&(rgb>120)).astype('f4'),(0,0),.8)[...,None];x=q[...,:3]*kaz*np.array([.998,.992,1.0]);x=np.where(x>225,225+27*(1-np.exp(-(x-225)/27)),x);q[...,:3]=q[...,:3]*(1-parlak)+x*parlak
    A=A*(1-g*.42);A=np.clip((A-.022)/.978,0,1);h,w=A.shape
    ix=np.arange(w)[None];iy=np.arange(h)[:,None];s=np.clip(np.minimum(np.minimum(ix,w-1-ix),np.minimum(iy,h-1-iy))/80,0,1);s=s*s*(3-2*s);A=A*(1-g*(1-s))
    return q[...,:3]*A[...,None]+BG*(1-A[...,None])
W,H=920,844
F=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset slow -crf 20 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an www/v/havlu2.mp4'.split(),stdin=subprocess.PIPE)
n=0
for f in list([16]*16)+list(range(16,179))+[178]*9:
    t=np.clip((f-88)/42,0,1);t=t*t*(3-2*t);i=isle(cv2.imread(f'an/f/{f:04d}.png',-1),1.115*(1-t)+1.035*t)[:H,:W];i=(i+np.random.default_rng(1).uniform(0,1,i.shape)*.0+.6).clip(0,255).astype('u1');F.stdin.write(i.tobytes());n+=1
    if n==1:cv2.imwrite('www/v/ilk2.webp',i,[cv2.IMWRITE_WEBP_QUALITY,86])
cv2.imwrite('www/v/son2.webp',i,[cv2.IMWRITE_WEBP_QUALITY,86]);F.stdin.close();F.wait();print(n)
exec(open('sayfa.py').read().split('T=np.zeros')[0])
T=np.zeros((844,2100,4),'f4')
for q,dx in zip(O[:2],(20,45)):T=ustu(T,q,dx,0)
cv2.imwrite('www/v/sahne2.webp',T.clip(0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,84])
h=open('www/index.html').read()
h=re.sub(r'<img class="gn".*?havlu">','<div class="gs"><img class="gn" src="/v/sahne2.webp" width="2100" height="844" alt="Logolu paket ve ahşap altlıkta rulo havlu"><div class="yr"></div></div>',h,count=1,flags=re.S)
h=h.replace('<img class="tl" src="/v/p3.webp" alt="">','<div class="tl yr2"></div>')
V='<video id="hvv" muted playsinline preload="none" width="920" height="844" poster="/v/ilk2.webp" aria-label="Rulo havlu açılıyor: 25×30 cm"></video>'
h=h.replace('<style>body{','<style>.gs{position:relative;margin-top:-18px}.gs .yr{position:absolute;left:55.95%;top:0;width:43.81%}#hvv{display:block;width:100%;height:auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 95%,transparent)}@media(max-width:760px){.gs{display:none}}</style><style>body{',1)
h+='<template id="hvt">'+V+'</template>'+'''<script>(()=>{const t=document.getElementById('hvt').content.firstElementChild.cloneNode(true),d=matchMedia('(max-width:760px)'),yer=()=>document.querySelector(d.matches?'.yr2':'.gs .yr').append(t);yer();d.addEventListener('change',yer);
const son=()=>{t.poster='/v/son2.webp';t.removeAttribute('src');t.load()};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){son();return}
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();t.src='/v/havlu2.mp4';t.play().catch(son)},{threshold:.55}).observe(t)})()</script>'''
open('www/index.html','w').write(h)
