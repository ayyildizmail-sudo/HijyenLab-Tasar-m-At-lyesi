// 24 megapikseli ya da 8 MB'ı aşan JPEG cihazda küçültülür; sınır içindeki dosya ve kamera fotoğrafı aynen kalır. Görseller tarayıcıda üretilir.
import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { ({ chromium } = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright')); }
const root = path.resolve('frontend'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
let server, base, browser;
before(async () => {
  server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok)); base = 'http://127.0.0.1:' + server.address().port + '/?lang=tr';
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
});
after(async () => { await browser?.close(); await new Promise(ok => server.close(ok)); });
test('büyük JPEG küçültülür, diğerleri aynen kalır, en son seçilen dosya kazanır', { timeout: 90000 }, async () => {
  const p = await browser.newPage(); await p.goto(base); await p.locator('#focusUpload').waitFor();
  await p.waitForFunction(() => typeof pickFrontFile === 'function' && !!window.PackagePhoto);
  const out = await p.evaluate(async () => {
    const make = async (w, h, name = 'logo.jpg', type = 'image/jpeg') => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c81428'; g.fillRect(w * .3, h * .4, w * .4, h * .2); const blob = await new Promise(ok => c.toBlob(ok, type, .6)); return new File([blob], name, { type }); };
    const size = async f => { const b = await createImageBitmap(f), s = [b.width, b.height]; b.close(); return s; };
    const big = await make(5712, 4284), small = await make(3000, 2000), huge = await make(8300, 6250), png = await make(5000, 4900, 'logo.png', 'image/png');
    const mark = new Uint8Array([255, 225, 0, 34, 69, 120, 105, 102, 0, 0, 73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 15, 1, 2, 0, 2, 0, 0, 0, 45, 0, 0, 0, 0, 0, 0, 0]);
    const camera = new File([big.slice(0, 2), mark, big.slice(2)], 'cekim.jpg', { type: 'image/jpeg' });
    const heavy = new File([small, new Uint8Array(9 * 1024 * 1024)], 'agir.jpg', { type: 'image/jpeg' }), over = new File([small, new Uint8Array(21 * 1024 * 1024)], 'fazla.jpg', { type: 'image/jpeg' });
    const broken = new File([big.slice(0, 700), new Uint8Array(9 * 1024 * 1024)], 'bozuk.jpg', { type: 'image/jpeg' });
    const shrunk = await shrinkLargePhoto(big), light = await shrinkLargePhoto(heavy), same = {};
    for (const [k, f] of Object.entries({ small, huge, png, camera, over, broken })) same[k] = await shrinkLargePhoto(f) === f;
    const routed = [], before = routeUploadedFile; routeUploadedFile = async f => { routed.push(f.name); }; let draft = 0; document.addEventListener('hijyenlab:front-file', () => { draft++; });
    await Promise.all([pickFrontFile(big), pickFrontFile(new File([small], 'son.jpg', { type: 'image/jpeg' }))]); await pickFrontFile(heavy); routeUploadedFile = before;
    return { shrunk: await size(shrunk), name: shrunk.name, light: [await size(light), light.size < 8 * 1024 * 1024], same, routed, draft };
  });
  assert.deepEqual(out, { shrunk: [4096, 3072], name: 'logo.jpg', light: [[3000, 2000], true], same: { small: true, huge: true, png: true, camera: true, over: true, broken: true }, routed: ['son.jpg', 'agir.jpg'], draft: 1 });
});
