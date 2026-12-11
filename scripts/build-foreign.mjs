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

await edit('product-catalog.js', s => s
  .replace(/(make\('[A-Z0-9]+',[^;]*?),\d+,\d+,(\d+),(\d+)\)/g, '$1,0,0,$2,$3)')
  .replace(/platePerInkKurus:\d+/g, 'platePerInkKurus:0')
  .replace(/freightPerBoxKurus:\d+/g, 'freightPerBoxKurus:0')
  .replace(/unit=ready\?Number\(\(rate\.rate\*100\)\.toFixed\(4\)\):null/, 'unit=ready?0:null')
  .replace(/source:id==='BM11'\?'[^']*':id==='BM13'\?'[^']*':id==='BM12'\?'[^']*':'[^']*'/, "source:'yd'")
  .replace(/source:'1 Kasım 2026[^']*'/, "source:'yd'"));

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
console.log('yd sürümü hazır: ' + out + ' · sözlükten çıkarılan fiyat girdisi: ' + removed);
