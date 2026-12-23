// Kurul 3. grup (23.12.2026): her logoda aynı onay kartı, küçük logo uyarısı, SVG yazı yönü, sabit yer ayırma, geç yüklenen paket.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import vm from 'node:vm';
import path from 'node:path';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { execSync } from 'node:child_process';

let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { ({ chromium } = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright')); }
const root = path.resolve('.'), TYPES = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
let server, browser, base;
test.before(async () => {
  server = http.createServer(async (q, r) => { try { const f = path.join(root, 'frontend', decodeURIComponent(q.url.split('?')[0])); const x = await readFile(f); r.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream'); r.end(x); } catch { r.statusCode = 404; r.end(); } });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html?lang=tr'; browser = await chromium.launch();
});
test.after(async () => { await browser?.close(); server?.close(); });
const png = (page, w, h, clear) => page.evaluate(([w, h, clear]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (!clear) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); } g.fillStyle = '#c8141e'; g.beginPath(); g.ellipse(w * .3, h / 2, w * .2, h * .35, 0, 0, 7); g.fill(); g.fillStyle = '#143278'; g.fillRect(w * .6, h * .3, w * .3, h * .4); return c.toDataURL().split(',')[1]; }, [w, h, clear]);
async function upload(name, mimeType, buffer) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(base); await page.waitForFunction(() => !document.documentElement.classList.contains('hlBoot'));
  if (Array.isArray(buffer)) buffer = Buffer.from(await png(page, ...buffer), 'base64');
  await page.setInputFiles('#unifiedUpload', { name, mimeType, buffer });
  await page.waitForSelector('#approveInk:visible:enabled', { timeout: 45000 }); await page.waitForTimeout(1000);
  const seen = await page.evaluate(() => { const v = id => { const e = document.getElementById(id); return !!(e && e.offsetParent); }, y = id => document.getElementById(id).getBoundingClientRect().top; return { next: v('next'), photoHint: v('visibleInterpretation'), warn: v('visibilityWarning') ? document.getElementById('visibilityWarning').innerText : '', above: v('visibilityWarning') && y('visibilityWarning') < y('approveInk'), buttons: v('smallLogoUpload') && v('smallLogoSend'), card: document.getElementById('extractionApproval').innerText }; });
  await page.close(); assert.deepEqual(errors, []); return seen;
}
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" direction="ltr" xml:lang="tr" writing-mode="lr-tb"><rect x="20" y="40" width="160" height="120" fill="#c8141e" unicode-bidi="embed"/><circle cx="300" cy="100" r="70" fill="#143278"/></svg>';
for (const [label, args] of [['beyaz zeminli PNG', ['a.png', 'image/png', [900, 420, false]]], ['şeffaf PNG', ['b.png', 'image/png', [900, 420, true]]], ['yazı yönü bilgisi olan SVG', ['c.svg', 'image/svg+xml', Buffer.from(SVG)]]])
  test('aynı onay kartı ve tek düğme: ' + label, async () => {
    const s = await upload(...args);
    assert.match(s.card, /Bu görünüm uygun mu\?/); assert.equal(s.next, false); assert.equal(s.photoHint, false, 'logoda fotoğraf önerisi yok'); assert.equal(s.warn, '');
  });
test('çok küçük logo: boyut uyarısı düğmenin üstünde, iki seçenekle; "görünmüyor" denmez', async () => {
  const s = await upload('d.png', 'image/png', [24, 12, true]);
  assert.match(s.warn, /çok küçük \(24 × 12 piksel\)/); assert(s.above && s.buttons);
});
test('SVG güvenlik denetimi aynı: yazı yönü özniteliğine başka değer girmez', async () => {
  const app = await readFile('frontend/app.js', 'utf8');
  const allow = /\[('direction'[^\]]+)\]\.includes\(n\)&&(\/\^\[a-z0-9-\]\{0,35\}\$\/i)\.test/.exec(app); assert(allow);
  const ok = vm.runInNewContext(allow[2]);
  for (const v of ['ltr', 'tr-TR', 'lr-tb', '']) assert(ok.test(v)); for (const v of ['javascript:x', 'url(#a)', 'a b', '<']) assert(!ok.test(v));
});
test('görsellere baştan yer ayrılır', async () => {
  const html = await readFile('frontend/index.html', 'utf8');
  for (const [id, w, h] of [['mini', 1600, 850], ['finalImage', 1600, 850], ['quoteImage', 1400, 1932]]) assert(html.includes(`<img id="${id}" width="${w}" height="${h}"`), id);
});
test('geç yüklenen paket: dosya erken seçilirse paket beklenir; inmezse mesaj çıkar ve yeniden denenir', async () => {
  const code = await readFile('frontend/later-load.js', 'utf8'), on = {}, tags = [], said = [], routed = [];
  const doc = { querySelector: () => ({ content: 'hl-sonra.js?v=1' }), createElement: () => ({ remove() {} }), head: { append: s => tags.push(s) }, addEventListener: (n, f) => { on[n] = f; } };
  const win = { document: doc, routeUploadedFile: async f => { routed.push(f); return 'tamam'; }, status: m => said.push(m) };
  vm.runInNewContext(code, { window: win }); on.DOMContentLoaded(); assert.equal(tags.length, 0, 'ilk ekran paketi istemez');
  const first = win.routeUploadedFile('x'); assert.equal(tags[0].src, 'hl-sonra.js?v=1'); tags[0].onerror(); await first;
  assert.deepEqual(said, ['Logo yüklenemedi.']); assert.equal(routed.length, 0);
  const second = win.routeUploadedFile('y'); tags[1].onload(); assert.equal(await second, 'tamam'); assert.deepEqual(routed, ['y']); assert.equal(win.HijyenLabLater.loaded, true);
  const plain = { document: { querySelector: () => null } }; vm.runInNewContext(code, { window: plain }); assert.equal(plain.HijyenLabLater.loaded, true);
});
