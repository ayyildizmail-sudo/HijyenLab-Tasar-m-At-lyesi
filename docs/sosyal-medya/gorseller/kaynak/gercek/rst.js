const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
require('fs').mkdirSync('story',{recursive:true});await p.goto('file://'+process.cwd()+'/story.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);
for(const w of await p.$$('.s')){const n=await w.getAttribute('data-n');await w.screenshot({path:'story/'+n+'_story.png'});}await b.close();})();
