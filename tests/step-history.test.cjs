'use strict';
// Adımlar tarayıcı geçmişine yazılır; uygulama içi geri düğmeleri geçmişte geri gider; çıkışta kaydedilmemiş tasarım uyarısı.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const sh = require('../frontend/step-history.js');
test('stack: forward pushes, in-app back maps to history.go, browser pop moves the index', () => {
  const s = sh.createStack('design');
  assert.deepEqual(s.nav('design'), { op: 'none' });
  assert.deepEqual(s.nav('rear'), { op: 'push', idx: 1 });
  assert.deepEqual(s.nav('fragrance'), { op: 'push', idx: 2 });
  assert.deepEqual(s.nav('pricing'), { op: 'push', idx: 3 });
  assert.deepEqual(s.nav('rear'), { op: 'go', delta: -2, idx: 1 }, 'uygulama içi geri: geçmişte 2 adım geri');
  assert.deepEqual(s.nav('fragrance'), { op: 'push', idx: 2 }, 'yeniden ileri: ileri kayıtlar düşer');
  assert.deepEqual(s.list, ['design', 'rear', 'fragrance']);
  assert.equal(s.pop(0, 'design'), 'design'); assert.equal(s.idx, 0);
  assert.equal(s.pop(2, 'fragrance'), 'fragrance', 'ileri tuşu');
  assert.equal(s.pop(-1, 'design'), null);
  assert.deepEqual(s.nav('design'), { op: 'go', delta: -2, idx: 0 });
});
test('wiring: window.history (not app.js `history` array), no URL change, beforeunload guarded by design/draft/sent', () => {
  const src = fs.readFileSync('frontend/step-history.js', 'utf8'), code = src.replace(/\/\*[\s\S]*?\*\//g, '');
  assert(code.includes('hist = root.history') && !/[^.]\bhistory\.(pushState|go|replaceState)/.test(code));
  assert(/hist\[kind\]\(stateFor\(screen, idx\), ''\)/.test(code), 'adres verilmez');
  assert(code.includes("addEventListener('beforeunload'") && code.includes('hasCustomerDesign') && code.includes('isSaved'));
  assert(fs.readFileSync('frontend/app.js', 'utf8').includes('function hasCustomerDesign(){'));
  assert(fs.readFileSync('frontend/draft-ui.js', 'utf8').includes('api.isSaved='));
  assert(fs.readFileSync('frontend/visitor-requests.js', 'utf8').includes('HijyenLabStepHistory?.markSent()'));
  assert(fs.readFileSync('frontend/foreign-market.js', 'utf8').includes('HijyenLabStepHistory?.markSent()'));
  const html = fs.readFileSync('frontend/index.html', 'utf8');
  assert(html.indexOf('src="step-history.js') > html.indexOf('src="app.js'));
});
