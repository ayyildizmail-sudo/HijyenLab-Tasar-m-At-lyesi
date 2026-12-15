// Çerçevelenmiş fotoğraf kesitinden düz renkli logo (14 Aralık 2026). Müşteri fotoğrafı depoda yok;
// bütün örnekler burada piksel piksel üretilir (belirlenimli gürültü, ışık düşüşü, gölge).
'use strict';
const assert = require('assert/strict');
const S = require('../frontend/photo-ink-separation.js');

let seed = 11;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
// paint(x, y) → [r, g, b] ve doğruluk etiketi; ışık: soldan sağa düşüş + yumuşak gölge; gürültü ±noise.
function scene(w, h, paint, { light = true, noise = 10 } = {}) {
  seed = 11;
  const data = new Uint8ClampedArray(w * h * 4), truth = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [rgb, t] = paint(x, y), p = y * w + x;
    const shade = light ? 0.8 + 0.2 * (x / w) - 0.1 * Math.exp(-(((x - w * 0.3) / (w * 0.2)) ** 2 + ((y - h * 0.4) / (h * 0.3)) ** 2)) : 1;
    for (let c = 0; c < 3; c++) data[4 * p + c] = rgb[c] * shade + (rnd() - 0.5) * noise;
    data[4 * p + 3] = 255; truth[p] = t;
  }
  return { data, truth, w, h };
}
const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x < x1 && y >= y0 && y < y1;
const rgbOf = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
function accuracy(r, truth, N) { let ok = 0; for (let p = 0; p < N; p++) if ((r.data[4 * p + 3] > 0) === (truth[p] > 0)) ok++; return ok / N; }

// 1) USLUPAK benzeri: karanlık (az pozlanmış) gri plaka, mavi çizgili oval, mavi blok harfler, çizgilerin üstünde
//    koyu harf blokları ve ince siyah yazı. Koyu harfler mavi çizgilerin üstünde de kaybolmamalı.
{
  const W = 360, H = 180, plate = [62, 58, 54], blue = [40, 140, 210], black = [18, 18, 20];
  const sc = scene(W, H, (x, y) => {
    const stripe = inRect(x, y, 10, 15, 110, 165) && (y % 14) < 8;
    const dark = inRect(x, y, 20, 60, 45, 120) || inRect(x, y, 60, 60, 85, 120);            // çizgilerin üstündeki koyu harfler
    const word = (inRect(x, y, 120, 60, 150, 120) || inRect(x, y, 165, 60, 195, 120) || inRect(x, y, 210, 60, 240, 120) || inRect(x, y, 255, 60, 285, 120));
    const text = inRect(x, y, 120, 135, 330, 150) && (x % 11) < 7;
    if (dark || text) return [black, 2];
    if (stripe || word) return [blue, 1];
    return [plate, 0];
  });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.ok, true, JSON.stringify(r.reasons));
  assert.equal(r.reliable, true, 'güvenilir olmalı: ' + JSON.stringify(r.quality) + r.reasons);
  assert.equal(r.inks.length, 2, "iki mürekkep: " + r.inks + JSON.stringify(r.quality));
  const [b1, b2] = r.inks.map(rgbOf), blueInk = b1[2] > b1[0] ? b1 : b2, darkInk = blueInk === b1 ? b2 : b1;
  assert.ok(blueInk[2] > 150 && blueInk[0] < 80, 'mavi: ' + r.inks);
  assert.ok(Math.max(...darkInk) < 60, 'koyu: ' + r.inks);
  assert.equal(r.quality.polarity, 'dark');
  assert.ok(accuracy(r, sc.truth, W * H) > 0.97, 'piksel doğruluğu ' + accuracy(r, sc.truth, W * H));
  // Mavi çizgilerin üstündeki koyu harf blokları (ör. "US") korunur ve koyu boyanır.
  let darkKept = 0, darkAll = 0;
  for (let y = 62; y < 118; y++) for (let x = 22; x < 43; x++) { const p = y * W + x; darkAll++; if (r.data[4 * p + 3] && r.data[4 * p] < 60 && r.data[4 * p + 2] < 60) darkKept++; }
  assert.ok(darkKept / darkAll > 0.95, 'çizgi üstündeki koyu harf ' + (darkKept / darkAll).toFixed(3));
  // Zemin şeffaf; mürekkep düz renk (her mürekkep pikseli iki renkten biri).
  const palette = new Set(r.inks);
  for (let p = 0; p < W * H; p++) if (r.data[4 * p + 3]) assert.ok(palette.has('#' + [0, 1, 2].map(c => r.data[4 * p + c].toString(16).padStart(2, '0')).join('')));
  assert.equal(r.ground, null, 'koyu mürekkepte zemin plakası yok');
  // Belirlenimli: aynı giriş → aynı çıkış.
  const again = S.separate(sc.data, W, H);
  assert.deepEqual(Buffer.from(again.data), Buffer.from(r.data));
}

// 2) Kırmızı ambalajda beyaz harfler: kırmızı küme zemindir, harfler açık mürekkep; zemin rengi plaka olarak önerilir.
{
  const W = 300, H = 140, red = [200, 30, 40], white = [245, 245, 245];
  const sc = scene(W, H, (x, y) => ((inRect(x, y, 30, 30, 60, 110) || inRect(x, y, 90, 30, 160, 55) || inRect(x, y, 110, 55, 140, 110) || inRect(x, y, 190, 30, 270, 110) && !inRect(x, y, 215, 55, 245, 85)) ? [white, 1] : [red, 0]));
  const r = S.separate(sc.data, W, H);
  assert.equal(r.reliable, true, JSON.stringify(r.quality) + r.reasons);
  assert.equal(r.quality.groundCluster, true);
  assert.deepEqual(r.inks, ['#ffffff']);
  const g = rgbOf(r.ground); assert.ok(g[0] > 180 && g[1] < 80 && g[2] < 80, 'kırmızı zemin: ' + r.ground);
  assert.ok(accuracy(r, sc.truth, W * H) > 0.97, 'piksel doğruluğu ' + accuracy(r, sc.truth, W * H));
}

// 3) Siyah tabelada beyaz yazı (renksiz, koyu zemin): kutup tersine döner.
{
  const W = 300, H = 120;
  const sc = scene(W, H, (x, y) => (inRect(x, y, 30, 30, 270, 90) && (x % 30) < 18 ? [[235, 235, 235], 1] : [[25, 27, 30], 0]), { light: false });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.quality.polarity, 'light');
  assert.equal(r.reliable, true, r.reasons.join());
  assert.deepEqual(r.inks, ['#ffffff']);
  assert.ok(r.ground && Math.max(...rgbOf(r.ground)) < 60, 'koyu zemin plakası: ' + r.ground);
  assert.ok(accuracy(r, sc.truth, W * H) > 0.97);
}

// 4) Orta tonlu (lavanta) etikette hem beyaz hem siyah yazı: iki renksiz mürekkep birlikte.
{
  const W = 320, H = 140, ground = [100, 110, 150];
  const sc = scene(W, H, (x, y) => {
    if (inRect(x, y, 20, 20, 200, 60) && (x % 16) < 10) return [[250, 250, 250], 1];
    if (inRect(x, y, 20, 80, 300, 110) && (x % 12) < 7) return [[15, 15, 15], 2];
    return [ground, 0];
  }, { light: false });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.quality.polarity, 'both', JSON.stringify(r.quality));
  assert.deepEqual([...r.inks].sort(), ['#191919', '#ffffff']);
  assert.ok(r.ground, 'açık mürekkep → zemin plakası');
  assert.ok(accuracy(r, sc.truth, W * H) > 0.97);
}

// 5) Kırıntılar ve kesit kenarına değen ince düz çizgi silinir; logo kalır.
{
  const W = 300, H = 160;
  const sc = scene(W, H, (x, y) => {
    if (inRect(x, y, 60, 40, 240, 110) && !inRect(x, y, 90, 60, 210, 90)) return [[20, 20, 20], 1];
    if (y >= H - 3) return [[20, 20, 20], 0];                                   // alt kenarda ince çizgi (plaka/kutu kenarı)
    if ((x === 20 && y === 20) || (x === 280 && y === 130) || (x === 150 && y === 140)) return [[20, 20, 20], 0]; // tek piksel kırıntı
    return [[235, 235, 230], 0];
  }, { light: false });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.reliable, true, r.reasons.join());
  assert.ok(r.quality.removedLines >= 1, 'kenar çizgisi silinmeli');
  for (let x = 0; x < W; x++) assert.equal(r.data[4 * ((H - 1) * W + x) + 3], 0, 'alt kenar çizgisi kaldı x=' + x);
  assert.deepEqual(r.box, [60, 40, 240, 110], 'yalnız logo: ' + r.box);
}

// 6) Güvenilmez sonuçlar: fiyat gösterilmez (reliable=false, sebep yazılı).
{
  // 3'ten çok renk.
  const W = 320, H = 120, hues = [[220, 30, 30], [30, 160, 40], [30, 60, 220], [240, 200, 20], [200, 40, 200]];
  const many = scene(W, H, (x, y) => (inRect(x, y, 10, 30, 310, 90) && (x % 64) < 44 ? [hues[(x / 64) | 0], 1] : [[240, 240, 240], 0]), { light: false });
  const r1 = S.separate(many.data, W, H);
  assert.equal(r1.reliable, false); assert.ok(r1.reasons.includes('too-many-inks'), r1.reasons.join());
  // Çok az mürekkep.
  const tiny = scene(W, H, (x, y) => (inRect(x, y, 150, 55, 158, 62) ? [[20, 20, 20], 1] : [[240, 240, 240], 0]), { light: false });
  const r2 = S.separate(tiny.data, W, H);
  assert.equal(r2.reliable, false); assert.ok(r2.reasons.includes('little-ink'), r2.reasons.join());
  // Kesitin %70'inden çoğu mürekkep.
  const full = scene(W, H, (x, y) => (inRect(x, y, 12, 8, W - 12, H - 8) && !(inRect(x, y, 100, 50, 110, 60)) ? [[20, 20, 20], 1] : [[240, 240, 240], 0]), { light: false });
  const r3 = S.separate(full.data, W, H);
  assert.equal(r3.reliable, false, JSON.stringify(r3.quality)); assert.ok(r3.reasons.includes('too-much-ink'), r3.reasons.join());
  // Ağır bulanıklık: keskin logo 9×9 kutu süzgeciyle iki kez yumuşatılır.
  const sharp = scene(W, H, (x, y) => (inRect(x, y, 40, 30, 280, 90) && (x % 40) < 22 ? [[20, 20, 20], 1] : [[240, 240, 240], 0]), { light: false, noise: 0 });
  let d = sharp.data;
  for (let pass = 0; pass < 2; pass++) {
    const o = new Uint8ClampedArray(d.length);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 4; c++) {
      let s = 0, n = 0; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H) { s += d[4 * (yy * W + xx) + c]; n++; } }
      o[4 * (y * W + x) + c] = s / n;
    }
    d = o;
  }
  const r4 = S.separate(d, W, H);
  assert.equal(r4.reliable, false); assert.ok(r4.reasons.includes('blurry'), r4.reasons.join() + ' ' + r4.quality.edgeWidth);
  // Aynı logo keskinken güvenilir.
  const r5 = S.separate(sharp.data, W, H);
  assert.equal(r5.reliable, true, r5.reasons.join() + ' ' + r5.quality.edgeWidth);
  // Boş kesit (yalnız zemin).
  const empty = scene(W, H, () => [[200, 200, 200], 0], { light: false });
  const r6 = S.separate(empty.data, W, H);
  assert.equal(r6.ok, false); assert.equal(r6.reliable, false);
  // Bozuk giriş.
  assert.equal(S.separate(new Uint8ClampedArray(10), 4, 4).ok, false);
}

// 7) Ton kümeleri: dairesel histogram (kırmızı 355° ile 5° aynı kümede).
{
  const hues = new Float32Array(600);
  for (let i = 0; i < 200; i++) hues[i] = i % 2 ? 356 : 4;
  for (let i = 200; i < 400; i++) hues[i] = 210;
  for (let i = 400; i < 600; i++) hues[i] = 120;
  const { clusters } = S.hueClusters(hues, 600, 50);
  assert.equal(clusters.length, 3, JSON.stringify(clusters));
}
console.log('photo-ink-separation: tamam');

// Tek renk (altın) logo: harflerin koyu/gri kenarı ayrı "siyah" mürekkep sayılmamalı; tek renk ve güvenilir olmalı.
{
  const W = 300, H = 140, paper = [236, 236, 232], gold = [196, 150, 90], edge = [150, 140, 128];
  const sc = scene(W, H, (x, y) => {
    const core = inRect(x, y, 40, 30, 260, 60) || inRect(x, y, 60, 80, 240, 110);
    const rim = !core && (inRect(x, y, 38, 28, 262, 62) || inRect(x, y, 58, 78, 242, 112));
    return core ? [gold, 1] : rim ? [edge, 1] : [paper, 0];
  });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.inks.length, 1, 'altın logo tek renk olmalı: ' + r.inks.join(','));
  assert.equal(r.reliable, true, 'net tek renk logo güvenilir olmalı: ' + r.reasons.join(','));
}

// Gerçek siyah yazı renkli mürekkebin yanında kalmalı (gölge birleştirmesi siyahı yutmamalı).
{
  const W = 300, H = 140, paper = [236, 236, 232], red = [200, 40, 40], black = [20, 20, 22];
  const sc = scene(W, H, (x, y) => inRect(x, y, 30, 30, 140, 110) ? [red, 1] : inRect(x, y, 170, 50, 270, 90) ? [black, 2] : [paper, 0]);
  const r = S.separate(sc.data, W, H);
  assert.equal(r.inks.length, 2, 'kırmızı + siyah iki renk kalmalı: ' + r.inks.join(','));
}
console.log('ok photo-ink-separation ek: tek renk gölge birleştirme');

// Kenar yumuşatma: smooth seçeneği büyütür, kenarlarda ara saydamlık üretir, düz renkleri ve mürekkep sayısını korur.
{
  const W = 300, H = 140, paper = [236, 236, 232], red = [200, 40, 40];
  const sc = scene(W, H, (x, y) => ((x - 150) ** 2 / 90 ** 2 + (y - 70) ** 2 / 45 ** 2 < 1) ? [red, 1] : [paper, 0]);
  const flat = S.separate(sc.data, W, H), sm = S.separate(sc.data, W, H, { smooth: true });
  assert.ok(sm.scale >= 2 && sm.width === W * sm.scale && sm.height === H * sm.scale, 'ölçek ' + sm.scale + ' ' + sm.width + 'x' + sm.height);
  assert.deepEqual(sm.inks, flat.inks);
  let partial = 0, solid = 0;
  for (let p = 0; p < sm.width * sm.height; p++) { const a = sm.data[4 * p + 3]; if (a > 0 && a < 255) partial++; else if (a === 255) solid++; }
  assert.ok(partial > 100 && solid > partial, 'yumuşak kenar ' + partial + '/' + solid);
  assert.deepEqual(sm.box, flat.box.map(v => v * sm.scale), 'kutu ölçeklenir');
}

// Koyu lacivert yazının gölgeli kısmı ayrı "siyah" mürekkep sayılmamalı; turuncu yanındaki gerçek siyah korunmalı.
{
  const W = 320, H = 140, paper = [236, 236, 232], navy = [40, 48, 110], navyDark = [26, 27, 36], red = [205, 50, 60];
  const sc = scene(W, H, (x, y) => {
    if (inRect(x, y, 20, 30, 120, 110)) return [red, 1];
    if (inRect(x, y, 150, 30, 300, 70)) return [navy, 2];
    if (inRect(x, y, 150, 85, 300, 105) && (x % 9) < 5) return [navyDark, 2];
    return [paper, 0];
  });
  const r = S.separate(sc.data, W, H);
  assert.equal(r.inks.length, 2, 'kırmızı + lacivert iki renk: ' + r.inks.join(',') + ' ' + JSON.stringify(r.quality));
  const n = r.inks.map(rgbOf).find(c => c[2] > c[0]);
  assert.ok(n && Math.max(...n) < 140, 'lacivert koyu kalmalı: ' + r.inks);
}
console.log('ok photo-ink-separation ek: yumuşatma + lacivert');

// Fotoğraftan kenar: küçük kâğıt renkli boşluk (harf içi) açık kalır, mürekkep tonuna kaymış parlama dolar.
{
  const W = 300, H = 160, paper = [236, 234, 230], red = [150, 40, 45], glare = [244, 222, 218];
  const sc = scene(W, H, (x, y) => {
    if (inRect(x, y, 60, 66, 64, 70)) return [paper, 0];      // küçük harf içi (nötr)
    if (inRect(x, y, 200, 66, 204, 70)) return [glare, 1];    // parlama (pembe, kâğıt kadar açık)
    return inRect(x, y, 30, 40, 270, 120) ? [red, 1] : [paper, 0];
  }, { light: false, noise: 4 });
  const r = S.separate(sc.data, W, H, { smooth: true }), k = r.scale;
  const alphaAt = (x, y) => r.data[4 * ((y * k + (k >> 1)) * r.width + x * k + (k >> 1)) + 3];
  assert.ok(alphaAt(62, 68) < 128, 'harf içi açık kalmalı: ' + alphaAt(62, 68));
  assert.ok(alphaAt(202, 68) > 200, 'parlama dolmalı: ' + alphaAt(202, 68));
  assert.ok(alphaAt(100, 80) === 255 && alphaAt(10, 10) === 0, 'iç dolu, dış boş');
}
console.log('ok photo-ink-separation ek: fotoğraftan kenar');

// Yatık çekim: 4° yatık yazı bloğu düzeltilir; düz logo döndürülmez.
{
  const W = 360, H = 160, paper = [236, 234, 230], navy = [40, 50, 120];
  const sc = scene(W, H, (x, y) => (inRect(x, y, 40, 50, 320, 70) || (inRect(x, y, 40, 90, 320, 110) && (x % 24) < 16)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const straight = S.separate(sc.data, W, H);
  assert.ok(!(straight.quality.skew && straight.quality.skew.applied), 'düz logo döndürülmemeli: ' + JSON.stringify(straight.quality.skew));
  const tilted = S.rotateRgba(sc.data, W, H, 4, paper);
  const r = S.separate(tilted.data, tilted.width, tilted.height);
  assert.ok(r.quality.skew && r.quality.skew.applied && Math.abs(Math.abs(r.quality.skew.angle) - 4) <= 0.3, 'yatıklık düzeltilmeli: ' + JSON.stringify(r.quality.skew));
  const m = new Uint8Array(r.width * r.height); for (let p = 0; p < m.length; p++) m[p] = r.data[4 * p + 3] > 0;
  assert.ok(Math.abs(S.estimateSkew(m, r.width, r.height).angle) <= 0.3, 'düzeltmeden sonra yatıklık kalmamalı');
}
console.log('ok photo-ink-separation ek: yatıklık düzeltme');

// Kavisli yüzey: düz ama 2° eğik harf satırı hizalanır; yay biçimli (tasarım) satıra ve büyük şekle dokunulmaz.
{
  const W = 400, H = 200;
  const mk = (yOf) => { const lab = new Uint8Array(W * H); for (let i = 0; i < 8; i++) { const x0 = 30 + i * 40, yb = Math.round(yOf(x0 + 12)); for (let y = yb - 24; y < yb; y++) for (let x = x0; x < x0 + 24; x++) lab[y * W + x] = 1; } for (let y = 10; y < 190; y++) for (let x = 360; x < 380; x++) lab[y * W + x] = 1; return lab; };
  const tilt = S.alignTextLines(mk(x => 100 + Math.tan(2 * Math.PI / 180) * x), W, H);
  assert.ok(tilt, 'eğik satır hizalanmalı');
  const bar = tilt.comp[100 * W + 370]; assert.strictEqual(tilt.shift[bar], 0, 'büyük şekil kaymamalı');
  const arc = S.alignTextLines(mk(x => 120 - 0.00015 * (x - 170) * (x - 170) + 0.03 * x), W, H);
  assert.ok(arc === null, 'kavisli satır hizalanmamalı');
  assert.ok(S.alignTextLines(mk(() => 100), W, H) === null, 'düz satıra dokunulmamalı');
}
console.log('ok photo-ink-separation ek: satır hizalama');

// Rulo: silindire sarılı yazı (kenarda harf çizgileri incelir, satırlar aynı yayı çizer) tanınır ve açılır;
// düz yazı ve tasarım gereği kavisli (harfleri daralmayan) yazı rulo sayılmaz.
{
  const FW = 900;
  const flat = (x, y) => { const row = (y0, y1, step, sw) => { if (y < y0 || y >= y1) return false; const i = Math.floor((x - 60) / step), lx = (x - 60) - i * step; if (i < 0 || i >= Math.floor(780 / step)) return false; return lx < sw || (lx >= step * 0.55 && lx < step * 0.55 + sw) || (y < y0 + sw && lx < step * 0.55 + sw); }; return row(40, 140, 90, 18) || row(170, 220, 60, 12); };
  const render = (W, H, map) => { const d = new Uint8ClampedArray(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; for (let sy = 0; sy < 2; sy++) for (let sx = 0; sx < 2; sx++) { const m = map(x + 0.25 + sx * 0.5, y + 0.25 + sy * 0.5); if (m && flat(m[0], m[1])) s++; } const v = s / 4, p = 4 * (y * W + x); d[p] = 236 - v * 196; d[p + 1] = 234 - v * 184; d[p + 2] = 230 - v * 110; d[p + 3] = 255; } return d; };
  const label = (d, W, H) => { const r = S.separate(d, W, H, { deskew: false, perspective: false, lines: false, cylinder: false }); const l = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) l[p] = r.data[4 * p + 3] > 0; return l; };
  const R = 520, W = 900, H = 300, cx = 450, k = 0.15;
  const dc = render(W, H, (x, y) => { const dx = x - cx; if (Math.abs(dx) >= R) return null; return [R * Math.asin(dx / R) + FW / 2, y - 20 - k * (R - Math.sqrt(R * R - dx * dx))]; });
  const e = S.estimateCylinder(label(dc, W, H), W, H);
  assert.ok(e && Math.abs(e.cx - cx) < 40 && Math.abs(e.R - R) / R < 0.15 && Math.abs(e.k - k) < 0.05, 'rulo tanınmalı: ' + JSON.stringify(e));
  const r = S.separate(dc, W, H);
  assert.ok(r.ok && r.quality.cylinder && r.quality.cylinder.applied, 'rulo açılmalı: ' + JSON.stringify(r.quality.cylinder));
  assert.ok(S.estimateCylinder(label(render(FW, 260, (x, y) => [x, y]), FW, 260), FW, 260) === null, 'düz yazı rulo sayılmamalı');
  assert.ok(S.estimateCylinder(label(render(W, H, (x, y) => [x, y - 20 - 0.0004 * (x - 450) ** 2]), W, H), W, H) === null, 'kavisli tasarım rulo sayılmamalı');
}
console.log('ok photo-ink-separation ek: rulo açma');

// Renkli plaka: kesitin çoğu mavi, yazı beyaz; kenara ambalajın beyazı giriyor. Mavi zemin plakası olur,
// mürekkep beyaz yazıdır (eskiden mavi "koyu mürekkep" sayılıp çok fazla mürekkep diye reddediliyordu).
{
  const W = 400, H = 120, blue = [45, 50, 150], white = [235, 236, 238];
  const sc = scene(W, H, (x, y) => {
    if (y < 10 || x < 8) return [white, 0];                                  // kenara giren ambalaj
    if (inRect(x, y, 40, 35, 360, 55) && (x % 30) < 18) return [white, 1];   // beyaz yazı
    if (inRect(x, y, 60, 75, 300, 90) && (x % 20) < 12) return [white, 1];
    return [blue, 0];
  }, { light: false, noise: 4 });
  const r = S.separate(sc.data, W, H, { deskew: false, perspective: false, lines: false, cylinder: false });
  assert.ok(r.ok && !r.reasons.includes('too-much-ink'), 'çok fazla mürekkep sanılmamalı: ' + JSON.stringify(r.reasons));
  assert.deepStrictEqual(r.inks, ['#ffffff'], 'mürekkep beyaz yazı olmalı: ' + JSON.stringify(r.inks));
  assert.ok(r.ground && parseInt(r.ground.slice(5, 7), 16) > parseInt(r.ground.slice(1, 3), 16) + 60, 'zemin mavi plaka olmalı: ' + r.ground);
}
console.log('ok photo-ink-separation ek: renkli plaka');

// Yandan çekim (perspektif): dikey çizgileri birbirine yaklaşan blok yazı düzeltilir; düz yazıya dokunulmaz.
{
  const W = 400, H = 200, paper = [236, 234, 230], navy = [40, 50, 120];
  const sc = scene(W, H, (x, y) => (inRect(x, y, 30, 40, 370, 60) || inRect(x, y, 30, 140, 370, 160) || (inRect(x, y, 30, 60, 370, 140) && (x % 40) < 14)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const straight = S.separate(sc.data, W, H);
  assert.ok(!(straight.quality.perspective && straight.quality.perspective.applied), 'düz yazı perspektif düzeltilmemeli: ' + JSON.stringify(straight.quality.perspective));
  const bent = S.warpPerspective(sc.data, W, H, 0, -0.15, paper);
  const r = S.separate(bent.data, bent.width, bent.height);
  assert.ok(r.quality.perspective && r.quality.perspective.applied && Math.abs(r.quality.perspective.gy - 0.15) <= 0.05, 'perspektif düzeltilmeli: ' + JSON.stringify(r.quality.perspective));
  assert.equal(r.inks.length, 1);
  const m = new Uint8Array(r.width * r.height); for (let p = 0; p < m.length; p++) m[p] = r.data[4 * p + 3] > 0;
  assert.equal(S.estimatePerspective(m, r.width, r.height).gy, 0, 'düzeltmeden sonra yaklaşan dikey kalmamalı');
}
console.log('ok photo-ink-separation ek: perspektif düzeltme');

// Kenardan giren kama (çerçeveye giren duvar parçası) silinir; kenara değen sabit kalınlıklı alt çizgi kalır.
{
  const W = 400, H = 160, paper = [236, 234, 230], navy = [40, 50, 120];
  const word = (x, y) => inRect(x, y, 40, 30, 360, 50) || (inRect(x, y, 40, 50, 360, 110) && (x % 40) < 14);
  const wedge = (x, y) => x > 200 && y >= H - 1 - (x - 200) * 0.06;          // sağa doğru kalınlaşan alt kama
  const a = scene(W, H, (x, y) => (word(x, y) || wedge(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const ra = S.separate(a.data, W, H, { deskew: false, perspective: false });
  assert.equal(ra.quality.borderWedges, 1, 'kama silinmeli');
  assert.equal(ra.data[4 * ((H - 2) * W + W - 5) + 3], 0, 'köşede mürekkep kalmamalı');
  const under = (x, y) => inRect(x, y, 40, H - 8, 360, H);                    // kenara değen sabit alt çizgi
  const b = scene(W, H, (x, y) => (word(x, y) || under(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const rb = S.separate(b.data, W, H, { deskew: false, perspective: false });
  assert.equal(rb.quality.borderWedges, 0, 'alt çizgi kama sayılmamalı');
  assert.ok(rb.data[4 * ((H - 3) * W + 200) + 3] > 0, 'alt çizgi kalmalı');
}
console.log('ok photo-ink-separation ek: kenar kaması');

// Kenar temizleme: pürüzlü düz kenar dümdüz olur, köşe keskin kalır, daire daire kalır (alan korunur).
{
  const W = 600, H = 320, d = new Uint8ClampedArray(W * H * 4);
  const wob = x => (x % 7 < 3 ? 1 : 0), wave = x => (x % 48 < 24 ? 1 : 0);   // ince pürüz + uzun dalga
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const inBox = x >= 60 && x < 540 && y >= 40 + Math.max(wob(x), wave(x)) && y < 140;
    const inDisc = Math.hypot(x - 300 + 0.5 * wob(y), y - 230) < 60 + wob(x + y);
    if (inBox || inDisc) { const q = 4 * (y * W + x); d[q] = 40; d[q + 1] = 50; d[q + 2] = 120; d[q + 3] = 255; }
  }
  const o = S.cleanEdges(d, W, H);
  const top = x => { let s = 0; for (let y = 30; y < 60; y++) s += o[4 * (y * W + x) + 3] / 255; return s; };
  const t = []; for (let x = 100; x < 500; x++) t.push(top(x));
  const mean = t.reduce((a, b) => a + b, 0) / t.length, sd = Math.sqrt(t.reduce((a, b) => a + (b - mean) ** 2, 0) / t.length);
  assert.ok(sd < 0.12, 'üst kenar düz olmalı, sapma ' + sd.toFixed(3));
  assert.ok(o[4 * (41 * W + 60) + 3] > 200 && o[4 * (139 * W + 539) + 3] > 200, 'köşeler keskin kalmalı');
  let a0 = 0, a1 = 0; for (let y = 160; y < H; y++) for (let x = 200; x < 400; x++) { a0 += d[4 * (y * W + x) + 3]; a1 += o[4 * (y * W + x) + 3]; }
  assert.ok(Math.abs(a1 / a0 - 1) < 0.03, 'daire alanı korunmalı: ' + (a1 / a0).toFixed(3));
  const rad = []; for (let k = 0; k < 64; k++) { const an = k / 64 * 2 * Math.PI; let r = 40; while (r < 80 && o[4 * (Math.round(230 + r * Math.sin(an)) * W + Math.round(300 + r * Math.cos(an))) + 3] > 127) r += 0.25; rad.push(r); }
  assert.ok(Math.max(...rad) - Math.min(...rad) < 2.5, 'daire yuvarlak kalmalı: ' + (Math.max(...rad) - Math.min(...rad)).toFixed(2));
  // Büyük şekil (hayvan, çiçek gibi) üzerindeki küçük çıkıntılar kaybolmamalı: pencere resim boyuyla sınırlı.
  const B = new Uint8ClampedArray(W * H * 4), teeth = [];
  for (let k = 0; k < 12; k++) teeth.push(70 + k * 40);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const body = x >= 50 && x < 550 && y >= 120 && y < 300, tooth = y >= 100 && y < 120 && teeth.some(t => x >= t && x < t + 12);
    if (body || tooth) { const q = 4 * (y * W + x); B[q] = 200; B[q + 1] = 60; B[q + 2] = 60; B[q + 3] = 255; }
  }
  const ob = S.cleanEdges(B, W, H);
  for (const t of teeth) assert.ok(ob[4 * (104 * W + t + 6) + 3] > 127, 'çıkıntı kaybolmamalı x=' + t);
}
console.log('ok photo-ink-separation ek: kenar temizleme');

// Dalgalı dikdörtgen çerçeve düz yeniden çizilir; yuvarlak (elips) çerçeveye dokunulmaz.
{
  const W = 500, H = 220, paper = [236, 234, 230], navy = [40, 50, 120];
  const wave = x => 3 * Math.sin(x / 23);
  const text = (x, y) => inRect(x, y, 80, 70, 420, 90) || (inRect(x, y, 80, 90, 420, 150) && (x % 40) < 14);
  const ring = (x, y) => {
    const top = 20 + wave(x), bot = 200 + wave(x + 40), lef = 20 + wave(y + 10), rig = 480 + wave(y);
    if (x < lef - 2 || x > rig + 2 || y < top - 2 || y > bot + 2) return false;
    return Math.abs(y - top) < 3 || Math.abs(y - bot) < 3 || Math.abs(x - lef) < 3 || Math.abs(x - rig) < 3;
  };
  const a = scene(W, H, (x, y) => (ring(x, y) || text(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const r = S.separate(a.data, W, H, { deskew: false, perspective: false });
  assert.ok(r.quality.frame && r.quality.frame.applied, 'çerçeve düz çizilmeli: ' + JSON.stringify(r.quality.frame));
  // Üst kenar: her sütunda ilk mürekkep satırı aynı olmalı (dalga gitmeli).
  const firstRow = x => { for (let y = 0; y < r.height / 3; y++) if (r.data[4 * (y * r.width + x) + 3] > 127) return y; return -1; };
  const rows = []; for (let x = 60; x < r.width - 60; x += 5) rows.push(firstRow(x));
  assert.ok(Math.max(...rows) - Math.min(...rows) <= 1, 'üst kenar düz olmalı: ' + Math.min(...rows) + '..' + Math.max(...rows));
  const ell = (x, y) => { const d = Math.hypot((x - 250) / 230, (y - 110) / 100); return Math.abs(d - 1) < 0.015; };
  const b = scene(W, H, (x, y) => (ell(x, y) || text(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  const rb = S.separate(b.data, W, H, { deskew: false, perspective: false });
  assert.ok(!rb.quality.frame, 'elips çerçeveye dokunulmamalı');
  // Tasarım gereği yamuk (kenarları belirgin eğik) çerçeve dikdörtgene çevrilmemeli.
  const trap = (x, y) => { const l = 20 + (y - 20) * 0.25, rr = 480 - (y - 20) * 0.25; return y >= 20 && y < 203 && (y < 23 || y >= 200 || Math.abs(x - l) < 3 || Math.abs(x - rr) < 3) && x >= l - 3 && x <= rr + 3; };
  const c = scene(W, H, (x, y) => (trap(x, y) || text(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  assert.ok(!S.separate(c.data, W, H, { deskew: false, perspective: false }).quality.frame, 'yamuk çerçeveye dokunulmamalı');
  // Yalnız üst ve alt çizgi (yanları yok): çerçeve değil.
  const bars = (x, y) => x >= 20 && x < 480 && (Math.abs(y - 20 - wave(x)) < 3 || Math.abs(y - 200 - wave(x)) < 3 || (x < 26 && y > 20 && y < 60));
  const e = scene(W, H, (x, y) => (bars(x, y) || text(x, y)) ? [navy, 1] : [paper, 0], { light: false, noise: 4 });
  assert.ok(!S.separate(e.data, W, H, { deskew: false, perspective: false }).quality.frame, 'iki çizgi çerçeve sayılmamalı');
}
console.log('ok photo-ink-separation ek: çerçeve düzleştirme');

// Yarı ton kurtarma: zeminle karışmış (bulanık) ince çizgi kahverengi mürekkebe katılır; renksiz gri gölge katılmaz.
{
  const W = 400, H = 200, G = [200, 195, 185], I = [150, 90, 50], mix = t => G.map((g, c) => Math.round(g + t * (I[c] - g)));
  const blocks = (x, y) => (inRect(x, y, 40, 40, 360, 60) || (inRect(x, y, 40, 60, 360, 120) && (x % 40) < 14));
  const thin = (x, y) => y >= 150 && y < 152 && x >= 40 && x < 360;           // 2 piksel ince, yarı tonlu çizgi
  const link = (x, y) => x >= 40 && x < 44 && y >= 120 && y < 150;               // çizgiyi bloklara bağlayan yarı ton
  const shade = (x, y) => inRect(x, y, 300, 120, 380, 200);                     // bloklara değen açık gri gölge
  const sc = scene(W, H, (x, y) => blocks(x, y) ? [I, 1] : (thin(x, y) || link(x, y)) ? [mix(0.42), 0] : shade(x, y) ? [[150, 146, 138], 0] : [G, 0], { light: false, noise: 3 });
  const on = S.separate(sc.data, W, H, { deskew: false, perspective: false });
  const off = S.separate(sc.data, W, H, { deskew: false, perspective: false, proj: false });
  const lineInk = r => { let k = 0; for (let x = 60; x < 340; x++) if (r.data[4 * (150 * W + x) + 3] || r.data[4 * (151 * W + x) + 3]) k++; return k / 280; };
  assert.ok(lineInk(off) < 0.5, 'deneme kurgusu: eski yöntem ince çizgiyi kaçırmalı (' + lineInk(off).toFixed(2) + ')');
  assert.ok(lineInk(on) > 0.9, 'ince çizgi kurtarılmalı: ' + lineInk(on).toFixed(2));
  let sh = 0; for (let y = 165; y < 195; y++) for (let x = 305; x < 375; x++) if (on.data[4 * (y * W + x) + 3]) sh++;
  assert.equal(sh, 0, 'gri gölge mürekkep olmamalı');
  assert.equal(on.quality.coverage, off.quality.coverage, 'kararlar (kapsama) değişmemeli');
}
console.log('ok photo-ink-separation ek: yarı ton kurtarma');
