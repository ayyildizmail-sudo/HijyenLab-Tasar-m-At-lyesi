const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,html,W,H,outDir,mode]=process.argv;const w=+W,h=+H;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+require('path').resolve(html));await p.evaluate(([w,h])=>setup(w,h),[w,h]);
 await p.evaluate(()=>document.fonts.ready);fs.mkdirSync(outDir,{recursive:true});
 if(mode==='stills'){for(const t of [1.2,4.8,6.8,8.2,10.4,13,17.6,21]){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${outDir}/s_${t}.png`});}}
 else{const fps=30,T=22;for(let i=0;i<fps*T;i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`${outDir}/f_${String(i).padStart(4,'0')}.png`});}}
 await b.close();})();
