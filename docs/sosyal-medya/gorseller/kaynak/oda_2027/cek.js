const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+'/gonderi.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.locator('#g').screenshot({path:process.argv[2]});await b.close()})()
