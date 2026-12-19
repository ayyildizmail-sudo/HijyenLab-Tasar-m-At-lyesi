const {chromium}=require('playwright');(async()=>{const out=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:2000}});
require('fs').mkdirSync(out,{recursive:true});await p.goto('file://'+process.cwd()+'/urun_musteri.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const w of await p.$$('.wrap')){const n=await w.getAttribute('data-n');await (await w.$('.c')).screenshot({path:out+'/'+n+'.png'});}
for(const w of await p.$$('.st')){const n=await w.getAttribute('data-n');await w.screenshot({path:out+'/'+n+'.png'});}
await b.close();})();
