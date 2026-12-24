// HijyenLab Tasarım Atölyesi: tek komutla kurulum. Adımlar BENI_OKU.txt dosyasındadır.
//   node kur.mjs --dene     bilgisayarda deneme (hesap gerekmez, hiçbir şey yayınlanmaz)
//   node kur.mjs --kontrol  ayarları ve paketi denetler (hiçbir şey yayınlanmaz)
//   node kur.mjs            Cloudflare'e kurar ya da günceller
//   node kur.mjs --anahtar  satış paneline aktarım anahtarını girer (ekranda görünmez)
//   node kur.mjs --canli    yayındaki atölyeyi denetler (yalnız okur)
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = path.dirname(fileURLToPath(import.meta.url));
process.chdir(kok);
const WRANGLER = 'wrangler@__WRANGLER__', AD = 'hijyenlab-atolye', GOC = 'uygulama/goc.json', AYAR = 'uygulama/server/wrangler.json';
const kip = process.argv[2] || '';
const dur = mesaj => { console.error('\nDURDU: ' + mesaj + '\n'); process.exit(1); };
const baslik = metin => console.log('\n== ' + metin);

if (Number(process.versions.node.split('.')[0]) < 22) dur('Node.js 22 veya üstü gerekli (https://nodejs.org, LTS). Kurulu sürüm: ' + process.version);
if (!['', '--dene', '--kontrol', '--anahtar', '--canli'].includes(kip)) dur('Bilinmeyen seçenek: ' + kip);

let ayar;
try { ayar = JSON.parse(readFileSync('ayarlar.json', 'utf8').replace(/^\uFEFF/, '')); }
catch (hata) { dur('ayarlar.json okunamadı (tırnak veya virgül eksik olabilir): ' + hata.message); }
const al = ad => String(ayar[ad] || '').trim();
const alan = al('alanAdi').toLowerCase(), yonetici = al('yoneticiEposta').toLowerCase(), aud = al('accessAud');
const takim = al('accessTakimAdresi').toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
const alici = al('bildirimAlici'), gonderen = al('bildirimGonderen'), hesap = al('cloudflareHesapKimligi');
const satis = al('satisPaneliAdresi').toLowerCase();
const EPOSTA = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i;

function ayarlariDenetle() {
  const eksik = [];
  if (alan && !/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(alan)) eksik.push('alanAdi: yalnız ad yazılır, örnek atolye.hijyenlab.com');
  if (!EPOSTA.test(yonetici)) eksik.push('yoneticiEposta: paneli açacak kişinin e-postası');
  if (!!takim !== !!aud) eksik.push('accessTakimAdresi ve accessAud birlikte doldurulur');
  if (takim && !/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(takim)) eksik.push('accessTakimAdresi: örnek hijyenlab.cloudflareaccess.com');
  if (aud && !/^[a-f0-9]{64}$/i.test(aud)) eksik.push('accessAud: 64 karakterlik "Application Audience (AUD) Tag"');
  if (!!alici !== !!gonderen) eksik.push('bildirimAlici ve bildirimGonderen birlikte doldurulur ya da ikisi de boş kalır');
  for (const [ad, deger] of [['bildirimAlici', alici], ['bildirimGonderen', gonderen]]) if (deger && !EPOSTA.test(deger)) eksik.push(ad + ': geçerli bir e-posta');
  if (satis && !/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(satis)) eksik.push('satisPaneliAdresi: yalnız ad yazılır, örnek panel.hijyenlab.com');
  if (hesap && !/^[a-f0-9]{32}$/i.test(hesap)) eksik.push('cloudflareHesapKimligi: 32 karakter');
  if (eksik.length) dur('ayarlar.json düzeltilmeli:\n  - ' + eksik.join('\n  - '));
}

// Windows'ta npx yalnız kabuk üzerinden çalışır; bağımsız değişkenler sabit ya da yukarıda denetlenmiştir.
function wrangler(args, goster = false) {
  const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', ...(hesap ? { CLOUDFLARE_ACCOUNT_ID: hesap } : {}) };
  const r = spawnSync('npx', ['--yes', WRANGLER, ...args], { encoding: 'utf8', env, shell: process.platform === 'win32', stdio: goster ? 'inherit' : ['ignore', 'pipe', 'pipe'] });
  return { code: r.status ?? 1, stdout: r.stdout || '', out: (r.stdout || '') + (r.stderr || '') };
}

function yaz(veritabani, yerel = false) {
  const w = JSON.parse(readFileSync('uygulama/server/wrangler.ornek.json', 'utf8'));
  w.name = AD;
  w.d1_databases = [{ binding: 'DB', database_name: AD, database_id: veritabani, migrations_dir: '../goc' }];
  w.workers_dev = !alan; w.routes = alan && !yerel ? [{ pattern: alan, custom_domain: true }] : [];
  w.send_email = alici && !yerel ? [{ name: 'NOTIFY_EMAIL', destination_address: alici }] : [];
  w.vars = { HOSTING: 'own-cloudflare', LEAD_COLLECTION_ENABLED: 'true', LEAD_RETENTION_DAYS: '365',
    ACCESS_TEAM_DOMAIN: takim, ACCESS_AUD: aud, ADMIN_USER_IDS: JSON.stringify([yonetici || 'deneme@example.com']),
    NOTIFY_TO: alici, NOTIFY_FROM: gonderen, SATIS_PANEL_URL: satis && !yerel ? 'https://' + satis : '', PANEL_URL: alan ? 'https://' + alan + '/admin' : '' };
  writeFileSync(AYAR, JSON.stringify(w, null, 2));
  writeFileSync(GOC, JSON.stringify({ name: AD, compatibility_date: w.compatibility_date, d1_databases: [{ ...w.d1_databases[0], migrations_dir: 'goc' }] }, null, 2));
}

const canli = adres => {
  for (const betik of ['smoke-live.mjs', 'admin-spoof-check.mjs']) {
    const r = spawnSync(process.execPath, ['uygulama/araclar/' + betik, adres], { stdio: 'inherit' });
    if (r.status) return false;
  }
  return true;
};

if (kip === '--canli') {
  const adres = process.argv[3] || (alan ? 'https://' + alan : '');
  if (!adres) dur('Adresi yazın: node kur.mjs --canli https://....workers.dev');
  process.exit(canli(adres) ? 0 : 1);
}

if (kip === '--anahtar') {
  baslik('Satış paneli anahtarı');
  console.log('Satış panelindeki ATOLYE_ANAHTARI değerinin aynısını yapıştırın (en az 32 karakter). Yazarken görünmez.');
  process.exit(wrangler(['secret', 'put', 'ATOLYE_ANAHTARI', '--name', AD], true).code);
}

if (kip === '--dene') {
  baslik('Bilgisayarda deneme'); yaz('00000000-0000-4000-8000-000000000001', true);
  const g = wrangler(['d1', 'migrations', 'apply', AD, '--local', '--config', GOC, '--persist-to', '.deneme']);
  if (g.code) dur('Deneme veritabanı hazırlanamadı.\n' + g.out);
  console.log('Birazdan açılacak adresler:\n  Türkçe:    http://127.0.0.1:8788/?lang=tr\n  Yurt dışı: http://127.0.0.1:8788/yd/?lang=en\nKapatmak için Ctrl+C.');
  process.exit(wrangler(['dev', '--config', AYAR, '--local', '--persist-to', '.deneme', '--ip', '127.0.0.1', '--port', '8788'], true).code);
}

ayarlariDenetle();
if (kip === '--kontrol') {
  baslik('Ayar ve paket denetimi'); yaz('00000000-0000-4000-8000-000000000001');
  const r = wrangler(['deploy', '--dry-run', '--config', AYAR]);
  if (r.code) dur('Paket denetimi geçmedi.\n' + r.out);
  console.log('TAMAM: ayarlar ve paket geçerli. Hiçbir şey yayınlanmadı.' + (aud ? '' : '\nNOT: accessAud boş; bu hâliyle atölye çalışır ama yönetim paneli kapalı kalır.'));
  process.exit(0);
}

baslik('1/5 Cloudflare girişi');
let kim = wrangler(['whoami']);
if (kim.code || /not authenticated/i.test(kim.out)) {
  console.log('Tarayıcıda Cloudflare giriş sayfası açılacak; "Allow" deyin.');
  if (wrangler(['login'], true).code) dur('Cloudflare girişi tamamlanmadı.');
  kim = wrangler(['whoami']);
  if (kim.code || /not authenticated/i.test(kim.out)) dur('Cloudflare girişi doğrulanamadı.');
}
console.log('Giriş tamam.');

baslik('2/5 Veritabanı');
const bul = () => {
  const r = wrangler(['d1', 'list', '--json']);
  if (r.code) dur('Veritabanları okunamadı. Birden çok hesabınız varsa ayarlar.json içine cloudflareHesapKimligi yazın.\n' + r.out);
  try { return JSON.parse(r.stdout.slice(r.stdout.indexOf('['))).find(d => d.name === AD)?.uuid; } catch { return dur('Veritabanı listesi anlaşılamadı.\n' + r.out); }
};
let kimlik = bul();
if (kimlik) console.log('Var olan veritabanı kullanılacak; kayıtlar korunur.');
else { const r = wrangler(['d1', 'create', AD]); if (r.code) dur('Veritabanı oluşturulamadı.\n' + r.out); kimlik = bul(); if (!kimlik) dur('Oluşturulan veritabanı bulunamadı; komutu yeniden çalıştırın.'); console.log('Oluşturuldu: ' + AD); }
yaz(kimlik);

baslik('3/5 Tablolar (önce geri dönüş noktası alınır)');
const { safeMigrate } = await import('./uygulama/araclar/d1-guvenli-goc.mjs');
try { safeMigrate({ db: AD, config: GOC, run: a => wrangler(a) }); } catch (hata) { dur(hata.message); }

baslik('4/5 Yayın');
if (wrangler(['deploy', '--config', AYAR], true).code) dur('Yayın tamamlanmadı; yukarıdaki satırlara bakın. Düzeltip aynı komutu yeniden çalıştırabilirsiniz.');

baslik('5/5 Canlı denetim');
if (!alan) { console.log('Yukarıda yazan https://….workers.dev adresiyle çalıştırın: node kur.mjs --canli <adres>'); process.exit(0); }
console.log('Yeni adresin açılması birkaç dakika sürebilir.');
if (!canli('https://' + alan)) dur('Canlı denetim geçmedi. Adres yeni açıldıysa 10 dakika sonra: node kur.mjs --canli');
console.log('\nKURULUM TAMAM: https://' + alan + (aud ? '' : '\nNOT: accessAud boş olduğu için yönetim paneli kapalı.') + (existsSync('BENI_OKU.txt') ? '\nSıradaki adım: BENI_OKU.txt, 6. adım.' : ''));
