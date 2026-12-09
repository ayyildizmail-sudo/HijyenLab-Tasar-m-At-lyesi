// Denetim Y6: 4 düz renkli logoda önerinin renk birleştirmesi açıkça gösterilir; özgün renk sayısı talebe gider.
'use strict';
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm'),{createCanvas}=require('@napi-rs/canvas');
const A=require('../frontend/ink-adaptation.js'),PrintInks=require('../frontend/print-inks.js'),cases=[];
async function test(name,fn){try{await fn();cases.push({name,status:'PASS'});}catch(e){cases.push({name,status:'FAIL',error:e.message});}}
function logo(colors){const c=createCanvas(600,300),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,600,300);colors.forEach((col,i)=>{x.fillStyle=col;x.fillRect(20+i*145,60,125,180);});return x.getImageData(0,0,600,300).data;}
function recolor(data,from,to){const out=new Uint8ClampedArray(data),f=[1,3,5].map(i=>parseInt(from.slice(i,i+2),16)),t=[1,3,5].map(i=>parseInt(to.slice(i,i+2),16));for(let i=0;i<out.length;i+=4)if(out[i]===f[0]&&out[i+1]===f[1]&&out[i+2]===f[2]){out[i]=t[0];out[i+1]=t[1];out[i+2]=t[2];}return out;}
(async()=>{
const four=['#da291c','#0033a0','#00843d','#ffcd00'];
await test('Renk adları: yaygın tonlar Türkçe adlandırılır',()=>{assert.equal(A.colorName('#00843d'),'Yeşil');assert.equal(A.colorName('#0033a0'),'Mavi');assert.equal(A.colorName('#da291c'),'Kırmızı');assert.equal(A.colorName('#ffcd00'),'Sarı');assert.equal(A.colorName('#000000'),'Siyah');assert.equal(A.colorName('bozuk'),'');});
await test('Yeşil maviye birleştirilince eşleme ve 4→3 özeti çıkar',()=>{const original=logo(four),proposal=recolor(original,'#00843d','#0033a0');const map=A.mapping(original,proposal,600,300,four);const s=A.summarize(map,4,3);assert.deepEqual(s,{originalInkCount:4,proposedInkCount:3,changes:[{from:'#00843d',to:'#0033a0'}]});assert.equal(A.changeText(s.changes[0]),'Yeşil #00843D → Mavi #0033A0');assert.equal(A.headline(s),'Özgün logo 4 renk; teklif 3 renkle hazırlandı.');});
await test('Uyarlama yoksa bildirim yok',()=>{const original=logo(four.slice(0,3));assert.equal(A.summarize(A.mapping(original,original,600,300,four.slice(0,3)),3,3),null);});
await test('Küçük ton düzeltmesi uyarlama sayılmaz',()=>{const original=logo(['#da291c']),proposal=recolor(original,'#da291c','#d52a1e');assert.equal(A.summarize(A.mapping(original,proposal,600,300,['#da291c']),1,1),null);});
await test('Belirgin renk kayması birleştirme olmadan da gösterilir',()=>{const original=logo(['#da291c','#00843d']),proposal=recolor(original,'#00843d','#102f59');const s=A.summarize(A.mapping(original,proposal,600,300,['#da291c','#00843d']),2,2);assert.equal(s.changes.length,1);assert.equal(s.changes[0].to,'#102f59');assert.equal(A.headline(s),'Logo renklerinden bazıları önizleme için uyarlandı.');});
await test('WhatsApp mesajında ürün ve özgün/uyarlanmış renk sayısı var, kişisel veri yok',()=>{const m=A.contactMessage({originalInkCount:4,proposedInkCount:3,changes:[]},'25 × 30 cm Rulo Islak Havlu');assert.match(m,/Ürün: 25 × 30 cm Rulo Islak Havlu/);assert.match(m,/Özgün logo: 4 renk/);assert.match(m,/Önizlemedeki uyarlama: 3 renk/);});
// Gerçek öneri motoruyla uçtan uca: 4 düz renkli yapay logo 3 renge iner ve eşleme görünür olur.
await test('Öneri motoru 4 renkli logoda birleştirilen rengi eşlemede gösterir',async()=>{
 const ctx={console,Uint8ClampedArray,Uint32Array,Float32Array,Float64Array,Int32Array,Uint16Array,Uint8Array,Map,Set,Math,crypto:globalThis.crypto,TextEncoder,module:undefined};ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync('frontend/flexo-design-proposal.js','utf8'),ctx);
 const P=ctx.FlexoDesignProposal;assert.ok(P,'öneri modülü yüklenemedi');
 const data=logo(four),estimate=PrintInks.estimate(data,600,300,{acceptedArtwork:true});assert.equal(estimate.uncertain,false);assert.equal(estimate.count,4);
 const proposal=await P.propose(data,600,300,{sourceSHA256:'a'.repeat(64)});assert.equal(proposal.applied,true,proposal.reason);assert.equal(proposal.metadata.proposedInkCount,3);
 const s=A.summarize(A.mapping(data,proposal.data,600,300,estimate.colors),estimate.count,proposal.metadata.proposedInkCount);
 assert.equal(s.originalInkCount,4);assert.equal(s.proposedInkCount,3);assert.equal(s.changes.length,1);assert.ok(A.colorName(s.changes[0].from)!==A.colorName(s.changes[0].to));
});
// Uygulama kaynağı: bildirim onay kutusunun hemen önünde, özgün renk sayısı talep tasarımına ekleniyor.
await test('Bildirim onay kutusundan önce yerleşir ve talebe originalInkCount yazılır',()=>{const ui=fs.readFileSync('frontend/flexo-design-ui.js','utf8'),app=fs.readFileSync('frontend/app.js','utf8');assert.match(ui,/extractionApproval\.before\(adaptationNotice\)/);assert.match(ui,/HijyenLabContactHelp\.messageLink/);assert.match(app,/originalInkCount:inkAdaptationSummary\(\)\.originalInkCount/);});
const {validateLead}=await import('../server/lead-service.mjs');
const base=()=>({requestId:'a91320aa-8dc0-4233-a039-6bfabb233def',kind:'complete',printMode:'printed',consent:{accepted:true,version:'lead-v1'},productId:'BM12',quantity:5200,fragrance:'lemon',contact:{companyName:'Örnek',contactName:'Deneme Kişi',phone:'05001234567',email:'',province:'İstanbul',district:'Kadıköy'},design:{background:'#ffffff',frontInkColors:[],frontText:'',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:''}});
await test('Talep originalInkCount 1..12 kabul eder',()=>{for(const n of [1,4,12]){const p=base();p.design.originalInkCount=n;assert.equal(validateLead(p),true);}});
for(const bad of [0,13,3.5,'4',null])await test('Talep geçersiz originalInkCount reddeder: '+JSON.stringify(bad),()=>{const p=base();p.design.originalInkCount=bad;assert.equal(validateLead(p),false);});
console.log(cases);if(cases.some(x=>x.status==='FAIL'))process.exit(1);
})();
