// Fiyatsız yurt dışı sürümü (/yd/): frontend/ → <çıktı> (varsayılan public/yd).
// - <meta name="hl-build" content="yd">: Türkçe seçilmez (?lang=tr → en), her zaman yurt dışı (palet/koli teklif isteği) akışı.
// - Ürün kataloğundaki birim fiyat, klişe ve kargo tutarları 0 yapılır; ısıtıcı $/TL sabitleri 0 yapılır.
// - Sözlüklerden fiyat/KDV/TL içeren girdiler çıkarılır; Türkçe KVKK sayfası (kvkk.html) kopyalanmaz.
// - Sonda çıktı taranır: fiyat kalıntısı bulunursa betik hata verir.
// Kullanım: node scripts/build-foreign.mjs [çıktı-klasörü]
import { cp, mkdir, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const out = process.argv[2] || 'public/yd';
const PRICE = /\d[\d.,]*\s*(?:TL\b|₺|\$(?!\{)|USD\b|€)|\b(?:KDV|TL)\b|₺/;

async function edit(file, change) {
  const path = join(out, file);
  const before = await readFile(path, 'utf8');
  const after = change(before);
  if (after === before) throw new Error(file + ': değişiklik uygulanamadı (kaynak biçimi değişmiş olabilir)');
  await writeFile(path, after);
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp('frontend', out, { recursive: true, filter: path => !path.endsWith('/package.json') && !path.endsWith('/kvkk.html') && !path.endsWith('/_headers') });

await edit('index.html', s => s.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="hl-build" content="yd">'));

// Tarayıcısında JavaScript kapalı olan müşteri: dil seçilemediği için uyarı 10 dilde yazılır. <title> Türkçe kalır (çevirinin anahtarı).
const NO_SCRIPT = {
  en: 'JavaScript must be enabled for Design Studio.',
  de: 'Für das Design-Studio muss JavaScript aktiviert sein.',
  fr: 'JavaScript doit être activé pour utiliser le Studio de création.',
  es: 'El Estudio de diseño requiere JavaScript activado.',
  it: 'Per il Design Studio è necessario abilitare JavaScript.',
  ru: 'Для работы Дизайн-студии необходимо включить JavaScript.',
  ro: 'Pentru Atelierul de design trebuie să fie activat JavaScript.',
  ar: 'يجب تفعيل JavaScript لاستخدام استوديو التصميم.',
  el: 'Για το Στούντιο σχεδιασμού πρέπει να είναι ενεργοποιημένη η JavaScript.',
  bg: 'За Дизайн студиото трябва да е включен JavaScript.',
};
await edit('index.html', s => s.replace('<html lang="tr"', '<html lang="en"'));
await edit('index.html', s => s.replace('Tasarım Atölyesi için JavaScript etkin olmalıdır.</noscript>',
  Object.entries(NO_SCRIPT).map(([lang, text]) => `<p lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>${text}</p>`).join('') + '</noscript>'));

// Bağlantı paylaşılınca çıkan kart: önizleme robotları betik çalıştırmaz, bu yüzden metinler burada İngilizce yazılır.
const CARD = {
  'description': 'Upload your logo and see your own wet towel or wet wipe pack right away. No sign-up needed.',
  'og:locale': 'en_GB',
  'og:title': 'Wet Towel &amp; Wet Wipe Design Studio | HijyenLab',
  'og:description': 'Upload your logo and see your own wet towel or wet wipe pack right away. No sign-up needed.',
  'og:url': 'https://atolye.hijyenlab.com/yd/',
  'og:image:alt': 'A café, a restaurant and a hotel whose signs are wet towel and wet wipe packs printed with their logos',
};
for (const [key, text] of Object.entries(CARD)) {
  await edit('index.html', s => s.replace(new RegExp('(<meta (?:name|property)="' + key + '" content=")[^"]*'), (m, start) => start + text));
}

await edit('product-catalog.js', s => s
  .replace(/(make\('[A-Z0-9]+',[^;]*?),\d+,\d+,(\d+),(\d+)\)/g, '$1,0,0,$2,$3)')
  .replace(/platePerInkKurus:\d+/g, 'platePerInkKurus:0')
  .replace(/freightPerBoxKurus:\d+/g, 'freightPerBoxKurus:0')
  .replace(/unit=ready\?Number\(\(rate\.rate\*100\)\.toFixed\(4\)\):null/, 'unit=ready?0:null')
  .replace(/source:id==='BM11'\?'[^']*':id==='BM13'\?'[^']*':id==='BM12'\?'[^']*':'[^']*'/, "source:'yd'")
  .replace(/source:'1 Kasım 2026[^']*'/, "source:'yd'")
  .replace(/minorUnits:\d+/g, 'minorUnits:0'));

// Aynı tutarlar bu dosyalarda da sayı olarak durur (kuruş, sent, dolar).
await edit('app.js', s => s.replace(/((?:white|colored)UnitKurus|platePerInkKurus|freightPerBoxKurus):\d+/g, '$1:0'));
await edit('oshibori-spec.js', s => s.replace(/minorUnits: ?\d+/g, 'minorUnits:0'));
await edit('heater-offer.js', s => s.replace(/((?:list|towel)Usd|freightKurus): \d+/g, '$1: 0'));

await edit('heater-product.js', s => s
  .replace(/const UNIT_USD = \d+;/, 'const UNIT_USD = 0;')
  .replace(/const TOWEL_USD = \d+;/, 'const TOWEL_USD = 0;')
  .replace(/const FREIGHT_TL = \d+;/, 'const FREIGHT_TL = 0;'));

// Kod içindeki Türkiye fiyat metinleri (yurt dışında gösterilmez) sayısız hâle getirilir.
const files = (await readdir(out)).filter(f => f.endsWith('.js'));
for (const f of files) {
  const path = join(out, f);
  const s = await readFile(path, 'utf8');
  const t = s.replace(/(['`])([^'`\n]*?)\1/g, (m, q, body) => (/\$\{/.test(body) ? m : q + body.replace(/\d[\d.,]*\s*(TL\b|₺|\$|USD\b)/g, '— $1') + q));
  if (t !== s) await writeFile(path, t);
}

// Kaynakta kalan fiyat izleri: JS yorumları (satır başındaki /* … */ ve // satırları) silinir;
// index.html'deki gizli fiyat metinleri (ör. "Birim fiyatlar: … TL/adet") sayısız hâle getirilir.
const NUMERIC_PRICE = /\d[\d.,]*\s*(?:TL\b|₺|\$(?!\{)|USD\b|€)/;
for (const f of files) {
  const path = join(out, f);
  const s = await readFile(path, 'utf8');
  const t = s.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n?/gm, '').replace(/^[ \t]*\/\/.*\n?/gm, '');
  if (t !== s) {
    try { new Function(t.replace(/^\s*(?:import|export)\b.*$/gm, '')); } catch (error) { throw new Error(f + ': yorum temizliği sözdizimini bozdu: ' + error.message); }
    await writeFile(path, t);
  }
}
await edit('index.html', s => s.replace(/>([^<]*)</g, (m, text) => '>' + text.replace(/\d[\d.,]*\s*(TL\b|₺|\$|USD\b|€)/g, '— $1') + '<'));

// Sözlükler: fiyat içeren girdiler çıkarılır.
let removed = 0;
for (const f of (await readdir(join(out, 'i18n'))).filter(f => /^[a-z]{2}\.js$/.test(f))) {
  const path = join(out, 'i18n', f);
  const s = await readFile(path, 'utf8');
  const start = s.indexOf('HLI18n.register(');
  const open = s.indexOf('{', start), close = s.lastIndexOf('}');
  const dict = JSON.parse(s.slice(open, close + 1));
  for (const [k, v] of Object.entries(dict)) if (PRICE.test(k) || PRICE.test(v)) { delete dict[k]; removed++; }
  await writeFile(path, s.slice(0, open) + JSON.stringify(dict) + s.slice(close + 1));
}

// Kalıntı denetimi: katalog tutarları ve sözlük fiyatları.
const catalog = await readFile(join(out, 'product-catalog.js'), 'utf8');
const left = [...catalog.matchAll(/make\('([A-Z0-9]+)',[^;]*?,(\d+),(\d+),\d+,\d+\)/g)].filter(m => m[2] !== '0' || m[3] !== '0').map(m => m[1]);
if (left.length) throw new Error('Katalogda fiyat kaldı: ' + left.join(', '));
// Kalıntı denetimi: vendor dışı tüm JS/HTML/CSS'te sayılı fiyat (2,90 TL, 360 $, 1.000 TL …) kalmamalı.
// Sayı olarak yazılmış tutar alanları (…Kurus, minorUnits, …Usd, …_TL) da 0 olmalı.
const PRICE_FIELD = /\b(?:\w+Kurus|minorUnits|\w+Usd|\w+_USD|\w+_TL)['"]?\s*[:=]\s*(?!0(?![\d.]))[\d.]+/;
const leaks = [];
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { if (entry.name !== 'vendor' && entry.name !== 'i18n' && entry.name !== 'models') await scan(path); continue; }
    if (!/\.(js|html|css)$/.test(entry.name)) continue;
    const text = await readFile(path, 'utf8'), m = text.match(NUMERIC_PRICE) || text.match(PRICE_FIELD);
    if (m) leaks.push(path + ': ' + m[0]);
  }
}
await scan(out);
if (leaks.length) throw new Error('yd paketinde fiyat kaldı:\n' + leaks.join('\n'));
console.log('yd sürümü hazır: ' + out + ' · sözlükten çıkarılan fiyat girdisi: ' + removed);
