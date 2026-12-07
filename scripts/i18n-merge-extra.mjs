// i18n-src/extra.json (ikinci tur) + koku birleşimlerini i18n-src/<dil>.json ve source.json'a ekler.
// Ardından: node scripts/i18n-build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
const read = f => JSON.parse(readFileSync(path.join(root, 'i18n-src', f), 'utf8'));
const extra = read('extra.json');
delete extra._not;
// Koku adı + "kokulu" / "koku sabit" / "koku sabittir." (persona ve baskısız ürün metinleri birleştirerek kurar).
const FORMS = {
  en: ['{F} fragrance', '{F} fragrance (fixed)', '{F} fragrance is fixed.'],
  de: ['Duft: {F}', 'Fester Duft: {F}', 'Der Duft {F} ist fest vorgegeben.'],
  fr: ['Parfum {F}', 'Parfum {F} (fixe)', 'Le parfum {F} est fixe.'],
  es: ['Fragancia {F}', 'Fragancia {F} (fija)', 'La fragancia {F} es fija.'],
  ru: ['Аромат: {F}', 'Аромат {F} (фиксированный)', 'Аромат {F} фиксирован.'],
  ro: ['Parfum {F}', 'Parfum {F} (fix)', 'Parfumul {F} este fix.'],
  ar: ['بعطر {F}', 'عطر {F} (ثابت)', 'عطر {F} ثابت.'],
  el: ['Άρωμα {F}', 'Άρωμα {F} (σταθερό)', 'Το άρωμα {F} είναι σταθερό.'],
  bg: ['Аромат {F}', 'Аромат {F} (фиксиран)', 'Ароматът {F} е фиксиран.'],
  it: ['Profumo {F}', 'Profumo {F} (fisso)', 'Il profumo {F} è fisso.'],
};
const SCENTS = ['Flambeau', 'Flambeau çiçeği', 'Yeşil çay', 'Bodrum mandalinası', 'Limon'];
const source = read('source.json');
const isList = Array.isArray(source);
const keys = new Set(isList ? source : Object.keys(source));
for (const [i, lang] of LANGS.entries()) {
  const dict = read(lang + '.json');
  for (const [k, values] of Object.entries(extra)) dict[k] = values[i];
  for (const scent of SCENTS) {
    const name = scent === 'Flambeau' ? 'Flambeau' : dict[scent] || scent;
    const [kokulu, sabit, sabittir] = FORMS[lang];
    dict[scent + ' kokulu'] = kokulu.replace('{F}', name);
    dict[scent + ' koku sabit'] = sabit.replace('{F}', name);
    dict[scent + ' koku sabittir.'] = sabittir.replace('{F}', name);
  }
  // Yazı stili kartlarının erişilebilir adı: "<stil> ürün önizlemesi".
  for (const style of ['Sade', 'Klasik', 'Güçlü']) if (dict[style]) dict[style + ' ürün önizlemesi'] = dict[style] + ' – ' + dict['ürün önizlemesi'];
  writeFileSync(path.join(root, 'i18n-src', lang + '.json'), JSON.stringify(dict, null, 1) + '\n');
  if (i === 0) {
    for (const k of Object.keys(dict)) if (!keys.has(k)) { keys.add(k); if (!isList) source[k] = []; }
  }
}
const out = isList ? [...keys] : source;
writeFileSync(path.join(root, 'i18n-src', 'source.json'), JSON.stringify(out, null, 1) + '\n');
console.log('ek anahtar:', Object.keys(extra).length + SCENTS.length * 3, '· kaynak toplam:', keys.size);
