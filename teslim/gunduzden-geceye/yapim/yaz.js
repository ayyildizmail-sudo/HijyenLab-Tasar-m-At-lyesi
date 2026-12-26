const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const K=[['sabah','Sabah.','','#1d2a20'],['aksam','Akşam.','','#fff6ea'],['gece','Gece.','Logonuz hep sofrada.','#fff1df']];
await Promise.all(K.map(async([k,t,a,r],i)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});
require('fs').writeFileSync(`y_${k}.html`,`<meta charset=utf-8><link rel=stylesheet href=f.css><style>@font-face{font-family:B;src:url(Blinker-SemiBold.ttf)}*{margin:0}body{width:1080px;height:1920px;background:url(s_${k}.png);color:${r};position:relative;overflow:hidden}h1{position:absolute;left:84px;top:150px;font:400 168px/1 Lora;letter-spacing:-.03em}h2{position:absolute;left:92px;top:346px;font:400 52px/1.2 Lora}</style><h1>${t}</h1><h2>${a}</h2>`);
await p.goto('file:///dev/shm/gg/y_'+k+'.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`Kare_${i+1}.png`})}));await b.close()})()
