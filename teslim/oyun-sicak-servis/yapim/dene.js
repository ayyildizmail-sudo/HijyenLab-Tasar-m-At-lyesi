const {chromium,devices}=require('playwright');(async()=>{
const http=require('http'),fs=require('fs'),p=require('path');const R=__dirname+'/site';const T={'.html':'text/html','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg'};
const s=http.createServer((q,r)=>{const f=p.join(R,q.url=='/'?'index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[p.extname(f)]});r.end(fs.readFileSync(f))}).listen(8123);
const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:690},deviceScaleFactor:2,hasTouch:true,isMobile:true});const g=await c.newPage();const er=[];g.on('pageerror',e=>er.push(e.message));g.on('response',r=>{if(r.status()>399)er.push(r.url())});
await g.goto('http://localhost:8123/');await g.waitForTimeout(900);const D='/dev/shm/oy/';await g.screenshot({path:D+'s1.png'});
await g.tap('#git');await g.waitForTimeout(900);await g.screenshot({path:D+'s2.png'});
const oku=()=>g.evaluate(()=>[...document.querySelectorAll('.bal')].map((x,i)=>x.classList.contains('var')?x.querySelector('b').textContent:null));
const ad={Rulo:0,Oshibori:1,'Katlı':2};let n=0,ss=0,t0=Date.now();
while(Date.now()-t0<60000){const o=await oku();const i=o.map((x,i)=>x?i:-1).filter(x=>x>=0)[0];if(await g.isVisible('#son'))break;if(i===undefined){await g.waitForTimeout(80);continue}
 n++;const pk=g.locator('.pk').nth(n==7?(ad[o[i]]+1)%3:ad[o[i]]);const el=Date.now()-t0;try{await pk.tap({timeout:800});
 if(n==3){await g.waitForTimeout(700);await g.screenshot({path:D+'s3.png'})}
 if(n==9){await g.waitForTimeout(4200);await g.screenshot({path:D+'s4.png'})}
 await g.locator('.tab').nth(i).tap({timeout:800,position:{x:60,y:60}});}catch(e){er.push('tap '+i+' '+e.message.slice(0,160))}
 if(n==5||n==14){await g.waitForTimeout(350);await g.screenshot({path:D+(n==5?'s5':'s6')+'.png'})}
 await g.waitForTimeout(n>16?1500:350)}
await g.waitForTimeout(1200);await g.fill('#ad','Ada Balık Evi');await g.locator('#rk button').nth(2).tap();await g.waitForTimeout(200);await g.screenshot({path:D+'s7.png'});
console.log('mutlu',await g.textContent('#sbas'),'|',await g.textContent('#salt'),'deneme',n,'hata',er,await g.getAttribute('#wa','href'));
await g.tap('#tek');await g.waitForTimeout(500);console.log('tekrar',await g.isVisible('#son'),await g.textContent('#sure'));
for(const [w,h,k] of [[720,800,'g'],[360,560,'k']]){await g.setViewportSize({width:w,height:h});await g.waitForTimeout(1200);await g.screenshot({path:D+'v'+k+'.png'})}
await b.close();s.close()})()
