h=open('film/index.html').read(); bas=h[:h.index('#serit{')]; css=h[h.index('.kam{'):h.index('</style>')]
X=bas+'.l{position:absolute;inset:0;overflow:hidden}'+css+'''.dr{font:600 66px/1 B;letter-spacing:-.01em}
</style></head><body><div id="root" data-composition-id="root" data-start="0" data-duration="10.6" data-width="1080" data-height="1920"><div id="sahne"></div>
<div class="l" style="mix-blend-mode:screen" id="bk"><video id="buhar" class="clip" src="a/buhar.mp4" muted playsinline data-start="0" data-duration="4.4" data-track-index="2" style="position:absolute;left:-10px;top:345px;width:1080px;height:900px"></video></div>
<div class="l" id="ust"></div>
<div class="t kel golge" id="k1" style="top:300px">Kışın sıcak.</div><div class="t dr golge" id="d1" style="top:506px">70–80 °C</div>
<div class="t kel" id="k2" style="top:300px;color:#1d3140">Yazın soğuk.</div><div class="t dr" id="d2" style="top:506px;color:#1d3140">+4 °C</div>
<div class="t soru golge" id="f" style="top:272px;font-size:98px"><div class="sat">Dört mevsim</div><div class="sat">sizin logonuzla.</div></div>
<div class="t" id="alt" style="top:1390px;font:600 44px/1.2 B">Logonuza özel rulo ıslak havlu</div><img id="logo" src="a/logo-beyaz.png" style="position:absolute;left:456px;top:1456px;width:168px"><div class="t" id="ilet" style="top:1550px;font:600 35px/1.2 B">www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69</div>
</div><script>
const P=90,B={vom:[900,315.6],cotto:[900,315.6],dresort:[900,311.3],rulo:[688,149.6],acik:[688,725.8]};
// cm: paket 17, rulo 13 -> olcek o ile birlikte kuculur
const u=(ad,o,cx,cy,r)=>{const W=B[ad][0]+2*P,h=B[ad][1]+2*P;return `<div class="u" style="left:${cx+80-W*o/2}px;top:${cy+80-h*o/2}px;width:${W*o}px;height:${h*o}px;transform:rotate(${r}deg)"><img src="a/${ad}_g.png"><img src="a/${ad}.png"></div>`};
const L=(i,z,ic)=>`<div class="l" id="s${i}"><div class="kam" id="c${i}"><img class="z" src="a/z_${z}.jpg">${ic}<img class="pen" id="p${i}" src="a/pen${i}.png"></div></div>`;
sahne.innerHTML=L(0,'kis',u('rulo',.84,550,1130,-3)+u('vom',.84,540,1410,3));
ust.innerHTML=L(1,'yaz',u('acik',.84,550,925,-3)+u('dresort',.84,540,1425,2))+L(2,'son',u('vom',.64,510,655,-2.5)+u('dresort',.64,570,868,1.8)+u('cotto',.64,505,1080,-1.5)+u('rulo',.64,560,1262,1));
document.querySelectorAll('.kel,.sat,.dr').forEach(e=>{e.innerHTML=[...e.textContent].map(c=>c==' '?' ':`<span class="h"><i>${c}</i></span>`).join('')});
const tl=gsap.timeline({paused:true}),H=q=>q+' i';
const gir=(q,t,s=.03)=>tl.fromTo(H(q),{yPercent:165},{yPercent:0,duration:.55,ease:'expo.out',stagger:s},t),cik=(q,t)=>tl.to(H(q),{yPercent:-165,duration:.3,ease:'power2.in',stagger:.012},t);
const mas=(q,a,t)=>{const o={p:-22},e=document.querySelector(q),y=()=>{const m=`linear-gradient(${a}deg,#000 ${o.p}%,rgba(0,0,0,0) ${o.p+22}%)`;e.style.webkitMaskImage=m;e.style.maskImage=m};y();tl.to(o,{p:101,duration:1.0,ease:'power2.inOut',onUpdate:y},t)};
[[0,0,4.8],[1,3.6,7.8],[2,6.7,10.6]].forEach(([i,a,b])=>{tl.fromTo('#c'+i,{scale:i==2?1.05:1,rotation:i%2?.4:-.4},{scale:i==2?1:1.06,rotation:0,duration:b-a,ease:i==2?'power2.out':'sine.inOut'},a)});
tl.fromTo('#p0',{x:-35,y:-20},{x:35,y:20,duration:4.8,ease:'none'},0);tl.fromTo('#p2',{x:-35,y:-20},{x:35,y:20,duration:3.9,ease:'none'},6.7);
tl.fromTo('#p1',{x:-30,y:-10,rotation:-1.2,transformOrigin:'100% 0%'},{x:25,y:16,rotation:1.4,duration:2.1,ease:'sine.inOut',yoyo:true,repeat:1},3.6);
mas('#s1',100,3.6);mas('#s2',280,6.7);tl.to('#bk',{opacity:0,duration:.6,ease:'power1.in'},3.6);
gir('#d1',.7);cik('#k1',3.45);cik('#d1',3.5);gir('#k2',4.2);gir('#d2',4.55);cik('#k2',6.5);cik('#d2',6.55);gir('#f',7.35,.02);
[['#alt',8.0],['#logo',8.15],['#ilet',8.3]].forEach(([q,t])=>tl.fromTo(q,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},t));
window.__timelines=window.__timelines||{};window.__timelines.root=tl;
</script></body></html>'''
open('mev/index.html','w').write(X)
