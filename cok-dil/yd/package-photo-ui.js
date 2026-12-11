/* Fotoğrafta logonun yerini seçme (11 Aralık 2026 kararı).
   - Müşteri fotoğrafta logonun çevresine bir kutu çizer; PackagePhoto yalnız bu alanı düz renklere ayırır.
   - Sonuç temiz değilse bozuk görüntü gösterilmez: logonun ekipçe hazırlanması için WhatsApp'a yönlendirilir.
   - Kamera fotoğrafı (EXIF) logo gibi yerleştirildiyse veya yerleştirilemediyse bu ekran kendiliğinden açılır.
   - Görsel yalnız bu cihazda işlenir; hiçbir yere gönderilmez. Köşeli teknik düzenleyici (brand-region-ui) kapalı kalır. */
(function (root) {
  'use strict';
  const doc = root.document, PP = root.PackagePhoto;
  if (!doc || !PP || typeof routeUploadedFile !== 'function') return;
  const t = s => (root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t(s) : s);
  const say = m => { if (typeof root.status === 'function') root.status(m); };
  const TEAM_MESSAGE = 'Merhaba, paket fotoğrafımdaki logonun temiz olarak hazırlanmasını istiyorum. Fotoğrafı bu mesaja ekliyorum.';
  const raster = file => !!file && !/\.(pdf|svg)$/i.test(file.name || '') && !/pdf|svg/i.test(file.type || '');

  const panel = doc.createElement('section'); panel.id = 'photoFrame'; panel.hidden = true;
  panel.innerHTML = '<h1>Logonuzun olduğu yeri seçin</h1>'
    + '<p class="subtitle">Fotoğrafta logonuzun ve marka yazılarınızın çevresine parmağınızla bir kutu çizin. Masa, el ve ambalaj kenarları dışarıda kalsın.</p>'
    + '<canvas id="photoFrameCanvas" width="900" height="600" aria-label="Logonun olduğu alanı seçmek için sürükleyin"></canvas>'
    + '<p id="photoFrameMessage" class="actionHelp" role="status"></p>'
    + '<button id="photoFramePreview" class="primary full" type="button" disabled>Seçtiğim alanı göster</button>'
    + '<div id="photoFrameResult" hidden><div class="brandRegionCompare"><div><h2>Seçtiğiniz alan</h2><img id="photoFrameSource" alt="Seçilen fotoğraf alanı"></div>'
    + '<div><h2>Ayrılan tasarım</h2><div class="transparentGrid"><img id="photoFrameExtracted" alt="Fotoğraftan ayrılan tasarım"></div></div></div>'
    + '<p class="notice light">Bu bir önizlemedir; baskı dosyası ekibimizce ayrıca temiz olarak hazırlanır. Tüm harfler ve parçalar duruyor mu kontrol edin.</p>'
    + '<button id="photoFrameApply" class="primary full" type="button">Bu tasarımı kullan →</button></div>'
    + '<div id="photoFrameTeam" class="notice light" hidden><p>Bu fotoğraftan logo temiz ayrılamadı. Logonuzu WhatsApp’tan gönderin; ekibimiz temiz olarak hazırlasın.</p>'
    + '<a id="photoFrameWhatsapp" class="primary full" target="_blank" rel="noopener">WhatsApp’tan gönder</a>'
    + '<p class="hint">İsterseniz alanı daraltıp yeniden deneyin.</p></div>'
    + '<button id="photoFrameCancel" class="back" type="button">← Vazgeç</button>';
  const design = doc.getElementById('design');
  if (!design || !design.parentNode) return;
  design.parentNode.insertBefore(panel, design);
  const $ = id => doc.getElementById(id), canvas = $('photoFrameCanvas'), ctx = canvas.getContext('2d');
  let source = null, rect = null, drag = null, result = null, busy = false, operation = 0;

  function placement() { const s = Math.min((canvas.width - 20) / source.width, (canvas.height - 20) / source.height); return { s, x: (canvas.width - source.width * s) / 2, y: (canvas.height - source.height * s) / 2 }; }
  function paint() {
    if (!source) return;
    const p = placement();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, p.x, p.y, source.width * p.s, source.height * p.s);
    if (!rect) return;
    const x = p.x + rect.x0 * source.width * p.s, y = p.y + rect.y0 * source.height * p.s, w = (rect.x1 - rect.x0) * source.width * p.s, h = (rect.y1 - rect.y0) * source.height * p.s;
    ctx.save(); ctx.fillStyle = 'rgba(11,34,134,.35)';
    ctx.fillRect(0, 0, canvas.width, y); ctx.fillRect(0, y + h, canvas.width, canvas.height - y - h); ctx.fillRect(0, y, x, h); ctx.fillRect(x + w, y, canvas.width - x - w, h);
    ctx.strokeStyle = '#d6007a'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h); ctx.restore();
  }
  function point(e) {
    const r = canvas.getBoundingClientRect(), p = placement();
    return { x: Math.max(0, Math.min(1, ((e.clientX - r.left) * canvas.width / r.width - p.x) / (source.width * p.s))), y: Math.max(0, Math.min(1, ((e.clientY - r.top) * canvas.height / r.height - p.y) / (source.height * p.s))) };
  }
  function invalidate() { operation++; result = null; $('photoFrameResult').hidden = true; $('photoFrameTeam').hidden = true; $('photoFramePreview').disabled = !rect || busy; }
  canvas.addEventListener('pointerdown', e => { if (!source || busy) return; drag = point(e); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = point(e);
    rect = { x0: Math.min(drag.x, p.x), y0: Math.min(drag.y, p.y), x1: Math.max(drag.x, p.x), y1: Math.max(drag.y, p.y) };
    if ((rect.x1 - rect.x0) * source.width < 24 || (rect.y1 - rect.y0) * source.height < 24) rect = null;
    invalidate(); paint();
  });
  const end = () => { if (!drag) return; drag = null; $('photoFrameMessage').textContent = t(rect ? 'Alan seçildi. “Seçtiğim alanı göster” düğmesine basın.' : 'Logonun çevresine daha büyük bir kutu çizin.'); };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

  // Seçilen alan en uzun kenarı 1200 piksel olacak şekilde okunur.
  function selectedPixels() {
    const sx = rect.x0 * source.width, sy = rect.y0 * source.height, sw = (rect.x1 - rect.x0) * source.width, sh = (rect.y1 - rect.y0) * source.height;
    const k = Math.min(1, 1200 / Math.max(sw, sh)), c = doc.createElement('canvas');
    c.width = Math.max(16, Math.round(sw * k)); c.height = Math.max(16, Math.round(sh * k));
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(source, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return { canvas: c, image: g.getImageData(0, 0, c.width, c.height), box: [sx, sy, sx + sw, sy + sh] };
  }
  function showTeam() {
    const help = root.HijyenLabContactHelp, link = $('photoFrameWhatsapp');
    if (help && typeof help.messageLink === 'function') { link.href = help.messageLink(TEAM_MESSAGE); link.hidden = false; } else link.hidden = true;
    $('photoFrameTeam').hidden = false; $('photoFrameMessage').textContent = '';
    track('ekip');
  }
  function track(outcome) { try { root.recordProcessingDiagnostic && root.recordProcessingDiagnostic('package-photo-frame', outcome); } catch { /* isteğe bağlı */ } }
  $('photoFramePreview').addEventListener('click', async () => {
    if (!rect || busy || !source) return;
    invalidate(); const op = operation; busy = true; $('photoFramePreview').disabled = true;
    $('photoFrameMessage').textContent = t('Seçtiğiniz alandaki renkler ayrılıyor…');
    try {
      await new Promise(r => (root.requestAnimationFrame || setTimeout)(r));
      const sel = selectedPixels(), r = PP.extract(sel.image.data, sel.image.width, sel.image.height);
      if (op !== operation) return;
      if (!r.ok) { showTeam(); return; }
      const pad = 8, b = r.box, layer = doc.createElement('canvas'), cut = doc.createElement('canvas');
      layer.width = r.width; layer.height = r.height; layer.getContext('2d').putImageData(new ImageData(r.data, r.width, r.height), 0, 0);
      cut.width = b[2] - b[0] + 2 * pad; cut.height = b[3] - b[1] + 2 * pad;
      cut.getContext('2d').drawImage(layer, b[0], b[1], b[2] - b[0], b[3] - b[1], pad, pad, b[2] - b[0], b[3] - b[1]);
      const blob = await new Promise(res => cut.toBlob(res, 'image/png'));
      if (op !== operation) return;
      if (!blob) { showTeam(); return; }
      result = { file: new File([blob], 'fotograftan-ayrilan-logo.png', { type: 'image/png' }), inks: r.inks, box: sel.box };
      $('photoFrameSource').src = sel.canvas.toDataURL('image/jpeg', 0.9); $('photoFrameExtracted').src = cut.toDataURL('image/png');
      $('photoFrameResult').hidden = false;
      $('photoFrameMessage').textContent = t('Tasarım fotoğraftan ayrıldı. Kaynakla karşılaştırın.');
      track('ayrildi');
    } catch { if (op === operation) showTeam(); }
    finally { if (op === operation) { busy = false; $('photoFramePreview').disabled = !rect; } }
  });
  // İşlem kaydı: teknik inceleme bu tasarımın kullanıcı seçimiyle ve hangi adımlarla üretildiğini görür.
  function recordFrame(inks, box) {
    const session = root.processingSession, identity = session && session.getState().source;
    if (!identity || !identity.sha256 || typeof stageProcessingResult !== 'function') { state.processingResult = null; return; }
    const token = session.begin(identity);
    processingContext = { token, pending: null, produced: true };
    recordDecodedFrame(source, 'browser-decoded');
    stageProcessingResult('package-photo-frame', 'v1', box, {
      maskBasis: 'Light-normalized user rectangle; CIEDE2000 assignment to at most three detected flat inks on a light ground.',
      transforms: ['browser-decode', 'user-selected-rectangle', 'light-normalization', 'ink-detection', 'ciede2000-ink-assignment', 'majority-filter', 'alpha-crop-plus-padding', 'aspect-safe-fit'],
      limitations: ['User-selected region only.', 'Flat inks on a light ground; gradients and photographs are refused.', 'Preview, not print artwork.'],
      extra: { inks, contentReviewRequired: true }
    });
    finalizeProcessingResult();
  }
  $('photoFrameApply').addEventListener('click', async () => {
    if (!result || busy) return;
    const chosen = result, op = operation, data = sourceData, expected = loading + 1; busy = true; $('photoFrameApply').disabled = true;
    try {
      await logoFileHandler({ target: { files: [chosen.file], value: '' } });
      if (op !== operation || loading !== expected) return;
      if (typeof applySourceGroundScope === 'function') applySourceGroundScope('selected-brand-region');
      Object.assign(state, { bg: '#ffffff', bgPantone: '', bgDecisionPending: false, extractionApproximate: true, extractionSourceLimited: false, extractionApprovalRequired: true, designBlocked: false,
        screenCropApplied: false, screenSelectionRequired: false, technicalFrameProposed: false, logoName: 'Fotoğraftan ayrılan logo (önizleme)', sourcePhoto: data });
      recordFrame(chosen.inks, chosen.box);
      close(); if (typeof invalidateQuote === 'function') invalidateQuote(); refresh(); go(1);
      say(t('Fotoğraftan ayrılan logo ambalajda. Tüm harfleri ve parçaları kontrol edip onaylayın.'));
      track('kullanildi');
    } finally { busy = false; $('photoFrameApply').disabled = false; }
  });
  let sourceData = null;
  function close() { operation++; panel.hidden = true; drag = null; doc.body.classList.remove('photoFrameOpen'); }
  $('photoFrameCancel').addEventListener('click', () => { close(); go(1); });
  const HIDE = ['uploadStart', 'design', 'pricing', 'summary', 'pdfPicker', 'photoEditor', 'brandRegionPanel'];
  const hideOthers = () => { for (const id of HIDE) { const el = $(id); if (el) el.hidden = true; } };
  // Yükleme bittikten sonra gelen "tasarım adımı" çağrıları açık seçimi kapatmaz; başka adıma geçiş kapatır.
  const beforeGo = go; go = function (n) { const out = beforeGo(n); if (!panel.hidden) { if (n === 1) hideOthers(); else close(); } return out; };

  async function open(options = {}) {
    const file = typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : null;
    if (!raster(file)) { say(t('Önce bir fotoğraf yükleyin.')); return false; }
    const op = ++operation;
    try {
      const bitmap = await createImageBitmap(file);
      if (op !== operation) { bitmap.close && bitmap.close(); return false; }
      const k = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height)), c = doc.createElement('canvas');
      c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k); c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height);
      bitmap.close && bitmap.close();
      source = c; sourceData = c.toDataURL('image/jpeg', 0.85); rect = null; result = null; busy = false;
      canvas.height = Math.max(400, Math.min(1400, Math.round(900 * c.height / c.width)));
      invalidate();
      hideOthers();
      panel.hidden = false; doc.body.classList.add('photoFrameOpen');
      $('photoFrameMessage').textContent = t(options.auto ? 'Bu bir fotoğraf. Logonuzun çevresine parmağınızla bir kutu çizin.' : 'Logonun çevresine parmağınızla veya fareyle bir kutu çizin.');
      paint(); root.scrollTo && root.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    } catch { say(t('Fotoğraf açılamadı. PNG veya JPG olarak yeniden yükleyin.')); return false; }
  }

  // "Yerleştirilemedi" ekranına ve tasarım adımına tek giriş.
  const recovery = $('referenceRecovery'), start = $('recoveryStart');
  if (recovery && start) {
    const b = doc.createElement('button'); b.type = 'button'; b.id = 'recoveryFrame'; b.className = 'primary full'; b.textContent = 'Fotoğrafta logonun yerini seçin';
    b.addEventListener('click', () => open()); start.parentNode.insertBefore(b, start);
  }

  // Kamera fotoğrafı logo sanıldıysa ya da yerleştirilemediyse çerçeveleme kendiliğinden açılır.
  // Görsel yerleştirilir yerleştirilmez (routeImageCandidate sonu) bakılır; arka plandaki ek öneri hesabı beklenmez.
  let seq = 0, cameraSeq = -1;
  const framingNeeded = () => {
    if (typeof isUnprinted === 'function' && isUnprinted()) return false;
    if (state.designBlocked || state.quoteSource === 'source-reference') return true;
    const ctx = typeof processingContext !== 'undefined' ? processingContext : null, live = root.processingSession && root.processingSession.getState();
    const method = (ctx && ctx.pending && ctx.pending.method) || (live && live.result && live.result.method) || 'native-logo';
    return !!state.logo && !state.photoLayout && method === 'native-logo';
  };
  let opened = -1;
  const maybeOpen = async mine => { if (mine === cameraSeq && mine === seq && opened !== mine && framingNeeded()) { opened = mine; await open({ auto: true }); } };
  if (typeof routeImageCandidate === 'function') {
    const beforeCandidate = routeImageCandidate;
    routeImageCandidate = async function (...args) { const mine = seq, out = await beforeCandidate.apply(this, args); await maybeOpen(mine); return out; };
  }
  const beforeRoute = routeUploadedFile;
  routeUploadedFile = async function (file, mode = 'auto', ...rest) {
    const mine = ++seq;
    if (file && mode === 'auto' && /jpe?g/i.test((file.type || '') + (file.name || ''))) {
      try { if (PP.cameraPhoto(new Uint8Array(await file.slice(0, 262144).arrayBuffer()))) cameraSeq = mine; } catch { /* EXIF okunamazsa olağan akış */ }
    }
    const out = await beforeRoute.call(this, file, mode, ...rest);
    await maybeOpen(mine);
    return out;
  };
  root.PackagePhotoUI = Object.freeze({ open, framingNeeded });
})(typeof window !== 'undefined' ? window : globalThis);
