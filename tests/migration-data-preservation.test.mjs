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
  assert.deepEqual(after.slice(0, 4), ['0004_lead_product_catalog.sql', '0005_lead_heater_request.sql', '0006_lead_language_market.sql', '0007_lead_repeat.sql']);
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
