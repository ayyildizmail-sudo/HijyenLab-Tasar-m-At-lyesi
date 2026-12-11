'use strict';
// "HijyenLab'a dön" bağlantısı seçili dile göre: tr → kök, diğerleri → /<dil>/
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const sr = require('../frontend/site-return.js');
test('language targets', () => {
  assert.equal(sr.target('tr'), 'https://www.hijyenlab.com/');
  for (const l of ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) assert.equal(sr.target(l), 'https://www.hijyenlab.com/' + l + '/');
  assert.equal(sr.target('EN'), 'https://www.hijyenlab.com/en/');
  for (const l of [undefined, null, '', 'zz', '../evil', 'tr-TR']) assert.equal(sr.target(l), 'https://www.hijyenlab.com/', String(l));
  const i18n = require('../frontend/i18n/i18n.js');
  assert.deepEqual([...i18n.LANGS].filter(l => l !== 'tr').sort(), [...sr.LANGS].sort(), 'i18n dilleriyle aynı');
});
function run(lang, framed) {
  const added = [];
  const el = tag => ({ tagName: tag, children: [], appendChild(c) { this.children.push(c); } });
  const doc = { readyState: 'complete', querySelector: () => null, createElement: el, head: el('head'), body: { firstChild: null, insertBefore(n) { added.push(n); } } };
  const win = { document: doc, HLI18n: { lang } }; win.top = framed ? {} : win;
  vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: win });
  return added;
}
test('full-screen strip links by language; hidden inside the site iframe', () => {
  assert.equal(run('de', false)[0].children[0].href, 'https://www.hijyenlab.com/de/');
  assert.equal(run('tr', false)[0].children[0].href, 'https://www.hijyenlab.com/');
  assert.equal(run('en', true).length, 0);
});
test('gömülüyken (iframe) <html> hl-embedded alır ve şirket başlığı CSS ile gizlenir', () => {
  const cls = new Set();
  const doc = { readyState: 'complete', documentElement: { classList: { add: c => cls.add(c) } }, querySelector: () => null };
  const win = { document: doc, HLI18n: { lang: 'tr' }, top: {} };
  vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: win });
  assert.ok(cls.has('hl-embedded'));
  const own = new Set(); const self = { document: { ...doc, documentElement: { classList: { add: c => own.add(c) } }, createElement: () => ({ appendChild() {} }), head: { appendChild() {} }, body: { firstChild: null, insertBefore() {} } }, HLI18n: { lang: 'tr' } }; self.top = self;
  vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: self });
  assert.equal(own.has('hl-embedded'), false);
  assert.match(fs.readFileSync('frontend/first-viewport.css', 'utf8'), /html\.hl-embedded \.companyHeader\{display:none!important\}/);
});
