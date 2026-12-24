// Yapay paket fotoğrafı üretici (gerçek müşteri görseli kullanılmaz). Aynı ayar → aynı piksel.
'use strict';
const { createCanvas } = require('@napi-rs/canvas');
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function logo(g, ink, ground, X, Y, k) {
  g.save(); g.translate(X, Y); g.scale(k, k); g.textAlign = 'center'; g.fillStyle = ink;
  g.beginPath(); g.ellipse(0, 0, 240, 150, 0, 0, 7); g.fill();
  g.font = 'bold 84px "DejaVu Sans"'; g.fillText('LOKANTA', 0, 240);
  g.font = 'bold 36px "DejaVu Sans"';
  [...'MEŞHUR'].forEach((c, i) => { const a = (-132 + i * 17) * Math.PI / 180; g.save(); g.translate(300 * Math.cos(a), 215 * Math.sin(a)); g.rotate(a + Math.PI / 2); g.fillText(c, 0, 0); g.restore(); });
  g.fillStyle = ground; g.font = 'bold 120px "DejaVu Sans"'; g.fillText('USTA', 0, 44); g.restore();
}
function scene(o = {}) {
  const { w = 1200, h = 1600, table = '#e2e2e0', pack = '#f0be1e', ink = '#1c1814', tilt = 0, size = [0.81, 0.36], at = [0.45, 0.52], light = 0.06, glare = false, wood = false, small = true, art = true, noise = 0.012, seed = 5, edge = 0.455, dim = [1, 1, 1] } = o;
  const c = createCanvas(w, h), g = c.getContext('2d'), R = rng(seed);
  g.fillStyle = table; g.fillRect(0, 0, w, h);
  if (wood) for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(60,30,10,${0.04 + 0.08 * R()})`; g.fillRect(0, R() * h, w, 2 + R() * 9); }
  const W = size[0] * w, H = size[1] * h; g.save(); g.translate(at[0] * w, at[1] * h); g.rotate(tilt * Math.PI / 180);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.shadowOffsetX = 18; g.shadowOffsetY = 22; g.fillStyle = pack; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 12); g.fill(); g.shadowColor = 'transparent';
  if (glare) { const q = g.createLinearGradient(-W / 2, 0, W / 2, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.12, 'rgba(255,255,255,.55)'); q.addColorStop(0.2, 'rgba(255,255,255,0)'); q.addColorStop(0.8, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.28)'); g.fillStyle = q; g.fillRect(-W / 2, -H / 2, W, H); }
  if (o.box) { g.fillStyle = o.box; g.fillRect(-W * 0.25, -H * 0.3, W * 0.5, H * 0.6); }
  if (art) logo(g, ink, o.box || pack, -W * 0.02, -H * 0.02, (o.logoK || 0.95) * Math.min(W / 1215, H / 720));
  if (small) { g.fillStyle = ink; g.textAlign = 'center'; g.font = `bold ${Math.round(H * 0.036)}px "DejaVu Sans"`; g.fillText('KOLONYALI ISLAK MENDİL', 0, -H * edge); g.fillText('Örnek Mah. No 1', 0, H * 0.475); }
  g.restore();
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = 1 + light * Math.sin(x / (w / 5.8)) + light * 0.7 * Math.cos(y / (h / 6)) + (R() - 0.5) * 2 * noise, i = 4 * (y * w + x); d[i] *= s * dim[0]; d[i + 1] *= s * dim[1]; d[i + 2] *= s * dim[2]; }
  return { data: d, w, h, canvas: c, image: im };
}
module.exports = { scene, rng };
