'use strict';
// Hizalama düğmeleri: sola / ortala / sağa için birbirinden farklı, yöne uygun simgeler (site listesi 2).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const html = fs.readFileSync('frontend/index.html', 'utf8'), css = fs.readFileSync('frontend/style.css', 'utf8');
function rects(dir) {
  const m = html.match(new RegExp('<button data-align="' + dir + '" aria-label="[^"]+">(<svg[^]*?</svg>)</button>'));
  assert(m, dir + ' düğmesi SVG simgeli olmalı');
  assert(/aria-hidden="true"/.test(m[1]), 'simge ekran okuyucudan gizli; ad aria-label');
  return [...m[1].matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(r => ({ x: +r[1], w: +r[2] }));
}
test('sola/ortala/sağa simgeleri farklı ve çizgiler doğru kenara dayalı', () => {
  const l = rects('left'), c = rects('center'), r = rects('right');
  assert.equal(l.length, 4); assert.equal(c.length, 4); assert.equal(r.length, 4);
  assert(new Set(l.map(e => e.w)).size > 1, 'çizgi uzunlukları farklı olmalı ki yön görünsün');
  assert(l.every(e => e.x === l[0].x), 'sola: sol kenarlar aynı');
  assert(r.every(e => e.x + e.w === r[0].x + r[0].w), 'sağa: sağ kenarlar aynı');
  assert(c.every(e => Math.abs(e.x + e.w / 2 - 10) < 1e-9), 'ortala: merkezler aynı');
  assert.notDeepEqual(l, r); assert.notDeepEqual(l, c);
  assert(html.includes('aria-label="Sola hizala"') && html.includes('aria-label="Sağa hizala"') && html.includes('aria-label="Ortala"'));
  assert(!html.includes('☰'), 'eski aynı görünen simge kalmamalı');
  assert(!/\[data-align=right\]\{transform:scaleX\(-1\)\}/.test(css), 'aynalama gereksiz');
});
