const {chromium}=require('playwright');(async()=>{const out=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1000}});
await p.goto('file://'+process.cwd()+'/google_musteri.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const w of await p.$$('.g')){const n=await w.getAttribute('data-n');await w.screenshot({path:out+'/'+n+'.png'});}await b.close();})();
