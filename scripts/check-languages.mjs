// Dil denetimi: 10 dilde eksik çeviri, Türkçe kalıntı, yerel dilde Latin "oshibori" ve sözlüğe karışmış kod parçası varsa
// derleme durur (scripts/prepare-legacy-frontend.mjs her derlemede çağırır). Ekran akışı: tests/i18n-smoke.test.mjs.
// Kullanım: node scripts/check-languages.mjs [i18n-src klasörü]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2] || 'i18n-src', LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
const read = name => JSON.parse(readFileSync(join(dir, name + '.json'), 'utf8'));
const TURKISH = { de: /[çğışÇĞİŞ]/, fr: /[ğıöşüĞİÖŞÜ]/ }, NAMES = /Türkiye|İKA Kurumsal[^.]*\. Şti\.|İKA Kurumsal|Talatpaşa|Bodrum|Çeşme|Muğla|Levent/g;
const CODE = /=>|\bfunction\b|\bconst \w+ =|module\.exports|HLI18n|\*\/|^[A-Z]+-\d{4}-\d{2}/;
const source = Object.keys(read('source')), problems = [];
for (const key of source) if (CODE.test(key)) problems.push('kaynak: kod parçası: ' + key.slice(0, 70));
for (const lang of LANGS) {
  const dict = read(lang), bad = (what, text) => problems.push(lang + ': ' + what + ': ' + String(text).replace(/\s+/g, ' ').slice(0, 90));
  for (const key of source) {
    const value = dict[key];
    if (typeof value !== 'string' || !value.trim()) { bad('eksik çeviri', key); continue; }
    if ((TURKISH[lang] || /[çğıöşüÇĞİÖŞÜ]/).test(value.replace(NAMES, ''))) bad('Türkçe kaldı', value);
    if (['ru', 'el', 'bg'].includes(lang) && /oshibori/i.test(value)) bad('Latin oshibori', value);
    if (lang === 'ar' && /oshibori/i.test(value.replaceAll('أوشيبوري (Oshibori)', ''))) bad('Latin oshibori', value);
  }
}
for (const p of problems.slice(0, 40)) console.error('[dil] ' + p);
if (problems.length) { console.error('[dil] HATA ' + problems.length + ' sorun'); process.exit(1); }
console.log('[dil] TAMAM ' + LANGS.length + ' dil × ' + source.length + ' metin');
