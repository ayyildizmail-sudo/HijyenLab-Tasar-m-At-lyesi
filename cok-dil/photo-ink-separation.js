/* Çerçevelenmiş fotoğraf kesitinden düz renkli logo (14 Aralık 2026 kararı).
   Müşteri fotoğrafta logonun çevresine çerçeveyi kendisi koyar; bu modül yalnız o kesiti işler.
   Yapay zekâ, model, yazı tanıma (OCR) ve dış servis yoktur; her adım belirlenimlidir (aynı giriş → aynı çıkış):
   1) Renkli mürekkep: doygunluğu (max−min) yüksek pikseller ton histogramında en çok 3 kümeye ayrılır.
      Kesitin kenarını ve çoğunluğunu kaplayan renk kümesi zemindir (ör. kırmızı kamyon kapısı), mürekkep sayılmaz.
   2) Renksiz mürekkep: yerel zemin parlaklığı (blok yüksek yüzdeliği → genişletme → yumuşatma) tahmin edilir;
      zeminden belirgin koyu pikseller koyu mürekkep, koyu zeminde belirgin açık pikseller açık mürekkep olur.
   3) 3×3 çoğunluk süzgeci, küçük kırıntıların ve kesit kenarına değen ince düz çizgilerin silinmesi.
   4) Her mürekkep tek düz renge boyanır; geri kalan her şey şeffaftır.
   5) Güven denetimi: 3'ten çok mürekkep, çok az ya da çok fazla mürekkep, bulanık kenar → fiyat gösterilmez,
      tasarımcıya yönlendirilir. Yanlış logo sessizce gösterilmez. */
(function (root) {
  'use strict';
  const LIMITS = Object.freeze({
    satInk: 50,            // "açıkça renkli" piksel: max−min
    lumDelta: 55,          // zeminden bu kadar koyu/açık renksiz piksel mürekkeptir
    maxInks: 3,
    minCoverage: 0.01,     // kesitin %1'inden az mürekkep: güvenilmez
    maxCoverage: 0.7,      // kesitin %70'inden çok mürekkep: zemin ayrılamadı
    maxEdgeWidth: 7,       // kenar geçişi (piksel, medyan): daha genişse bulanık (4.5 küçük ama net logoları da reddediyordu)
    tintSat: 12,           // koyu pikselin bir renk kümesine katılması için en az renklilik (max−min)
    tintHue: 25,           // ve ton farkı (derece)
    shadowMax: 110,        // koyu mürekkebin ortanca en parlak kanalı bundan yüksekse (orta gri) gölge sayılabilir
    shadowShare: 0.15,     // ve toplam mürekkebin %15'inden azsa renkli mürekkebe katılır
    closeShare: 0.004,     // çentik kapama yarıçapı: kesitin kısa kenarının binde 4'ü
    partShare: 0.0001,     // toplam mürekkebin on binde birinden küçük kopuk parça kırıntıdır
    darkTintSat: 5,         // koyu mürekkebin bir renge katılması için ortanca renklilik
    darkTintHue: 30,       // ve ton farkı (derece); ince koyu yazı fotoğrafta mürekkebinden biraz kayık tonda çıkar
    sliverShare: 0.006,    // renkliye yapışık koyu parçanın en çok kalınlığı (kesit kısa kenarının binde 6'sı)
    skewMin: 0.8,          // bu açının altındaki yatıklık düzeltilmez (derece)
    skewGain: 1.015,        // izdüşüm keskinliği en az bu oranda artmalı (düz logoyu döndürmemek için)
    lineMin: 0.6,          // satır hizalama: satırın kalan eğimi bu açının altındaysa dokunulmaz (derece)
    lineMax: 8,            // bundan eğik satır tasarım sayılır, dokunulmaz
    lineFit: 0.06,         // harf altlarının düz çizgiden ortanca sapması (harf yüksekliğine oranla)
    lineBow: 0.04,         // satır ortasının uçlara göre bombesi (harf yüksekliğine oranla); kavisli yazı geçemez
    cylGain: 0.5,          // rulo: silindir modeli harf çizgisi kalınlıklarını düz modelin en çok bu oranı kadar hatayla açıklamalı
    cylVar: 0.06,          // düz modelde kalınlık sapması en az bu kadar olmalı (incelme gerçekten var)
    cylSquash: 0.85,       // kenardaki harf en az bu oranda daralmış olmalı
    cylBowMin: 0.05,       // satır bombesi (bakış açısı katsayısı) en az bu…
    cylBowMax: 0.35,       // …en çok bu kadar (~20°); daha eğik bakış rulo fotoğrafında beklenmez
    cylFit: 0.03,          // harf altlarının silindir yayından ortanca sapması (harf yüksekliğine oranla)
    frameNear: 0.85,       // çerçeve: parçanın piksellerinin en az bu kadarı dört kenara yakın olmalı
    frameCover: 0.8,       // ve en az üç kenar bu oranda dolu olmalı (dördüncüsü yarım kalabilir)
    perspMin: 0.03,        // perspektif katsayısı bunun altındaysa düzeltilmez
    perspMax: 0.35,        // en çok bu kadar düzeltilir
    perspT: 8,             // eğilimin belirginliği (gürültüye oranı) en az bu olmalı
    smoothLong: 2400,
    projT: 0.4,            // yarı ton: zeminden mürekkebe doğru en az bu kadar ilerlemiş piksel
    projPerp: 0.3,         // zemin–mürekkep doğrusundan en çok bu kadar sapma (mürekkep uzaklığına oranla)
    projChroma: 20,        // mürekkebin tonu bu kadar belirginse piksel tonda da kaymış olmalı (gri gölge elenir)
    projMinDist: 60,       // zemine bundan yakın mürekkepte uygulanmaz
    edgeWin: 0.07,         // kenar temizleme: köşe/yumuşatma penceresi (şekil boyuna oranla)
    edgeWinMax: 0.008,     // pencerenin üst sınırı (resmin uzun kenarına oranla)
    edgeStraight: 0.025,   // düz sayılacak parçanın en büyük sapması (şekil boyuna oranla)
    edgeDevMax: 0.0025,    // bu sapmanın üst sınırı (resmin uzun kenarına oranla)
    edgeCorner: 50,        // köşe sayılan en küçük dönüş açısı (derece)      // yumuşatılmış çıktının hedef uzun kenarı (piksel; en çok 4 kat büyütme)
    smoothRadius: 0.6,     // yumuşatma yarıçapı (özgün piksel cinsinden, kutu bulanıklığı ×3)
    holeShare: 0.0004,     // kesitin binde 0.4'ünden küçük kapalı boşluk parlama deliğidir, doldurulur
    minSide: 40,           // kesitin kısa kenarı (piksel)
    tramMin: 0.12,         // tram: zeminden beyaza doğru en az bu kadar açılmış piksel (yerel zemine göre)…
    tramMax: 0.85,         // …ve en çok bu kadar (daha açığı beyaz mürekkeptir)
    tramPerp: 0.2,         // zemin–beyaz doğrusundan en çok sapma (uzaklığa oranla): aynı mürekkebin açık tonu
    tramHalo: 0.006,       // mürekkep kenarından bu kadar (kısa kenara oranla) içerisi tram sayılmaz (kenar yumuşaması)
    tramParts: 6,          // tram deseni en az bu kadar benzer boyda parçanın tekrarıdır (parlama tek büyük lekedir)
    tramShare: 0.02,       // ve kesitin en az %2'sini kaplar
    groundTone: 40         // zemin renk kümesine bu RGB uzaklığından yakın renksiz piksel zemindir (koyu mürekkep sayılmaz)
  });
  const DARK_RGB = [25, 25, 25], LIGHT_RGB = [255, 255, 255];

  const hex = rgb => '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  function medianOf(arr, n) { if (!n) return 0; const s = Float64Array.from(arr.subarray ? arr.subarray(0, n) : arr.slice(0, n)).sort(); return s[n >> 1]; }

  // Ton (derece) — doygun pikseller için.
  function hueDist(a, b) { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function circularMean(degs) {
    let x = 0, y = 0; for (const d of degs) { x += Math.cos(d * Math.PI / 180); y += Math.sin(d * Math.PI / 180); }
    const m = Math.atan2(y, x) * 180 / Math.PI; return m < 0 ? m + 360 : m;
  }
  function hueOf(r, g, b) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!d) return 0;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60; return h < 0 ? h + 360 : h;
  }

  // Yerel zemin parlaklığı: B×B bloklarda yüzdelik → R blok genişletme (max veya min) → 2 kez 3×3 ortalama → çift doğrusal.
  // Yüksek yüzdelik (koyu mürekkep için) küçük parlama lekelerinden etkilenmez; genişletme kalın harflerin içini de zemine bağlar.
  function localGround(lum, w, h, bright, skip) {
    const short = Math.min(w, h), B = Math.max(4, Math.round(short / 30)), bw = Math.ceil(w / B), bh = Math.ceil(h / B);
    const blk = new Float32Array(bw * bh), hist = new Uint32Array(256), q = bright ? 0.9 : 0.1;
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
      hist.fill(0); let n = 0;
      for (let y = by * B; y < Math.min(h, by * B + B); y++) for (let x = bx * B; x < Math.min(w, bx * B + B); x++) { if (skip && skip[y * w + x]) continue; hist[lum[y * w + x] | 0]++; n++; }
      // Yalnız renkli mürekkep olan blok: genişletmede etkisiz değer (komşu blok belirler).
      if (!n) { blk[by * bw + bx] = bright ? 0 : 255; continue; }
      const target = q * (n - 1); let acc = 0, v = 0;
      for (; v < 255; v++) { acc += hist[v]; if (acc > target) break; }
      blk[by * bw + bx] = v;
    }
    const R = Math.max(1, Math.round(short / 3 / B));
    let cur = new Float32Array(bw * bh);
    // Ayrılabilir genişletme (önce yatay, sonra dikey).
    const tmp = new Float32Array(bw * bh);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = bright ? 0 : 255;
      for (let d = -R; d <= R; d++) { const xx = x + d; if (xx < 0 || xx >= bw) continue; const v = blk[y * bw + xx]; m = bright ? Math.max(m, v) : Math.min(m, v); }
      tmp[y * bw + x] = m;
    }
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = bright ? 0 : 255;
      for (let d = -R; d <= R; d++) { const yy = y + d; if (yy < 0 || yy >= bh) continue; const v = tmp[yy * bw + x]; m = bright ? Math.max(m, v) : Math.min(m, v); }
      cur[y * bw + x] = m;
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = new Float32Array(bw * bh);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < bh && xx >= 0 && xx < bw) { s += cur[yy * bw + xx]; n++; } }
        next[y * bw + x] = s / n;
      }
      cur = next;
    }
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const fy = Math.min(bh - 1, Math.max(0, (y + 0.5) / B - 0.5)), y0 = Math.floor(fy), y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < w; x++) {
        const fx = Math.min(bw - 1, Math.max(0, (x + 0.5) / B - 0.5)), x0 = Math.floor(fx), x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
        out[y * w + x] = (cur[y0 * bw + x0] * (1 - tx) + cur[y0 * bw + x1] * tx) * (1 - ty) + (cur[y1 * bw + x0] * (1 - tx) + cur[y1 * bw + x1] * tx) * ty;
      }
    }
    return out;
  }

  // Ton histogramından en çok birkaç küme: dairesel yumuşatma, tepe → iki yandaki vadiye kadar.
  function hueClusters(hues, n, minCount) {
    const hist = new Float64Array(36);
    for (let i = 0; i < n; i++) hist[Math.min(35, (hues[i] / 10) | 0)]++;
    const sm = new Float64Array(36);
    for (let i = 0; i < 36; i++) sm[i] = (hist[(i + 35) % 36] + 2 * hist[i] + hist[(i + 1) % 36]) / 4;
    const owner = new Int8Array(36).fill(-1), clusters = [];
    const peaks = [];
    for (let i = 0; i < 36; i++) if (sm[i] > 0 && sm[i] >= sm[(i + 35) % 36] && sm[i] > sm[(i + 1) % 36]) peaks.push(i);
    peaks.sort((a, b) => sm[b] - sm[a]);
    for (const p of peaks) {
      if (owner[p] >= 0) continue;
      const id = clusters.length, bins = [p]; owner[p] = id;
      for (const dir of [-1, 1]) {
        let i = p, prev = sm[p];
        for (let step = 0; step < 17; step++) {
          const j = (i + dir + 36) % 36;
          if (owner[j] >= 0 || sm[j] > prev || sm[j] === 0) break;
          owner[j] = id; bins.push(j); prev = sm[j]; i = j;
        }
      }
      let count = 0; for (const b of bins) count += hist[b];
      clusters.push({ id, bins, count });
    }
    const keep = clusters.filter(c => c.count >= minCount).sort((a, b) => b.count - a.count);
    return { owner, clusters: keep };
  }

  // Oran histogramında (0–1.2, 60 kutu) 0.25–0.75 arasındaki en derin vadi; mürekkep tarafı en az %0.3 olmalı.
  function valleyThreshold(skip, N, ratio) {
    const BINS = 60, hist = new Float64Array(BINS); let n = 0;
    for (let p = 0; p < N; p++) { if (skip[p]) continue; hist[Math.min(BINS - 1, Math.max(0, (ratio(p) / 1.2 * BINS) | 0))]++; n++; }
    if (!n) return 0;
    const sm = new Float64Array(BINS);
    for (let i = 0; i < BINS; i++) { let s = 0, k = 0; for (let d = -2; d <= 2; d++) { const j = i + d; if (j >= 0 && j < BINS) { s += hist[j]; k++; } } sm[i] = s / k; }
    const lo = Math.round(0.25 / 1.2 * BINS), hi = Math.round(0.75 / 1.2 * BINS);
    let best = -1; for (let i = lo; i <= hi; i++) if (best < 0 || sm[i] < sm[best]) best = i;
    let below = 0; for (let i = 0; i < best; i++) below += hist[i];
    let peakAbove = 0; for (let i = best; i < BINS; i++) peakAbove = Math.max(peakAbove, sm[i]);
    // Gerçek vadi: zemin tepesinin %15'inden sığ değil ve altında mürekkep var.
    if (below < 0.003 * n || sm[best] > 0.15 * peakAbove) return 0;
    return (best + 0.5) / BINS * 1.2;
  }

  // r yarıçaplı çoğunluk süzgeci (integral görüntülerle).
  function modeFilter(label, w, h, K, r = 1) {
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
        for (let k = 0; k < K; k++) { const s = sums[k], c = s[yb * W + xb] - s[ya * W + xb] - s[yb * W + xa] + s[ya * W + xa]; if (c > bestN || (c === bestN && k === label[y * w + x])) { bestN = c; best = k; } }
        out[y * w + x] = best;
      }
    }
    return out;
  }

  // 8-bağlantılı bileşenler; kırıntılar ve kenara değen ince düz çizgiler silinir.
  // Kenardan giren kama: çerçeveye giren arka plan parçası (ör. etiketin altındaki duvar şeridi). Bileşen bir
  // kenara yaslanır, o kenar boyunca her sütunda/satırda kenara kadar kesintisiz uzanır ve kalınlığı bir uçtan
  // öbür uca belirgin artar (kama). Sabit kalınlıklı alt çizgi ya da kenara değen harf bu tanıma girmez.
  function removeBorderWedges(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N);
    let removed = 0, id = 0;
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s] >= 0) continue;
      const members = []; let top = 0; stack[top++] = s; comp[s] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1]) if (q >= 0 && label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
      }
      const me = id++;
      if (members.length < 20) continue;
      // Dört kenar için: kenar boyunca her konumda kenardan içeri kesintisiz koşu uzunluğu.
      const sides = [
        { len: w, run: i => { let k = 0; while (k < h && comp[(h - 1 - k) * w + i] === me) k++; return k; } },
        { len: w, run: i => { let k = 0; while (k < h && comp[k * w + i] === me) k++; return k; } },
        { len: h, run: i => { let k = 0; while (k < w && comp[i * w + w - 1 - k] === me) k++; return k; } },
        { len: h, run: i => { let k = 0; while (k < w && comp[i * w + k] === me) k++; return k; } },
      ];
      for (const sd of sides) {
        const runs = []; let covered = 0;
        for (let i = 0; i < sd.len; i++) { const r = sd.run(i); if (r) { runs.push(r); covered += r; } }
        if (runs.length < sd.len * 0.2 || covered < members.length * 0.9) continue;
        const sorted = runs.slice().sort((a, b) => a - b), lo = sorted[Math.floor(sorted.length * 0.1)], hi = sorted[Math.floor(sorted.length * 0.9)];
        if (hi >= 3 * Math.max(1, lo) && hi <= Math.min(w, h) * 0.25) { for (const p of members) label[p] = 0; removed++; break; }
      }
    }
    return removed;
  }
  function removeSpecksAndEdgeLines(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), short = Math.min(w, h);
    const minArea = Math.max(4, Math.round(N * 0.00002)), lineThick = Math.max(3, short * 0.025);
    let removedSpecks = 0, removedLines = 0, id = 0;
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s] >= 0) continue;
      let top = 0, area = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
      stack[top++] = s; comp[s] = id;
      const members = [];
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p); area++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      id++;
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, len = Math.max(bw, bh), thick = area / len;
      const touches = x0 === 0 || y0 === 0 || x1 === w - 1 || y1 === h - 1;
      const edgeLine = touches && thick <= lineThick && (bw >= 0.15 * w || bh >= 0.15 * h || area < N * 0.0015);
      if (area < minArea || edgeLine) { for (const p of members) label[p] = 0; if (edgeLine) removedLines++; else removedSpecks++; }
    }
    return { removedSpecks, removedLines };
  }

  // Mürekkebin içindeki küçük delikler (parlama, buruşukluk) doldurulur: kesit kenarına değmeyen, tek bir mürekkeple
  // çevrili ve küçük boşluklar. Harf içi boşluklar (A, O, R gövdesi) bu sınırdan büyüktür, korunur.
  function fillSmallHoles(label, w, h, maxArea) {
    const N = w * h, seen = new Uint8Array(N), stack = new Int32Array(N);
    let filled = 0;
    for (let s = 0; s < N; s++) {
      if (label[s] || seen[s]) continue;
      let top = 0, touches = false, owner = -1, mixed = false; const members = [];
      stack[top++] = s; seen[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touches = true;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx, l = label[q];
          if (l) { if (owner < 0) owner = l; else if (owner !== l) mixed = true; }
          else if (!seen[q]) { seen[q] = 1; stack[top++] = q; }
        }
      }
      if (touches || mixed || owner < 0 || members.length > maxArea) continue;
      for (const p of members) label[p] = owner;
      filled++;
    }
    return filled;
  }

  // Kenar çentiklerini kapatma (morfolojik kapama): her mürekkep r piksel genişletilip daraltılır; yalnız boş pikseller
  // o mürekkeple dolar. Harf aralıkları 2r'den genişse birleşmez.
  function boxPass(src, w, h, r, horizontal, wantAll) {
    const out = new Uint8Array(w * h), lenA = horizontal ? h : w, lenB = horizontal ? w : h;
    for (let a = 0; a < lenA; a++) {
      let sum = 0; const at = b => src[horizontal ? a * w + b : b * w + a];
      for (let b = 0; b < Math.min(r, lenB); b++) sum += at(b);
      for (let b = 0; b < lenB; b++) {
        if (b + r < lenB) sum += at(b + r);
        if (b - r - 1 >= 0) sum -= at(b - r - 1);
        const span = Math.min(lenB - 1, b + r) - Math.max(0, b - r) + 1;
        out[horizontal ? a * w + b : b * w + a] = wantAll ? (sum === span ? 1 : 0) : (sum > 0 ? 1 : 0);
      }
    }
    return out;
  }
  function closeNotches(label, w, h, K, r) {
    let added = 0;
    for (let l = 1; l < K; l++) {
      const m = new Uint8Array(w * h); let any = false;
      for (let p = 0; p < w * h; p++) if (label[p] === l) { m[p] = 1; any = true; }
      if (!any) continue;
      const dil = boxPass(boxPass(m, w, h, r, true, false), w, h, r, false, false);
      const clo = boxPass(boxPass(dil, w, h, r, true, true), w, h, r, false, true);
      for (let p = 0; p < w * h; p++) if (clo[p] && !label[p]) { label[p] = l; added++; }
    }
    return added;
  }
  // Toplam mürekkebin binde birinden küçük kopuk parçalar kırıntıdır (parlama, toz); atılır.
  function dropTinyParts(label, w, h, share) {
    const N = w * h, comp = new Uint8Array(N), stack = new Int32Array(N); let ink = 0, dropped = 0;
    for (let p = 0; p < N; p++) if (label[p]) ink++;
    const minArea = Math.max(4, ink * share);
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s]) continue;
      let top = 0; const members = []; stack[top++] = s; comp[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && !comp[q]) { comp[q] = 1; stack[top++] = q; }
        }
      }
      if (members.length < minArea) { for (const p of members) label[p] = 0; dropped++; }
    }
    return dropped;
  }

  // Kenar kırıntısı: kesitin kenar bandında (kısa kenarın %15'i), logonun büyük parçalarından uzakta (en büyük parçanın
  // yüksekliğinden fazla) duran küçük parçalar (her biri mürekkebin %0.5'inden az) paket kenarındaki parlama ya da
  // tırtıklı kenardır; logo değildir. Harfin noktası, ® işareti gibi logoya yakın küçük parçalar korunur.
  function dropStrayParts(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), parts = []; let ink = 0;
    for (let p = 0; p < N; p++) if (label[p]) ink++;
    if (!ink) return 0;
    for (let s0 = 0; s0 < N; s0++) {
      if (!label[s0] || comp[s0] >= 0) continue;
      let top = 0, n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1; const id = parts.length; stack[top++] = s0; comp[s0] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; n++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      parts.push({ n, box: [x0, y0, x1 + 1, y1 + 1] });
    }
    const large = parts.filter(c => c.n >= 0.02 * ink);
    if (!large.length) return 0;
    const reach = Math.max(...large.map(c => c.box[3] - c.box[1])), band = 0.15 * Math.min(w, h);
    const gap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
    const drop = new Uint8Array(parts.length); let dropped = 0;
    parts.forEach((c, i) => {
      if (c.n >= 0.005 * ink) return;
      const b = c.box, inBand = b[0] < band || b[1] < band || w - b[2] < band || h - b[3] < band;
      if (inBand && large.every(L => gap(b, L.box) > reach)) { drop[i] = 1; dropped++; }
    });
    if (dropped) for (let p = 0; p < N; p++) if (comp[p] >= 0 && drop[comp[p]]) label[p] = 0;
    return dropped;
  }

  // Renkli harfin kenarına yapışık ince koyu şerit (bulanık kenarın koyu tarafı) ayrı siyah mürekkep değildir:
  // komşu renkli mürekkebe katılır. Kalın ya da renkliye değmeyen koyu parçalar (gerçek siyah yazı) korunur.
  function mergeDarkSlivers(label, w, h, DARK, maxThick) {
    const N = w * h, seen = new Uint8Array(N), stack = new Int32Array(N); let merged = 0;
    for (let s = 0; s < N; s++) {
      if (label[s] !== DARK || seen[s]) continue;
      let top = 0; const members = []; const touch = new Map(); let edge = 0;
      stack[top++] = s; seen[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx, l = label[q];
          if (l === DARK) { if (!seen[q]) { seen[q] = 1; stack[top++] = q; } }
          else { edge++; if (l && l < DARK) touch.set(l, (touch.get(l) || 0) + 1); }
        }
      }
      if (!touch.size) continue;
      let ink = 0, inkN = 0; for (const [l, n] of touch) if (n > inkN) { ink = l; inkN = n; }
      // Kalınlık ≈ 2·alan/çevre. Çevrenin yarıdan fazlası renkli mürekkebe değmeli.
      const thick = 2 * members.length / Math.max(1, edge);
      if (thick <= maxThick && inkN >= 0.35 * edge) { for (const p of members) label[p] = ink; merged++; }
    }
    return merged;
  }

  // Fotoğraf rengini baskı rengine yaklaştırır: ton korunur, soluk/karanlık kayıt hafifçe canlandırılır.
  // gain: fotoğrafın pozlama düzeltmesi (açık zeminin beyaza oranı). Koyu renkler (lacivert, bordo) koyu kalır;
  // eskiden her renk en az %82 parlaklığa çekiliyordu, lacivert açık mavi-mora dönüyordu.
  function vivid(rgb, gain = 1.25) {
    const [r, g, b] = rgb, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx <= 0) return [0, 0, 0];
    const h = hueOf(r, g, b), s0 = (mx - mn) / mx, v0 = mx / 255;
    const s = Math.min(1, s0 * 1.15 + 0.05), v1 = v0 * gain, v = v1 >= 0.55 ? Math.max(v1, 0.82) : Math.max(0.12, Math.min(0.6, v1 * 1.1)); // orta/açık renk canlanır, koyu renk koyu kalır
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    const [rr, gg, bb] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [rr, gg, bb].map(t => Math.round(255 * (t + m)));
  }

  // "Açıkça renkli" piksel: mutlak doygunluk yüksek ya da (koyu lacivert gibi) parlaklığına göre belirgin doygun.
  const chromatic = (mx, sat) => mx > 45 && (sat > LIMITS.satInk || (sat >= 25 && sat > 0.45 * mx));

  function separate(data, w, h, options = {}) {
    if (!data || data.length !== w * h * 4 || w < 8 || h < 8) return { ok: false, reliable: false, reason: 'size', reasons: ['size'] };
    const N = w * h, lum = new Float32Array(N), hue = new Float32Array(N), chromCand = new Uint8Array(N);
    for (let p = 0; p < N; p++) {
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      lum[p] = (r + g + b) / 3; hue[p] = hueOf(r, g, b); chromCand[p] = chromatic(mx, mx - mn) ? 1 : 0;
    }
    const margin = Math.max(2, Math.round(Math.min(w, h) * 0.04));
    const border = p => { const x = p % w, y = (p - x) / w; return x < margin || y < margin || x >= w - margin || y >= h - margin; };
    // 1) Renkli mürekkep kümeleri (ton histogramı).
    const chromIdx = new Int32Array(N), chromHue = new Float32Array(N); let nc = 0;
    for (let p = 0; p < N; p++) if (chromCand[p]) { chromIdx[nc] = p; chromHue[nc++] = hue[p]; }
    const { owner, clusters } = hueClusters(chromHue, nc, Math.max(20, N * 0.003));
    const clusterOf = new Int8Array(N).fill(-1);
    for (let i = 0; i < nc; i++) { const o = owner[Math.min(35, (chromHue[i] / 10) | 0)], c = clusters.findIndex(k => k.id === o); if (c >= 0) clusterOf[chromIdx[i]] = c; }
    // Zemin olan renk kümesi: kesit kenarının yarısından çoğunu ya da kesitin %55'inden çoğunu kaplar.
    let borderN = 0; const borderShare = new Float64Array(clusters.length), share = new Float64Array(clusters.length);
    for (let p = 0; p < N; p++) { const c = clusterOf[p]; if (c >= 0) share[c]++; if (border(p)) { borderN++; if (c >= 0) borderShare[c]++; } }
    // Ayrıca kenarın ortanca rengine çok yakın (ör. soluk lavanta etiket; gürültüyle eşiğin iki yanına düşer) küme de zemindir.
    const borderRgb = [[], [], []], clusterRgb = clusters.map(() => [[], [], []]);
    for (let p = 0; p < N; p += 2) {
      const c = clusterOf[p];
      if (border(p)) for (let k = 0; k < 3; k++) borderRgb[k].push(data[4 * p + k]);
      if (c >= 0) for (let k = 0; k < 3; k++) clusterRgb[c][k].push(data[4 * p + k]);
    }
    const bMed = borderRgb.map(a => medianOf(a, a.length));
    const groundCluster = clusters.findIndex((c, i) => {
      if (borderShare[i] / borderN > 0.5 || share[i] / N > 0.55) return true;
      const m = clusterRgb[i].map(a => medianOf(a, a.length));
      return borderShare[i] / borderN > 0.15 && Math.hypot(m[0] - bMed[0], m[1] - bMed[1], m[2] - bMed[2]) < 40;
    });
    // 2) Renksiz mürekkep: yerel zemine göre koyu ve açık adaylar.
    const chromInk = new Uint8Array(N);
    for (let p = 0; p < N; p++) chromInk[p] = clusterOf[p] >= 0 && clusterOf[p] !== groundCluster ? 1 : 0;
    const hi = localGround(lum, w, h, true, chromInk), lo = localGround(lum, w, h, false, chromInk);
    // Eşik: renksiz piksellerde (zemine göre) oran histogramındaki vadi. Mürekkep ile zemin arasında boşluk vardır;
    // gölge ve JPEG gürültüsü zeminin tarafında kalır. Vadi bulunamazsa zeminden 55 birim (karanlık zeminde %38).
    const darkRatio = p => lum[p] / Math.max(1, hi[p]), lightRatio = p => (255 - lum[p]) / Math.max(1, 255 - lo[p]);
    const tDark = valleyThreshold(chromInk, N, darkRatio), tLight = valleyThreshold(chromInk, N, lightRatio);
    const isDark = p => hi[p] - lum[p] > 20 && (tDark ? darkRatio(p) < tDark : lum[p] < hi[p] - Math.min(LIMITS.lumDelta, 0.38 * hi[p]));
    const isLight = p => lum[p] - lo[p] > 20 && (tLight ? lightRatio(p) < tLight : lum[p] > lo[p] + Math.min(LIMITS.lumDelta, 0.38 * (255 - lo[p])));
    // Renkli zemin kesitin çoğunu kaplıyorsa (ör. mavi tabelada beyaz yazı) zemin o renktir: kenara giren başka
    // yüzey (ambalajın beyazı) zemin sanılmaz ve zemin rengindeki pikseller koyu mürekkep sayılmaz.
    const groundMajor = groundCluster >= 0 && share[groundCluster] / N > 0.55;
    const gLum = groundMajor ? clusterRgb[groundCluster].map(a => medianOf(a, a.length)).reduce((u, v) => u + v, 0) / 3 : 0;
    const groundLike = p => groundMajor && clusterOf[p] === groundCluster && lum[p] >= gLum - LIMITS.lumDelta;
    // Zemin renk kümesinin eşiğin altında kalan (az doygun) pikselleri de zemindir: kesit kenarındaki kraft/renkli
    // yüzey şeridi açık etikete göre koyu görünse de mürekkep değildir; zemin kümesinin ortanca rengine yakınsa sayılmaz.
    const gMed = groundCluster >= 0 ? clusterRgb[groundCluster].map(a => medianOf(a, a.length)) : null;
    const groundTone = p => !!gMed && Math.hypot(data[4 * p] - gMed[0], data[4 * p + 1] - gMed[1], data[4 * p + 2] - gMed[2]) < LIMITS.groundTone;
    let darkN = 0, lightN = 0; const bl = [];
    for (let p = 0; p < N; p++) {
      if (chromInk[p]) continue;
      if (isDark(p) && !groundLike(p) && !groundTone(p)) darkN++;
      if (isLight(p)) lightN++;
      if (border(p)) bl.push(lum[p]);
    }
    // Orta tonlu zeminde (ör. mavi etikette beyaz ve siyah yazı) iki yönde de gerçek vadi varsa ikisi de alınır.
    const borderLum = groundMajor ? gLum : bl.length ? medianOf(bl, bl.length) : 128;
    // Zemin kutbu: açık kenarda (≥150) koyu mürekkep, çok karanlık kenarda (≤35) açık mürekkep; arada mürekkep
    // azınlıktır: daha az aday piksel veren yön seçilir (az pozlanmış gri plakadaki siyah yazı gibi).
    // Bir yönde anlamlı aday yoksa (kesitin %0.5'inden az) öbür yön seçilir.
    const dSig = darkN >= 0.005 * N, lSig = lightN >= 0.005 * N;
    let polarity = borderLum >= 150 ? 'dark' : borderLum <= 35 ? 'light'
      : dSig !== lSig ? (dSig ? 'dark' : 'light') : (darkN <= lightN ? 'dark' : 'light');
    // Renkli zeminde kutup, zeminden belirgin (lumDelta) ayrışan piksel sayısıyla seçilir; zemin içi gölge sayılmaz.
    if (groundMajor) {
      let ds = 0, ls = 0;
      for (let p = 0; p < N; p++) { if (chromInk[p]) continue; if (lum[p] < gLum - LIMITS.lumDelta) ds++; else if (lum[p] > gLum + LIMITS.lumDelta) ls++; }
      if (ds >= 0.005 * N || ls >= 0.005 * N) polarity = ls >= ds ? 'light' : 'dark';
    }
    if (borderLum > 70 && borderLum < 150 && tDark && tLight && darkN >= 0.005 * N && lightN >= 0.005 * N && darkN + lightN < 0.6 * N) polarity = 'both';
    const wantDark = polarity !== 'light', wantLight = polarity !== 'dark';
    // 3) Etiketler: 0 zemin, 1..k renk kümeleri, sonra koyu ve açık renksiz mürekkep.
    const inkClusters = clusters.map((c, i) => i).filter(i => i !== groundCluster).slice(0, LIMITS.maxInks);
    const DARK = inkClusters.length + 1, LIGHT = DARK + 1, K = LIGHT + 1, label = new Uint8Array(N);
    // Aynı mürekkebin koyu/gölgeli kısmı (ör. lacivert yazının koyu yeri, altın yazının koyu kenarı) siyah sayılmaz:
    // hafif renkli ve tonu bir renk kümesine yakın koyu piksel o kümeye katılır. Aksi hâlde tek renk iki renk sayılır.
    const inkHue = inkClusters.map(i => circularMean(clusters[i].bins.map(b => b * 10 + 5)));
    const nearInk = p => {
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2], mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b);
      if (sat < LIMITS.tintSat || sat < 0.08 * mx) return -1;
      let best = -1, bestD = LIMITS.tintHue;
      for (let k = 0; k < inkHue.length; k++) { const d = hueDist(hue[p], inkHue[k]); if (d <= bestD) { bestD = d; best = k; } }
      return best;
    };
    for (let p = 0; p < N; p++) {
      const c = clusterOf[p], k = c >= 0 ? inkClusters.indexOf(c) : -1;
      if (k >= 0) label[p] = k + 1;
      else if (wantDark && isDark(p) && !groundLike(p) && !groundTone(p)) { const t = nearInk(p); label[p] = t >= 0 ? t + 1 : DARK; }
      else if (wantLight && isLight(p)) label[p] = LIGHT;
    }
    let clean = modeFilter(label, w, h, K, 1);
    // Az sayıda açık (veya iki yönlü durumda koyu) piksel mürekkep değil, parlama/yansıma ya da kesite giren
    // başka bir nesnedir: toplam mürekkebin %15'inden azsa atılır.
    if (polarity === 'both') {
      let nd = 0, nl = 0, all = 0;
      for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; all++; if (l === DARK) nd++; else if (l === LIGHT) nl++; }
      const drop = nl < 0.15 * all ? LIGHT : nd < 0.15 * all ? DARK : 0;
      if (drop) { clean = Uint8Array.from(clean, l => (l === drop ? 0 : l)); polarity = drop === LIGHT ? 'dark' : 'light'; }
    }
    const beforeEdges = Uint8Array.from(clean);
    const removed = removeSpecksAndEdgeLines(clean, w, h);
    removed.borderWedges = removeBorderWedges(clean, w, h);
    removed.closedNotches = closeNotches(clean, w, h, K, Math.max(1, Math.round(Math.min(w, h) * LIMITS.closeShare)));
    removed.filledHoles = fillSmallHoles(clean, w, h, Math.max(6, Math.round(N * LIMITS.holeShare)));
    removed.droppedParts = dropTinyParts(clean, w, h, LIMITS.partShare);
    removed.mergedSlivers = mergeDarkSlivers(clean, w, h, DARK, Math.max(2, Math.min(w, h) * LIMITS.sliverShare));
    removed.strayParts = dropStrayParts(clean, w, h);
    // Renkli mürekkebin yanında az sayıda ve gerçekte siyah olmayan (orta gri) "koyu" piksel, aynı mürekkebin
    // gölgesi/kenarıdır: en büyük renk mürekkebine katılır. Gerçek siyah mürekkep fotoğrafta da belirgin koyudur.
    // Pozlama: açık zeminde zemin beyaz kabul edilir (ör. gri görünen kâğıt 160 → ×1.5); koyu zeminde sabit.
    const gain = borderLum >= 120 ? Math.min(1.6, Math.max(1, 240 / borderLum)) : 1.25;
    let darkMax = null, darkTint = null;
    if (inkClusters.length) {
      const mxs = [], inkCount = new Float64Array(K);
      for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; inkCount[l]++; if (l === DARK) mxs.push(Math.max(data[4 * p], data[4 * p + 1], data[4 * p + 2])); }
      if (mxs.length) {
        darkMax = medianOf(mxs, mxs.length);
        let total = 0, big = 1; for (let l = 1; l < DARK; l++) { total += inkCount[l]; if (inkCount[l] > inkCount[big]) big = l; }
        if (darkMax > LIMITS.shadowMax && mxs.length < LIMITS.shadowShare * (total + mxs.length)) {
          for (let p = 0; p < N; p++) if (clean[p] === DARK) clean[p] = big;
        } else {
          // "Koyu" piksellerin ortanca rengi bir renkli mürekkebin tonundaysa (ör. küçük lacivert yazı fotoğrafta
          // siyaha yakın çıkar) ve renklilik taşıyorsa, o mürekkebin koyu kaydıdır: ona katılır.
          const med = c => { const a = []; for (let p = 0; p < N; p += 1) if (clean[p] === DARK) a.push(data[4 * p + c]); return medianOf(a, a.length); };
          const dm = [med(0), med(1), med(2)], dSat = Math.max(...dm) - Math.min(...dm), dHue = hueOf(dm[0], dm[1], dm[2]);
          let tint = -1, bd = LIMITS.darkTintHue;
          // Yalnız koyu renkli mürekkebe (lacivert, koyu yeşil, bordo) katılır; turuncu/kırmızı yanındaki gerçek siyah korunur.
          const darkInk = l => { const a = []; for (let p = 0; p < N; p += 3) if (clean[p] === l) a.push(Math.max(data[4 * p], data[4 * p + 1], data[4 * p + 2])); return a.length && medianOf(a, a.length) * gain < 0.55 * 255; };
          for (let l = 1; l < DARK; l++) { if (!inkCount[l]) continue; const d = hueDist(dHue, inkHue[l - 1]); if (d <= bd) { bd = d; tint = l; } }
          darkTint = { sat: dSat, hue: Math.round(dHue) };
          if (tint > 0 && dSat >= LIMITS.darkTintSat && darkInk(tint)) for (let p = 0; p < N; p++) if (clean[p] === DARK) clean[p] = tint;
        }
      }
    }
    // 4) Renkler: kümenin piksellerinin medyanı → canlandırma. Birbirine çok yakın renkler birleşir.
    const counts = new Float64Array(K), sums = Array.from({ length: K }, () => [[], [], []]), groundSum = [[], [], []];
    for (let p = 0; p < N; p++) {
      const l = clean[p];
      if (!l) { if (p % 3 === 0) for (let c = 0; c < 3; c++) groundSum[c].push(data[4 * p + c]); continue; }
      counts[l]++;
      if (l < DARK && label[p] === l) for (let c = 0; c < 3; c++) sums[l][c].push(data[4 * p + c]);
    }
    const paint = [];
    for (let l = 1; l < K; l++) {
      if (l === DARK) { paint[l] = DARK_RGB; continue; }
      if (l === LIGHT) { paint[l] = LIGHT_RGB; continue; }
      const s = sums[l], n = s[0].length;
      paint[l] = vivid(n ? [0, 1, 2].map(c => medianOf(s[c], n)) : [128, 128, 128], gain);
    }
    for (let a = 1; a < DARK; a++) for (let b = a + 1; b < DARK; b++) {
      if (!counts[a] || !counts[b]) continue;
      const d = Math.hypot(...[0, 1, 2].map(c => paint[a][c] - paint[b][c]));
      if (d < 40) { const keep = counts[a] >= counts[b] ? a : b, drop = keep === a ? b : a; for (let p = 0; p < N; p++) if (clean[p] === drop) clean[p] = keep; counts[keep] += counts[drop]; counts[drop] = 0; }
    }
    // 5) Güven denetimi.
    let inkPixels = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (clean[y * w + x]) { inkPixels++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const used = []; for (let l = 1; l < K; l++) if (counts[l] >= Math.max(1, inkPixels * 0.004)) used.push(l);
    const candidateInks = clusters.length - (groundCluster >= 0 ? 1 : 0) + (counts[DARK] ? 1 : 0) + (counts[LIGHT] ? 1 : 0);
    const edgeWidth = edgeTransition(data, w, h, clean);
    const gn = groundSum[0].length, groundRgb = gn ? [0, 1, 2].map(c => medianOf(groundSum[c], gn)) : [255, 255, 255];
    // Açık (beyaz) mürekkep beyaz ambalajda görünmez: zemin rengi ambalaj zemini olarak önerilir.
    const lightInk = used.includes(LIGHT), ground = lightInk ? (groundCluster >= 0 ? vivid(groundRgb) : groundRgb) : null;
    const quality = { coverage: inkPixels / N, darkMax, darkTint, inks: used.length, candidateInks, edgeWidth, polarity, borderLum: Math.round(borderLum), groundCluster: groundCluster >= 0, ...removed };
    const reasons = [];
    if (Math.min(w, h) < LIMITS.minSide) reasons.push('small');
    if (candidateInks > LIMITS.maxInks || used.length > LIMITS.maxInks) reasons.push('too-many-inks');
    if (quality.coverage < LIMITS.minCoverage) reasons.push('little-ink');
    if (quality.coverage > LIMITS.maxCoverage) reasons.push('too-much-ink');
    if (edgeWidth === null) reasons.push('low-contrast');
    else if (edgeWidth > LIMITS.maxEdgeWidth) reasons.push('blurry');
    if (lightInk && Math.min(...groundRgb) > 200) reasons.push('light-on-light');
    const inks = used.map(l => hex(paint[l]));
    const base = { width: w, height: h, inks, quality, reasons, reliable: reasons.length === 0, ground: ground ? hex(ground) : null };
    if (!inkPixels) return { ...base, ok: false, reliable: false, reason: 'no-ink', reasons: reasons.includes('little-ink') ? reasons : [...reasons, 'little-ink'] };
    const out = new Uint8ClampedArray(N * 4);
    for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = paint[l]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    const box = [x0, y0, x1 + 1, y1 + 1];
    // Düzeltilmiş kesitin sonucu ancak aynı logo çıkarsa kullanılır: aynı renk sayısı, aynı kutupluluk,
    // mürekkep payı ±%35 içinde. Aksi halde (ör. beyaz yazı kayboldu) düzeltme bırakılır.
    // Döndürmeden önce kenardan giren parçalar (çizgi, kama, benek) zemin rengine boyanır: döndürülen kesitte
    // artık kenara değmeyecekleri için ikinci geçişte logo sanılmasınlar.
    let fixData = null;
    const cleaned = () => {
      if (fixData) return fixData;
      fixData = Uint8ClampedArray.from(data);
      for (let p = 0; p < N; p++) if (beforeEdges[p] && !clean[p]) { fixData[4 * p] = groundRgb[0]; fixData[4 * p + 1] = groundRgb[1]; fixData[4 * p + 2] = groundRgb[2]; }
      return fixData;
    };
    const sameLogo = r2 => r2.ok && r2.inks.length === used.length && r2.quality.polarity === polarity &&
      r2.reasons.length <= reasons.length && (Math.abs(r2.quality.coverage - quality.coverage) <= 0.35 * quality.coverage ||
      // Düzeltme bir sorun uyarısını kaldırdıysa (ör. bulanık), eğik çekimde kaybolan ince parçalar geri gelmiş
      // demektir: mürekkep payının %75'e kadar artmasına izin verilir.
      (r2.reasons.length < reasons.length && r2.quality.coverage > quality.coverage && r2.quality.coverage <= 1.75 * quality.coverage));
    // Yatık çekim: logo 0.8°–15° yatıksa kesit o açı kadar döndürülür ve bir kez yeniden ayrıştırılır.
    if (options.deskew !== false) {
      const sk = estimateSkew(clean, w, h);
      quality.skew = sk;
      if (Math.abs(sk.angle) >= LIMITS.skewMin && sk.gain >= LIMITS.skewGain) {
        const rot = rotateRgba(cleaned(), w, h, -sk.angle, groundRgb);
        const again = separate(rot.data, rot.width, rot.height, { ...options, deskew: false });
        if (sameLogo(again)) { again.quality.skew = { ...sk, applied: true }; return again; }
      }
    }
    // Yandan çekim (perspektif): dikey kenarlar birbirine yaklaşıyor ya da yatay kenarlar açılıyorsa kesit
    // düzeltilir ve bir kez yeniden ayrıştırılır. Eğik (italik) yazı bozulmasın diye kayma düzeltilmez.
    if (options.perspective !== false) {
      const pe = estimatePerspective(clean, w, h);
      quality.perspective = pe;
      if (pe.gx || pe.gy) {
        const wr = warpPerspective(cleaned(), w, h, pe.gx, pe.gy, groundRgb);
        const again = separate(wr.data, wr.width, wr.height, { ...options, deskew: false, perspective: false });
        if (sameLogo(again)) { again.quality.perspective = { ...pe, applied: true }; if (quality.skew) again.quality.skew = quality.skew; return again; }
      }
    }
    // Rulo: harf çizgileri kenarlara doğru inceliyor ve satırlar aynı silindir yayını çiziyorsa rulo açılır.
    if (options.cylinder !== false) {
      const cyl = estimateCylinder(clean, w, h);
      quality.cylinder = cyl;
      if (cyl) {
        const un = unwrapCylinder(cleaned(), w, h, cyl, groundRgb);
        const again = separate(un.data, un.width, un.height, { ...options, deskew: false, perspective: false, cylinder: false });
        if (sameLogo(again)) { again.quality.cylinder = { ...cyl, applied: true }; if (quality.skew) again.quality.skew = quality.skew; return again; }
      }
    }
    // Dikdörtgen çerçeve fotoğrafta dalgalıysa düz çizilir (bir kez).
    if (options.frame !== false) {
      const fr = estimateFrame(clean, w, h);
      // Çerçeve en güvenilir yatay referanstır: yatıksa (≥0.2°) önce kesit çerçeve yatay olacak şekilde döndürülür.
      const deg = fr ? fr.angle * 180 / Math.PI : 0;
      if (fr && Math.abs(deg) >= 0.2 && options.frameTurn !== false) {
        const rot = rotateRgba(cleaned(), w, h, -deg, groundRgb);
        const again = separate(rot.data, rot.width, rot.height, { ...options, deskew: false, perspective: false, cylinder: false, frameTurn: false });
        if (sameLogo(again) && again.quality.frame) { for (const k of ['skew', 'perspective', 'cylinder']) if (quality[k] && !again.quality[k]) again.quality[k] = quality[k]; again.quality.frame.turned = deg; return again; }
      }
      if (fr) {
        const again = separate(redrawFrame(cleaned(), w, h, fr, groundRgb), w, h, { ...options, deskew: false, perspective: false, cylinder: false, frame: false });
        if (sameLogo(again)) { again.quality.frame = { angle: fr.angle, thick: fr.thick, applied: true }; for (const k of ['skew', 'perspective', 'cylinder']) if (quality[k] && !again.quality[k]) again.quality[k] = quality[k]; return again; }
      }
    }
    // Kavisli yüzey: satırlar farklı açıyla eğikse her satır ayrı hizalanır (bir kez).
    if (options.lines !== false) {
      const al = alignTextLines(clean, w, h);
      if (al) {
        const again = separate(shiftComponents(cleaned(), w, h, al, groundRgb), w, h, { ...options, deskew: false, perspective: false, lines: false });
        if (sameLogo(again)) { again.quality.lines = true; if (quality.skew) again.quality.skew = quality.skew; if (quality.perspective) again.quality.perspective = quality.perspective; return again; }
      }
    }
    // Yarı ton kurtarma (yalnız son çizim; tüm kararlar verildikten sonra): renk gruplaması bulanık ince çizgileri (zeminle karışmış piksel) zemin sayar. Zemin rengiyle
    // her renkli mürekkep arasındaki doğruda, mürekkebe doğru en az projT ilerlemiş ve doğrudan az sapan pikseller
    // o mürekkebe katılır. Koyu/açık (renksiz) mürekkeplere uygulanmaz: zemin gölgesi/parlaması onlara benzer.
    if (options.proj !== false) {
      const gs = [[], [], []], is = Array.from({ length: K }, () => [[], [], []]);
      for (let p = 0; p < N; p += 2) { const l = clean[p]; if (!l) { for (let c = 0; c < 3; c++) gs[c].push(data[4 * p + c]); } else if (l < DARK && label[p] === l) for (let c = 0; c < 3; c++) is[l][c].push(data[4 * p + c]); }
      if (gs[0].length) {
        const G = [0, 1, 2].map(c => medianOf(gs[c], gs[0].length)), axes = [];
        for (let l = 1; l < DARK; l++) {
          if (is[l][0].length < 20) continue;
          const I = [0, 1, 2].map(c => medianOf(is[l][c], is[l][0].length)), v = [I[0] - G[0], I[1] - G[1], I[2] - G[2]], L2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
          // Renk tonu ekseni (parlaklıktan arındırılmış): renkli mürekkepte piksel tonca da mürekkebe kaymış olmalı;
          // gri gölge koyulukta benzese de tonda kaymaz.
          const m = (v[0] + v[1] + v[2]) / 3, cv = [v[0] - m, v[1] - m, v[2] - m], C2 = cv[0] * cv[0] + cv[1] * cv[1] + cv[2] * cv[2];
          if (L2 >= LIMITS.projMinDist * LIMITS.projMinDist) axes.push({ l, v, L2, cv, C2 });
        }
        // Uygun pikseller yalnız mevcut mürekkepten başlayarak komşuluk boyunca katılır (kopuk çizgi birleşir;
        // mürekkebe bağlı olmayan gölge/leke katılmaz).
        const fit = new Uint8Array(N);
        if (axes.length) for (let p = 0; p < N; p++) {
          if (clean[p]) continue;
          const d = [data[4 * p] - G[0], data[4 * p + 1] - G[1], data[4 * p + 2] - G[2]]; let best = 0, bt = 0, be = Infinity;
          for (const a of axes) {
            const t = (d[0] * a.v[0] + d[1] * a.v[1] + d[2] * a.v[2]) / a.L2; if (t < 0.15 || t > 1.6) continue;
            const e0 = d[0] - t * a.v[0], e1 = d[1] - t * a.v[1], e2 = d[2] - t * a.v[2], e = (e0 * e0 + e1 * e1 + e2 * e2) / a.L2;
            if (e < be) { be = e; best = a.l; bt = t; }
          }
          if (!best || bt < LIMITS.projT || be > LIMITS.projPerp * LIMITS.projPerp) continue;
          const ax = axes.find(a => a.l === best);
          if (ax.C2 >= LIMITS.projChroma * LIMITS.projChroma) {
            const m = (d[0] + d[1] + d[2]) / 3, tc = ((d[0] - m) * ax.cv[0] + (d[1] - m) * ax.cv[1] + (d[2] - m) * ax.cv[2]) / ax.C2;
            if (tc < LIMITS.projT) continue;
          }
          fit[p] = best;
        }
        let added = 0; const queue = [];
        for (let p = 0; p < N; p++) if (clean[p] && clean[p] < DARK) queue.push(p);
        for (let qi = 0; qi < queue.length; qi++) {
          const p = queue[qi], l = clean[p], x = p % w, y = (p - x) / w;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
            const q = yy * w + xx; if (clean[q] || fit[q] !== l) continue;
            clean[q] = l; added++; queue.push(q);
          }
        }
        if (added) { clean = modeFilter(clean, w, h, K, 1); quality.halftone = added; }
      }
    }
    // Tram (yarım ton): renkli zemin mürekkebinin beyaza açılmış tonu (ör. mavi ambalajdaki açık mavi tekrar eden
    // işaretler). Baskıda ayrı mürekkep değildir, aynı mürekkebin noktalı basımıdır; ambalaja aynı açıklıkta
    // yarı saydam beyaz olarak işlenir ve baskı rengi sayısını artırmaz.
    const tram = options.tram === false ? null : tramLayer(data, w, h, clean, label, LIGHT, used.includes(LIGHT) && groundCluster >= 0);
    // Desen logoya işlenmez: zemin baskısının parçası olarak ayrı döndürülür (pattern) ve ambalajın bütün renkli
    // zeminine döşenir. Düzenli kafes varsa tek öğe kafes adımıyla; kafes yoksa (serpilmiş desen) logonun dışındaki
    // bir şerit karo olarak tekrarlanır. İkisi de kurulamazsa tram yalnız bulunduğu yerde logoya işlenir.
    const repeat = tram && (tram.lattice || tram.tile), lattice = tram && tram.lattice;
    if (tram) {
      quality.tram = { percent: tram.percent, parts: tram.parts, share: Math.round(tram.share * 1000) / 1000, lattice: !!lattice, tile: !lattice && !!repeat };
      if (!repeat) { box[0] = Math.min(box[0], tram.box[0]); box[1] = Math.min(box[1], tram.box[1]); box[2] = Math.max(box[2], tram.box[2]); box[3] = Math.max(box[3], tram.box[3]); }
    }
    const patternAt = k => repeat ? { level: tram.level, percent: tram.percent, a: repeat.a.map(v => v * k), b: repeat.b.map(v => v * k), origin: repeat.origin.map(v => v * k), parts: repeat.parts.map(q => ({ x: q.x * k, y: q.y * k, symbol: { ...q.symbol, scale: k } })), local: repeat.local ? repeat.local.map(q => ({ x: q.x * k, y: q.y * k, symbol: { ...q.symbol, scale: k } })) : null, clip: repeat.clip ? repeat.clip.map(v => v * k) : null, skip: repeat.skip } : null;
    if (options.smooth) {
      const sm = photoUpscale(data, w, h, clean, K, paint, groundRgb, options.targetLong || LIMITS.smoothLong);
      if (options.edges !== false) sm.data = cleanEdges(sm.data, sm.width, sm.height);
      if (tram && !repeat) paintTram(sm.data, sm.width, sm.height, tram, w, h, paint[LIGHT]);
      return { ...base, ok: true, reason: base.reliable ? null : reasons[0], width: sm.width, height: sm.height, scale: sm.scale, data: sm.data, box: box.map(v => v * sm.scale), pattern: patternAt(sm.scale) };
    }
    if (quality.halftone) for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = paint[l]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    if (tram && !repeat) paintTram(out, w, h, tram, w, h, paint[LIGHT]);
    return { ...base, ok: true, reason: base.reliable ? null : reasons[0], data: out, box, pattern: patternAt(1) };
  }

  // Tram katmanı: etiketsiz (zemin) piksellerden, zemin rengi ile fotoğraftaki beyaz mürekkep arasındaki doğru üzerinde,
  // yerel zeminden belirgin açık olanlar. Parlama ve ışık düşüşü yerel zeminle (blok alt yüzdeliği) ayıklanır;
  // mürekkep kenarındaki yumuşama halkası alınmaz. Desen sayılması için benzer boyda en az tramParts parça gerekir
  // (tekrar); tek büyük parlak leke ya da kenara giren yüzey desen değildir. Tek tram açıklığı (ortanca) kullanılır.
  function tramLayer(data, w, h, clean, label, LIGHT, eligible) {
    if (!eligible) return null;
    const N = w * h, gs = [[], [], []], ls = [[], [], []];
    for (let p = 0; p < N; p++) {
      if (!clean[p]) { if (p % 2 === 0) for (let c = 0; c < 3; c++) gs[c].push(data[4 * p + c]); }
      else if (clean[p] === LIGHT && label[p] === LIGHT) for (let c = 0; c < 3; c++) ls[c].push(data[4 * p + c]);
    }
    if (gs[0].length < 100 || ls[0].length < 20) return null;
    const G = gs.map(a => medianOf(a, a.length)), Lw = ls.map(a => medianOf(a, a.length));
    const v = [Lw[0] - G[0], Lw[1] - G[1], Lw[2] - G[2]], L2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
    if (L2 < LIMITS.projMinDist * LIMITS.projMinDist) return null;
    // Mürekkep ve çevresindeki yumuşama halkası.
    const halo = Math.max(2, Math.round(Math.min(w, h) * LIMITS.tramHalo)), near = new Uint8Array(N);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!clean[y * w + x]) continue;
      for (let dy = -halo; dy <= halo; dy++) { const yy = y + dy; if (yy < 0 || yy >= h) continue; for (let dx = -halo; dx <= halo; dx++) { const xx = x + dx; if (xx >= 0 && xx < w) near[yy * w + xx] = 1; } }
    }
    const t = new Float32Array(N), ok = new Uint8Array(N);
    for (let p = 0; p < N; p++) {
      if (near[p]) continue;
      const d0 = data[4 * p] - G[0], d1 = data[4 * p + 1] - G[1], d2 = data[4 * p + 2] - G[2], tt = (d0 * v[0] + d1 * v[1] + d2 * v[2]) / L2;
      const e0 = d0 - tt * v[0], e1 = d1 - tt * v[1], e2 = d2 - tt * v[2];
      t[p] = Math.max(0, Math.min(1, tt)) * 255;
      if ((e0 * e0 + e1 * e1 + e2 * e2) / L2 <= LIMITS.tramPerp * LIMITS.tramPerp) ok[p] = 1;
    }
    const base = localGround(t, w, h, false, near);
    let lab = new Uint8Array(N);
    for (let p = 0; p < N; p++) { if (!ok[p]) continue; const tl = (t[p] - base[p]) / 255; if (tl >= LIMITS.tramMin && tl <= LIMITS.tramMax) lab[p] = 1; }
    lab = modeFilter(lab, w, h, 2, 1);
    for (let p = 0; p < N; p++) if (near[p]) lab[p] = 0;
    // Parçalar.
    const comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), parts = [];
    for (let s0 = 0; s0 < N; s0++) {
      if (!lab[s0] || comp[s0] >= 0) continue;
      let top = 0, n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1, edge = false, sx = 0, sy = 0; const id = parts.length; stack[top++] = s0; comp[s0] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; n++; sx += x; sy += y;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (!x || !y || x === w - 1 || y === h - 1) edge = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (lab[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      parts.push({ n, edge, box: [x0, y0, x1 + 1, y1 + 1], cx: sx / n, cy: sy / n });
    }
    const big = parts.filter(c => c.n >= Math.max(12, N * 0.00005) && !c.edge);
    if (big.length < LIMITS.tramParts) return null;
    // Tipik parça boyu alana göre ağırlıklı ortancadır: çok sayıda küçük kırıntı onu küçültemez.
    const sizes = big.map(c => c.n).sort((a, b) => a - b), total = sizes.reduce((a, b) => a + b, 0);
    let med = sizes[sizes.length - 1]; for (let i = 0, acc = 0; i < sizes.length; i++) { acc += sizes[i]; if (acc >= total / 2) { med = sizes[i]; break; } }
    const keep = new Uint8Array(parts.length);
    // Tipik parçanın kutu ölçüleri: benzer boydaki parçaların ortancası. Desen öğesi tekrar ettiği için ölçüsü de
    // benzerdir; kenar çizgisine (ör. paket ağzı) yapışmış ya da kenarda yarım kalmış parça bu ölçüye uymaz ve atılır.
    const sim = big.filter(c => c.n >= 0.5 * med && c.n <= 2 * med), similar = sim.length;
    const bw0 = medianOf(sim.map(c => c.box[2] - c.box[0]), sim.length), bh0 = medianOf(sim.map(c => c.box[3] - c.box[1]), sim.length);
    const shaped = c => { const bw = c.box[2] - c.box[0], bh = c.box[3] - c.box[1]; return bw >= 0.7 * bw0 && bw <= 1.4 * bw0 && bh >= 0.7 * bh0 && bh <= 1.4 * bh0; };
    let area = 0;
    parts.forEach((c, i) => { if (!c.edge && c.n >= 0.6 * med && c.n <= 1.6 * med && shaped(c)) { keep[i] = 1; area += c.n; } });
    if (similar < LIMITS.tramParts || area < LIMITS.tramShare * N) return null;
    const mask = new Uint8Array(N), tv = [], bx = [w, h, 0, 0]; let kept = 0;
    parts.forEach((c, i) => { if (keep[i]) { kept++; bx[0] = Math.min(bx[0], c.box[0]); bx[1] = Math.min(bx[1], c.box[1]); bx[2] = Math.max(bx[2], c.box[2]); bx[3] = Math.max(bx[3], c.box[3]); } });
    for (let p = 0; p < N; p++) if (comp[p] >= 0 && keep[comp[p]]) { mask[p] = 1; tv.push((t[p] - base[p]) / 255); }
    // Tek açıklık: ortanca; baskıdaki gibi %5 adımlara yuvarlanır.
    const level = Math.max(0.1, Math.min(0.9, Math.round(medianOf(tv, tv.length) * 20) / 20));
    const keptParts = parts.filter((c, i) => keep[i]), keptIds = []; keep.forEach((v, i) => { if (v) keptIds.push(i); });
    const lattice = tramLattice(keptParts, comp, keptIds, clean, w, h);
    const tile = lattice ? null : tramTile(keptParts, comp, keptIds, clean, w, h);
    return { mask, level, percent: Math.round((1 - level) * 100), parts: kept, share: area / N, box: bx, lattice, tile };
  }

  // Desen kafesi: tram parçaları düzenli bir ızgarada tekrar ediyorsa (yatay adım a, sonraki sıraya adım b; sıralar kaydırılmış
  // olabilir) kafes ve tek bir temiz desen öğesi çıkarılır. Öğe, bütün parçaların ağırlık merkezine göre hizalanmış
  // ortalamasıdır: parlamada bozulan tek tek parçalar temiz öğeyi bozmaz. Kesit içinde öğe beklenen ama bulunmayan ve
  // mürekkebe değen yerler (logonun çevresindeki boşluk) atlanır. Düzenli değilse null: desen yalnız bulunduğu yerde kalır.
  function tramLattice(parts, comp, keptIds, clean, w, h) {
    if (parts.length < LIMITS.tramParts) return null;
    const P = parts.map(c => [c.cx, c.cy]), sub = (u, v) => [u[0] - v[0], u[1] - v[1]], len = v => Math.hypot(v[0], v[1]);
    const nearest = (i, ok) => { let best = null, bd = Infinity; for (let j = 0; j < P.length; j++) { if (j === i) continue; const v = sub(P[j], P[i]); if (!ok(v)) continue; const d = len(v); if (d < bd) { bd = d; best = v; } } return best; };
    const av = P.map((_, i) => nearest(i, v => v[0] > 0 && Math.abs(v[1]) < 0.5 * v[0])).filter(Boolean);
    if (av.length < LIMITS.tramParts) return null;
    const a = [medianOf(av.map(v => v[0]), av.length), medianOf(av.map(v => v[1]), av.length)], A2 = a[0] * a[0] + a[1] * a[1], La = Math.sqrt(A2);
    const perpOf = v => (v[1] * a[0] - v[0] * a[1]) / La;
    const bv = P.map((_, i) => nearest(i, v => perpOf(v) > 0.35 * La)).filter(Boolean);
    if (bv.length < LIMITS.tramParts) return null;
    // b'nin a yönündeki payı a'ya göre dairesel (0..1); dik payı ortanca.
    let cs = 0, sn = 0; for (const v of bv) { const f = (v[0] * a[0] + v[1] * a[1]) / A2, ang = 2 * Math.PI * (f - Math.floor(f)); cs += Math.cos(ang); sn += Math.sin(ang); }
    let f = Math.atan2(sn, cs) / (2 * Math.PI); if (f < 0) f += 1;
    const pp = medianOf(bv.map(perpOf), bv.length), b = [f * a[0] - pp * a[1] / La, f * a[1] + pp * a[0] / La];
    if (len(b) < 0.3 * La) return null;
    // Kafes koordinatı: p = o + n·a + m·b. Başlangıç: merkeze en yakın parça; uyum: en yakın kafes noktasına uzaklık.
    const det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-6) return null;
    const coef = v => [(v[0] * b[1] - v[1] * b[0]) / det, (a[0] * v[1] - a[1] * v[0]) / det];
    let o = P[0], od = Infinity; for (const q of P) { const d = Math.hypot(q[0] - w / 2, q[1] - h / 2); if (d < od) { od = d; o = q; } }
    const tol = 0.3 * Math.min(La, Math.abs(pp)), fitOf = q => { const c = coef(sub(q, o)), n = Math.round(c[0]), m = Math.round(c[1]); const r = sub(q, [o[0] + n * a[0] + m * b[0], o[1] + n * a[1] + m * b[1]]); return { n, m, r, d: len(r) }; };
    let fits = P.map(fitOf); const good = fits.filter(x => x.d <= tol);
    // Fotoğraftaki kırışık/kavisli paket kafesi biraz büker: uyum payı adımın %30'u, parçaların %70'i uymalı.
    if (good.length < Math.max(LIMITS.tramParts, 0.7 * P.length)) return null;
    o = [o[0] + medianOf(good.map(x => x.r[0]), good.length), o[1] + medianOf(good.map(x => x.r[1]), good.length)];
    fits = P.map(fitOf);
    // Öğe: uyan parçaların ağırlık merkezine hizalı maske ortalaması.
    const ids = []; parts.forEach((c, i) => { if (fits[i].d <= tol) ids.push(i); });
    const sw = Math.ceil(Math.max(...ids.map(i => parts[i].box[2] - parts[i].box[0]))) + 4, sh = Math.ceil(Math.max(...ids.map(i => parts[i].box[3] - parts[i].box[1]))) + 4;
    const cov = new Float32Array(sw * sh); let k = 0;
    // Parçanın kimliği: comp etiketi; parts, keep sırasıyla süzülmüş olduğundan keptIds[i] ile eşlenir.
    for (const i of ids) {
      const c = parts[i], cid = keptIds[i], ox = c.cx - sw / 2, oy = c.cy - sh / 2;
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
        const X = Math.round(ox + x), Y = Math.round(oy + y); if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        if (comp[Y * w + X] === cid) cov[y * sw + x] += 1;
      }
      k++;
    }
    for (let i = 0; i < cov.length; i++) cov[i] /= k;
    // Atlanacak kafes noktaları: kesit içinde, öğe bulunmamış ve öğe penceresi mürekkebe değiyor.
    const found = new Set(ids.map(i => fits[i].n + ',' + fits[i].m)), skip = [];
    const c0 = [[0, 0], [w, 0], [0, h], [w, h]].map(q => coef(sub(q, o)));
    const nMin = Math.floor(Math.min(...c0.map(c => c[0]))) - 1, nMax = Math.ceil(Math.max(...c0.map(c => c[0]))) + 1, mMin = Math.floor(Math.min(...c0.map(c => c[1]))) - 1, mMax = Math.ceil(Math.max(...c0.map(c => c[1]))) + 1;
    for (let m = mMin; m <= mMax; m++) for (let n = nMin; n <= nMax; n++) {
      if (found.has(n + ',' + m)) continue;
      const cx = o[0] + n * a[0] + m * b[0], cy = o[1] + n * a[1] + m * b[1];
      const x0 = Math.round(cx - sw / 2), y0 = Math.round(cy - sh / 2), x1 = x0 + sw, y1 = y0 + sh;
      if (x1 <= 0 || y1 <= 0 || x0 >= w || y0 >= h) continue;
      let ink = false; for (let y = Math.max(0, y0); y < Math.min(h, y1) && !ink; y++) for (let x = Math.max(0, x0); x < Math.min(w, x1); x++) if (clean[y * w + x]) { ink = true; break; }
      if (ink) skip.push([n, m, 0]);
    }
    return { a, b, origin: o, parts: [{ x: 0, y: 0, symbol: { width: sw, height: sh, coverage: cov } }], skip, fitted: ids.length };
  }

  // Serpilmiş desen karosu: kafes yoksa logonun (mürekkebin) dışında kalan en kalabalık şerit (üst, alt, sol, sağ)
  // karo olur ve iki yönde, parçalar arasındaki olağan boşlukla tekrarlanır. Fotoğrafta desenin görüldüğü bölgede (bütün
  // parçaları kapsayan kutu, clip) karo çizilmez; oradaki parçalar fotoğraftaki yerlerinde ve şekilleriyle (local) aynen
  // kalır. Karo bu bölgenin dışında, fotoğraftaki yerinden başlayarak sürer.
  function tramTile(parts, comp, keptIds, clean, w, h) {
    const min = Math.max(3, Math.ceil(LIMITS.tramParts / 2)); if (parts.length < min) return null;
    let ix0 = w, iy0 = h, ix1 = -1, iy1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (clean[y * w + x]) { if (x < ix0) ix0 = x; if (x > ix1) ix1 = x; if (y < iy0) iy0 = y; if (y > iy1) iy1 = y; }
    const bw = medianOf(parts.map(c => c.box[2] - c.box[0]), parts.length), bh = medianOf(parts.map(c => c.box[3] - c.box[1]), parts.length);
    const strips = ix1 < 0 ? [[0, 0, w, h]] : [[0, 0, w, iy0 - bh / 2], [0, iy1 + 1 + bh / 2, w, h], [0, 0, ix0 - bw / 2, h], [ix1 + 1 + bw / 2, 0, w, h]];
    let sel = null;
    for (const r of strips) { const inside = parts.map((c, i) => i).filter(i => { const b = parts[i].box; return b[0] >= r[0] && b[1] >= r[1] && b[2] <= r[2] && b[3] <= r[3]; }); if (!sel || inside.length > sel.length) sel = inside; }
    if (!sel || sel.length < min) return null;
    // Olağan boşluk: en yakın komşu merkez uzaklığının ortancası − parça boyu (en az parça boyunun dörtte biri).
    const nn = sel.map(i => { let d = Infinity; for (const j of sel) if (j !== i) d = Math.min(d, Math.hypot(parts[j].cx - parts[i].cx, parts[j].cy - parts[i].cy)); return d; });
    const near = medianOf(nn, nn.length), gx = Math.max(0.25 * bw, near - bw), gy = Math.max(0.25 * bh, near - bh);
    const boxOf = ids => [Math.min(...ids.map(i => parts[i].box[0])), Math.min(...ids.map(i => parts[i].box[1])), Math.max(...ids.map(i => parts[i].box[2])), Math.max(...ids.map(i => parts[i].box[3]))];
    const U = boxOf(sel), a = [U[2] - U[0] + gx, 0], b = [0, U[3] - U[1] + gy], o = [U[0], U[1]];
    const item = i => {
      const c = parts[i], cid = keptIds[i], sw = c.box[2] - c.box[0] + 4, sh = c.box[3] - c.box[1] + 4, x0 = Math.round(c.cx - sw / 2), y0 = Math.round(c.cy - sh / 2), cov = new Float32Array(sw * sh);
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const X = x0 + x, Y = y0 + y; if (X >= 0 && Y >= 0 && X < w && Y < h && comp[Y * w + X] === cid) cov[y * sw + x] = 1; }
      return { x: x0 + sw / 2 - o[0], y: y0 + sh / 2 - o[1], symbol: { width: sw, height: sh, coverage: cov } };
    };
    const all = parts.map((c, i) => i), A = boxOf(all), clip = [A[0] - gx / 2 - o[0], A[1] - gy / 2 - o[1], A[2] + gx / 2 - o[0], A[3] + gy / 2 - o[1]];
    return { a, b, origin: o, parts: sel.map(item), local: all.map(item), clip, skip: [] };
  }

  // Tram maskesini (w×h) çıktı boyutuna (W×H) yumuşak kenarla büyütür ve mürekkebin ALTINA yarı saydam beyaz olarak işler.
  function paintTram(out, W, H, tram, w, h, white) {
    const N = w * h, f = new Float32Array(N);
    for (let p = 0; p < N; p++) f[p] = tram.mask[p];
    const m = boxBlur(f, w, h, 1), sx = w / W, sy = h / H, col = white || LIGHT_RGB;
    for (let Y = 0; Y < H; Y++) {
      const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) * sy - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
      for (let X = 0; X < W; X++) {
        const fx = Math.min(w - 1, Math.max(0, (X + 0.5) * sx - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
        const v = (m[y0 * w + x0] * (1 - tx) + m[y0 * w + x1] * tx) * (1 - ty) + (m[y1 * w + x0] * (1 - tx) + m[y1 * w + x1] * tx) * ty;
        const cov = Math.max(0, Math.min(1, (v - 0.5) * 3 + 0.5)); if (cov <= 0) continue;
        const at = tram.level * cov, q = 4 * (Y * W + X), ai = out[q + 3] / 255, a = ai + at * (1 - ai); if (a <= 0) continue;
        for (let c = 0; c < 3; c++) out[q + c] = Math.round((out[q + c] * ai + col[c] * at * (1 - ai)) / a);
        out[q + 3] = Math.round(a * 255);
      }
    }
  }

  // Satır hizalama: kavisli yüzeyden (şişe, bardak) çekilen fotoğrafta her yazı satırı farklı açıyla eğik çıkar;
  // tek açıyla döndürme hepsini düzeltemez. Benzer boydaki harflerden oluşan, alt çizgisi DÜZ ama eğik satırların
  // harfleri dikeyde kaydırılarak hizalanır. Kavisli (tasarım gereği eğri) yazılar, büyük şekiller dokunulmaz.
  // Dönüş: her bileşen için dikey kayma (piksel) ya da hiçbir satır uygun değilse null.
  // Yazı satırları: bağlantılı parçalar bulunur, dikeyde örtüşen benzer boydakiler satır olur.
  function textLines(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), comps = [], stack = new Int32Array(N);
    for (let p0 = 0; p0 < N; p0++) {
      if (!label[p0] || comp[p0] >= 0) continue;
      const id = comps.length; let sp = 0, n = 0, x0 = w, x1 = -1, y0 = h, y1 = -1, sx = 0;
      stack[sp++] = p0; comp[p0] = id;
      while (sp) {
        const p = stack[--sp], x = p % w, y = (p - x) / w; n++; sx += x;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[sp++] = q; }
        }
      }
      comps.push({ id, n, x0, x1, y0, y1, cx: sx / n, hh: y1 - y0 + 1, line: -1 });
    }
    const cand = comps.filter(c => c.hh >= 6 && c.n >= 15).sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1));
    if (cand.length < 4) return { comp, comps, lines: [] };
    // Satır kümeleri: dikey örtüşmesi iki boyun büyüğünün yarısını aşan parçalar aynı satırdadır
    // (büyük şekil küçük harfle, ince yazı iri yazıyla aynı satıra girmez).
    const lines = [];
    for (const c of cand) {
      let best = null, bo = 0;
      for (const L of lines) { const ov = Math.min(c.y1, L.y1) - Math.max(c.y0, L.y0); const o = ov / Math.max(c.hh, L.y1 - L.y0 + 1); if (o > 0.5 && o > bo) { bo = o; best = L; } }
      if (best) { best.m.push(c); best.y0 = medianOf(best.m.map(m => m.y0), best.m.length); best.y1 = medianOf(best.m.map(m => m.y1), best.m.length); }
      else lines.push({ m: [c], y0: c.y0, y1: c.y1 });
    }
    for (const L of lines) { const lh0 = medianOf(L.m.map(c => c.hh), L.m.length); L.m = L.m.filter(c => c.hh >= 0.6 * lh0 && c.hh <= 1.6 * lh0); }
    for (const L of lines) L.lh = L.m.length ? medianOf(L.m.map(c => c.hh), L.m.length) : 0;
    return { comp, comps, lines: lines.filter(L => L.m.length) };
  }

  function alignTextLines(label, w, h) {
    const { comp, comps, lines } = textLines(label, w, h);
    if (!lines.length) return null;
    const shift = new Float64Array(comps.length); let any = false;
    for (const L of lines) {
      const m = L.m; if (m.length < 4) continue;
      const lh = medianOf(m.map(c => c.hh), m.length), xs = m.map(c => c.cx), span = Math.max(...m.map(c => c.x1)) - Math.min(...m.map(c => c.x0));
      if (span < 3 * lh) continue;
      // Theil–Sen eğimi: harf altları (p, y gibi kuyruklu harfler aykırı değer olarak elenir).
      const sl = []; for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) if (Math.abs(xs[j] - xs[i]) > lh * 0.5) sl.push((m[j].y1 - m[i].y1) / (xs[j] - xs[i]));
      if (sl.length < 3) continue;
      const slope = medianOf(sl, sl.length), ang = Math.abs(Math.atan(slope) * 180 / Math.PI);
      const res = m.map(c => c.y1 - slope * c.cx), b = medianOf(res, res.length);
      const dev = medianOf(res.map(r => Math.abs(r - b)), res.length);
      if (ang < LIMITS.lineMin || ang > LIMITS.lineMax || dev > LIMITS.lineFit * lh) continue;
      // Kavis denetimi: harfler soldan sağa üçe bölünür; ortadaki üçte birin sapması uçlarınkinden belirgin
      // farklıysa satır bilerek kavisli tasarlanmıştır (yay biçimli yazı), hizalanmaz.
      const ord = m.map((c, i) => [c.cx, res[i] - b]).sort((u, v) => u[0] - v[0]), k3 = Math.max(1, Math.floor(ord.length / 3));
      const outer = ord.slice(0, k3).concat(ord.slice(ord.length - k3)).map(v => v[1]), mid = ord.slice(k3, ord.length - k3).map(v => v[1]);
      if (!mid.length || Math.abs(medianOf(mid, mid.length) - medianOf(outer, outer.length)) > LIMITS.lineBow * lh) continue;
      const xm = (Math.min(...xs) + Math.max(...xs)) / 2, x0 = Math.min(...m.map(c => c.x0)), x1 = Math.max(...m.map(c => c.x1));
      // Satırın harfleri ve hemen üstündeki/altındaki küçük işaretler (ü noktası, şapka) birlikte kayar.
      for (const c of comps) {
        if (c.hh > 1.6 * lh || c.cx < x0 || c.cx > x1) continue;
        const inLine = m.includes(c) || (c.hh < 0.6 * lh && c.y1 >= L.y0 - 0.9 * lh && c.y0 <= L.y1 + 0.3 * lh);
        if (!inLine) continue;
        shift[c.id] = -slope * (c.cx - xm); if (Math.abs(shift[c.id]) >= 0.5) any = true;
      }
    }
    return any ? { comp, shift } : null;
  }

  // alignTextLines sonucunu fotoğrafa uygular: her bileşen çevresindeki 2 piksellik kenar halkasıyla birlikte
  // dikeyde kaydırılır, boşalan yer zemin rengiyle doldurulur.
  function shiftComponents(data, w, h, al, fill) {
    const N = w * h, out = Uint8ClampedArray.from(data), owner = new Int32Array(N).fill(-1), R = 2;
    for (let p = 0; p < N; p++) {
      const c = al.comp[p]; if (c < 0 || !Math.round(al.shift[c])) continue;
      const x = p % w, y = (p - x) / w;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const q = yy * w + xx; if (al.comp[q] < 0 || al.comp[q] === c) owner[q] = c;
      }
    }
    for (let p = 0; p < N; p++) if (owner[p] >= 0) { out[4 * p] = fill[0]; out[4 * p + 1] = fill[1]; out[4 * p + 2] = fill[2]; }
    for (let p = 0; p < N; p++) {
      const c = owner[p]; if (c < 0) continue;
      const x = p % w, y = (p - x) / w, ny = y + Math.round(al.shift[c]); if (ny < 0 || ny >= h) continue;
      const q = ny * w + x; out[4 * q] = data[4 * p]; out[4 * q + 1] = data[4 * p + 1]; out[4 * q + 2] = data[4 * p + 2];
    }
    return out;
  }

  // Küçük doğrusal denklem takımı (en küçük kareler, normal denklemler).
  function leastSquares(A, b) {
    const n = A[0].length, M = Array.from({ length: n }, () => new Float64Array(n + 1));
    for (let r = 0; r < A.length; r++) for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += A[r][i] * A[r][j]; M[i][n] += A[r][i] * b[r]; }
    for (let i = 0; i < n; i++) {
      let q = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[q][i])) q = r;
      [M[i], M[q]] = [M[q], M[i]]; if (Math.abs(M[i][i]) < 1e-9) return null;
      for (let r = 0; r < n; r++) { if (r === i) continue; const f = M[r][i] / M[i][i]; for (let j = i; j <= n; j++) M[r][j] -= f * M[i][j]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }

  // Rulo (silindir) üzerinde çekim: yüzey yana döndükçe harflerin dikey çizgileri incelir (cos θ) ve her satır
  // aynı silindirin elips yayını çizer. İkisi birlikte tutarsa rulo sayılır: {cx, R, k, t} (kesit pikseli cinsinden
  // eksen konumu, yarıçap, bakış katsayısı, eğim). Tasarım gereği kavisli yazıda çizgiler incelmez; düz yüzeyde
  // satırlar bombeli değildir; ikisinde de null döner.
  function estimateCylinder(label, w, h) {
    const { comp, lines } = textLines(label, w, h), L = lines.filter(l => l.m.length >= 4);
    const pts = [];
    L.forEach((ln, li) => {
      for (const c of ln.m) {
        const runs = [];
        for (let y = c.y0; y <= c.y1; y++) { let x = c.x0; while (x <= c.x1) { if (comp[y * w + x] === c.id) { let e = x; while (e <= c.x1 && comp[y * w + e] === c.id) e++; runs.push(e - x); x = e; } else x++; } }
        if (!runs.length) continue;
        runs.sort((a, b) => a - b); pts.push({ li, x: c.cx, y: c.y1, lh: ln.lh, sw: runs[Math.floor(runs.length * 0.3)] });
      }
    });
    if (pts.length < 8) return null;
    const nL = L.length, mean = a => a.reduce((u, v) => u + v, 0) / Math.max(1, a.length);
    const lineSw = L.map((_, li) => { const a = pts.filter(p => p.li === li).map(p => p.sw); return medianOf(a, a.length); });
    // İnce yazıda (çizgi < 8 piksel) incelme ölçülemez; yalnız kalın satırların harfleri kullanılır.
    const sp = pts.filter(p => lineSw[p.li] >= 8); if (sp.length < 5) return null;
    const flat = mean(sp.map(p => Math.abs(p.sw - lineSw[p.li]) / lineSw[p.li]));
    if (flat < LIMITS.cylVar) return null;
    // Harfler satır satır bir kez gruplanır; aday başına bütün listeyi yeniden taramak çok harfli/desenli görselde saniyeler alıyordu.
    const byLine = L.map((_, li) => sp.flatMap((p, i) => p.li === li ? [i] : [])), sc = new Float64Array(nL), c = new Float64Array(sp.length);
    let best = null;
    for (let cx = -0.25 * w; cx <= 1.25 * w; cx += w / 50) {
      const far = Math.max(...sp.map(p => Math.abs(p.x - cx)));
      for (let R = Math.max(far / 0.95, 1); R <= 4 * w; R *= 1.04) {
        for (let i = 0; i < sp.length; i++) c[i] = Math.cos(Math.asin((sp[i].x - cx) / R));
        for (let li = 0; li < nL; li++) { let a = 0, b = 0; for (const i of byLine[li]) { a += sp[i].sw * c[i]; b += c[i] * c[i]; } sc[li] = b ? a / b : 1; }
        let sum = 0; for (let i = 0; i < sp.length; i++) { const v = sc[sp[i].li] * c[i]; sum += Math.abs(sp[i].sw - v) / v; }
        const r = sum / Math.max(1, sp.length);
        if (!best || r < best.r) best = { r, cx, R, squash: c.reduce((u, v) => Math.min(u, v), Infinity) };
      }
    }
    if (!best || best.r > LIMITS.cylGain * flat || best.squash > LIMITS.cylSquash) return null;
    // Bombe: eksen ve yarıçap sabitken harf altları y = c_satır + t·dx + k·(R − √(R² − dx²)).
    const { cx, R } = best, A = [], b = [];
    for (const p of pts) { if (Math.abs(p.x - cx) >= R) continue; const row = new Array(nL + 2).fill(0); row[p.li] = 1; row[nL] = p.x - cx; row[nL + 1] = R - Math.sqrt(R * R - (p.x - cx) ** 2); A.push(row); b.push(p.y); }
    if (A.length < nL + 3) return null;
    let sol = leastSquares(A, b); if (!sol) return null;
    const resid = () => A.map((row, i) => { let v = 0; for (let j = 0; j < row.length; j++) v += row[j] * sol[j]; return Math.abs(v - b[i]) / pts[0].lh; });
    // Kuyruklu harfler (p, y) aykırıdır: bir kez ayıklanıp yeniden çözülür.
    let rr = resid(); const m1 = medianOf(rr, rr.length), keep = rr.map(v => v <= Math.max(2.5 * m1, 0.02));
    const A2 = A.filter((_, i) => keep[i]), b2 = b.filter((_, i) => keep[i]);
    if (A2.length >= nL + 3) sol = leastSquares(A2, b2) || sol;
    rr = A.map((row, i) => { let v = 0; for (let j = 0; j < row.length; j++) v += row[j] * sol[j]; const p = pts.find(q => q.x - cx === row[nL] && q.y === b[i]); return Math.abs(v - b[i]) / (p ? p.lh : pts[0].lh); });
    const k = sol[nL + 1], t = sol[nL], fit = medianOf(rr, rr.length);
    if (Math.abs(k) < LIMITS.cylBowMin || Math.abs(k) > LIMITS.cylBowMax || Math.abs(t) > 0.1 || fit > LIMITS.cylFit) return null;
    return { cx, R, k, t, squash: best.squash };
  }

  // Ruloyu açar: yatayda yay uzunluğuna (x' = R·asin(dx/R)), dikeyde bombe ve eğim düzeltilerek. Eksenin
  // 0.97R ötesi (rulonun arkasına dönen kısım) atılır.
  function unwrapCylinder(data, w, h, cyl, fill) {
    const { cx, R, k, t } = cyl, xa = Math.max(0, cx - 0.97 * R), xb = Math.min(w - 1, cx + 0.97 * R);
    const u = x => R * Math.asin(Math.max(-1, Math.min(1, (x - cx) / R))), u0 = u(xa), u1 = u(xb);
    const shift = x => t * (x - cx) + k * (R - Math.sqrt(Math.max(0, R * R - (x - cx) ** 2)));
    let sMin = Infinity, sMax = -Infinity; for (let x = xa; x <= xb; x++) { const v = shift(x); if (v < sMin) sMin = v; if (v > sMax) sMax = v; }
    const W = Math.max(1, Math.round(u1 - u0)), H = Math.max(1, Math.round(h + sMax - sMin)), out = new Uint8ClampedArray(W * H * 4);
    for (let X = 0; X < W; X++) {
      const x = cx + R * Math.sin((u0 + X + 0.5) / R) - 0.5, sh = shift(x + 0.5) - sMax;
      const x0 = Math.floor(x), fx = x - x0;
      for (let Y = 0; Y < H; Y++) {
        const y = Y + sh, y0 = Math.floor(y), fy = y - y0, q = 4 * (Y * W + X);
        if (x0 < 0 || y0 < 0 || x0 + 1 >= w || y0 + 1 >= h) { out[q] = fill[0]; out[q + 1] = fill[1]; out[q + 2] = fill[2]; out[q + 3] = 255; continue; }
        for (let ch = 0; ch < 3; ch++) {
          const a = data[4 * (y0 * w + x0) + ch], bb = data[4 * (y0 * w + x0 + 1) + ch], c = data[4 * ((y0 + 1) * w + x0) + ch], d = data[4 * ((y0 + 1) * w + x0 + 1) + ch];
          out[q + ch] = (a * (1 - fx) + bb * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
        }
        out[q + 3] = 255;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Dikdörtgen çerçeve: logonun çoğunu saran, ince, pikselleri dört kenara yakın parça. Fotoğraftaki buruşukluk
  // çerçeveyi dalgalı gösterir; çerçeve aynı kalınlıkta düz bir dikdörtgen olarak yeniden çizilir. Yuvarlak, süslü
  // ya da elle çizilmiş çerçeveler dört düz kenara oturmadığı için dokunulmaz. Dönüş: {id, comp, angle, rect, thick} ya da null.
  function estimateFrame(label, w, h) {
    const { comp, comps } = textLines(label, w, h);
    for (const c of comps.slice().sort((a, b) => b.n - a.n)) {
      const cw = c.x1 - c.x0 + 1, ch = c.y1 - c.y0 + 1;
      if (cw < 0.4 * w || ch < 0.4 * h || c.n > 0.25 * cw * ch) continue;
      const tol = Math.max(4, 0.08 * Math.min(cw, ch)), sides = [[], [], [], []]; let near = 0;
      for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) {
        if (comp[y * w + x] !== c.id) continue;
        const d = [y - c.y0, c.x1 - x, c.y1 - y, x - c.x0]; let k = 0; for (let i = 1; i < 4; i++) if (d[i] < d[k]) k = i;
        if (d[k] <= tol) { near++; sides[k].push(x, y); }
      }
      if (near < LIMITS.frameNear * c.n) continue;
      // Kenar başına: dolu konum oranı, kalınlık (konum başına piksel), eğim (Theil–Sen).
      const fit = sides.map((ps, k) => {
        const horiz = k % 2 === 0, m = new Map();
        for (let i = 0; i < ps.length; i += 2) { const key = horiz ? ps[i] : ps[i + 1], v = horiz ? ps[i + 1] : ps[i]; const e = m.get(key); if (e) { e[0] += v; e[1]++; } else m.set(key, [v, 1]); }
        const keys = [...m.keys()].sort((a, b) => a - b), pos = keys.map(q => m.get(q)[0] / m.get(q)[1]), thick = keys.map(q => m.get(q)[1]);
        const sl = [], st = Math.max(1, Math.floor(keys.length / 60));
        for (let i = 0; i < keys.length; i += st) for (let j = i + st; j < keys.length; j += st) sl.push((pos[j] - pos[i]) / (keys[j] - keys[i]));
        return { horiz, cover: keys.length / (horiz ? cw : ch), slope: sl.length ? medianOf(sl, sl.length) : 0, thick: thick.length ? medianOf(thick, thick.length) : 0 };
      });
      const covers = fit.map(f => f.cover).sort((a, b) => a - b);
      if (covers[1] < LIMITS.frameCover || covers[0] < 0.3) continue;
      if (fit.some(f => f.cover >= 0.6 && Math.abs(f.slope) > 0.1)) continue;
      // Dikdörtgenin açısı: dolu yatay kenarların eğimi (dikey kenarlar ona diktir).
      const hs = fit.filter(f => f.horiz && f.cover >= 0.6), angle = Math.atan(hs.reduce((u, f) => u + f.slope * f.cover, 0) / Math.max(1e-9, hs.reduce((u, f) => u + f.cover, 0)));
      const co = Math.cos(angle), si = Math.sin(angle), rot = (x, y) => [x * co + y * si, -x * si + y * co];
      const edge = sides.map((ps, k) => { const a = []; for (let i = 0; i < ps.length; i += 2) a.push(rot(ps[i], ps[i + 1])[k % 2 === 0 ? 1 : 0]); return medianOf(a, a.length); });
      const thick = medianOf(fit.map(f => f.thick), 4);
      return { id: c.id, comp, angle, rect: { top: edge[0], right: edge[1], bottom: edge[2], left: edge[3] }, thick, box: [c.x0, c.y0, c.x1, c.y1] };
    }
    return null;
  }

  // Çerçeveyi fotoğrafta düz çizer: eski çerçeve (2 piksel halkasıyla) zemin rengine boyanır, yerine aynı renkte
  // ve kalınlıkta düz dikdörtgen çizilir.
  function redrawFrame(data, w, h, fr, fill) {
    const out = Uint8ClampedArray.from(data), R = Math.max(3, Math.round(fr.thick)), ink = [[], [], []];
    const [bx0, by0, bx1, by1] = fr.box;
    // Toplam tablosu: (2R+1) karesinde çerçeve pikseli var mı sorusu dört okumayla yanıtlanır (kalın çerçevede kareyi taramak dakikalar sürüyordu).
    const S = new Uint32Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) { if (fr.comp[y * w + x] === fr.id) s++; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + s; } }
    for (let y = Math.max(0, by0 - R); y <= Math.min(h - 1, by1 + R); y++) for (let x = Math.max(0, bx0 - R); x <= Math.min(w - 1, bx1 + R); x++) {
      const p = y * w + x; if (fr.comp[p] >= 0 && fr.comp[p] !== fr.id) continue;
      const xa = Math.max(0, x - R), xb = Math.min(w, x + R + 1), ya = Math.max(0, y - R) * (w + 1), yb = Math.min(h, y + R + 1) * (w + 1);
      if (S[yb + xb] - S[ya + xb] - S[yb + xa] + S[ya + xa] === 0) continue;
      if (fr.comp[p] === fr.id) for (let k = 0; k < 3; k++) ink[k].push(data[4 * p + k]);
      out[4 * p] = fill[0]; out[4 * p + 1] = fill[1]; out[4 * p + 2] = fill[2];
    }
    const col = ink.map(a => medianOf(a, a.length)), co = Math.cos(fr.angle), si = Math.sin(fr.angle), t2 = fr.thick / 2, r = fr.rect;
    // Kenar yumuşatma: piksel merkezinin çizgi ortasına uzaklığına göre kısmi örtü; düz çizgi basamaklanmaz.
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x * co + y * si, v = -x * si + y * co;
      if (u < r.left - t2 - 1 || u > r.right + t2 + 1 || v < r.top - t2 - 1 || v > r.bottom + t2 + 1) continue;
      const dH = Math.min(Math.abs(v - r.top), Math.abs(v - r.bottom)), dV = Math.min(Math.abs(u - r.left), Math.abs(u - r.right));
      const c01 = v => Math.min(1, Math.max(0, v));
      // Çizgi uçları köşede dış kenarda kesilir (taşma olmaz).
      const endU = c01(Math.min(u - (r.left - t2) + 0.5, (r.right + t2) - u + 0.5)), endV = c01(Math.min(v - (r.top - t2) + 0.5, (r.bottom + t2) - v + 0.5));
      const cov = Math.max(c01(t2 + 0.5 - dH) * endU, c01(t2 + 0.5 - dV) * endV);
      if (cov <= 0) continue;
      const q = 4 * (y * w + x); for (let k = 0; k < 3; k++) out[q + k] = out[q + k] * (1 - cov) + col[k] * cov;
    }
    return out;
  }

  // Yatıklık ölçümü: mürekkep piksellerinin yatay ve dikey izdüşümleri en keskin (satır/sütunlar en dolu)
  // olduğu açı aranır (−15°…15°). Yazı tabanı ve dik çizgiler doğru açıda tek satırda toplanır.
  // gain: o açıdaki keskinliğin 0°'ye oranı; düz logoda 1 çıkar.
  function estimateSkew(label, w, h) {
    let n = 0; for (let p = 0; p < w * h; p++) if (label[p]) n++;
    if (n < 50) return { angle: 0, gain: 1 };
    const step = Math.max(1, Math.round(Math.sqrt(n / 40000))), pts = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (label[y * w + x]) pts.push(x - w / 2, y - h / 2);
    const m = pts.length / 2, R = Math.ceil(Math.hypot(w, h) / 2) + 2, H1 = new Float64Array(2 * R + 1), H2 = new Float64Array(2 * R + 1);
    const score = a => {
      const r = a * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r); H1.fill(0); H2.fill(0);
      for (let i = 0; i < m; i++) { const x = pts[2 * i], y = pts[2 * i + 1]; H1[Math.round(-x * sn + y * c) + R]++; H2[Math.round(x * c + y * sn) + R]++; }
      let q = 0; for (let k = 0; k < H1.length; k++) q += H1[k] * H1[k] + H2[k] * H2[k]; return q;
    };
    const s0 = score(0); let best = 0, bs = s0;
    for (let a = -15; a <= 15; a += 0.5) { const v = score(a); if (v > bs) { bs = v; best = a; } }
    const c0 = best; for (let a = c0 - 0.4; a <= c0 + 0.41; a += 0.1) { const v = score(a); if (v > bs) { bs = v; best = a; } }
    return { angle: Math.round(best * 10) / 10, gain: Math.round(bs / s0 * 1000) / 1000 };
  }
  // Döndürme (çift doğrusal); taşan köşeler zemin rengiyle dolar. Çıktı döndürülmüş resmin tamamını kapsar.
  function rotateRgba(data, w, h, deg, fill) {
    const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const W = Math.ceil(Math.abs(w * c) + Math.abs(h * s)), H = Math.ceil(Math.abs(w * s) + Math.abs(h * c));
    const out = new Uint8ClampedArray(W * H * 4), cx = w / 2, cy = h / 2, CX = W / 2, CY = H / 2;
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const dx = X + 0.5 - CX, dy = Y + 0.5 - CY, sx = dx * c + dy * s + cx - 0.5, sy = -dx * s + dy * c + cy - 0.5, P = 4 * (Y * W + X);
      if (sx < 0 || sy < 0 || sx > w - 1 || sy > h - 1) { out[P] = fill[0]; out[P + 1] = fill[1]; out[P + 2] = fill[2]; out[P + 3] = 255; continue; }
      const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = sx - x0, ty = sy - y0;
      for (let k = 0; k < 4; k++) {
        const a = data[4 * (y0 * w + x0) + k], b = data[4 * (y0 * w + x1) + k], cc = data[4 * (y1 * w + x0) + k], d = data[4 * (y1 * w + x1) + k];
        out[P + k] = (a * (1 - tx) + b * tx) * (1 - ty) + (cc * (1 - tx) + d * tx) * ty;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Perspektif ölçümü: yatay kenarların eğimi dikey konuma göre, dikey kenarların eğimi yatay konuma göre
  // doğrusal değişiyorsa (çizgiler birbirine yaklaşıyorsa) logo yandan çekilmiştir. Eğimin konuma göre değişimi
  // (b) doğrudan düzeltme katsayısıdır; yeterince örnek ve belirgin eğilim (t) yoksa düzeltilmez.
  function estimatePerspective(label, w, h) {
    const N = w * h, S = Math.max(w, h) / 2, m = new Float32Array(N);
    for (let p = 0; p < N; p++) m[p] = label[p] ? 1 : 0;
    const blur = a => { const o = new Float32Array(N); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let q = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) q += a[(y + j) * w + x + i]; o[y * w + x] = q / 9; } return o; };
    const b = blur(blur(m)), Hs = [], Vs = [];
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const p = y * w + x, v = b[p]; if (v < 0.2 || v > 0.8) continue;
      const gx = b[p + 1] - b[p - 1], gy = b[p + w] - b[p - w], g = Math.hypot(gx, gy); if (g < 0.15) continue;
      if (Math.abs(gy) > Math.abs(gx) * 2.75) Hs.push((y - h / 2) / S, -gx / gy, g);
      else if (Math.abs(gx) > Math.abs(gy) * 2.75) Vs.push((x - w / 2) / S, -gy / gx, g);
    }
    const fit = A => {
      const n = A.length / 3; if (n < 150) return null;
      let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
      for (let i = 0; i < n; i++) { const x = A[3 * i], y = A[3 * i + 1], k = A[3 * i + 2]; sw += k; sx += k * x; sy += k * y; sxx += k * x * x; sxy += k * x * y; }
      const vx = sxx / sw - (sx / sw) ** 2; if (vx < 1e-3) return null;
      const bb = (sxy / sw - (sx / sw) * (sy / sw)) / vx, a = sy / sw - bb * sx / sw;
      let se = 0; for (let i = 0; i < n; i++) { const r = A[3 * i + 1] - a - bb * A[3 * i]; se += A[3 * i + 2] * r * r; }
      const sd = Math.sqrt(se / sw / vx / n);
      return { b: bb, t: Math.abs(bb) / (sd || 1e-9), n };
    };
    const fh = fit(Hs), fv = fit(Vs);
    const take = f => f && f.t >= LIMITS.perspT && Math.abs(f.b) >= LIMITS.perspMin ? Math.max(-LIMITS.perspMax, Math.min(LIMITS.perspMax, f.b)) : 0;
    const r3 = v => Math.round(v * 1000) / 1000;
    return { gx: r3(take(fh)), gy: r3(take(fv)), tH: fh ? r3(fh.t) : 0, tV: fv ? r3(fv.t) : 0, bH: fh ? r3(fh.b) : 0, bV: fv ? r3(fv.b) : 0 };
  }
  // Perspektif düzeltme: (x, y) → (x, y) / (1 + gx·x + gy·y), merkezli ve max(w,h)/2 ile ölçekli koordinatlarda.
  // Ters eşleme kapalı biçimdedir: d = 1 / (1 − gx·x' − gy·y'), (x, y) = (x', y')·d. Taşan köşeler zemin rengi.
  function warpPerspective(data, w, h, gx, gy, fill) {
    const S = Math.max(w, h) / 2, cx = w / 2, cy = h / 2;
    const fwd = (x, y) => { const u = (x - cx) / S, v = (y - cy) / S, d = 1 + gx * u + gy * v; return [u / d, v / d]; };
    let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity;
    for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) { const [u, v] = fwd(x, y); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const W = Math.max(8, Math.min(2 * w, Math.round((u1 - u0) * S))), H = Math.max(8, Math.min(2 * h, Math.round((v1 - v0) * S)));
    const sxs = (u1 - u0) / W, sys = (v1 - v0) / H, out = new Uint8ClampedArray(W * H * 4);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const up = u0 + (X + 0.5) * sxs, vp = v0 + (Y + 0.5) * sys, den = 1 - gx * up - gy * vp, P = 4 * (Y * W + X);
      const sx = den > 0.05 ? up / den * S + cx - 0.5 : -1, sy = den > 0.05 ? vp / den * S + cy - 0.5 : -1;
      if (sx < 0 || sy < 0 || sx > w - 1 || sy > h - 1) { out[P] = fill[0]; out[P + 1] = fill[1]; out[P + 2] = fill[2]; out[P + 3] = 255; continue; }
      const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = sx - x0, ty = sy - y0;
      for (let k = 0; k < 4; k++) {
        const a = data[4 * (y0 * w + x0) + k], bb = data[4 * (y0 * w + x1) + k], c = data[4 * (y1 * w + x0) + k], d = data[4 * (y1 * w + x1) + k];
        out[P + k] = (a * (1 - tx) + bb * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Fotoğraftan kenar: hangi pikselin hangi mürekkep olduğunu etiket haritası söyler, ama kenarın tam yeri
  // fotoğrafın kendi renk geçişinden (zemin → mürekkep arasındaki konum, 0..1) alınır. Bu değer büyütülürken
  // ara noktalarda hesaplanır ve 0.5'te kesilir: piksel basamağı yerine fotoğraftaki gerçek eğri çıkar.
  // Parlama: etiketin içinde kalan, kâğıt kadar açık ama belirgin biçimde mürekkep rengine kaymış pikseller
  // mürekkep sayılır; soluk/nötr boşluklar (küçük harflerin içi) fotoğraftaki gibi açık kalır.
  function photoUpscale(data, w, h, clean, K, paint, groundRgb, targetLong) {
    const N = w * h, scale = Math.max(1, Math.min(4, Math.round(targetLong / Math.max(w, h)))), W = w * scale, H = h * scale;
    // Yerel zemin: etiketsiz piksellerin geniş ortalaması (ışık düşüşünü izler).
    const bw = new Float32Array(N), br = new Float32Array(N), bg = new Float32Array(N), bb = new Float32Array(N);
    for (let p = 0; p < N; p++) if (!clean[p]) { bw[p] = 1; br[p] = data[4 * p]; bg[p] = data[4 * p + 1]; bb[p] = data[4 * p + 2]; }
    const R = Math.max(6, Math.round(Math.min(w, h) / 10));
    const sw = boxBlur(bw, w, h, R), sr = boxBlur(br, w, h, R), sg = boxBlur(bg, w, h, R), sb = boxBlur(bb, w, h, R);
    const G = new Float32Array(N * 3);
    for (let p = 0; p < N; p++) {
      const k = sw[p];
      if (k > 0.02) { G[3 * p] = sr[p] / k; G[3 * p + 1] = sg[p] / k; G[3 * p + 2] = sb[p] / k; }
      else { G[3 * p] = groundRgb[0]; G[3 * p + 1] = groundRgb[1]; G[3 * p + 2] = groundRgb[2]; }
    }
    // Mürekkebin fotoğraftaki rengi: etiketin iç piksellerinin ortalaması.
    const ref = Array.from({ length: K }, () => [0, 0, 0, 0]);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const p = y * w + x, l = clean[p];
      if (!l || clean[p - 1] !== l || clean[p + 1] !== l || clean[p - w] !== l || clean[p + w] !== l) continue;
      const r0 = ref[l]; r0[0] += data[4 * p]; r0[1] += data[4 * p + 1]; r0[2] += data[4 * p + 2]; r0[3]++;
    }
    for (let l = 1; l < K; l++) { const r0 = ref[l]; if (r0[3]) { r0[0] /= r0[3]; r0[1] /= r0[3]; r0[2] /= r0[3]; } else ref[l] = paint[l] ? paint[l].slice() : [0, 0, 0]; }
    // Aday etiket: mürekkep pikselinin kendisi, zeminde ise 2 piksel içindeki mürekkep.
    let lab = Uint8Array.from(clean);
    for (let pass = 0; pass < 2; pass++) {
      const nx = Uint8Array.from(lab);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const p = y * w + x; if (lab[p]) continue;
        const n = (x > 0 && lab[p - 1]) || (x < w - 1 && lab[p + 1]) || (y > 0 && lab[p - w]) || (y < h - 1 && lab[p + w]);
        if (n) nx[p] = n;
      }
      lab = nx;
    }
    const t = new Float32Array(N);
    for (let p = 0; p < N; p++) {
      const l = lab[p]; if (!l) continue;
      const I = ref[l], gx = G[3 * p], gy = G[3 * p + 1], gz = G[3 * p + 2];
      const dx = I[0] - gx, dy = I[1] - gy, dz = I[2] - gz, dd = dx * dx + dy * dy + dz * dz;
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2];
      let v = dd > 1 ? ((r - gx) * dx + (g - gy) * dy + (b - gz) * dz) / dd : (clean[p] ? 1 : 0);
      v = Math.max(0, Math.min(1, v));
      if (clean[p] && v < 0.5) {
        const mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b), gsat = Math.max(gx, gy, gz) - Math.min(gx, gy, gz);
        const isat = Math.max(...I) - Math.min(...I);
        // Parlama kâğıt kadar açıktır ve belirgin renk taşır; bulanık küçük harf içi daha soluk ve koyudur, açık kalır.
        const lum = 0.299 * r + 0.587 * g + 0.114 * b, glum = 0.299 * gx + 0.587 * gy + 0.114 * gz;
        if (isat >= LIMITS.satInk && lum >= glum - 15 && sat >= gsat + 14 && hueDist(hueOf(r, g, b), hueOf(I[0], I[1], I[2])) <= LIMITS.tintHue) v = 1;
      }
      t[p] = v;
    }
    // Hafif 1-2-1 süzgeç: JPEG gürültüsünü alır, köşeyi bozmaz.
    const tt = new Float32Array(N);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let acc = 0, ws = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const k = (i ? 1 : 2) * (j ? 1 : 2); acc += t[Y * w + X] * k; ws += k;
      }
      tt[y * w + x] = acc / ws;
    }
    const data2 = new Uint8ClampedArray(W * H * 4);
    for (let Y = 0; Y < H; Y++) {
      const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) / scale - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
      for (let X = 0; X < W; X++) {
        const fx = Math.min(w - 1, Math.max(0, (X + 0.5) / scale - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
        const a = tt[y0 * w + x0], b = tt[y0 * w + x1], c = tt[y1 * w + x0], d = tt[y1 * w + x1];
        const v = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
        if (v <= 0.3) continue;
        // Kenar genişliği: bir çıktı pikseli kadar yumuşak geçiş.
        const gxv = ((b - a) * (1 - ty) + (d - c) * ty), gyv = ((c - a) * (1 - tx) + (d - b) * tx);
        const grad = Math.hypot(gxv, gyv) / scale, al = Math.max(0, Math.min(1, (v - 0.5) / Math.max(grad, 0.02) + 0.5));
        if (al <= 0) continue;
        const near = (ty < 0.5 ? (tx < 0.5 ? y0 * w + x0 : y0 * w + x1) : (tx < 0.5 ? y1 * w + x0 : y1 * w + x1));
        const l = lab[near] || lab[y0 * w + x0] || lab[y0 * w + x1] || lab[y1 * w + x0] || lab[y1 * w + x1];
        if (!l) continue;
        const col = paint[l], P = Y * W + X;
        data2[4 * P] = col[0]; data2[4 * P + 1] = col[1]; data2[4 * P + 2] = col[2]; data2[4 * P + 3] = Math.round(255 * al);
      }
    }
    return { data: data2, width: W, height: H, scale };
  }

  // Kenar yumuşatma: her mürekkep maskesi büyütülür (çift doğrusal), bulanıklaştırılır ve 0.5 eşiğinde kesilir.
  // Fotoğraftan gelen piksel basamakları ve tırtıklar düzgün eğrilere döner; kenarda yumuşak geçiş (kenar
  // yumuşatma) bırakılır. Şekil değişmez: eşik ortada olduğundan çizgi kalınlığı korunur.
  function boxBlur(src, W, H, r) {
    const tmp = new Float32Array(W * H), out = new Float32Array(W * H), k = 1 / (2 * r + 1);
    for (let y = 0; y < H; y++) {
      let acc = 0; const row = y * W;
      for (let x = -r; x <= r; x++) acc += src[row + Math.min(W - 1, Math.max(0, x))];
      for (let x = 0; x < W; x++) {
        tmp[row + x] = acc * k;
        acc += src[row + Math.min(W - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < W; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[Math.min(H - 1, Math.max(0, y)) * W + x];
      for (let y = 0; y < H; y++) {
        out[y * W + x] = acc * k;
        acc += tmp[Math.min(H - 1, y + r + 1) * W + x] - tmp[Math.max(0, y - r) * W + x];
      }
    }
    return out;
  }
  function smoothUpscale(label, w, h, K, paint, targetLong) {
    const scale = Math.max(1, Math.min(4, Math.round(targetLong / Math.max(w, h)))), W = w * scale, H = h * scale;
    const best = new Float32Array(W * H), bestL = new Uint8Array(W * H);
    const r = Math.max(1, Math.round(scale * LIMITS.smoothRadius));
    for (let l = 1; l < K; l++) {
      let any = false; for (let p = 0; p < w * h; p++) if (label[p] === l) { any = true; break; }
      if (!any) continue;
      const m = new Float32Array(W * H);
      for (let Y = 0; Y < H; Y++) {
        const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) / scale - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
        for (let X = 0; X < W; X++) {
          const fx = Math.min(w - 1, Math.max(0, (X + 0.5) / scale - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
          const a = label[y0 * w + x0] === l, b = label[y0 * w + x1] === l, c = label[y1 * w + x0] === l, d = label[y1 * w + x1] === l;
          m[Y * W + X] = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
        }
      }
      // Üç kutu bulanıklığı ≈ Gauss.
      const g = boxBlur(boxBlur(boxBlur(m, W, H, r), W, H, r), W, H, r);
      for (let P = 0; P < W * H; P++) if (g[P] > best[P]) { best[P] = g[P]; bestL[P] = l; }
    }
    const data = new Uint8ClampedArray(W * H * 4);
    for (let P = 0; P < W * H; P++) {
      const v = best[P]; if (v <= 0.38) continue;
      const c = paint[bestL[P]], t = Math.min(1, (v - 0.38) / 0.24), a = t * t * (3 - 2 * t);
      data[4 * P] = c[0]; data[4 * P + 1] = c[1]; data[4 * P + 2] = c[2]; data[4 * P + 3] = Math.round(255 * a);
    }
    return { data, width: W, height: H, scale };
  }

  // Bulanıklık: mürekkep kenarındaki renk farkı / renk eğimi ≈ geçiş genişliği (piksel). Keskin baskıda 1–3 piksel.
  function edgeTransition(data, w, h, clean) {
    let gr = 0, gg = 0, gb = 0, gn = 0;
    for (let p = 0; p < w * h; p += 3) if (!clean[p]) { gr += data[4 * p]; gg += data[4 * p + 1]; gb += data[4 * p + 2]; gn++; }
    if (!gn) return null;
    const ground = [gr / gn, gg / gn, gb / gn], inkSum = new Map();
    for (let p = 0; p < w * h; p++) { const l = clean[p]; if (!l) continue; let s = inkSum.get(l); if (!s) inkSum.set(l, s = [0, 0, 0, 0]); s[0] += data[4 * p]; s[1] += data[4 * p + 1]; s[2] += data[4 * p + 2]; s[3]++; }
    const inkMean = new Map([...inkSum].map(([l, s]) => [l, [s[0] / s[3], s[1] / s[3], s[2] / s[3]]]));
    const widths = [];
    const at = (x, y, c) => data[4 * (Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))) + c];
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const p = y * w + x, l = clean[p];
      if (!l || (clean[p - 1] && clean[p + 1] && clean[p - w] && clean[p + w])) continue;
      const ink = inkMean.get(l), contrast = Math.hypot(ink[0] - ground[0], ink[1] - ground[1], ink[2] - ground[2]);
      if (contrast < 40) continue;
      let g2 = 0;
      for (let c = 0; c < 3; c++) {
        const gx = (at(x + 1, y - 1, c) + 2 * at(x + 1, y, c) + at(x + 1, y + 1, c) - at(x - 1, y - 1, c) - 2 * at(x - 1, y, c) - at(x - 1, y + 1, c)) / 8;
        const gy = (at(x - 1, y + 1, c) + 2 * at(x, y + 1, c) + at(x + 1, y + 1, c) - at(x - 1, y - 1, c) - 2 * at(x, y - 1, c) - at(x + 1, y - 1, c)) / 8;
        g2 += gx * gx + gy * gy;
      }
      // Sobel/8 yaklaşık birim türev verir; ±1 pikselde ölçüldüğünden geçiş genişliği ≈ kontrast / eğim.
      widths.push(contrast / Math.max(1, Math.sqrt(g2)));
    }
    // Ölçülebilir kenar yok: mürekkep zeminden yeterince ayrışmıyor (düşük kontrast).
    if (widths.length < 20) return null;
    return Math.round(medianOf(widths, widths.length) * 100) / 100;
  }

  // Kenar temizleme (vektör benzeri, yalnız önizleme için): her mürekkep renginin konturu çıkarılır; köşeler korunur,
  // neredeyse düz kenarlar cetvelle çizilmiş gibi düzleşir, kavisler pürüzsüzleşir; sonra kenar yumuşatmalı yeniden boyanır.
  // Pencere ve düzlük eşiği şekil boyuna göre, ama resim boyuna göre üst sınırlı: büyük çizimler (hayvan, çiçek) çokgenleşmez.
  function contours(f, W, H, lev) {
    // Marching squares: hücre köşe değerlerinden lev eşik çizgisi; kenar anahtarlarıyla halkalara bağlanır.
    const segs = new Map(); // başlangıç anahtarı -> {key2, p1, p2}
    const val = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : f[y * W + x];
    const ek = (x, y, d) => (y * (W + 1) + x) * 2 + d; // d=0 yatay kenar (x,y)-(x+1,y), d=1 dikey (x,y)-(x,y+1)
    const pt = (x, y, d) => { if (d === 0) { const a = val(x, y), b = val(x + 1, y); return [x + (lev - a) / (b - a), y]; } const a = val(x, y), b = val(x, y + 1); return [x, y + (lev - a) / (b - a)]; };
    const next = new Map(), P = new Map();
    for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) {
      const a = val(x, y) >= lev, b = val(x + 1, y) >= lev, c = val(x + 1, y + 1) >= lev, d = val(x, y + 1) >= lev;
      const code = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (d ? 1 : 0); if (code === 0 || code === 15) continue;
      const T = ek(x, y, 0), R = ek(x + 1, y, 1), B = ek(x, y + 1, 0), L = ek(x, y, 1);
      const pts = { [T]: [x, y, 0], [R]: [x + 1, y, 1], [B]: [x, y + 1, 0], [L]: [x, y, 1] };
      // iç taraf solda kalacak yönle (saat yönü tersine dış kontur)
      let pairs;
      switch (code) {
        case 1: pairs = [[L, B]]; break; case 2: pairs = [[B, R]]; break; case 3: pairs = [[L, R]]; break;
        case 4: pairs = [[R, T]]; break; case 6: pairs = [[B, T]]; break; case 7: pairs = [[L, T]]; break;
        case 8: pairs = [[T, L]]; break; case 9: pairs = [[T, B]]; break; case 11: pairs = [[T, R]]; break;
        case 12: pairs = [[R, L]]; break; case 13: pairs = [[R, B]]; break; case 14: pairs = [[B, L]]; break;
        case 5: { const m = (val(x, y) + val(x + 1, y) + val(x + 1, y + 1) + val(x, y + 1)) / 4 >= lev; pairs = m ? [[L, T], [R, B]] : [[L, B], [R, T]]; break; }
        case 10: { const m = (val(x, y) + val(x + 1, y) + val(x + 1, y + 1) + val(x, y + 1)) / 4 >= lev; pairs = m ? [[T, R], [B, L]] : [[T, L], [B, R]]; break; }
      }
      for (const [s, e] of pairs) { next.set(s, e); if (!P.has(s)) P.set(s, pt(...pts[s])); if (!P.has(e)) P.set(e, pt(...pts[e])); }
    }
    const loops = [], seen = new Set();
    for (const s of next.keys()) {
      if (seen.has(s)) continue; const loop = []; let k = s;
      while (k !== undefined && !seen.has(k)) { seen.add(k); loop.push(P.get(k)); k = next.get(k); }
      if (loop.length >= 4) loops.push(loop);
    }
    return loops;
  }
  function resample(loop, step) {
    const out = []; let acc = 0; const n = loop.length;
    out.push(loop[0]);
    for (let i = 0; i < n; i++) {
      const a = loop[i], b = loop[(i + 1) % n]; let seg = Math.hypot(b[0] - a[0], b[1] - a[1]), t0 = 0;
      while (acc + seg - t0 >= step) { const t = t0 + (step - acc); out.push([a[0] + (b[0] - a[0]) * t / seg, a[1] + (b[1] - a[1]) * t / seg]); t0 = t; acc = 0; }
      acc += seg - t0;
    }
    if (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < step * 0.5) out.pop();
    return out;
  }
  function cleanLoop(loop, opt) {
    const n0 = loop.length; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of loop) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const size = Math.max(x1 - x0, y1 - y0); if (size < opt.minSize) return loop;
    const p = resample(loop, 1), n = p.length; if (n < 12) return loop;
    const k = Math.max(3, Math.min(opt.kMax ?? 1e9, Math.round(opt.win * size)));
    const ang = new Float64Array(n);
    for (let i = 0; i < n; i++) { const a = p[(i - k + n) % n], b = p[i], c = p[(i + k) % n]; const v1 = Math.atan2(b[1] - a[1], b[0] - a[0]), v2 = Math.atan2(c[1] - b[1], c[0] - b[0]); let d = Math.abs(v2 - v1); if (d > Math.PI) d = 2 * Math.PI - d; ang[i] = d; }
    const corners = [];
    for (let i = 0; i < n; i++) { if (ang[i] < opt.cornerRad) continue; let best = true; for (let j = -k; j <= k; j++) { if (j && ang[(i + j + n) % n] > ang[i]) { best = false; break; } if (j && ang[(i + j + n) % n] === ang[i] && j < 0) { best = false; break; } } if (best) corners.push(i); }
    const out = [];
    const smoothSeg = (seg, closed) => {
      const m = seg.length, s = Math.max(1, k * opt.sigma), R = Math.ceil(2.5 * s), w = []; for (let j = -R; j <= R; j++) w.push(Math.exp(-j * j / (2 * s * s)));
      const r = [];
      for (let i = 0; i < m; i++) {
        if (!closed && (i === 0 || i === m - 1)) { r.push(seg[i]); continue; }
        let sx = 0, sy = 0, sw = 0;
        for (let j = -R; j <= R; j++) {
          let q = i + j; if (closed) q = (q + m) % m; else { if (q < 0) q = -q; if (q > m - 1) q = 2 * (m - 1) - q; if (q < 0 || q > m - 1) continue; }
          // açık parçada uçlara yaklaştıkça pencere daralır: uç noktaya simetrik yansıma ile uç sabit kalır
          const ww = w[j + R]; sx += seg[q][0] * ww; sy += seg[q][1] * ww; sw += ww;
        }
        r.push([sx / sw, sy / sw]);
      }
      return r;
    };
    if (!corners.length) return smoothSeg(p, true);
    // Parçalar: düz olanlara tüm noktalarından geçen en uygun çizgi oturtulur (köşe noktasının pürüzü kenarı eğmesin).
    const segs = [];
    for (let c = 0; c < corners.length; c++) {
      const a = corners[c], b = corners[(c + 1) % corners.length], seg = [];
      for (let i = a; ; i = (i + 1) % n) { seg.push(p[i]); if (i === b && seg.length > 1) break; if (seg.length > n + 1) break; }
      const A = seg[0], B = seg[seg.length - 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      let dev = 0; for (const q of seg) { const d = L > 0 ? Math.abs((B[0] - A[0]) * (A[1] - q[1]) - (A[0] - q[0]) * (B[1] - A[1])) / L : 0; if (d > dev) dev = d; }
      if (L > 2 * k && dev <= Math.min(opt.straight * size, opt.devMax ?? 1e9)) {
        let mx = 0, my = 0; for (const q of seg) { mx += q[0]; my += q[1]; } mx /= seg.length; my /= seg.length;
        let sxx = 0, sxy = 0, syy = 0; for (const q of seg) { const dx = q[0] - mx, dy = q[1] - my; sxx += dx * dx; sxy += dx * dy; syy += dy * dy; }
        const th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
        segs.push({ seg, line: [mx, my, Math.cos(th), Math.sin(th)] });
      } else segs.push({ seg, line: null });
    }
    const onLine = (q, l) => { const t = (q[0] - l[0]) * l[2] + (q[1] - l[1]) * l[3]; return [l[0] + t * l[2], l[1] + t * l[3]]; };
    const cornerAt = c => {
      const P = segs[(c - 1 + segs.length) % segs.length].line, Q = segs[c].line, q = segs[c].seg[0];
      if (P && Q && segs.length > 1) {
        const det = P[2] * Q[3] - P[3] * Q[2];
        if (Math.abs(det) > 0.2) { const t = ((Q[0] - P[0]) * Q[3] - (Q[1] - P[1]) * Q[2]) / det, X = [P[0] + t * P[2], P[1] + t * P[3]]; if (Math.hypot(X[0] - q[0], X[1] - q[1]) <= 2 * k) return X; }
      }
      if (Q) return onLine(q, Q); if (P) return onLine(q, P); return q;
    };
    const cp = segs.map((_, c) => cornerAt(c));
    for (let c = 0; c < segs.length; c++) {
      out.push(cp[c]);
      if (segs[c].line) continue;                        // düz: kenar iki köşe arasında dümdüz
      const sm = smoothSeg(segs[c].seg, false); for (let i = 1; i < sm.length - 1; i++) out.push(sm[i]);
    }
    return out;
  }
  function fillLoops(loops, W, H) {
    const cov = new Float32Array(W * H), SS = 4, edges = [];
    for (const L of loops) for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; if (a[1] !== b[1]) edges.push(a[1] < b[1] ? [a[0], a[1], b[0], b[1]] : [b[0], b[1], a[0], a[1]]); }
    edges.sort((u, v) => u[1] - v[1]);
    // Etkin kenar listesi: her satırda yalnız o satırdan geçen kenarlara bakılır (binlerce kenarlı desende bütün listeyi taramak ekranı donduruyordu).
    const xs = [], active = []; let next = 0;
    for (let y = 0; y < H; y++) for (let j = 0; j < SS; j++) {
      const yc = y + (j + 0.5) / SS; xs.length = 0;
      while (next < edges.length && edges[next][1] <= yc) active.push(edges[next++]);
      let kept = 0; for (const e of active) if (e[3] > yc) active[kept++] = e;
      active.length = kept;
      for (const e of active) { xs.push(e[0] + (yc - e[1]) * (e[2] - e[0]) / (e[3] - e[1])); }
      xs.sort((u, v) => u - v);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        // piksel merkezleri x+0.5'te: kapsama piksel aralığı [x, x+1]
        const a = Math.max(0, xs[i]), b = Math.min(W, xs[i + 1]); if (b <= a) continue;
        const ia = Math.floor(a), ib = Math.floor(b);
        if (ia === ib) { cov[y * W + ia] += (b - a) / SS; continue; }
        cov[y * W + ia] += (ia + 1 - a) / SS; for (let x = ia + 1; x < ib; x++) cov[y * W + x] += 1 / SS; if (ib < W) cov[y * W + ib] += (b - ib) / SS;
      }
    }
    return cov;
  }
  function cleanEdges(data, W, H, opt = {}) {
    opt = Object.assign({ minSize: 6, win: LIMITS.edgeWin, cornerRad: LIMITS.edgeCorner * Math.PI / 180, straight: LIMITS.edgeStraight, sigma: 1, kRel: LIMITS.edgeWinMax, devRel: LIMITS.edgeDevMax }, opt);
    const D = Math.max(W, H); if (opt.kRel != null) opt.kMax = Math.max(3, Math.round(opt.kRel * D)); if (opt.devRel != null) opt.devMax = opt.devRel * D;
    const cols = new Map();
    for (let p = 0; p < W * H; p++) { if (!data[4 * p + 3]) continue; const key = (data[4 * p] << 16) | (data[4 * p + 1] << 8) | data[4 * p + 2]; cols.set(key, (cols.get(key) || 0) + 1); }
    const out = new Uint8ClampedArray(W * H * 4);
    for (const key of cols.keys()) {
      const f = new Float32Array(W * H);
      for (let p = 0; p < W * H; p++) if (data[4 * p + 3] && ((data[4 * p] << 16) | (data[4 * p + 1] << 8) | data[4 * p + 2]) === key) f[p] = data[4 * p + 3] / 255;
      // piksel merkezleri: marching squares ızgarası piksel merkezlerinde; dolumda +0.5 kayma
      const loops = contours(f, W, H, 0.5).map(L => cleanLoop(L, opt).map(([x, y]) => [x + 0.5, y + 0.5]));
      const cov = fillLoops(loops, W, H), rgb = [(key >> 16) & 255, (key >> 8) & 255, key & 255];
      for (let p = 0; p < W * H; p++) { const a = Math.min(1, cov[p]); if (a <= 0) continue; const q = 4 * p; if (a * 255 > out[q + 3]) { out[q] = rgb[0]; out[q + 1] = rgb[1]; out[q + 2] = rgb[2]; out[q + 3] = Math.round(a * 255); } }
    }
    return out;
  }

  const api = { LIMITS, separate, tramLayer, smoothUpscale, photoUpscale, estimateSkew, rotateRgba, estimatePerspective, warpPerspective, removeBorderWedges, textLines, alignTextLines, estimateCylinder, unwrapCylinder, estimateFrame, redrawFrame, shiftComponents, cleanEdges, edgeContours: contours, cleanLoop, valleyThreshold, hueClusters, localGround, modeFilter, removeSpecksAndEdgeLines, vivid, edgeTransition };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PhotoInkSeparation = api;
})(typeof window !== 'undefined' ? window : globalThis);
