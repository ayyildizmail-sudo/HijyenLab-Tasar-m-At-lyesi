// Derlenmiş önizlemede atölye kutusu: video yükleniyor mu, oynuyor mu, döngü 8. saniyeye dönüyor mu, hareket azaltmada yüklenmiyor mu.
// node kutu_test.js <scratchpad>
const {chromium} = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const S = process.argv[2], root = S + '/wt-pages';
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const tip = f.endsWith('.mp4') ? 'video/mp4' : f.endsWith('.webp') ? 'image/webp' : f.endsWith('.css') ? 'text/css' : undefined;
  const st = fs.statSync(f), rng = q.headers.range;
  if (rng) { const m = /bytes=(\d*)-(\d*)/.exec(rng); const a = +m[1] || 0, b = m[2] ? +m[2] : st.size - 1;
    r.writeHead(206, {'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, ...(tip ? {'Content-Type': tip} : {})});
    return fs.createReadStream(f, {start: a, end: b}).pipe(r); }
  r.writeHead(200, {...(tip ? {'Content-Type': tip} : {}), 'Accept-Ranges': 'bytes', 'Content-Length': st.size}); fs.createReadStream(f).pipe(r); }).listen(8890);
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium'}).catch(() => chromium.launch());
  for (const [dil, yol] of [['tr', '/ana-sayfa/'], ['ar', '/ana-sayfa/ar/'], ['de', '/ana-sayfa/de/']]) {
    for (const [ad, vp] of [['masa', {width: 1366, height: 768}], ['tel', {width: 390, height: 844}]]) {
      const pg = await b.newPage({viewport: vp, deviceScaleFactor: 1, isMobile: ad === 'tel'});
      await pg.addInitScript(() => { const o = HTMLMediaElement.prototype.canPlayType; HTMLMediaElement.prototype.canPlayType = function (t) { return /mp4/.test(t) ? 'probably' : o.call(this, t); }; });
      await pg.route('**/*', r => { const u = r.request().url();
        const m = u.match(/github\.io\/HijyenLab-Tasar-m-At-lyesi\/([^?#]*)/);
        if (m) { const mv = m[1].match(/atolye-kapak-(\w+)\.mp4/); if (mv) return r.fulfill({path: S + '/mk/test_' + mv[1] + '.webm', contentType: 'video/webm'});
          const f = path.join(root, m[1]); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({path: f}); }
        if (u.startsWith('http://localhost')) return r.continue(); return r.abort(); });
      await pg.goto('http://localhost:8890' + yol, {waitUntil: 'load'}).catch(() => {});
      await pg.getByRole('button', {name: /Kabul|Accept|Akzeptieren|قبول/}).first().click({timeout: 2000}).catch(() => {});
      const once = await pg.evaluate(() => { const v = document.querySelector('.hl-at .hl-baslat-g video'); return v ? (v.getAttribute('src') || 'yok') : 'video-yok'; });
      await pg.evaluate(() => document.querySelector('.hl-at .hl-baslat').scrollIntoView({block: 'center'}));
      await pg.waitForTimeout(12000);
      const s = await pg.evaluate(() => { const v = document.querySelector('.hl-at .hl-baslat-g video'), g = v.parentNode.getBoundingClientRect();
        return {src: (v.currentSrc || '').split('/').pop(), t: +v.currentTime.toFixed(1), oynuyor: v.parentNode.classList.contains('hl-oynuyor'), w: Math.round(g.width), h: Math.round(g.height), sure: v.duration}; });
      await pg.screenshot({path: `${S}/mk/kt_${dil}_${ad}.png`});
      console.log(dil, ad, 'önce:', once, JSON.stringify(s));
      if (dil === 'tr' && ad === 'masa') {
        await pg.evaluate(() => { const v = document.querySelector('.hl-at .hl-baslat-g video'); v.currentTime = v.duration - 0.3; });
        await pg.waitForTimeout(1500);
        console.log('  döngü sonrası t =', await pg.evaluate(() => document.querySelector('.hl-at .hl-baslat-g video').currentTime.toFixed(1)));
      }
      await pg.close();
    }
  }
  const ctx = await b.newContext({viewport: {width: 1366, height: 768}, reducedMotion: 'reduce'}); const pg = await ctx.newPage();
  await pg.goto('http://localhost:8890/ana-sayfa/', {waitUntil: 'load'}).catch(() => {});
  await pg.evaluate(() => document.querySelector('.hl-at .hl-baslat').scrollIntoView({block: 'center'})); await pg.waitForTimeout(3000);
  console.log('hareket azaltma: video src =', await pg.evaluate(() => document.querySelector('.hl-at .hl-baslat-g video').getAttribute('src')),
    'görsel yüklendi =', await pg.evaluate(() => document.querySelector('.hl-at .hl-baslat-g img').complete && document.querySelector('.hl-at .hl-baslat-g img').naturalWidth));
  await b.close(); srv.close();
})();
