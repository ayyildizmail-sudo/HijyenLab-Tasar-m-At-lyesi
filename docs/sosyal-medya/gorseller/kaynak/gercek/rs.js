const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const fs=require('fs');fs.mkdirSync('outs',{recursive:true});
for(const [f,d] of [['g2.html','out'],['g2s.html','outs']]){await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);
for(const w of await p.$$('.wrap')){const n=await w.getAttribute('data-n');await (await w.$('.c')).screenshot({path:d+'/'+n+'.png'});}}
await b.close();})();
