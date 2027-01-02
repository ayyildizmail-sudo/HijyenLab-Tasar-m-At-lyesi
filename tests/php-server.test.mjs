// Kendi sunucudaki PHP bölümü (sunucu/): eski sunucu koduyla aynı kararı verir, talebi kaybetmez, panele imzalı gönderir.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import net from 'node:net';
import { spawn, spawnSync } from 'node:child_process';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { quoteCode, validateLead } from '../server/lead-service.mjs';
import { panelLead } from '../server/lead-forward.mjs';
import { guardTransmission } from '../lib/content-safety-server.mjs';
import { parseTcmbXml, turkeyDate } from '../server/tcmb-rate-service.mjs';

const KEY = 'ORNEK-ANAHTAR-gercekte-kullanilmaz-0001';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hl-php-'));
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
const design = (over = {}) => ({ background: '#0032a0', frontInkColors: ['#ffffff'], frontText: 'Örnek', frontFont: 'serif', rearText: 'Afiyet olsun\nTeşekkürler', rearInkColor: '', qrEnabled: true, qrUrl: 'https://ornek.com', quoteGround: 'colored', inkCount: 2, finish: 'matte', ...over });
const lead = (over = {}) => ({ requestId: randomUUID(), kind: 'complete', printMode: 'printed', consent: { accepted: true, version: 'lead-v1' }, productId: 'BM12', quantity: 10000, fragrance: 'lemon', heaterQuantity: 1, quoteCode: 'HL-ABC234', quoteTotal: { totalKurus: 1968050, plateIncluded: false },
  contact: { companyName: 'Örnek Otel', contactName: 'Test Kişi', phone: '0555 000 00 00', email: '', province: 'İstanbul', district: 'Şişli' }, design: design(), ...over });
const abroad = (over = {}) => { const { quoteTotal, ...x } = lead(); void quoteTotal; return { ...x, quantity: 28800, market: { lang: 'de', country: 'DE', cartons: 72, customFragrance: '' }, contact: { ...x.contact, phone: '', email: 'a@ornek.com', province: '', district: '' }, ...over }; };
const php = (code, input, env = {}) => { const r = spawnSync('php', ['-d', 'memory_limit=512M', '-r', code], { input, encoding: 'utf8', maxBuffer: 1 << 28, env: { ...process.env, ...env } }); assert.equal(r.status, 0, r.stderr + r.stdout.slice(0, 500)); return r.stdout; };

test('5.000 rastgele talepte PHP ile eski sunucu aynı kararı verir', async () => {
  let seed = 7; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, pick = a => a[rnd(a.length)];
  const texts = ['', ' ', '\u00a0', '\ufeff', 'a', 'Örnek', 'A\nB', 'A\u0085B', 'x'.repeat(60), 'x'.repeat(61), '😀'.repeat(30), '😀'.repeat(31), 'x'.repeat(120), 'x'.repeat(121), 'x'.repeat(241), 'x'.repeat(501), 'x'.repeat(1001), '\u0001', 'siktir git', 'S.İ.K.T.İ.R G İ T', '"fuck you"', 'biz fuck you demeyiz', 'fuck yourself', 'Fuck\u200b You!', 'сука блядь', '0', '#ffffff', '#ffffff\n', 'serif', 'cursive', 'simple', 'classic', 'gloss', 'white', 'colored', 'declared', 'HL-ABC234', 'HL-ABC234\n', 'DE', 'TR', 'DE\n', 'tr', 'xx', 'a@b.co', 'a@b.co\n', 'a@b', 'a b@c.co', '+90 555 000 00 00', '555', '1'.repeat(16), '(0212) 000-0000'];
  const values = [...texts, null, true, false, 0, 1, 2, 3, 6, 7, 12, 13, 20, 21, 36, 71, 72, 400, 401, 5000, 5200, 5200.5, 9999, 10000, 20000, 28800, 1000000, 1000001, -1, 1e300, [], {}, ['#ffffff'], [1], 'printed', 'unprinted', 'complete', 'contact_request', 'BM12', 'BM21', 'BM545', 'OSHIBORI', 'flambau', 'green_tea', 'lemon'];
  const declared = { source: 'declared', ground: 'colored', inkCount: 2 };
  const bases = [() => lead(), () => abroad(), () => lead({ design: declared }), () => lead({ printMode: 'unprinted', design: null, fragrance: 'flambau' }), () => lead({ printMode: 'unprinted', design: null, productId: 'OSHIBORI', quantity: 10000 }),
    () => lead({ quoteTotal: { totalKurus: 1968050, plateIncluded: true, heaterKurus: 1705200 } }), () => lead({ heaterQuantity: null, quoteTotal: { totalKurus: 1968050, plateIncluded: true, heaterKurus: 1705200 } }),
    () => lead({ customFragrance: 'Vanilya', fragrance: null, quantity: 20000 }), () => lead({ kind: 'contact_request', design: null, quantity: null, fragrance: null, productId: null, heaterQuantity: null }),
    () => abroad({ kind: 'contact_request', fragrance: null, market: { lang: 'fr', country: 'FR', cartons: 72, customFragrance: ' Oud ' } }), () => lead({ design: design({ frontTextStyle: 'classic', groundPantone: '286 C', originalInkCount: 9 }) })];
  const cases = [];
  for (let i = 0; i < 5000; i++) {
    const v = structuredClone(pick(bases)());
    for (let n = rnd(3); n > 0; n--) {
      const spots = [v, v.contact, v.design, v.market, v.consent, v.quoteTotal].filter(x => x && typeof x === 'object' && !Array.isArray(x)), at = pick(spots), key = pick(Object.keys(at).length ? Object.keys(at) : ['x']), how = rnd(12);
      if (how === 0) delete at[key]; else if (how === 1) at[pick(['fazla', 'finish', 'market', 'customFragrance', 'inkCount', 'groundPantone', 'quoteTotal'])] = structuredClone(pick(values)); else at[key] = structuredClone(pick(values));
    }
    cases.push(v);
  }
  const out = php(`require 'sunucu/kapali/kurallar.php'; while (($l = fgets(STDIN)) !== false) { $v = hl_sayilar(json_decode($l)); $g = $v instanceof stdClass && hl_talep_gecerli($v); $i = $g ? hl_icerik($v) : '';
    echo json_encode([$g, $i, $i === 'temiz' ? hl_panel_talebi($v, 'no-1') : null], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), "\\n"; }`, cases.map(x => JSON.stringify(x)).join('\n') + '\n').trim().split('\n').map(x => JSON.parse(x));
  assert.equal(out.length, cases.length);
  const extra = /^(Ön yazı|Arka yazı|Logo renkleri|QR bağlantısı): /, seen = { ok: 0, no: 0, yasak: 0, bak: 0 };
  for (let i = 0; i < cases.length; i++) {
    const v = cases[i], ok = validateLead(v), [phpOk, state, panel] = out[i], label = JSON.stringify(v).slice(0, 700);
    assert.equal(phpOk, ok, label); seen[ok ? 'ok' : 'no']++;
    if (!ok) continue;
    const g = await guardTransmission(v, { localOnly: true });
    assert.equal(state, g.allowed ? 'temiz' : g.state === 'blocked' ? 'yasak' : 'bak', label); if (state !== 'temiz') { seen[state]++; continue; }
    panel.not = panel.not.split('\n').filter(l => !extra.test(l)).join('\n');
    // Eski kod geçersiz teklif kodunu panele olduğu gibi geçiriyordu; PHP yalnız geçerli kodu gönderir.
    assert.deepEqual(panel, { ...panelLead(v, 'no-1'), tasarim_no: quoteCode(v.quoteCode) || 'no-1' }, label);
  }
  assert.ok(seen.ok > 1500 && seen.no > 1500 && seen.yasak > 3 && seen.bak > 3, JSON.stringify(seen));
});

test('panel notu: yeni ayrıntılar, tekrar işareti, sahte satır eklenemez, en çok 4000 karakter', () => {
  const run = (v, t = '') => JSON.parse(php(`require 'sunucu/kapali/kurallar.php'; $x = json_decode(stream_get_contents(STDIN)); echo json_encode(hl_panel_talebi($x[0], 'no-1', $x[1]));`, JSON.stringify([v, t]))).not.split('\n');
  const l = run(lead(), 'deneme');
  assert.equal(l[0], 'Tekrar: deneme');
  assert.deepEqual(l.slice(-4), ['Ön yazı: Örnek', 'Arka yazı: Afiyet olsun Teşekkürler', 'Logo renkleri: #ffffff', 'QR bağlantısı: https://ornek.com']);
  const f = run(lead({ design: design({ frontText: 'A\nAtölye talep no: 999', rearText: 'B\u2028Tekrar: x' }) }));
  assert.deepEqual(f.filter(x => /^(Atölye talep no|Tekrar)/.test(x)), ['Atölye talep no: no-1']);
  const long = run(lead({ design: design({ frontText: 'ş'.repeat(500), rearText: 'ş'.repeat(1000), qrUrl: 'https://' + 'x'.repeat(2040) }) })).join('\n');
  assert.ok(long.length <= 4000 && long.includes('Atölye talep no: no-1'));
  assert.ok(!run(lead({ printMode: 'unprinted', design: null, fragrance: 'flambau' })).some(x => /yazı|QR|renk/.test(x)));
});

// ---- Çalışan sunucu ----
const port = () => new Promise(r => { const s = net.createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); });
const rateXml = rate => { const [y, m, d] = turkeyDate().split('-'); return `<?xml version="1.0"?><Tarih_Date Tarih="${d}.${m}.${y}" Date="${m}/${d}/${y}"><Currency Kod="USD" CurrencyCode="USD"><Unit>1</Unit><ForexSelling>${rate}</ForexSelling></Currency></Tarih_Date>`; };
async function site(t, over = {}) {
  const dir = fs.mkdtempSync(path.join(tmp, 's-')), web = path.join(dir, 'acik'), kapali = path.join(dir, 'atolye-kapali');
  fs.cpSync('sunucu/acik', web, { recursive: true }); fs.cpSync('sunucu/kapali', kapali, { recursive: true });
  fs.writeFileSync(path.join(web, 'index.html'), '<!doctype html><html><head><title>x</title></head></html>');
  const panel = { status: 200, logoStatus: 200, got: [], logos: [], rate: 200, rateHits: 0 };
  const srv = http.createServer((q, r) => {
    if (q.url === '/kur') { panel.rateHits++; r.writeHead(panel.rate); return r.end(rateXml('42.1234')); }
    const parts = []; q.on('data', c => parts.push(c)); q.on('end', () => { const raw = Buffer.concat(parts), logo = q.url === '/atolye/dosya'; (logo ? panel.logos : panel.got).push({ url: q.url, h: q.headers, b: raw.toString('utf8'), raw }); r.writeHead(logo ? panel.logoStatus : panel.status); r.end(logo && panel.logoHtml ? '<html>413</html>' : JSON.stringify({ tamam: true })); });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const pp = srv.address().port, wp = await port();
  const conf = { panel_adresi: 'http://127.0.0.1:' + pp, atolye_anahtari: KEY, kur_adresi: 'http://127.0.0.1:' + pp + '/kur', ...over };
  fs.writeFileSync(path.join(kapali, 'ayar.php'), '<?php return json_decode(' + JSON.stringify(JSON.stringify(conf)).replace(/\$/g, '\\$') + ', true);');
  const router = path.join(dir, 'r.php'); fs.writeFileSync(router, `<?php $p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH); if (isset($_SERVER['HTTP_X_TEST_ULKE'])) $_SERVER['GEOIP_COUNTRY_CODE'] = $_SERVER['HTTP_X_TEST_ULKE']; if (strncmp($p, '/api/', 5) === 0) require ${JSON.stringify(web + '/api.php')}; elseif ($p === '/') require ${JSON.stringify(web + '/giris.php')}; else return false;`);
  const child = spawn('php', ['-S', '127.0.0.1:' + wp, '-t', web, router], { env: { ...process.env, PHP_CLI_SERVER_WORKERS: '6' }, stdio: 'ignore', detached: true });
  t.after(() => { try { process.kill(-child.pid); } catch { /* kapanmış */ } srv.close(); srv.closeAllConnections(); });
  // from: aynı ziyaretçi sınırını denemek için farklı yerel adres.
  const call = (p, { method = 'GET', body, headers = {}, from = '127.0.0.1' } = {}) => new Promise((ok, no) => { const q = http.request({ host: '127.0.0.1', port: wp, path: p, method, headers, localAddress: from }, r => { let s = ''; r.setEncoding('utf8'); r.on('data', c => { s += c; }); r.on('end', () => { let j = null; try { j = JSON.parse(s); } catch { /* html */ } ok({ status: r.statusCode, text: s, json: j, headers: r.headers }); }); }); q.on('error', no); q.end(body); });
  let n = 1; const send = (v, o = {}) => call('/api/leads', { method: 'POST', body: typeof v === 'string' ? v : JSON.stringify(v), from: '127.0.1.' + (n++ % 250 + 1), ...o, headers: { 'content-type': 'application/json', origin: 'http://127.0.0.1:' + wp, ...o.headers } });
  const store = () => fs.readdirSync(path.join(kapali, 'veri/talepler')).filter(f => f.endsWith('.json')).map(f => path.join(kapali, 'veri/talepler', f)), read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
  const cron = () => new Promise(ok => { const c = spawn('php', [path.join(kapali, 'gonder.php')]); let stderr = ''; c.stderr.on('data', d => { stderr += d; }); c.on('close', status => ok({ status, stderr })); });
  const until = async f => { for (let i = 0; i < 100; i++) { if (await f()) return true; await new Promise(r => setTimeout(r, 50)); } return false; };
  // Geri dönüş süresi beklenmesin diye son deneme zamanı geriye alınır.
  const rewind = s => { for (const f of store()) { const v = read(f); fs.writeFileSync(f, JSON.stringify({ ...v, son: v.son - s })); } };
  assert.ok(await until(() => call('/api/lead-capabilities').then(() => true, () => false)), 'php sunucusu açılmadı');
  return { call, send, panel, store, read, cron, until, rewind, kapali, wp };
}

test('talep kaydedilir, panele imzalı gider, sonra kişisel bilgi sunucudan silinir', async t => {
  const s = await site(t); assert.deepEqual((await s.call('/api/lead-capabilities')).json, { leadEnabled: true, imagesEnabled: false, logoFiles: true, emailEnabled: false, leadConsentVersion: 'lead-v1' });
  const v = lead(), r = await s.send(v); assert.equal(r.status, 201); assert.deepEqual(r.json, { accepted: true, requestId: v.requestId });
  assert.ok(await s.until(() => s.panel.got.length === 1 && !s.read(s.store()[0]).govde));
  const { url, h, b } = s.panel.got[0]; assert.equal(url, '/atolye/talep'); assert.match(h['x-atolye-nonce'], /^[A-Za-z0-9_-]{16,64}$/);
  assert.equal(h['x-atolye-imza'], createHmac('sha256', KEY).update(h['x-atolye-zaman'] + '.' + h['x-atolye-nonce'] + '.' + b).digest('hex'));
  assert.equal(JSON.parse(b).firma, 'Örnek Otel'); assert.ok(!JSON.stringify(h).includes(KEY));
  const left = fs.readFileSync(s.store()[0], 'utf8') + fs.readFileSync(path.join(s.kapali, 'veri/sayac.json'), 'utf8');
  for (const p of ['Örnek Otel', 'Test Kişi', '0555', '5550000000', '127.0.1.']) assert.ok(!left.includes(p), p);
  assert.equal((await s.send(v)).status, 200, 'aynı talep yeniden gelirse kabul'); assert.equal((await s.send({ ...v, quantity: 20000 })).status, 409);
  await new Promise(r => setTimeout(r, 200)); assert.equal(s.panel.got.length, 1); assert.equal(s.store().length, 1);
});

// Müşterinin asıl dosyası: türüne bakılmaz, 1 MB'lık parçalarla gelir, panele bayt bayt aynı ve imzalı gider.
const logoApi = async s => {
  const { upload } = (await import('../frontend/logo-file.js')).default, origin = 'http://127.0.0.1:' + s.wp;
  const fetcher = (p, o) => fetch(origin + p, { ...o, headers: { origin } }), dir = path.join(s.kapali, 'veri/dosyalar');
  return { put: (id, bytes, name, slot = 0) => upload(id, new File([bytes], name), slot, { fetcher, crypto: globalThis.crypto, wait: async () => {} }), left: () => fs.readdirSync(dir), dir };
};
test('logo dosyası: her tür gelir, panele aynen ve imzalı gider, sonra buradan silinir', async t => {
  const s = await site(t), l = await logoApi(s), v = lead(); await s.send(v);
  const files = [['şık logo.EPS', Buffer.concat([Buffer.from('%!PS-Adobe-3.0\n'), Buffer.alloc(2.5 * 1024 * 1024, 171)])], ['eski.ai', Buffer.from('%!PS')], ['dosya', Buffer.from([0, 1, 2, 255])], ['tasarim.cdr', Buffer.from('RIFFxxxxCDR')]];
  for (const [i, [name, bytes]] of files.entries()) assert.equal(await l.put(v.requestId, bytes, name, i), true, name);
  assert.ok(await s.until(() => s.panel.logos.length === files.length && l.left().length === 0), JSON.stringify(l.left()));
  for (const [name, bytes] of files) {
    const g = s.panel.logos.find(x => Buffer.from(x.h['x-atolye-ad'], 'base64url').toString() === name); assert.ok(g, name); assert.ok(g.raw.equals(bytes), name);
    const h = g.h, sum = createHash('sha256').update(bytes).digest('hex'); assert.equal(h['x-atolye-talep'], v.requestId); assert.equal(h['x-atolye-sira'], String(files.findIndex(x => x[0] === name) + 1)); assert.equal(h['x-atolye-ozet'], sum); assert.ok(!h['x-atolye-ad'].includes('='));
    assert.equal(h['x-atolye-imza'], createHmac('sha256', KEY).update([h['x-atolye-zaman'], h['x-atolye-nonce'], v.requestId, h['x-atolye-sira'], h['x-atolye-ad'], sum].join('.')).digest('hex'));
  }
});
test('logo dosyası: panel almazsa bekler, sonra gider; talep etkilenmez', async t => {
  const s = await site(t), l = await logoApi(s), v = lead(); s.panel.logoStatus = 404; await s.send(v);
  assert.equal(await l.put(v.requestId, Buffer.from('a'), 'a.psd'), true); assert.ok(await s.until(() => s.panel.logos.length === 1)); assert.equal(s.panel.got.length, 1);
  const meta = path.join(l.dir, v.requestId + '-0.json'), back = () => { const k = JSON.parse(fs.readFileSync(meta)); fs.writeFileSync(meta, JSON.stringify({ ...k, son: k.son - 7200 })); };
  assert.ok(await s.until(() => JSON.parse(fs.readFileSync(meta)).deneme === 1)); await s.cron(); assert.equal(s.panel.logos.length, 1, 'hemen yeniden denenmez'); assert.equal(l.left().length, 2, 'temizlik dosyayı silmez');
  back(); s.panel.logoStatus = 200; await s.cron(); assert.equal(s.panel.logos.length, 2); assert.equal(l.left().length, 0); assert.notEqual(s.panel.logos[0].h['x-atolye-nonce'], s.panel.logos[1].h['x-atolye-nonce']);
  // Panelin tanımadığı dosya yeniden yeniden yollanmaz ama kaybolmaz.
  const w = lead(); await s.send(w); s.panel.logoStatus = 415; await l.put(w.requestId, Buffer.from('b'), 'b.zip'); assert.ok(await s.until(() => s.panel.logos.length === 3)); await new Promise(r => setTimeout(r, 200));
  const m2 = path.join(l.dir, w.requestId + '-0.json'), k = JSON.parse(fs.readFileSync(m2)); assert.equal(k.red, true); fs.writeFileSync(m2, JSON.stringify({ ...k, son: 0 })); await s.cron(); assert.equal(s.panel.logos.length, 3); assert.equal(l.left().length, 2);
  // Aradaki sunucunun 413 yanıtı kesin ret değildir: dosya sonra yeniden denenir.
  const x = lead(); await s.send(x); s.panel.logoStatus = 413; s.panel.logoHtml = true; await l.put(x.requestId, Buffer.from('c'), 'c.ai'); const m3 = path.join(l.dir, x.requestId + '-0.json'); assert.ok(await s.until(() => JSON.parse(fs.readFileSync(m3)).deneme === 1)); assert.equal(JSON.parse(fs.readFileSync(m3)).red, undefined);
  // Talep kaydı silinince dosyası da silinir.
  for (const f of s.store()) fs.unlinkSync(f); await s.cron(); assert.equal(l.left().length, 0);
});
test('logo dosyası: talepsiz, başka site, program, çok büyük ve bozuk dosya alınmaz', async t => {
  const s = await site(t), l = await logoApi(s), v = lead(); await s.send(v);
  assert.equal(await l.put(randomUUID(), Buffer.from('a'), 'a.ai'), false);
  for (const [n, b] of [['a.exe', 'x'], ['logo.png', 'MZ...'], ['logo.eps', '<?php echo 1;'], ['a.php', 'x'], ['a.html', 'x']]) assert.equal(await l.put(v.requestId, Buffer.from(b), n), false, n);
  const raw = async (over, o = {}) => { const f = new FormData(); for (const [k, x] of Object.entries({ requestId: v.requestId, sira: '0', ad: 'a.ai', boyut: '1', bas: '0', ozet: createHash('sha256').update('a').digest('hex'), ...over })) f.append(k, x); f.append('parca', new Blob(['a']), 'p'); return (await fetch('http://127.0.0.1:' + s.wp + '/api/logo', { method: 'POST', body: f, headers: { origin: 'http://127.0.0.1:' + s.wp, ...o } })).status; };
  assert.equal(await raw({}, { origin: 'https://baska.example' }), 403); assert.equal(await raw({ boyut: String(20 * 1024 * 1024 + 1) }), 413); assert.equal(await raw({ sira: '5' }), 400); assert.equal(await raw({ requestId: '../../etc' }), 400);
  assert.equal(await raw({ ozet: '0'.repeat(64) }), 422); assert.equal(await raw({ bas: '1', boyut: '3' }), 409); assert.deepEqual(l.left(), []);
  const big = Buffer.alloc(15 * 1024 * 1024); s.panel.logoStatus = 503; for (const [i, want] of [[0, true], [1, true], [2, false]]) { big[0] = i; assert.equal(await l.put(v.requestId, big, i + '.psd', i), want, 'toplam sınır ' + i); }
  assert.equal(s.panel.got.length, 1);
});

test('panel kapalıyken talep kaybolmaz; panel açılınca aynı gövdeyle, yeni imzayla gider', async t => {
  const s = await site(t); s.panel.status = 503; const v = lead();
  assert.equal((await s.send(v)).status, 201); assert.ok(await s.until(() => s.panel.got.length === 1 && s.read(s.store()[0]).deneme === 1));
  await s.cron(); assert.equal(s.panel.got.length, 1, 'hemen yeniden denenmez');
  for (const [i, code] of [404, 401, 409, 200].entries()) { s.rewind(7200); s.panel.status = code; const c = await s.cron(); assert.equal(c.status, 0, c.stderr); assert.equal(s.panel.got.length, i + 2); }
  assert.equal(s.read(s.store()[0]).govde, undefined); s.rewind(7200); await s.cron(); assert.equal(s.panel.got.length, 5, 'gönderilen talep bir daha gitmez');
  assert.equal(new Set(s.panel.got.map(x => x.b)).size, 1, 'gövde aynı'); assert.equal(new Set(s.panel.got.map(x => x.h['x-atolye-nonce'])).size, 5, 'nonce hep yeni');
});

test('zamanlanmış görev olmasa da bekleyen talep sonraki ziyarette gider', async t => {
  const s = await site(t); s.panel.status = 500; await s.send(lead()); assert.ok(await s.until(() => s.store().length && s.read(s.store()[0]).deneme === 1));
  s.panel.status = 200; s.rewind(7200); await s.call('/api/lead-capabilities'); assert.ok(await s.until(() => !s.read(s.store()[0]).govde));
});

test('sınırlar: başka site, yanlış istek, aynı bağlantı, tekrar işareti', async t => {
  const s = await site(t), bad = async (v, o, status, error) => { const r = await s.send(v, o); assert.equal(r.status, status, r.text); assert.equal(r.json.error, error); };
  await bad(lead(), { headers: { origin: 'https://baska.example' } }, 403, 'origin_not_allowed'); await bad(lead(), { headers: { 'sec-fetch-site': 'cross-site' } }, 403, 'origin_not_allowed');
  await bad(lead(), { headers: { 'content-type': 'text/plain' } }, 400, 'invalid_request'); await bad('{', {}, 400, 'invalid_request'); await bad('[]', {}, 400, 'invalid_request'); await bad(lead({ fazla: 'x'.repeat(17000) }), {}, 400, 'invalid_request');
  await bad(lead({ design: design({ rearText: 'siktir git' }) }), {}, 422, 'content_blocked'); await bad(lead({ design: design({ rearText: 'biz fuck you demeyiz' }) }), {}, 409, 'content_review_needed');
  assert.equal((await s.call('/api/leads')).status, 405); assert.equal((await s.call('/api/admin/leads')).status, 404); assert.equal(s.store().length, 0);
  for (let i = 0; i < 4; i++) assert.equal((await s.send(lead())).status, 201);
  assert.ok(await s.until(() => s.panel.got.length === 4)); const notes = s.panel.got.map(x => JSON.parse(x.b).not.split('\n')[0]).sort();
  assert.deepEqual(notes.filter(x => x.startsWith('Tekrar')), ['Tekrar: aynı telefon ya da e-postadan 24 saat içinde 4. talep']);
  const same = { from: '127.0.2.1' }, other = () => lead({ contact: { ...lead().contact, phone: '0555 ' + Math.floor(1e6 + Math.random() * 8e6) } });
  for (let i = 0; i < 5; i++) assert.equal((await s.send(other(), same)).status, 201);
  await bad(other(), same, 429, 'rate_limited');
});

test('aynı anda gelen 40 talebin hepsi bir kez kaydedilir ve bir kez gider', async t => {
  const s = await site(t), all = Array.from({ length: 40 }, () => lead());
  const r = await Promise.all(all.map(v => s.send(v))); assert.deepEqual([...new Set(r.map(x => x.status))], [201]); assert.equal(s.store().length, 40);
  assert.ok(await s.until(async () => { await s.cron(); return s.store().every(f => !s.read(f).govde); }));
  const ids = s.panel.got.map(x => /Atölye talep no: (\S+)/.exec(JSON.parse(x.b).not)[1]); assert.equal(ids.length, 40); assert.deepEqual([...ids].sort(), all.map(v => v.requestId).sort());
});

test('anahtar ya da panel adresi yoksa form kapalıdır; kayıt yapılamazsa müşteriye "kaydedildi" denmez', async t => {
  for (const over of [{ atolye_anahtari: 'kisa' }, { panel_adresi: 'http://panel.example.com' }, { saklama_gunu: 0 }]) { const s = await site(t, over); assert.equal((await s.call('/api/lead-capabilities')).json.leadEnabled, false); const r = await s.send(lead()); assert.equal(r.status, 503); assert.equal(r.json.error, 'collection_disabled'); }
  const s = await site(t); fs.mkdirSync(path.join(s.kapali, 'veri/sayac.json')); const r = await s.send(lead()); assert.equal(r.status, 503); assert.equal(r.json.error, 'service_unavailable');
});

test('süresi dolan kayıtlar silinir', async t => {
  const s = await site(t); await s.send(lead()); assert.ok(await s.until(() => s.store().length && !s.read(s.store()[0]).govde));
  const age = async d => { const f = s.store()[0], v = s.read(f); fs.writeFileSync(f, JSON.stringify({ ...v, geldi: Math.floor(Date.now() / 1000) - d * 86400 })); await s.cron(); return s.store().length; };
  assert.equal(await age(29), 1); assert.equal(await age(31), 0);
  s.panel.status = 503; await s.send(lead()); assert.ok(await s.until(() => s.store().length && s.read(s.store()[0]).deneme === 1)); assert.equal(await age(364), 1); assert.equal(await age(366), 0);
});

test('kur: eski kodla aynı yanıt, 5 dakika saklanır, TCMB kapanırsa son kur kullanılır', async t => {
  const s = await site(t), r = await s.call('/api/exchange-rate'); assert.equal(r.status, 200);
  const js = { ...parseTcmbXml(rateXml('42.1234')) }; for (const x of [r.json, js]) { assert.match(x.fetchedAt, /^\d{4}-\d\d-\d\dT[\d:.]+Z$/); delete x.fetchedAt; } assert.deepEqual(r.json, js);
  await s.call('/api/exchange-rate'); assert.equal(s.panel.rateHits, 1);
  s.panel.rate = 500; const f = path.join(s.kapali, 'veri/kur.json'), k = s.read(f), old = Math.floor(Date.now() / 1000) - 400; fs.writeFileSync(f, JSON.stringify({ ...k, zaman: old }));
  for (let i = 0; i < 3; i++) { const x = await s.call('/api/exchange-rate'); assert.equal(x.status, 200); assert.equal(x.json.rate, 42.1234); } assert.equal(s.panel.rateHits, 2, 'TCMB kapalıyken her ziyaretçi bekletilmez');
  fs.writeFileSync(f, JSON.stringify({ ...k, zaman: old, tarih: turkeyDate(new Date(Date.now() - 12 * 86400000)) })); assert.equal((await s.call('/api/exchange-rate')).status, 503, '10 günden eski kur kullanılmaz');
  assert.equal((await s.call('/api/exchange-rate?x=1')).status, 400); assert.equal((await s.call('/api/exchange-rate', { method: 'POST' })).status, 405);
});

test('bozuk TCMB dosyası kabul edilmez', () => {
  const good = rateXml('42.1'), list = [good, good.replace('42.1', '0'), good.replace('42.1', '1e3'), good.replace('42.1', '42,1'), good.replace(/Date="[^"]+"/, 'Date="01/01/2020"'), good.replace('<Unit>1<', '<Unit>100<'), good.replace('CurrencyCode="USD"', 'CurrencyCode="EUR"'), good + '<x>', '<!DOCTYPE x>' + good, good.replace('</Currency>', '</Currency><Currency Kod="USD" CurrencyCode="USD"><Unit>1</Unit><ForexSelling>1</ForexSelling></Currency>'), good.replace(/\d{4}/g, '2020'), ''];
  const js = list.map(x => { try { parseTcmbXml(x); return true; } catch { return false; } }); assert.equal(js.filter(Boolean).length, 1);
  assert.deepEqual(JSON.parse(php(`require 'sunucu/kapali/atolye.php'; echo json_encode(array_map(function ($x) { try { hl_kur_coz($x, time()); return true; } catch (Throwable $e) { return false; } }, json_decode(stream_get_contents(STDIN))));`, JSON.stringify(list))), js);
});

test('ana sayfa: ülke Türkiye ise aynen, başka ülke ise fiyatsız, bilinmiyorsa saat dilimi', async t => {
  const s = await site(t), get = async (u, h = {}) => (await s.call('/', { headers: { ...(u ? { 'x-test-ulke': u } : {}), ...h } })).text, raw = '<!doctype html><html><head><title>x</title></head></html>', tag = c => raw.replace('<head>', `<head><meta name="hl-market" content="${c}">`);
  assert.equal(await get('TR'), raw); assert.equal(await get('DE'), tag('abroad')); assert.equal(await get(''), tag('saat-dilimi')); assert.equal(await get('XX'), tag('saat-dilimi')); assert.equal(await get('', { 'cf-ipcountry': 'TR', 'geoip-country-code': 'TR' }), tag('saat-dilimi'));
});

test('.htaccess: güvenlik kuralı sayfadakiyle aynı, arama motoruna kapalı, kapalı klasör internete kapalı', () => {
  const h = fs.readFileSync('sunucu/acik/.htaccess', 'utf8'), csp = /Content-Security-Policy: (.*)/.exec(fs.readFileSync('frontend/_headers', 'utf8'))[1];
  assert.ok(h.includes('Content-Security-Policy "' + csp + '"')); assert.match(h, /X-Robots-Tag "noindex"/); assert.match(h, /unset X-Frame-Options/);
  assert.match(fs.readFileSync('sunucu/kapali/.htaccess', 'utf8'), /Require all denied/); assert.ok(!fs.existsSync('sunucu/kapali/ayar.php') && !fs.existsSync('sunucu/kapali/veri'), 'gerçek ayar ve talepler depoya girmez');
});
