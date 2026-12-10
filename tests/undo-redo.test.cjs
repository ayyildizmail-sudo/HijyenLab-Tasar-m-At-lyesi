// "Yinele" düğmesi: geri alınan düzenlemeler sırayla yinelenir; yeni düzenleme yinelenecekleri siler (10 Aralık 2026 kararı).
'use strict';
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const app=fs.readFileSync('frontend/app.js','utf8'),lines=app.split('\n');
const pick=prefix=>{const l=lines.find(x=>x.startsWith(prefix));assert.ok(l,prefix+' bulunmalı');return l;};
const head=app.slice(app.indexOf('// Geri al / Yinele'),app.indexOf('\n',app.indexOf('function remember(')));
const code=[head,pick('async function restoreSnapshot('),pick("$('undo').onclick="),pick("$('redo').onclick=")].join('\n');
const buttons={undo:{disabled:false},redo:{disabled:true},reset:{}},messages=[];
const c={state:{x:1},history:[],future:[],loading:0,logoImg:null,photoImg:null,
  $:id=>buttons[id],document:{getElementById:id=>buttons[id]},
  cancelCurrentProcessing(){},loadImage:async()=>({}),restoreProcessingResult(){},refresh(){},status:m=>messages.push(m)};
vm.createContext(c);vm.runInContext(code.replace(/^let /gm,'var '),c);
const x=()=>vm.runInContext('state.x',c),set=v=>vm.runInContext(`remember();state={...state,x:${v}}`,c),len=n=>vm.runInContext(n+'.length',c);
assert.equal(buttons.redo.disabled,true);
set(2);set(3);assert.equal(x(),3);assert.equal(len('history'),2);
(async()=>{
  await buttons.undo.onclick();assert.equal(x(),2);assert.equal(buttons.redo.disabled,false,'geri alınca Yinele açılır');
  await buttons.undo.onclick();assert.equal(x(),1);assert.equal(len('future'),2);
  await buttons.redo.onclick();assert.equal(x(),2);
  await buttons.redo.onclick();assert.equal(x(),3);assert.equal(buttons.redo.disabled,true,'yinelenecek kalmayınca kapanır');
  await buttons.redo.onclick();assert.equal(x(),3,'boşken yinele bir şey yapmaz');
  await buttons.undo.onclick();assert.equal(x(),2);assert.equal(len('history'),1);
  set(9);assert.equal(len('future'),0,'yeni düzenleme yinelenecekleri siler');assert.equal(buttons.redo.disabled,true);
  await buttons.undo.onclick();assert.equal(x(),2);
  assert.ok(messages.includes('Düzenleme yinelendi.')&&messages.includes('Son düzenleme geri alındı.'));
  // 35 adım sınırı yinele yığınında da geçerli.
  for(let i=0;i<40;i++)set(100+i);for(let i=0;i<40;i++)await buttons.undo.onclick();assert.equal(len('future'),35);
  // Arayüz ve kablolama.
  const html=fs.readFileSync('frontend/index.html','utf8');assert.ok(html.includes('<button id="undo">↶ Geri al</button><button id="redo" disabled>↷ Yinele</button>'));
  for(const [f,s] of [['frontend/app.js','resetDesign();history=[];future=[];syncRedoButton();'],["frontend/product-ui.js","history=[];if(typeof future!=='undefined')future=[];if(typeof syncRedoButton==='function')syncRedoButton()"],["frontend/unprinted-ui.js","history=[];if(typeof future!=='undefined')future=[];if(typeof syncRedoButton==='function')syncRedoButton();"]])assert.ok(fs.readFileSync(f,'utf8').includes(s),f+' geçmişi sıfırlarken yineleri de siler');
  const multi=fs.readFileSync('frontend/multi-logo-ui.js','utf8');assert.ok(multi.includes("wrapHistoryButton('undo',()=>history);if($('redo'))wrapHistoryButton('redo',()=>future);"));
  const extra=JSON.parse(fs.readFileSync('i18n-src/extra.json','utf8'));assert.equal(extra['↷ Yinele'].length,10);assert.equal(extra['Düzenleme yinelendi.'].length,10);
  console.log('PASS undo/redo: sıra, düğme durumu, yeni düzenlemede temizleme, 35 adım sınırı, sıfırlama noktaları, çoklu logo ve 10 dil.');
})().catch(e=>{console.error(e);process.exit(1);});
