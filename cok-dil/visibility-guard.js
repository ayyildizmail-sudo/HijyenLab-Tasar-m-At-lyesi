/* Printed-design safety net: a logo that cannot be seen on the chosen package ground (white on white,
 * an empty image) or a source that is too small to print sharply must never pass as a ready design.
 * Pure measurement on the already prepared logo; it never changes brand pixels. */
(function (root) {
  'use strict';
  const MIN_VISIBLE_PIXELS = 60;      // opaque logo pixels that differ clearly from the ground
  const MIN_VISIBLE_SHARE = 0.03;     // share of opaque pixels that must differ from the ground
  const MIN_THIN_SHARE = 0.001;       // thin line art: share of all pixels that still counts as a drawing
  const DIFF = 60;                    // RGB distance treated as "clearly different"
  const SMALL_SIDE = 160;             // longest side of the uploaded source, in pixels
  const CANDIDATES = [['#17263b', 'Lacivert'], ['#242424', 'Koyu gri'], ['#ffffff', 'Beyaz'], ['#f3eee3', 'Açık krem']];

  function hexRgb(hex) { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  function lum(rgb) { return rgb.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); }
  function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  // data: RGBA bytes of the prepared logo. recolor: optional single ink that replaces every pixel colour.
  function measure(data, ground, recolor) {
    const g = hexRgb(ground) || [255, 255, 255], ink = hexRgb(recolor);
    let opaque = 0, visible = 0, sum = [0, 0, 0];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      opaque++;
      const c = ink || [data[i], data[i + 1], data[i + 2]];
      if (dist(c, g) > DIFF) { visible++; sum[0] += c[0]; sum[1] += c[1]; sum[2] += c[2]; }
    }
    const share = opaque ? visible / opaque : 0;
    // Çok küçük görselde sabit piksel eşiği görünen logoyu da "yok" sayıyordu; eşik görselin boyuyla sınırlanır.
    const enough = Math.min(MIN_VISIBLE_PIXELS, Math.max(4, data.length / 4 * MIN_VISIBLE_SHARE));
    const invisible = visible < enough || share < MIN_VISIBLE_SHARE;
    let mean = null;
    if (opaque) { let all = [0, 0, 0], n = 0; for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 128) { const c = ink || [data[i], data[i + 1], data[i + 2]]; all[0] += c[0]; all[1] += c[1]; all[2] += c[2]; n++; } mean = all.map(v => Math.round(v / n)); }
    // A flat, fully opaque block (for example a blank white image) has no logo in it at all.
    // Thin line art covers little of its picture but is a real logo: it passes with a note instead of a refusal.
    let flat = false, thin = false;
    if (mean && opaque > 0.9 * (data.length / 4)) { let varied = 0; for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 128 && dist([data[i], data[i + 1], data[i + 2]], mean) > DIFF) varied++; flat = varied / opaque < MIN_VISIBLE_SHARE; thin = flat && varied >= Math.max(MIN_VISIBLE_PIXELS, data.length / 4 * MIN_THIN_SHARE) && visible >= enough; }
    return { opaque, visible, share, thin, invisible: !thin && (invisible || flat), empty: opaque < enough || (flat && !thin), mean };
  }
  // Best contrasting shared package ground for the logo's average colour.
  function suggestGround(mean, current) {
    const cur = hexRgb(current);
    const options = CANDIDATES.filter(([hex]) => !cur || dist(hexRgb(hex), cur) > 30);
    if (!mean) return options[0];
    return options.map(o => [o, ratio(mean, hexRgb(o[0]))]).sort((a, b) => b[1] - a[1])[0][0];
  }
  function isSmall(width, height) { return Number.isFinite(width) && Number.isFinite(height) && width > 0 && Math.max(width, height) < SMALL_SIDE; }

  const api = { measure, suggestGround, isSmall, MIN_VISIBLE_PIXELS, MIN_VISIBLE_SHARE, SMALL_SIDE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabVisibilityGuard = api;

  const doc = root.document;
  let lastKey = '', verdict = null, banner = null, running = 0;
  function printedLogo() {
    const s = typeof state !== 'undefined' ? state : root.state; // eslint-disable-line no-undef
    if (!s || typeof s.logo !== 'string' || !s.logo.startsWith('data:image')) return null;
    if (root.selectedPrintMode === 'unprinted') return null;
    return s;
  }
  function decode(url, side = 512) {
    return new Promise((resolve) => {
      const img = new root.Image();
      img.onload = () => {
        const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
        const c = doc.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, c.width, c.height);
        resolve({ data: x.getImageData(0, 0, c.width, c.height).data });
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  function sourceSize() {
    return new Promise((resolve) => {
      const f = typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : root.lastUploadedFile; // eslint-disable-line no-undef
      if (!f || !/^image\/(png|jpeg|webp|gif|bmp)$/.test(f.type || '') || typeof root.createImageBitmap !== 'function') return resolve(null);
      root.createImageBitmap(f).then(b => { const r = { w: b.width, h: b.height }; b.close?.(); resolve(r); }).catch(() => resolve(null));
    });
  }
  function ensureBanner() {
    if (banner) return banner;
    banner = doc.createElement('div'); banner.id = 'visibilityWarning'; banner.setAttribute('role', 'alert'); banner.hidden = true;
    // Uyarı, onay kartının (yoksa ana düğmenin) hemen üstünde durur.
    const actions = doc.getElementById('extractionApproval') || doc.querySelector('.simplePrimary') || doc.getElementById('next');
    if (actions?.parentNode) actions.parentNode.insertBefore(banner, actions); else doc.body.append(banner);
    return banner;
  }
  function setGround(hex) {
    const input = doc.getElementById('bgCustom');
    if (!input) return;
    input.value = hex;
    input.dispatchEvent(new root.Event('input', { bubbles: true }));
    input.dispatchEvent(new root.Event('change', { bubbles: true }));
  }
  // Logo bulunamadıysa onay düğmesi gizlenir (basınca hiçbir şey olmayan çıkmaz yol olmasın); yerine iki net eylem çıkar.
  function markNoLogo(on) {
    const body = doc.body; if (!body) return;
    if (body.classList.contains('hlNoLogo') !== on) body.classList.toggle('hlNoLogo', on);
    const line = doc.getElementById('status');
    if (on && line && ['Logo yüklendi.', root.HLI18n?.t?.('Logo yüklendi.')].includes(line.textContent.trim())) line.textContent = 'Logo bulunamadı.';
  }
  function show(v) {
    const b = ensureBanner();
    b.replaceChildren();
    markNoLogo(!!(v && v.invisible && v.empty));
    if (!v || (!v.invisible && !v.small && !v.thin)) { b.hidden = true; b.className = ''; return; }
    const p = doc.createElement('p');
    if (v.invisible) {
      b.className = 'visibilityBlock';
      p.textContent = v.empty
        ? 'Görselde basılacak bir logo bulunamadı. Lütfen logonuzun olduğu başka bir görsel yükleyin ya da WhatsApp’tan bize gönderin.'
        : 'Logonuz seçili ambalaj zemin rengiyle aynı renkte olduğu için ambalajda görünmüyor. Devam etmeden önce zemin rengini ya da logo rengini değiştirin.';
      b.append(p);
      if (v.empty) {
        const row = doc.createElement('div'); row.className = 'visibilityActions';
        const again = doc.createElement('button'); again.type = 'button'; again.id = 'noLogoUpload'; again.className = 'primary'; again.textContent = 'Başka görsel yükle';
        again.addEventListener('click', () => doc.getElementById('unifiedUpload')?.click());
        const send = doc.createElement('button'); send.type = 'button'; send.id = 'noLogoWhatsApp'; send.className = 'outline'; send.textContent = 'WhatsApp’tan gönderin, ekibimiz hazırlasın';
        send.addEventListener('click', () => doc.getElementById('contactWhatsApp')?.click());
        row.append(again, send); b.append(row);
      }
      if (!v.empty && v.suggest) {
        const fix = doc.createElement('button'); fix.type = 'button'; fix.className = 'primary'; fix.textContent = 'Zemini ' + v.suggest[1].toLocaleLowerCase('tr') + ' yap';
        fix.addEventListener('click', () => setGround(v.suggest[0]));
        b.append(fix);
      }
    } else if (!v.small) {
      b.className = 'visibilityNote';
      p.textContent = 'Logonuzda çok ince çizgiler var, baskıda kaybolabilir. Devam ederseniz tasarımı ekibimiz kontrol eder.';
      b.append(p);
    } else {
      b.className = 'visibilityNote';
      p.textContent = 'Yüklediğiniz görsel çok küçük (' + v.small.w + ' × ' + v.small.h + ' piksel). Baskıda bulanık çıkabilir; mümkünse logonuzun daha büyük bir dosyasını yükleyin. Devam ederseniz tasarımı ekibimiz kontrol eder.';
      const row = doc.createElement('div'); row.className = 'visibilityActions';
      const bigger = doc.createElement('button'); bigger.type = 'button'; bigger.id = 'smallLogoUpload'; bigger.className = 'outline'; bigger.textContent = 'Daha büyük dosya yükle';
      bigger.addEventListener('click', () => doc.getElementById('unifiedUpload')?.click());
      const send = doc.createElement('button'); send.type = 'button'; send.id = 'smallLogoSend'; send.className = 'outline'; send.textContent = 'Logomu gönder, ekibiniz hazırlasın';
      send.addEventListener('click', () => doc.getElementById('contactWhatsApp')?.click());
      row.append(bigger, send); b.append(p, row);
    }
    b.hidden = false;
  }
  async function check() {
    const s = printedLogo();
    if (!s) { verdict = null; lastKey = ''; show(null); return; }
    if (doc.getElementById('design')?.hidden) markNoLogo(false);
    const key = s.logo.length + ':' + s.logo.slice(-64) + '|' + s.bg + '|' + (s.recolorApplied ? s.color : '');
    if (key === lastKey) return;
    lastKey = key;
    const run = ++running;
    const [px, size] = await Promise.all([decode(s.logo), sourceSize()]);
    if (run !== running) return;
    if (!px) { verdict = null; show(null); return; }
    let m = measure(px.data, s.bg, s.recolorApplied ? s.color : null);
    // Küçültünce ince çizgiler silinir: "logo yok" demeden önce görsele büyük boyda bir kez daha bakılır.
    if (m.empty) {
      const large = await decode(s.logo, 2400);
      if (run !== running) return;
      const again = large && measure(large.data, s.bg, s.recolorApplied ? s.color : null);
      if (again && !again.empty && !again.invisible && again.visible >= large.data.length / 4 * MIN_THIN_SHARE) m = { ...again, thin: true };
    }
    verdict = { ...m, small: size && isSmall(size.w, size.h) ? size : null, suggest: m.invisible ? suggestGround(m.mean, s.bg) : null };
    show(verdict);
  }
  // Approval is refused while the logo cannot be seen; the warning explains why and how to fix it.
  function guard(event) {
    const t = event.target?.closest?.('#next,#approveInk');
    if (!t || !printedLogo() || !verdict?.invisible) return;
    if (doc.getElementById('design')?.hidden) return;
    event.preventDefault(); event.stopImmediatePropagation();
    show(verdict); banner?.querySelector('button')?.focus(); if (!banner?.querySelector('button')) { banner.tabIndex = -1; banner.focus(); }
  }
  // Some processing paths finish without refreshing the status line, which then keeps saying
  // "Görsel hazırlanıyor…" (also to screen readers) although the design is ready.
  const PREPARING = 'Görsel hazırlanıyor…';
  function refreshStaleStatus() {
    const s = typeof state !== 'undefined' ? state : root.state; // eslint-disable-line no-undef
    const line = doc.getElementById('status');
    if (!s || !line || line.textContent.trim() !== PREPARING || s.designProcessing) return;
    const session = typeof processingSession !== 'undefined' ? processingSession : root.processingSession; // eslint-disable-line no-undef
    if (session?.getState?.().status !== 'ready') return;
    const message = s.extractionApprovalRequired ? 'Ön yüzü kontrol edip onaylayın.' : 'Logo yüklendi.';
    line.textContent = message;
    const err = doc.getElementById('designError');
    if (err && err.textContent.trim() === PREPARING) { err.textContent = ''; err.hidden = true; }
  }
  function start() {
    doc.addEventListener('click', guard, true);
    root.setInterval(() => { check(); refreshStaleStatus(); }, 600);
    check();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})(typeof window !== 'undefined' ? window : globalThis);
