// Çok dil çekirdeği: dil seçimi, sözlük çevirisi, mesaj çevirisi, yabancı pazar koli kuralları ve sözlük kapsamı.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const I = require('../frontend/i18n/i18n.js'), M = require('../frontend/foreign-market.js');
const root = path.join(__dirname, '..');
test('dil seçimi: ?lang önce, sonra tarayıcı dili, yoksa tr; geçersiz ?lang → tr', () => {
  assert.equal(I.pick('?lang=en', ['de-DE']), 'en');
  assert.equal(I.pick('?lang=AR', []), 'ar');
  assert.equal(I.pick('?lang=xx', ['de-DE']), 'tr');
  assert.equal(I.pick('?lang=', ['de-DE']), 'tr');
  assert.equal(I.pick('', ['fr-CA', 'en']), 'fr');
  assert.equal(I.pick('', ['ja-JP']), 'tr');
  assert.equal(I.pick('?foo=1', ['bg']), 'bg');
  assert.deepEqual(I.LANGS, ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']);
  assert.equal(I.LOCALES.ar, 'ar-u-nu-latn');
  assert.equal(new Intl.NumberFormat(I.LOCALES.ar).format(14400).replace(/[^\d]/g, ''), '14400', 'Arapçada Latin rakam');
});
test('çeviri: tam eşleşme, boşluk korunur, parça çevirisi, yer tutucu, eksikte Türkçe kalır', () => {
  const e = I.create('en');
  e.register('en', { 'Görsel yükle': 'Upload image', 'Yüklediğiniz görsel çok küçük (': 'Your image is very small (', 'piksel).': 'pixels).', '{n} koli': '{n} cartons', 'Ürün:': 'Product:' });
  assert.equal(e.translate('  Görsel yükle '), '  Upload image ');
  assert.equal(e.translate('Yüklediğiniz görsel çok küçük (90 × 40 piksel).'), 'Your image is very small (90 × 40 pixels).');
  assert.equal(e.t('{n} koli', { n: 3 }), '3 cartons');
  assert.equal(e.translate('Bilinmeyen cümle'), 'Bilinmeyen cümle');
  assert.ok(e.missing.has('Bilinmeyen cümle'));
  assert.equal(e.message('Ürün: Görsel yükle\nAd: Jane'), 'Product: Upload image\nAd: Jane');
  const tr = I.create('tr'); tr.register('tr', { 'Görsel yükle': 'X' });
  assert.equal(tr.translate('Görsel yükle'), 'Görsel yükle', 'Türkçede sözlük uygulanmaz');
  assert.equal(e.translate('Logo'), 'Logo');
  e.register('en', { 'Yeşil çay seçildi': 'Green tea selected' });
  assert.equal(e.translate('Yeşil çay seçildi'), 'Green tea selected');
});
test('yabancı pazar: en az 1 koli, özel koku 2 palet (72 koli), ülke listesi ve varsayılan ülke', () => {
  assert.equal(M.PALLET_CARTONS, 36); assert.equal(M.CUSTOM_FRAGRANCE_CARTONS, 72);
  assert.equal(M.cartonError(1, false), ''); assert.equal(M.cartonError(36, false), '');
  assert.match(M.cartonError(0, false), /Koli/); assert.match(M.cartonError(1.5, false), /Koli/); assert.match(M.cartonError(2001, false), /Koli/);
  assert.match(M.cartonError(71, true), /2 palet/); assert.equal(M.cartonError(72, true), '');
  // Oshibori: özel koku en az 1 palet (36 koli); diğer ürünler 2 palet.
  assert.equal(M.customCartons('OSHIBORI'), 36); assert.equal(M.customCartons('BM12'), 72); assert.equal(M.customCartons('BM21'), 72);
  assert.equal(M.cartonError(36, true, 'OSHIBORI'), ''); assert.match(M.cartonError(35, true, 'OSHIBORI'), /1 palet \(36 koli\)/); assert.match(M.cartonError(71, true, 'BM545'), /2 palet/);
  const c = M.countries('de-DE'); assert.ok(c.length > 180); assert.ok(c.some(x => x.code === 'DE' && x.name === 'Deutschland'));
  assert.equal(M.defaultCountry(['de-AT', 'de']), 'AT'); assert.equal(M.defaultCountry(['en']), '');
});
test('her yabancı sözlük kaynaktaki tüm metinleri kapsar ve her dilin gizlilik bildirimi var', () => {
  const source = JSON.parse(fs.readFileSync(path.join(root, 'i18n-src/source.json'), 'utf8'));
  for (const lang of I.LANGS.filter(l => l !== 'tr')) {
    const file = path.join(root, 'frontend/i18n', lang + '.js');
    assert.ok(fs.existsSync(file), lang + ' sözlüğü yok');
    let dict = null; vm.runInNewContext(fs.readFileSync(file, 'utf8'), { HLI18n: { register: (code, d) => { assert.equal(code, lang); dict = d; } } });
    const missing = Object.keys(source).filter(k => !dict[k]);
    assert.deepEqual(missing.slice(0, 10), [], lang + ': eksik çeviri ' + missing.length);
    const kvkk = path.join(root, 'frontend', 'kvkk-' + lang + '.html');
    assert.ok(fs.existsSync(kvkk), lang + ' gizlilik bildirimi yok');
    const html = fs.readFileSync(kvkk, 'utf8');
    assert.match(html, new RegExp('<html lang="' + lang + '"' + (lang === 'ar' ? ' dir="rtl"' : '')));
    assert.match(html, /info@hijyenlab\.com/); assert.match(html, /Esentepe Mah\. Talatpaşa Cad\. No:5\/6, Şişli, İstanbul/); assert.match(html, /GDPR|RGPD|DSGVO|ΓΚΠΔ|ОРЗД|GDPR|RGPD|ОРЗД|التنظيم العام/);
    assert.doesNotMatch(html, /<script/i);
  }
});
test('yabancı akış: palet adetleri katalogla uyumlu (36 koli × koli içi)', () => {
  const src = fs.readFileSync(path.join(root, 'server/commercial-rules.generated.mjs'), 'utf8');
  const cartons = JSON.parse(src.match(/"cartons":\s*(\{[^}]*\})/)[1]);
  assert.deepEqual(Object.fromEntries(Object.entries(cartons).map(([k, v]) => [k, v * 36])), { BM12: 14400, BM11: 14400, BM13: 14400, BM15: 18000, BM545: 22500, BM21: 36000, OSHIBORI: 9000 });
});
