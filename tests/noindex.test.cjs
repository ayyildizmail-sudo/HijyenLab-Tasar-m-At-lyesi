'use strict';
// Atölye sayfaları arama motorunda ayrı sayfa olarak çıkmaz (site final değerlendirme 22. madde, 16.12.2026).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
test('her atölye HTML sayfasında robots noindex var', () => {
  const pages = fs.readdirSync('frontend').filter(f => f.endsWith('.html'));
  assert(pages.includes('index.html'));
  for (const f of pages) assert.equal((fs.readFileSync('frontend/' + f, 'utf8').match(/<meta name="robots" content="noindex">/g) || []).length, 1, f);
});
