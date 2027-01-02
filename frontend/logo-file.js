/* Müşterinin seçtiği asıl dosya: türü ne olursa olsun tutulur ve yalnız müşteri talebini gönderince, talepten sonra ayrıca gider.
   Ekranda açılamayan dosyada müşteri fiyatla devam eder; logoyu pakete ekip yerleştirir. Sunucu dosya almıyorsa eski davranış sürer. */
(function (root) {
  'use strict';
  const MAX_BYTES = 20 * 1024 * 1024, MAX_TOTAL = 40 * 1024 * 1024, MAX_FILES = 5, PART = 1024 * 1024;
  const FILE_FAILURE = /^(?:Dosya en fazla 8 MB olmalı|Dosya boş veya 8 MB sınırını|Bu cihazda HEIC|Görsel boyutları bu cihaz|Bu dosyanın görsel içeriği|Bu dosya çözülemedi|Görsel okunamadı|Görsel dönüştürülemedi|JPEG (?:başlığı|dosyası|boyutu)|WebP dosyası|HEIF|Bu BMP|SVG |Geçerli bir SVG|Dosya türü|Yalnızca PNG|PDF )/;
  const sendable = file => !!file && file.size > 0 && file.size <= MAX_BYTES;
  function choose(files) { const out = []; let total = 0; for (const f of files) if (sendable(f) && !out.includes(f) && out.length < MAX_FILES && total + f.size <= MAX_TOTAL) { out.push(f); total += f.size; } return out; }
  const hex = buffer => Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, '0')).join('');
  // 1 MB'lık parçalar sırayla gider; kopan parça iki kez daha denenir.
  async function upload(requestId, file, slot, { fetcher = root.fetch, crypto = root.crypto, wait = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
    const sum = hex(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));
    for (let at = 0; at < file.size; at += PART) {
      for (let attempt = 0; ; attempt++) {
        const form = new FormData(), controller = new AbortController(), timer = setTimeout(() => controller.abort(), 60000);
        for (const [k, v] of Object.entries({ requestId, sira: slot, ad: String(file.name || 'logo').slice(-120), boyut: file.size, bas: at, ozet: sum })) form.append(k, String(v));
        form.append('parca', file.slice(at, at + PART), 'parca');
        let status = 0, done = false;
        try { const r = await fetcher('/api/logo', { method: 'POST', body: form, credentials: 'same-origin', cache: 'no-store', signal: controller.signal }); status = r.status; done = r.ok && (await r.json()).accepted === true; } catch { status = 0; } finally { clearTimeout(timer); }
        if (done) return true;
        if (status === 200) break;
        if (attempt >= 2 || (status && status < 500) || status === 507) return false;
        await wait(1000 * (attempt + 1));
      }
    }
    return false;
  }
  async function send(requestId, files, options) { let ok = files.length > 0; for (const [slot, file] of files.entries()) ok = await upload(requestId, file, slot, options) && ok; return ok; }
  const api = { MAX_BYTES, FILE_FAILURE, choose, upload, send };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  const doc = root.document; let enabled = false, picked = null;
  /* global state, lastUploadedFile, rearSponsorSource, isUnprinted, singlePagePdfLogo */
  api.setEnabled = value => { enabled = value === true; };
  api.files = function () {
    if (!enabled || (typeof isUnprinted === 'function' && isUnprinted())) return [];
    const own = typeof state !== 'undefined' && state && (state.logoDesign || state.textDesign);
    const front = own ? null : picked || (typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : null);
    const rear = typeof rearSponsorSource !== 'undefined' ? rearSponsorSource?.file : null, extra = side => (root.MultiLogo?.list?.(side) || []).map(a => a.file);
    const places = new Map([['Arka yüz ek logo - ', extra('rear')], ['Ek logo - ', extra('front')], ['Arka yüz - ', [rear]], ['', [front]]].flatMap(([place, files]) => files.map(f => [f, place])));
    const wanted = [front, rear, ...extra('front'), ...extra('rear')].filter(Boolean);
    // Ekip dosyanın yerini adından görür.
    const out = choose(wanted).map(f => places.get(f) ? new File([f], places.get(f) + f.name, { type: f.type }) : f);
    out.missing = wanted.length > out.length; // sığmayan dosya varsa WhatsApp yolu açık kalır
    return out;
  };
  // Açılamayan dosya: gönderilebiliyorsa müşteri takılmaz.
  api.holds = (file, error) => enabled && sendable(file) && error?.name !== 'PasswordException';
  // Arka yüz ve ek logo yalnız PNG, JPG, WebP ve SVG işler: ötekiler burada PNG olur; olamıyorsa null.
  api.toImage = async function (file, info) {
    if (['png', 'jpeg', 'webp', 'svg'].includes(info.type)) return file;
    if (info.type === 'pdf') return singlePagePdfLogo(file);
    const bitmap = await root.createImageBitmap(new Blob([file], { type: info.mime })).catch(() => null); if (!bitmap) return null;
    const canvas = doc.createElement('canvas'), scale = Math.min(1, 4096 / Math.max(bitmap.width, bitmap.height)); canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
    const blob = await new Promise(done => canvas.toBlob(done, 'image/png')); return blob && new File([blob], file.name + '.png', { type: 'image/png' });
  };
  api.held = raw => FILE_FAILURE.test(String(raw || '')) && enabled && sendable(picked);
  api.continueWithPrice = function () {
    const keep = picked, reset = doc.getElementById('reset');
    if (typeof reset?.onclick === 'function') reset.onclick();
    picked = keep;
    root.setTimeout(() => {
      const panel = doc.getElementById('personaNoLogo'); if (!panel) return;
      panel.hidden = false; panel.open = true; panel.scrollIntoView?.({ block: 'center' }); panel.querySelector('summary')?.focus({ preventScroll: true });
    }, 0);
  };
  doc.addEventListener('change', e => {
    const file = e.target.files?.[0]; if (!file) return;
    if (['unifiedUpload', 'photoUpload', 'upload'].includes(e.target.id)) picked = file;
  }, true);
  doc.addEventListener('click', e => {
    if (e.target.closest?.('#reset')) picked = null;
    else if (e.target.closest?.('#remove')) picked = null;
  }, true);
  // Her dosya seçilebilir. iPhone ve iPad'de liste kalır: fotoğrafı JPG'ye ancak böyle kendisi çevirir.
  const apple = /iP(?:hone|ad|od)/.test(root.navigator.userAgent) || (/Mac/.test(root.navigator.platform) && root.navigator.maxTouchPoints > 1);
  const EXTRA = ',application/pdf,application/postscript,application/illustrator,image/vnd.adobe.photoshop,image/tiff,.ai,.eps,.ps,.psd,.tif,.tiff,.cdr,.indd,.zip';
  function open() { if (enabled) for (const input of doc.querySelectorAll('#unifiedUpload,#rearSponsorUpload,.multiLogoPanel input[type=file]')) if (apple) { if (!input.accept.includes('.eps')) input.accept += EXTRA; } else input.removeAttribute('accept'); }
  const set = api.setEnabled; api.setEnabled = value => { set(value); open(); };
  root.HijyenLabLogoFiles = api;
})(typeof window !== 'undefined' ? window : globalThis);
