// Yurt dışı teklif formu (Playwright): en az 36 koli, alan altı hata, ilk dokunuşta onay, e-posta öncelikli iletişim,
// mesajda teklif kodu ve baskı bilgisi, taslakta form alanları. Türkçe akışta taslak kalınan adıma döner.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.wasm': 'application/wasm' };
let server, base, browser;
test.before(async () => {
  server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x'), file = path.join(root, 'frontend', decodeURIComponent(url.pathname));
    if (url.pathname.startsWith('/api/') || !file.startsWith(path.join(root, 'frontend'))) { res.writeHead(404); res.end('{}'); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html';
  browser = await chromium.launch();
});
test.after(async () => { await browser?.close(); server?.close(); });
const ready = async p => { await p.waitForFunction(() => !document.documentElement.classList.contains('hlBoot')); await p.waitForTimeout(700); };
async function open(query) {
  const p = await (await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage();
  await p.goto(base + query); await ready(p); return p;
}
const invalid = p => p.evaluate(() => [...document.querySelectorAll('#foreignQuote [aria-invalid=true]')].map(e => e.id));

test('yurt dışı teklif formu', { timeout: 90000 }, async () => {
  const p = await open('?lang=en');
  assert.deepEqual(await p.evaluate(() => [!!document.getElementById('contactTelephone'), document.getElementById('contactEmail').href.startsWith('mailto:info@hijyenlab.com?subject='), document.getElementById('foreignPhone').textContent]), [false, true, '+90 542 569 98 69']);
  await p.evaluate(() => setPrintMode('unprinted')); await p.waitForTimeout(400); await p.evaluate(() => go(2)); await p.waitForSelector('#fqSend', { state: 'visible' });
  assert.equal(await p.inputValue('#fqCountry'), '', 'ülke önceden seçilmez');
  await p.fill('#fqCartons', '35'); await p.click('#fqSend');
  assert.deepEqual(await invalid(p), ['fqCartons', 'fqCountry', 'fqCompany', 'fqName', 'fqEmail', 'fqConsent']);
  assert.equal(await p.evaluate(() => document.activeElement.id), 'fqCartons');
  assert.equal(await p.locator('#fqCartonsWarn a[href^="mailto:info@hijyenlab.com"]').count(), 1);
  await p.fill('#fqCartons', '36'); await p.selectOption('#fqCountry', 'DE'); await p.fill('#fqCompany', 'Test GmbH'); await p.fill('#fqName', 'Test Person'); await p.fill('#fqEmail', 'a@b.co');
  // E-posta alanından çıkıp doğrudan kutuya dokunuş: sayfa kaymaz, ilk dokunuş işaretler.
  await p.locator('#fqConsent').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  const r = await p.locator('#fqConsent').boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
  assert.equal(await p.isChecked('#fqConsent'), true, 'ilk dokunuş');
  assert.deepEqual(await invalid(p), []);
  await p.waitForTimeout(800);
  const text = decodeURIComponent((await p.getAttribute('#fqWhatsApp', 'href')).split('text=')[1]);
  assert.match(text, /Quote code: HL-[A-HJ-NP-Z2-9]{6}$/); assert.match(text, /Country: Germany/);
  await p.click('#fqSend'); await p.waitForFunction(() => document.querySelectorAll('#fqStatus a').length === 2, null, { timeout: 15000 });
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#fqStatus a')].map(a => a.protocol)), ['mailto:', 'https:'], 'önce e-posta, sonra WhatsApp');
  await p.evaluate(() => document.getElementById('draftConsent').click()); await p.waitForTimeout(2500); await p.reload(); await ready(p);
  await p.waitForFunction(() => document.getElementById('fqEmail')?.value === 'a@b.co', null, { timeout: 15000 });
  assert.deepEqual(await p.evaluate(() => [fqCartons.value, fqCountry.value, fqCompany.value, fqName.value, fqConsent.checked]), ['36', 'DE', 'Test GmbH', 'Test Person', false], 'onay kutusu saklanmaz');
});

test('gönderimden sonra ürün, koli ya da e-posta değişince yeni istek gönderilebilir', { timeout: 60000 }, async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await context.newPage(), sent = [];
  await p.route('**/api/lead-capabilities', r => r.fulfill({ json: { leadEnabled: true, leadConsentVersion: 'lead-v1' } }));
  await p.route('**/api/leads', r => { sent.push(r.request().postDataJSON()); return r.fulfill({ status: 201, json: {} }); });
  await p.goto(base + '?lang=en'); await ready(p);
  await p.evaluate(() => setPrintMode('unprinted')); await p.waitForTimeout(400); await p.evaluate(() => go(2)); await p.waitForSelector('#fqSend', { state: 'visible' });
  await p.selectOption('#fqCountry', 'DE'); await p.fill('#fqCompany', 'Test GmbH'); await p.fill('#fqName', 'Test Person'); await p.fill('#fqEmail', 'a@b.co'); await p.check('#fqConsent');
  const state = () => p.evaluate(() => [document.getElementById('fqSend').disabled, /^Thank you/.test(document.getElementById('fqStatus').textContent)]);
  const send = async count => { await p.click('#fqSend'); await p.waitForFunction(() => document.getElementById('fqSend').disabled && /^Thank you/.test(document.getElementById('fqStatus').textContent)); assert.equal(sent.length, count); };
  await send(1); await p.waitForTimeout(1500); assert.deepEqual(await state(), [true, true], 'aynı istek kapalı kalır');
  await p.fill('#fqEmail', 'dogru@b.co'); assert.deepEqual(await state(), [false, false]); await send(2);
  await p.fill('#fqEmail', 'a@b.co'); assert.deepEqual(await state(), [true, true], 'gönderilmiş bilgilere dönüş ikinci kayıt açmaz');
  await p.fill('#fqCartons', '72'); assert.deepEqual(await state(), [false, false]); await send(3);
  await p.evaluate(() => { const s = document.getElementById('productSelect'); s.value = 'BM21'; s.dispatchEvent(new Event('change', { bubbles: true })); });
  // Yeni ürünün ambalaj görseli inene kadar teklif adımı açılmaz: görsel gelince geçilir.
  await p.waitForFunction(() => { if (selectedProductId !== 'BM21') return false; if (step !== 2) go(2); return step === 2; }, null, { polling: 250 }); await p.waitForSelector('#fqSend', { state: 'visible' }); await p.waitForTimeout(900);
  assert.deepEqual(await state(), [false, false], 'yeni ürün'); await send(4);
  assert.deepEqual(sent.map(x => [x.productId, x.market.cartons, x.contact.email]), [['BM12', 36, 'a@b.co'], ['BM12', 36, 'dogru@b.co'], ['BM12', 72, 'a@b.co'], ['BM21', 72, 'a@b.co']]);
  await context.close();
});

test('logolu taslak yenilenince kalınan adım açılır; tasarımsız Geri tasarım adımında kalır', { timeout: 90000 }, async () => {
  const p = await open('?lang=tr');
  await p.setInputFiles('#unifiedUpload', path.join(root, 'tests/fixtures/i18n-smoke-logo.png'));
  await p.waitForFunction(() => { const n = document.getElementById('approveInk'); return n && n.offsetParent && !n.disabled; }, null, { timeout: 45000 });
  await p.waitForTimeout(600); await p.click('#approveInk'); await p.waitForSelector('#rearPreview:not([hidden])'); await p.waitForTimeout(600);
  await p.locator('#skipEmptyRear:visible, #rearToPrice:visible').first().click(); await p.waitForSelector('#fragrancePanel:not([hidden])');
  await p.evaluate(() => document.getElementById('draftConsent').click()); await p.waitForTimeout(2500); await p.reload(); await ready(p);
  await p.waitForSelector('#fragrancePanel:not([hidden])', { timeout: 30000 });
  assert.deepEqual(await p.evaluate(() => [document.getElementById('productReview').offsetParent, state.productReviewRequired, state.extractionApprovalRequired]), [null, false, false]);
  await p.evaluate(() => document.getElementById('draftConsent').click()); await p.waitForTimeout(800);
  await p.goBack(); await p.goForward(); await p.reload(); await ready(p); await p.goBack(); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => step), 1);
});
test('logo notu: baskılı üründe logonun ayrıca isteneceği yazar, baskısızda görünmez; her dilde çevrilidir', async () => {
  for (const [query, text] of [['?lang=en', /logo file is not sent/], ['?lang=ar', /ملف شعاركم/]]) {
    const p = await open(query);
    await p.evaluate(() => go(2)); await p.waitForSelector('#foreignQuote', { state: 'attached' });
    const note = () => p.evaluate(() => { const e = document.getElementById('fqLogoNote'); return { text: e.textContent, hidden: e.hidden, beforeSend: !!(e.compareDocumentPosition(document.getElementById('fqSend')) & 4) }; });
    const settled = hidden => p.waitForFunction(h => document.getElementById('fqLogoNote').hidden === h, hidden);
    await p.evaluate(() => setPrintMode('printed')); await settled(false);
    let n = await note(); assert.match(n.text, text); assert.equal(n.hidden, false); assert.equal(n.beforeSend, true);
    await p.evaluate(() => setPrintMode('unprinted')); await p.evaluate(() => go(2)); await settled(true);
    n = await note(); assert.equal(n.hidden, true); assert.equal(await p.locator('#fqLogoNote').isVisible(), false);
    await p.context().close();
  }
});
test('kötü internet: form kendiliğinden düzelir, düğme gönderim bitene kadar kapalıdır, yeniden deneme aynı numarayla gider', { timeout: 60000 }, async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await context.newPage(), sent = [];
  let capabilities = 'kopuk', leads = 'beklet', release;
  await p.route('**/api/lead-capabilities', r => capabilities === 'kopuk' ? r.abort() : r.fulfill({ json: { leadEnabled: capabilities === 'acik', leadConsentVersion: 'lead-v1' } }));
  await p.route('**/api/leads', async r => { sent.push(r.request().postDataJSON()); if (leads === 'beklet') { await new Promise(done => { release = done; }); return r.abort(); } return r.fulfill({ status: 201, json: {} }); });
  await p.goto(base + '?lang=en'); await ready(p);
  await p.evaluate(() => setPrintMode('unprinted')); await p.waitForFunction(() => isUnprinted()); await p.evaluate(() => go(2)); await p.waitForSelector('#fqSend', { state: 'visible' });
  await p.selectOption('#fqCountry', 'DE'); await p.fill('#fqCompany', 'Test GmbH'); await p.fill('#fqName', 'Test Person'); await p.fill('#fqEmail', 'a@b.co'); await p.check('#fqConsent');
  const status = text => p.waitForFunction(x => document.getElementById('fqStatus').textContent.includes(x) && !document.getElementById('fqSend').disabled, text);
  await p.click('#fqSend'); await status('could not be sent'); assert.equal(sent.length, 0);
  capabilities = 'kapali'; await p.click('#fqSend'); await status('unavailable'); assert.equal(sent.length, 0);
  capabilities = 'acik'; await p.click('#fqSend');
  await p.waitForFunction(() => document.getElementById('fqSend').disabled); while (!release) await p.waitForTimeout(50);
  await p.waitForTimeout(2500); assert.equal(await p.locator('#fqSend').isDisabled(), true, 'gönderim sürerken düğme açılmaz');
  await p.evaluate(() => document.getElementById('fqSend').dispatchEvent(new MouseEvent('click'))); assert.equal(sent.length, 1);
  release(); await status('could not be sent');
  leads = 'tamam'; await p.click('#fqSend'); await p.waitForFunction(() => /^Thank you/.test(document.getElementById('fqStatus').textContent));
  assert.equal(sent.length, 2); assert.deepEqual(sent[1], sent[0], 'aynı talep aynı numarayla'); assert.match(sent[0].requestId, /^[0-9a-f-]{36}$/);
  await p.fill('#fqEmail', 'yeni@b.co'); await p.click('#fqSend'); await p.waitForFunction(() => /^Thank you/.test(document.getElementById('fqStatus').textContent));
  assert.notEqual(sent[2].requestId, sent[0].requestId, 'değişen talep yeni numara alır');
  await context.close();
});
test('Türkçe sayfa: açılışta bağlantı koparsa talep düğmeleri sonradan kendiliğinden ve bir kez gelir', { timeout: 60000 }, async () => {
  const run = async (answers, wake) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await context.newPage(); let asked = 0;
    await p.route('**/api/lead-capabilities', r => { const a = answers[Math.min(asked++, answers.length - 1)]; return a === 'kopuk' ? r.abort() : typeof a === 'number' ? r.fulfill({ status: a, json: {} }) : r.fulfill({ json: a }); });
    await p.goto(base + '?lang=tr'); await ready(p); await wake?.(p);
    const count = () => p.evaluate(() => ['requestContact', 'requestComplete', 'visitorRequestDialog'].map(id => document.querySelectorAll('#' + id).length));
    return { p, count, asked: () => asked, close: () => context.close() };
  };
  const open = { leadEnabled: true, leadConsentVersion: 'lead-v1' };
  await Promise.all([
    (async () => { const x = await run(['kopuk', 503, open]); assert.deepEqual(await x.count(), [0, 0, 0]); await x.p.waitForSelector('#requestContact', { state: 'attached', timeout: 25000 }); assert.equal(x.asked(), 3); await x.p.evaluate(() => { dispatchEvent(new Event('online')); }); await x.p.waitForTimeout(500); assert.deepEqual(await x.count(), [1, 1, 1]); assert.equal(x.asked(), 3, 'yanıt gelince yeniden sorulmaz'); await x.close(); })(),
    (async () => { const x = await run(['kopuk', open], p => p.evaluate(() => { dispatchEvent(new Event('online')); })); await x.p.waitForSelector('#requestContact', { state: 'attached', timeout: 2000 }); assert.deepEqual(await x.count(), [1, 1, 1]); await x.close(); })(),
    ...[404, { leadEnabled: false }].map(async answer => { const x = await run([answer]); await x.p.waitForTimeout(4000); assert.deepEqual(await x.count(), [0, 0, 0]); assert.equal(x.asked(), 1); await x.close(); }),
  ]);
});
