'use strict';
// Madde 10: logo için Yukarı/Ortala/Aşağı düğmeleri ve önizleme seçiliyken ok tuşlarıyla kaydırma (WCAG 2.5.7).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const html = fs.readFileSync('frontend/index.html', 'utf8'), app = fs.readFileSync('frontend/app.js', 'utf8');
test('dikey hizalama düğmeleri mevcut hizalamanın yanında, gizli konum bölümünde', () => {
  const advanced = html.slice(html.indexOf('<details class="advanced">'), html.indexOf('</details>', html.indexOf('<details class="advanced">')));
  for (const [v, label] of [['top', 'Yukarı hizala'], ['middle', 'Dikey ortala'], ['bottom', 'Aşağı hizala']])
    assert.match(advanced, new RegExp('<button data-valign="' + v + '" aria-label="' + label + '"><svg[^>]*aria-hidden="true"'));
  assert.ok(advanced.indexOf('data-align="right"') < advanced.indexOf('data-valign="top"'));
});
test('önizleme klavyeyle seçilebilir; ipucu yalnız ekran okuyucuya', () => {
  assert.match(html, /<canvas id="package"[^>]*tabindex="0"[^>]*aria-describedby="packageKeyHint"/);
  assert.match(html, /<span id="packageKeyHint" class="hlVisuallyHidden">/);
  assert.match(fs.readFileSync('frontend/style.css', 'utf8'), /\.hlVisuallyHidden\{position:absolute!important;width:1px;height:1px/);
  assert.match(fs.readFileSync('frontend/style.css', 'utf8'), /#package:focus-visible\{outline:3px solid/);
});
test('ok tuşları yalnız logo varken ve değiştirici tuşsuz çalışır; her basış geri alınabilir', () => {
  assert.match(app, /const LOGO_KEY_STEPS=\{ArrowLeft:\[-1,0\],ArrowRight:\[1,0\],ArrowUp:\[0,-1\],ArrowDown:\[0,1\]\};/);
  assert.match(app, /if\(!d\|\|e\.altKey\|\|e\.ctrlKey\|\|e\.metaKey\|\|!currentLogoPlacement\(\)\)return;e\.preventDefault\(\);if\(!e\.repeat\)remember\(\);/);
  assert.match(app, /function alignLogoVertical\(where\)\{const p=currentLogoPlacement\(\)/);
  assert.match(app, /document\.querySelectorAll\('\[data-valign\]'\)\.forEach/);
});
test('yeni metinler 10 dilde çevrili', () => {
  for (const l of ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) {
    const j = JSON.parse(fs.readFileSync('i18n-src/' + l + '.json', 'utf8'));
    for (const k of ['Dikey hizalama', 'Yukarı hizala', 'Dikey ortala', 'Aşağı hizala', 'Logo eklendiğinde önizleme seçiliyken ok tuşlarıyla logoyu kaydırabilirsiniz; Shift ile daha büyük adım.'])
      assert.ok(j[k] && j[k] !== k, l + ': ' + k);
  }
});
