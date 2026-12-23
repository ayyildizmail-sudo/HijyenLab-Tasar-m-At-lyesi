'use strict';
// Denetim O4, O7, D10: müşteriye iç doğrulama mesajı yok; yabancı formda anında koli uyarısı; "Diğer" kokuda çift daire yok.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const read = f => fs.readFileSync('frontend/' + f, 'utf8');
test('O4: no internal "could not verify saved/statistics" messages shown to customers', () => {
  for (const f of ['app.js', 'fragrance-ui.js']) assert(!/kaydedildiğini doğrulayamıyoruz|istatistiğe kaydedildiği doğrulanamadı|istatistik kaydı sürüyor/.test(read(f)), f);
  assert(read('app.js').includes("status('İndirme başlatıldı. Baskıya hazır dosya değildir.')"));
  const extra = JSON.parse(fs.readFileSync('i18n-src/extra.json', 'utf8'));
  for (const k of ['İndirme başlatıldı. Baskıya hazır dosya değildir.', 'İndirme başlatıldı. Başlamazsa aşağıdaki görseli açıp kaydedin.']) assert.equal(extra[k]?.length, 10, k);
});
test('O7: foreign form shows an immediate carton warning below 1 pallet or below the custom-scent minimum', () => {
  const src = read('foreign-market.js');
  assert(src.includes("id: 'fqCartonsWarn'") && src.includes("cartonsWarn.setAttribute('aria-live', 'polite')"));
  assert(src.includes("const warn = $('fqCartonsWarn')") && src.includes('t(cartonProblem || pure.cartonError(NaN))'));
  assert(src.includes("for (const c of [cartons, country, company, name, email, phone, consent]) { c.addEventListener('input', refresh)"), 'her tuşta sync');
});
test('D10: "other" fragrance card has no extra circle icon next to its radio', () => {
  const src = read('fragrance-ui.js');
  assert(!src.includes("other:'○'")); assert(src.includes('title.append(...(icon.textContent?[icon]:[]),name)'));
});
