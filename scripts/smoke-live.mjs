// Yayından sonra canlı adreste salt okunur kontrol (deploy.yml son adımı).
// Kullanım: node scripts/smoke-live.mjs https://atolye.hijyenlab.com
// Yalnız GET isteği atar; talep kaydetmez, veritabanına yazmaz, panel girişi denemez.
const origin = String(process.argv[2] || '').replace(/\/+$/, '');
// Test için yerel adres (http://127.0.0.1:port) de kabul edilir.
if (!/^https:\/\/[a-z0-9.-]+$/i.test(origin) && !/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) { console.error('Canlı adres https://alan.adı biçiminde verilmeli: ' + origin); process.exit(2); }

const failures = [];
const check = (name, ok, detail = '') => { console.log((ok ? 'OK   ' : 'FAIL ') + name + (ok || !detail ? '' : ' — ' + detail)); if (!ok) failures.push(name); };
const get = (path, init = {}) => fetch(origin + path, { redirect: 'manual', ...init, headers: { 'cache-control': 'no-cache', ...(init.headers || {}) } });

// Yeni sürüm birkaç saniyede yayılır; ana sayfa açılana kadar en çok ~2 dakika beklenir.
let home = null, html = '';
const tries = Number(process.env.HL_LIVE_TRIES || 12);
for (let i = 0; i < tries; i++) {
  try { home = await get('/'); html = await home.text(); if (home.ok && html.includes('unifiedUpload')) break; } catch (error) { html = String(error); }
  if (i < tries - 1) await new Promise(r => setTimeout(r, 10000));
}
check('GET / atölyeyi açar', !!home && home.ok && html.includes('unifiedUpload'), home ? 'durum ' + home.status : html.slice(0, 120));
if (home) {
  const csp = home.headers.get('content-security-policy') || '';
  check('CSP: yalnız kendi adresine bağlanır', /connect-src 'self'(;|$)/.test(csp), csp.slice(0, 120));
  check('CSP: yalnız hijyenlab.com içine gömülür', csp.includes("frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com"), csp.slice(0, 120));
  check('nosniff başlığı', /nosniff/.test(home.headers.get('x-content-type-options') || ''));
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]).filter(s => !/^https?:/.test(s));
  check('sayfada kendi betikleri var', scripts.length > 5, 'betik sayısı ' + scripts.length);
  for (const s of scripts.filter(s => /(^|\/)app\.js/.test(s))) { const r = await get('/' + s.replace(/^\.?\//, '')); check('GET ' + s, r.ok, 'durum ' + r.status); }
}
const caps = await get('/api/lead-capabilities');
check('talep alma açık', caps.ok && (await caps.json().catch(() => ({}))).leadEnabled === true, 'durum ' + caps.status);
const admin = await get('/api/admin/leads');
check('panel verisi girişsiz açılmaz', admin.status !== 200 && admin.status < 500, 'durum ' + admin.status);

console.log(failures.length ? '\nCANLI KONTROL BAŞARISIZ: ' + failures.join(', ') : '\nCANLI KONTROL TAMAM');
process.exit(failures.length ? 1 : 0);
