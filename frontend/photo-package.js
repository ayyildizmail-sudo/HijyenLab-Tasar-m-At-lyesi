/* Fotoğraftaki paketin bulunması (24 Aralık 2026). Belirlenimli piksel ölçümü; yazı tanıma ve dış servis yoktur.
   detect: masa/arka plan fotoğraf kenarından içeri doğru doldurulur; kalan tek parça gövde pakettir. Gövdenin zemin
   rengi, içindeki baskı ve baskının ana kümesi (logo) ölçülür. Sonuç yalnız emin olunduğunda döner; aksi hâlde null
   ve ekran bugünkü gibi ortadaki çerçeveyle açılır (tabela, karmaşık sahne, yakın çekim, kutulu logo).
   isolate: kesitte paketin dışında kalan pikselleri paketin rengine boyar; masa zemin, paket mürekkep sanılmaz.
   missingInk: ayrılan sonuçta karşılığı olmayan baskı parçalarını sayar. boxedGround: sonuç, içinde baskı olan düz kutu mu. */
(function (root) {
  'use strict';
  const LONG = 420;
  const LIMITS = Object.freeze({
    minArea: 0.12, maxArea: 0.88, minSolidity: 0.86, minTableEdge: 0.35, step: 7, tone: 13, light: 30, ink: 20,
    group: 0.08, pad: 0.045, boxW: 0.8, boxH: 0.55, color: 20, darkL: 30, minGround: 0.4, shadow: 2.5,
    whiteL: 62, whiteTone: 9, white: 245, bright: 215, edgeZone: 0.14, edgeText: 0.075
  });
  const lin = new Float32Array(256); for (let i = 0; i < 256; i++) { const v = i / 255; lin[i] = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }
  const f = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  function lab(r, g, b) {
    const R = lin[r], G = lin[g], B = lin[b];
    const x = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  const median = a => { if (!a.length) return 0; const s = Float64Array.from(a).sort(); return s[s.length >> 1]; };
  const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');

  // Alan ortalamasıyla küçültme (gürültü azalır); büyütme yapılmaz.
  function shrink(data, w, h, long) {
    const k = Math.min(1, long / Math.max(w, h)), W = Math.max(1, Math.round(w * k)), H = Math.max(1, Math.round(h * k)), out = new Uint8ClampedArray(W * H * 4);
    for (let y = 0; y < H; y++) {
      const y0 = Math.floor(y * h / H), y1 = Math.max(y0 + 1, Math.floor((y + 1) * h / H));
      for (let x = 0; x < W; x++) {
        const x0 = Math.floor(x * w / W), x1 = Math.max(x0 + 1, Math.floor((x + 1) * w / W)); let s0 = 0, s1 = 0, s2 = 0, s3 = 0, n = 0;
        for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { const i = 4 * (yy * w + xx); s0 += data[i]; s1 += data[i + 1]; s2 += data[i + 2]; s3 += data[i + 3]; n++; }
        const o = 4 * (y * W + x); out[o] = s0 / n; out[o + 1] = s1 / n; out[o + 2] = s2 / n; out[o + 3] = s3 / n;
      }
    }
    return { data: out, w: W, h: H };
  }
  function labs(data, n) { const L = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n); for (let p = 0; p < n; p++) { const v = lab(data[4 * p], data[4 * p + 1], data[4 * p + 2]); L[p] = v[0]; A[p] = v[1]; B[p] = v[2]; } return { L, A, B }; }
  function components(mask, w, h) {
    const id = new Int32Array(w * h).fill(-1), list = [], stack = [];
    for (let s = 0; s < mask.length; s++) {
      if (!mask[s] || id[s] >= 0) continue;
      const c = { n: 0, x0: w, y0: h, x1: 0, y1: 0, edge: false }, k = list.length; stack.push(s); id[s] = k;
      while (stack.length) {
        const p = stack.pop(), x = p % w, y = (p - x) / w; c.n++;
        if (x < c.x0) c.x0 = x; if (x >= c.x1) c.x1 = x + 1; if (y < c.y0) c.y0 = y; if (y >= c.y1) c.y1 = y + 1;
        if (!x || !y || x === w - 1 || y === h - 1) c.edge = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy, q = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && mask[q] && id[q] < 0) { id[q] = k; stack.push(q); } }
      }
      list.push(c);
    }
    return { id, list };
  }
  // İkili maskede r piksellik daraltma/genişletme (kare komşuluk, iki geçiş).
  function morph(mask, w, h, r, grow) {
    let cur = mask;
    for (const horizontal of [true, false]) {
      const next = new Uint8Array(w * h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let v = grow ? 0 : 1;
        for (let d = -r; d <= r; d++) { const X = horizontal ? x + d : x, Y = horizontal ? y : y + d, on = X >= 0 && Y >= 0 && X < w && Y < h ? cur[Y * w + X] : 0; if (grow ? on : !on) { v = grow ? 1 : 0; break; } }
        next[y * w + x] = v;
      }
      cur = next;
    }
    return cur;
  }
  // Dışbükey zarfın alanı (satır uçlarından); eğik duran paket de dolu sayılır.
  function hullArea(mask, w, h) {
    const pts = [];
    for (let y = 0; y < h; y++) { let a = -1, b = -1; for (let x = 0; x < w; x++) if (mask[y * w + x]) { if (a < 0) a = x; b = x; } if (a >= 0) pts.push([a, y], [b + 1, y], [a, y + 1], [b + 1, y + 1]); }
    pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = list => { const s = []; for (const p of list) { while (s.length > 1 && cross(s[s.length - 2], s[s.length - 1], p) <= 0) s.pop(); s.push(p); } s.pop(); return s; };
    const hull = half(pts).concat(half(pts.slice().reverse())); let area = 0;
    for (let i = 0; i < hull.length; i++) { const p = hull[i], q = hull[(i + 1) % hull.length]; area += p[0] * q[1] - p[1] * q[0]; }
    return Math.abs(area) / 2;
  }

  // Fotoğraf ışığı: beyaz/açık gri nötr masa beyaz kabul edilir, paket rengi kanal başına ona göre aydınlatılır.
  // Masa zaten aydınlıksa (bright) renk olduğu gibi kalır.
  // Renkli ya da koyu masa ölçü sayılmaz; o durumda yalnız loş ışıkta hakiye dönen canlı sarı/turuncu sınırlı açılır.
  function lighten(rgb, table) {
    const t = table && lab(...table.map(Math.round)); let gain = [1, 1, 1];
    if (t && t[0] >= LIMITS.whiteL && Math.hypot(t[1], t[2]) < LIMITS.whiteTone) { if (Math.max(...table) < LIMITS.bright) gain = table.map(v => Math.max(1, LIMITS.white / v)); }
    else {
      const [r, g, b] = rgb, mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b), hue = r === mx && sat ? 60 * (g - b) / sat : g === mx && sat ? 60 * (2 + (b - r) / sat) : 0;
      if (hue >= 32 && hue <= 70 && sat > 0.7 * mx && mx >= 130 && mx < 225) gain = gain.fill(Math.min(1.4, 225 / mx));
    }
    const top = Math.max(...rgb.map((v, i) => v * gain[i])), k = top > 252 ? 252 / top : 1;
    return rgb.map((v, i) => Math.max(v, Math.round(v * gain[i] * k)));
  }
  // Paketin kenarındaki küçük, düz yazı satırı (ürün adı, adres): logodan boşlukla ayrılıyorsa logoya sayılmaz.
  // Kavisli, iri, kenardan uzak ya da logoya bitişik yazı logonun parçası kalır.
  function splitEdgeText(logo, core, W, side) {
    const link = 0.03 * side, far = (a, b) => Math.hypot(Math.max(0, a.x0 - b.x1, b.x0 - a.x1), Math.max(0, a.y0 - b.y1, b.y0 - a.y1));
    const left = new Set(logo.parts), lines = [], main = logo.parts.reduce((a, b) => (b.n > a.n ? b : a));
    while (left.size) { const line = [left.values().next().value]; left.delete(line[0]); for (let i = 0; i < line.length; i++) for (const c of left) if (far(line[i], c) <= link) { left.delete(c); line.push(c); } lines.push(line); }
    const drop = lines.filter(line => {
      if (line.includes(main) || line.length < 2) return false;
      const x0 = Math.min(...line.map(c => c.x0)), x1 = Math.max(...line.map(c => c.x1)), y0 = Math.min(...line.map(c => c.y0)), y1 = Math.max(...line.map(c => c.y1)), flat = x1 - x0 >= y1 - y0;
      const u = line.map(c => (flat ? c.x0 + c.x1 : c.y0 + c.y1) / 2), v = line.map(c => (flat ? c.y0 + c.y1 : c.x0 + c.x1) / 2), tall = median(line.map(c => (flat ? c.y1 - c.y0 : c.x1 - c.x0)));
      if (tall > LIMITS.edgeText * side || Math.max(x1 - x0, y1 - y0) < 5 * tall) return false;
      const n = u.length, mu = u.reduce((a, b) => a + b, 0) / n, mv = v.reduce((a, b) => a + b, 0) / n, sxx = u.reduce((a, b) => a + (b - mu) ** 2, 0), slope = sxx ? u.reduce((a, b, i) => a + (b - mu) * (v[i] - mv), 0) / sxx : 0;
      if (Math.max(...u.map((a, i) => Math.abs(v[i] - mv - slope * (a - mu)))) > Math.max(1.5, 0.6 * tall)) return false;
      if (line.filter(c => core[Math.floor((c.y0 + c.y1) / 2) * W + Math.floor((c.x0 + c.x1) / 2)]).length > 0.2 * n) return false;
      const rest = logo.parts.filter(c => !line.includes(c)), space = Math.min(...line.map(c => Math.min(...rest.map(o => far(c, o)))));
      return space >= Math.max(3, 0.8 * tall);
    }).flat();
    if (!drop.length) return [];
    logo.parts = logo.parts.filter(c => !drop.includes(c)); logo.n = logo.parts.reduce((a, c) => a + c.n, 0);
    for (const [k, f] of [['x0', Math.min], ['y0', Math.min], ['x1', Math.max], ['y1', Math.max]]) logo[k] = f(...logo.parts.map(c => c[k]));
    return drop;
  }

  function detect(data, w, h) {
    if (!data || data.length !== w * h * 4 || Math.min(w, h) < 64) return null;
    const s = shrink(data, w, h, LONG), W = s.w, H = s.h, N = W * H, { L, A, B } = labs(s.data, N);
    // Masa: kenar piksellerinin ortanca tonu; içeri doğru, yumuşak geçişlerle (gölge) büyür.
    const ring = []; for (let x = 0; x < W; x++) ring.push(x, (H - 1) * W + x); for (let y = 1; y < H - 1; y++) ring.push(y * W, y * W + W - 1);
    const tL = median(ring.map(p => L[p])), tA = median(ring.map(p => A[p])), tB = median(ring.map(p => B[p]));
    const like = p => Math.hypot(A[p] - tA, B[p] - tB) < LIMITS.tone && Math.abs(L[p] - tL) < LIMITS.light;
    const table = new Uint8Array(N), stack = [];
    for (const p of ring) if (like(p) && !table[p]) { table[p] = 1; stack.push(p); }
    if (stack.length < LIMITS.minTableEdge * ring.length) return null;
    while (stack.length) {
      const p = stack.pop(), x = p % W, y = (p - x) / W;
      for (const [X, Y] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        const q = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || table[q]) continue;
        if (Math.hypot(L[q] - L[p], A[q] - A[p], B[q] - B[p]) < LIMITS.step && Math.hypot(A[q] - tA, B[q] - tB) < LIMITS.tone) { table[q] = 1; stack.push(q); }
      }
    }
    // Gövde: masa olmayan en büyük parça; ince bağlantılar (gölge çizgisi) koparılır, içindeki delikler dolar.
    const r = Math.max(1, Math.round(LONG / 140)), solid = morph(table.map(v => 1 - v), W, H, r, false), comp = components(solid, W, H);
    let best = -1; comp.list.forEach((c, i) => { if (best < 0 || c.n > comp.list[best].n) best = i; });
    if (best < 0) return null;
    // Ayrı duran büyük ikinci nesne varsa (karmaşık sahne) emin olunamaz.
    if (comp.list.some((c, i) => i !== best && c.n > 0.25 * comp.list[best].n)) return null;
    let body = morph(Uint8Array.from(comp.id, v => (v === best ? 1 : 0)), W, H, r, true);
    const outside = components(body.map(v => 1 - v), W, H);
    body = body.map((v, p) => (v || !outside.list[outside.id[p]].edge ? 1 : 0));
    let area = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let p = 0; p < N; p++) if (body[p]) { area++; const x = p % W, y = (p - x) / W; if (x < x0) x0 = x; if (x >= x1) x1 = x + 1; if (y < y0) y0 = y; if (y >= y1) y1 = y + 1; }
    if (area < LIMITS.minArea * N || area > LIMITS.maxArea * N || area < LIMITS.minSolidity * hullArea(body, W, H)) return null;
    const bw = x1 - x0, bh = y1 - y0, side = Math.min(bw, bh);
    // Paket zemini: kenar bandı çıkarılmış gövdede en kalabalık renk (Lab kutuları) ve ona yakın pikseller.
    const inner = morph(body, W, H, Math.max(2, Math.round(side * 0.025)), false), bins = new Map(); let inside = 0;
    for (let p = 0; p < N; p++) if (inner[p]) { inside++; const k = Math.round(A[p] / 8) + ',' + Math.round(B[p] / 8) + ',' + Math.round(L[p] / 14); bins.set(k, (bins.get(k) || 0) + 1); }
    if (!inside) return null;
    const top = [...bins].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0][0].split(',').map(Number), seed = [top[2] * 14, top[0] * 8, top[1] * 8];
    const gd = (p, g) => Math.hypot((L[p] - g[0]) * 0.55, A[p] - g[1], B[p] - g[2]);
    const pick = g => { const m = []; for (let p = 0; p < N; p++) if (inner[p] && gd(p, g) < LIMITS.ink) m.push(p); return m; };
    let ground = pick(seed); const lm = [median(ground.map(p => L[p])), median(ground.map(p => A[p])), median(ground.map(p => B[p]))]; ground = pick(lm);
    if (ground.length < LIMITS.minGround * inside) return null;
    // Renk: gölge ve parlama uçları dışarıda (açıklık sırasında %50–85 arası) ortanca.
    const order = ground.map(p => L[p]).sort((a, b) => a - b), lo = order[Math.floor(order.length * 0.5)], hi = order[Math.floor(order.length * 0.85)];
    const lit = ground.filter(p => L[p] >= lo && L[p] <= hi), rgb = [0, 1, 2].map(c => median(lit.map(p => s.data[4 * p + c])));
    const tablePx = []; for (let p = 0; p < N; p += 3) if (table[p]) tablePx.push(p);
    const paint = lighten(rgb, [0, 1, 2].map(c => median(tablePx.map(p => s.data[4 * p + c]))));
    const gl = lab(...paint), colored = Math.hypot(gl[1], gl[2]) >= LIMITS.color || gl[0] < LIMITS.darkL;
    // Açık renk düz yüzeyde duran gerçek paketin en az bir yanında gölge olur; gölgesiz renkli dikdörtgen kâğıda basılmış
    // kutulu logo ya da ekran görseli olabilir: karar verilmez.
    if (colored && tL > 78 && Math.hypot(tA, tB) < LIMITS.tone) {
      const near = Math.max(2, Math.round(LONG / 100)), wide = near * 6, side4 = [[], [], [], []], ref = [[], [], [], []];
      const add = (list, x, y) => { if (x >= 0 && y >= 0 && x < W && y < H && !body[y * W + x]) list.push(L[y * W + x]); };
      for (let x = x0; x < x1; x++) { let a = y0; while (a < y1 && !body[a * W + x]) a++; let b = y1 - 1; while (b > y0 && !body[b * W + x]) b--; add(side4[0], x, a - near); add(ref[0], x, a - wide); add(side4[1], x, b + near); add(ref[1], x, b + wide); }
      for (let y = y0; y < y1; y++) { let a = x0; while (a < x1 && !body[y * W + a]) a++; let b = x1 - 1; while (b > x0 && !body[y * W + b]) b--; add(side4[2], a - near, y); add(ref[2], a - wide, y); add(side4[3], b + near, y); add(ref[3], b + wide, y); }
      if (!side4.some((v, i) => v.length > 8 && ref[i].length > 8 && median(ref[i]) - median(v) >= LIMITS.shadow)) return null;
    }
    // Baskı: gövde içinde zeminden ayrılan parçalar. Yakın parçalar (gap) kümelenir; en çok baskı taşıyan küme logodur.
    const ink = new Uint8Array(N); for (let p = 0; p < N; p++) if (inner[p] && gd(p, lm) >= LIMITS.ink) ink[p] = 1;
    const parts = components(ink, W, H).list.filter(c => c.n >= 4), gap = LIMITS.group * side;
    const far = (a, b) => Math.hypot(Math.max(0, a.x0 - b.x1, b.x0 - a.x1), Math.max(0, a.y0 - b.y1, b.y0 - a.y1));
    const groups = parts.map(c => ({ ...c, parts: [c] }));
    for (let moved = true; moved;) {
      moved = false;
      for (let i = 0; i < groups.length; i++) for (let j = groups.length - 1; j > i; j--) {
        const a = groups[i], b = groups[j];
        if (far(a, b) > gap || !a.parts.some(u => b.parts.some(v => far(u, v) <= gap))) continue;
        a.parts = a.parts.concat(b.parts); a.n += b.n; a.x0 = Math.min(a.x0, b.x0); a.y0 = Math.min(a.y0, b.y0); a.x1 = Math.max(a.x1, b.x1); a.y1 = Math.max(a.y1, b.y1);
        groups.splice(j, 1); moved = true;
      }
    }
    const logo = groups.sort((a, b) => b.n - a.n || a.y0 - b.y0)[0];
    if (!logo || logo.n < 0.002 * area) return null;
    const apart = splitEdgeText(logo, morph(body, W, H, Math.max(2, Math.round(LIMITS.edgeZone * side)), false), W, side);
    if (apart.length) groups.push({ parts: apart });
    // Baskı gövdeyi neredeyse dolduruyorsa bu, paket değil düz zeminli bir logo kutusu/tabela olabilir: karar verilmez.
    if (logo.x1 - logo.x0 > LIMITS.boxW * bw && logo.y1 - logo.y0 > LIMITS.boxH * bh) return null;
    const pad = Math.max(2, LIMITS.pad * side);
    const q = { x0: Math.max(x0, logo.x0 - pad), y0: Math.max(y0, logo.y0 - pad), x1: Math.min(x1, logo.x1 + pad), y1: Math.min(y1, logo.y1 + pad) };
    // Pay, logonun dışındaki yazıya (adres vb.) değiyorsa o yanda kısalır.
    for (const g of groups) if (g !== logo) for (const c of g.parts) {
      if (c.x0 >= q.x1 || c.x1 <= q.x0 || c.y0 >= q.y1 || c.y1 <= q.y0) continue;
      if (c.y1 <= logo.y0) q.y0 = Math.min(logo.y0, c.y1 + 1); else if (c.y0 >= logo.y1) q.y1 = Math.max(logo.y1, c.y0 - 1);
      else if (c.x1 <= logo.x0) q.x0 = Math.min(logo.x0, c.x1 + 1); else if (c.x0 >= logo.x1) q.x1 = Math.max(logo.x1, c.x0 - 1);
    }
    const rect = { x0: q.x0 / W, y0: q.y0 / H, x1: q.x1 / W, y1: q.y1 / H };
    return { rect, body: { x0: x0 / W, y0: y0 / H, x1: x1 / W, y1: y1 / H }, color: hex(paint), rgb, colored, mask: inner, width: W, height: H };
  }

  // Kesit (rect: göreli) içinde paketin dışını paket rengine boyar; gövdeyle kesişmeyen kesite dokunmaz.
  function isolate(data, w, h, rect, pack) {
    if (!pack) return false;
    const at = (x, y) => {
      const X = Math.min(pack.width - 1, Math.floor((rect.x0 + (x + 0.5) / w * (rect.x1 - rect.x0)) * pack.width)), Y = Math.min(pack.height - 1, Math.floor((rect.y0 + (y + 0.5) / h * (rect.y1 - rect.y0)) * pack.height));
      return pack.mask[Y * pack.width + X];
    };
    let on = 0, seen = 0; for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { seen++; on += at(x, y); }
    if (on < 0.2 * seen || on === seen) return on === seen;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!at(x, y)) { const i = 4 * (y * w + x); data[i] = pack.rgb[0]; data[i + 1] = pack.rgb[1]; data[i + 2] = pack.rgb[2]; }
    return true;
  }

  // Ayırmanın zemin saydığı renk paketin rengi değilse (beyaz pakette kırmızı kutulu logo) o renk logonun kutusudur.
  function foreignGround(ground, pack) {
    if (!ground || !pack) return false;
    const a = [1, 3, 5].map(i => parseInt(ground.slice(i, i + 2), 16)), sat = c => Math.max(...c) - Math.min(...c);
    const hue = c => { const v = lab(...c); return Math.atan2(v[2], v[1]) * 180 / Math.PI; };
    if ((sat(a) > 60) !== (pack.colored && sat(pack.rgb) > 30)) return true;
    return sat(a) > 60 && Math.abs(((hue(a) - hue(pack.rgb) + 540) % 360) - 180) > 30;
  }
  // Kesitin çevresine paket renginde pay ekler: kutu kesiti doldurmaz, logonun parçası olarak ayrılır.
  function padded(data, w, h, pack) {
    const m = Math.round(0.2 * Math.max(w, h)), W = w + 2 * m, H = h + 2 * m, out = new Uint8ClampedArray(W * H * 4);
    for (let i = 0; i < out.length; i += 4) { out[i] = pack.rgb[0]; out[i + 1] = pack.rgb[1]; out[i + 2] = pack.rgb[2]; out[i + 3] = 255; }
    for (let y = 0; y < h; y++) out.set(data.subarray(4 * y * w, 4 * (y + 1) * w), 4 * ((y + m) * W + m));
    return { data: out, width: W, height: H };
  }

  // moved: ayırma eğimi/perspektifi düzelttiyse parçalar yer değiştirmiştir; konum yerine parça sayısı karşılaştırılır.
  // Kaynak kesitteki baskı parçalarından sonuçta karşılığı olmayanların sayısı. Zemini düz olmayan kesitte ölçülmez (0).
  function missingInk(source, w, h, out, ow, oh, moved) {
    const s = shrink(source, w, h, LONG), W = s.w, H = s.h, N = W * H, { L, A, B } = labs(s.data, N), m = Math.max(2, Math.round(Math.min(W, H) * 0.03)), ring = [];
    for (let p = 0; p < N; p++) { const x = p % W, y = (p - x) / W; if (x < m || y < m || x >= W - m || y >= H - m) ring.push(p); }
    const g = [median(ring.map(p => L[p])), median(ring.map(p => A[p])), median(ring.map(p => B[p]))], d = p => Math.hypot((L[p] - g[0]) * 0.55, A[p] - g[1], B[p] - g[2]);
    if (ring.filter(p => d(p) < LIMITS.ink).length < 0.8 * ring.length) return 0;
    const ink = new Uint8Array(N); for (let p = 0; p < N; p++) ink[p] = d(p) >= LIMITS.ink ? 1 : 0;
    const real = c => !c.edge && c.n >= 12 && Math.max(c.x1 - c.x0, c.y1 - c.y0) >= 5;
    const have = new Uint8Array(N);
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) if (out[4 * (y * ow + x) + 3] > 100) have[Math.min(H - 1, Math.floor(y * H / oh)) * W + Math.min(W - 1, Math.floor(x * W / ow))] = 1;
    if (moved) { const lost = components(ink, W, H).list.filter(real).length - components(have, W, H).list.filter(c => c.n >= 6).length; return lost >= 2 ? lost : 0; }
    const wide = morph(have, W, H, Math.max(2, Math.round(LONG / 90)), true), { id, list } = components(ink, W, H), hit = new Int32Array(list.length);
    for (let p = 0; p < N; p++) if (id[p] >= 0 && wide[p]) hit[id[p]]++;
    return list.filter((c, i) => real(c) && hit[i] < 0.5 * c.n).length;
  }
  // Sonuç, kesitin kenarına dayanan ya da kutusunu dolduran tek renk bir dikdörtgen ve içinde ikinci renk mi.
  function boxedGround(out, w, h, box, inks) {
    if (!box || !inks || inks.length < 2) return false;
    const bw = box[2] - box[0], bh = box[3] - box[1]; let n = 0, on = 0; const keys = new Map();
    for (let y = box[1]; y < box[3]; y += 3) for (let x = box[0]; x < box[2]; x += 3) {
      const i = 4 * (y * w + x); n++; if (out[i + 3] < 128) continue; on++;
      if (x < box[0] + 0.04 * bw || x >= box[2] - 0.04 * bw || y < box[1] + 0.04 * bh || y >= box[3] - 0.04 * bh) { const k = (out[i] >> 4) + ',' + (out[i + 1] >> 4) + ',' + (out[i + 2] >> 4); keys.set(k, (keys.get(k) || 0) + 1); }
    }
    const total = [...keys.values()].reduce((a, b) => a + b, 0), top = Math.max(0, ...keys.values());
    return on > 0.93 * n && top > 0.85 * total;
  }
  const api = Object.freeze({ LIMITS, detect, isolate, lighten, foreignGround, padded, missingInk, boxedGround, shrink });
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PhotoPackage = api;
})(typeof window !== 'undefined' ? window : globalThis);
