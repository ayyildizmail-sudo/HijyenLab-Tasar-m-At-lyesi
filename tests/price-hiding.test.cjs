// Fiyat gizleme: yabancı dilde/yurt dışı teslimde Türkiye fiyatı sayfaya hiç yazılmaz; bilinmeyen dil İngilizce açılır;
// Türkçe atölyede teslim yeri sorusu (?teslim=yurtdisi) fiyatsız palet akışına geçirir; Türkiye fiyatında iç piyasa notu.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const I = require('../frontend/i18n/i18n.js'), D = require('../frontend/delivery-place.js');
test('yurt dışı bayrağı: yabancı dil her zaman, Türkçede yalnız ?teslim=yurtdisi', () => {
  assert.equal(I.abroadOf('', 'en'), true);
  assert.equal(I.abroadOf('?lang=tr', 'tr'), false);
  assert.equal(I.abroadOf('?lang=tr&teslim=yurtdisi', 'tr'), true);
  assert.equal(I.abroadOf('?lang=tr&teslim=turkiye', 'tr'), false);
});
test('teslim yeri adresi: diğer parametreler korunur', () => {
  assert.equal(D.target('https://x.test/?lang=tr&urun=BM11', true), 'https://x.test/?lang=tr&urun=BM11&teslim=yurtdisi');
  assert.equal(D.target('https://x.test/?lang=tr&teslim=yurtdisi&urun=BM11', false), 'https://x.test/?lang=tr&urun=BM11');
});
test('pazar kuralları dil değil teslim yerine bağlı (HLI18n.abroad)', () => {
  for (const f of ['foreign-market.js', 'heater-offer.js', 'heater-product.js', 'visitor-requests.js', 'customer-focus.js', 'fragrance-ui.js']) {
    const s = read('frontend/' + f);
    assert.ok(/\.abroad\b/.test(s), f + ' abroad kullanır');
    assert.ok(!/HLI18n\?\.foreign\b(?!\s*&&\s*typeof)|i18n\?\.foreign\b|I\.foreign\)/.test(s.replace(/I&&I\.foreign&&typeof/, '')), f + ' pazar kararı için foreign kullanmaz');
  }
});
test('yabancı/yurt dışı modda TL metni sayfadan çıkarılır', () => {
  const fm = read('frontend/foreign-market.js');
  for (const sel of ['[data-commercial-prices]', '[data-commercial-vat]', '#pricing details.priceNotes', '#pricing h2 > small']) assert.ok(fm.includes(sel), sel);
  assert.match(fm, /MutationObserver\(scrub\)/);
  assert.match(read('frontend/heater-offer.js'), /\.\.\.\(foreign \? \[\] : \[price\]\)/);
  assert.match(read('frontend/heater-product.js'), /foreign \? null : unitOut,/);
  // Isıtıcı sayfasında fiyat yazıları yalnız Türkiye dalında doldurulur; yurt dışında kur da istenmez.
  assert.match(read('frontend/heater-product.js'), /if \(!foreign\) \{\s*const fx = rate\(\), p = priceTexts\(quantity, fx\)/);
  assert.match(read('frontend/heater-product.js'), /async function loadRate\(\) \{ if \(foreign \|\|/);
});
test('Türkiye fiyatında iç piyasa notu: toplamın altında ve teklif görselinde', () => {
  assert.ok(read('frontend/index.html').includes('<div id="breakdown"></div><p id="domesticNote">Türkiye içi teslim fiyatıdır · TL</p>'));
  assert.ok(read('frontend/foreign-market.js').includes('#domesticNote'));
  assert.match(read('frontend/delivery-place.css'), /#domesticNote\{/);
  const app = read('frontend/app.js');
  assert.ok(app.includes("c.fillText('Türkiye içi teslim · TL · KDV hariç',80,y+66)"));
});
test('teslim yeri betiği yabancı pazar betiğinden sonra yüklenir', () => {
  const html = read('frontend/index.html');
  assert.ok(html.indexOf('foreign-market.js') < html.indexOf('delivery-place.js') && html.includes('delivery-place.css'));
});
