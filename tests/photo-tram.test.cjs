// Tram (yarım ton) deseni: renkli zemin mürekkebinin beyaza açılmış tekrar eden tonu ambalaja aynen taşınır ve
// baskı rengi sayılmaz. Örnekler burada piksel piksel üretilir (belirlenimli gürültü); müşteri fotoğrafı yoktur.
'use strict';
const assert = require('assert/strict');
const S = require('../frontend/photo-ink-separation.js');
const P = require('../frontend/print-inks.js');

let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const BLUE = [20, 70, 160], WHITE = [235, 238, 240], mix = a => BLUE.map((v, i) => v + (WHITE[i] - v) * a);
function scene(w, h, paint, noise = 8) {
  seed = 7; const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const rgb = paint(x, y), p = 4 * (y * w + x);
    for (let c = 0; c < 3; c++) data[p + c] = rgb[c] + (rnd() - 0.5) * noise;
    data[p + 3] = 255;
  }
  return data;
}
const W = 600, H = 240;
// Beyaz yazı yerine ortada kalın beyaz bloklar; çevrede düzenli halka deseni (zeminin %30 açılmış tonu).
const word = (x, y) => y >= 95 && y < 145 && x >= 170 && x < 430 && ((x - 170) % 52) < 38;
const ring = (x, y) => { const cx = ((x % 60) + 60) % 60 - 30, cy = ((y % 60) + 60) % 60 - 30, r = Math.hypot(cx, cy); return r >= 9 && r <= 17; };
const nearWord = (x, y) => x >= 150 && x < 450 && y >= 80 && y < 160;
const tramScene = scene(W, H, (x, y) => word(x, y) ? WHITE : !nearWord(x, y) && ring(x, y) ? mix(0.3) : BLUE);
const r = S.separate(tramScene, W, H, { deskew: false, perspective: false, cylinder: false, frame: false, lines: false });
assert.ok(r.ok && r.reliable, 'tram sahnesi güvenilir ayrılmalı: ' + r.reasons);
assert.deepEqual(r.inks, ['#ffffff'], 'tram ayrı mürekkep sayılmaz');
assert.ok(r.quality.tram, 'tram bulunmalı');
assert.ok(Math.abs(r.quality.tram.percent - 70) <= 10, 'tram yüzdesi ≈70: ' + r.quality.tram.percent);
assert.ok(r.quality.tram.parts >= 20, 'halkalar: ' + r.quality.tram.parts);
// Düzenli desen (kafes): zemin deseni olarak döner, logoya boyanmaz; ambalajın bütün renkli zeminine döşenir.
const at = (x, y) => r.data[4 * (y * W + x) + 3];
const pat = r.pattern;
assert.ok(r.quality.tram.lattice && pat, 'kafes bulunmalı');
assert.equal(pat.level, 0.3, 'beyaz oranı');
assert.deepEqual(pat.a.map(Math.round), [60, 0], 'yatay adım');
const bb = pat.b.map(Math.round); assert.ok(bb[1] === 60 && bb[0] % 60 === 0, 'dikey adım: ' + bb);
assert.equal(pat.parts.length, 1, 'kafeste tek öğe'); const sym = pat.parts[0].symbol;
assert.ok(sym.width >= 34 && sym.width <= 44 && sym.height >= 34 && sym.height <= 44, 'sembol boyu: ' + sym.width);
const cov = sym.coverage, sw = sym.width, sc = Math.floor(sw / 2);
assert.ok(cov[sc * sw + sc] < 0.1, 'halkanın ortası boş');
assert.ok(cov[sc * sw + sc + 13] > 0.5, 'halkanın kendisi dolu');
assert.ok(pat.skip.length >= 4, 'logonun çevresindeki boş noktalar atlanır: ' + pat.skip.length);
for (const [i, j] of pat.skip) { const x = pat.origin[0] + i * pat.a[0] + j * pat.b[0], y = pat.origin[1] + i * pat.a[1] + j * pat.b[1]; assert.ok(nearWord(x, y), 'atlanan nokta yazının çevresinde: ' + [x, y]); }
let ringPx = null; for (let y = 0; y < H && !ringPx; y++) for (let x = 0; x < W; x++) if (!nearWord(x, y) && ring(x, y) && Math.hypot((x % 60) - 30, (y % 60) - 30) > 11 && Math.hypot((x % 60) - 30, (y % 60) - 30) < 15) { ringPx = [x, y]; break; }
assert.equal(at(...ringPx), 0, 'kafes deseni logoya boyanmaz');
assert.equal(at(200, 120), 255, 'yazı opak');
assert.equal(at(30, 30), 0, 'zemin saydam');
// Düzensiz serpilmiş desen (kafes yok): logonun dışındaki şerit karo olur, bütün zemine tekrarlanır; logoya boyanmaz.
let s2 = 3; const r2 = () => ((s2 = (s2 * 1103515245 + 12345) % 2147483648) / 2147483648); const C = [];
const nearBox = (x, y) => [[-18, -18], [18, 18], [-18, 18], [18, -18], [0, 0]].some(([dx, dy]) => nearWord(x + dx, y + dy));
for (let t = 0; t < 4000 && C.length < 40; t++) { const x = 22 + r2() * (W - 44), y = 22 + r2() * (H - 44); if (!nearBox(x, y) && C.every(([u, v]) => Math.hypot(u - x, v - y) > 44)) C.push([x, y]); }
const loose = (x, y) => C.some(([u, v]) => { const d = Math.hypot(x - u, y - v); return d >= 9 && d <= 17; });
const lr = S.separate(scene(W, H, (x, y) => word(x, y) ? WHITE : loose(x, y) ? mix(0.3) : BLUE), W, H, { deskew: false, perspective: false, cylinder: false, frame: false, lines: false });
assert.ok(lr.ok && lr.quality.tram && !lr.quality.tram.lattice && lr.quality.tram.tile && lr.pattern, 'düzensiz desen karo olur: ' + JSON.stringify(lr.quality.tram));
assert.deepEqual(lr.inks, ['#ffffff'], 'düzensiz tram da ayrı mürekkep sayılmaz');
const lp = lr.pattern;
assert.ok(lp.parts.length >= 3 && Math.abs(lp.level - 0.3) < 0.051, 'karo parçaları: ' + lp.parts.length);
assert.ok(lp.a[0] > 40 && lp.a[1] === 0 && lp.b[0] === 0 && lp.b[1] > 30, 'karo adımı: ' + lp.a + ' / ' + lp.b);
// Karo, fotoğraftaki yerinde başlar: her karo parçası gerçek bir halkanın merkezinde.
for (const q of lp.parts) assert.ok(C.some(([u, v]) => Math.hypot(u - lp.origin[0] - q.x, v - lp.origin[1] - q.y) < 3), 'karo parçası yerinde: ' + [q.x, q.y]);
// Fotoğrafta desenin görüldüğü bölgede parçalar aynen (local), bütün halkalar yerinde; karo bu bölgenin (clip) dışında sürer.
assert.ok(lp.local.length >= C.length - 2, 'yerel parçalar: ' + lp.local.length + '/' + C.length);
for (const q of lp.local) assert.ok(C.some(([u, v]) => Math.hypot(u - lp.origin[0] - q.x, v - lp.origin[1] - q.y) < 3), 'yerel parça yerinde: ' + [q.x, q.y]);
for (const [u, v] of C) { const x = u - lp.origin[0], y = v - lp.origin[1]; assert.ok(x >= lp.clip[0] && x <= lp.clip[2] && y >= lp.clip[1] && y <= lp.clip[3], 'halka bölge içinde: ' + [u, v]); }
assert.equal(lr.data[4 * (Math.round(C[0][1]) * W + Math.round(C[0][0] + 13)) + 3], 0, 'karo deseni logoya boyanmaz');
assert.ok(lr.box[0] >= 160 && lr.box[2] <= 440, 'kutu yalnız yazı: ' + lr.box);
// Aynı sahne desensiz: tram yok, sonuç değişmez.
const plain = S.separate(scene(W, H, (x, y) => word(x, y) ? WHITE : BLUE), W, H, { deskew: false, perspective: false, cylinder: false, frame: false, lines: false });
assert.ok(plain.ok && !plain.quality.tram, 'desensiz zeminde tram yok');
// Parlama (tek büyük, yumuşak açık leke) desen değildir.
const glare = scene(W, H, (x, y) => word(x, y) ? WHITE : mix(Math.max(0, 0.45 - Math.hypot(x - 80, y - 60) / 160)));
const g = S.separate(glare, W, H, { deskew: false, perspective: false, cylinder: false, frame: false, lines: false });
assert.ok(!g.quality.tram, 'parlama tram sayılmaz');
// Kenar kırıntısı: kesit kenarındaki küçük beyaz benekler (paket ağzının parlaması) atılır; yazı kalır.
const specks = scene(W, H, (x, y) => word(x, y) || (x >= 8 && x < 12 && y % 30 < 6 && y > 20 && y < 220) ? WHITE : BLUE);
const sp = S.separate(specks, W, H, { deskew: false, perspective: false, cylinder: false, frame: false, lines: false });
assert.ok(sp.quality.strayParts >= 3, 'kenar benekleri atılmalı: ' + sp.quality.strayParts);
for (let y = 25; y < 215; y++) assert.equal(sp.data[4 * (y * W + 10) + 3], 0, 'benek kalmamalı y=' + y);
assert.equal(sp.data[4 * (120 * W + 200) + 3], 255, 'yazı kalır');
// Renk sayımı: başka palet renginin (ya da zeminin) beyazla birebir karışımı tramdır, sayılmaz.
assert.deepEqual(P.tramTints({ colors: ['#0053d1', '#4d87df'], count: 2 }, '#0053d1'), { colors: ['#0053d1'], count: 1, tramTints: ['#4d87df'] });
assert.equal(P.tramTints({ colors: ['#e30613', '#f9b4b8'], count: 2 }, '#ffffff').count, 1, 'kırmızının %30 tramı');
assert.equal(P.tramTints({ colors: ['#4d87df'], count: 1 }, '#0053d1').count, 0, 'yalnız zemin tramı: zemin sayımı CombinedInks yapar');
assert.equal(P.tramTints({ colors: ['#e30613', '#ff8fa0'], count: 2 }, '#ffffff').count, 2, 'karışım olmayan pembe ayrı mürekkep');
assert.equal(P.tramTints({ colors: ['#e30613', '#0053d1'], count: 2 }, '#ffffff').count, 2, 'farklı renkler ayrı');
const unsure = { colors: ['#0053d1', '#4d87df'], count: 2, uncertain: true };
assert.equal(P.tramTints(unsure, '#0053d1'), unsure, 'belirsiz tahmine dokunulmaz');
assert.equal(P.tramTints({ colors: ['#000000', '#808080'], count: 2 }, '#ffffff').count, 2, 'siyah + gri: gri ayrı renk kalır');
console.log('photo-tram: tamam', JSON.stringify(r.quality.tram));
