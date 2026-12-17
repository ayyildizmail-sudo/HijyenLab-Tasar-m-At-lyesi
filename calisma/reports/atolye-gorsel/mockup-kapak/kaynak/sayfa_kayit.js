// Ana sayfayı müşteri gözüyle kaydeder: üstten açılır, atölye kutusuna kayar, kapak videosu kutuda oynar.
// Kullanım: node sayfa_kayit.js <scratchpad> <tema> <masa|tel>
const {chromium} = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const S = process.argv[2], tm = process.argv[3], ad = process.argv[4], buyuk = process.argv[5] === 'buyuk', root = S + '/wt-pages';
const port = 8800 + Math.floor(Math.random() * 900);
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.end(fs.readFileSync(f)); }).listen(port);
const vp = ad === 'masa' ? {width: 1366, height: 768} : {width: 390, height: 844};
const out = S + '/mk/kayit_' + tm + '_' + ad + (buyuk ? '_b' : ''); fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({viewport: vp, deviceScaleFactor: 2, isMobile: ad === 'tel', hasTouch: ad === 'tel'});
  await pg.route('**/*', r => { const u = r.request().url();
    if (/kapak-video\.webm/.test(u)) return r.fulfill({body: fs.readFileSync(S + '/mk/uc2_' + tm + '.webm'), contentType: 'video/webm'});
    if (/atolye-onizleme-tr\.webp/.test(u)) return r.fulfill({body: fs.readFileSync(S + '/mk/v_u2' + tm + '.webp'), contentType: 'image/webp'});
    const m = u.match(/github\.io\/HijyenLab-Tasar-m-At-lyesi\/([^?#]*)/);
    if (m) { const f = path.join(root, m[1]); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({body: fs.readFileSync(f)}); }
    if (u.startsWith('http://localhost')) return r.continue(); return r.abort(); });
  await pg.goto('http://localhost:' + port + '/ana-sayfa/', {waitUntil: 'load'}).catch(() => {});
  if (buyuk) await pg.addStyleTag({content: '@media (min-width:601px){html body .hl-at .hl-baslat{grid-template-columns:1fr !important;grid-template-areas:"g" "i" "b" "s" !important;grid-template-rows:auto !important;min-height:0 !important;row-gap:10px !important;padding:28px 28px 34px !important}html body .hl-at .hl-baslat .hl-baslat-g{height:auto !important;aspect-ratio:1680/860 !important;max-width:900px !important;margin:0 auto 10px !important}}'});
  await pg.evaluate(() => { const im = document.querySelector('img.hl-baslat-g'); const v = document.createElement('video');
    v.className = im.className; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = '/kapak-video.webm';
    im.replaceWith(v); window.__v = v; });
  await pg.waitForFunction(() => window.__v.readyState >= 3, null, {timeout: 20000});
  await pg.getByRole('button',{name:'Kabul et'}).first().click({timeout:3000}).catch(()=>{});
  await pg.waitForTimeout(500);
  const cdp = await pg.context().newCDPSession(pg); const kareler = [];
  cdp.on('Page.screencastFrame', async f => { kareler.push(f.metadata.timestamp); fs.writeFileSync(out + '/' + String(kareler.length - 1).padStart(5, '0') + '.jpg', Buffer.from(f.data, 'base64'));
    cdp.send('Page.screencastFrameAck', {sessionId: f.sessionId}).catch(() => {}); });
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 88, maxWidth: vp.width * 2, maxHeight: vp.height * 2, everyNthFrame: 1});
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => new Promise(res => { const el = document.querySelector('#tasarim-atolyesi'); const r = el.getBoundingClientRect();
    const hedef = window.scrollY + r.top + r.height / 2 - innerHeight / 2, bas = window.scrollY, t0 = performance.now(), sure = 2600;
    (function ad() { const k = Math.min(1, (performance.now() - t0) / sure), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      window.scrollTo(0, bas + (hedef - bas) * e); if (k < 1) requestAnimationFrame(ad); else res(); })(); }));
  await pg.waitForTimeout(400);
  await pg.evaluate(() => { window.__v.currentTime = 0; return window.__v.play(); });
  await pg.waitForFunction(() => window.__v.ended, null, {timeout: 60000}).catch(() => {});
  await pg.waitForTimeout(800);
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(out + '/zaman.json', JSON.stringify(kareler));
  await b.close(); srv.close(); console.log(tm, ad, kareler.length);
})();
