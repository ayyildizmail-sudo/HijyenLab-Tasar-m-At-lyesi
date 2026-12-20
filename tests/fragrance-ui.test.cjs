/* CommonJS test harness. */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),Fragrance=require('../frontend/fragrance');
(async()=>{
const nodes={},storage=new Map(),calls=[],make=()=>({hidden:false,disabled:false,children:[],append(...items){this.children=this.children.filter(x=>!items.includes(x));this.children.push(...items)},before(){},focus(){},querySelector(){return make()}}),$=id=>nodes[id]||(nodes[id]=make());let invalidations=0,lastGo=null;
const ctx={Fragrance,$,state:{},step:4,latest:{value:100},document:{createElement:()=>make()},invalidateQuote(){invalidations++},designIssue:()=>false,showDesignIssue(){},rearQuoteReady:()=>true,hideRearPreview(){},showRearPreview(){},window:{scrollTo(){}},setTimeout:()=>1,clearTimeout(){},AbortController,crypto:{randomUUID:()=> '00000000-0000-4000-8000-000000000001'},localStorage:{getItem:k=>{calls.push('ls:'+k);return storage.get(k)},setItem:k=>{calls.push('ls:'+k)}},go:n=>{lastGo=n;ctx.hideFragrance()},fetch:async(url)=>{calls.push(url);throw Error('ağ kullanılmamalı')}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('frontend/fragrance-ui.js','utf8'),ctx);
const select=id=>vm.runInContext(`(()=>{const r=fragranceButtons.get('${id}').radio;r.checked=true;r.onchange();})()`,ctx);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
assert.equal(ctx.fragranceReady(),false);assert.equal(ctx.fragranceSnapshot(),null);assert.equal($('fragranceContinue').disabled,true);assert.equal($('fragranceCards').children.length,5);
ctx.showFragrance();await tick();
select('green_tea');assert(invalidations>0);assert.equal(ctx.latest,null);$('fragranceContinue').onclick();assert.equal(lastGo,2);assert.equal(ctx.fragranceReady(),true);assert.equal(ctx.fragranceSnapshot().label,'Yeşil çay');assert.equal(ctx.fragranceSnapshot().productFamily,'towels');
select('lemon');assert.equal(ctx.fragranceReady(),false,'değişen seçim yeniden onay ister');$('fragranceContinue').onclick();assert.equal(ctx.fragranceSnapshot().id,'lemon');assert(ctx.fragranceReady());
ctx.resetFragrance();assert.equal(ctx.fragranceReady(),false);assert.equal(ctx.fragranceSnapshot(),null);
// Koku seçimi hiçbir yere gönderilmez, tarayıcıda kimlik tutulmaz.
await tick();assert.deepEqual(calls,[],'no network or storage use');
const order=()=>vm.runInContext("$('fragranceCards').children.map(n=>[...fragranceButtons].find(([,v])=>v.label===n)[0]).join(',')",ctx);
ctx.hideFragrance();ctx.showFragrance();assert.equal(order(),'flambau,green_tea,bodrum_mandarin,lemon,other');
const ui=fs.readFileSync('frontend/fragrance-ui.js','utf8'),css=fs.readFileSync('frontend/style.css','utf8');assert(ui.includes("fragrancePrice.className='fragrancePriceSummary'"));assert(!ui.includes("fragrancePrice.className='notice"));assert(css.includes('.fragrancePriceSummary{display:block;'));assert.equal($('fragrancePriceValue').textContent.includes('Koku:'),true);
assert(!/başlangıç|yüzde|%|fragrancePercent|fragranceStats|istatisti|anonim|fetch\(|localStorage|fragrance-preferences/i.test(ui),'no percentages, statistics, network or anonymous id');
const model=fs.readFileSync('frontend/fragrance.js','utf8');assert(!/seed|percent|istatisti/i.test(model.replace(/^\/\*.*\*\/\n/,'')),'model has no preference counts');
assert(!fs.existsSync('app/api/fragrance-preferences/route.ts')&&!fs.existsSync('server/fragrance-preferences.mjs'),'server route removed');
for(const page of ['frontend/kvkk.html','frontend/kvkk-en.html'])assert(!/anonim kimlik|anonymous ID/.test(fs.readFileSync(page,'utf8')),page);
const cards=$('fragranceCards').children;
assert.equal(cards.filter(card=>card.className.includes('fragranceRecommended')).length,1);
assert.equal(cards[0].children[0].value,'flambau');
assert.equal(cards[0].children[1].children[1].textContent,'HijyenLab önerisi');
for(const id of ['flambau','green_tea','bodrum_mandarin','lemon']){select(id);assert.equal(ctx.fragranceSnapshot().id,id);assert.equal(ctx.fragranceReady(),false);assert.equal($('fragranceContinue').disabled,false);assert(vm.runInContext('[...fragranceButtons.values()].every(v=>!v.radio.disabled)',ctx));}

const app=fs.readFileSync('frontend/app.js','utf8'),life=fs.readFileSync('frontend/processing-lifecycle.js','utf8');assert(app.includes("(n===2||n===3)&&typeof fragranceReady==='function'&&!fragranceReady()"));assert(app.slice(app.indexOf("async function renderQuote(){"),app.indexOf("function preparePhotoCutout")).includes("if(designIssue()){showDesignIssue();return;}if(typeof fragranceReady==='function'&&!fragranceReady()"));assert(app.includes("quoteSnapshot.fragrance.label"));assert(life.includes("fragrance:typeof fragranceSnapshot==='function'?fragranceSnapshot():null"));assert(app.split("\n").find(line=>line.startsWith("$('downloadQuote').onclick=")).includes("if(designIssue()){showDesignIssue();return;}if(!validateLead(true))return;if(typeof fragranceReady==='function'&&!fragranceReady()"));
const privacyHtml=fs.readFileSync('frontend/index.html','utf8');
const summary=privacyHtml.slice(privacyHtml.indexOf('<section id="summary"'),privacyHtml.indexOf('<p id="status"'));
assert(summary.includes('Gönderim yapılmadı.'));
assert(!summary.includes('Anonim koku tercihi'));
const request=fs.readFileSync('frontend/visitor-requests.js','utf8');
assert(request.includes('id="requestConsent" type="checkbox">'));
assert(request.includes('Yukarıdaki bilgilerle talebimin kaydedilmesine ve talebim için benimle iletişime geçilmesine izin veriyorum.'));
assert(request.includes("if(busy||submitted||!$('requestConsent').checked)return"));
ctx.selectedProductId='BM21';ctx.resetFragrance();ctx.showFragrance();select('lemon');$('fragranceContinue').onclick();assert(ctx.fragranceReady());assert.equal(ctx.fragranceSnapshot().productFamily,'wet_wipes');assert.equal(ctx.fragranceSnapshot().id,'lemon');
ctx.isUnprinted=()=>true;ctx.syncFragrance();assert.equal(ctx.fragranceSnapshot().id,'green_tea');assert.equal(ctx.fragranceSnapshot().fixed,true);assert(ctx.fragranceReady());ctx.selectedProductId='BM12';ctx.resetFragrance();assert.equal(ctx.fragranceSnapshot().id,'flambau');ctx.isUnprinted=()=>false;ctx.syncFragrance();
await tick();assert.deepEqual(calls,[],'still no network or storage use');
console.log('PASS fragrance UI: recommended Flambeau first, all four selectable, local confirmation only, no percentages, statistics, network calls or anonymous browser ID');
})().catch(e=>{console.error(e);process.exitCode=1});
