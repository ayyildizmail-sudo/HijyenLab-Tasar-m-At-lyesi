// Uzak D1 veritabanına göç uygulamadan ÖNCE zorunlu yedek (madde 12, site sahibi kararı 12 Aralık 2026).
// Sıra:
//   1. Bekleyen göç var mı? Yoksa hiçbir şey yapılmaz.
//   2. Cloudflare D1 Time Travel geri dönüş noktası (bookmark) alınır. Alınamazsa göç UYGULANMAZ, betik hata verir.
//   3. --export <dosya> verildiyse tam dışa aktarma da alınır; dosya boşsa göç UYGULANMAZ.
//      (CI'da kullanılmaz: dışa aktarma kişisel veri içerir, GitHub'a yüklenmez. Elle göçte yerel diske alınır.)
//   4. Göçler uygulanır. Hata olursa geri dönüş komutu yazdırılır.
// Veri Cloudflare dışına çıkmaz (2. adım); geri dönüş: wrangler d1 time-travel restore <db> --bookmark <bookmark>.
// Kullanım: node scripts/d1-guvenli-goc.mjs <veritabanı-adı> [--config wrangler.migrations.json] [--export yedek.sql]
import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function parseBookmark(text) {
  try { const j = JSON.parse(text); if (j && typeof j.bookmark === 'string' && j.bookmark) return j.bookmark; } catch { /* düz metin */ }
  const m = /"?bookmark"?\s*[:=]\s*"?([0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{32})"?/i.exec(String(text || ''));
  return m ? m[1] : null;
}
export function noPending(text) { return /No migrations to apply/i.test(String(text || '')); }

function wranglerRunner(args) {
  const r = spawnSync('npx', ['wrangler', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return { code: r.status ?? 1, out: (r.stdout || '') + (r.stderr || '') };
}

export function safeMigrate({ db, config, exportPath, run = wranglerRunner, fileSize = p => statSync(p).size, log = console.log }) {
  if (!db) throw new Error('Veritabanı adı gerekli.');
  const cfg = config ? ['--config', config] : [];
  const list = run(['d1', 'migrations', 'list', db, '--remote', ...cfg]);
  if (list.code !== 0) throw new Error('Bekleyen göçler okunamadı; göç uygulanmadı.\n' + list.out);
  if (noPending(list.out)) { log('Bekleyen göç yok; yedek ve göç adımı atlandı.'); return { applied: false, bookmark: null }; }

  const info = run(['d1', 'time-travel', 'info', db, '--json', ...cfg]);
  const bookmark = info.code === 0 ? parseBookmark(info.out) : null;
  if (!bookmark) throw new Error('YEDEK ALINAMADI: Time Travel geri dönüş noktası okunamadı. Göç UYGULANMADI.\n' + info.out);
  log('Yedek (geri dönüş noktası) alındı: ' + bookmark + ' · zaman: ' + new Date().toISOString());
  log('Geri dönüş gerekirse: npx wrangler d1 time-travel restore ' + db + ' --bookmark ' + bookmark + (config ? ' --config ' + config : ''));

  if (exportPath) {
    const ex = run(['d1', 'export', db, '--remote', '--output', exportPath, ...cfg]);
    let size = 0; try { size = fileSize(exportPath); } catch { size = 0; }
    if (ex.code !== 0 || size <= 0) throw new Error('YEDEK ALINAMADI: dışa aktarma dosyası oluşmadı ya da boş. Göç UYGULANMADI.\n' + ex.out);
    log('Tam dışa aktarma alındı: ' + exportPath + ' (' + size + ' bayt). Kişisel veri içerir; depoya/sohbete koymayın.');
  }

  const apply = run(['d1', 'migrations', 'apply', db, '--remote', ...cfg]);
  if (apply.code !== 0) {
    throw new Error('GÖÇ HATASI. Yeni kodu yayına ALMAYIN. Geri dönüş: npx wrangler d1 time-travel restore ' + db + ' --bookmark ' + bookmark + (config ? ' --config ' + config : '') + '\n' + apply.out);
  }
  log(apply.out.trim());
  log('Göçler uygulandı. Yedek noktası: ' + bookmark);
  return { applied: true, bookmark };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const args = process.argv.slice(2);
  const opt = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
  const db = args.find((a, i) => !a.startsWith('--') && !['--config', '--export'].includes(args[i - 1]));
  try { safeMigrate({ db, config: opt('--config'), exportPath: opt('--export') }); }
  catch (error) { console.error(error.message); process.exit(1); }
}
