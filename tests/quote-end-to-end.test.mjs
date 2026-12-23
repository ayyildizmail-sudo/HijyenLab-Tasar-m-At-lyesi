// Uçtan uca teklif (kurul 17.12.2026, madde 16): logo → arka yüz → koku → form → teklif.
// WhatsApp mesajında fiyat satırları bulunur; teklif görseline arka yüz çizilir.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp' };
let server, base, browser;
test.before(async () => {
  server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname.startsWith('/api/')) { res.writeHead(404); res.end('{}'); return; }
    const file = path.join(root, 'frontend', decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(path.join(root, 'frontend'))) { res.writeHead(403); res.end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html';
  browser = await chromium.launch();
});
test.after(async () => { await browser?.close(); server?.close(); });

test('teklif: WhatsApp mesajında fiyat satırları, teklif görselinde arka yüz', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(base + '?lang=tr', { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    await page.selectOption('#productSelect', 'BM12').catch(() => {});
    await page.setInputFiles('#unifiedUpload', path.join(root, 'tests/fixtures/i18n-smoke-logo.png'));
    await page.waitForFunction(() => { const n = document.getElementById('approveInk'); return n && n.offsetParent && !n.disabled; }, null, { timeout: 45000 });
    await page.waitForTimeout(1200);
    await page.click('#approveInk');
    await page.waitForSelector('#rearPreview:not([hidden])', { timeout: 20000 });
    await page.waitForTimeout(800);
    // Arka yüze telefon yazılır; böylece arka yüz dolu olur.
    await page.evaluate(() => { const e = document.getElementById('rearPhone'); const d = e.closest('details'); if (d) d.open = true; e.value = '0532 111 22 33'; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
    await page.waitForFunction(() => typeof rearQuoteImage === 'function' && !!rearQuoteImage(), null, { timeout: 20000 });
    await page.waitForTimeout(800);
    await page.waitForSelector('#rearToPrice:visible', { timeout: 20000 });
    await page.click('#rearToPrice');
    await page.waitForSelector('#fragrancePanel:not([hidden])', { timeout: 20000 });
    await page.evaluate(() => { const r = document.querySelector('#fragranceCards input[type=radio]:not([value=other])'); if (r && !r.checked) r.click(); });
    await page.waitForFunction(() => !document.getElementById('fragranceContinue').disabled, null, { timeout: 20000 });
    await page.click('#fragranceContinue');
    await page.waitForSelector('#pricing:not([hidden])', { timeout: 20000 });
    for (const [id, v] of [['customerName', 'Deneme Kafe'], ['contactName', 'Ali Veli'], ['contactPhone', '0532 111 22 33']]) await page.fill('#' + id, v);
    await page.selectOption('#province', 'İstanbul');
    await page.click('#review');
    await page.waitForSelector('#summary:not([hidden])', { timeout: 30000 });
    await page.waitForFunction(() => /^data:image\/jpeg/.test(document.getElementById('quoteImage')?.src || ''), null, { timeout: 30000 });

    const msg = await page.evaluate(() => window.HijyenLabContactHelp.summaryDraftText());
    const total = /\nToplam \(KDV hariç\): ([\d.]+,\d\d) TL/.exec(msg || '');
    assert.ok(total, 'mesajda toplam satırı: ' + msg);
    assert.match(msg, /\nKlişe bedeli: [\d.]+,\d\d TL/);
    assert.match(msg, /\nKargo: [\d.]+,\d\d TL/);
    assert.match(msg, /\nBu ön teklif 15 gün geçerlidir\./);
    assert.ok((await page.textContent('#summary')).includes(total[1]), 'mesajdaki toplam ekrandaki teklifle aynı');

    // Arka yüz yerine düz eflatun bir görsel verilir; teklif görselinde eflatun görünmeli.
    const magenta = await page.evaluate(async () => {
      const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
      const realData = rearQuoteImage(); if (!realData) return -1;
      const real = await load(realData), c = document.createElement('canvas'); c.width = real.width; c.height = real.height;
      const x = c.getContext('2d'); x.fillStyle = '#ff00ff'; x.fillRect(0, 0, c.width, c.height);
      const mark = c.toDataURL('image/png'), orig = window.rearQuoteImage; window.rearQuoteImage = () => mark;
      try { await renderQuote(); } finally { window.rearQuoteImage = orig; }
      const q = await load(document.getElementById('quoteImage').src), k = document.createElement('canvas'); k.width = q.width; k.height = q.height;
      const y = k.getContext('2d'); y.drawImage(q, 0, 0); const d = y.getImageData(0, 0, q.width, q.height).data;
      let n = 0; for (let p = 0; p < d.length; p += 4) if (d[p] > 200 && d[p + 1] < 80 && d[p + 2] > 200) n++;
      return n / (d.length / 4);
    });
    assert.ok(magenta > 0.05, 'teklif görselinde arka yüz payı ' + magenta);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});
