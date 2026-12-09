'use strict';
// ?urun= parametresi: geçerli ürün kodu önceden seçilir; geçersiz değer yok sayılır.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const catalog = require('../frontend/product-catalog.js');
test('all real catalog ids are accepted case-insensitively', () => {
  assert.deepEqual(catalog.items.map(i => i.id), ['BM12', 'BM11', 'BM13', 'BM15', 'BM21', 'BM545', 'OSHIBORI']);
  for (const id of catalog.items.map(i => i.id)) {
    assert.equal(catalog.idFromQuery('?urun=' + id), id);
    assert.equal(catalog.idFromQuery('?urun=' + id.toLowerCase()), id);
  }
  assert.equal(catalog.idFromQuery('?lang=en&urun=Oshibori'), 'OSHIBORI');
  assert.equal(catalog.idFromQuery('?urun=%20bm545%20'), 'BM545');
});
test('invalid, missing or malformed values are ignored', () => {
  for (const s of ['', '?', '?urun=', '?urun=BM99', '?urun=BM12x', '?urun=<script>', '?product=BM21', '?urun=__proto__', null, undefined]) assert.equal(catalog.idFromQuery(s), null, String(s));
});
test('product-ui preselects only through the normal selectProduct path; ?lang untouched', () => {
  const ui = fs.readFileSync('frontend/product-ui.js', 'utf8');
  assert(ui.includes('const wanted=ProductCatalog.idFromQuery(globalThis.location?.search);if(wanted&&wanted!==globalThis.selectedProductId)selectProduct(wanted);'));
  assert(!/searchParams\.set|history\.replaceState|location\.search\s*=/.test(ui));
});
