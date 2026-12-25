'use strict';
// Madde 14: teklif kodu görselde ve dosya adında; görsel, mesaj ve tekrar sipariş aynı kodu kullanır.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert = require('node:assert/strict'), fs = require('node:fs'), R = require('../frontend/reorder.js');
assert.equal(R.fileName(), 'HijyenLab-On-Teklif.jpg', 'kod yokken eski ad');
const o = { p: 'BM12', l: '25 × 30 cm Rulo Islak Havlu', f: 'Flambeau çiçeği', q: 5200, m: 'printed' };
const a = R.ensure(o);
assert.match(a, /^HL-[A-HJ-NP-Z2-9]{6}$/);
assert.equal(R.ensure({ ...o }), a, 'aynı bilgi aynı kod');
assert.equal(R.code(), a);
assert.equal(R.fileName(), 'HijyenLab-On-Teklif-' + a + '.jpg');
const b = R.ensure({ ...o, q: 10400 });
assert.notEqual(b, a, 'adet değişince yeni kod');
assert.equal(R.ensure({ ...o, p: 'YOK' }), null, 'bilinmeyen ürün');
{ // Tasarım ya da fiyat değişince yeni kod; değişmeyince aynı kod. Baskısız üründe tasarım sayılmaz.
  let design = 'yeşil', rear = { revision: 1, instagram: 'mercan' };
  globalThis.designFingerprint = () => design; globalThis.rearQuoteSnapshot = () => rear;
  const p = { ...o, t: 100 }, first = R.ensure(p);
  rear = { revision: 9, instagram: 'mercan' }; assert.equal(R.ensure({ ...p, t: 100 }), first, 'aynı içerik aynı kod');
  const seen = new Set([first]), fresh = why => { const c = R.ensure(p); assert(!seen.has(c), why); seen.add(c); assert.equal(R.ensure(p), c); };
  design = 'lacivert'; fresh('ön yüz'); rear = { revision: 9, instagram: 'baska' }; fresh('arka yüz'); p.t = 200; fresh('fiyat');
  assert.equal(R.ensure({ ...o }), R.code()); assert(seen.has(R.code()), 'toplam bildirmeyen özet paneli kodu değiştirmez');
  const plain = { ...p, m: 'unprinted' }, u = R.ensure(plain); design = 'x'; assert.equal(R.ensure(plain), u, 'baskısızda tasarım etkisiz');
  assert.deepEqual(Object.keys(R.decode(R.encode({ v: 1, c: u, ...plain }))).sort(), ['c', 'f', 'l', 'm', 'p', 'q', 'v'], 'fiyat ve tasarım bağlantıya yazılmaz');
  delete globalThis.designFingerprint; delete globalThis.rearQuoteSnapshot;
}
const app = fs.readFileSync('frontend/app.js', 'utf8');
assert(app.includes("globalThis.HijyenLabReorder?.ensure?.("), 'görsel çizilmeden önce kod oluşur');
assert(app.includes("c.fillText('Teklif kodu:',"), 'görselde teklif kodu');
assert(app.includes("a.download=(globalThis.HLI18n?.t?.('HijyenLab-On-Teklif')||'HijyenLab-On-Teklif')+(quoteCode?'-'+quoteCode:'')+'.jpg'"));
assert(app.includes("downloadLocalImage(src,globalThis.HijyenLabReorder?.fileName?.()"));
for (const f of ['experience-ui.js', 'design-share.js']) assert(fs.readFileSync('frontend/' + f, 'utf8').includes('HijyenLabReorder?.fileName?.()'), f);
const reorder = fs.readFileSync('frontend/reorder.js', 'utf8');
assert(!reorder.includes("current = null; currentKey = ''; return;"), 'özet gizlenince kod silinmez');
console.log('PASS quote-code: kod görselde, dosya adında, mesajda aynı');
