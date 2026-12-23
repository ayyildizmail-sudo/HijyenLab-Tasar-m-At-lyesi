// Fiyat ekranı formu (kurul 17.12.2026, madde 14): her eksik alanın altında kendi hata yazısı, alana aria-describedby ile bağlı;
// il boşken imleç il kutusuna gider; form kutusu kenarı zeminle en az 3:1 kontrast.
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

const lum = c => { const m = c.match(/[\d.]+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

test('boş alanlar: her biri kendi mesajını alır ve mesaj alana bağlıdır; il boşken odak ile gider', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base + '?lang=tr', { waitUntil: 'load' });
    await page.waitForFunction(() => !document.documentElement.classList.contains('hlBoot'));
    await page.selectOption('#productSelect', 'BM12').catch(() => {});
    await page.setInputFiles('#unifiedUpload', path.join(root, 'tests/fixtures/i18n-smoke-logo.png'));
    await page.waitForFunction(() => { const n = document.getElementById('approveInk'); return n && n.offsetParent && !n.disabled; }, null, { timeout: 45000 });
    await page.waitForTimeout(1200);
    await page.click('#approveInk');
    await page.waitForSelector('#rearPreview:not([hidden])', { timeout: 20000 });
    await page.waitForTimeout(800);
    await page.locator('#skipEmptyRear:visible, #rearToPrice:visible').first().click();
    await page.waitForSelector('#fragrancePanel:not([hidden])', { timeout: 20000 });
    await page.evaluate(() => { const r = document.querySelector('#fragranceCards input[type=radio]:not([value=other])'); if (r && !r.checked) r.click(); });
    await page.waitForFunction(() => !document.getElementById('fragranceContinue').disabled, null, { timeout: 20000 });
    await page.click('#fragranceContinue');
    await page.waitForSelector('#pricing:not([hidden])', { timeout: 20000 });
    await page.waitForSelector('#leadFields');
    await page.evaluate(() => document.getElementById('quoteOpen').onclick({ preventDefault() {} }));
    const r = await page.evaluate(() => ['customerName', 'contactName', 'contactPhone', 'province'].map(id => {
      const e = document.getElementById(id), m = document.getElementById(id + 'Error');
      return { id, invalid: e.getAttribute('aria-invalid'), linked: (e.getAttribute('aria-describedby') || '').split(' ').includes(id + 'Error'), text: m && !m.hidden && m.offsetParent ? m.textContent : '' };
    }));
    for (const f of r) { assert.equal(f.invalid, 'true', f.id); assert.ok(f.linked, f.id + ' mesaja bağlı'); assert.ok(f.text.length > 5, f.id + ' görünür mesaj'); }
    assert.equal(new Set(r.map(f => f.text)).size, 4, 'her alanın kendi mesajı');
    for (const [id, v] of [['customerName', 'Deneme Kafe'], ['contactName', 'Ali Veli'], ['contactPhone', '0532 111 22 33']]) await page.fill('#' + id, v);
    await page.evaluate(() => document.getElementById('quoteOpen').onclick({ preventDefault() {} }));
    const after = await page.evaluate(() => ({ focus: document.activeElement.id, nameMsg: document.getElementById('customerNameError').hidden, linked: document.getElementById('customerName').hasAttribute('aria-describedby') }));
    assert.equal(after.focus, 'province', 'il boşken odak il kutusunda');
    assert.equal(after.nameMsg, true, 'düzelen alanın mesajı kalkar'); assert.equal(after.linked, false);
    const borders = await page.evaluate(() => ['qty', 'province', 'customerName'].map(id => {
      const e = document.getElementById(id); if (id !== 'province') e.removeAttribute('aria-invalid');
      let bg = 'rgb(255, 255, 255)'; for (let n = e.parentElement; n; n = n.parentElement) { const c = getComputedStyle(n).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') { bg = c; break; } }
      return { id, border: getComputedStyle(e).borderTopColor, bg };
    }));
    for (const b of borders.filter(b => b.id !== 'province')) assert.ok(ratio(b.border, b.bg) >= 3, b.id + ' kenar kontrastı ' + ratio(b.border, b.bg).toFixed(2));
  } finally { await page.close(); }
});
