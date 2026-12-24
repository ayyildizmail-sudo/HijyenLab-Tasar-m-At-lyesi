// Web yöneticisine giden tek kurulum paketini hazırlar: teslim edilecek klasör = <çıktı>/HijyenLab_Atolye_Kurulum.
// Önce HL_DEPLOY=cloudflare ile derlenmiş dist/ gerekir. Kullanım: node scripts/paket-yap.mjs <çıktı klasörü>
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const hedef = path.join(process.argv[2] || dur('Çıktı klasörü gerekli.'), 'HijyenLab_Atolye_Kurulum');
function dur(m) { console.error(m); process.exit(1); }
const ayar = JSON.parse(readFileSync('dist/server/wrangler.json', 'utf8'));
if (ayar.vars?.HOSTING !== 'own-cloudflare') dur('dist/ kendi Cloudflare ayarıyla derlenmemiş (HL_DEPLOY=cloudflare).');
if (existsSync(hedef)) dur('Klasör zaten var: ' + hedef);
mkdirSync(path.join(hedef, 'uygulama/araclar'), { recursive: true });
cpSync('dist/client', path.join(hedef, 'uygulama/client'), { recursive: true });
cpSync('dist/server', path.join(hedef, 'uygulama/server'), { recursive: true, filter: s => !/[\\/]\.(wrangler|vite)([\\/]|$)/.test(s) });
rmSync(path.join(hedef, 'uygulama/server/wrangler.json'));
// Hesaba bağlı değerler pakete girmez; kur.mjs bunları ayarlar.json'dan yazar.
for (const ad of ['vars', 'routes', 'send_email', 'd1_databases']) delete ayar[ad];
writeFileSync(path.join(hedef, 'uygulama/server/wrangler.ornek.json'), JSON.stringify(ayar, null, 2));
mkdirSync(path.join(hedef, 'uygulama/goc'));
for (const f of readdirSync('drizzle').filter(f => f.endsWith('.sql'))) cpSync('drizzle/' + f, path.join(hedef, 'uygulama/goc', f));
for (const f of ['smoke-live.mjs', 'admin-spoof-check.mjs', 'd1-guvenli-goc.mjs']) cpSync('scripts/' + f, path.join(hedef, 'uygulama/araclar', f));
const surum = JSON.parse(readFileSync('package-lock.json', 'utf8')).packages['node_modules/wrangler'].version;
for (const f of readdirSync('paket')) cpSync('paket/' + f, path.join(hedef, f));
writeFileSync(path.join(hedef, 'kur.mjs'), readFileSync('paket/kur.mjs', 'utf8').replace('__WRANGLER__', surum));
writeFileSync(path.join(hedef, 'SURUM.txt'), 'HijyenLab Tasarım Atölyesi · ' + new Date().toISOString().slice(0, 10) + ' · ' + execFileSync('git', ['rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8' }));
console.log('hazır:', hedef, '· wrangler', surum);
