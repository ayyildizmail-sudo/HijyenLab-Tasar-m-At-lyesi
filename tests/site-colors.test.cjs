'use strict';
// Site renk uyumu (site listesi 3, 15.12.2026): ana düğme sitedeki turuncu hap, WhatsApp yeşili, en küçük yazı 12 px.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const dir = 'frontend', css = f => fs.readFileSync(path.join(dir, f), 'utf8');
test('renk değişkenleri siteyle aynı', () => {
  const s = css('style.css');
  for (const v of ['--cta:#a8420c', '--cta-hover:#8f370a', '--wa:#0f7a3e', '--wa-hover:#1fb857']) assert(s.includes(v), v);
  assert.match(s, /\.primary\{background:var\(--cta\);color:#fff;[^}]*border-radius:999px\}/);
  assert.match(s, /\.primary:hover\{background:var\(--cta-hover\)/);
  assert.match(s, /\.waButton\{background:var\(--wa\)!important;[^}]*border-radius:999px/);
  assert.match(s, /\.waButton:hover\{background:var\(--wa-hover\)!important/);
});
test('ana eylem düğmeleri artık lacivert/mavi değil; WhatsApp düğmeleri site yeşili', () => {
  assert.match(css('welcome-layout.css'), /#focusUpload \{ min-height: 56px; background: var\(--cta, #a8420c\)/);
  assert.match(css('customer-focus.css'), /main \.focusPrimary, main \.simplePrimary > \.focusPrimary \{ background: var\(--cta, #a8420c\)/);
  assert.match(css('customer-theme.css'), /button\.primary\{background:var\(--cta,#a8420c\)/);
  assert.match(css('contact-help.css'), /#contactWhatsApp \{ color: #fff; background: var\(--wa, #0f7a3e\)/);
  assert.match(css('heater-product.css'), /\[href\^="https:\/\/wa\.me\/"\] \{ background: var\(--wa, #0f7a3e\)/);
  for (const [f, s] of [['sample-request.js', "'primary waButton'"], ['reorder.js', "'primary waButton'"], ['visitor-requests.js', 'requestWhatsApp waButton'], ['foreign-market.js', 'foreignWhatsApp waButton']]) assert(css(f).includes(s), f);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) assert(!/#25d366|#1fa855|#1ab957/i.test(css(f)), f + ': eski WhatsApp yeşili kalmamalı');
});
test('hiçbir stil dosyasında 12 px altı yazı yok', () => {
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) {
    for (const m of css(f).matchAll(/font-size:\s*([\d.]+)px/g)) assert(+m[1] >= 12, f + ': ' + m[0]);
  }
});
