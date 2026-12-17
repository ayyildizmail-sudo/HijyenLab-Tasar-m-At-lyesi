// Özgün çözünürlükteki düz palet: ince ağ/tram desenli düz logo, küçültülünce gri gürültü gibi görünse de fotoğraf sayılmaz.
// Örnekler burada piksel piksel üretilir; müşteri görseli yoktur.
'use strict';
const assert = require('assert/strict');
const B = require('../frontend/background.js');
const W = 300, H = 160;
function image(paint) { const d = new Uint8ClampedArray(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = paint(x, y), p = 4 * (y * W + x); d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = 255; } return d; }
let seed = 11; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
// İnce ağ: 3 piksellik siyah/beyaz kafes, daire içinde.
const lattice = image((x, y) => Math.hypot(x - 80, y - 80) < 70 && ((x + y) % 6 < 3) !== ((x - y + 600) % 6 < 3) ? [0, 0, 0] : [255, 255, 255]);
const r = B.inspectNativePalette(lattice, W, H);
assert.equal(r.flat, true, 'ince ağ düz palet: ' + JSON.stringify(r));
// Kenar yumuşatmalı düz logo da düz.
const aa = image((x, y) => { const d = Math.hypot(x - 150, y - 80) - 50; const t = Math.max(0, Math.min(1, d + 0.5)); return [Math.round(230 + 25 * t), Math.round(20 + 235 * t), Math.round(30 + 225 * t)]; });
assert.equal(B.inspectNativePalette(aa, W, H).flat, true, 'kenar yumuşatmalı düz logo');
// Fotoğraf gibi gürültülü ton ve sürekli geçiş düz değildir.
const noisy = image((x, y) => { const v = 120 + 60 * Math.sin(x / 17) + (rnd() - 0.5) * 30; return [v, v * 0.8, v * 0.6]; });
assert.equal(B.inspectNativePalette(noisy, W, H).flat, false, 'fotoğraf tonu düz değil');
const ramp = image(x => [Math.round(255 * x / W), 80, 255 - Math.round(255 * x / W)]);
assert.equal(B.inspectNativePalette(ramp, W, H).flat, false, 'sürekli geçiş düz değil');
// Geçersiz ve çok küçük girdi.
assert.equal(B.inspectNativePalette(new Uint8ClampedArray(10), W, H).flat, false);
const tiny = new Uint8ClampedArray(16 * 16 * 4); assert.equal(B.inspectNativePalette(tiny, 16, 16).flat, false, 'saydam görsel');
console.log('native-palette: tamam');
