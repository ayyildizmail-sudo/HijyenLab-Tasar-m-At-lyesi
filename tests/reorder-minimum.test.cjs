/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness. */
// Tekrar siparişte ürünün en düşük adedi uygulanır (1 adet kabul edilmez).
const assert=require('node:assert/strict'),test=require('node:test');
globalThis.ProductCatalog=require('../frontend/product-catalog.js');
const R=require('../frontend/reorder.js');
test('baskılı ürün: beyaz zemin minimumu',()=>{assert.equal(R.minimumFor({p:'BM12',m:'printed'}),globalThis.ProductCatalog.rules('BM12').minimum.white);assert.equal(R.minimumFor({p:'BM21',m:'printed'}),globalThis.ProductCatalog.rules('BM21').minimum.white);});
test('baskısız ürün: bir koli',()=>{assert.equal(R.minimumFor({p:'BM12',m:'unprinted'}),globalThis.ProductCatalog.rules('BM12').unitsPerBox);});
test('kural bulunamazsa 1',()=>{assert.equal(R.minimumFor({p:'YOK',m:'printed'}),1);});
