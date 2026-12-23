'use strict';
// Site renk uyumu (site listesi 3, 15.12.2026; 18.12.2026 kararı: ana düğme petrol #007c91), WhatsApp yeşili, en küçük yazı 12 px.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const dir = 'frontend', css = f => fs.readFileSync(path.join(dir, f), 'utf8');
test('renk değişkenleri siteyle aynı', () => {
  const s = css('style.css');
  for (const v of ['--cta:#007c91', '--cta-hover:#00687a', '--wa:#25d366', '--wa-hover:#1ebe5a', '--wa-text:#0b2b17']) assert(s.includes(v), v);
  assert.match(s, /\.primary\{background:var\(--cta\);color:#fff;[^}]*border-radius:999px\}/);
  assert.match(s, /\.primary:hover\{background:var\(--cta-hover\)/);
  assert.match(s, /\.waButton\{background:var\(--wa\)!important;[^}]*border-radius:999px/);
  assert.match(s, /\.waButton:hover\{background:var\(--wa-hover\)!important/);
});
test('ana eylem düğmeleri artık lacivert/mavi değil; WhatsApp düğmeleri orijinal WhatsApp yeşili', () => {
  assert.match(css('welcome-layout.css'), /#focusUpload \{ min-height: 56px; background: var\(--cta, #007c91\)/);
  assert.match(css('customer-focus.css'), /main \.focusPrimary, main \.simplePrimary > \.focusPrimary \{ background: var\(--cta, #007c91\)/);
  assert(!css('customer-theme.css').includes('[data-customer-theme]'), 'logo rengine göre boyama yok (17.12.2026)');
  assert.match(css('contact-help.css'), /#contactWhatsApp \{ color: #fff; background: #0f7a3e; \}/); // 23.12.2026 kurul 53: yalnız yardım çubuğu, beyaz simge okunur
  assert.match(css('heater-product.css'), /\[href\^="https:\/\/wa\.me\/"\] \{ background: var\(--wa, #25d366\)/);
  // 17.12.2026: WhatsApp ile ilgili bütün düğmeler orijinal WhatsApp yeşili; yazı okunur koyu yeşil.
  const green = css('whatsapp-green.css');
  for (const id of ['#discussDesign', '#contactProceed', '#photoFrameWhatsapp', '#photoTextCheckWhatsApp', '#noLogoWhatsApp', '#productAdvisorHelp', '#printInksWhatsApp', '#requestWhatsApp', '#photoFailureWhatsApp']) assert(green.includes(id), id);
  assert.match(green, /background: var\(--wa, #25d366\) !important;[^}]*color: var\(--wa-text, #0b2b17\) !important/);
  for (const [f, s] of [['sample-request.js', "'primary waButton'"], ['reorder.js', "'primary waButton'"], ['visitor-requests.js', 'requestWhatsApp waButton']]) assert(css(f).includes(s), f);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) assert(!/#0f7a3e|#1fb857|#1fa855|#1ab957/i.test(f === 'contact-help.css' ? css(f).replace('background: #0f7a3e', '') : css(f)), f + ': eski WhatsApp yeşili kalmamalı'); // 17.12.2026: orijinal #25d366'ya dönüldü
});
test('hiçbir stil dosyasında 12 px altı yazı yok', () => {
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) {
    for (const m of css(f).matchAll(/font-size:\s*([\d.]+)px/g)) assert(+m[1] >= 12, f + ': ' + m[0]);
  }
});
