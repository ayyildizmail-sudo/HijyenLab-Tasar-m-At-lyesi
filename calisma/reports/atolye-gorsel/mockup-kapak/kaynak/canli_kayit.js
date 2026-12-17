// Canlı önizlemeyi müşteri gözüyle kaydeder: üstten açılış, atölye kutusuna kayma, kapak videosu, "başlatın" tıklaması.
// node canli_kayit.js <scratchpad> <masa|tel>
// Not: test tarayıcısı MP4 (H.264) oynatamadığı için yalnız kapak videosu aynı videonun WebM kopyasıyla verilir; sayfanın geri kalanı canlı siteden gelir.
const {chromium} = require('playwright'); const fs = require('fs');
const S = process.argv[2], ad = process.argv[3], dil = process.argv[4] || 'tr';
const URL = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ana-sayfa/' + (dil === 'tr' ? '' : dil + '/');
const vp = ad === 'masa' ? {width: 1366, height: 768} : {width: 390, height: 844};
const out = S + '/mk/canli_' + (dil === 'tr' ? '' : dil + '_') + ad; fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({viewport: vp, deviceScaleFactor: 2, isMobile: ad === 'tel', hasTouch: ad === 'tel'});
  await pg.addInitScript(() => { const o = HTMLMediaElement.prototype.canPlayType; HTMLMediaElement.prototype.canPlayType = function (t) { return /mp4/.test(t) ? 'probably' : o.call(this, t); }; });
  await pg.route(/atolye-kapak-\w+\.mp4/, r => r.fulfill({path: S + '/mk/canli_' + dil + '.webm', contentType: 'video/webm'}));
  await pg.goto(URL, {waitUntil: 'networkidle'}).catch(() => {});
  await pg.waitForTimeout(800);
  const cdp = await pg.context().newCDPSession(pg); const z = [];
  cdp.on('Page.screencastFrame', f => { z.push(f.metadata.timestamp); fs.writeFileSync(out + '/' + String(z.length - 1).padStart(5, '0') + '.jpg', Buffer.from(f.data, 'base64'));
    cdp.send('Page.screencastFrameAck', {sessionId: f.sessionId}).catch(() => {}); });
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 86, maxWidth: vp.width * 2, maxHeight: vp.height * 2});
  await pg.waitForTimeout(2500);                                     // ilk ekran ve çerez çubuğu
  await pg.locator('.hl-cerez button:visible').last().click({timeout: 3000}).catch(() => {});
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => new Promise(res => { const el = document.querySelector('.hl-at .hl-baslat'); const r = el.getBoundingClientRect();
    const hedef = scrollY + r.top + r.height / 2 - innerHeight / 2, bas = scrollY, t0 = performance.now(), sure = 4200;
    (function a() { const k = Math.min(1, (performance.now() - t0) / sure), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      scrollTo(0, bas + (hedef - bas) * e); if (k < 1) requestAnimationFrame(a); else res(); })(); }));
  await pg.waitForTimeout(24000);                                    // ilk tur + birkaç logo
  const bx = await (await pg.$('.hl-at .hl-baslat-i')).boundingBox();
  await pg.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, {steps: 20}); await pg.waitForTimeout(500);
  if (ad === 'tel') await pg.tap('.hl-at .hl-baslat-i'); else await pg.click('.hl-at .hl-baslat-i');
  for (let i = 0; i < 16; i++) { await pg.waitForTimeout(500); await pg.mouse.move(vp.width / 2 + (i % 2), vp.height / 2); }  // atölye açılır
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(out + '/zaman.json', JSON.stringify(z));
  await b.close(); console.log(ad, z.length);
})();
