// Canlı izleme e-postası: günlük "hiç talep yok" / "veritabanına ulaşılamadı" kontrolü ve
// /api/leads sunucu hatasında saatte en çok bir uyarı. Kişisel veri e-postaya girmez.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { handleLeadIngest, resetIpLimit } from '../server/lead-service.mjs';
import { dailyLeadCheck, watchLeadResponse, resetFailureAlertMemory, DAILY_CRON, HOUR_MS, DAY_MS } from '../server/lead-monitor.mjs';

const origin = 'https://atolye.example', now = 1800000000000;
const env = { ADMIN_USER_IDS: '["sahip@ornek.com"]', LEAD_COLLECTION_ENABLED: 'true', LEAD_RETENTION_DAYS: '30' };
const moderation = { adapter: { async assess({ revision, policyVersion }) { return { state: 'approved', revision, policyVersion }; } } };
class FakeEmailMessage { constructor(from, to, raw) { this.from = from; this.to = to; this.raw = raw; } }
function mailEnv(send, extra = {}) { return { ...env, NOTIFY_EMAIL: { send }, NOTIFY_FROM: 'atolye@bildirim.hijyenlab.com', NOTIFY_TO: 'sahip@ornek.com', PANEL_URL: 'https://atolye.hijyenlab.com/admin', ...extra }; }
const decode = raw => { const [head, body] = raw.split('\r\n\r\n'); const subject = Buffer.from(head.match(/Subject: =\?UTF-8\?B\?([^?]+)\?=/)[1], 'base64').toString('utf8'); return { head, subject, body: Buffer.from(body.replace(/\r\n/g, ''), 'base64').toString('utf8') }; };

function database() {
  const sql = new DatabaseSync(':memory:');
  for (const f of readdirSync(new URL('../drizzle/', import.meta.url)).filter(f => f.endsWith('.sql')).sort()) sql.exec(readFileSync(new URL('../drizzle/' + f, import.meta.url), 'utf8'));
  return {
    sql,
    prepare(query) { return { query, args: [], bind(...a) { this.args = a; return this; }, async all() { return { success: true, results: sql.prepare(query).all(...this.args) }; } }; },
    async batch(statements) { sql.exec('BEGIN'); try { const r = statements.map(s => { const st = sql.prepare(s.query); if (/^SELECT/.test(s.query)) return { success: true, results: st.all(...s.args) }; const out = st.run(...s.args); return { success: true, results: [], meta: { changes: Number(out.changes) } }; }); sql.exec('COMMIT'); return r; } catch (e) { sql.exec('ROLLBACK'); throw e; } },
  };
}
const brokenDb = { prepare() { throw new Error('D1_ERROR: no such table: leads'); }, async batch() { throw new Error('D1_ERROR: write failed'); } };
const SECRET = { companyName: 'Gizli Otel AŞ', contactName: 'Gizli Kişi', phone: '+90 532 987 65 43', email: 'gizli@musteri.com', province: '', district: '' };
function lead(extra = {}) {
  return { requestId: randomUUID(), kind: 'complete', printMode: 'printed', consent: { accepted: true, version: 'lead-v1' }, productId: 'BM12', quantity: 10000, fragrance: 'lemon', contact: SECRET, design: { background: '#ffffff', frontInkColors: ['#000000'], frontText: 'Gizli Marka', frontFont: 'sans-serif', rearText: '', rearInkColor: '', qrEnabled: false, qrUrl: '' }, ...extra };
}
const req = (body, ip) => new Request(origin + '/api/leads', { method: 'POST', headers: { origin, 'content-type': 'application/json', ...(ip ? { 'cf-connecting-ip': ip } : {}) }, body: JSON.stringify(body) });
function assertNoPersonalData(text) {
  for (const v of ['Gizli', 'gizli@musteri.com', '532', '987 65 43', 'Otel']) assert.ok(!text.includes(v), 'e-postada kişisel veri: ' + v);
}
// caches.default benzeri, TTL'yi Cache-Control max-age'den okuyan sahte önbellek.
function fakeCache(clock) {
  const store = new Map();
  return {
    store,
    async match(key) { const e = store.get(String(key)); return e && clock() < e.until ? new Response(e.body) : undefined; },
    async put(key, res) { const age = Number(/max-age=(\d+)/.exec(res.headers.get('Cache-Control') || '')?.[1] || 0); store.set(String(key), { body: await res.text(), until: clock() + age * 1000 }); },
  };
}

test('günlük kontrol saati Türkiye 18:07 = UTC 15:07; derleme yapılandırmasında aynı cron var', () => {
  assert.equal(DAILY_CRON, '7 15 * * *');
  const vite = readFileSync(new URL('../vite.config.ts', import.meta.url), 'utf8');
  assert.match(vite, /triggers: \{ crons: \["7 15 \* \* \*"\] \}/);
  const worker = readFileSync(new URL('../worker/index.ts', import.meta.url), 'utf8');
  assert.match(worker, /scheduled\(controller/);
  assert.match(worker, /ctx\.waitUntil\(\s*dailyLeadCheck\(/);
});

test('0 talep → "bugün hiç teklif talebi gelmedi" e-postası; kişisel veri yok', async () => {
  const sent = [], db = database();
  // 2 gün önceki eski talep: son 24 saate sayılmaz, yalnız "Son talep" saati olarak yazılır.
  assert.equal((await handleLeadIngest(req(lead()), env, db, now - 2 * DAY_MS, moderation)).status, 201);
  const result = await dailyLeadCheck(mailEnv(async m => { sent.push(m); }), now, { EmailMessage: FakeEmailMessage, db });
  assert.deepEqual(result, { state: 'no_leads', mail: 'sent' });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'sahip@ornek.com');
  const { head, subject, body } = decode(sent[0].raw);
  assert.ok(/^[\x00-\x7f]*$/.test(head), 'başlıklar yalnız ASCII');
  assert.equal(subject, 'Atölye izleme · Bugün hiç teklif talebi gelmedi');
  assert.match(body, /Bugün hiç teklif talebi gelmedi — site ve form çalışıyor mu kontrol edin\./);
  assert.match(body, /Son 24 saatteki teklif talebi: 0/);
  assert.match(body, /Son talep: \d/);
  assert.match(body, /https:\/\/atolye\.hijyenlab\.com\/admin/);
  assertNoPersonalData(body);
});

test('hiç kayıt yoksa "kayıtlı talep yok" yazar', async () => {
  const sent = [];
  const r = await dailyLeadCheck(mailEnv(async m => { sent.push(m); }), now, { EmailMessage: FakeEmailMessage, db: database() });
  assert.equal(r.state, 'no_leads');
  assert.match(decode(sent[0].raw).body, /Son talep: kayıtlı talep yok/);
});

test('son 24 saatte talep varsa e-posta gitmez', async () => {
  const sent = [], db = database();
  assert.equal((await handleLeadIngest(req(lead()), env, db, now - HOUR_MS, moderation)).status, 201);
  const r = await dailyLeadCheck(mailEnv(async m => { sent.push(m); }), now, { EmailMessage: FakeEmailMessage, db });
  assert.deepEqual(r, { state: 'ok', count: 1 });
  assert.equal(sent.length, 0);
});

test('veritabanı hatası → "veritabanına ulaşılamadı" e-postası (hata metni e-postaya girmez)', async () => {
  for (const db of [brokenDb, undefined, { prepare: () => ({ bind() { return this; }, async all() { return { success: false }; } }) }]) {
    const sent = [];
    const r = await dailyLeadCheck(mailEnv(async m => { sent.push(m); }, { DB: undefined }), now, { EmailMessage: FakeEmailMessage, db });
    assert.deepEqual(r, { state: 'db_unreachable', mail: 'sent' });
    const { subject, body } = decode(sent[0].raw);
    assert.equal(subject, 'Atölye izleme · Veritabanına ulaşılamadı');
    assert.match(body, /veritabanına ulaşılamadı/);
    assert.ok(!body.includes('D1_ERROR'));
  }
});

test('bildirim yapılandırılmamışsa ya da talep toplama kapalıysa sessizce atlanır; gönderim hatası çökertmez', async () => {
  assert.deepEqual(await dailyLeadCheck({ ...env }, now, { EmailMessage: FakeEmailMessage, db: brokenDb }), { state: 'off' });
  assert.deepEqual(await dailyLeadCheck(mailEnv(async () => {}), now, { db: brokenDb }), { state: 'off' }, 'EmailMessage yoksa kapalı');
  assert.deepEqual(await dailyLeadCheck(mailEnv(async () => { throw new Error('x'); }, { LEAD_COLLECTION_ENABLED: 'false' }), now, { EmailMessage: FakeEmailMessage, db: database() }), { state: 'disabled' });
  assert.deepEqual(await dailyLeadCheck(mailEnv(async () => { throw new Error('send'); }), now, { EmailMessage: FakeEmailMessage, db: database() }), { state: 'no_leads', mail: 'failed' });
  assert.deepEqual(await dailyLeadCheck(mailEnv(() => new Promise(() => {})), now, { EmailMessage: FakeEmailMessage, db: database(), timeoutMs: 20 }), { state: 'no_leads', mail: 'failed' });
});

test('/api/leads D1 yazma hatası (503) → uyarı e-postası; saatte en çok 1', async () => {
  resetFailureAlertMemory(); resetIpLimit();
  let clock = now; const cache = fakeCache(() => clock), sent = [], e = mailEnv(async m => { sent.push(m); });
  const fail = async t => { const request = req(lead()); const res = await handleLeadIngest(request, e, brokenDb, t, moderation); assert.equal(res.status, 503); return watchLeadResponse(request, res, e, t, { EmailMessage: FakeEmailMessage, cache }); };
  assert.equal(await fail(clock), 'sent');
  const { subject, body } = decode(sent[0].raw);
  assert.equal(subject, 'Atölye izleme · Teklif talebi kaydedilemedi');
  assert.match(body, /HTTP 503 \(service_unavailable\)/);
  assertNoPersonalData(body);
  clock += 10 * 60 * 1000; assert.equal(await fail(clock), 'throttled');
  // Başka bir worker örneği (bellek boş) aynı veri merkezinde Cache API işaretini görür.
  resetFailureAlertMemory(); clock += 10 * 60 * 1000; assert.equal(await fail(clock), 'throttled', 'önbellek işareti saatlik sınırı korur');
  assert.equal(sent.length, 1);
  clock = now + HOUR_MS + 1000; assert.equal(await fail(clock), 'sent', 'bir saat sonra yeni uyarı');
  assert.equal(sent.length, 2);
  resetFailureAlertMemory(); resetIpLimit();
});

test('önbellek yoksa (workers.dev, yerel) bellek sınırı yine saatte 1 uygular', async () => {
  resetFailureAlertMemory();
  const sent = [], e = mailEnv(async m => { sent.push(m); }), res = () => new Response('{"error":"service_unavailable"}', { status: 503 });
  const throwingCache = { async match() { throw new Error('no cache'); }, async put() { throw new Error('no cache'); } };
  assert.equal(await watchLeadResponse(req(lead()), res(), e, now, { EmailMessage: FakeEmailMessage }), 'sent');
  assert.equal(await watchLeadResponse(req(lead()), res(), e, now + 60000, { EmailMessage: FakeEmailMessage, cache: throwingCache }), 'throttled');
  assert.equal(sent.length, 1);
  resetFailureAlertMemory();
});

test('429, doğrulama hataları, talep toplama kapalı ve başarılı yanıtlar uyarı göndermez', async () => {
  resetFailureAlertMemory(); resetIpLimit();
  const sent = [], e = mailEnv(async m => { sent.push(m); }), db = database();
  const check = async (request, res) => watchLeadResponse(request, res, e, now, { EmailMessage: FakeEmailMessage, cache: fakeCache(() => now) });
  let r = req(lead()); assert.equal(await check(r, await handleLeadIngest(r, e, db, now, moderation)), 'ignored', '201');
  r = req({ bozuk: true }); let res = await handleLeadIngest(r, e, db, now, moderation); assert.equal(res.status, 400); assert.equal(await check(r, res), 'ignored');
  for (let i = 0; i < 6; i++) { r = req(lead(), '203.0.113.9'); res = await handleLeadIngest(r, e, db, now, moderation); }
  assert.equal(res.status, 429); assert.equal(await check(r, res), 'ignored');
  const off = { ...e, LEAD_COLLECTION_ENABLED: 'false' };
  r = req(lead()); res = await handleLeadIngest(r, off, db, now, moderation); assert.equal(res.status, 503);
  assert.equal(await watchLeadResponse(r, res, off, now, { EmailMessage: FakeEmailMessage }), 'ignored', 'collection_disabled bilinçli ayar');
  assert.equal(await check(new Request(origin + '/api/leads'), new Response('{}', { status: 500 })), 'ignored', 'GET');
  assert.equal(sent.length, 0);
  resetIpLimit();
});

test('hata uyarısı: bildirim kapalıysa sessiz; gönderim hatası yutulur; istisna (yanıtsız) da uyarılır', async () => {
  resetFailureAlertMemory();
  const res = () => new Response('{"error":"service_unavailable"}', { status: 503 });
  assert.equal(await watchLeadResponse(req(lead()), res(), { ...env }, now, { EmailMessage: FakeEmailMessage }), 'off');
  assert.equal(await watchLeadResponse(req(lead()), res(), mailEnv(async () => { throw new Error('x'); }), now, { EmailMessage: FakeEmailMessage }), 'failed');
  resetFailureAlertMemory();
  const sent = [];
  assert.equal(await watchLeadResponse(req(lead()), null, mailEnv(async m => { sent.push(m); }), now, { EmailMessage: FakeEmailMessage }), 'sent');
  assert.match(decode(sent[0].raw).body, /HTTP 500 \(exception\)/);
  resetFailureAlertMemory();
});

test('route izlemeyi waitUntil ile arka planda çalıştırır ve yanıtı değiştirmez', () => {
  const route = readFileSync(new URL('../app/api/leads/route.ts', import.meta.url), 'utf8');
  assert.match(route, /workers\.waitUntil\(job\)/);
  assert.match(route, /if \(response\.status >= 500\) watch\(request, response\);\s*return response;/);
  const service = readFileSync(new URL('../server/lead-service.mjs', import.meta.url), 'utf8');
  assert.ok(!service.includes('lead-monitor'), 'lead-service.mjs değişmeden kalır');
});
