'use strict';
// Denetim Y4: açılışta yerleşim kayması. Ana bölüm betikler düzeni kurana kadar görünmez (yer kaplar), boot-ready.js
// en son yüklenip DOMContentLoaded + yazı tipleri + iki kare sonra gösterir; betik çalışmazsa CSS yedeği 12 sn'de gösterir.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('frontend/index.html','utf8'),css=fs.readFileSync('frontend/style.css','utf8');
assert.match(html,/<html lang="tr" class="hlBoot">/);
const scripts=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
assert.equal(scripts.at(-1),'boot-ready.js','boot-ready.js en son ertelenmiş betik');
assert.match(html,/<script src="boot-ready\.js\?v=[0-9a-f]{12}" defer><\/script>/);
assert.match(html,/<noscript><style>html\.hlBoot body>main\{visibility:visible;animation:none\}/,'JavaScript kapalıyken içerik görünür');
assert.match(html,/<p id="hlBootNote" class="hlBootNote" role="status">Atölye hazırlanıyor…<\/p><main>/);
assert.match(css,/html\.hlBoot body>main\{visibility:hidden;animation:hlBootReveal 0s linear 12s forwards\}/,'display:none değil, yer kaplar; yedek 12 sn');
assert.match(css,/@keyframes hlBootReveal\{to\{visibility:visible\}\}/);
assert.match(css,/html\.hlBoot \.hlBootNote\{display:block;position:fixed/,'bekleme notu yerleşimi itmez');
// Davranış: DOMContentLoaded sonrası, yazı tipleri ve iki kareden sonra sınıf kalkar; hl:ready olayı yayılır.
(async()=>{
 const classes=new Set(['hlBoot']),listeners={},events=[];let fontsResolve;const raf=[];
 const doc={readyState:'loading',documentElement:{classList:{remove:c=>classes.delete(c)}},fonts:{ready:new Promise(r=>{fontsResolve=r;})},addEventListener:(n,fn)=>{listeners[n]=fn;},dispatchEvent:e=>events.push(e.type)};
 const win={document:doc,setTimeout,requestAnimationFrame:fn=>raf.push(fn),CustomEvent:class{constructor(t){this.type=t;}}};
 vm.runInNewContext(fs.readFileSync('frontend/boot-ready.js','utf8'),{window:win,globalThis:win,Promise});
 assert(classes.has('hlBoot'));assert.equal(win.HijyenLabBoot.ready,false);
 listeners.DOMContentLoaded();await new Promise(r=>setTimeout(r,10));assert(classes.has('hlBoot'),'yazı tipi beklenir');
 fontsResolve();await new Promise(r=>setTimeout(r,10));assert(classes.has('hlBoot'),'iki kare beklenir');
 raf.shift()();raf.shift()();await new Promise(r=>setTimeout(r,10));
 assert(!classes.has('hlBoot'));assert.deepEqual(events,['hl:ready']);assert.equal(win.HijyenLabBoot.ready,true);
 // Kare çizilmeyen (arka plan) sekmede kısa süre sınırı yine gösterir.
 const c2=new Set(['hlBoot']),d2={readyState:'complete',documentElement:{classList:{remove:c=>c2.delete(c)}},addEventListener(){},dispatchEvent(){}};
 vm.runInNewContext(fs.readFileSync('frontend/boot-ready.js','utf8'),{window:{document:d2,setTimeout,requestAnimationFrame(){},CustomEvent:class{}},Promise});
 await new Promise(r=>setTimeout(r,400));assert(!c2.has('hlBoot'),'250 ms sınırı');
 console.log('PASS boot reveal: main hidden (layout kept) until scripts, fonts and two frames; noscript and 12 s CSS fallback; fixed boot note.');
})().catch(e=>{console.error(e);process.exitCode=1;});
