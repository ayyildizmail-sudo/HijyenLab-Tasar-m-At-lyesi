// Türkiye dışından açılan ana sayfa TL fiyatı göstermez (server/market-page.mjs → frontend/i18n/i18n.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { MARKET_META, isMainPage, marketPage, visitorCountry } from '../server/market-page.mjs';
const html = fs.readFileSync('frontend/index.html', 'utf8');
const req = (country, { path = '/?lang=tr', headers = {}, method = 'GET' } = {}) => Object.defineProperty(new Request('https://atolye.example' + path, { headers, method }), 'cf', { value: country === undefined ? undefined : { country } });
const assets = seen => ({ fetch: async r => { seen?.push(r); return r.headers.get('if-none-match') === '"e"' ? new Response(null, { status: 304 }) : new Response(r.method === 'HEAD' ? null : html, { headers: { 'content-type': 'text/html; charset=utf-8', etag: '"e"', 'cache-control': 'public, max-age=0, must-revalidate', 'content-security-policy': "frame-ancestors 'self'" } }); } });
test('yurt dışında işaret eklenir, güvenlik başlığı kalır, ülke yanıta yazılmaz', async () => {
  const r = await marketPage(req('DE'), assets()), body = await r.text();
  assert.equal(body, html.replace('<head>', '<head>' + MARKET_META));
  assert.ok(body.indexOf(MARKET_META) < body.indexOf('i18n/i18n.js'), 'işaret dil betiğinden önce');
  assert.equal(r.headers.get('content-security-policy'), "frame-ancestors 'self'"); assert.equal(r.headers.get('etag'), null); assert.equal(r.headers.get('cache-control'), 'private, no-cache');
  assert.ok(![...r.headers.values()].includes('DE'));
  const head = await marketPage(req('DE', { method: 'HEAD' }), assets()); assert.equal(head.status, 200); assert.equal(head.headers.get('etag'), null);
});
test('Türkiye ve bilinmeyen ülkede sayfa aynen kalır', async () => {
  for (const c of ['TR', undefined, '', 'XX', 'T1', null]) { const r = await marketPage(req(c), assets()); assert.equal(await r.text(), html, String(c)); assert.equal(r.headers.get('etag'), '"e"'); }
});
test('tarayıcıda saklı fiyatlı sayfa yurt dışında geri açılmaz', async () => {
  const headers = { 'if-none-match': '"e"' };
  assert.equal((await marketPage(req('TR', { headers }), assets())).status, 304);
  const r = await marketPage(req('FR', { headers }), assets()); assert.equal(r.status, 200); assert.ok((await r.text()).includes(MARKET_META));
});
test('ülke canlıda Cloudflare bilgisinden, bilgisayarda denemede yalnız elle verilen başlıktan okunur', () => {
  assert.equal(visitorCountry(req('DE', { headers: { 'cf-ipcountry': 'TR' } })), 'DE', 'ziyaretçi başlıkla değiştiremez');
  const local = h => Object.defineProperty(new Request('http://127.0.0.1:8788/', { headers: h }), 'cf', { value: { country: 'US' } });
  assert.equal(visitorCountry(local({})), null); assert.equal(visitorCountry(local({ 'cf-ipcountry': 'DE' })), 'DE');
});
test('yalnız ana sayfa etkilenir', () => {
  assert.ok(isMainPage(req('DE'))); assert.ok(isMainPage(req('DE', { path: '/index.html' })));
  for (const path of ['/yd/', '/app.js', '/admin', '/api/leads']) assert.ok(!isMainPage(req('DE', { path })), path);
  assert.ok(!isMainPage(req('DE', { method: 'POST' })));
  assert.match(fs.readFileSync('vite.config.ts', 'utf8'), /run_worker_first: \["\/", "\/index\.html"\]/);
});
test('işaretli Türkçe sayfa fiyatsız akıştadır; adresle geri alınamaz', () => {
  const run = (search, meta, zone) => { const Intl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: zone }) }) }, document = { querySelector: s => meta && s.includes('hl-market') ? { content: meta === true ? 'abroad' : meta } : null, documentElement: { dataset: {}, classList: { add() {} } } }; const c = { document, location: { search }, navigator: { language: 'tr-TR' }, Intl, URLSearchParams }; c.window = c; vm.runInNewContext(fs.readFileSync('frontend/i18n/i18n.js', 'utf8'), c); return c.HLI18n; };
  for (const s of ['?lang=tr', '?lang=tr&teslim=turkiye', '']) { const I = run(s, true); assert.equal(I.lang, 'tr'); assert.equal(I.abroad, true, s); assert.equal(I.marketAbroad, true); }
  assert.equal(run('?lang=tr', false).abroad, false);
  // Kendi sunucuda ülke bilinmiyorsa tarayıcının saat dilimi: Türkiye, UTC ya da okunamayan saat diliminde fiyat görünür.
  for (const z of ['Europe/Istanbul', 'Asia/Istanbul', 'Turkey', 'UTC', 'Etc/UTC', 'Etc/GMT-3', '', undefined]) assert.equal(run('?lang=tr', 'saat-dilimi', z).marketAbroad, false, String(z));
  for (const z of ['Europe/Berlin', 'America/New_York', 'Asia/Dubai', 'America/Argentina/Buenos_Aires', 'Australia/Sydney']) assert.equal(run('?lang=tr', 'saat-dilimi', z).marketAbroad, true, z);
  assert.equal(run('?lang=tr', false, 'Europe/Berlin').marketAbroad, false, 'işaret yoksa saat dilimine bakılmaz');
});
