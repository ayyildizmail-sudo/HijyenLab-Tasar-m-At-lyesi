const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,html,W,H,outDir,mode]=process.argv;const w=+W,h=+H;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+require('path').resolve(html));await p.evaluate(([w,h])=>setup(w,h),[w,h]);
 await p.evaluate(()=>document.fonts.ready);fs.mkdirSync(outDir,{recursive:true});
 if(mode==='stills'){for(const t of (process.env.ST||'0.8,2.8,9.8,14.6,22.6').split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${outDir}/s_${t}.png`});}}
 else{const fps=30,T=+(process.env.T||23.6);for(let i=0;i<fps*T;i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`${outDir}/f_${String(i).padStart(4,'0')}.png`});}}
 await b.close();})();
