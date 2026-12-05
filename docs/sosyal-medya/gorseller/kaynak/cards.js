const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const names=fs.readFileSync('cards_names.txt','utf8').trim().split('\n');const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
await p.goto('file://'+require('path').resolve('cards.html'));await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<names.length;i++){await (await p.$('#k'+i+' .c')).screenshot({path:`${out}/${names[i]}.png`});}
await b.close();})();
