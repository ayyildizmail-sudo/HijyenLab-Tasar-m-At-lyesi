'use strict';
// Madde 15: açılışta gereksiz görsel inmez. Isıtıcı fotoğrafı gecikmeli; ekrandaki logo orijinalin küçük PNG kopyası.
const assert = require('node:assert/strict'), fs = require('node:fs');
const hp = fs.readFileSync('frontend/heater-product.js', 'utf8'), ho = fs.readFileSync('frontend/heater-offer.js', 'utf8');
assert(hp.includes("el('img', { loading: 'lazy', src: 'assets/isitici-rtd23a.jpg'"), 'ısıtıcı ürün ekranı fotoğrafı gecikmeli');
assert(ho.includes("img.loading = 'lazy'"), 'teklifteki ısıtıcı fotoğrafı gecikmeli');
const html = fs.readFileSync('frontend/index.html', 'utf8');
assert(html.includes('src="assets/hijyenlab-logo-ekran.png" alt="HijyenLab logosu" width="600" height="229"'));
assert(!/<img[^>]*isitici-rtd23a/.test(html), 'açılış sayfasında ısıtıcı görseli yok');
assert(fs.statSync('frontend/assets/hijyenlab-logo-ekran.png').size < 25000);
assert(fs.readFileSync('frontend/app.js', 'utf8').includes("brand=await loadImage('assets/hijyenlab-logo.png')"), 'teklif görseli orijinal logoyu kullanır');
console.log('PASS opening-weight: ısıtıcı görseli gecikmeli, ekran logosu küçük kopya');
