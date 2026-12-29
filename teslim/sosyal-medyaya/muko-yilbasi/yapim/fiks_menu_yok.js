const {chromium}=require('playwright'),fs=require('fs');const D=__dirname+'/';const b=p=>fs.readFileSync(D+p).toString('base64');const F=process.argv[2]||'post',yeni=fs.existsSync(D+'gn/yeni.jpg');
const M=['kopoglu','tabak','hamsi','dolma','ciger','patlican','peynir','fasulye'];if(yeni)M.splice(4,0,'yeni');
const st=F=='hikaye',H=st?1920:1350,sut=yeni?3:4,sat=yeni?3:2;
const ust=st?250:0,gy=st?860:(yeni?560:618),gh=st?(yeni?620:560):(yeni?540:470),ay=gy+gh;
const bas=(t,x,y,px,c,r=0)=>`<div class=f style="left:${x}px;top:${y}px;font-size:${px}px;color:${c};transform:rotate(${r}deg)">${t}</div>`;
const MV='#1f3a9c',KR='#b3201c';
const g=M.map(m=>`<i style="background-image:url(data:image/jpeg;base64,${b('gn/'+m+'.jpg')})"></i>`).join('');
const html=`<style>@font-face{font-family:C;src:url(data:font/ttf;base64,${b('CaveatBr.ttf')})}*{margin:0;box-sizing:border-box}body{width:1080px;height:${H}px;position:relative;overflow:hidden;background:url(data:image/jpeg;base64,${b('gn/duvar.jpg')}) 0 0/1100px}
.f{position:absolute;font-family:C;line-height:1;white-space:nowrap;filter:url(#k);mix-blend-mode:multiply;transform-origin:0 50%}
.g{position:absolute;left:0;top:${gy}px;width:1080px;height:${gh}px;display:grid;grid-template-columns:repeat(${sut},1fr);grid-template-rows:repeat(${sat},1fr);gap:8px;padding:8px 0;background:#f3efe6}.g i{background-size:cover;background-position:center}
.a{position:absolute;left:0;top:${ay}px;width:1080px;height:${H-ay}px;background:#1b2f7d;color:#fff8ea;font-family:C}
.a b{position:absolute;font-weight:400;white-space:nowrap;line-height:1}</style>
<svg width=0 height=0 style="position:absolute"><filter id=k x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves=3 seed=4 result=n /><feDisplacementMap in=SourceGraphic in2=n scale=7 result=d /><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves=2 seed=9 result=m /><feColorMatrix in=m values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.2 2.25" result=q /><feComposite in=d in2=q operator=in /></filter></svg>
${bas('Yılbaşında',64,ust+(st?30:44),128,MV,-2)}
${bas('fiks menü',64,ust+(st?170:172),232,MV,-2)}
<svg class=f style="left:40px;top:${ust+(st?230:228)}px" width=880 height=150><path d="M10 96 C 180 60 420 88 600 52 S 800 40 838 22" fill=none stroke="${KR}" stroke-width=21 stroke-linecap=round /></svg>
${bas('yok!',772,ust+(st?344:352),184,KR,-5)}
${bas('Her zamanki fiyatlar,',68,ust+(st?424:412),68,MV,-1)}
${bas('harika mezeler, aynı Muko.',68,ust+(st?500:486),68,MV,-1)}
<div class=g>${g}</div>
<div class=a><b style="left:64px;top:26px;font-size:${st?150:122}px">İçkini al gel.</b>
<b style="left:66px;top:${st?196:160}px;font-size:50px">Yılbaşı gecesi açığız. Rezervasyon: 0532 682 90 40</b><b style="${st?"left:66px;top:268px":"right:60px;top:62px"};font-size:${st?50:46}px;color:#ffd36b">@mukonunmeyhanesi</b></div>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:H},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:D+'gn/'+F+'.png'});await br.close()})()
