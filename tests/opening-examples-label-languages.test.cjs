// Örnek tasarımların sesli okunan etiketi: 10 dil × 7 baskılı ürün × 2 yüzde Türkçe kelime kalmaz.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const I = require('../frontend/i18n/i18n.js'), C = require('../frontend/product-catalog.js');
const read = f => fs.readFileSync(path.join(__dirname, '../frontend', f), 'utf8');
function gallery(HLI18n) { const c = { HLI18n, document: { readyState: 'loading', addEventListener() {} } }; c.globalThis = c; c.window = c; vm.runInNewContext(read('opening-examples.js'), c); return c.HijyenLabOpeningExamples; }
test('etiketler her dilde tamamen çevrilir', () => {
  const printed = C.commercialSummary().products; assert.equal(printed.length, 7);
  for (const lang of I.LANGS.filter(l => l !== 'tr')) {
    const e = I.create(lang); vm.runInNewContext(read('i18n/' + lang + '.js'), { HLI18n: { register: e.register } });
    const G = gallery({ ...e, foreign: true });
    for (const id of printed) for (const face of ['front', 'back']) {
      const label = G.sampleLabel(2, C.get(id).label, face), where = lang + ' ' + id + ' ' + face + ': ' + label;
      assert.equal(label, [e.dict['Tasarım örneği'] + ' 2', e.dict[C.get(id).label], e.dict[face === 'front' ? 'ön yüz' : 'arka yüz']].join(' · '), where);
      assert.doesNotMatch(label, /yüz|Pamuk|Havlu|Islak|Mendil|Rulo|Katlı|Tasarım|undefined/, where);
      assert.equal(e.translate(label), label, 'sayfa çeviricisi yeniden bozmaz · ' + where);
    }
  }
});
test('Türkçe etiket aynı kalır', () => {
  const G = gallery(undefined); assert.equal(G.sampleLabel(1, 'Oshibori · 22,5 × 24,5 cm Pamuk Havlu', 'front'), 'Tasarım örneği 1 · Oshibori · 22,5 × 24,5 cm Pamuk Havlu · ön yüz');
});
