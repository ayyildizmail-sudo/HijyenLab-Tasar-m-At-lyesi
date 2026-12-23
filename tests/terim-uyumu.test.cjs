'use strict';
// Site terim taraması (16.12.2026, 23.12.2026 kararıyla): RU cümle ortasında hitap küçük, BG büyük harf (Вие); RU/BG/EL/AR Oshibori yazımı;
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
test('RU cümle ortasında küçük, BG her yerde büyük harfli hitap (çeviriler ve KVKK sayfası)', () => {
  for (const text of [...Object.values(read('bg')), fs.readFileSync('frontend/kvkk-bg.html', 'utf8')]) assert.doesNotMatch(text, new RegExp('(?<![\\p{L}\\d-])(' + BG.map(w => w.toLowerCase()).join('|') + ')(?![\\p{L}\\d-])', 'u'));
  for (const [l, words] of [['ru', RU]]) {
    const bad = Object.values(read(l)).flatMap(v => midCapitals(v, words));
    assert.deepEqual(bad, [], l);
    const html = fs.readFileSync('frontend/kvkk-' + l + '.html', 'utf8');
    const text = [...html.matchAll(/>([^<]+)</g)].flatMap(m => midCapitals(m[1], words));
    assert.deepEqual(text, [], 'kvkk-' + l);
  }
});
test('Oshibori: her dilde kendi yazımı; cümle içinde küçük harf (Almanca büyük); Arapçada adın yanında (Oshibori)', () => {
  const native = { ru: 'Осибори', bg: 'Ошибори', el: 'Οσιμπόρι', ar: 'أوشيبوري (Oshibori)' };
  for (const [l, name] of Object.entries(native)) {
    const d = read(l);
    assert.equal(d['Oshibori'], name, l);
    for (const v of Object.values(d)) {
      assert.doesNotMatch(v.replaceAll('أوشيبوري (Oshibori)', ''), /oshibori/i, l + ': ' + v);
      if (l !== 'ar') for (const m of v.matchAll(new RegExp(name, 'g'))) assert(START.test(v.slice(0, m.index)), l + ': ' + v);
    }
  }
  for (const l of ['en', 'fr', 'es', 'ro', 'it']) for (const v of Object.values(read(l))) for (const m of v.matchAll(/Oshibori/g)) assert(START.test(v.slice(0, m.index)), l + ': ' + v);
  for (const v of Object.values(read('de'))) assert.doesNotMatch(v, /oshibori/);
});
test('hitap ve terim: IT voi + profumazione, RO/BG/AR çoğul düğmeler, BG мокри кърпи', () => {
  const it = read('it'), ro = read('ro'), bg = read('bg'), ar = read('ar');
  for (const v of Object.values(it)) { assert.doesNotMatch(v, /\bprofum[oi]\b/i, v); assert.doesNotMatch(v, /^(Scegli|Carica|Invia|Apri|Scarica|Mostra|Usa|Torna|Continua|Chiudi|Riprova|Crea|Centra|Salta)\b/, v); }
  for (const v of Object.values(bg)) { assert.doesNotMatch(v, /влажни/i, v); assert.doesNotMatch(v, /^\P{L}*(Изпрати|Изтегли|Копирай|Покажи|Отвори|Завърти|Повтори|Пропусни)(?!\p{L})/u, v); }
  for (const v of Object.values(ro)) assert.doesNotMatch(v, /^\P{L}*(Editează|Distribuie|Trimite|Descarcă|Creează|Calculează|Centrează)(?!\p{L})/u, v);
  for (const v of Object.values(ar)) assert.doesNotMatch(v, /(?<!\p{L})(اضغط|اختر|أرسل|احفظ|شعارك|يمكنك|بياناتك)(?!\p{L}|\p{M})/u, v);
});
test('birimler sayıya göre: Intl.PluralRules (1 carton / 36 cartons, Arapça كراتين/باليتين)', () => {
  const { create } = require('../frontend/i18n/i18n.js'), key = '{cartons} koli × {carton} adet = {units} adet ({pallets} palet)';
  const show = (l, cartons, pallets) => { const e = create(l); e.register(l, read(l)); return e.t(key, { cartons, carton: 400, units: cartons * 400, pallets }); };
  assert.equal(show('en', 1, 0.03), '1 carton × 400 pcs = 400 pcs (0.03 pallets)');
  assert.equal(show('en', 72, 2), '72 cartons × 400 pcs = 28,800 pcs (2 pallets)');
  assert.match(show('fr', 36, 1), /36 cartons .*\(1 palette\)$/); assert.match(show('fr', 72, 2), /\(2 palettes\)$/);
  assert.match(show('ru', 72, 2), /^72 коробки .*\(2 паллеты\)$/); assert.match(show('ru', 180, 5), /^180 коробок .*\(5 паллет\)$/);
  assert.match(show('ar', 5, 2), /^5 كراتين .*\(باليتين\)$/); assert.match(show('ar', 36, 1), /^36 كرتونة .*\(باليت واحد\)$/);
  const e = create('en'); e.register('en', read('en'));
  assert.equal(e.t('Özgün logo: 1 renk'), 'Original logo: 1 colour'); assert.equal(e.t('Özgün logo: 4 renk'), 'Original logo: 4 colours'); assert.equal(e.t('Renk 2'), 'Colour 2');
});
test('dil denetimi derlemede çalışır ve hatayı yakalar', () => {
  const { spawnSync } = require('node:child_process'), os = require('node:os'), path = require('node:path');
  const run = (...a) => spawnSync(process.execPath, ['scripts/check-languages.mjs', ...a], { encoding: 'utf8' });
  const ok = run(); assert.equal(ok.status, 0, ok.stderr);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dil-')); fs.cpSync('i18n-src', tmp, { recursive: true });
  const ru = read('ru'); ru['Oshibori'] = 'Oshibori'; delete ru['Koku:']; fs.writeFileSync(path.join(tmp, 'ru.json'), JSON.stringify(ru));
  const bad = run(tmp); fs.rmSync(tmp, { recursive: true, force: true });
  assert.equal(bad.status, 1); assert.match(bad.stderr, /Latin oshibori/); assert.match(bad.stderr, /eksik çeviri/);
  assert.match(fs.readFileSync('scripts/prepare-legacy-frontend.mjs', 'utf8'), /check-languages\.mjs/);
});
test('yurt dışında baskılı Oshibori için 3.000 adet uyarısı yok; Türkiye içinde var', () => {
  const src = fs.readFileSync('frontend/visitor-requests.js', 'utf8');
  const load = abroad => { const c = { module: { exports: {} }, require, HLI18n: { abroad } }; c.window = c; vm.runInNewContext(src, c); return c.module.exports; };
  const p = { kind: 'complete', productId: 'OSHIBORI', printMode: 'printed', quantity: 500, contact: { contactName: 'Ad Soyad', phone: '0532 000 00 00' } };
  assert.match(load(false).requestError(p) || '', /3\.000/);
  assert.doesNotMatch(load(true).requestError(p) || '', /3\.000/);
});
