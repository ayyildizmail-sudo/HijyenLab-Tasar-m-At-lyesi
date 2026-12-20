const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/ov.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const id of ['logo','asmr','h1','h2','h3','h4']){await (await p.$('#'+id)).screenshot({path:id+'.png',omitBackground:true});}await b.close();})();
