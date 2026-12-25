// Çok dil çekirdeği: dil seçimi, sözlük çevirisi, mesaj çevirisi, yabancı pazar koli kuralları ve sözlük kapsamı.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const I = require('../frontend/i18n/i18n.js'), M = require('../frontend/foreign-market.js');
const root = path.join(__dirname, '..');
test('dil seçimi: ?lang önce, sonra tarayıcı dili, yoksa en; geçersiz ?lang → en', () => {
  assert.equal(I.pick('?lang=en', ['de-DE']), 'en');
  assert.equal(I.pick('?lang=AR', []), 'ar');
  assert.equal(I.pick('?lang=xx', ['de-DE']), 'en');
  assert.equal(I.pick('?lang=', ['de-DE']), 'en');
  assert.equal(I.pick('', ['fr-CA', 'en']), 'fr');
  assert.equal(I.pick('', ['ja-JP']), 'en');
  assert.equal(I.pick('?foo=1', ['bg']), 'bg');
  assert.equal(I.pick('?lang=zh', ['tr-TR']), 'en', 'geçersiz ?lang tarayıcı Türkçe olsa da fiyatsız açılır');
  assert.equal(I.pick('', ['tr-TR', 'en']), 'tr');
  assert.equal(I.pick('', []), 'en');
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
test('yabancı pazar: en az 1 palet (36 koli), özel koku 2 palet (72 koli), ülke listesi; ülke önceden seçilmez', () => {
  assert.equal(M.PALLET_CARTONS, 36); assert.equal(M.CUSTOM_FRAGRANCE_CARTONS, 72);
  assert.match(M.cartonError(1, false), /1 palet \(36 koli\)/); assert.match(M.cartonError(35, false), /1 palet/); assert.equal(M.cartonError(36, false), '');
  assert.match(M.cartonError(0, false), /Koli/); assert.match(M.cartonError(1.5, false), /Koli/); assert.match(M.cartonError(2001, false), /Koli/);
  assert.match(M.cartonError(71, true), /2 palet/); assert.equal(M.cartonError(72, true), '');
  // Oshibori: özel koku en az 1 palet (36 koli); diğer ürünler 2 palet.
  assert.equal(M.customCartons('OSHIBORI'), 36); assert.equal(M.customCartons('BM12'), 72); assert.equal(M.customCartons('BM21'), 72);
  assert.equal(M.cartonError(36, true, 'OSHIBORI'), ''); assert.match(M.cartonError(35, true, 'OSHIBORI'), /1 palet \(36 koli\)/); assert.match(M.cartonError(71, true, 'BM545'), /2 palet/);
  const c = M.countries('de-DE'); assert.ok(c.length > 180); assert.ok(c.some(x => x.code === 'DE' && x.name === 'Deutschland'));
  for (const code of ['AW', 'BM', 'PR', 'KY', 'GP', 'MQ', 'RE', 'PF', 'GU', 'GI', 'JE', 'IM']) assert.ok(c.some(x => x.code === code && x.name !== code), code);
  assert.equal(new Set(M.REGIONS).size, M.REGIONS.length);
  assert.equal(M.defaultCountry, undefined);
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
// Denetim Y2/O3: "Etiket: değer" metinleri, sayı biçimi ve önceden Türkçe kalan metinler.
test('etiket öneki ayrı çevrilir; sayılar dilin biçimiyle; 1/2/3 renk, koku ve minimum notu çevrili', () => {
  const e = I.create('en');
  e.register('en', { 'Koku:': 'Fragrance:', 'Diğer:': 'Other:', 'Flambeau çiçeği': 'Flambeau flower', 'En az {#} adet • beyaz zemin': 'Min. {#} pcs • white background', 'Minimum adet otomatik seçildi': 'Minimum quantity selected automatically' });
  assert.equal(e.translate('Koku: Diğer: Vanilla'), 'Fragrance: Other: Vanilla');
  assert.equal(e.translate('Koku: Flambeau çiçeği'), 'Fragrance: Flambeau flower');
  assert.equal(e.translate('En az 5.200 adet • beyaz zemin · Minimum adet otomatik seçildi'), 'Min. 5,200 pcs • white background · Minimum quantity selected automatically');
  assert.equal(e.missing.size, 0);
  const es = I.create('es'); es.register('es', { 'En az {#} adet • beyaz zemin': 'Mín. {#} uds. • fondo blanco' });
  assert.equal(es.translate('En az 5.200 adet • beyaz zemin'), 'Mín. ' + new Intl.NumberFormat('es-ES').format(5200) + ' uds. • fondo blanco', 'sayı HLI18n.number ile aynı biçimde');
  const ar = I.create('ar'); ar.register('ar', { 'En az {#} adet • beyaz zemin': 'الحد الأدنى {#} قطعة • خلفية بيضاء' });
  assert.match(ar.translate('En az 20.000 adet • beyaz zemin'), /20,000/, 'Arapçada tek biçim (20,000)');
  for (const lang of I.LANGS.filter(l => l !== 'tr')) {
    const dict = JSON.parse(fs.readFileSync(path.join(root, 'i18n-src', lang + '.json'), 'utf8'));
    for (const k of ['1 renk', '2 renk', '3 renk', 'Koku:', 'Lütfen teslimat ilinizi seçin.', 'Minimum adet otomatik seçildi', '{cartons} koli × {carton} adet = {units} adet (1 palet)']) assert.ok(dict[k] && !/\brenk\b|\bkoli\b/.test(dict[k]), lang + ': ' + k);
    // Sözlükteki gruplu sayılar dilin Intl biçiminde (ör. Arapçada 20.000 yerine 20,000).
    for (const v of Object.values(dict)) for (const m of v.matchAll(/(?<![\d.,])\d{1,3}(?:[.,   ]\d{3})+(?!\d)/g)) assert.equal(m[0], new Intl.NumberFormat(I.LOCALES[lang]).format(Number(m[0].replace(/\D/g, ''))), lang + ': ' + v.slice(0, 60));
  }
});
test('zaten çevrilmiş ürün adı ikinci kez çevrilmez', () => {
  const ar = I.create('ar'); ar.register('ar', { 'Oshibori': 'أوشيبوري (Oshibori)' });
  const once = ar.t('Oshibori · deneme');
  assert.equal(once, 'أوشيبوري (Oshibori) · deneme');
  assert.equal(ar.t(once), once);
  assert.equal(ar.t(once + ': x Oshibori y'), once + ': x أوشيبوري (Oshibori) y');
});
