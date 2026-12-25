'use strict';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),S=require('../frontend/sample-request.js');
const ok={name:'Ayşe Yılmaz',company:'Deneme Otel',phone:'0532 123 45 67',address:'Atatürk Cad. No:5 Bodrum / Muğla',products:['BM21']};
assert.equal(S.validate(ok),null);
assert.equal(S.validate({...ok,name:'Ayşe'}).field,'sampleName');
assert.equal(S.validate({...ok,phone:'123'}).field,'samplePhone');
assert.equal(S.validate({...ok,phone:'abc 1234567890'}).field,'samplePhone');
assert.equal(S.validate({...ok,phone:'+86 138 0013 8000 12'}),null,'15 haneli uluslararası numara kabul edilir');assert.equal(S.validate({...ok,phone:'+86 138 0013 8000 123'}).field,'samplePhone','16 hane reddedilir');
assert.equal(S.validate({...ok,address:'Bodrum'}).field,'sampleAddress');
assert.equal(S.validate({...ok,products:[]}).field,'sampleProducts');
assert.equal(S.validate({...ok,products:['FAKE']}).field,'sampleProducts');
const m=S.message({...ok,products:['BM12','OSHIBORI']});
assert.match(m,/ücretsiz numune/);assert.match(m,/Ad soyad: Ayşe Yılmaz/);assert.match(m,/25 × 30 cm Rulo Islak Havlu, Oshibori/);assert.match(m,/İşletme adı: Deneme Otel/);assert.doesNotMatch(m,/koku/i,'numunede koku sorulmaz');
// Türkiye'de işletme adı zorunlu; yurt dışında e-posta ve ülke zorunlu, firma isteğe bağlı.
assert.equal(S.validate({...ok,company:''}).field,'sampleCompany');
const out={...ok,company:'',email:'a@b.co',country:'Almanya'};
assert.equal(S.validate(out,true),null);assert.equal(S.validate({...out,email:'a@b'},true).field,'sampleEmail');assert.equal(S.validate({...out,country:''},true).field,'sampleCountry');
assert.match(S.message(out),/E-posta: a@b\.co\nÜlke: Almanya/);
assert(!/adet|miktar/i.test(m),'no quantity promise');
assert.equal(S.message({...ok,name:'A\nB  C'}).split('\n')[1],'Ad soyad: A B C','control chars flattened');
assert(S.link(ok).startsWith('https://wa.me/905425699869?text='));
console.log('PASS sample request: validation, allowlisted products, no scent question, no quantity promise, WhatsApp link.');
// ?numune=1 veya #numune → form açık gelir (ana site bağlantısı).
assert.equal(S.wantsSample({ search: '?numune=1', hash: '' }), true);
assert.equal(S.wantsSample({ search: '?lang=de&numune=1', hash: '' }), true);
assert.equal(S.wantsSample({ search: '', hash: '#numune' }), true);
assert.equal(S.wantsSample({ search: '?numune=0', hash: '' }), false);
assert.equal(S.wantsSample({ search: '', hash: '' }), false);
console.log('PASS sample request deep link: ?numune=1 / #numune opens the form.');
// Ana site komutu için open(): form kurulmadan false.
assert.equal(S.open(), false);
assert(require('node:fs').readFileSync('frontend/sample-request.js', 'utf8').includes('openForm = () => { box.open = true;'));
// ?numune=1&urun=KOD → o ürünün kutusu işaretli gelir; listede olmayan kod ya da numune istenmeyen adres yok sayılır.
assert.equal(S.sampleProduct({ search: '?numune=1&urun=BM545', hash: '' }), 'BM545');
assert.equal(S.sampleProduct({ search: '?lang=de&numune=1&urun=oshibori', hash: '' }), 'OSHIBORI');
assert.equal(S.sampleProduct({ search: '?urun=BM21', hash: '#numune' }), 'BM21');
assert.equal(S.sampleProduct({ search: '?numune=1&urun=BM41', hash: '' }), '', 'ısıtıcı numune listesinde yok');
assert.equal(S.sampleProduct({ search: '?numune=1&urun=<x>', hash: '' }), '');
assert.equal(S.sampleProduct({ search: '?numune=1', hash: '' }), '');
assert.equal(S.sampleProduct({ search: '?urun=BM12', hash: '' }), '', 'numune istenmiyorsa işaretleme yok');
assert(require('node:fs').readFileSync('frontend/sample-request.js', 'utf8').includes('const pre = sampleProduct(root.location);'));
console.log('PASS sample request deep link: ?urun=KOD preselects the product checkbox.');
{ // Yurt dışında tek parça ad kabul edilir; Türkiye'de ad ve soyad istenir.
  const { validate } = require('../frontend/sample-request.js'), check = require('node:assert/strict');
  const base = { company: 'Mercan', phone: '0532 123 45 67', address: 'Deneme sokak no 5', email: 'a@example.com', country: 'JP', products: ['OSHIBORI'] };
  for (const name of ['田中太郎', '李', 'Madonna', 'محمد علي']) check.equal(validate({ ...base, name }, true), null, name);
  for (const name of ['', '   ', '123 45', '...']) check.equal(validate({ ...base, name }, true).message, 'Adınızı yazın.', name);
  check.equal(validate({ ...base, name: 'Madonna' }, false).message, 'Adınızı ve soyadınızı yazın.');
  check.equal(validate({ ...base, name: 'Ayşe Deneme' }, false), null);
  console.log('PASS yurt dışı numune adı');
}
