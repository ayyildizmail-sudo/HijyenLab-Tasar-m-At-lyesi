/* Paket / baskı fotoğrafından düz renkli tasarım ayırma (11 Aralık 2026 kararı).
   Müşteri fotoğrafta logonun yerini çerçeveler; bu modül yalnız o alanı işler. Yapay zekâ ve dış servis yoktur;
   her adım belirlenimlidir (aynı giriş → aynı çıkış):
   1) Işık düzeltme: yerel en parlak zemin tahmini ile bölünerek gölge/parlama dengelenir (zemin beyaza çekilir).
   2) Mürekkep bulma: koyu-renksiz pikseller siyah adayı; doygun pikseller ton (hue) tepelerine göre en fazla 3 renk.
   3) Ayırma: her renk, CIEDE2000 ile zemine veya en yakın mürekkebe atanır; 5×5 çoğunluk süzgeci kırıntıyı temizler.
   4) Kalite denetimi: zemin açık olmalı, renk sayısı 1–3, belirsiz piksel oranı ve ortalama renk farkı düşük olmalı.
   Sonuç önizleme içindir; baskı dosyası değildir. Denetimden geçmeyen fotoğraf için ekip yönlendirmesi yapılır. */
(function (root) {
  'use strict';
  // CIEDE2000 ve Lab dönüşümü pantone.js'ten (sayfada önce yüklenir; Node testlerinde globalThis.PantoneApprox tanımlanır).
  const P = root.PantoneApprox;
  const MAX_INKS = 3;
  const LIMITS = Object.freeze({ groundShare: 0.2, minCoverage: 0.002, maxCoverage: 0.8, maxUncertain: 0.06, maxMeanDistance: 10, maxInkSpread: 0.08 });

  function labToRgb(lab) {
    const [L, a, b] = lab, fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
    const inv = t => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787);
    const x = inv(fx) * 0.95047, y = inv(fy), z = inv(fz) * 1.08883;
    const lin = [3.2404542 * x - 1.5371385 * y - 0.4985314 * z, -0.969266 * x + 1.8760108 * y + 0.041556 * z, 0.0556434 * x - 0.2040259 * y + 1.0572252 * z];
    return lin.map(v => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))));
  }
  const hex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');

  // 1) Işık düzeltme. Bloklarda en parlak kanal → genişletme → yumuşatma → çift doğrusal örnekleme.
  function flatten(data, w, h) {
    const B = Math.max(4, Math.round(Math.max(w, h) / 48)), bw = Math.ceil(w / B), bh = Math.ceil(h / B);
    const blk = new Float32Array(bw * bh);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, m = Math.max(data[i], data[i + 1], data[i + 2]), k = ((y / B) | 0) * bw + ((x / B) | 0);
      if (m > blk[k]) blk[k] = m;
    }
    const sorted = Array.from(blk).sort((a, b) => a - b), floor = 0.7 * sorted[Math.floor(0.9 * (sorted.length - 1))];
    let cur = new Float32Array(bw * bh);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const yy = y + dy, xx = x + dx;
        if (yy >= 0 && yy < bh && xx >= 0 && xx < bw && blk[yy * bw + xx] > m) m = blk[yy * bw + xx];
      }
      cur[y * bw + x] = Math.max(m, floor, 1);
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = new Float32Array(bw * bh);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < bh && xx >= 0 && xx < bw) { s += cur[yy * bw + xx]; n++; }
        }
        next[y * bw + x] = s / n;
      }
      cur = next;
    }
    const out = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      const fy = Math.min(bh - 1, Math.max(0, (y + 0.5) / B - 0.5)), y0 = Math.floor(fy), y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < w; x++) {
        const fx = Math.min(bw - 1, Math.max(0, (x + 0.5) / B - 0.5)), x0 = Math.floor(fx), x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
        const bg = (cur[y0 * bw + x0] * (1 - tx) + cur[y0 * bw + x1] * tx) * (1 - ty) + (cur[y1 * bw + x0] * (1 - tx) + cur[y1 * bw + x1] * tx) * ty;
        const i = (y * w + x) * 4, s = 255 / bg;
        out[i] = data[i] * s; out[i + 1] = data[i + 1] * s; out[i + 2] = data[i + 2] * s; out[i + 3] = 255;
      }
    }
    return out;
  }

  // 6 bit/kanal renk anahtarı: aynı renk için Lab ve sınıf bir kez hesaplanır.
  const colorKey = (r, g, b) => ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
  const median = arr => { if (!arr.length) return 0; const s = Float64Array.from(arr).sort(); return s[s.length >> 1]; };

  // 2) Mürekkep bulma.
  function findInks(samples) {
    const n = samples.length, inks = [];
    const dark = samples.filter(([L, a, b]) => L < 38 && Math.hypot(a, b) < 22);
    if (dark.length > 0.002 * n) inks.push([0, 1, 2].map(c => median(dark.map(s => s[c]))));
    const vivid = samples.filter(([, a, b]) => Math.hypot(a, b) > 30), hue = s => ((Math.atan2(s[2], s[1]) * 180 / Math.PI) + 360) % 360;
    if (vivid.length > 0.002 * n) {
      const hist = new Array(36).fill(0);
      for (const s of vivid) hist[Math.min(35, Math.floor(hue(s) / 10))]++;
      const peaks = hist.map((v, i) => [v / vivid.length, i]).filter(([v, i]) => v >= 0.08 && v >= hist[(i + 35) % 36] / vivid.length && v >= hist[(i + 1) % 36] / vivid.length).sort((a, b) => b[0] - a[0]);
      for (const [, i] of peaks) {
        if (inks.length >= MAX_INKS) break;
        const center = i * 10 + 5, group = vivid.filter(s => Math.abs(((hue(s) - center + 540) % 360) - 180) < 20);
        if (!group.length) continue;
        const cMed = median(group.map(s => Math.hypot(s[1], s[2]))), strong = group.filter(s => Math.hypot(s[1], s[2]) >= cMed);
        const ink = [0, 1, 2].map(c => median(strong.map(s => s[c])));
        if (inks.every(o => P.deltaE2000(o, ink) >= 15)) inks.push(ink);
      }
    }
    return inks;
  }

  // 3b) 5×5 çoğunluk süzgeci (integral görüntülerle).
  function modeFilter(label, w, h, K, r = 2) {
    const W = w + 1, sums = [];
    for (let k = 0; k < K; k++) {
      const s = new Int32Array(W * (h + 1));
      for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += label[y * w + x] === k ? 1 : 0; s[(y + 1) * W + x + 1] = s[y * W + x + 1] + row; } }
      sums.push(s);
    }
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      const ya = Math.max(0, y - r), yb = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const xa = Math.max(0, x - r), xb = Math.min(w, x + r + 1);
        let best = label[y * w + x], bestN = -1;
        for (let k = 0; k < K; k++) { const s = sums[k], c = s[yb * W + xb] - s[ya * W + xb] - s[yb * W + xa] + s[ya * W + xa]; if (c > bestN) { bestN = c; best = k; } }
        out[y * w + x] = best;
      }
    }
    return out;
  }

  function extract(data, w, h) {
    if (!data || data.length !== w * h * 4 || w < 16 || h < 16) return { ok: false, reason: 'size' };
    const flat = flatten(data, w, h), N = w * h, keys = new Int32Array(N);
    const getLab = (() => { const cacheLab = new Map(); return k => { let v = cacheLab.get(k); if (!v) { v = P.rgbToLab([((k >> 12) & 63) * 4 + 2, ((k >> 6) & 63) * 4 + 2, (k & 63) * 4 + 2]); cacheLab.set(k, v); } return v; }; })();
    for (let p = 0; p < N; p++) keys[p] = colorKey(flat[4 * p], flat[4 * p + 1], flat[4 * p + 2]);
    const stride = Math.max(1, Math.floor(N / 60000)), samples = [];
    let ground = 0, seen = 0;
    for (let p = 0; p < N; p += stride) {
      const v = getLab(keys[p]); samples.push(v); seen++;
      if (v[0] > 82 && Math.hypot(v[1], v[2]) < 14) ground++;
    }
    if (ground / seen < LIMITS.groundShare) return { ok: false, reason: 'ground' };
    const inks = findInks(samples);
    if (!inks.length) return { ok: false, reason: 'no-ink' };
    const palette = [[100, 0, 0], ...inks], K = palette.length, cls = new Map(), label = new Uint8Array(N), dist = new Float32Array(N);
    for (let p = 0; p < N; p++) {
      const k = keys[p];
      let c = cls.get(k);
      if (!c) {
        const v = getLab(k); let bi = 0, bd = Infinity;
        for (let i = 0; i < K; i++) { const d = P.deltaE2000(v, palette[i]); if (d < bd) { bd = d; bi = i; } }
        c = [bi, bd]; cls.set(k, c);
      }
      label[p] = c[0]; dist[p] = c[1];
    }
    const clean = modeFilter(modeFilter(label, w, h, K), w, h, K);
    let inkPixels = 0, interior = 0, uncertain = 0, inkInterior = 0, inkDist = 0, inkFar = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, l = clean[p];
      if (l) { inkPixels++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) continue;
      if (clean[p - 1] !== l || clean[p + 1] !== l || clean[p - w] !== l || clean[p + w] !== l) continue;
      interior++;
      const d = P.deltaE2000(getLab(keys[p]), palette[l]);
      if (d > 28) uncertain++;
      if (l) { inkInterior++; inkDist += d; if (d > 18) inkFar++; }
    }
    const quality = { coverage: inkPixels / N, uncertain: interior ? uncertain / interior : 1, meanDistance: inkInterior ? inkDist / inkInterior : 0, inkSpread: inkInterior ? inkFar / inkInterior : 0, inks: inks.length };
    const inkRgb = inks.map(labToRgb), result = { inks: inkRgb.map(hex), quality, width: w, height: h };
    if (quality.coverage < LIMITS.minCoverage) return { ...result, ok: false, reason: 'no-ink' };
    if (quality.coverage > LIMITS.maxCoverage) return { ...result, ok: false, reason: 'ground' };
    if (quality.uncertain > LIMITS.maxUncertain || quality.meanDistance > LIMITS.maxMeanDistance || quality.inkSpread > LIMITS.maxInkSpread) return { ...result, ok: false, reason: 'tones' };
    const out = new Uint8ClampedArray(N * 4);
    for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = inkRgb[l - 1]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    return { ...result, ok: true, data: out, box: [x0, y0, x1 + 1, y1 + 1] };
  }

  // Telefon/kamera fotoğrafı: JPEG içindeki EXIF'te üretici, model veya çekim zamanı etiketi.
  function cameraPhoto(bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
    if (u.length < 4 || u[0] !== 0xFF || u[1] !== 0xD8) return false;
    let i = 2;
    while (i + 4 <= u.length && u[i] === 0xFF) {
      const marker = u[i + 1], len = (u[i + 2] << 8) | u[i + 3];
      if (marker === 0xDA || len < 2) break;
      if (marker === 0xE1 && u[i + 4] === 0x45 && u[i + 5] === 0x78 && u[i + 6] === 0x69 && u[i + 7] === 0x66) return tiffHasCamera(u.subarray(i + 10, i + 2 + len));
      i += 2 + len;
    }
    return false;
  }
  function tiffHasCamera(t) {
    if (t.length < 8) return false;
    const le = t[0] === 0x49, r16 = o => (o + 2 <= t.length ? (le ? t[o] | (t[o + 1] << 8) : (t[o] << 8) | t[o + 1]) : 0);
    const r32 = o => (o + 4 > t.length ? 0 : le ? t[o] + (t[o + 1] << 8) + (t[o + 2] << 16) + t[o + 3] * 16777216 : t[o] * 16777216 + (t[o + 1] << 16) + (t[o + 2] << 8) + t[o + 3]);
    const visit = (off, depth) => {
      if (!off || off + 2 > t.length || depth > 2) return false;
      const n = r16(off);
      for (let e = 0; e < n; e++) {
        const o = off + 2 + e * 12, tag = r16(o);
        if (tag === 0x010F || tag === 0x0110 || tag === 0x9003) return true;   // Make, Model, DateTimeOriginal
        // Yön etiketi 2–8 (dönük/aynalı çekim): telefonlar yazar, tasarım programları yazmaz. Paylaşırken üretici/model
        // silinen telefon fotoğraflarında çoğu zaman yalnız bu etiket kalır. 1 (düz) veya boş değer kanıt sayılmaz.
        if (tag === 0x0112 && depth === 0) { const v = r16(o + 8); if (v >= 2 && v <= 8) return true; }
        if (tag === 0x8769 && visit(r32(o + 8), depth + 1)) return true;        // Exif alt dizini
      }
      return false;
    };
    return visit(r32(4), 0);
  }

  // Kamera bilgisi silinmiş fotoğraf (ör. mesajlaşma uygulamasından kaydedilmiş): hazır logo dosyasında birkaç renk görüntünün
  // çoğunu kaplar ve kenar tek renktir; sahne fotoğrafında ikisi de yoktur. data: en çok 400 piksellik RGBA görüntü.
  function scenePhoto(data, w, h) {
    if (w < 96 || h < 96) return false;
    const border = Math.max(2, Math.floor(Math.min(w, h) * 0.025)), bins = new Uint32Array(32768), edge = [[], [], []];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      if (data[o + 3] < 250) return false;
      bins[(data[o] >> 3) << 10 | (data[o + 1] >> 3) << 5 | data[o + 2] >> 3]++;
      if (x < border || y < border || x >= w - border || y >= h - border) for (let c = 0; c < 3; c++) edge[c].push(data[o + c]);
    }
    const used = bins.filter(n => n > w * h * 0.0005).sort();
    if (used.length < 80 || used.slice(-3).reduce((a, b) => a + b, 0) >= w * h * 0.4) return false;
    const mid = edge.map(v => Uint8Array.from(v).sort()[v.length >> 1]);
    let off = 0; for (let i = 0; i < edge[0].length; i++) if (mid.some((m, c) => Math.abs(edge[c][i] - m) >= 10)) off++;
    return off >= edge[0].length * 0.4;
  }

  const api = { LIMITS, MAX_INKS, flatten, findInks, extract, cameraPhoto, scenePhoto, labToRgb };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PackagePhoto = api;
})(typeof window !== 'undefined' ? window : globalThis);
