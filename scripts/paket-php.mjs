// Kendi sunucu (cPanel) kurulum paketi: node scripts/paket-php.mjs <çıktı klasörü>
// Çıktı: <klasör>/atolye (web klasörü), <klasör>/atolye-kapali (internete kapalı) ve BENI_OKU.txt. Cloudflare ve Node.js gerektirmez.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const hedef = process.argv[2] && path.resolve(process.argv[2]);
if (!hedef || existsSync(hedef)) { console.error(hedef ? 'Klasör zaten var: ' + hedef : 'Çıktı klasörü gerekli.'); process.exit(1); }
const web = path.join(hedef, 'atolye'), node = (...a) => execFileSync(process.execPath, a, { stdio: ['ignore', 'ignore', 'inherit'] });
mkdirSync(hedef, { recursive: true });
cpSync('frontend', web, { recursive: true, filter: f => !/[\\/](package\.json|_headers|admin-panel\.(js|css))$/.test(f) });
node('scripts/build-foreign.mjs', path.join(web, 'yd'));
for (const d of [web, path.join(web, 'yd')]) node('scripts/bundle-frontend.mjs', d);
for (const f of ['_headers', 'admin-panel.js', 'admin-panel.css']) rmSync(path.join(web, 'yd', f), { force: true });
cpSync('sunucu/acik', web, { recursive: true });
cpSync('sunucu/kapali', path.join(hedef, 'atolye-kapali'), { recursive: true, filter: f => !/[\\/](ayar\.php|veri)$/.test(f) });
for (const f of ['BENI_OKU.txt', 'SITEYE_ENTEGRASYON.txt']) cpSync('sunucu/' + f, path.join(hedef, f));
writeFileSync(path.join(hedef, 'SURUM.txt'), 'HijyenLab Tasarım Atölyesi · kendi sunucu · ' + new Date().toISOString().slice(0, 10) + ' · ' + execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8' }).trim() + '\n');
console.log('hazır:', hedef);
