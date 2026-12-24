X='''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=1080, height=1920"><script src="a/gsap.min.js"></script><style>
@font-face{font-family:B;src:url(a/b6.ttf);font-weight:600}@font-face{font-family:B;src:url(a/b7.ttf);font-weight:700}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:#222}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:B}#z{position:absolute;inset:0;width:1080px;height:1920px}
#kar{position:absolute;inset:0;background:linear-gradient(rgba(8,14,40,.55),rgba(8,14,40,.80) 60%)}
#ban{position:absolute;left:-60px;top:0;width:1200px;height:400px;transform-origin:50% 50%}
#film{position:absolute;left:0;top:0;height:400px;will-change:transform}
.p{position:absolute;top:0;width:1000px;height:400px;color:var(--y);filter:none}
.p>div{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(255,255,255,0) 9%,rgba(0,0,0,.05) 40%,rgba(255,255,255,.14) 58%,rgba(0,0,0,.03) 72%,rgba(0,0,0,.20) 100%),var(--z)}
.p .dik{position:absolute;top:0;bottom:0;width:34px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.13) 0 2px,rgba(255,255,255,.22) 2px 5px,transparent 5px 8px)}
.p .goz{position:absolute;left:34px;top:0;width:20px;height:34px;background:var(--g,#111)}
.p b{position:absolute;left:0;right:0;top:44px;text-align:center;font:700 136px/.98 B;letter-spacing:-.022em;white-space:nowrap}
.p small{position:absolute;left:0;right:0;bottom:24px;text-align:center;font:600 25px/1 B;opacity:.82}
.golge{filter:drop-shadow(0 5px 5px rgba(0,0,0,.35)) drop-shadow(0 26px 34px rgba(0,0,0,.42))}
.kes>div{clip-path:var(--zz)}
</style></head><body><div id="root" data-composition-id="root" data-start="0" data-duration="17" data-width="1080" data-height="1920">
<video id="z" class="clip" src="a/zemin.mp4" muted playsinline data-start="0" data-duration="17" data-track-index="0"></video><div id="kar"></div>
<div id="ban" class="golge"><div id="film"></div></div>
<img id="logo" src="a/logo-beyaz.png" style="position:absolute;left:415px;top:1130px;width:250px"><div id="ilet" style="position:absolute;left:0;width:1080px;top:1330px;text-align:center;color:#fff;font:600 44px/1.35 B">www.hijyenlab.com<br>WhatsApp 0542 569 98 69</div>
</div><script>
const S=[['Bu rafta','herkesin adı var.','#17181b','#e9cf8f','#fff'],['Sizinki','nerede?','#d3202b','#fff','#fff'],['Adınız','bobine sarılır,','#f6f6f3','#c8202c'],['mendille','buluşur,','#f6f6f3','#c8202c'],['tek tek','kesilir,','#f6f6f3','#c8202c'],['koliye','atlar.','#f6f6f3','#c8202c'],['Ve müşterinizin','elinde açılır.','#efe2c4','#6b4b12'],['Sıradaki isim','sizinki olsun.','#0b2286','#fff','#fff']];
const W=1000,zz=(()=>{let p=[];for(let i=0;i<=20;i++)p.push(`${i%2?0:12}px ${i*5}%`);for(let i=20;i>=0;i--)p.push(`calc(100% - ${i%2?0:12}px) ${i*5}%`);return `polygon(${p.join(',')})`})();
film.style.setProperty('--zz',zz);
film.innerHTML=S.map((s,i)=>[0,1,2].map(j=>`<div class="p ${i==7?'kes':''}" id="p${i}_${j}" style="left:${(i*3+j)*W}px;--z:${s[2]};--y:${s[3]};--g:${s[4]||'#111'}"><div><span class="dik" style="left:0"></span><span class="dik" style="right:0"></span><span class="goz"></span><b>${s[0]}<br>${s[1]}</b><small>www.hijyenlab.com &nbsp; 0542 569 98 69</small></div></div>`).join('')).join('');
document.querySelectorAll('b').forEach(b=>{const s=b.textContent.length});
const tl=gsap.timeline({paused:true}),X=i=>-((i*3+1)*W)+100;          // orta kopya ekran ortasinda (bant sola 60 tasiyor)
const T=[0,2.6,4.6,6.2,7.7,9.1,10.9,13.6],Y=[250,250,250,250,1140,1140,1140,600],R=[-3,-3,-3,2.5,3,-3,-3,0];
tl.set('#film',{x:X(0)+26},0);tl.set('#ban',{y:Y[0],rotation:R[0]},0);
T.forEach((a,i)=>{const b=T[i+1]||17;if(i){tl.to('#film',{x:X(i)+(i==7?0:24),duration:.46,ease:'power3.inOut'},a-.2);tl.to('#ban',{y:Y[i],rotation:R[i],duration:.5,ease:'power3.inOut'},a-.2)}
if(i<7)tl.to('#film',{x:X(i)-24,duration:b-a-(i?.5:.24),ease:'none'},a+(i?.28:0))});
tl.fromTo('#kar',{opacity:0},{opacity:1,duration:.5,ease:'power2.out'},13.7);
// son paket banttan kesilir
tl.to('#ban',{scale:.955,duration:.09,ease:'power2.in'},14.35);tl.to('#ban',{scale:1,duration:.4,ease:'back.out(2.4)'},14.44);
tl.to('#p7_0',{x:-420,duration:.7,ease:'power3.out'},14.44);tl.to('#p7_2',{x:420,duration:.7,ease:'power3.out'},14.44);
tl.to('#ban',{rotation:-3,duration:.7,ease:'power3.out'},14.46);
[['#logo',14.75],['#ilet',14.9]].forEach(([q,a])=>tl.fromTo(q,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},a));
window.__timelines=window.__timelines||{};window.__timelines.root=tl;
</script></body></html>'''
open('../hf_kur/yol/index.html','w').write(X)
