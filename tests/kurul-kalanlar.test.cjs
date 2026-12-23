/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression test. */
'use strict';
// Kurul 5. grup (23.12.2026): bulanık tek renk, renk kutucuğu, dosya türleri, baskısız yol, kaydırma duyurusu, sonuç satırı.
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const { createCanvas } = require('@napi-rs/canvas'), Flexo = require('../frontend/flexo-design-proposal.js');
const read = f => fs.readFileSync('frontend/' + f, 'utf8');
// Düz şekiller; soft: kenarları beyaza doğru yumuşayan (bulanık) çizim.
function pixels(shapes, soft) {
  const c = createCanvas(420, 200), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 420, 200);
  shapes.forEach(([r, g, b], i) => {
    for (let s = soft; s >= 0; s--) {
      const t = soft ? 1 - s / (soft + 1) : 1, mix = v => Math.round(255 + (v - 255) * t);
      x.fillStyle = `rgb(${mix(r)},${mix(g)},${mix(b)})`; x.fillRect(40 + i * 190 - s, 50 - s, 150 + 2 * s, 24 + 2 * s); x.fillRect(40 + i * 190 - s, 120 - s, 110 + 2 * s, 20 + 2 * s);
    }
  });
  return Flexo.proposePixels(new Uint8ClampedArray(x.getImageData(0, 0, 420, 200).data), 420, 200);
}
const green = value => { const [r, g, b] = [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)); return Math.hypot(r, g - 120, b - 60) < 40; };
test('bulanık tek renkli logo tek mürekkeptir ve soluk tona dönmez', () => {
  const r = pixels([[0, 120, 60]], 14); assert(r.applied, r.reason);
  assert.equal(r.metadata.proposedInkCount, 1); assert(green(r.metadata.actualProposedPalette[0]), r.metadata.actualProposedPalette[0]); assert.equal(r.metadata.blurredSingleInk, true);
});
test('gerçek iki ton iki renk kalır', () => {
  const r = pixels([[20, 50, 130], [137, 152, 192]], 0); assert(r.applied, r.reason);
  assert.equal(r.metadata.proposedInkCount, 2); assert.equal(r.metadata.blurredSingleInk, undefined);
});
test('renk bildirimi kod yerine kutucuk gösterir', () => {
  const ui = read('flexo-design-ui.js'), label = ui.slice(ui.indexOf('function colorLabel'), ui.indexOf('function renderAdaptation'));
  assert.match(label, /swatch\(color\)/); assert.doesNotMatch(label, /toUpperCase|'code'/);
});
test('dosya seçici desteklenen türleri listeler; hata tek yerde görünür', () => {
  const input = /<input[^>]*id="unifiedUpload"[^>]*>/.exec(read('index.html'))[0];
  assert.match(input, /accept="image\/png,image\/jpeg,image\/svg\+xml,application\/pdf,image\/webp,image\/gif,image\/bmp,image\/avif"/);
  assert.doesNotMatch(read('app.js'), /removeAttribute\('accept'\)/);
  assert(read('style.css').includes('main:has(#uploadRecovery:not([hidden])) > #status{display:none}'));
});
test('baskısız yolda tasarım yönergesi yok; kaydırma ve seçim ekran okuyucuya bildirilir', () => {
  assert(read('unprinted-ui.js').includes("blank?'← Baskısız ürüne dön':'← Tasarıma dön'"));
  assert.match(read('experience-ui.js'), /hintText = blank \? '' : isTouch\(\) \? 'Logoyu parmağınızla sürükleyin\.'/);
  assert(read('index.html').includes('<span id="logoMoveStatus" class="hlVisuallyHidden" role="status">'));
  assert.match(read('app.js'), /aria-pressed',String\(state\[b\.dataset\.colorKey\]===b\.dataset\.color\)/);
});
test('sonuç ekranında 2 saat satırı var, baskısızda gizli', () => {
  const ui = read('experience-ui.js'); assert(ui.includes('Tasarımcımız tasarımınızı 2 saat içinde kontrol eder.')); assert(ui.includes('reviewPromise.hidden = blank'));
});
