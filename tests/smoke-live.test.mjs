// Madde 17: yayından sonra canlı kontrol betiği — sağlam sunucuda geçer, eksik başlık veya açık panelde düşer; yalnız GET atar.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const CSP = "default-src 'self'; connect-src 'self'; frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com";
const page = '<html><body><input id="unifiedUpload">' + ['a', 'b', 'c', 'd', 'e', 'app'].map(n => `<script src="${n}.js?v=1"></script>`).join('') + '</body></html>';
async function serve(opts = {}) {
  const methods = [];
  const server = http.createServer((req, res) => {
    methods.push(req.method);
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/') { res.writeHead(200, { 'content-type': 'text/html', 'content-security-policy': opts.csp ?? CSP, 'x-content-type-options': 'nosniff' }); res.end(page); return; }
    if (u.pathname === '/api/lead-capabilities') { res.writeHead(200, { 'content-type': 'application/json' }); res.end('{"leadEnabled":true}'); return; }
    if (u.pathname === '/api/admin/leads') { res.writeHead(opts.adminOpen ? 200 : 401); res.end('{}'); return; }
    if (/\.js$/.test(u.pathname)) { res.writeHead(200); res.end(''); return; }
    res.writeHead(404); res.end();
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return { url: 'http://127.0.0.1:' + server.address().port, methods, close: () => server.close() };
}
const runAsync = url => new Promise(resolve => { import('node:child_process').then(({ execFile }) => execFile(process.execPath, ['scripts/smoke-live.mjs', url], { env: { ...process.env, HL_LIVE_TRIES: '1' } }, (e, out) => resolve({ status: e ? e.code : 0, out }))); });

test('sağlam canlı adres: geçer ve yalnız GET atar', async () => {
  const s = await serve();
  try { const r = await runAsync(s.url); assert.equal(r.status, 0, r.out); assert.match(r.out, /CANLI KONTROL TAMAM/); assert.ok(s.methods.length > 3 && s.methods.every(m => m === 'GET'), s.methods.join(',')); }
  finally { s.close(); }
});
test('CSP gevşemişse veya panel girişsiz açılıyorsa düşer', async () => {
  for (const opts of [{ csp: "connect-src *; frame-ancestors *" }, { adminOpen: true }]) {
    const s = await serve(opts);
    try { const r = await runAsync(s.url); assert.equal(r.status, 1, JSON.stringify(opts)); assert.match(r.out, /CANLI KONTROL BAŞARISIZ/); }
    finally { s.close(); }
  }
});
test('geçersiz adres reddedilir', () => {
  assert.equal(spawnSync(process.execPath, ['scripts/smoke-live.mjs', 'http://ornek.com'], { encoding: 'utf8' }).status, 2);
});
test('deploy.yml: yalnız main dalından; yayından sonra canlı kontrol koşar', () => {
  const yml = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
  assert.match(yml, /if: \$\{\{ github\.ref == 'refs\/heads\/main' && inputs\.onay == 'YAYINLA' \}\}/);
  const live = yml.indexOf('name: Canlı kontrol'), pub = yml.indexOf('name: Yayın');
  assert.ok(live > pub && pub > 0, 'canlı kontrol yayından sonra');
  const step = yml.slice(live);
  assert.match(step, /node scripts\/smoke-live\.mjs/);
  assert.ok(!step.includes('CLOUDFLARE_API_TOKEN'), 'canlı kontrol anahtar görmez');
});
