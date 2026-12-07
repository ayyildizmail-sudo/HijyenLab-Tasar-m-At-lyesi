// Kendi Cloudflare hesabına yayın için yardımcı: veritabanı göçleri (drizzle/*.sql) için kökte
// wrangler.migrations.json yazar. Gizli bilgi içermez; yalnız D1 adı ve kimliği.
// Kullanım: HL_D1_DATABASE_ID=<uuid> [HL_D1_DATABASE_NAME=...] node scripts/cloudflare-config.mjs
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const id = process.env.HL_D1_DATABASE_ID || '';
if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) {
  console.error('HL_D1_DATABASE_ID eksik veya hatalı (D1 veritabanı kimliği, UUID biçiminde).');
  process.exit(1);
}
const name = process.env.HL_D1_DATABASE_NAME || 'hijyenlab-atolye';
const config = {
  name: process.env.HL_WORKER_NAME || 'hijyenlab-atolye',
  compatibility_date: '2026-01-01',
  d1_databases: [{ binding: 'DB', database_name: name, database_id: id, migrations_dir: 'drizzle' }],
};
const out = path.join(root, 'wrangler.migrations.json');
writeFileSync(out, JSON.stringify(config, null, 2) + '\n');
console.log('yazıldı:', path.relative(root, out), '· veritabanı:', name);
