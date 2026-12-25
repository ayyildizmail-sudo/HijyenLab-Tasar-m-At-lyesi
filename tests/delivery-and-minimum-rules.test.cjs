'use strict';
// Kurul kararları 1, 2, 16, 18, 19, 34, 35, 46, 50: teslim süresi, en az sipariş ve kargo cümleleri tek kurala uyar.
const assert=require('node:assert/strict'),fs=require('node:fs'),test=require('node:test');
const welcome=require('../frontend/welcome-layout.js'),reorder=require('../frontend/reorder.js');
const read=f=>fs.readFileSync('frontend/'+f,'utf8'),day=new Date(2026,11,23);
test('ilk ekran: baskısız 5 gün, baskılı 25 gün, baskılı oshibori siparişte teyit',()=>{
 assert.equal(welcome.deliveryText(day,'BM12',true),'Bugün onaylarsanız tahmini teslim: 28 Aralık 2026 (yaklaşık 5 gün).');
 assert.match(welcome.deliveryText(day,'OSHIBORI',true),/yaklaşık 5 gün/);
 assert.match(welcome.deliveryText(day,'BM12',false),/25 takvim günü/);
 assert.match(welcome.deliveryText(day,'OSHIBORI',false),/teyit edilir/);
});
test('teklif adımı, sonuç ekranı ve JPG: önce baskısız, sonra oshibori kuralı uygulanır',()=>{
 const app=read('app.js');
 assert.match(app,/isUnprinted\(\)&&!\(typeof fragranceSnapshot==='function'&&fragranceSnapshot\(\)\?\.id==='other'\)\?'Tahmini teslim: yaklaşık 5 gün\.':rules\.product==='OSHIBORI'/);
 assert.match(app,/isUnprinted\(\)&&!\(typeof fragranceSnapshot==='function'&&fragranceSnapshot\(\)\?\.id==='other'\)\?'Tahmini teslim: yaklaşık 5 gün':globalThis\.selectedProductId==='OSHIBORI'/);
 assert.match(app,/printMode==='unprinted'&&quoteSnapshot\.fragrance\?\.id!=='other'\?'Teslim süresi: sipariş onayından itibaren yaklaşık 5 gün\.'/);
 assert(!app.includes('fiyatla dahildir'));assert(app.includes("'Kargo, il seçince hesaplanır ve toplama eklenir.'"));
});
test('tekrar sipariş: Türkiye 20 gün, yurt dışı 20 gün + nakliye, baskısız 5 gün',()=>{
 const o={p:'BM12',m:'printed'};
 assert.match(reorder.deliveryLine(o,day,false),/yaklaşık 20 gün/);
 assert.equal(reorder.deliveryLine(o,day,true),'Tekrar sipariş: 20 gün üretim + nakliye.');
 assert.match(reorder.deliveryLine({p:'BM12',m:'unprinted'},day,false),/yaklaşık 5 gün/);
 assert.match(reorder.deliveryLine({p:'OSHIBORI',m:'printed'},day,false),/teyit edilir/);
 // Baskısız Oshibori'de özel koku ayrıca üretilir: 5 gün sözü verilmez; hazır kokuda 5 gün sürer.
 for(const abroad of [false,true]){assert.equal(reorder.deliveryLine({p:'OSHIBORI',m:'unprinted',f:'Diğer'},day,abroad),'Teslim tarihi sipariş aşamasında teyit edilir.');assert.match(reorder.deliveryLine({p:'OSHIBORI',m:'unprinted',f:'Limon'},day,abroad),/5 gün/);}
 const text=reorder.message({c:'HL-ABCDEF',l:'Ürün',f:'Limon',q:14400,m:'printed',p:'BM12'},16000,40);
 assert.match(text,/Koli sayısı: 40 \(16\.000 adet\)/);assert.match(text,/Önceki adet: 14\.400/);
});
test('baskısız "en az 1 koli" yalnız Türkiye içinde; yurt dışında 1 palet',()=>{
 const ui=read('unprinted-ui.js');assert.match(ui,/abroad\?' · Klişe bedeli yok · en az 1 palet \(36 koli\)':' · Klişe bedeli yok\. '\+least\+'\.'/);
 // Baskısız Oshibori'de özel koku seçiliyse en az koli, özel koku alt sınırıdır: 10.000 / 250 = 40.
 const line=ui.split('\n').map(x=>/const least=(.*?);/.exec(x)).find(Boolean)[1],least=new Function('customScent','fragranceOrderMinimum','rules','return '+line);
 assert.equal(least('',()=>0,{unitsPerBox:250}),'En az 1 koli');assert.equal(least('Nane',()=>10000,{unitsPerBox:250}),'En az 40 koli');
});
