import json
h=open('film/index.html').read(); bas=h[:h.index('#serit{')]; css=h[h.index('.kam{'):h.index('</style>')]; d=json.load(open('harita.json'))
X=bas+'.l{position:absolute;inset:0;overflow:hidden}'+css+'''
.k{color:#0b2286}.ko{color:#2b241c}
#kart{position:absolute;left:270px;top:1160px;width:540px;height:347px;transform-origin:50% 50%}#kb{position:absolute;inset:0;background:#fff;border-radius:22px;box-shadow:0 3px 6px rgba(40,28,14,.2),0 24px 50px rgba(40,28,14,.28)}#kart img{position:absolute;left:28px;top:17px;width:484px}
#tel{position:absolute;left:150px;top:590px;width:780px;height:1688px;border-radius:104px;background:#11151d;box-shadow:0 0 0 3px #59606d,0 34px 90px rgba(12,24,60,.34);transform-origin:50% 20%}
#ek{position:absolute;left:18px;top:18px;width:744px;height:1652px;border-radius:88px;overflow:hidden;background:#f3f7ff}#ek .b{position:absolute;left:0;top:0;width:744px;height:78px;background:#f3f7ff}#ek .c{position:absolute;left:267px;top:20px;width:210px;height:42px;border-radius:21px;background:#11151d}
#ek img{position:absolute;left:0;top:78px;width:744px}.dk{position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 0 3px rgba(11,34,134,.35)}
#say{font:700 190px/1 B;letter-spacing:-.03em}
</style></head><body><div id="root" data-composition-id="root" data-start="0" data-duration="16.6" data-width="1080" data-height="1920"><div id="sahne"></div></div><script>
const M='''+json.dumps(d,ensure_ascii=False)+''';
const P=90,B={fresko:498,bos:498,inspera:495,aydin:498,dresort:311,sariyer:533};
const u=(ad,o,cx,cy,r,id='')=>{const W=900+2*P,h=B[ad]+2*P;return `<div class="u" ${id&&`id="${id}"`} style="left:${cx-W*o/2}px;top:${cy-h*o/2}px;width:${W*o}px;height:${h*o}px;transform:rotate(${r}deg)"><img src="a/${ad}_g.png"><img src="a/${ad}.png"></div>`};
const z=(i,n,p)=>`<div class="kam" id="c${i}"><img class="z" src="a/z_${n}.jpg">${p?`<img class="pen" id="p${i}" src="a/pen${i==4?2:i==2?1:0}.png">`:''}</div>`;
const t=(id,c,a,b,top=236)=>`<div class="t soru ${c}" id="${id}" style="top:${top}px;font-size:112px"><div class="sat">${a}</div><div class="sat">${b}</div></div>`;
const L=(i,ic,st='')=>`<div class="l" id="s${i}" style="${st}">${ic}</div>`;
sahne.innerHTML=
L(0,z(0,'mese',1)+u('bos',.98,540,840,0,'bos')+u('fresko',.98,540,840,0,'dolu')+`<div id="kart"><div id="kb"></div><img src="a/logof.png"></div>`+t('t0','ko','Logonuzu','yükleyin.'))+
L(1,`<div id="tel"><div id="ek"><img src="a/e0.jpg"><img id="e1" src="a/e1.jpg"><div class="b"></div><div class="c"></div></div></div><div class="dk" id="d1" style="left:540px;top:1475px"></div><div class="dk" id="d2" style="left:540px;top:1470px"></div>`+t('t1','k','Paketinizi','hemen görün.')+t('t1b','k','Beğenirseniz','onaylayın.'),'background:linear-gradient(170deg,#f6f2ea,#dfe6f3)')+
L(2,z(2,'ceviz',1)+u('inspera',.66,455,745,-3,'q0')+u('dresort',.80,610,990,2.5,'q1')+u('sariyer',.57,410,1225,-2,'q2')+u('aydin',.66,590,1465,2,'q3')+t('t2','golge','Onlar','böyle istedi.',196))+
L(3,`<svg id="hr" viewBox="0 0 960 1706" width="1080" height="1920" style="position:absolute;left:0;top:0" fill="none"><g id="il"></g><g id="yay"></g><circle id="hal" r="6" fill="#0b2286" opacity=".25"/><circle id="nok" r="4.4" fill="#0b2286"/><text id="bod" font-family="B" font-weight="700" fill="#0b2286">Bodrum</text></svg>`+t('t3','k','Türkiye’nin','her yerine kargo.')+`<div class="t k" id="say" style="top:1262px">81 il</div>`,'background:#f6f3ec')+
L(4,z(4,'keten',1)+u('sariyer',.55,360,735,-5)+u('dresort',.76,650,960,4)+u('fresko',.70,480,1190,-2)+t('t4','k','Tasarımınızı','şimdi deneyin.')+`<img id="logo" src="a/logo-kobalt.png" style="position:absolute;left:436px;top:1420px;width:208px"><div class="t k" id="ilet" style="top:1546px;font:600 37px/1.2 B">www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69</div>`);
document.querySelectorAll('.sat').forEach(e=>{e.innerHTML=[...e.textContent].map(c=>c==' '?' ':`<span class="h"><i>${c}</i></span>`).join('')});
// harita: cografi merkez, Bodrum cikis
const NS='http://www.w3.org/2000/svg',Y0=690,[bx,by0]=M.b,by=by0+Y0,X0=20,E=(n,o,p)=>{const e=document.createElementNS(NS,n);for(const k in o)e.setAttribute(k,o[k]);p.appendChild(e);return e};
il.setAttribute('transform',`translate(${X0} ${Y0})`);
const O=M.m.map((m,i)=>({i,ad:m[0],x:m[1]+X0,y:m[2]+Y0,u:Math.hypot(m[1]-M.b[0],m[2]-M.b[1])})).sort((a,b)=>a.u-b.u);
const yer=M.y.map(q=>E('path',{d:q,fill:'#e4e3e4',stroke:'#f6f3ec','stroke-width':1.3,'stroke-linejoin':'round'},il)),BX=bx+X0;
[hal,nok].forEach(c=>{c.setAttribute('cx',BX);c.setAttribute('cy',by)});
const tl=gsap.timeline({paused:true}),H=q=>q+' i';
const gir=(q,a,s=.026)=>tl.fromTo(H(q),{yPercent:165},{yPercent:0,duration:.6,ease:'expo.out',stagger:s},a);
const it=(i,a)=>{tl.fromTo('#s'+i,{yPercent:100},{yPercent:0,duration:.75,ease:'expo.inOut'},a);tl.to('#s'+(i-1),{yPercent:-28,duration:.75,ease:'expo.inOut'},a)};
[[0,0,3.2],[2,6.2,10],[4,12.4,15.4]].forEach(([i,a,b])=>{tl.fromTo('#c'+i,{scale:1},{scale:1.05,duration:b-a,ease:'none'},a);tl.fromTo('#p'+i,{x:-35,y:-20},{x:35,y:20,duration:b-a,ease:'none'},a)});
// 0: logo dosyasi pakete iner. Hedef: paketteki gercek baski yeri
const s0=.98*484/484,hx=540+(470-450)*.98,hy=840+(287-249)*.98;
tl.set('#dolu',{autoAlpha:0},0);tl.fromTo('#kart',{rotation:-5},{rotation:-3,duration:.6,ease:'sine.inOut'},0);
tl.to('#kart',{x:hx-540,y:hy-1333.5,rotation:0,scale:1.12,duration:.75,ease:'power3.inOut'},.6);tl.to('#kart',{scale:s0,duration:.35,ease:'power3.in'},1.3);tl.to('#kb',{opacity:0,duration:.3,ease:'power1.in'},1.33);
tl.set('#dolu',{autoAlpha:1},1.66);tl.set('#bos',{autoAlpha:0},1.66);tl.to('#kart',{autoAlpha:0,duration:.25},1.68);tl.fromTo(['#dolu','#bos'],{scale:1},{scale:.985,duration:.1,yoyo:true,repeat:1,ease:'power2.out'},1.62);
// 1: atolye ekrani
it(1,2.6);gir('#t1',2.95);tl.set(['#d1','#d2'],{autoAlpha:0},0);
const dok=(q,a)=>{tl.fromTo(q,{autoAlpha:0,scale:1.5},{autoAlpha:1,scale:1,duration:.28,ease:'power3.out',immediateRender:false},a);tl.to(q,{scale:.74,duration:.12},a+.28);tl.to(q,{autoAlpha:0,scale:1.35,duration:.3},a+.4)};
dok('#d1',3.45);tl.fromTo('#e1',{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.65,ease:'power2.inOut'},3.95);
tl.to('#tel',{scale:1.09,y:-10,duration:1.5,ease:'sine.inOut'},4.2);tl.to(H('#t1'),{yPercent:-165,duration:.32,ease:'power2.in',stagger:.01},5.0);gir('#t1b',5.35,.022);dok('#d2',5.75);
// 2: gercek paketler
it(2,6.1);gir('#t2',6.45);[0,1,2,3].forEach(i=>{const a=6.6+i*.42;tl.from('#q'+i,{y:-70,scale:1.16,duration:.5,ease:'power3.out'},a);tl.fromTo('#q'+i,{autoAlpha:0},{autoAlpha:1,duration:.2,ease:'none'},a)});
// 3: harita
it(3,9.3);gir('#t3',9.65,.02);
const v={w:430,cx:BX+95,cy:by+10,n:1},cz=()=>{const h=v.w*16/9;hr.setAttribute('viewBox',`${v.cx-v.w/2} ${v.cy-h*.5} ${v.w} ${h}`);const k=v.w/960;nok.setAttribute('r',7*k);bod.setAttribute('font-size',40*k);bod.setAttribute('x',BX-8*k);bod.setAttribute('y',by+48*k);say.textContent=Math.round(v.n)+' il'};cz();
tl.to(v,{w:960,cx:480,cy:853,duration:1.7,ease:'power2.inOut',onUpdate:cz},9.95);tl.to(v,{n:81,duration:1.75,ease:'power1.inOut',onUpdate:cz},10.2);
tl.fromTo('#say',{autoAlpha:0},{autoAlpha:1,duration:.4},10.1);
for(let j=0;j<3;j++)tl.fromTo('#hal',{attr:{r:4},opacity:.35},{attr:{r:30},opacity:0,duration:1,ease:'power2.out',immediateRender:false},9.9+j*.9);
O.forEach((o,k)=>{const a=10.1+Math.pow(k/80,.8)*1.35;tl.to(yer[o.i],{attr:{fill:k?'#b7c4ec':'#8fa3e2'},duration:.35},k?a+.45:9.7);if(!k)return;
const e=Math.min(120,o.u*.3),p=E('path',{d:`M${BX} ${by}Q${(BX+o.x)/2} ${(by+o.y)/2-e} ${o.x} ${o.y}`,stroke:'#1b3bbd','stroke-width':1.15,'stroke-linecap':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,opacity:0},yay),c=E('circle',{cx:o.x,cy:o.y,r:0,fill:'#0b2286'},yay);
tl.set(p,{attr:{opacity:.75}},a);tl.to(p,{attr:{'stroke-dashoffset':0},duration:.55,ease:'power2.out'},a);tl.to(c,{attr:{r:2.3},duration:.25,ease:'back.out(2)'},a+.45)});
// 4: kapanis
it(4,12.3);gir('#t4',12.65,.018);[['#logo',13.2],['#ilet',13.35]].forEach(([q,a])=>tl.fromTo(q,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},a));
tl.shiftChildren(1.2,true,6.05);window.__timelines=window.__timelines||{};window.__timelines.root=tl;
</script></body></html>'''
open('tan/index.html','w').write(X)
