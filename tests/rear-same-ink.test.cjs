/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness. */
// Arka yazıya ön yüzde zaten basılan renkle aynı mürekkep seçilirse yeni klişe sayılmaz.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const src=fs.readFileSync('frontend/print-inks-ui.js','utf8');
const fn=src.match(/function sameInkAs\([\s\S]*?\n}\n/);assert(fn,'sameInkAs bulunamadı');
const run=(bg,color,colors)=>{const s={state:{bg}};vm.createContext(s);vm.runInContext(fn[0],s);return s.sameInkAs(color,{status:'estimated',actualInkColors:colors});};
test('logo siyahı #000000 ile arka "Siyah" #111111 aynı mürekkep',()=>{assert.equal(run('#ffffff','#111111',['#000000']),'#000000');});
test('zemin "Siyah" #292929 da siyah ailesinde',()=>{assert.equal(run('#ffffff','#292929',['#000000']),'#000000');});
test('çok yakın renk aynı mürekkep sayılır',()=>{assert.equal(run('#ffffff','#7f0e2f',['#800d2e']),'#800d2e');});
test('gerçekten farklı renk yeni mürekkep kalır',()=>{assert.equal(run('#ffffff','#800d2e',['#000000']),null);assert.equal(run('#ffffff','#111111',['#c81e28','#102f59']),null);});
test('koyu gri (en parlak kanal >64) siyahla birleşmez',()=>{assert.equal(run('#ffffff','#505050',['#000000']),null);});
test('zemin rengiyle eşleşme sayılmaz',()=>{assert.equal(run('#102f59','#102f5a',['#102f59']),null);});
test('tahmin net değilse eşleşme yok',()=>{const s={state:{bg:'#ffffff'}};vm.createContext(s);vm.runInContext(fn[0],s);assert.equal(s.sameInkAs('#111111',{status:'unknown'}),null);});
