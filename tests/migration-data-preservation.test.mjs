// Canlı veritabanında 0000–0003 uygulanmış ve içinde kayıt varken 0004/0005 göçlerinin
// hiçbir talebi, durum geçmişini veya analitik kaydı kaybetmediğini sentetik verili bir kopyada doğrular.
// D1 yabancı anahtarları her zaman uyguladığı için foreign_keys=ON ile çalışır.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const dir = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'drizzle');
const files = fs.readdirSync(dir).filter(f => /^\d{4}_.*\.sql$/.test(f)).sort();
function apply(db, name) {
  for (const stmt of fs.readFileSync(path.join(dir, name), 'utf8').split('--> statement-breakpoint')) {
    if (stmt.replace(/--.*$/gm, '').trim()) db.exec(stmt);
  }
}
const snapshot = db => ({
  leads: db.prepare('SELECT id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash FROM leads ORDER BY id').all(),
  audit: db.prepare('SELECT * FROM lead_status_audit ORDER BY id').all(),
  events: db.prepare('SELECT * FROM lead_analytics_events ORDER BY event_id').all(),
  prefs: db.prepare('SELECT * FROM fragrance_preferences ORDER BY anonymous_id').all(),
});

test('0004 ve sonraki göçler mevcut talepleri, durum geçmişini ve analitiği korur', () => {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  const before = files.filter(f => f < '0004');
  const after = files.filter(f => f >= '0004');
  assert.deepEqual(after.slice(0, 5), ['0004_lead_product_catalog.sql', '0005_lead_heater_request.sql', '0006_lead_language_market.sql', '0007_lead_repeat.sql', '0008_lead_custom_fragrance.sql']);
  before.forEach(f => apply(db, f));

  const now = Date.UTC(2026, 10, 1), later = now + 90 * 864e5;
  const lead = db.prepare('INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  lead.run('a1', 'complete', 'printed', now, later, 'contacted', 1, 'BM12', 5200, 'flambau', '{"companyName":"Örnek"}', '{"background":"#ffffff"}', 'k1', 'lead-v1', 'h1');
  lead.run('a2', 'complete', 'unprinted', now + 1, later, 'new', 0, 'BM545', 10000, 'lemon', '{"companyName":"Örnek 2"}', null, 'k2', 'lead-v1', 'h2');
  lead.run('a3', 'contact_request', 'printed', now + 2, later, 'quote_sent', 2, null, null, null, '{"companyName":"Örnek 3"}', null, 'k3', 'lead-v1', 'h3');
  const audit = db.prepare('INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,?,?,?,?,?)');
  audit.run('a1', 'owner', now + 10, 'new', 'contacted', 0);
  audit.run('a3', 'owner', now + 11, 'new', 'contacted', 0);
  audit.run('a3', 'owner', now + 12, 'contacted', 'quote_sent', 1);
  db.prepare('INSERT INTO lead_analytics_events VALUES (?,?,?,?,?,?,?,?,?)').run('e1', 's1', 'visit', 'BM12', '2026-11-01', now, later, 'd1', 'lead-v1');
  db.prepare('INSERT INTO fragrance_preferences VALUES (?,?,?,?)').run('towels', 'anon1', 'green_tea', 1);
  const old = snapshot(db);

  after.forEach(f => apply(db, f));
  assert.deepEqual(snapshot(db), old, 'göçten sonra veriler birebir aynı olmalı');
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  assert.equal(db.prepare('SELECT COUNT(*) n FROM leads WHERE heater_quantity IS NOT NULL OR lang IS NOT NULL OR market_json IS NOT NULL').get().n, 0);
  assert.throws(() => db.prepare("UPDATE leads SET lang='xx' WHERE id='a1'").run(), /CHECK/);
  // 0007: eski kayıtlar tekrar sayılmaz; sütun yalnız 0/1 alır.
  assert.equal(db.prepare('SELECT COUNT(*) n FROM leads WHERE is_repeat != 0').get().n, 0);
  assert.throws(() => db.prepare("UPDATE leads SET is_repeat=2 WHERE id='a1'").run(), /CHECK/);
  db.prepare("UPDATE leads SET lang='en', market_json='{}' WHERE id='a2'").run();
  assert.equal(db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE '\\_\\_%' ESCAPE '\\'").get().n, 0, 'geçici tablo kalmamalı');

  // Yeni ürünler ve ısıtıcı sütunu çalışıyor, eski kısıtlar korunuyor.
  lead.run('a4', 'complete', 'printed', now + 3, later, 'new', 0, 'OSHIBORI', 2000, 'lemon', '{}', '{}', 'k4', 'lead-v1', 'h4');
  db.prepare('UPDATE leads SET heater_quantity=2 WHERE id=?').run('a1');
  assert.throws(() => db.prepare("INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity) VALUES ('a5','complete','printed',1,2,'new',0,'BM21',100,'lemon','{}','{}','k5','lead-v1','h5',1)").run(), /CHECK/);
  // Talep silinince geçmişi de silinir (yabancı anahtar yeni tabloya bağlı).
  db.prepare('DELETE FROM leads WHERE id=?').run('a3');
  assert.equal(db.prepare("SELECT COUNT(*) n FROM lead_status_audit WHERE lead_id='a3'").get().n, 0);
});

// 0008 tabloyu yeniden kurar: 0005–0007 sütunları (ısıtıcı, dil, pazar, tekrar) ve durum geçmişi birebir korunmalı.
test('0008 özel koku göçü sonraki sütunları ve durum geçmişini korur; kısıtlar çalışır', () => {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  files.filter(f => f < '0008').forEach(f => apply(db, f));
  const ins = db.prepare('INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity,lang,market_json,is_repeat) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  ins.run('b1', 'complete', 'printed', 1, 100, 'contacted', 1, 'BM12', 5200, 'lemon', '{}', '{}', 'k1', 'lead-v1', 'h1', 2, 'tr', null, 0);
  ins.run('b2', 'contact_request', 'printed', 2, 100, 'new', 0, 'BM12', 14400, null, '{}', null, 'e:x', 'lead-v1', 'h2', null, 'de', '{"country":"DE","cartons":36,"customFragrance":"Vanille"}', 1);
  db.prepare('INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,?,?,?,?,?)').run('b1', 'owner', 5, 'new', 'contacted', 0);
  const rows = () => db.prepare('SELECT id,kind,print_mode,status,revision,product_id,quantity,fragrance,heater_quantity,lang,market_json,is_repeat FROM leads ORDER BY id').all();
  const before = { leads: rows(), audit: db.prepare('SELECT * FROM lead_status_audit').all() };
  apply(db, '0008_lead_custom_fragrance.sql');
  assert.deepEqual({ leads: rows(), audit: db.prepare('SELECT * FROM lead_status_audit').all() }, before);
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  assert.equal(db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE '\\_\\_%' ESCAPE '\\'").get().n, 0, 'geçici tablo kalmamalı');
  assert.deepEqual(db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='leads' AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map(r => r.name), ['leads_created_idx', 'leads_expiry_idx', 'leads_phone_created_idx']);
  // Özel kokulu tam talep artık yazılabilir; eski kısıtlar korunur.
  const cf = db.prepare("INSERT INTO leads (id,kind,print_mode,created_at,expires_at,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,custom_fragrance) VALUES (?,'complete',?,1,2,'BM12',20000,?,'{}',?,'k','v','h',?)");
  cf.run('c1', 'printed', null, '{}', 'Lavanta');
  assert.throws(() => cf.run('c2', 'printed', null, '{}', null), /CHECK/, 'koku da özel koku da yoksa tam talep olmaz');
  assert.throws(() => cf.run('c3', 'printed', 'lemon', '{}', 'Lavanta'), /CHECK/);
  assert.throws(() => cf.run('c4', 'unprinted', null, null, 'Lavanta'), /CHECK/);
  assert.throws(() => cf.run('c5', 'printed', null, '{}', 'x'.repeat(61)), /CHECK/);
  assert.throws(() => db.prepare("UPDATE leads SET heater_quantity=1, product_id='BM21' WHERE id='b1'").run(), /CHECK/);
  assert.throws(() => db.prepare("UPDATE leads SET lang='xx' WHERE id='b1'").run(), /CHECK/);
  assert.throws(() => db.prepare("UPDATE leads SET is_repeat=5 WHERE id='b1'").run(), /CHECK/);
  db.prepare("DELETE FROM leads WHERE id='b1'").run();
  assert.equal(db.prepare("SELECT COUNT(*) n FROM lead_status_audit WHERE lead_id='b1'").get().n, 0, 'yabancı anahtar yeni tabloya bağlı');
});

// 0009 yalnız sütun ve indeks ekler: 0005–0008 sütunları, durum geçmişi ve analitik birebir korunur; eski kayıtlarda kod NULL.
test('0009 teklif kodu göçü mevcut talepleri ve geçmişi korur; kod biçimi ve indeks çalışır', () => {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  assert.ok(files.includes('0009_lead_quote_code.sql'));
  files.filter(f => f < '0009').forEach(f => apply(db, f));
  const ins = db.prepare('INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity,lang,market_json,is_repeat,custom_fragrance) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  ins.run('d1', 'complete', 'printed', 1, 100, 'quote_sent', 2, 'BM12', 20000, null, '{"companyName":"Örnek"}', '{"background":"#ffffff"}', 'k1', 'lead-v1', 'h1', 2, 'tr', null, 0, 'Lavanta');
  ins.run('d2', 'contact_request', 'printed', 2, 100, 'new', 0, 'BM12', 14400, null, '{}', null, 'e:x', 'lead-v1', 'h2', null, 'de', '{"country":"DE","cartons":36,"customFragrance":""}', 1, null);
  db.prepare('INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,?,?,?,?,?)').run('d1', 'owner', 5, 'new', 'contacted', 0);
  db.prepare('INSERT INTO lead_analytics_events VALUES (?,?,?,?,?,?,?,?,?)').run('e1', 's1', 'visit', 'BM12', '2026-11-01', 1, 100, 'd1', 'analytics-v1');
  const all = () => ({ leads: db.prepare('SELECT id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity,lang,market_json,is_repeat,custom_fragrance FROM leads ORDER BY id').all(), audit: db.prepare('SELECT * FROM lead_status_audit').all(), events: db.prepare('SELECT * FROM lead_analytics_events').all() });
  const before = all();
  apply(db, '0009_lead_quote_code.sql');
  assert.deepEqual(all(), before, 'göçten sonra veriler birebir aynı olmalı');
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  assert.equal(db.prepare('SELECT COUNT(*) n FROM leads WHERE quote_code IS NOT NULL OR quote_json IS NOT NULL').get().n, 0);
  assert.ok(db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='leads'").all().some(r => r.name === 'leads_quote_code_idx'));
  assert.match(db.prepare("EXPLAIN QUERY PLAN SELECT * FROM leads WHERE quote_code='HL-AB23CD'").all().map(r => r.detail).join(' '), /leads_quote_code_idx/);
  db.prepare("UPDATE leads SET quote_code='HL-AB23CD', quote_json='{\"totalKurus\":100,\"plateIncluded\":true}' WHERE id='d1'").run();
  for (const bad of ['HL-AB23C', 'HL-AB23CDE', 'hl-ab23cd', 'HL-AB1OCD', 'XX-AB23CD', 'HL-AB23C?']) assert.throws(() => db.prepare('UPDATE leads SET quote_code=? WHERE id=?').run(bad, 'd2'), /CHECK/, bad);
  assert.throws(() => db.prepare("UPDATE leads SET quote_json='nope' WHERE id='d2'").run(), /CHECK/);
  db.prepare("DELETE FROM leads WHERE id='d1'").run();
  assert.equal(db.prepare("SELECT COUNT(*) n FROM lead_status_audit WHERE lead_id='d1'").get().n, 0, 'yabancı anahtar korunur');
});

// 0010 tabloyu yeniden kurar: teklif kodu ve özel koku dahil bütün sütunlar, durum geçmişi ve analitik birebir korunur.
test('0010 baskısız Oshibori özel koku göçü verileri korur; diğer baskısız ürünlerde özel koku yazılamaz', () => {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  files.filter(f => f < '0010').forEach(f => apply(db, f));
  const ins = db.prepare('INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity,lang,market_json,is_repeat,custom_fragrance,quote_code,quote_json) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  ins.run('g1', 'complete', 'printed', 1, 100, 'quote_sent', 2, 'BM12', 20000, null, '{"companyName":"Örnek"}', '{}', 'k1', 'lead-v1', 'h1', 2, 'tr', null, 0, 'Lavanta', 'HL-AB23CD', '{"totalKurus":100,"plateIncluded":true}');
  ins.run('g2', 'contact_request', 'unprinted', 2, 100, 'new', 0, 'OSHIBORI', 9000, null, '{}', null, 'e:x', 'lead-v1', 'h2', null, 'de', '{"country":"DE","cartons":36,"customFragrance":"Vanille"}', 1, null, null, null);
  db.prepare('INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,?,?,?,?,?)').run('g1', 'owner', 5, 'new', 'contacted', 0);
  db.prepare('INSERT INTO lead_analytics_events VALUES (?,?,?,?,?,?,?,?,?)').run('e1', 's1', 'visit', 'BM12', '2026-11-01', 1, 100, 'g1', 'analytics-v1');
  const all = () => ['leads', 'lead_status_audit', 'lead_analytics_events'].map(t => db.prepare('SELECT * FROM ' + t).all());
  const names = () => db.prepare("SELECT name FROM sqlite_master WHERE name NOT LIKE 'sqlite%' ORDER BY name").all().map(r => r.name);
  const columns = () => db.prepare('PRAGMA table_info(leads)').all().map(c => c.name).sort();
  const before = all(), schema = names(), cols = columns();
  apply(db, '0010_lead_unprinted_custom_fragrance.sql');
  assert.deepEqual(all(), before); assert.deepEqual(names(), schema); assert.deepEqual(columns(), cols);
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  const add = (id, mode, product, fragrance, custom) => ins.run(id, product ? 'complete' : 'contact_request', mode, 1, 2, 'new', 0, product, 10000, fragrance, '{}', null, 'k', 'lead-v1', 'h', null, null, null, 0, custom, null, null);
  add('g3', 'unprinted', 'OSHIBORI', null, 'Nane');
  assert.throws(() => add('g4', 'unprinted', 'BM12', null, 'Nane'), /CHECK/);
  assert.throws(() => add('g5', 'unprinted', null, null, 'Nane'), /CHECK/);
  assert.throws(() => add('g6', 'unprinted', 'OSHIBORI', 'lemon', 'Nane'), /CHECK/);
  assert.throws(() => db.prepare("UPDATE leads SET quote_code='HL-AB1OCD' WHERE id='g1'").run(), /CHECK/);
  assert.throws(() => db.prepare("UPDATE leads SET quote_json='nope' WHERE id='g1'").run(), /CHECK/);
  db.prepare("DELETE FROM leads WHERE id='g1'").run();
  assert.equal(db.prepare('SELECT COUNT(*) n FROM lead_status_audit').get().n, 0, 'yabancı anahtar korunur');
});

// D1 (workerd) uzun LIKE/GLOB desenini "LIKE or GLOB pattern too complex" ile reddeder; Node SQLite reddetmez.
// 0009'un ilk sürümü yerel wrangler dev'de bu yüzden talep yazamadı. Göçlerdeki desenler kısa tutulur.
test('göçlerdeki GLOB/LIKE desenleri D1 sınırına takılmayacak kadar kısa', () => {
  for (const f of files) for (const m of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/\b(?:GLOB|LIKE)\s+'([^']*)'/gi)) assert.ok(m[1].length <= 30, f + ': ' + m[1]);
});
