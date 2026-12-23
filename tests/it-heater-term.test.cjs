'use strict';
// İtalyanca ısıtıcı terimi sitedekiyle aynı: "riscaldatore per salviette" (site final değerlendirme 12. madde, 15.12.2026).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
test('İtalyanca metinlerde eski "scaldasalviette" kalmadı', () => {
  for (const f of ['i18n-src/it.json', 'i18n-src/extra.json', 'frontend/i18n/it.js', 'frontend/kvkk-it.html']) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /scaldasalviett/i, f);
  const it = JSON.parse(fs.readFileSync('i18n-src/it.json', 'utf8'));
  assert.equal(it['Isıtıcıyı da teklife ekle'], 'Aggiungete il riscaldatore per salviette alla mia richiesta di preventivo');
  assert.equal(it['Isıtıcı adedini kontrol edin (1–20).'], 'Controllate il numero di riscaldatori per salviette (1–20).');
});
