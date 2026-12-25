// Yayın çıktısında atölyenin açılış dosya sayısını azaltır (~130 JS + 29 CSS → 7 dosya).
// Kaynak frontend/ değişmez; yalnız verilen çıktı klasöründeki (public, public/yd, önizleme) index.html ve paketler yazılır.
// Kurallar (çalışma sırası ve kapsam aynen korunur):
// - i18n/i18n.js ayrı kalır: kendi adresini (document.currentScript) okur ve dil sözlüğünü eşzamanlı ekler.
// - Hemen çalışan (defer'siz) betikler sırasıyla tek pakette birleşir; ertelenen (defer) betikler sırasıyla
//   ayrı paketlerde birleşir. Ertelenenler zaten tümü belge okunduktan sonra, sırayla çalışır.
// - Dosya düzeyinde 'use strict' ile başlayan bir betik (ör. app.js) kendi paketinde kalır; böylece katı kip
//   ne kaybolur ne de başka dosyalara bulaşır. Paketler katı kip yönergesiyle başlamaz.
// - Üst düzeyde let/const/class tanımlayan bir dosyanın adını aynı paketteki önceki bir dosya anıyorsa paket
//   o dosyanın önünden bölünür. Ayrı dosyalarda "typeof x" gibi denetimler sessizce 'undefined' döner; tek pakette
//   aynı ad henüz başlatılmamış sayılır ve hata verir (geçici ölü bölge). Bölünme bu farkı ortadan kaldırır.
// - Stil dosyaları aynı sırayla birleşip sayfanın içine <style> olarak gömülür (adresler aynı klasöre göre, değişmez).
// - Paketler küçültülür (boşluk, yorum, dosya içi adlar). Üst düzey adlar değişmez; vendor dosyaları lisans notuyla aynen kalır.
// - data-later işaretli dosyalar açılışta yüklenmez; hl-sonra.js paketine girer ve ilk ekrandan sonra iner.
// - Her paket sözdizimi denetiminden geçer; sorun olursa betik hata verir.
// - load-guard.js (eksik yükleme uyarısı) ayrı ve en başta kalır: paket gelmezse de uyarıyı o gösterir.
// Kullanım: node scripts/bundle-frontend.mjs <çıktı-klasörü>
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parse } from 'acorn';
import { transform } from 'esbuild';

const out = process.argv[2];
if (!out) throw new Error('Kullanım: node scripts/bundle-frontend.mjs <çıktı-klasörü>');
const indexPath = join(out, 'index.html');
const html = await readFile(indexPath, 'utf8');
const head = html.slice(0, html.indexOf('</head>'));
if (head.length <= 0) throw new Error('index.html: </head> bulunamadı');

const TAG = /<script\b([^>]*)><\/script>|<link rel="stylesheet" href="([^"]+)">/g;
const clean = src => src.replace(/\?.*$/, '');
const strictTop = code => /^(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*(['"])use strict\1/.test(code);
const hash = text => createHash('sha256').update(text).digest('hex').slice(0, 12);

const GUARD = 'load-guard.js', isGuard = tag => tag.startsWith('<script src="' + GUARD);
const items = [];
for (const m of head.matchAll(TAG)) {
  if (m[2]) { items.push({ kind: 'css', src: clean(m[2]), tag: m[0], at: m.index }); continue; }
  const attrs = m[1], src = /\bsrc="([^"]+)"/.exec(attrs);
  if (!src) throw new Error('index.html: satır içi betik paketlenemez: ' + m[0]);
  if (/\b(?:async|type|nomodule|integrity)\b/.test(attrs)) throw new Error('index.html: beklenmeyen betik özniteliği: ' + m[0]);
  if (clean(src[1]) === GUARD) { if (items.length) throw new Error(GUARD + ' ilk betik olmalı'); continue; }
  items.push({ kind: /\bdata-later\b/.test(attrs) ? 'later' : /\bdefer\b/.test(attrs) ? 'defer' : 'sync', src: clean(src[1]), tag: m[0], at: m.index });
}
const keep = items.filter(i => i.src === 'i18n/i18n.js');
if (keep.length !== 1 || items[0] !== keep[0]) throw new Error('i18n/i18n.js ilk betik olarak bulunmalı');

const code = new Map();
for (const i of items) if (i !== keep[0]) code.set(i.src, await readFile(join(out, i.src), 'utf8'));

// Dosyanın üst düzey let/const/class adları (paket içinde geçici ölü bölgeye düşebilecek adlar).
function lexicalNames(src) {
  const ast = parse(code.get(src), { ecmaVersion: 'latest', sourceType: 'script' });
  const names = [];
  for (const n of ast.body) {
    if (n.type === 'VariableDeclaration' && n.kind !== 'var') for (const d of n.declarations) collect(d.id, names);
    if (n.type === 'ClassDeclaration') names.push(n.id.name);
  }
  return names;
}
function collect(pattern, names) {
  if (!pattern) return;
  if (pattern.type === 'Identifier') names.push(pattern.name);
  else if (pattern.type === 'ObjectPattern') for (const p of pattern.properties) collect(p.type === 'RestElement' ? p.argument : p.value, names);
  else if (pattern.type === 'ArrayPattern') for (const e of pattern.elements) collect(e && e.type === 'RestElement' ? e.argument : e, names);
  else if (pattern.type === 'AssignmentPattern') collect(pattern.left, names);
}
// Dosyada kod olarak geçen adlar (yorum ve metinler hariç; nesne özellik adları hariç).
function words(src) {
  const ast = parse(code.get(src), { ecmaVersion: 'latest', sourceType: 'script' });
  const found = new Set();
  (function walk(node, parent, key) {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'Identifier') {
      const propertyName = parent && ((parent.type === 'MemberExpression' && key === 'property' && !parent.computed) ||
        ((parent.type === 'Property' || parent.type === 'MethodDefinition' || parent.type === 'PropertyDefinition') && key === 'key' && !parent.computed && !parent.shorthand));
      if (!propertyName) found.add(node.name);
      return;
    }
    for (const k of Object.keys(node)) {
      const v = node[k];
      if (Array.isArray(v)) for (const c of v) walk(c, node, k);
      else if (v && typeof v.type === 'string') walk(v, node, k);
    }
  })(ast, null, null);
  return found;
}
// Sırayı koruyarak gruplara ayır: katı kipli dosya kendi grubunu alır; ölü bölge riski olan dosya yeni grup başlatır.
function split(files) {
  const groups = [];
  let current = null, seen = new Set();
  for (const src of files) {
    if (strictTop(code.get(src))) { groups.push({ alone: true, files: [src] }); current = null; seen = new Set(); continue; }
    if (current && lexicalNames(src).some(n => seen.has(n))) current = null;
    if (!current) { current = { alone: false, files: [] }; groups.push(current); seen = new Set(); }
    current.files.push(src);
    for (const w of words(src)) seen.add(w);
  }
  return groups;
}
const groups = split(items.filter(i => i.kind === 'defer').map(i => i.src));
const sync = items.filter(i => i.kind === 'sync' && i !== keep[0]).map(i => i.src);
const syncGroups = split(sync);
if (sync.length && (syncGroups.length !== 1 || syncGroups[0].alone)) throw new Error('Hemen çalışan betikler tek pakette birleştirilemiyor: ' + JSON.stringify(syncGroups));

function joinJs(files) {
  // Başta boş deyim: paket bir yönerge girişiyle başlamaz, böylece hiçbir dosya istemeden katı kipe girmez.
  return '/* HijyenLab atölye paketi: ' + files.join(', ') + ' */\n;\n' + files.map(f => code.get(f).replace(/\s*$/, '') + '\n;\n').join('');
}
const written = [];
async function minify(name, text) {
  const banner = text.slice(0, text.indexOf('*/') + 2);
  const { code: small } = await transform(text, { loader: 'js', minify: true, charset: 'utf8', target: 'es2020', legalComments: 'none', sourcefile: name });
  return (banner.startsWith('/* HijyenLab atölye paketi') ? banner + '\n' : '') + small;
}
async function emit(name, source) {
  const text = await minify(name, source);
  await writeFile(join(out, name), text);
  written.push(name);
  return name + '?v=' + hash(text);
}
function checkSyntax(name) {
  const r = spawnSync(process.execPath, ['--check', join(out, name)], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(name + ': sözdizimi denetimi başarısız\n' + r.stderr);
}

const syncTag = sync.length ? '<script src="' + await emit('hl-hemen.js', joinJs(sync)) + '"></script>' : '';
if (sync.length) checkSyntax('hl-hemen.js');
const deferTags = [];
let n = 0;
for (const g of groups) {
  if (g.alone) {
    const src = g.files[0], tag = src.startsWith('vendor/') ? src + '?v=' + hash(code.get(src)) : await emit(src, code.get(src));
    deferTags.push('<script src="' + tag + '" defer></script>'); checkSyntax(src); continue;
  }
  const name = 'hl-ertelenen-' + (++n) + '.js';
  deferTags.push('<script src="' + await emit(name, joinJs(g.files)) + '" defer></script>');
  checkSyntax(name);
}
// data-later işaretli dosyalar (yalnız dosya yüklenince gereken kod) açılışta beklenmez; later-load.js bu paketi sonradan ister.
const later = items.filter(i => i.kind === 'later').map(i => i.src);
let laterTag = '';
if (later.length) {
  if (split(later).length !== 1) throw new Error('Sonradan yüklenen dosyalar tek pakette birleştirilemiyor');
  laterTag = '<meta name="hl-later" content="' + await emit('hl-sonra.js', joinJs(later)) + '">';
  checkSyntax('hl-sonra.js');
}
const cssFiles = items.filter(i => i.kind === 'css').map(i => i.src);
const css = [];
for (const f of cssFiles) css.push('/* ' + f + ' */\n' + (await readFile(join(out, f), 'utf8')).replace(/\s*$/, ''));
// CSS ayrı dosya yerine sayfaya gömülür (CSP style-src 'unsafe-inline' izin verir): bir istek daha az.
const cssText = css.join('\n') + '\n';
if (/<\/style/i.test(cssText)) throw new Error('CSS içinde </style> var; sayfaya gömülemez');
const cssTag = '<style>' + cssText + '</style>';

// Yeni başlık: i18n.js yerinde kalır; ilk stil dosyasının yerine gömülü CSS, i18n.js'den hemen sonra hemen çalışan paket,
// başlığın sonunda ertelenen paketler. Diğer etiketler kaldırılır.
let first = true, firstCss = true;
let newHead = head.replace(TAG, tag => {
  if (isGuard(tag)) return tag;
  if (tag === keep[0].tag) { first = false; return tag + syncTag; }
  if (tag.startsWith('<link')) { if (firstCss) { firstCss = false; return cssTag; } return ''; }
  return '';
});
if (first) throw new Error('i18n.js etiketi yerleştirilemedi');
newHead += laterTag + deferTags.join('');
await writeFile(indexPath, newHead + html.slice(head.length));
const total = 1 + (sync.length ? 1 : 0) + deferTags.length;
console.log(`[paket] ${out}: ${items.length} dosya → ${total} (i18n.js, ${written.join(', ')}${groups.some(g => g.alone) ? ', ' + groups.filter(g => g.alone).map(g => g.files[0]).join(', ') : ''})`);
