// Fotoğraf çerçevesinin geometrisi (14 Aralık 2026): köşe taşıma, çerçeve taşıma, 90° döndürme, klavye adımı.
'use strict';
const assert = require('assert/strict');
const F = require('../frontend/photo-frame.js');
const near = (a, b) => Object.keys(b).forEach(k => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, k + ': ' + a[k] + ' ≠ ' + b[k]));

// Varsayılan: ortada %60.
near(F.DEFAULT_RECT, { x0: 0.2, y0: 0.2, x1: 0.8, y1: 0.8 });
assert.ok(Object.isFrozen(F.DEFAULT_RECT));
// Köşe taşıma: yalnız o köşenin kenarları değişir; görüntüden taşmaz; MIN'den küçülmez; kenarlar yer değiştirmez.
const r = { x0: 0.2, y0: 0.3, x1: 0.7, y1: 0.6 };
near(F.moveCorner(r, 'nw', 0.1, 0.25), { x0: 0.1, y0: 0.25, x1: 0.7, y1: 0.6 });
near(F.moveCorner(r, 'se', 0.9, 0.95), { x0: 0.2, y0: 0.3, x1: 0.9, y1: 0.95 });
near(F.moveCorner(r, 'ne', 1.4, -0.3), { x0: 0.2, y0: 0, x1: 1, y1: 0.6 });
near(F.moveCorner(r, 'sw', 0.95, 0.1), { x0: 0.7 - F.MIN, y0: 0.3, x1: 0.7, y1: 0.3 + F.MIN });
assert.deepEqual(r, { x0: 0.2, y0: 0.3, x1: 0.7, y1: 0.6 }, 'giriş değişmez');
// Çerçeve taşıma: boyut korunur, kenarda durur.
near(F.moveRect(r, 0.1, -0.1), { x0: 0.3, y0: 0.2, x1: 0.8, y1: 0.5 });
near(F.moveRect(r, 2, 2), { x0: 0.5, y0: 0.7, x1: 1, y1: 1 });
near(F.moveRect(r, -2, -2), { x0: 0, y0: 0, x1: 0.5, y1: 0.3 });
// 90° saat yönünde döndürme: sol üstteki çerçeve sağ üste gider; dört dönüş başlangıca döner.
near(F.rotateRect({ x0: 0, y0: 0, x1: 0.5, y1: 0.25 }), { x0: 0.75, y0: 0, x1: 1, y1: 0.5 });
let q = r; for (let i = 0; i < 4; i++) q = F.rotateRect(q); near(q, r);
{ // Dönmüş logonun zemin deseni: köşe kayması + dönüş, noktayı görselle aynı yere taşır.
  let W0 = 300, H0 = 200, at = [30, 50], w = W0, h = H0;
  for (let k = 1; k <= 4; k++) {
    at = [h - at[1], at[0]]; [w, h] = [h, w];
    const a = (k % 4) * Math.PI / 2, [tx, ty] = F.turnShift(k % 4, w, h), x = Math.cos(a) * 30 - Math.sin(a) * 50 + tx, y = Math.sin(a) * 30 + Math.cos(a) * 50 + ty;
    assert.ok(Math.hypot(x - at[0], y - at[1]) < 1e-9, 'tur ' + k);
  }
}
// Piksel olarak: 1512×2016 dik fotoğrafta logonun bölgesi, döndürme sonrası 2016×1512'de aynı pikselleri kapsar.
{
  const W = 1512, H = 2016, logo = { x0: 55 / W, y0: 860 / H, x1: 800 / W, y1: 1230 / H }, a = F.pixelBox(logo, W, H);
  assert.deepEqual(a, { sx: 55, sy: 860, sw: 745, sh: 370 });
  const b = F.pixelBox(F.rotateRect(logo), H, W);   // dönmüş görüntü: genişlik H, yükseklik W
  assert.deepEqual(b, { sx: H - 1230, sy: 55, sw: 370, sh: 745 });
}
// Sürükleyerek çizim ve klavye.
assert.equal(F.fromPoints({ x: 0.5, y: 0.5 }, { x: 0.51, y: 0.9 }), null, 'çok dar çerçeve çizilmez');
near(F.fromPoints({ x: 0.8, y: 0.9 }, { x: 0.1, y: 0.2 }), { x0: 0.1, y0: 0.2, x1: 0.8, y1: 0.9 });
assert.deepEqual(F.keyStep('ArrowLeft', false), [-0.01, 0]);
assert.deepEqual(F.keyStep('ArrowDown', true), [0, 0.05]);
assert.equal(F.keyStep('Enter', false), null);
assert.deepEqual(F.pixelBox({ x0: 0.5, y0: 0.5, x1: 0.5, y1: 0.5 }, 100, 100), { sx: 50, sy: 50, sw: 1, sh: 1 });
console.log('photo-frame: tamam');
