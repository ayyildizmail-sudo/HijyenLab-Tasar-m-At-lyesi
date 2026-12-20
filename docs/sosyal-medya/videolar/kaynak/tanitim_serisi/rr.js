const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,html,q,outDir,T,stills]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+require('path').resolve(html)+q);await p.evaluate(()=>setup(1080,1920));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);fs.mkdirSync(outDir,{recursive:true});
if(stills){for(const t of stills.split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${outDir}/s_${t}.png`});}}
else{for(let i=0;i<30*(+T);i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${outDir}/f_${String(i).padStart(4,'0')}.png`});}}
await b.close();})();
