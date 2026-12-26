const {chromium}=require('playwright');const N=318,W=4,only=process.argv[2]&&process.argv[2].split(',').map(Number);
(async()=>{const fs=require('fs');fs.mkdirSync('k',{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
await Promise.all([...Array(W)].map(async(_,w)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));await p.goto('file:///dev/shm/avl/d/index.html');
await p.evaluate(async()=>{await document.fonts.load('700 90px B','ığş');await document.fonts.load('600 90px B','ığş');await document.fonts.ready;HZ();window.BU=[];for(let i=1;i<=132;i++){const m=new Image();m.src='b/'+String(i).padStart(3,'0')+'.jpg';await m.decode();BU.push(m.src)}});
for(let f=w;f<N;f+=W){if(only&&!only.includes(f))continue;await p.evaluate(async f=>{const g=document.getElementById('buhar');g.src=BU[Math.min(131,f)];await g.decode();window.__timelines.root.time(Math.max(f/30,.002));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},f);
await p.screenshot({path:`k/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}}));await b.close()})()
