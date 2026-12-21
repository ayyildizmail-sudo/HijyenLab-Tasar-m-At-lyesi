// Madde 10: renkli zemin seçilince en az adet, renk adının yanında hemen söylenir; beyazda ve baskısızda not yok.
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

test('renkli zeminde renk adının yanında en az adet yazar, beyazda yazmaz', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForFunction(() => typeof refresh === 'function' && typeof productRules === 'function');
    const white = await page.evaluate(() => { state.bg = '#ffffff'; state.bgPantone = ''; refresh(); return document.getElementById('bgName').textContent; });
    assert.equal(white, 'Beyaz');
    const navy = await page.evaluate(() => { state.bg = '#102f59'; state.bgSource = 'manual'; refresh(); return { text: document.getElementById('bgName').textContent, min: productRules().minimum.colored }; });
    assert.equal(navy.text, 'Lacivert · renkli zeminde en az ' + navy.min.toLocaleString('tr-TR') + ' adet');
    assert.match(navy.text, /10\.000/);
    const pantone = await page.evaluate(() => { state.bg = '#ffffff'; state.bgPantone = '186 C'; refresh(); return document.getElementById('bgName').textContent; });
    assert.match(pantone, /renkli zeminde en az/, 'Pantone zemin de renkli sayılır');
    const abroad = await page.evaluate(() => { state.bgPantone = ''; state.bg = '#102f59'; HLI18n.abroad = true; refresh(); const t = document.getElementById('bgName').textContent; HLI18n.abroad = false; return t; });
    assert.doesNotMatch(abroad, /en az/, 'yurt dışında adet notu yok');
  } finally { await page.close(); }
});
