const {chromium}=require('playwright');const [,,a,n,N]=process.argv;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+__dirname+'/v2.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
if(a=='t'){for(const t of n.split(',')){await p.evaluate(t=>kare(+t),t);await p.screenshot({path:`t_${t}.jpg`,type:'jpeg',quality:85})}}
else for(let i=+a;i<+N;i+=+n){await p.evaluate(t=>kare(t),i/30);await p.screenshot({path:`f2/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}
await b.close()})()
