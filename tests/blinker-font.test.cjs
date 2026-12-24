'use strict';
// Blinker: yerel woff2 (OFL), unicode-range ile latin/latin-ext, font-display:swap, yedek Arial/sans-serif; teklif JPG'si yazı tipini bekler.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const read = f => fs.readFileSync(f, 'utf8');
test('six local woff2 faces (400/600/700 × latin/latin-ext) with unicode-range and swap; no third-party URL', () => {
  const css = read('frontend/blinker.css');
  const faces = css.match(/@font-face\{[^}]+\}/g);
  assert.equal(faces.length, 12);
  // Kiril (RU/BG): ana sitedeki Commissioner dosyası, yalnız Kiril aralığında iner.
  const cyrillic = faces.filter(f => f.includes('commissioner-cyrillic.woff2'));
  assert.equal(cyrillic.length, 3); for (const f of cyrillic) assert(f.includes('U+0400-045F') && !/U\+0000|U\+0370/.test(f));
  assert.equal(fs.readFileSync('frontend/assets/fonts/commissioner-cyrillic.woff2').subarray(0, 4).toString('latin1'), 'wOF2');
  // Yunanca (EL): aynı ailenin Yunan dosyası; sözlükteki bütün Yunan harfleri bu aralıktadır.
  const greek = faces.filter(f => f.includes('commissioner-greek.woff2'));
  assert.equal(greek.length, 3); for (const f of greek) assert(f.includes('U+03A3-03FF') && !/U\+0000|U\+0400/.test(f));
  assert.equal(fs.readFileSync('frontend/assets/fonts/commissioner-greek.woff2').subarray(0, 4).toString('latin1'), 'wOF2');
  assert(!/[\u1f00-\u1fff]/.test(Object.values(JSON.parse(read('i18n-src/el.json'))).join('')), 'çok vurgulu Yunan harfi yok');
  assert(/SIL Open Font License/i.test(read('frontend/licenses/COMMISSIONER-OFL.txt')));
  for (const w of ['400', '600', '700']) for (const r of ['latin', 'latin-ext']) {
    const file = 'frontend/assets/fonts/blinker-' + w + '-' + r + '.woff2';
    assert.equal(fs.readFileSync(file).subarray(0, 4).toString('latin1'), 'wOF2', file);
    const face = faces.find(f => f.includes('url(assets/fonts/blinker-' + w + '-' + r + '.woff2)'));
    assert(face && face.includes('font-weight:' + w) && face.includes('font-display:swap') && /unicode-range:U\+/.test(face), w + ' ' + r);
  }
  assert(!/https?:|\/\/fonts\.|@import/.test(css.replace(/\/\*[\s\S]*?\*\//g, '')));
  assert(/SIL OPEN FONT LICENSE Version 1\.1/.test(read('frontend/licenses/BLINKER-OFL.txt')) && /Blinker/.test(read('frontend/licenses/BLINKER-OFL.txt')));
});
test('UI uses Blinker with Arial fallback; Arabic fallback stack kept; large headings no longer tightly tracked', () => {
  const html = read('frontend/index.html');
  assert(html.indexOf('blinker.css') > 0 && html.indexOf('blinker.css') < html.indexOf('style.css'));
  const style = read('frontend/style.css');
  assert(style.includes('font:16px Blinker,Arial,sans-serif'));
  assert(read('frontend/foreign-market.css').includes('[dir="rtl"] body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,"Noto Sans Arabic","Geeza Pro",Arial,sans-serif}'));
  for (const f of ['frontend/style.css', 'frontend/welcome-layout.css']) {
    for (const m of read(f).matchAll(/letter-spacing:\s*(-[\d.]+)(px|em)/g)) assert(m[2] === 'px' ? +m[1] >= -0.5 : +m[1] >= -0.01, f + ' ' + m[0]);
  }
  assert(html.includes("connect-src 'self'"), 'CSP aynı');
});
test('quote JPG waits for Blinker (document.fonts.load) before drawing and uses it for every quote text', () => {
  const app = read('frontend/app.js'), a = app.indexOf('async function renderQuote(){'), b = app.indexOf("$('downloadQuote').onclick=", a), body = app.slice(a, b);
  const wait = body.indexOf("['400 24px Blinker','700 32px Blinker'].map(f=>fonts.load(f,sample))");
  assert(wait > 0 && wait < body.indexOf("const out=document.createElement('canvas')"), 'document.fonts.load çizimden önce');
  assert(body.includes('new Promise(r=>setTimeout(r,3000))'), 'en çok 3 sn beklenir');
  assert(!/Arial'/.test(body), 'teklif metninde doğrudan Arial kalmadı');
  assert((body.match(/px Blinker, Arial, sans-serif'/g) || []).length >= 10);
  assert(!/Arial'/.test(read('frontend/heater-offer.js')));
  // Ambalaj üzerindeki logo/yazı çizimi (Inter, text-design) değişmez.
  assert(read('frontend/text-design.js').includes("Arial, sans-serif',font:'sans-serif',weight:400"));
});
