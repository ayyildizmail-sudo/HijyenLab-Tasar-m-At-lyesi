// Çok dil duman testi (Playwright, Chromium). Her dil için ?lang=xx açılır, 360 px telefon genişliğinde:
// <html lang/dir> doğru, görünür metinde Türkçe harf kalmamış (tr hariç), yabancıda TL/KDV/il-ilçe görünmüyor,
// yatay kaydırma yok; logo yüklenip teklif isteği sayfasına kadar gidilir; kur API'si çağrılmaz.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = process.env.I18N_SMOKE_LANGS ? process.env.I18N_SMOKE_LANGS.split(',') : ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.wasm': 'application/wasm', '.txt': 'text/plain', '.onnx': 'application/octet-stream', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server, base;
test.before(async () => {
  server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname.startsWith('/api/')) { res.writeHead(404, { 'content-type': 'application/json' }); res.end('{}'); return; }
    const file = path.join(root, 'frontend', decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(path.join(root, 'frontend'))) { res.writeHead(403); res.end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html';
});
test.after(() => server?.close());

// Görünür metin ve öznitelikleri tarar; firma unvanı, adres ve yer adları serbesttir.
function visibleProblems() {
  const allow = /İKA Kurumsal Tedarik Hizmetleri Ltd\. Şti\.|Talatpaşa|Bodrum|Muğla|Çeşme/g, tr = globalThis.HLI18n.turkishLetters(globalThis.HLI18n.lang);
  const shown = e => { if (!e || e.closest('[data-no-i18n],script,style,noscript,[hidden]')) return false; const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !!(e.offsetParent || s.position === 'fixed'); };
  const turkish = new Set(), commercial = new Set();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (!n.nodeValue.trim() || !shown(n.parentElement)) continue;
    const text = n.nodeValue.replace(allow, '');
    if (tr.test(text)) turkish.add(n.nodeValue.trim().slice(0, 90));
    if (/\d\s?TL\b|\bTL\b\s?\/|₺|\bKDV\b|\bVAT\b|\bMwSt\b|\bTVA\b|\bIVA\b|\bIVA\b|НДС|ΦΠΑ|ДДС|ضريبة القيمة المضافة|€|\$\s?\d|\d\s?(EUR|USD)\b/.test(text)) commercial.add(n.nodeValue.trim().slice(0, 90));
  }
  for (const e of document.querySelectorAll('[placeholder],[aria-label],[title],img[alt]')) {
    if (!shown(e)) continue;
    for (const a of ['placeholder', 'aria-label', 'title', 'alt']) { const v = (e.getAttribute(a) || '').replace(allow, ''); if (tr.test(v)) turkish.add('@' + a + ': ' + v.slice(0, 80)); }
  }
  const province = document.getElementById('province');
  return { turkish: [...turkish], commercial: [...commercial], province: !!province && shown(province), overflow: document.documentElement.scrollWidth - window.innerWidth };
}

const turkish = lang => (lang === 'de' ? /[çğışÇĞİŞ]/ : lang === 'fr' ? /[ğıöşüĞİÖŞÜ]/ : /[çğıöşüÇĞİÖŞÜ]/);
async function check(browser, lang) {
  const page = await browser.newPage({ viewport: { width: 360, height: 780 } });
  const rates = [], errors = [];
  const gallery = new Set();
  page.on('request', r => { if (r.url().includes('/api/exchange-rate')) rates.push(r.url()); const g = /gallery-examples\/(example-\d+)/.exec(r.url()); if (g) gallery.add(g[1]); });
  page.on('pageerror', e => errors.push(e.message));
  const missing = new Set(), oshibori = new Set();
  page.on('console', m => { if (/eksik çeviri/.test(m.text())) missing.add(m.text().slice(0, 160)); });
  // Yerel yazımı olan dillerde ekranda Latin "oshibori" kalmaz (Arapçada yalnız parantez içinde).
  const latin = async () => { if (['ru', 'el', 'bg', 'ar'].includes(lang)) for (const s of await page.evaluate(() => document.body.innerText.split('\n').concat([...document.querySelectorAll('option')].map(o => o.innerHTML)))) if (/oshibori/i.test(s.replaceAll('أوشيبوري (Oshibori)', ''))) oshibori.add(s.trim().slice(0, 90)); };
  const foreign = lang !== 'tr';
  const report = { lang, steps: {} };
  try {
    await page.goto(base + '?lang=' + lang);
    await page.waitForTimeout(1500);
    const attrs = await page.evaluate(() => [document.documentElement.lang, document.documentElement.dir]);
    assert.deepEqual(attrs, [lang, lang === 'ar' ? 'rtl' : 'ltr'], lang + ' html lang/dir');
    report.steps.welcome = await page.evaluate(visibleProblems);
    // Oshibori seçilince de kur API'si yabancıda çağrılmaz.
    await page.selectOption('#productSelect', 'OSHIBORI').catch(() => {});
    await page.waitForTimeout(600);
    await latin();
    await page.selectOption('#productSelect', 'BM12').catch(() => {});
    await page.setInputFiles('#unifiedUpload', path.join(root, 'tests/fixtures/i18n-smoke-logo.png'));
    await page.waitForFunction(() => { const n = document.getElementById('approveInk'); return n && n.offsetParent && !n.disabled; }, null, { timeout: 45000 });
    await page.waitForTimeout(1200);
    report.steps.design = await page.evaluate(visibleProblems);
    await page.click('#approveInk');
    // Dar ekranda arka yüz adımında görünen düğme #skipEmptyRear olabilir.
    await page.waitForSelector('#rearPreview:not([hidden])', { timeout: 20000 });
    await page.waitForTimeout(800);
    report.steps.rear = await page.evaluate(visibleProblems);
    await page.locator('#skipEmptyRear:visible, #rearToPrice:visible').first().click();
    await page.waitForSelector('#fragrancePanel:not([hidden])', { timeout: 20000 });
    await page.waitForTimeout(600);
    report.steps.fragrance = await page.evaluate(visibleProblems);
    await page.evaluate(() => { const r = document.querySelector('#fragranceCards input[type=radio]:not([value=other])'); if (r && !r.checked) r.click(); });
    await page.waitForFunction(() => !document.getElementById('fragranceContinue').disabled, null, { timeout: 20000 });
    await page.click('#fragranceContinue');
    await page.waitForSelector('#pricing:not([hidden])', { timeout: 20000 });
    await page.waitForTimeout(1500);
    report.steps.quote = await page.evaluate(visibleProblems);
    await latin();
    const panel = await page.evaluate(() => !!document.getElementById('foreignQuote') && getComputedStyle(document.getElementById('foreignQuote')).display !== 'none');
    assert.equal(panel, foreign, lang + ': teklif isteği paneli');
    if (foreign) {
      const wa = await page.evaluate(() => decodeURIComponent(document.getElementById('fqWhatsApp').href));
      assert.match(wa, /^https:\/\/wa\.me\/905425699869\?text=/);
      assert.doesNotMatch(wa.replace(/Bodrum|Muğla|Çeşme/g, ''), turkish(lang), lang + ': WhatsApp mesajı Türkçe kaldı: ' + wa);
    }
  } finally { await page.close(); }
  // Tüm sorunlar birlikte raporlanır (ilk hatada durmaz).
  const problems = [];
  for (const [step, r] of Object.entries(report.steps)) {
    if (r.overflow > 1) problems.push(step + ': yatay kaydırma ' + r.overflow + ' px');
    if (foreign) {
      for (const s of r.turkish) problems.push(step + ': Türkçe kaldı: ' + s);
      for (const s of r.commercial) problems.push(step + ': fiyat/vergi görünüyor: ' + s);
      if (r.province) problems.push(step + ': il seçimi görünüyor');
    }
  }
  if (foreign && rates.length) problems.push('kur API çağrıldı');
  // Yabancı dilde 25×30 (BM12) örnekleri yalnız uluslararası markalar (Hilton, Rixos, Swissôtel); diğer ürünler kendi örneklerini gösterir (9 Aralık 2026 kararı).
  if (foreign) for (const id of gallery) if (['example-02', 'example-04'].includes(id)) problems.push('25×30 için yerel marka örneği gösterildi: ' + id);
  for (const e of errors) problems.push('sayfa hatası: ' + e);
  for (const s of missing) problems.push('eksik çeviri uyarısı: ' + s);
  for (const s of oshibori) problems.push('Latin oshibori: ' + s);
  if (process.env.I18N_SMOKE_REPORT) await writeFile(path.join(process.env.I18N_SMOKE_REPORT, lang + '.json'), JSON.stringify(problems, null, 1));
  assert.deepEqual(problems, [], lang);
}

test('her dil: lang/dir, Türkçe kalıntı yok, TL/KDV/il yok, 360 px, teklif isteği, kur API yok', { timeout: 600000 }, async () => {
  const browser = await chromium.launch();
  try {
    const queue = [...LANGS], failures = [];
    await Promise.all([0, 1, 2].map(async () => { for (let lang = queue.shift(); lang; lang = queue.shift()) { try { await check(browser, lang); } catch (e) { failures.push(lang + ': ' + e.message.split('\n').slice(0, 40).join('\n')); } } }));
    assert.deepEqual(failures, []);
  } finally { await browser.close(); }
});
