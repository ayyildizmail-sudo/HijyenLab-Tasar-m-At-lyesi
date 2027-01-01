const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,h,mod,arg]=process.argv,N=375;const b=await chromium.launch();
const ls=mod=='kare'?arg.split(',').map(Number):null;const W=ls?1:4;fs.mkdirSync('f'+h,{recursive:true});
await Promise.all([...Array(W)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:1080,height:+h}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+process.cwd()+'/film.html?n=237&h='+h);await p.evaluate(()=>hazir);
if(ls){for(const t of ls){await p.evaluate(async t=>{await git(t)},t);await p.screenshot({path:`k${h}_${t}.jpg`,type:'jpeg',quality:85})}return}
for(let i=k;i<N;i+=W){await p.evaluate(async t=>{await git(t)},i/30);await p.screenshot({path:`f${h}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:96})}}));await b.close()})()
