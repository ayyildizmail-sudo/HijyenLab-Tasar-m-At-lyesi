const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1200}});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1000);
const names={logo:'01_Logo',kapak:'02_Kapak',p1:'03_Urun_Rulo_25x30',p2:'04_Urun_Katli_20x25',p3:'05_Urun_Mendil_7x12',p4:'06_Urun_Oshibori',p5:'07_Urun_Isitici',ref:'08_Ornek_Tasarimlar',koku:'09_Kokular',adim:'10_3_Adim',duyuru:'11_Duyuru'};
for(const [id,n] of Object.entries(names)){await (await p.$('#'+id)).screenshot({path:process.argv[3]+'/'+n+'.png'})}
await b.close()})();
