'use strict';
// Site terim taraması (16.12.2026): RU/BG cümle ortasında hitap küçük harf; RU/BG/EL Oshibori yazımı;
// yurt dışında "en az 3.000 adet" (baskılı Oshibori) uyarısı çıkmaz.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const read = l => JSON.parse(fs.readFileSync('i18n-src/' + l + '.json', 'utf8'));
const START = /(^|[.!?…\n«„"“·|]\s*)$/;
function midCapitals(text, words) {
  const re = new RegExp('(?<![\\p{L}\\d-])(' + words.join('|') + ')(?![\\p{L}\\d-])', 'gu'), out = [];
  for (const m of text.matchAll(re)) if (!START.test(text.slice(0, m.index))) out.push(m[1]);
  return out;
}
const RU = ['Вы', 'Вас', 'Вам', 'Вами', 'Ваш', 'Ваша', 'Ваше', 'Ваши', 'Вашего', 'Вашей', 'Вашему', 'Вашим', 'Вашими', 'Вашу', 'Ваших', 'Вашем'];
const BG = ['Вие', 'Вас', 'Вам', 'Ви', 'Ваш', 'Ваша', 'Ваше', 'Вашият', 'Вашия', 'Вашата', 'Вашето', 'Вашите'];
test('RU/BG: cümle ortasında büyük harfli hitap kalmadı (çeviriler ve KVKK sayfası)', () => {
  for (const [l, words] of [['ru', RU], ['bg', BG]]) {
    const bad = Object.values(read(l)).flatMap(v => midCapitals(v, words));
    assert.deepEqual(bad, [], l);
    const html = fs.readFileSync('frontend/kvkk-' + l + '.html', 'utf8');
    const text = [...html.matchAll(/>([^<]+)</g)].flatMap(m => midCapitals(m[1], words));
    assert.deepEqual(text, [], 'kvkk-' + l);
  }
});
test('Oshibori: başlık/menüde yerel yazım + (oshibori), cümle ortasında küçük Latin', () => {
  const native = { ru: 'Осибори (oshibori)', bg: 'Ошибори (oshibori)', el: 'Οσιμπόρι (oshibori)' };
  for (const l of ['ru', 'bg', 'el']) {
    const d = read(l);
    assert.equal(d['Oshibori'], native[l], l);
    assert(d['Oshibori Pamuk Havlu'].includes(native[l]), l);
    for (const [k, v] of Object.entries(d)) {
      if (k === 'Oshibori' || k === 'Oshibori Pamuk Havlu') continue;
      for (const m of v.matchAll(/Oshibori/g)) assert(START.test(v.slice(0, m.index)), l + ': ' + v);
    }
  }
});
test('yurt dışında baskılı Oshibori için 3.000 adet uyarısı yok; Türkiye içinde var', () => {
  const src = fs.readFileSync('frontend/visitor-requests.js', 'utf8');
  const load = abroad => { const c = { module: { exports: {} }, require, HLI18n: { abroad } }; c.window = c; vm.runInNewContext(src, c); return c.module.exports; };
  const p = { kind: 'complete', productId: 'OSHIBORI', printMode: 'printed', quantity: 500, contact: { contactName: 'Ad Soyad', phone: '0532 000 00 00' } };
  assert.match(load(false).requestError(p) || '', /3\.000/);
  assert.doesNotMatch(load(true).requestError(p) || '', /3\.000/);
});
