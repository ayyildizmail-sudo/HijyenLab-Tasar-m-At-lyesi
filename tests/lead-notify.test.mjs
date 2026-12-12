// Yeni talep e-posta bildirimi: yalnız yeni kayıtta bir kez gider, kişisel veri içermez,
// gönderim hatası ya da yavaşlığı talep kaydını bozmaz.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { handleLeadIngest } from '../server/lead-service.mjs';
import { notifyNewLead, notifyConfigured, summarize, buildRaw, PRODUCT_NAMES } from '../server/lead-notify.mjs';

const require = createRequire(import.meta.url);
const origin = 'https://atolye.example', now = 1800000000000;
const env = { ADMIN_USER_IDS: '["sahip@ornek.com"]', LEAD_COLLECTION_ENABLED: 'true', LEAD_RETENTION_DAYS: '30' };
const moderation = { adapter: { async assess({ revision, policyVersion }) { return { state: 'approved', revision, policyVersion }; } } };

function database() {
  const sql = new DatabaseSync(':memory:');
  for (const f of readdirSync(new URL('../drizzle/', import.meta.url)).filter(f => f.endsWith('.sql')).sort()) sql.exec(readFileSync(new URL('../drizzle/' + f, import.meta.url), 'utf8'));
  return {
    prepare(query) { return { query, args: [], bind(...a) { this.args = a; return this; }, async all() { return { success: true, results: sql.prepare(query).all(...this.args) }; } }; },
    async batch(statements) { sql.exec('BEGIN'); try { const r = statements.map(s => { const st = sql.prepare(s.query); if (/^SELECT/.test(s.query)) return { success: true, results: st.all(...s.args) }; const out = st.run(...s.args); return { success: true, results: [], meta: { changes: Number(out.changes) } }; }); sql.exec('COMMIT'); return r; } catch (e) { sql.exec('ROLLBACK'); throw e; } },
  };
}
const SECRET = { companyName: 'Gizli Otel AŞ', contactName: 'Gizli Kişi', phone: '+90 532 987 65 43', email: 'gizli@musteri.com', province: '', district: '' };
function lead(extra = {}) {
  return { requestId: randomUUID(), kind: 'complete', printMode: 'printed', consent: { accepted: true, version: 'lead-v1' }, productId: 'BM12', quantity: 10000, fragrance: 'lemon', contact: SECRET, design: { background: '#ffffff', frontInkColors: ['#000000'], frontText: 'Gizli Marka', frontFont: 'sans-serif', rearText: '', rearInkColor: '', qrEnabled: false, qrUrl: '' }, ...extra };
}
const req = body => new Request(origin + '/api/leads', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });

class FakeEmailMessage { constructor(from, to, raw) { this.from = from; this.to = to; this.raw = raw; } }
function mailEnv(send) { return { ...env, NOTIFY_EMAIL: { send }, NOTIFY_FROM: 'atolye@hijyenlab.com', NOTIFY_TO: 'sahip@ornek.com', PANEL_URL: 'https://atolye.hijyenlab.com/admin' }; }
const decode = raw => { const [head, body] = raw.split('\r\n\r\n'); const subject = Buffer.from(head.match(/Subject: =\?UTF-8\?B\?([^?]+)\?=/)[1], 'base64').toString('utf8'); return { head, subject, body: Buffer.from(body.replace(/\r\n/g, ''), 'base64').toString('utf8') }; };

test('ürün adları katalogla aynı', () => {
  globalThis.window = globalThis;
  const C = require('../frontend/product-catalog.js');
  for (const p of C.items) assert.equal(PRODUCT_NAMES[p.id], p.label, p.id);
});

test('yapılandırma yoksa ya da eksikse gönderim kapalı', async () => {
  assert.equal(notifyConfigured({}), false);
  assert.equal(notifyConfigured({ ...mailEnv(async () => {}), NOTIFY_TO: 'gecersiz' }), false);
  assert.equal(await notifyNewLead({}, lead(), 'x', now, { EmailMessage: FakeEmailMessage }), 'off');
  assert.equal(await notifyNewLead(mailEnv(async () => {}), lead(), 'x', now, {}), 'off');
});

test('yeni talepte bir kez e-posta gider; içerikte kişisel veri yok', async () => {
  const sent = [], e = mailEnv(async m => { sent.push(m); });
  const db = database(), body = lead({ heaterQuantity: 2 });
  const hooks = { onCreated: (v, id, t) => notifyNewLead(e, v, id, t, { EmailMessage: FakeEmailMessage }) };
  assert.equal((await handleLeadIngest(req(body), e, db, now, moderation, hooks)).status, 201);
  assert.equal((await handleLeadIngest(req(body), e, db, now, moderation, hooks)).status, 200, 'aynı talep tekrar gönderilir');
  assert.equal(sent.length, 1, 'tekrar gönderimde ikinci e-posta yok');
  const m = sent[0];
  assert.equal(m.from, 'atolye@hijyenlab.com'); assert.equal(m.to, 'sahip@ornek.com');
  const { head, subject, body: text } = decode(m.raw);
  assert.ok(/^[\x00-\x7f]*$/.test(head), 'başlıklar yalnız ASCII');
  assert.match(head, /^Message-ID: <.+@hijyenlab\.com>$/m);
  assert.match(subject, /Yeni teklif talebi · BM12 · 10\.000 adet/);
  assert.match(text, /25 × 30 cm Rulo Islak Havlu/); assert.match(text, /Adet: 10\.000/); assert.match(text, /Isıtıcı dolap: 2 adet/);
  assert.match(text, /https:\/\/atolye\.hijyenlab\.com\/admin/);
  for (const v of [...Object.values(SECRET), 'Gizli Marka', '987', 'Gizli'].filter(Boolean)) assert.ok(!(subject + text).includes(v), 'kişisel veri sızdı: ' + v);
});

test('yurt dışı talebi koli ve dil ile özetlenir', () => {
  const { subject, lines } = summarize({ productId: 'BM21', printMode: 'printed', quantity: 0, market: { lang: 'de', country: 'DE', cartons: 36, customFragrance: 'Vanille' } }, 'abcdef123456', now);
  assert.match(subject, /BM21 · 36 koli/);
  const text = lines.join('\n');
  assert.match(text, /dil DE · ülke DE/); assert.match(text, /Koli: 36/); assert.match(text, /Özel koku istendi/);
  assert.ok(!text.includes('Vanille'));
  assert.match(text, /Özel koku istendi \(en az 2 palet = 72 koli\)/);
  const oshibori = summarize({ productId: 'OSHIBORI', printMode: 'printed', quantity: 9000, market: { lang: 'en', country: 'GB', cartons: 36, customFragrance: 'Vanilla' } }, 'abcdef123456', now).lines.join('\n');
  assert.match(oshibori, /Özel koku istendi \(en az 1 palet = 36 koli\)/);
});

test('Türkiye özel koku alt sınırı e-postada ürüne göre yazılır (Oshibori 10.000, diğerleri 20.000)', () => {
  assert.ok(summarize(lead({ quantity: 20000, fragrance: null, customFragrance: 'X' }), 'x', now).lines.includes('Özel koku istendi (en az 20.000 adet)'));
  assert.ok(summarize(lead({ productId: 'OSHIBORI', quantity: 10000, fragrance: null, customFragrance: 'X' }), 'x', now).lines.includes('Özel koku istendi (en az 10.000 adet)'));
  // Teklif kodu kişisel veri değildir; yalnız sıkı biçimdeki kod e-postaya yazılır.
  assert.ok(summarize(lead({ quoteCode: 'HL-AB23CD' }), 'x', now).lines.includes('Teklif kodu: HL-AB23CD'));
  for (const bad of ['HL-AB1OCD', 'hl-ab23cd', 'HL-AB23CD\nBcc: x', null]) assert.ok(!summarize(lead({ quoteCode: bad }), 'x', now).lines.some(l => l.startsWith('Teklif kodu')));
});

test('gönderim hatası ya da yavaşlık talep kaydını bozmaz', async () => {
  for (const send of [async () => { throw new Error('eposta'); }, () => new Promise(() => {})]) {
    const e = mailEnv(send), db = database();
    let result;
    const hooks = { onCreated: async (v, id, t) => { result = await notifyNewLead(e, v, id, t, { EmailMessage: FakeEmailMessage, timeoutMs: 50 }); } };
    assert.equal((await handleLeadIngest(req(lead()), e, db, now, moderation, hooks)).status, 201);
    assert.equal(result, 'failed');
  }
  const db = database();
  assert.equal((await handleLeadIngest(req(lead()), env, db, now, moderation, { onCreated: () => { throw new Error('x'); } })).status, 201);
});

test('MIME başlıkları satır sonu enjeksiyonuna kapalı (adresler doğrulanmış)', () => {
  assert.equal(notifyConfigured({ ...mailEnv(async () => {}), NOTIFY_FROM: 'a@b.com\r\nBcc: x@y.com' }), false);
  const raw = buildRaw({ from: 'atolye@hijyenlab.com', to: 'sahip@ornek.com', subject: 'Konu\r\nBcc: x@y.com', lines: ['a'], panelUrl: '', id: 'i', now });
  assert.ok(!/^Bcc:/m.test(raw));
});

// Denetim Y1: aynı telefondan 24 saatte 3'ten fazla gelen talep reddedilmez, "tekrar" olarak kaydedilir
// ve bildirim e-postası göndermez (spam'i önler). Gerçek route ile aynı hook kurgusu kullanılır.
test('tekrar talep kaydedilir ama e-posta göndermez', async () => {
  const sent = [], e = mailEnv(async m => { sent.push(m); }), db = database();
  const hooks = { onCreated: (v, id, t, meta) => notifyNewLead(e, v, id, t, { EmailMessage: FakeEmailMessage, repeat: meta?.repeat === true }) };
  for (let i = 0; i < 5; i++) assert.equal((await handleLeadIngest(req(lead()), e, db, now + i, moderation, hooks)).status, 201, (i + 1) + '. talep kaydedilmeli');
  assert.equal(sent.length, 3, 'yalnız ilk üç talep için e-posta');
  assert.equal(await notifyNewLead(e, lead(), 'x', now, { EmailMessage: FakeEmailMessage, repeat: true }), 'repeat');
  assert.equal(sent.length, 3);
});

test('route tekrar işaretini bildirime iletir', () => {
  const route = readFileSync(new URL('../app/api/leads/route.ts', import.meta.url), 'utf8');
  assert.match(route, /repeat: meta\?\.repeat === true/);
});

// Denetim Y3: Türkiye özel koku talebinde e-postada yalnız "Özel koku istendi" yazar, koku adı yazmaz.
test('Türkiye özel koku talebi e-postada adı olmadan özetlenir', async () => {
  const sent = [], e = mailEnv(async m => { sent.push(m); }), db = database();
  const body = lead({ quantity: 20000, fragrance: null, customFragrance: 'Gizli Lavanta Kokusu' });
  const hooks = { onCreated: (v, id, t, meta) => notifyNewLead(e, v, id, t, { EmailMessage: FakeEmailMessage, repeat: meta?.repeat === true }) };
  assert.equal((await handleLeadIngest(req(body), e, db, now, moderation, hooks)).status, 201);
  const { subject, body: text } = decode(sent[0].raw);
  assert.match(text, /Özel koku istendi/); assert.match(text, /Adet: 20\.000/);
  assert.ok(!(subject + text).includes('Lavanta'), 'koku adı e-postaya yazılmamalı');
  assert.ok(!summarize(lead(), 'x', now).lines.includes('Özel koku istendi'));
});

// Denetim Y4: görselsiz (renk beyanı) talep e-postada beyan türüyle özetlenir; kişisel veri yine yok.
test('görselsiz renk beyanı talebi özetlenir', () => {
  const { lines } = summarize(lead({ design: { source: 'declared', ground: 'colored', inkCount: 2 } }), 'abcdef12', now);
  assert.ok(lines.includes('Tasarım: Görsel yok · müşteri renk beyanı (renkli zemin, 2 renk)'));
  assert.ok(!summarize(lead(), 'x', now).lines.some(l => l.includes('renk beyanı')));
  for (const v of Object.values(SECRET).filter(Boolean)) assert.ok(!lines.join('\n').includes(v));
});
