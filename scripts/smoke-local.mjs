// Local smoke test of the built Worker: fresh local D1 with every migration, then the real pages and API routes.
// Needs a prior build (dist/server). Never touches a remote database.
//   node scripts/prepare-legacy-frontend.mjs --preview-only && node scripts/run-framework.mjs build && node scripts/smoke-local.mjs
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const state = mkdtempSync(path.join(tmpdir(), 'hijyenlab-d1-'));
const wrangler = ['--import', './scripts/sites-env.mjs', './node_modules/wrangler/bin/wrangler.js'];
const port = 8700 + Math.floor(Math.random() * 200);
const origin = 'http://127.0.0.1:' + port;
const failures = [];
const check = (label, ok, detail = '') => { console.log((ok ? 'PASS ' : 'FAIL ') + label + (detail ? ' — ' + detail : '')); if (!ok) failures.push(label); };

for (const file of readdirSync(path.join(root, 'drizzle')).filter(f => f.endsWith('.sql')).sort()) {
  const r = spawnSync(process.execPath, [...wrangler, 'd1', 'execute', 'DB', '--local', '--config', 'dist/server/wrangler.json', '--persist-to', state, '--file', 'drizzle/' + file, '-y'], { cwd: root, encoding: 'utf8' });
  check('migration ' + file, r.status === 0, r.status === 0 ? '' : (r.stderr || r.stdout).split('\n').slice(-3).join(' '));
}
const owner = 'smoke-owner';
const server = spawn(process.execPath, [...wrangler, 'dev', '--config', 'dist/server/wrangler.json', '--local', '--persist-to', state, '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', '0',
  '--var', 'ADMIN_USER_IDS:' + JSON.stringify([owner]), '--var', 'LEAD_COLLECTION_ENABLED:true', '--var', 'LEAD_RETENTION_DAYS:30'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
let log = ''; server.stdout.on('data', d => { log += d; }); server.stderr.on('data', d => { log += d; });
const stop = () => { try { server.kill('SIGTERM'); } catch { /* already gone */ } rmSync(state, { recursive: true, force: true }); };
try {
  let up = false;
  for (let i = 0; i < 90 && !up; i++) { await new Promise(r => setTimeout(r, 1000)); try { up = (await fetch(origin + '/api/lead-capabilities')).ok; } catch { /* not yet */ } }
  check('server starts', up, up ? '' : log.split('\n').slice(-5).join(' '));
  if (up) {
    const home = await fetch(origin + '/'); const html = await home.text();
    check('GET / serves the app', home.ok && html.includes('unifiedUpload'), 'status ' + home.status);
    const csp = home.headers.get('content-security-policy') || '';
    check('GET / sends CSP header with frame-ancestors for hijyenlab.com', csp.includes("frame-ancestors 'self' https://www.hijyenlab.com") && csp.includes("script-src 'self'"), csp.slice(0, 80));
    check('GET / sends nosniff', /^nosniff(, ?nosniff)?$/.test(home.headers.get('x-content-type-options') || ''), String(home.headers.get('x-content-type-options')));
    check('GET / has no inline Cloudflare residue', !html.includes('__CF$cv$params'));
    const app = await fetch(origin + '/app.js'); check('GET /app.js', app.ok, 'status ' + app.status);
    const caps = await (await fetch(origin + '/api/lead-capabilities')).json();
    check('lead capabilities on', caps.leadEnabled === true);
    const anon = await fetch(origin + '/api/admin/leads'); check('admin denies anonymous', anon.status === 401, 'status ' + anon.status);
    const spoof = await fetch(origin + '/api/admin/leads', { headers: { 'oai-authenticated-user-id': 'outsider', 'oai-authenticated-user-email': 'x@example.com' } });
    check('admin denies non-owner', spoof.status === 403, 'status ' + spoof.status);
    const admin = await fetch(origin + '/api/admin/leads', { headers: { 'oai-authenticated-user-id': owner, 'oai-authenticated-user-email': 'owner@example.com' } });
    check('admin lists for owner', admin.ok, 'status ' + admin.status);
    const page = await fetch(origin + '/admin', { headers: { 'oai-authenticated-user-id': owner, 'oai-authenticated-user-email': 'owner@example.com' } });
    check('admin page renders', page.ok, 'status ' + page.status);
    const cross = await fetch(origin + '/api/leads', { method: 'POST', headers: { origin: 'https://evil.example', 'content-type': 'application/json' }, body: '{}' });
    check('lead POST rejects other origin', cross.status === 403, 'status ' + cross.status);
    const bad = await fetch(origin + '/api/leads', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ heaterQuantity: 99 }) });
    check('lead POST rejects invalid body', bad.status === 400, 'status ' + bad.status + ' ' + await bad.text());
    const lead = { requestId: crypto.randomUUID(), kind: 'complete', printMode: 'printed', consent: { accepted: true, version: 'lead-v1' }, productId: 'BM12', quantity: 5200, fragrance: 'flambau',
      contact: { companyName: 'Duman Testi', contactName: 'Test Kişi', phone: '0555 000 00 00', email: '', province: 'İstanbul', district: '' },
      design: { background: '#ffffff', frontInkColors: ['#102f59'], frontText: '', frontFont: 'sans-serif', rearText: '', rearInkColor: '', qrEnabled: false, qrUrl: '' }, heaterQuantity: 1 };
    const sent = await fetch(origin + '/api/leads', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(lead) });
    check('valid lead is stored (local content check)', sent.status === 201, 'status ' + sent.status + ' ' + (sent.status === 201 ? '' : await sent.text()));
    const listed = await (await fetch(origin + '/api/admin/leads', { headers: { 'oai-authenticated-user-id': owner, 'oai-authenticated-user-email': 'owner@example.com' } })).json();
    const rows = listed.leads || listed.items || listed;
    check('owner sees the lead with heater quantity', Array.isArray(rows) && rows.some(r => r.id === lead.requestId && r.heaterQuantity === 1));
    const abuse = await fetch(origin + '/api/leads', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ ...lead, requestId: crypto.randomUUID(), contact: { ...lead.contact, contactName: 'fuck you', phone: '0555 000 00 01' } }) });
    check('abusive lead is blocked', abuse.status === 422, 'status ' + abuse.status);
    const frag = await fetch(origin + '/api/fragrance-preferences'); check('fragrance preferences route answers', frag.status < 500, 'status ' + frag.status);
  }
} finally { stop(); }
console.log(failures.length ? '\nSMOKE FAIL: ' + failures.join(', ') : '\nSMOKE PASS');
process.exit(failures.length ? 1 : 0);
