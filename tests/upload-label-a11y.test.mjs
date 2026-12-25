// Madde 20b: açılıştaki yükleme düğmesi ekran okuyucuya düğme olarak tanıtılır (alana bağlı etikette role geçersiz olduğundan for bağı yoktur); klavyeyle odaklanır, Enter ve Boşluk dosya seçimini açar.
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

test('yükleme düğmesi: ekran okuyucuda düğme, klavyeyle ve dokunarak dosya seçimi açılır', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    // Dinleyici baştan açık olsun: Playwright dosya penceresini ancak dinleyici kurulduktan sonra yakalar; tuşla aynı anda kurulursa kaçırabilir.
    page.on('filechooser', () => {});
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForSelector('#focusUpload');
    const info = await page.evaluate(() => { const u = document.getElementById('focusUpload'); return { tag: u.tagName, role: u.getAttribute('role'), tab: u.tabIndex, forId: u.htmlFor, name: u.textContent.trim() }; });
    assert.equal(info.tag, 'LABEL'); assert.equal(info.role, 'button'); assert.equal(info.tab, 0); assert.equal(info.forId, '', 'role=button taşıyan etiket bir alana bağlı olamaz');
    assert.equal(await page.getByRole('button', { name: info.name, exact: true }).count(), 1); assert.ok(info.name.length > 3, 'erişilebilir ad');
    for (const key of ['Enter', ' ']) {
      await page.focus('#focusUpload');
      const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 5000 }), page.keyboard.press(key === ' ' ? 'Space' : key)]);
      assert.ok(chooser, key + ' dosya seçimini açar');
    }
    const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 5000 }), page.click('#focusUpload')]);
    assert.ok(chooser, 'tıklama dosya seçimini açar');
  } finally { await page.close(); }
});
