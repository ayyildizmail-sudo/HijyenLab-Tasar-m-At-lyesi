'use strict';
// Sayfa eksik yüklenince tek uyarı: 11 dil, yalnız kendi betik/stil dosyalarımız, sayfadaki ilk betik.
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const G = require('../frontend/load-guard.js'), I = require('../frontend/i18n/i18n.js');
test('metin her dilde var; dil seçimi atölyeyle aynı', () => {
  for (const lang of ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) {
    assert.equal(G.TEXT[lang].length, 2); assert(G.TEXT[lang].every(t => t.length > 4), lang);
    for (const search of ['?lang=' + lang, '?urun=BM12&lang=' + lang.toUpperCase(), '?lang=xx', '?lang=', '']) for (const list of [[lang + '-XX', 'en'], ['zz'], []]) assert.equal(G.pick(search, list), I.pick(search, list), search + ' ' + list);
  }
  assert.equal(G.pick('?lang=constructor', []), 'en');
});
test('yalnız kendi betik ve stil dosyalarımız eksik sayılır', () => {
  const o = 'https://x.example', e = (tagName, extra) => ({ target: { tagName, ...extra } });
  assert.equal(G.broken(e('SCRIPT', { src: o + '/app.js' }), o), true);
  assert.equal(G.broken(e('LINK', { rel: 'stylesheet', href: o + '/style.css' }), o), true);
  assert.equal(G.broken(e('LINK', { rel: 'icon', href: o + '/i.svg' }), o), false);
  assert.equal(G.broken(e('IMG', { src: o + '/a.png' }), o), false);
  assert.equal(G.broken(e('SCRIPT', { src: 'https://x.example.evil/a.js' }), o), false);
  assert.equal(G.broken({ message: 'Uncaught SyntaxError: Unexpected token', filename: o + '/hl-hemen.js' }, o), true);
  assert.equal(G.broken({ message: 'Uncaught SyntaxError: x', filename: 'chrome-extension://abc/x.js' }, o), false);
  assert.equal(G.broken({ message: 'ResizeObserver loop limit exceeded', filename: o + '/app.js' }, o), false);
});
test('sayfadaki ilk betiktir ve eski yazımla yazılmıştır', () => {
  const html = fs.readFileSync('frontend/index.html', 'utf8'); assert.match(/<script[^>]*>/.exec(html)[0], /^<script src="load-guard\.js\?v=[0-9a-f]{12}">$/);
  require('acorn').parse(fs.readFileSync('frontend/load-guard.js', 'utf8'), { ecmaVersion: 5 });
});
