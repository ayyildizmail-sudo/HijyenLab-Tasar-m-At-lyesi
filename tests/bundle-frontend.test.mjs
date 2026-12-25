// Madde 9: yayın çıktısında açılış dosya sayısı < 10; betik sırası ve kapsamı aynen korunur.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const bundle = dir => spawnSync(process.execPath, ['scripts/bundle-frontend.mjs', dir], { encoding: 'utf8' });
const headTags = html => [...html.slice(0, html.indexOf('</head>')).matchAll(/<script\b([^>]*)><\/script>|<link rel="stylesheet" href="([^"]+)">/g)];
const src = m => m[2] || /src="([^"?]+)/.exec(m[1])[1];

test('gerçek atölye: 10 dosyanın altında, sıra ve kapsam aynı', async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'hl-paket-'));
  try {
    await cp('frontend', tmp, { recursive: true });
    const before = headTags(await readFile(join(tmp, 'index.html'), 'utf8'));
    const r = bundle(tmp); assert.equal(r.status, 0, r.stderr);
    const html = await readFile(join(tmp, 'index.html'), 'utf8');
    // Eksik yükleme uyarısı en başta ve paketlerin dışında kalır.
    const guard = '<script src="load-guard.js?v=', all = headTags(html), after = all.slice(1);
    assert.ok(all[0][0].startsWith(guard) && before[0][0] === all[0][0]);
    assert.ok(all.length < 10, 'açılış dosyası: ' + all.length + ' (yurt dışında + sözlük)');
    assert.equal(after.filter(m => m[2]).length, 0, 'ayrı CSS dosyası kalmadı');
    assert.equal(src(after[0]), 'i18n/i18n.js');
    // Paketlerdeki dosya listesi, özgün sırayla birebir aynı olmalı (hemen çalışanlar önce, ertelenenler sonra).
    const order = [];
    for (const m of after.slice(1)) {
      const s = src(m);
      if (!s.startsWith('hl-')) { order.push(s); continue; }
      const head = /^\/\* HijyenLab atölye paketi: (.*?) \*\//.exec(await readFile(join(tmp, s), 'utf8'));
      order.push(...head[1].split(', '));
    }
    const scripts = before.filter(m => !m[2]).map(src).filter(s => !['load-guard.js', 'i18n/i18n.js'].includes(s));
    const sync = before.filter(m => !m[2] && !/\bdefer\b/.test(m[1])).map(src).filter(s => !['load-guard.js', 'i18n/i18n.js'].includes(s));
    const deferred = before.filter(m => !m[2] && /\bdefer\b/.test(m[1]) && !/data-later/.test(m[1])).map(src);
    assert.deepEqual(order, [...sync, ...deferred]);
    // data-later işaretli dosyalar açılışta istenmez; özgün sırayla hl-sonra.js paketindedir ve adresi sayfada yazılıdır.
    const later = before.filter(m => !m[2] && /data-later/.test(m[1])).map(src);
    assert.ok(later.includes('product-photo.js') && later.includes('photo-ink-separation.js'));
    assert.match(html, /<meta name="hl-later" content="hl-sonra\.js\?v=[0-9a-f]{12}">/);
    assert.deepEqual(/^\/\* HijyenLab atölye paketi: (.*?) \*\//.exec(await readFile(join(tmp, 'hl-sonra.js'), 'utf8'))[1].split(', '), later);
    assert.equal(new Set([...order, ...later]).size, scripts.length);
    // CSS sırası korunur ve hepsi gömülür.
    const style = /<style>([\s\S]*?)<\/style>/.exec(html.slice(0, html.indexOf('</head>')))[1];
    const cssOrder = [...style.matchAll(/^\/\* ([\w./-]+\.css) \*\/$/gm)].map(m => m[1]);
    assert.deepEqual(cssOrder, before.filter(m => m[2]).map(m => m[2].replace(/\?.*$/, '')));
    // Katı kipli app.js kendi başına kalır; paketler katı kip yönergesiyle başlamaz.
    assert.ok(after.some(m => src(m) === 'app.js'));
    for (const m of after) if (src(m).startsWith('hl-')) assert.doesNotMatch((await readFile(join(tmp, src(m)), 'utf8')).replace(/^\/\*.*?\*\/\n/, ''), /^\s*['"]use strict/);
    // Gövde değişmez.
    const body = s => s.slice(s.indexOf('</head>'));
    assert.equal(body(html), body(await readFile('frontend/index.html', 'utf8')));
  } finally { await rm(tmp, { recursive: true, force: true }); }
});

test('kural: üst düzey const adını önceki dosya anıyorsa paket bölünür; katı kipli dosya ayrı kalır', async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'hl-paket-kural-'));
  try {
    await mkdir(join(tmp, 'i18n'));
    await writeFile(join(tmp, 'i18n/i18n.js'), '');
    await writeFile(join(tmp, 'a.js'), "window.sonuc=[typeof ortak];\n");
    await writeFile(join(tmp, 'b.js'), "const ortak=1;\n");
    await writeFile(join(tmp, 'c.js'), "// yorum\n'use strict';\nvar katiMi=(function(){return this===undefined})();\n");
    await writeFile(join(tmp, 'd.js'), "var x=1\n");
    await writeFile(join(tmp, 'e.js'), "(x)\n");
    await writeFile(join(tmp, 's.css'), 'body{color:red}');
    await writeFile(join(tmp, 'index.html'), '<!doctype html><html><head><script src="i18n/i18n.js"></script><link rel="stylesheet" href="s.css"><script src="a.js" defer></script><script src="b.js" defer></script><script src="c.js" defer></script><script src="d.js" defer></script><script src="e.js" defer></script></head><body></body></html>');
    const r = bundle(tmp); assert.equal(r.status, 0, r.stderr);
    const html = await readFile(join(tmp, 'index.html'), 'utf8');
    assert.deepEqual(headTags(html).map(src), ['i18n/i18n.js', 'hl-ertelenen-1.js', 'hl-ertelenen-2.js', 'c.js', 'hl-ertelenen-3.js']);
    assert.match(html, /<style>\/\* s\.css \*\/\nbody\{color:red\}\n<\/style>/);
    // Dosyalar arasına ayraç konur: "var x=1" ile "(x)" birleşip çağrıya dönüşmez.
    const vm = await import('node:vm');
    const ctx = vm.createContext({}); vm.runInContext(await readFile(join(tmp, 'hl-ertelenen-3.js'), 'utf8'), ctx);
    assert.equal(ctx.x, 1);
  } finally { await rm(tmp, { recursive: true, force: true }); }
});
