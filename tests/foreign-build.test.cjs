'use strict';
// Fiyatsız yurt dışı sürümü (/yd/): scripts/build-foreign.mjs çıktısında fiyat verisi ve Türkçe seçimi olmamalı.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { execFileSync } = require('node:child_process');

test('yd sürümü: fiyatsız katalog, fiyatsız sözlük, Türkçe yok', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'yd-'));
  try {
    execFileSync(process.execPath, ['scripts/build-foreign.mjs', out], { stdio: 'pipe' });
    const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
    assert.match(html, /<meta charset="utf-8"><meta name="hl-build" content="yd">/);
    assert.match(html, /frame-ancestors|Content-Security-Policy/);
    // JavaScript kapalıysa uyarı 10 dilde görünür; Türkçe sayfadaki uyarı değişmez.
    assert.match(html, /<html lang="en"/);
    const warning = /<noscript>[\s\S]*?<\/noscript>/.exec(html)[0], langs = [...warning.matchAll(/<p lang="([a-z]{2})"( dir="rtl")?>[^<]*JavaScript[^<]*<\/p>/g)];
    assert.deepEqual(langs.map(m => m[1]).sort(), require('../frontend/i18n/i18n.js').LANGS.filter(l => l !== 'tr').sort());
    assert.deepEqual(langs.filter(m => m[2]).map(m => m[1]), ['ar']); assert.doesNotMatch(warning, /etkin olmalıdır/);
    assert.match(fs.readFileSync('frontend/index.html', 'utf8'), /<html lang="tr"[\s\S]*Tasarım Atölyesi için JavaScript etkin olmalıdır\.<\/noscript>/);
    assert.equal(fs.existsSync(path.join(out, 'kvkk.html')), false);
    assert.equal(fs.existsSync(path.join(out, 'kvkk-en.html')), true);
    const catalog = fs.readFileSync(path.join(out, 'product-catalog.js'), 'utf8');
    for (const m of catalog.matchAll(/make\('([A-Z0-9]+)',[^;]*?,(\d+),(\d+),(\d+),(\d+)\)/g)) { assert.equal(m[2], '0', m[1]); assert.equal(m[3], '0', m[1]); }
    assert.doesNotMatch(catalog, /platePerInkKurus:[1-9]|freightPerBoxKurus:[1-9]/);
    const heater = fs.readFileSync(path.join(out, 'heater-product.js'), 'utf8');
    assert.match(heater, /const UNIT_USD = 0;/); assert.match(heater, /const FREIGHT_TL = 0;/);
    for (const f of fs.readdirSync(path.join(out, 'i18n')).filter(f => /^[a-z]{2}\.js$/.test(f))) {
      const s = fs.readFileSync(path.join(out, 'i18n', f), 'utf8');
      assert.doesNotMatch(s, /\d[\d.,]*\s*(TL\b|₺)/, f);
    }
    // Kaynakta da sayılı fiyat yok: gizli "Birim fiyatlar" metni, ısıtıcı yorumları (360 $ / 324 $ / 350 TL).
    assert.doesNotMatch(html, /\d[\d.,]*\s*(TL\b|₺|\$|USD\b|€)/);
    for (const f of ['heater-product.js', 'heater-offer.js', 'app.js', 'product-ui.js', 'unprinted-ui.js', 'customer-focus.js']) {
      const s = fs.readFileSync(path.join(out, f), 'utf8');
      assert.doesNotMatch(s, /\d[\d.,]*\s*(TL\b|₺|\$(?!\{)|USD\b|€)/, f);
      assert.doesNotMatch(s, /\b(360|324|350)\b[^\n]{0,4}(\$|TL)/, f);
    }
    // Sayı olarak duran tutarlar da yok: kuruş, sent ve dolar alanlarının hepsi 0 (kaynakta ise dolu; desen boşa çalışmıyor).
    const field = /\b(\w+Kurus|minorUnits|\w+Usd|\w+_USD|\w+_TL)['"]?\s*[:=]\s*(\d[\d._e]*)/g;
    const found = dir => fs.readdirSync(dir).filter(f => f.endsWith('.js')).flatMap(f => [...fs.readFileSync(path.join(dir, f), 'utf8').matchAll(field)].map(m => f + ' ' + m[1] + ' ' + m[2]));
    assert(found('frontend').filter(x => !x.endsWith(' 0')).length >= 10);
    assert.deepEqual(found(out).filter(x => !x.endsWith(' 0')), []);
    const i18n = fs.readFileSync(path.join(out, 'i18n', 'i18n.js'), 'utf8');
    assert.match(i18n, /ydBuild && picked === 'tr' \? 'en' : picked/);
  } finally { fs.rmSync(out, { recursive: true, force: true }); }
});

test('yd sürümü yayın derlemesine girer ve iframe korumasını taşır', () => {
  const prep = fs.readFileSync('scripts/prepare-legacy-frontend.mjs', 'utf8');
  assert.match(prep, /'scripts\/build-foreign\.mjs', 'public\/yd'/);
  const headers = fs.readFileSync('frontend/_headers', 'utf8');
  for (const route of ['/yd/', '/yd/index.html']) {
    const block = headers.split('\n\n').find(b => b.split('\n').some(l => l === route));
    assert.ok(block, route + ' başlık bloğu yok');
    assert.match(block, /frame-ancestors 'self' https:\/\/www\.hijyenlab\.com https:\/\/hijyenlab\.com/);
  }
});
