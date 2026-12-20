'use strict';
const assert=require('node:assert/strict');
const modelModule={exports:{}};new Function('module','exports',require('node:fs').readFileSync(require('node:path').join(__dirname,'../frontend/fragrance.js'),'utf8'))(modelModule,modelModule.exports);const F=modelModule.exports;
const ids=['flambau','green_tea','bodrum_mandarin','lemon'];
assert.deepEqual(F.OPTIONS.map(o=>o.id),ids);
assert.deepEqual(F.OPTIONS.map(o=>o.label),['Flambeau çiçeği','Yeşil çay','Bodrum mandalinası','Limon']);
for(const id of ids)assert.equal(F.validId(id),true);
for(const id of ['unscented','kokusuz','rose','Flambeau','',null,undefined,0,{},['lemon'],'toString','__proto__'])assert.equal(F.validId(id),false);
// Koku yüzdesi/sayımı kaldırıldı: model yalnız seçenekleri ve özel koku kurallarını taşır.
for(const gone of ['seedStats','normalizeStats'])assert.equal(gone in F,false,gone);
assert(F.OPTIONS.every(o=>!('seed' in o)),'no seed counts');
console.log('PASS fragrance: four options, valid IDs, no preference statistics');

