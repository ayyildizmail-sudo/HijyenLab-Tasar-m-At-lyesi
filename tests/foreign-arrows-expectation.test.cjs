// Madde 15: Arapça (sağdan sola) okların yönü ve yurt dışı açılışındaki beklenti cümlesi.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = l => JSON.parse(fs.readFileSync(path.join(root, 'i18n-src', l + '.json'), 'utf8'));
const LANGS = ['ar', 'bg', 'de', 'el', 'en', 'es', 'fr', 'it', 'ro', 'ru'];

test('Arapçada ileri/geri okları sağdan sola yöne çevrilir', () => {
  const ar = read('ar'); let n = 0;
  for (const [k, v] of Object.entries(ar)) {
    if (!/[→←]/.test(k)) continue; n++;
    assert.equal(v.includes('→'), k.includes('←'), k);
    assert.equal(v.includes('←'), k.includes('→'), k);
  }
  assert.ok(n >= 20, 'oklu metin sayısı ' + n);
});

test('soldan sağa dillerde oklar kaynakla aynı yönde kalır', () => {
  for (const l of LANGS.filter(x => x !== 'ar')) for (const [k, v] of Object.entries(read(l))) {
    if (!/[→←]/.test(k)) continue;
    assert.equal(v.includes('→'), k.includes('→'), l + ': ' + k);
    assert.equal(v.includes('←'), k.includes('←'), l + ': ' + k);
  }
});

test('yurt dışında beklenti cümlesi telefon değil e-posta der ve her dilde çevrilidir', () => {
  const key = 'Teklif aşamasında işletme adı, ilgili kişi ve e-posta gerekir.';
  const src = fs.readFileSync(path.join(root, 'frontend/foreign-market.js'), 'utf8');
  assert.ok(src.includes("$('personaQuoteExpectation')") && src.includes(key));
  for (const l of LANGS) { const v = read(l)[key]; assert.ok(v && v !== key, l); }
  assert.match(read('en')[key], /e-mail/);
  assert.doesNotMatch(read('en')[key], /phone/);
});
