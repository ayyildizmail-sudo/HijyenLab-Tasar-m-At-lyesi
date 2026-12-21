'use strict';
// Madde 19c: teklif görselinde adet her yerde aynı biçimde (5.200) yazılır.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),fs=require('node:fs');
const app=fs.readFileSync(require.resolve('../frontend/app.js'),'utf8');
assert(app.includes("`Ürün bedeli (${Number(quoteFields.qty).toLocaleString('tr-TR')} × "),'price row uses grouped quantity');
assert(!app.includes('`Ürün bedeli (${quoteFields.qty} × '),'raw quantity no longer drawn');
assert(app.includes("c.fillText(Number(quoteFields.qty).toLocaleString('tr-TR')+' adet · '"),'product line uses the same format');
assert.equal(Number('5200').toLocaleString('tr-TR'),'5.200');
console.log('PASS quote quantity format: price row and product line both show 5.200.');
