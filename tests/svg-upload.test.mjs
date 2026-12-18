// SVG yükleme (kurul 17.12.2026, madde 11): Illustrator/Figma/Inkscape çıktıları kabul edilir,
// dış bağlantı/betik/gömülü resim/ENTITY reddedilir; red mesajı telefonda görünür kutuda çıkar.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp' };
let server, base, browser;
test.before(async () => {
  server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname.startsWith('/api/')) { res.writeHead(404); res.end('{}'); return; }
    const file = path.join(root, 'frontend', decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(path.join(root, 'frontend'))) { res.writeHead(403); res.end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/index.html';
  browser = await chromium.launch();
});
test.after(async () => { await browser?.close(); server?.close(); });

const GOOD = {
  illustrator: '<?xml version="1.0" encoding="UTF-8"?><svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150"><defs><style>.cls-1{fill:#123a8a;}.cls-2{fill:#c8102e;}</style></defs><rect class="cls-1" x="20" y="40" width="240" height="70"/><circle class="cls-2" cx="330" cy="75" r="40"/></svg>',
  figma: '<svg width="400" height="150" viewBox="0 0 400 150" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0)"><rect x="20" y="40" width="240" height="70" fill="#123A8A"/></g><defs><clipPath id="clip0"><rect width="400" height="150" fill="white"/></clipPath></defs></svg>',
  illustratorDoctype: '<?xml version="1.0"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 100" style="enable-background:new 0 0 200 100;" xml:space="preserve"><style type="text/css">.st0{fill:url(#g);}</style><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0"><stop offset="0" style="stop-color:#E30613"/><stop offset="1" style="stop-color:#FFED00"/></linearGradient><rect class="st0" width="100" height="100"/><use xlink:href="#r"/><rect id="r" x="120" width="60" height="100"/></svg>',
  inkscape: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="0 0 200 100"><sodipodi:namedview id="nv"/><metadata><x/></metadata><g inkscape:label="Katman 1"><path style="fill:#e30613" d="M10 10h80v80H10z"/></g></svg>',
};
const BAD = {
  script: '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
  onload: '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><rect width="9" height="9"/></svg>',
  image: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image xlink:href="https://x.y/a.png"/></svg>',
  externalUse: '<svg xmlns="http://www.w3.org/2000/svg"><use href="https://x.y/a.svg#a"/></svg>',
  styleUrl: '<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:url(https://x.y/p.svg#g)}</style><rect class="a" width="9" height="9"/></svg>',
  styleImport: '<svg xmlns="http://www.w3.org/2000/svg"><style>@import url(x.css);</style></svg>',
  foreignObject: '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject></svg>',
  entity: '<?xml version="1.0"?><!DOCTYPE svg [<!ENTITY a "x">]><svg xmlns="http://www.w3.org/2000/svg"><text>&a;</text></svg>',
  dataFill: '<svg xmlns="http://www.w3.org/2000/svg"><rect fill="url(data:image/png;base64,AAA)" width="9" height="9"/></svg>',
  anchor: '<svg xmlns="http://www.w3.org/2000/svg"><a href="javascript:alert(1)"><rect width="9" height="9"/></a></svg>',
  xhtmlScript: '<svg xmlns="http://www.w3.org/2000/svg"><h:script xmlns:h="http://www.w3.org/1999/xhtml">alert(1)</h:script></svg>',
};

test('tasarım programı SVG çıktıları kabul, tehlikeli SVG red', async () => {
  const p = await browser.newPage(); await p.goto(base + '?lang=tr'); await p.waitForFunction(() => typeof svgSafe === 'function');
  const run = src => p.evaluate(s => { try { const o = svgSafe(s), out = atob(o.data.split(',')[1]); return { ok: true, out }; } catch (e) { return { ok: false, msg: e.message }; } }, src);
  for (const [name, src] of Object.entries(GOOD)) { const r = await run(src); assert.equal(r.ok, true, name + ': ' + r.msg); assert(!/<sodipodi:|inkscape:label|<metadata|<script/i.test(r.out), name + ": " + r.out.slice(0, 200)); }
  for (const [name, src] of Object.entries(BAD)) { const r = await run(src); assert.equal(r.ok, false, name + ' kabul edildi'); }
  await p.close();
});

test('reddedilen SVG mesajı telefonda ilk ekranda görünür', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'svg-')), file = path.join(dir, 'kotu.svg'); await writeFile(file, BAD.script);
  for (const lang of ['tr', 'en']) {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(base + '?lang=' + lang);
    await p.waitForSelector('#unifiedUpload', { state: 'attached' }); await p.setInputFiles('#unifiedUpload', file);
    await p.waitForFunction(() => { const h = document.getElementById('uploadRecovery'); return h && !h.hidden; }, null, { timeout: 15000 });
    const r = await p.evaluate(() => { const b = document.getElementById('uploadRecovery').getBoundingClientRect(); return { top: b.top, bottom: b.bottom, text: document.getElementById('uploadRecoveryText').innerText }; });
    assert(r.top >= 0 && r.bottom <= 844, lang + ' kutu görünür alanda değil: ' + JSON.stringify(r));
    assert.match(r.text, lang === 'tr' ? /SVG dosyası açılamadı/ : /SVG file could not be opened/);
    await p.close();
  }
});
