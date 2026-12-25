import json
D=json.load(open('n_c.json'));J=D['J'];px,py,pw,ph=D['p']
fc=open('v.html').read().split('<style>')[1].split('*{margin:0}')[0]
fl=''.join(f'<img class=g src=n_c{k}.png style="left:{x}%;top:{y}%;width:{w}%;height:{h}%"><img class=f src=n_c{k}.png style="left:{x}%;top:{y}%;width:{w}%;height:{h}%">' for k,(x,y,w,h) in enumerate(J))
html='''<!doctype html><meta charset=utf-8><style>'''+fc+'''*{margin:0}body{width:1080px;height:1920px;overflow:hidden;font-family:BG;color:#fff;background:#b8321c}
#z{position:absolute;inset:0;background:radial-gradient(ellipse 900px 1000px at 50% 50%,#f0643f,#d6452a 55%,#a82c18)}
.gr{position:absolute;inset:0;background:url(gren.png);mix-blend-mode:overlay;opacity:.45}
.w{position:absolute;left:0;width:1080px;text-align:center;top:236px;font:800 390px/.9 BG;font-stretch:78%;letter-spacing:-.02em;white-space:nowrap;opacity:0}
.h{position:absolute;left:72px;top:236px;font:800 150px/.98 BG;font-stretch:80%;letter-spacing:-.012em;white-space:nowrap}
#v{position:absolute;inset:0;perspective:2100px;perspective-origin:50% 45%}
#p{position:absolute;left:60px;top:750px;width:960px;height:504.5px;transform-style:preserve-3d}
#p img{position:absolute;backface-visibility:visible}.tam{left:0;top:0;width:100%;height:100%}
.g{filter:brightness(0) blur(9px)}#yer{position:absolute;left:0;top:0;width:100%;height:100%;filter:brightness(0) blur(26px);opacity:.42}
#ku{-webkit-mask:url(n_son.png) 0 0/100% 100%;position:absolute;inset:0;overflow:hidden}#ku i{position:absolute;top:-60%;height:220%;width:190px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);transform:rotate(20deg)}
#son{position:absolute;left:78px;top:1375px}</style>
<div id=z></div><div class=w id=w0>SARI</div><div class=w id=w1>SİYAH</div><div class=w id=w2>İMZA</div>
<div class=h id=h0>Bir paket<br>nasıl giyinir?</div>
<div id=v><div id=p><img id=yer src=n_son.png><img class=tam id=bos src=n_bos.png>'''+fl+f'''<img class="tam g" id=sg src=n_siyah.png><img class=tam id=sy src=n_siyah.png>
<img class=g id=lg src=n_para.png style="left:{px}%;top:{py}%;width:{pw}%;height:{ph}%"><img id=lo src=n_para.png style="left:{px}%;top:{py}%;width:{pw}%;height:{ph}%"><img class=tam id=ph src=n_son.png><div id=ku><i></i></div></div></div>
<div class=h id=h1>Kenarına kadar<br>baskı.</div><div class=h id=h2>Boş yer<br>bırakmadık.</div>
<div id=son><div style="font:500 42px/1.32 BG">Logonuzu gönderin, tasarımınız<br>en geç 2 saatte ücretsiz gelsin.</div><div style="font:800 50px/1 BG;font-stretch:88%;margin-top:34px">WhatsApp 0542 569 98 69</div></div>
<img src=logo-w.png style="position:absolute;right:72px;top:92px;width:170px"><div class=gr></div>'''+'''<script>
const cl=x=>Math.min(1,Math.max(0,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,mx=(a,b,k)=>a+(b-a)*k;
const sn=x=>x*x*(3-2*x);const $=i=>document.getElementById(i),F=[...document.querySelectorAll('.f')],G=[...document.querySelectorAll('.g')].slice(0,F.length),N=F.length;
const vur=(t,b,g)=>{const q=t-b;return q>0&&q<.55?Math.exp(-q*8)*Math.cos(q*26)*g:0};
const yazi=(e,t,a,b,dy=60)=>{const g=eo(pr(t,a,a+.35)),c=ei(pr(t,b-.25,b));e.style.opacity=g*(1-c);e.style.transform=`translateY(${(1-g)*dy-c*dy}px)`};
window.kare=t=>{
 // kelimeler
 h0.style.opacity=1-pr(t,1.15,1.4);h0.style.transform=`translateY(${-60*ei(pr(t,1.1,1.4))}px)`;
 yazi(w0,t,1.35,4.0,160);yazi(w1,t,4.05,5.95,160);yazi(w2,t,6.0,7.75,160);yazi(h1,t,8.7,10.35);yazi(h2,t,10.75,99);
 let s=0;
 // çiçekler tek tek
 F.forEach((e,k)=>{const a=1.35+k*.24,b=a+.62,g=pr(t,a,b),d=ei(g),z=820*(1-d);
  e.style.opacity=t<a?0:cl(g*5);e.style.transform=`translateZ(${2+z}px) rotateX(${(k%2?-1:1)*150*(1-d)}deg) rotateZ(${(k%3-1)*160*(1-d)}deg)`;
  G[k].style.opacity=t<a||t>=b?0:.5*d;G[k].style.transform=`translate(${50*(1-d)}px,${30*(1-d)}px) translateZ(1px) scale(${1+.25*(1-d)})`;s+=vur(t,b,.35)});
 // siyah
 {const g=eo(pr(t,4.05,4.75)),d=Math.pow(pr(t,5.15,5.45),4),z=mx(1500,430,g)*(1-d);sy.style.opacity=t<4.05?0:1;sy.style.transform=`translateZ(${4+z}px) rotateZ(${9*(1-g)}deg)`;
  sg.style.opacity=t<4.05||t>5.45?0:.34*g+.3*d;sg.style.transform=`translate(${46*(1-d)}px,${34*(1-d)}px) translateZ(3px)`;s+=vur(t,5.45,1.5)}
 // logo: madeni para
 {const g=pr(t,6.0,7.2),z=780*(1-Math.pow(g,2.2))*(g<1?1:0);lo.style.opacity=t<6?0:1;lo.style.transform=`translateZ(${6+z}px) rotateX(${-1080*(1-g*(2-g))}deg)`;
  $('lg').style.opacity=t<6||g>=1?0:.45*g;$('lg').style.transform=`translate(${z*.06}px,${z*.05}px) translateZ(5px)`;s+=vur(t,7.2,1.2)}
 ph.style.opacity=pr(t,7.5,7.8);ph.style.transform='translateZ(8px)';
 // kamera
 const ac=eo(pr(t,-.6,.7)),yat=io(pr(t,7.65,8.6)),yak=io(pr(t,8.3,9.0)),uz=io(pr(t,10.2,10.95)),m=yak*(1-uz);
 const rx=mx(54,0,yat)+2.2*s,rz=mx(mx(-34,16,pr(t,0,7.7)),mx(-14,0,uz),yat);
 const sc=mx(mx(.93,1.0,pr(t,0,7.5)),.86,uz)+.95*m-.012*s+.24*sn(pr(t,11.2,15.4));
 const kx=m*mx(-420,430,io(pr(t,8.6,10.5))),ky=m*mx(60,-40,pr(t,8.6,10.4));
 p.style.transform=`translate(${kx}px,${ky+mx(60,0,yat)+110*m}px) scale3d(${sc},${sc},${sc}) rotateX(${rx}deg) rotateZ(${rz}deg)`;
 yer.style.transform=`translate(${mx(26,18,yat)}px,${mx(40,34,yat)}px) translateZ(-30px)`;bos.style.transform='translateZ(0)';
 ku.style.transform='translateZ(9px)';ku.style.opacity=(t>7.8)?1:0;
 ku.firstChild.style.left=(t<10.3?-30+150*io(pr(t,8.7,10.1)):-30+150*io(pr(t,12.2,14)))+'%';
 const f=eo(pr(t,11.1,11.6));son.style.opacity=f;son.style.transform=`translateY(${(1-f)*40}px)`;
};kare(0)</script>'''
open('v2.html','w').write(html)
