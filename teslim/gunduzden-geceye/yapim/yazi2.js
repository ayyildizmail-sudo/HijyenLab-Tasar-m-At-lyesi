const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const K=[['y1','Sabah.','','#fff8ea'],['y2','Akşam.','','#fff6ea'],['y3','Gece.','','#fff1df'],['y4','','Logonuz hep sofrada.','#fff1df']];
for(const [k,t,a,r] of K){const p=await b.newPage({viewport:{width:1080,height:1920}});
require('fs').writeFileSync(`${k}.html`,`<meta charset=utf-8><link rel=stylesheet href=f.css><style>*{margin:0}body{width:1080px;height:1920px;color:${r};position:relative;overflow:hidden}h1{position:absolute;left:84px;top:128px;font:400 168px/1 Lora;letter-spacing:-.03em;text-shadow:0 2px 40px rgba(30,18,8,.6)}h2{position:absolute;left:92px;top:318px;font:400 52px/1.2 Lora}</style><h1>${t}</h1><h2>${a}</h2>`);
await p.goto('file://'+process.cwd()+'/'+k+'.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:k+'.png',omitBackground:true})}await b.close()})()
