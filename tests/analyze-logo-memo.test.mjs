// Madde 12: aynı görsel art arda incelenince ikinci sonuç önbellekten gelir; değerler aynı, nesneler ayrı kopyadır.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'frontend');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
let server, base, browser;
test.before(async () => {
  server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname.startsWith('/api/')) { res.writeHead(404); res.end('{}'); return; }
    const file = path.join(root, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html?lang=tr';
  browser = await chromium.launch();
});
test.after(async () => { await browser?.close(); server?.close(); });

test('aynı görselin ikinci incelemesi aynı sonucu ayrı kopya olarak verir', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForFunction(() => typeof analyzeLogo === 'function' && typeof analyzeLogoOnce === 'function');
    const r = await page.evaluate(async () => {
      const c = document.createElement('canvas'); c.width = 240; c.height = 120; const g = c.getContext('2d');
      g.fillStyle = '#0a3d91'; g.fillRect(0, 0, 240, 120); g.fillStyle = '#ffffff'; g.fillRect(60, 40, 120, 40);
      const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
      const url = c.toDataURL('image/png'), a = analyzeLogo(await load(url)), b = analyzeLogo(await load(url)), fresh = analyzeLogoOnce(await load(url));
      const same = JSON.stringify(a) === JSON.stringify(b) && JSON.stringify(b) === JSON.stringify(fresh);
      a.kind = 'değişti'; b.kind = 'değişti'; const c2 = analyzeLogo(await load(url));
      g.fillStyle = '#c8102e'; g.fillRect(0, 0, 240, 120); const other = analyzeLogo(await load(c.toDataURL('image/png')));
      return { same, separate: a !== b, untouched: c2.kind !== 'değişti', otherColor: other.color, firstColor: b.color };
    });
    assert.ok(r.same, 'önbellekli sonuç doğrudan hesapla aynı');
    assert.ok(r.separate, 'her çağrı ayrı nesne');
    assert.ok(r.untouched, 'dönen sonucu değiştirmek önbelleği bozmaz');
    assert.notEqual(r.otherColor, r.firstColor, 'farklı görsel yeniden incelenir');
  } finally { await page.close(); }
});
