// Paket fotoğrafı (24 Aralık 2026): çerçeve paketteki logoya oturur, paket rengi zemin olur, masa/paket mürekkep sanılmaz.
// Bütün fotoğraflar yapaydır (tests/helpers/package-scene.cjs).
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { scene } = require('./helpers/package-scene.cjs'), P = require('../frontend/photo-package.js'), S = require('../frontend/photo-ink-separation.js'), F = require('../frontend/photo-frame.js');
const find = o => { const s = scene({ w: 900, h: 1200, ...o }); return { ...s, pack: P.detect(s.data, s.w, s.h) }; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), near = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
function cut(s, rect) {
  const b = F.pixelBox(rect, s.w, s.h), d = new Uint8ClampedArray(b.sw * b.sh * 4);
  for (let y = 0; y < b.sh; y++) d.set(s.data.subarray(4 * ((b.sy + y) * s.w + b.sx), 4 * ((b.sy + y) * s.w + b.sx + b.sw)), 4 * y * b.sw);
  const inPack = !!s.pack && P.isolate(d, b.sw, b.sh, rect, s.pack), r = S.separate(d, b.sw, b.sh, { smooth: true });
  const moved = !!(r.quality?.skew?.applied || r.quality?.perspective?.applied || r.quality?.cylinder?.applied || r.quality?.frame?.turned || r.quality?.lines);
  return { d, w: b.sw, h: b.sh, inPack, r, missing: r.data ? P.missingInk(d, b.sw, b.sh, r.data, r.width, r.height, moved) : null };
}
// Logo 900×1200 sahnede yaklaşık x .27–.60, y .39–.63; üst/alt kenar yazıları gövdenin %4'ünde.
const fits = r => r.x0 > 0.2 && r.x0 < 0.29 && r.x1 > 0.58 && r.x1 < 0.67 && r.y0 > 0.355 && r.y0 < 0.4 && r.y1 > 0.62 && r.y1 < 0.67;

for (const [name, o] of Object.entries({
  sarı: { pack: '#f0be1e' }, kırmızı: { pack: '#c8202c', ink: '#ffffff' }, yeşil: { pack: '#1f7a45', ink: '#ffffff' }, siyah: { pack: '#1b1b1d', ink: '#d9b45a' },
  'sarı, ahşap masa': { pack: '#f0be1e', table: '#8a5a34', wood: true }, 'sarı, parlama ve gölge': { pack: '#f0be1e', glare: true }, 'sarı, eğik': { pack: '#f0be1e', tilt: 12 }
})) test(`${name}: çerçeve logoya oturur, renk paketten alınır`, () => {
  const { pack } = find(o); assert.ok(pack, 'paket bulunmalı');
  assert.ok(fits(pack.rect), 'çerçeve: ' + JSON.stringify(pack.rect));
  assert.equal(pack.colored, true); assert.ok(near(pack.color, o.pack) < 18, `${pack.color} ~ ${o.pack}`);
});
const DIM = [0.694, 0.678, 0.645];   // loş oda: beyaz masa #aaa69e görünür
test('loş fotoğrafta paket rengi beyaz masaya göre aydınlatılır; koyu paketler koyu kalır', () => {
  for (const [pack, ink] of [['#f2e03b', '#1c1814'], ['#c8202c', '#ffffff'], ['#6e1426', '#ffffff'], ['#14234f', '#ffffff'], ['#1b1b1d', '#d9b45a']]) {
    const r = find({ pack, ink, table: '#f5f5f5', dim: DIM }).pack; assert.ok(r && r.colored, pack); assert.ok(near(r.color, pack) < 12, `${r.color} ~ ${pack}`);
  }
  assert.equal(find({ pack: '#f4f4f2', table: '#f5f5f5', dim: DIM, ink: '#b01020' }).pack?.colored || false, false, 'loş beyaz paket renkli sayılmaz');
});
test('renkli masa beyaz sanılmaz; ölçü yoksa yalnız hakiye dönen sarı sınırlı açılır', () => {
  assert.ok(near(find({ pack: '#c8202c', ink: '#ffffff', table: '#a9c4e4' }).pack.color, '#c8202c') < 12);
  const wood = find({ pack: '#f2e03b', table: '#8a5a34', wood: true, dim: DIM }).pack; assert.ok(rgb(wood.color)[0] > 210 && near(wood.color, '#a99926') > 60, wood.color);
  for (const c of ['#14234f', '#6e1426', '#1b1b1d', '#b98a57', '#1d4fa3', '#1f7a45']) assert.deepEqual(P.lighten(rgb(c), [140, 90, 50]), rgb(c), c + ' ahşap masada değişmez');
});
test('kenardaki küçük düz yazı çerçeveye alınmaz, logoya yakın kavisli yazı içeride kalır', () => {
  for (const o of [{ edge: 0.4 }, { edge: 0.38 }, { edge: 0.39, tilt: 8 }, { edge: 0.39, pack: '#c8202c', ink: '#ffffff' }, { edge: 0.4, dim: DIM, table: '#f5f5f5', pack: '#f2e03b' }]) {
    const s = find(o); assert.ok(s.pack.rect.y0 > 0.375 && s.pack.rect.y0 < 0.4, JSON.stringify([o, s.pack.rect])); assert.ok(s.pack.rect.y1 > 0.62);
    if (o.tilt) continue;
    // Kavisli yazının altı harfi, oval ve alt yazının yedi harfi: en az 14 ayrı parça; eksik uyarısı çıkmaz.
    const c = cut(s, s.pack.rect); assert.ok(c.r.ok && c.r.reliable); assert.equal(c.missing, 0);
    let n = 0; const seen = new Uint8Array(c.r.width * c.r.height);
    for (let i = 0; i < seen.length; i++) if (!seen[i] && c.r.data[4 * i + 3] > 128) { let size = 0; const q = [i]; seen[i] = 1; while (q.length) { const k = q.pop(), x = k % c.r.width; size++; for (const m of [x ? k - 1 : -1, x < c.r.width - 1 ? k + 1 : -1, k - c.r.width, k + c.r.width]) if (m >= 0 && m < seen.length && !seen[m] && c.r.data[4 * m + 3] > 128) { seen[m] = 1; q.push(m); } } if (size > 60) n++; }
    assert.ok(n >= 14 && n <= 15, 'parça sayısı ' + n);
  }
  // Emin olunamazsa içeride: yazı logoya bitişikse çerçeve onu da kapsar.
  assert.ok(find({ edge: 0.365 }).pack.rect.y0 < 0.375);
});
test('beyaz paket: çerçeve oturur, zemin rengi önerilmez', () => {
  for (const o of [{ pack: '#f4f4f2', table: '#9a6a3c', wood: true, ink: '#b01020' }, { pack: '#fbfbfa', table: '#8d9094', ink: '#103a8a' }]) { const { pack } = find(o); assert.ok(pack && fits(pack.rect)); assert.equal(pack.colored, false); }
});
test('ortadaki geniş çerçeve de masayı içerse bile sarı kutu çıkmaz, kavisli yazı kaybolmaz', () => {
  const s = find({}); 
  for (const rect of [s.pack.rect, F.DEFAULT_RECT]) { const c = cut(s, rect); assert.equal(c.inPack, true); assert.ok(c.r.ok && c.r.reliable); assert.equal(c.r.inks.length, 1, String(c.r.inks)); assert.ok(near(c.r.inks[0], '#191919') < 30); assert.equal(c.missing, 0); assert.equal(P.boxedGround(c.r.data, c.r.width, c.r.height, c.r.box, c.r.inks), false); }
});
test('kaybolan yazı fark edilir', () => {
  const s = find({}), c = cut(s, s.pack.rect), out = Uint8ClampedArray.from(c.r.data);
  for (let y = 0; y < c.r.height * 0.22; y++) for (let x = 0; x < c.r.width; x++) out[4 * (y * c.r.width + x) + 3] = 0;
  assert.ok(P.missingInk(c.d, c.w, c.h, out, c.r.width, c.r.height) >= 3);
  assert.ok(P.missingInk(c.d, c.w, c.h, out, c.r.width, c.r.height, true) >= 3, 'eğimi düzeltilmiş sonuçta da');
});
test('kutulu logo kutusundan ayrılmaz: beyaz pakette kutu mürekkep kalır, kâğıda basılı kutu paket sayılmaz', () => {
  const a = find({ pack: '#fafafa', table: '#8a8f95', box: '#c8202c', ink: '#ffffff', small: false, logoK: 0.7 });
  assert.equal(a.pack.colored, false); const tight = cut(a, a.pack.rect);
  assert.equal(P.foreignGround('#fa0012', a.pack), true); assert.equal(P.foreignGround('#fa0012', { rgb: [202, 32, 44], colored: true }), false); assert.equal(P.foreignGround('#fa0012', { rgb: [242, 192, 30], colored: true }), true); assert.equal(P.foreignGround(null, a.pack), false);
  let c = tight; if (P.foreignGround(c.r.ground, a.pack)) { const q = P.padded(c.d, c.w, c.h, a.pack); c = { r: S.separate(q.data, q.width, q.height, { smooth: true }) }; }
  assert.equal(c.r.ground, null); assert.equal(c.r.inks.length, 1); assert.ok(rgb(c.r.inks[0])[0] > 180 && rgb(c.r.inks[0])[1] < 60, 'kırmızı kutu durur'); assert.ok(c.r.quality.coverage > 0.2);
  assert.equal(find({ pack: '#fafafa', table: '#fafafa', size: [1.2, 1.1], at: [0.5, 0.5], box: '#c8202c', ink: '#ffffff', small: false, logoK: 0.7 }).pack, null);
});
test('paket olmayan görsellerde karar verilmez: yakın çekim, boş paket, tabela, ekran görüntüsü, temiz logo', () => {
  assert.equal(find({ size: [1.4, 1.4], at: [0.5, 0.5] }).pack, null); assert.equal(find({ art: false, small: false }).pack, null);
  const { LOGOS, SCENES, rng } = require('./benchmark/generate.cjs');
  for (const name of ['tabela', 'ekranGoruntusu', 'temizDosya']) for (const l of ['twoLine', 'italicSwoosh']) { const r = rng(11), c = SCENES[name](LOGOS[l](r), r).canvas; assert.equal(P.detect(c.getContext('2d').getImageData(0, 0, c.width, c.height).data, c.width, c.height), null, name); }
});
test('içinde yazı olan düz kutu sonucu tanınır, kutusuz logo tanınmaz', () => {
  const w = 100, h = 60, d = new Uint8ClampedArray(w * h * 4); for (let p = 0; p < w * h; p++) { const x = p % w, y = (p - x) / w, ink = x > 30 && x < 70 && y > 20 && y < 40; d.set(ink ? [25, 25, 25, 255] : [240, 183, 0, 255], 4 * p); }
  assert.equal(P.boxedGround(d, w, h, [0, 0, w, h], ['#f0b700', '#191919']), true); assert.equal(P.boxedGround(d, w, h, [31, 21, 70, 40], ['#191919']), false);
});
test('aynı fotoğraf aynı sonucu verir; ağ ve depolama kullanılmaz', () => {
  assert.deepEqual(find({}).pack.rect, find({}).pack.rect);
  const src = fs.readFileSync(path.join(__dirname, '../frontend/photo-package.js'), 'utf8'); for (const b of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'sendBeacon', 'localStorage', 'indexedDB', 'import(']) assert.ok(!src.includes(b), b);
});
