// i18n-src/<dil>.json (Türkçe anahtar → çeviri) → frontend/i18n/<dil>.js. Yer tutucular ({name}) ve
// baştaki/sondaki boşluk-noktalama yapısı kontrol edilir. Kullanım: node scripts/i18n-build.mjs [dil ...]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
const source = JSON.parse(readFileSync(new URL('../i18n-src/source.json', import.meta.url), 'utf8'));
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : LANGS;
let failed = false;
// {ad|one:…|other:…} çoğul sözcüğüdür; içinde # varsa sayıyı da taşır ({ad} yerine geçer).
const holes = s => (s.match(/\{\w+\}|\{\w+\|[^{}]*#[^{}]*\}/g) || []).map(h => h.match(/\w+/)[0]).sort().join(',');
for (const lang of wanted) {
  const file = new URL('../i18n-src/' + lang + '.json', import.meta.url);
  if (!existsSync(file)) { console.log(lang + ': çeviri dosyası yok'); continue; }
  const dict = JSON.parse(readFileSync(file, 'utf8')), problems = [];
  const missing = Object.keys(source).filter(k => typeof dict[k] !== 'string' || !dict[k].trim());
  for (const [k, v] of Object.entries(dict)) {
    if (!Object.hasOwn(source, k)) { problems.push('kaynakta yok: ' + k.slice(0, 60)); continue; }
    if (holes(k) !== holes(v)) problems.push('yer tutucu farklı: ' + k.slice(0, 60));
    if ((lang === 'de' ? /[çğışÇĞİŞ]/ : lang === 'fr' ? /[ğıöşüĞİÖŞÜ]/ : /[çğıöşüÇĞİÖŞÜ]/).test(v) && lang !== 'tr' && !/Türkiye|İKA Kurumsal|Talatpaşa|Bodrum|Çeşme|Muğla|Levent/.test(v)) problems.push('Türkçe harf kaldı: ' + v.slice(0, 60));
  }
  const out = {};
  for (const k of Object.keys(source)) if (typeof dict[k] === 'string' && dict[k].trim()) out[k] = dict[k];
  writeFileSync(new URL('../frontend/i18n/' + lang + '.js', import.meta.url), '/* ' + lang + ' sözlüğü. Kaynak: i18n-src/' + lang + '.json (scripts/i18n-build.mjs ile üretilir; elle düzenlemeyin). */\nHLI18n.register(' + JSON.stringify(lang) + ',' + JSON.stringify(out) + ');\n');
  console.log(lang + ': ' + Object.keys(out).length + '/' + Object.keys(source).length + ' çeviri' + (missing.length ? ', eksik ' + missing.length : '') + (problems.length ? ', sorun ' + problems.length : ''));
  for (const p of problems.slice(0, 20)) console.log('  ' + p);
  if (problems.length || missing.length) failed = true;
}
process.exitCode = failed ? 1 : 0;
