// Denetim Y5: Pantone zemin kodu klişe sayımına zemin rengi olarak girer.
// Eşleme varsa +1 klişe (aynı renk bir kez, beyaz hariç); eşleme yoksa klişe "belirlenecek" ve fiyat klişesiz ara toplamdır.
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const app=fs.readFileSync('frontend/app.js','utf8'),inks=fs.readFileSync('frontend/print-inks-ui.js','utf8'),cases=[];
const line=name=>app.split('\n').find(v=>v.startsWith('function '+name+'('));
const catalog=require('../frontend/product-catalog.js'),rules=catalog.get('BM12').priceRules;
function test(name,fn){try{fn();cases.push({name,status:'PASS'});}catch(e){cases.push({name,status:'FAIL',error:e.message});}}
function run(result,bgPantone,{bg='#ffffff'}={}){
 const els={inks:{value:''},inkEstimateNote:{}};
 const ctx={state:{removed:true,bg,text:'',bgPantone,textPantone:'',photoLayout:null},logoImg:null,photoImg:null,CombinedInks:require('../frontend/combined-inks.js'),PantoneApprox:require('../frontend/pantone.js'),PrintInks:{estimate:()=>({...result,colors:[...result.colors]})},$:id=>els[id],invalidateQuote(){},printInkKey:null,printInkManual:false,printInkEstimate:null,isUnprinted:()=>false,isDeclaredQuote:()=>false};
 ctx.window=ctx;vm.createContext(ctx);
 vm.runInContext(fs.readFileSync('frontend/pantone-data.js','utf8'),ctx);
 vm.runInContext([line('effectiveBackground'),line('pantoneGroundInk'),line('pantoneGroundPending'),line('pricing')].join('\n'),ctx);
 vm.runInContext(inks.slice(inks.indexOf('function canonicalSourceGroundPalette('),inks.indexOf('\n',inks.indexOf('function canonicalSourceGroundPalette('))),ctx);
 vm.runInContext(inks.slice(inks.indexOf('function printInkFingerprint('),inks.indexOf('const calculateBeforePrintInks=')),ctx);
 ctx.syncPrintInks();return {ctx,els};
}
const logo={count:2,colors:['#da291c','#ffcd00'],uncertain:false};
test('Beyaz zeminde klişe yalnız logo renkleri',()=>{const {els,ctx}=run(logo,'');assert.equal(els.inks.value,'2');assert.equal(ctx.pantoneGroundInk(),null);});
test('Eşleşen Pantone zemin kodu klişe sayısını bir artırır',()=>{const {els,ctx}=run(logo,'286 C');assert.deepEqual(JSON.parse(JSON.stringify(ctx.pantoneGroundInk())),{code:'286 C',color:'#0032a0'});assert.equal(els.inks.value,'3');assert.equal(ctx.state.inkSelection.status,'estimated');assert.match(els.inkEstimateNote.textContent,/Zemin Pantone rengi klişe hesabına dahil edildi/);assert.doesNotMatch(els.inkEstimateNote.textContent,/belirlenecek/);});
test('Önizleme beyaz kalsa bile sayım Pantone zeminine göre yapılır',()=>{const {els}=run(logo,'pantone 286 c',{bg:'#ffffff'});assert.equal(els.inks.value,'3');});
test('Zemin rengi logodaki bir renkle aynıysa tekrar sayılmaz',()=>{const {els}=run({count:2,colors:['#0032a0','#ffcd00'],uncertain:false},'286 C');assert.equal(els.inks.value,'2');});
for(const code of ['9999 C','286','286 U','871 C'])test('Eşleşmeyen kod ('+code+') klişeyi belirlenecek bırakır',()=>{const {els,ctx}=run(logo,code);assert.equal(ctx.pantoneGroundInk().color,null);assert.equal(ctx.pantoneGroundPending(),true);assert.equal(els.inks.value,'');assert.equal(ctx.state.inkSelection.status,'unknown');assert.equal(ctx.state.inkSelection.selectedCount,null);assert.match(els.inkEstimateNote.textContent,/zemin klişesi belirlenecek/);assert.match(els.inkEstimateNote.textContent,/Logo ve yazı: 2 renk/);});
test('Eşleşmeyen kodda fiyat klişesiz ara toplamdır, kesin toplam gösterilmez',()=>{const {ctx}=run(logo,'9999 C');const price=ctx.pricing(10000,ctx.effectiveBackground(),'İstanbul','Kadıköy','new',null,rules);assert.equal(price.plateUnknown,true);assert.equal(price.plate,null);assert.equal(price.total,null);assert.equal(price.totalStatus,'partial-excludes-plate');assert.ok(price.color>0,'renkli zemin birim farkı yine uygulanır');});
test('Eşleşen kodda klişe bedeli zemin dahil hesaplanır',()=>{const {ctx,els}=run(logo,'286 C');const price=ctx.pricing(10000,ctx.effectiveBackground(),'İstanbul','Kadıköy','new',Number(els.inks.value),rules);assert.equal(price.plate,3*rules.platePerInkKurus);assert.equal(price.totalStatus,'estimated-complete');});
// Talep: zemin Pantone kodu sunucu doğrulamasından geçer; fazla alan veya bozuk değer reddedilir.
const leadCase=import('../server/lead-service.mjs').then(({validateLead})=>{
 const base=()=>({requestId:'a91320aa-8dc0-4233-a039-6bfabb233def',kind:'complete',printMode:'printed',consent:{accepted:true,version:'lead-v1'},productId:'BM12',quantity:10000,fragrance:'lemon',contact:{companyName:'Örnek',contactName:'Deneme Kişi',phone:'05001234567',email:'',province:'İstanbul',district:'Kadıköy'},design:{background:'#0032a0',frontInkColors:[],frontText:'',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:''}});
 test('Talep zemin Pantone kodunu kabul eder (isteğe bağlı)',()=>{assert.equal(validateLead(base()),true);const p=base();p.design.groundPantone='286 C';assert.equal(validateLead(p),true);});
 for(const bad of ['','   ','x'.repeat(41),'286\nC',12])test('Talep bozuk zemin Pantone kodunu reddeder: '+JSON.stringify(bad),()=>{const p=base();p.design.groundPantone=bad;assert.equal(validateLead(p),false);});
});
leadCase.catch(e=>cases.push({name:'lead import',status:'FAIL',error:e.message})).finally(()=>{console.log(cases);if(cases.some(x=>x.status==='FAIL'))process.exit(1);});
