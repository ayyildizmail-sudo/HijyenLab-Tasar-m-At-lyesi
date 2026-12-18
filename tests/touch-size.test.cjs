'use strict';
// Madde 13: telefonda küçük düğmeler en az 44 px, küçük yazılar en az 13 px; dosya en son yüklenir.
const assert = require('node:assert/strict'), fs = require('node:fs');
const css = fs.readFileSync('frontend/touch-size.css', 'utf8'), html = fs.readFileSync('frontend/index.html', 'utf8');
for (const id of ['#deliveryPlace > button', '#sampleFront', '#simpleColor', '#undo', '#download', '#back', '#editQuoteDetails', '#qty', '#reorderLink', '#privacyLink', '#quoteOpen']) assert(css.includes(id), id);
assert.equal((css.match(/min-height: 44px/g) || []).length, 4);
assert(css.includes('details.priceNotes') && css.includes('details.simpleTechnical'), 'açılır başlıklar');
assert(css.includes('main .priceRow small, #runtimeBuild { font-size: 13px; }'));
assert(!/font-size: 1[0-2]px/.test(css), '13 pikselden küçük yazı yok');
assert(!/header/.test(css.replace(/^\/\*[\s\S]*?\*\//, '')), 'üst firma satırına dokunulmaz');
const order = ['no-logo-menu.css', 'touch-size.css'].map(f => html.indexOf(f)); assert(order[0] > 0 && order[1] > order[0]);
console.log('PASS touch-size: 44 px dokunma, 13 px yazı');
