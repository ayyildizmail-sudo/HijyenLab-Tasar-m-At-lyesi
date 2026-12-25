// Madde 21: PDF logo, PNG logo gibi doğrudan ambalaja yerleşir ve onaylanır; ara ekran yoktur, tek sayfada seçim sorulmaz.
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
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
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

// Uydurma logo: kalın yazı ve alt çizgi; her öğe sayfanın çizim komutudur.
const LOGO = (x, y, k, ink, line) => `BT /F1 ${60 * k} Tf ${ink} rg ${x} ${y + 24 * k} Td (MERCAN) Tj ET ${line} rg ${x} ${y} ${250 * k} ${10 * k} re f\n`;
function pdf(pages, w = 595, h = 842) {
  const objects = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => 3 + i * 2 + ' 0 R').join(' ')}]>>`];
  pages.forEach((s, i) => objects.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>>>>>/Contents ${4 + i * 2} 0 R>>`, `<</Length ${s.length}>>stream\n${s}endstream`));
  let out = '%PDF-1.4\n'; const at = objects.map((o, i) => { const p = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return p; }), start = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${at.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}
const BLUE = '0.04 0.31 0.64', RED = '0.85 0.14 0.16';
const visible = page => page.evaluate(() => ['pdfPicker', 'photoEditor', 'design', 'fragrancePanel'].filter(id => document.getElementById(id)?.getClientRects().length));
async function open(bytes) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base, { waitUntil: 'load' }); await page.locator('#focusUpload').waitFor();
  await page.locator('#unifiedUpload').setInputFiles({ name: 'mercan.pdf', mimeType: 'application/pdf', buffer: bytes });
  return page;
}
async function approve(page) {
  await page.locator('#approveInk:enabled').waitFor({ timeout: 30000 }); assert.deepEqual(await visible(page), ['design']);
  await page.locator('#approveInk').click(); await page.locator('#skipEmptyRear:visible, #rearToPrice:visible').first().click(); await page.locator('#fragrancePanel').waitFor();
}
test('A4 sayfadaki küçük logo: seçim sorulmadan yerleşir, onaylanıp koku adımına geçer', async () => {
  const page = await open(pdf([LOGO(60, 700, .8, BLUE, RED)]));
  try {
    await page.locator('#approveInk:enabled').waitFor({ timeout: 30000 });
    const s = await page.evaluate(() => ({ bg: state.bg, name: state.logoName, w: logoImg.width }));
    assert.equal(s.bg, '#ffffff'); assert.equal(s.name, 'mercan.png'); assert.ok(s.w > 700, 'küçük çizim yeterli çözünürlükte: ' + s.w);
    await approve(page);
  } finally { await page.close(); }
});
test('zemini dolu kart ve çok sayfalı PDF', async () => {
  const card = `0.45 0.17 0.25 rg 100 500 380 200 re f\n` + LOGO(165, 560, 1, '1 1 1', '0.95 0.76 0');
  const page = await open(pdf([LOGO(60, 700, 1, BLUE, BLUE), card]));
  try {
    await page.locator('.pdfPage').nth(1).waitFor({ timeout: 30000 }); assert.deepEqual(await visible(page), ['pdfPicker']);
    await page.locator('.pdfPage').nth(1).click(); await page.locator('#approveInk:enabled').waitFor({ timeout: 30000 });
    assert.match(await page.evaluate(() => state.bg), /^#7[0-9a-f]2[0-9a-f]4[0-9a-f]$/, 'kartın rengi ambalaj zemini olur');
    await approve(page);
  } finally { await page.close(); }
});
test('boş sayfa logo sayılmaz', async () => {
  const page = await open(pdf(['\n']));
  try { await page.getByText('Görselde basılacak bir logo bulunamadı', { exact: false }).first().waitFor({ timeout: 30000 }); assert.equal(await page.locator('#approveInk').isVisible(), false); } finally { await page.close(); }
});
