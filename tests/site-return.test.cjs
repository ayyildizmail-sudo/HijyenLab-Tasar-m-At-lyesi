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
  const el = tag => ({ tagName: tag, children: [], attrs: {}, appendChild(c) { this.children.push(c); }, setAttribute(k, v) { this.attrs[k] = v; } });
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
test('şerit ekran okuyucuya gezinme bölümü olarak tanıtılır (Madde 23)', () => {
  const strip = run('tr', false)[0];
  assert.equal(strip.tagName, 'nav'); assert.equal(strip.attrs['aria-label'], 'HijyenLab'); assert.equal(strip.className, 'hlDonus');
});
test('gömülüyken (iframe) <html> hl-embedded alır ve şirket başlığı CSS ile gizlenir', () => {
  const cls = new Set();
  const doc = { readyState: 'complete', documentElement: { classList: { add: c => cls.add(c) } }, querySelector: () => null };
  const win = { document: doc, HLI18n: { lang: 'tr' }, top: {} };
  vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: win });
  assert.ok(cls.has('hl-embedded'));
  const own = new Set(); const self = { document: { ...doc, documentElement: { classList: { add: c => own.add(c) } }, createElement: () => ({ appendChild() {}, setAttribute() {} }), head: { appendChild() {} }, body: { firstChild: null, insertBefore() {} } }, HLI18n: { lang: 'tr' } }; self.top = self;
  vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: self });
  assert.equal(own.has('hl-embedded'), false);
  assert.match(fs.readFileSync('frontend/first-viewport.css', 'utf8'), /html\.hl-embedded \.companyHeader\{display:none!important\}/);
});
// Madde 8: telefonda tam ekran açılışta ?geri= müşteriyi geldiği HijyenLab sayfasına götürür; başka adresler yok sayılır.
test('?geri= yalnız HijyenLab adreslerini kabul eder', () => {
  const q = u => '?lang=tr&geri=' + encodeURIComponent(u);
  assert.equal(sr.backTarget(q('https://www.hijyenlab.com/urunler/rulo-islak-havlu/')), 'https://www.hijyenlab.com/urunler/rulo-islak-havlu/');
  assert.equal(sr.backTarget(q('https://hijyenlab.com/de/?x=1#a')), 'https://hijyenlab.com/de/?x=1#a');
  assert.equal(sr.backTarget(q('https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ana-sayfa/en/')), 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ana-sayfa/en/');
  for (const bad of ['http://www.hijyenlab.com/', 'https://evil.com/', 'https://www.hijyenlab.com.evil.com/', 'https://evilhijyenlab.com/',
    'https://user:pw@www.hijyenlab.com/', 'https://www.hijyenlab.com:8443/', 'javascript:alert(1)', '//www.hijyenlab.com/', '/yol',
    'https://ayyildizmail-sudo.github.io/baska-depo/', 'https://www.hijyenlab.com/' + 'a'.repeat(600)])
    assert.equal(sr.backTarget(q(bad)), null, bad);
  for (const s of ['', '?lang=tr', '?geri=', undefined, null]) assert.equal(sr.backTarget(s), null, String(s));
});
test('geçerli ?geri= varken şerit "← Geri dön" olur ve o sayfaya gider; gömülüyken şerit yok', () => {
  function runWith(search, framed) {
    const added = [];
    const el = tag => ({ tagName: tag, children: [], attrs: {}, appendChild(c) { this.children.push(c); }, setAttribute(k, v) { this.attrs[k] = v; } });
    const doc = { readyState: 'complete', querySelector: () => null, createElement: el, documentElement: { classList: { add() {} } }, head: el('head'), body: { firstChild: null, insertBefore(n) { added.push(n); } } };
    const win = { document: doc, HLI18n: { lang: 'de' }, location: { search }, URLSearchParams }; win.top = framed ? {} : win;
    vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: win, URL });
    return added;
  }
  const a = runWith('?geri=' + encodeURIComponent('https://www.hijyenlab.com/de/produkte/'), false)[0].children[0];
  assert.equal(a.href, 'https://www.hijyenlab.com/de/produkte/'); assert.equal(a.textContent, '← Geri dön');
  const b = runWith('?geri=' + encodeURIComponent('https://evil.com/'), false)[0].children[0];
  assert.equal(b.href, 'https://www.hijyenlab.com/de/'); assert.equal(b.textContent, '← HijyenLab’a dön');
  assert.equal(runWith('?geri=' + encodeURIComponent('https://www.hijyenlab.com/'), true).length, 0);
});
test('"← Geri dön" 10 dilde çevrili', () => {
  for (const l of ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) {
    const j = JSON.parse(fs.readFileSync('i18n-src/' + l + '.json', 'utf8'));
    assert.ok(j['← Geri dön'] && j['← Geri dön'] !== '← Geri dön', l);
  }
});
test('şirket başlığındaki www.hijyenlab.com bağlantısı seçili dilin sayfasını açar', () => {
  const selector = '.companyInformation a[href^="https://www.hijyenlab.com"]';
  assert.match(fs.readFileSync('frontend/index.html', 'utf8'), /class="companyInformation">(?:(?!<\/div>).)*<a href="https:\/\/www\.hijyenlab\.com" target="_blank"/s, 'sayfada bağlantı var');
  for (const [lang, href] of [['de', 'https://www.hijyenlab.com/de/'], ['ar', 'https://www.hijyenlab.com/ar/'], ['tr', 'https://www.hijyenlab.com/']]) {
    const site = { href: 'https://www.hijyenlab.com' }, el = () => ({ appendChild() {}, setAttribute() {} });
    const win = { document: { readyState: 'complete', querySelector: q => q === selector ? site : null, createElement: el, head: el(), body: { firstChild: null, insertBefore() {} } }, HLI18n: { lang } }; win.top = win;
    vm.runInNewContext(fs.readFileSync('frontend/site-return.js', 'utf8'), { window: win });
    assert.equal(site.href, href, lang);
  }
});
