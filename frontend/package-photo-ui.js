/* Fotoğraftaki logonun çerçevelenmesi (11 Aralık 2026; 14 Aralık 2026'da yenilendi).
   - Yüklenen görsel fotoğrafsa (kamera EXIF'i olan JPEG ya da uygulamanın fotoğraf diye ayırdığı görsel) köşeleri
     sürüklenebilen çerçeve açılır. Fotoğrafta paket kesin bulunursa (photo-package.js) çerçeve paketteki logonun çevresinde,
     bulunamazsa ortada başlar; müşteri her zaman değiştirebilir ve kendisi onaylar.
   - Paket renkliyse ambalaj zemini o renkte açılır; paket beyazsa ya da bulunamadıysa zemin değişmez.
   - Çerçevenin içi PhotoInkSeparation ile düz renklere ayrılır (yapay zekâ, OCR, dış servis yok; belirlenimli).
   - Ayrılan logo "Logonuz böyle mi görünüyor?" ekranında gösterilir; "Evet" denince temiz logo dosyası gibi olağan
     yoldan (routeUploadedFile 'logo') ambalaja, baskı rengi sayımına ve fiyata gider.
   - Sonuç güvenilir değilse (3'ten çok renk, çok az/çok fazla mürekkep, bulanıklık) fiyat gösterilmez; tasarımcıya
     (WhatsApp) yönlendirilir. Yanlış logo sessizce gösterilmez.
   - Temiz PNG/JPG/PDF logo dosyaları bu ekrana hiç uğramaz.
   - Görsel yalnız bu cihazda işlenir; hiçbir yere gönderilmez. */
(function (root) {
  'use strict';
  const doc = root.document, PP = root.PackagePhoto, F = root.PhotoFrame;
  if (!doc || !PP || !(root.PhotoInkSeparation || root.HijyenLabLater) || !F || typeof routeUploadedFile !== 'function') return;
  const t = s => (root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t(s) : s);
  const say = m => { if (typeof root.status === 'function') root.status(m); };
  const TEAM_MESSAGE = 'Merhaba, paket fotoğrafımdaki logonun temiz olarak hazırlanmasını istiyorum. Fotoğrafı bu mesaja ekliyorum.';
  const raster = file => !!file && !/\.(pdf|svg)$/i.test(file.name || '') && !/pdf|svg/i.test(file.type || '');
  const CORNERS = [['nw', 'Sol üst köşe'], ['ne', 'Sağ üst köşe'], ['sw', 'Sol alt köşe'], ['se', 'Sağ alt köşe']];

  const panel = doc.createElement('section'); panel.id = 'photoFrame'; panel.hidden = true;
  panel.innerHTML = '<div id="photoFrameStep"><h1>Logonuz bu çerçevenin içinde mi?</h1>'
    + '<p class="subtitle">Köşeleri sürükleyerek çerçeveyi yalnız logonuzun etrafına getirin. Adres, telefon gibi yazıları dışarıda bırakın.</p>'
    + '<div id="photoFrameStage" class="photoFrameStage"><canvas id="photoFrameCanvas" width="900" height="600" aria-hidden="true"></canvas>'
    + '<div id="photoFrameBox" class="photoFrameBox" tabindex="0" role="group" aria-label="Logo çerçevesi. Ok tuşlarıyla taşıyın."></div>'
    + CORNERS.map(([c, label]) => '<button type="button" class="photoFrameHandle" data-corner="' + c + '" aria-label="' + label + '"></button>').join('')
    + '</div>'
    + '<p id="photoFrameMessage" class="actionHelp" role="status"></p>'
    + '<div class="photoFrameActions"><button id="photoFrameRotate" class="outline" type="button">↻ Döndür</button>'
    + '<button id="photoFrameContinue" class="primary" type="button">Evet, devam et</button></div>'
    + '<a id="photoFrameDesigner" class="photoFrameDesigner" target="_blank" rel="noopener">Fotoğraf net değil — tasarımcımız hazırlasın</a></div>'
    + '<div id="photoFrameResult" hidden><h1>Logonuz böyle mi görünüyor?</h1>'
    + '<p class="subtitle">Tüm harfler ve parçalar duruyor mu kontrol edin. Bu bir önizlemedir; baskı dosyası ekibimizce ayrıca hazırlanır.</p>'
    + '<p id="photoFrameWarning" class="actionHelp" role="status" hidden></p>'
    + '<div class="transparentGrid photoFrameResultImage"><img id="photoFrameExtracted" alt="Fotoğraftan ayrılan logo"></div>'
    + '<div class="photoFrameActions photoFrameResultActions"><button id="photoFrameTurn" class="outline" type="button">↻ Döndür</button><button id="photoFrameAdjust" class="outline" type="button">Çerçeveyi düzelt</button>'
    + '<button id="photoFrameApply" class="primary" type="button">Evet</button></div>'
    + '<a id="photoFrameDesigner2" class="photoFrameDesigner" target="_blank" rel="noopener">Fotoğraf net değil — tasarımcımız hazırlasın</a></div>'
    + '<div id="photoFrameTeam" hidden><h1>Logonuzu tasarımcımız hazırlasın</h1>'
    + '<p class="subtitle">Bu fotoğraftan logonuzu güvenle ayıramadık. Yanlış bir görünüm ve fiyat göstermemek için logonuzu tasarımcımız hazırlasın.</p>'
    + '<a id="photoFrameWhatsapp" class="primary full" target="_blank" rel="noopener">WhatsApp’tan gönder</a>'
    + '<button id="photoFrameRetry" class="outline full" type="button">Çerçeveyi düzelt</button></div>'
    + '<button id="photoFrameCancel" class="back" type="button">← Vazgeç</button>';
  const design = doc.getElementById('design');
  if (!design || !design.parentNode) return;
  design.parentNode.insertBefore(panel, design);
  const $ = id => doc.getElementById(id), canvas = $('photoFrameCanvas'), ctx = canvas.getContext('2d'), stage = $('photoFrameStage'), box = $('photoFrameBox');
  const handles = Array.from(panel.querySelectorAll('.photoFrameHandle'));
  let source = null, pack = null, rect = null, drag = null, result = null, busy = false, operation = 0, photoFile = null, applying = false, packStale = false;
  const owned = new WeakSet();   // çerçeve ekranına alınan fotoğraflar

  const { DEFAULT_RECT, moveCorner, moveRect, rotateRect, turnShift } = F;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function paint() {
    if (!source) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    if (!rect) return;
    const W = canvas.width, H = canvas.height, x = rect.x0 * W, y = rect.y0 * H, w = (rect.x1 - rect.x0) * W, h = (rect.y1 - rect.y0) * H;
    ctx.save(); ctx.fillStyle = 'rgba(8,16,48,.55)';
    ctx.fillRect(0, 0, W, y); ctx.fillRect(0, y + h, W, H - y - h); ctx.fillRect(0, y, x, h); ctx.fillRect(x + w, y, W - x - w, h);
    ctx.restore();
    const pct = v => (v * 100).toFixed(3) + '%';
    Object.assign(box.style, { left: pct(rect.x0), top: pct(rect.y0), width: pct(rect.x1 - rect.x0), height: pct(rect.y1 - rect.y0) });
    for (const el of handles) { const c = el.dataset.corner; el.style.left = pct(c.includes('w') ? rect.x0 : rect.x1); el.style.top = pct(c.includes('n') ? rect.y0 : rect.y1); }
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) };
  }
  // Fotoğraftaki paket: yeri, zemin rengi ve logonun çevresi. Emin olunamazsa null (çerçeve ortada başlar).
  function findPackage() {
    try {
      const k = Math.min(1, 840 / Math.max(source.width, source.height)), c = doc.createElement('canvas');
      c.width = Math.max(1, Math.round(source.width * k)); c.height = Math.max(1, Math.round(source.height * k));
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(source, 0, 0, c.width, c.height);
      return root.PhotoPackage ? root.PhotoPackage.detect(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height) : null;
    } catch { return null; }
  }
  function changed() { operation++; result = null; paint(); }
  for (const el of handles) {
    el.addEventListener('pointerdown', e => { if (!source || busy) return; e.preventDefault(); e.stopPropagation(); drag = { corner: el.dataset.corner }; if (el.setPointerCapture) el.setPointerCapture(e.pointerId); });
    el.addEventListener('keydown', e => {
      const d = F.keyStep(e.key, e.shiftKey);
      if (!d || !rect || busy) return;
      e.preventDefault();
      const c = el.dataset.corner, x = (c.includes('w') ? rect.x0 : rect.x1) + d[0], y = (c.includes('n') ? rect.y0 : rect.y1) + d[1];
      rect = moveCorner(rect, c, x, y); changed();
    });
  }
  // Dokunmada çerçeve yalnız köşelerinden değişir; fotoğrafa değen parmak sayfayı kaydırır, çerçeveyi bozmaz.
  const swipe = e => e.pointerType !== 'mouse';
  box.addEventListener('pointerdown', e => { if (!source || busy || !rect || swipe(e)) return; e.preventDefault(); const p = point(e); drag = { move: true, from: p, start: rect }; if (box.setPointerCapture) box.setPointerCapture(e.pointerId); });
  box.addEventListener('keydown', e => {
    const d = F.keyStep(e.key, e.shiftKey);
    if (!d || !rect || busy) return;
    e.preventDefault(); rect = moveRect(rect, d[0], d[1]); changed();
  });
  // Çerçevenin dışında sürükleme: yeni bir çerçeve çizer (fareyle hızlı seçim).
  canvas.addEventListener('pointerdown', e => { if (!source || busy || swipe(e)) return; e.preventDefault(); const p = point(e); drag = { draw: p }; if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); });
  const onMove = e => {
    if (!drag) return;
    const p = point(e);
    if (drag.corner) rect = moveCorner(rect, drag.corner, p.x, p.y);
    else if (drag.move) rect = moveRect(drag.start, p.x - drag.from.x, p.y - drag.from.y);
    else if (drag.draw && F.fromPoints(drag.draw, p)) rect = F.fromPoints(drag.draw, p);
    else return;
    changed();
  };
  const end = () => { drag = null; };
  for (const el of [canvas, box, ...handles]) { el.addEventListener('pointermove', onMove); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); }

  function layout() {
    const long = 1000, k = long / Math.max(source.width, source.height);
    canvas.width = Math.max(1, Math.round(source.width * k)); canvas.height = Math.max(1, Math.round(source.height * k));
    fit();
  }
  // Sahne, fotoğrafın en-boy oranıyla genişliğe ve ekran yüksekliğinin %62'sine sığar (bozulmadan).
  function fit() {
    if (!source) return;
    const availW = Math.max(200, (stage.parentNode && stage.parentNode.clientWidth) || 360), availH = Math.max(240, (root.innerHeight || 800) * 0.62);
    const s = Math.min(availW / source.width, availH / source.height);
    stage.style.width = Math.round(source.width * s) + 'px'; stage.style.height = Math.round(source.height * s) + 'px';
  }
  if (root.addEventListener) root.addEventListener('resize', () => { if (!panel.hidden) fit(); });
  // Çeyrek tur (saat yönünde).
  function turned(from) {
    const c = doc.createElement('canvas'); c.width = from.height; c.height = from.width;
    const g = c.getContext('2d'); g.translate(c.width, 0); g.rotate(Math.PI / 2); g.drawImage(from, 0, 0);
    return c;
  }
  $('photoFrameRotate').addEventListener('click', () => {
    if (!source || busy) return;
    source = turned(source); rect = rotateRect(rect || DEFAULT_RECT); pack = findPackage(); layout(); changed();
    track('dondur');
  });
  // Ayrılan logo ekranında: logo yeniden ayrılmaz, olduğu gibi döner. Fotoğraf da birlikte döner; "Çerçeveyi düzelt"
  // denirse yön korunur (paketin yeri o zaman yeniden bulunur).
  $('photoFrameTurn').addEventListener('click', () => {
    if (!result || !source || busy) return;
    const cut = turned(result.cut), p = result.pattern;
    result = { ...result, cut, file: null, pattern: p && { ...p, turns: ((p.turns || 0) + 1) % 4, sourceWidth: cut.width, sourceHeight: cut.height } };
    source = turned(source); rect = rotateRect(rect); packStale = true;
    $('photoFrameExtracted').src = cut.toDataURL('image/png');
    track('sonucu-dondur');
  });

  // Ayırma, eğik/kavisli çekimi düzelttiyse parçaların yeri değişmiştir.
  const straightened = q => !!q && !!(q.skew?.applied || q.perspective?.applied || q.cylinder?.applied || q.frame?.turned || q.lines);
  // Çerçeve kesiti: en uzun kenarı en çok 1200 piksel. Küçük logoda harf arası birkaç pikseldir ve ayırma sırasında kapanır;
  // kesit en uzun kenarı 900 piksel olacak kadar (en çok 4 kat) yumuşak büyütülür.
  function selectedPixels() {
    const { sx, sy, sw, sh } = F.pixelBox(rect, source.width, source.height);
    const side = Math.max(sw, sh), k = side > 1200 ? 1200 / side : Math.min(4, Math.max(1, 900 / side)), c = doc.createElement('canvas');
    c.width = Math.max(8, Math.round(sw * k)); c.height = Math.max(8, Math.round(sh * k));
    const g = c.getContext('2d', { willReadFrequently: true }); if (k > 1) g.imageSmoothingQuality = 'high'; g.drawImage(source, sx, sy, sw, sh, 0, 0, c.width, c.height);
    const image = g.getImageData(0, 0, c.width, c.height);
    // Çerçeveye giren masa/arka plan paketin rengine boyanır: masa zemin, paket mürekkep sanılmaz.
    const inPack = !!pack && root.PhotoPackage.isolate(image.data, c.width, c.height, rect, pack);
    return { image, inPack, box: [sx, sy, sx + sw, sy + sh] };
  }
  // Ayrılan logo: mürekkep kutusu + kenar payı. Açık (beyaz) mürekkep varsa fotoğraftaki zemin rengi logonun
  // zemin plakası olur; beyaz ambalajda beyaz yazı kaybolmaz.
  // Zemin deseni olsa da kesit logo kutusudur: logo olağan boyunda yerleşir, desen ayrıca bütün zemine döşenir;
  // paket zemini onaylanan ürün bölgesinin renginden gelir (sourcePackageGroundEvidence).
  const cutBox = r => r.box;
  function logoCanvas(r) {
    const b = cutBox(r), pad = Math.max(8, Math.round(0.04 * Math.max(b[2] - b[0], b[3] - b[1])));
    const layer = doc.createElement('canvas'), cut = doc.createElement('canvas');
    layer.width = r.width; layer.height = r.height; layer.getContext('2d').putImageData(new ImageData(r.data, r.width, r.height), 0, 0);
    cut.width = b[2] - b[0] + 2 * pad; cut.height = b[3] - b[1] + 2 * pad;
    const g = cut.getContext('2d');
    // Zemin deseni varsa plaka yoktur: paket zemini zaten o renktir ve plaka logonun çevresindeki deseni örterdi.
    if (r.ground && !r.pattern) { g.fillStyle = r.ground; g.fillRect(0, 0, cut.width, cut.height); }
    g.drawImage(layer, b[0], b[1], b[2] - b[0], b[3] - b[1], pad, pad, b[2] - b[0], b[3] - b[1]);
    return cut;
  }
  const logoFile = blob => new File([blob], 'fotograftan-ayrilan-logo.png', { type: 'image/png' });
  function designerLinks() {
    const help = root.HijyenLabContactHelp;
    for (const id of ['photoFrameDesigner', 'photoFrameDesigner2', 'photoFrameWhatsapp']) {
      const link = $(id);
      if (help && typeof help.messageLink === 'function') { link.href = help.messageLink(t(TEAM_MESSAGE)); link.hidden = false; } else link.hidden = true;
    }
  }
  function view(name) {
    $('photoFrameStep').hidden = name !== 'frame'; $('photoFrameResult').hidden = name !== 'result'; $('photoFrameTeam').hidden = name !== 'team';
    if (panel.scrollIntoView) panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function track(outcome) { try { if (root.recordProcessingDiagnostic) root.recordProcessingDiagnostic('package-photo-frame', outcome); } catch { /* isteğe bağlı */ } }
  for (const id of ['photoFrameDesigner', 'photoFrameDesigner2', 'photoFrameWhatsapp']) $(id).addEventListener('click', () => track('tasarimci'));

  // Ayırma ayrı iş parçacığında yapılır; 5 saniyede bitmezse null döner ve "tasarımcımız hazırlasın" ekranı açılır.
  // Worker açılamayan tarayıcıda aynı hesap sayfada yapılır.
  const SEPARATE_LIMIT_MS = 5000;
  function separate(image) {
    const here = () => root.PhotoInkSeparation.separate(image.data, image.width, image.height, { smooth: true });
    if (typeof root.Worker !== 'function') return here();
    return new Promise((resolve, reject) => {
      let worker, timer;
      const done = (fn, value) => { clearTimeout(timer); try { worker?.terminate(); } catch { /* kapanmış */ } fn(value); };
      const fallback = () => { try { done(resolve, here()); } catch (error) { done(reject, error); } };
      try { worker = new root.Worker('photo-ink-worker.js'); } catch { fallback(); return; }
      worker.onmessage = e => done(resolve, e.data); worker.onerror = fallback;
      timer = setTimeout(() => done(resolve, null), SEPARATE_LIMIT_MS);
      worker.postMessage({ data: image.data, width: image.width, height: image.height, options: { smooth: true } });
    });
  }
  $('photoFrameContinue').addEventListener('click', async () => {
    if (!rect || busy || !source) return;
    operation++; const op = operation; busy = true; $('photoFrameContinue').disabled = true;
    $('photoFrameMessage').textContent = t('Çerçevedeki renkler ayrılıyor…');
    try {
      await new Promise(r => (root.requestAnimationFrame || setTimeout)(r));
      const sel = selectedPixels(), K = root.PhotoPackage; let r = await separate(sel.image);
      if (op !== operation) return;
      // Zemin sayılan renk paketin rengi değilse o, logonun kendi kutusudur: çevresine paket rengi eklenip yeniden ayrılır.
      const boxed = sel.inPack && !!r && r.ok && K.foreignGround(r.ground, pack);
      if (boxed) {
        const image = K.padded(sel.image.data, sel.image.width, sel.image.height, pack), again = await separate(image);
        if (op !== operation) return;
        if (again && again.ok && again.reliable && !again.ground) { r = again; sel.image = image; }
      }
      if (!r) { result = null; track('sure-asimi'); view('team'); return; }
      if (!r.ok || !r.reliable) { result = null; track('guvenilmez:' + (r.reasons || [r.reason]).join(',')); view('team'); return; }
      // Renkli pakette plaka ve ambalaj zemini aynı renktir: paketin fotoğrafta ölçülen rengi (canlandırılmaz).
      if (!boxed && r.ground && sel.inPack && pack.colored) r = { ...r, ground: pack.color };
      const cut = logoCanvas(r), blob = await new Promise(res => cut.toBlob(res, 'image/png'));
      if (op !== operation) return;
      if (!blob) { view('team'); return; }
      // Zemin deseni (tram kafesi) kesit koordinatından logo dosyasının koordinatına taşınır (logoCanvas ile aynı pay).
      const pb = cutBox(r), pad = Math.max(8, Math.round(0.04 * Math.max(pb[2] - pb[0], pb[3] - pb[1])));
      const pattern = r.pattern ? { ...r.pattern, origin: [r.pattern.origin[0] - pb[0] + pad, r.pattern.origin[1] - pb[1] + pad], sourceWidth: cut.width, sourceHeight: cut.height } : null;
      result = { cut, file: logoFile(blob), inks: r.inks, ground: r.ground, box: sel.box, quality: r.quality, pattern, packageGround: (!boxed && r.ground) || (sel.inPack && pack.colored ? pack.color : null) };
      const warning = !K ? '' : K.missingInk(sel.image.data, sel.image.width, sel.image.height, r.data, r.width, r.height, straightened(r.quality))
        ? 'Logonuzdaki bazı yazılar eksik kalmış olabilir. Eksik varsa “Çerçeveyi düzelt” ile çerçeveyi yalnız logonuzun etrafına getirin.'
        : !sel.inPack && K.boxedGround(r.data, r.width, r.height, r.box, r.inks) ? 'Paketin rengi logo sanılmış olabilir. Yalnız logonuzu istiyorsanız “Çerçeveyi düzelt” ile çerçeveyi daraltın.' : '';
      $('photoFrameWarning').textContent = warning ? t(warning) : ''; $('photoFrameWarning').hidden = !warning;
      $('photoFrameExtracted').src = cut.toDataURL('image/png');
      view('result'); track('ayrildi');
    } catch { if (op === operation) view('team'); }
    finally { if (op === operation) { busy = false; $('photoFrameContinue').disabled = false; $('photoFrameMessage').textContent = ''; } }
  });
  const backToFrame = () => { if (busy) return; operation++; result = null; if (packStale) { pack = findPackage(); packStale = false; } view('frame'); layout(); paint(); };
  $('photoFrameAdjust').addEventListener('click', backToFrame);
  $('photoFrameRetry').addEventListener('click', backToFrame);

  // "Evet": ayrılan logo, temiz logo dosyası gibi olağan yoldan işlenir (baskı rengi sayımı, ambalaj, fiyat).
  $('photoFrameApply').addEventListener('click', async () => {
    if (!result || busy) return;
    const chosen = result; busy = true; $('photoFrameApply').disabled = true;
    try {
      if (!chosen.file) {   // döndürüldü
        const op = operation, blob = await new Promise(res => chosen.cut.toBlob(res, 'image/png'));
        if (op !== operation) return;
        if (!blob) { view('team'); return; }
        chosen.file = logoFile(blob);
      }
      close();
      applying = true;
      try { await routeUploadedFile(chosen.file, 'logo'); } finally { applying = false; }
      if (typeof state !== 'undefined' && state.logo && !state.designBlocked) {
        state.logoName = t('Fotoğraftan ayrılan logo');
        state.groundPattern = chosen.pattern && typeof logoImg !== 'undefined' && logoImg ? { ...chosen.pattern, logo: logoImg } : null;
        // Açık (beyaz) mürekkep renkli zeminde: zemin, müşterinin çerçeveleyip onayladığı ürün bölgesinin rengidir ve
        // ambalaj zemini olarak önerilir (incelenmiş ürün bölgesi kanıtı). Küçültülmüş görselin renk ölçümüne bırakılmaz.
        const source = root.processingSession?.getState?.().source?.sha256 || null, det = state.bgDetection?.color;
        const near = (a, b) => /^#[0-9a-f]{6}$/i.test(a || '') && /^#[0-9a-f]{6}$/i.test(b || '') && Math.hypot(...[1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16))) <= 24;
        // Fotoğraftaki paket renkliyse logo koyu olsa da zemin o renktir; beyaz pakette zemin beyaz kalır.
        const ground = chosen.packageGround;
        state.sourcePackageGroundEvidence = ground && source ? { sourceIdentity: source, scope: 'package', reviewed: true, basis: 'product-region', color: near(det, ground) ? det : ground } : null;
        if (state.sourcePackageGroundEvidence && typeof applySourceGroundScope === 'function') applySourceGroundScope('native-artwork');
        try { if (root.recordProcessingDiagnostic) root.recordProcessingDiagnostic('package-photo-frame-source', JSON.stringify({ box: chosen.box, inks: chosen.inks, ground: chosen.ground, quality: chosen.quality })); } catch { /* isteğe bağlı */ }
        if (typeof refresh === 'function') refresh();
        say(t('Fotoğraftan ayrılan logo ambalajda. Tüm harfleri ve parçaları kontrol edip onaylayın.'));
      }
      track('kullanildi');
    } finally { busy = false; $('photoFrameApply').disabled = false; }
  });
  function close() { operation++; panel.hidden = true; drag = null; doc.body.classList.remove('photoFrameOpen'); }
  $('photoFrameCancel').addEventListener('click', () => { close(); go(1); });
  const HIDE = ['uploadStart', 'design', 'pricing', 'summary', 'pdfPicker', 'photoEditor', 'brandRegionPanel'];
  const hideOthers = () => { for (const id of HIDE) { const el = $(id); if (el) el.hidden = true; } };
  // Yükleme bittikten sonra gelen "tasarım adımı" çağrıları açık çerçeveyi kapatmaz; başka adıma geçiş kapatır.
  const beforeGo = go; go = function (n) { const out = beforeGo(n); if (!panel.hidden) { if (n === 1) hideOthers(); else close(); } return out; };

  async function open(options = {}) {
    const file = photoFile || (typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : null);
    if (!raster(file)) { say(t('Önce bir fotoğraf yükleyin.')); return false; }
    const op = ++operation;
    try {
      // Tarayıcı EXIF yönünü uygular (telefon fotoğrafı dik görünür).
      const bitmap = await createImageBitmap(file);
      if (op !== operation) { if (bitmap.close) bitmap.close(); return false; }
      const k = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height)), c = doc.createElement('canvas');
      c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k); c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height);
      if (bitmap.close) bitmap.close();
      source = c; pack = findPackage(); packStale = false; rect = { ...(options.rect || pack?.rect || DEFAULT_RECT) }; result = null; busy = false; drag = null;
      layout(); designerLinks();
      hideOthers();
      panel.hidden = false; doc.body.classList.add('photoFrameOpen'); view('frame');
      $('photoFrameContinue').disabled = false; $('photoFrameMessage').textContent = '';
      fit(); paint();
      track(options.auto ? 'acildi-otomatik' : 'acildi');
      return true;
    } catch { say(t('Fotoğraf açılamadı. PNG veya JPG olarak yeniden yükleyin.')); return false; }
  }

  // "Yerleştirilemedi" ekranına ve tasarım adımına tek giriş.
  const recovery = $('referenceRecovery'), start = $('recoveryStart');
  if (recovery && start) {
    const b = doc.createElement('button'); b.type = 'button'; b.id = 'recoveryFrame'; b.className = 'primary full'; b.textContent = 'Fotoğrafta logonun yerini seçin';
    b.addEventListener('click', () => open()); start.parentNode.insertBefore(b, start);
  }

  // Fotoğraf ayrımı:
  // 1) Kamera fotoğrafı (JPEG içinde EXIF üretici/model/çekim zamanı): olağan işlem hiç çalışmaz, çerçeve ekranı açılır.
  // 2) Diğer görseller olağan yoldan geçer; uygulamanın kendi ayrımı (routeImageCandidate: fotoğraf dokusu, fotoğraftaki
  //    panel) görseli kesin fotoğraf sayarsa claimPhoto çağrılır: logonun yeri tahmin edilmez, yazı okunmaz/yeniden çizilmez.
  // Temiz logo dosyaları (PNG/SVG/PDF ve fotoğraf olmayan JPG) bu ekrana uğramaz; olağan hızlı yolları değişmez.
  let seq = 0;
  const unprinted = () => typeof isUnprinted === 'function' && isUnprinted();
  // Olağan işlem bu dosyayı fotoğraf saydığında (routeImageCandidate) çağrılır: işlem burada durur
  // (yeni oturum açılır, eski oturum sonuç üretmez) ve çerçeve ekranı açılır.
  function claimPhoto(file) {
    if (!file || applying || unprinted() || !raster(file)) return false;
    owned.add(file); if (photoFile) owned.add(photoFile);
    try {
      const session = root.processingSession;
      if (session) { const token = session.begin({ name: file.name, byteLength: file.size }); session.pendingSelection(token, 'Photo awaiting the customer-confirmed logo frame.'); }
    } catch { /* oturum yoksa önemsiz */ }
    const mine = seq;
    Promise.resolve().then(() => { if (mine === seq) return open({ auto: true }); });
    return true;
  }
  async function savedLogoFile(file) {
    if (typeof whiteFlatLogoFile !== 'function' || typeof createImageBitmap !== 'function') return false;
    let image;
    try { image = await createImageBitmap(file); return whiteFlatLogoFile(image); } catch { return false; } finally { image?.close?.(); }
  }
  const beforeRoute = routeUploadedFile;
  routeUploadedFile = async function (file, mode = 'auto', ...rest) {
    if (applying) return beforeRoute.call(this, file, mode, ...rest);
    const mine = ++seq;
    // Çerçeve ekranının kaynağı yalnız müşterinin kendi yüklemesidir ('auto' / 'photo'). Uygulamanın ürettiği ara görseller
    // (kırpılmış etiket, yeniden çizim: 'logo' / 'artwork' kipinde yeniden yönlendirilir) özgün fotoğrafın yerine geçmez.
    if (mode === 'auto' || mode === 'photo') photoFile = raster(file) ? file : null;
    // Yeni yükleme önceki fotoğrafın zemin desenini taşımaz.
    if ((mode === 'auto' || mode === 'photo') && typeof state !== 'undefined') { state.groundPattern = null; state.sourcePackageGroundEvidence = null; }
    if (!panel.hidden) close();
    if (file && mode === 'auto' && raster(file) && !unprinted() && /jpe?g/i.test((file.type || '') + (file.name || ''))) {
      let camera = false;
      try { camera = PP.cameraPhoto(new Uint8Array(await file.slice(0, 262144).arrayBuffer())); } catch { camera = false; }
      if (mine !== seq) return;
      // Telefona kaydedilen hazır logo dosyası da çekim tarihi taşır: beyaz zeminli düz logo kamera fotoğrafı sayılmaz.
      if (camera) camera = !(await savedLogoFile(file));
      if (mine !== seq) return;
      if (camera) {
        // Kamera fotoğrafı: tahmin ve yazı okuma hiç çalışmaz; önceki işlem (varsa) geçersiz olur.
        owned.add(file);
        try { loading++; } catch { /* yükleme sayacı yoksa önemsiz */ }
        try { lastUploadedFile = file; } catch { /* eski sürüm */ }
        if ($('inputOverride')) $('inputOverride').hidden = false;
        await open({ auto: true });
        return;
      }
    }
    return beforeRoute.call(this, file, mode, ...rest);
  };
  // Zemin deseni: fotoğraftan ayrılan logonun tram kafesi, ambalajın bütün renkli zeminine aynı açıklıkta döşenir.
  // Logo ile aynı dönüşüm (konum, döndürme, ölçek) kullanılır; desen logoya göre fotoğraftaki yerinde ve boyunda kalır.
  // Desen zemin mürekkebinin tramıdır: ayrı baskı rengi değildir, baskı alanıyla sınırlı değildir.
  const symbols = new WeakMap();
  function symbolCanvas(sym) {
    if (symbols.has(sym)) return symbols.get(sym);
    const c = doc.createElement('canvas'); c.width = sym.width; c.height = sym.height;
    const g = c.getContext('2d'), id = g.createImageData(sym.width, sym.height);
    for (let i = 0; i < sym.coverage.length; i++) { id.data[4 * i] = id.data[4 * i + 1] = id.data[4 * i + 2] = 255; id.data[4 * i + 3] = Math.round(255 * Math.max(0, Math.min(1, (sym.coverage[i] - 0.5) * 3 + 0.5))); }
    g.putImageData(id, 0, 0); symbols.set(sym, c); return c;
  }
  function drawGroundPattern(ctx, packet, view) {
    const pat = typeof state !== 'undefined' ? state.groundPattern : null;
    if (!pat || !view || !view.img || !view.plan || pat.logo !== view.logo) return false;
    // Hazırlanan logo (prepareLogo) logo dosyasının küçültülmüş ve saydam kenarları kırpılmış hâli olabilir: sourceCrop.
    const img = view.img, plan = view.plan, crop = img.sourceCrop || { x: 0, y: 0, scale: img.width / pat.sourceWidth }, k = crop.scale;
    if (!(k > 0) || (!img.sourceCrop && Math.abs(img.height / pat.sourceHeight - k) > 0.02 * k) || !plan.anchorBounds || !(plan.scale > 0)) return false;
    const an = plan.anchorBounds, ax = ((an.left + an.right) / 2 + crop.x) / k, ay = ((an.top + an.bottom) / 2 + crop.y) / k, s = plan.scale * k;
    const r0 = (view.rotation || 0) * Math.PI / 180, c0 = Math.cos(r0) * s, s0 = Math.sin(r0) * s;
    // Kesit koordinatı → tuval: T + R·s·(p − A). Logo "Döndür" ile çevrildiyse desen de aynı çeyrek turlarla döner.
    const [tx, ty] = turnShift(pat.turns || 0, pat.sourceWidth, pat.sourceHeight), r = r0 + (pat.turns || 0) * Math.PI / 2, cs = Math.cos(r) * s, sn = Math.sin(r) * s;
    const e = view.x - (c0 * (ax - tx) - s0 * (ay - ty)), f = view.y - (s0 * (ax - tx) + c0 * (ay - ty)), W = ctx.canvas.width, H = ctx.canvas.height;
    const inv = (X, Y) => { const dx = X - e, dy = Y - f, d = cs * cs + sn * sn; return [(cs * dx + sn * dy) / d, (-sn * dx + cs * dy) / d]; };
    const a = pat.a, b = pat.b, o = pat.origin, det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-6) return false;
    const coef = q => [((q[0] - o[0]) * b[1] - (q[1] - o[1]) * b[0]) / det, (a[0] * (q[1] - o[1]) - a[1] * (q[0] - o[0])) / det];
    const cs4 = [[0, 0], [W, 0], [0, H], [W, H]].map(([X, Y]) => coef(inv(X, Y)));
    const n0 = Math.floor(Math.min(...cs4.map(c => c[0]))) - 1, n1 = Math.ceil(Math.max(...cs4.map(c => c[0]))) + 1, m0 = Math.floor(Math.min(...cs4.map(c => c[1]))) - 1, m1 = Math.ceil(Math.max(...cs4.map(c => c[1]))) + 1;
    if ((n1 - n0) * (m1 - m0) * Math.max(1, (pat.parts || []).length) > 20000) return false;
    const layer = doc.createElement('canvas'); layer.width = W; layer.height = H;
    const g = layer.getContext('2d'), items = (pat.parts || []).map(q => ({ x: q.x, y: q.y, img: symbolCanvas(q.symbol), w: q.symbol.width * q.symbol.scale, h: q.symbol.height * q.symbol.scale }));
    const skip = new Set((pat.skip || []).map(k => k[0] + ',' + k[1] + ',' + (k[2] || 0)));
    g.setTransform(cs, sn, -sn, cs, e, f);
    // Fotoğrafta desenin görüldüğü bölgede (clip) karo yerine fotoğraftaki parçalar (local) kendi yerlerinde çizilir.
    const clip = pat.clip, inClip = (x, y) => !!clip && x >= clip[0] && x <= clip[2] && y >= clip[1] && y <= clip[3];
    const draw = (q, x, y) => g.drawImage(q.img, x - q.w / 2, y - q.h / 2, q.w, q.h);
    for (let m = m0; m <= m1; m++) for (let n = n0; n <= n1; n++) items.forEach((q, j) => {
      if (skip.has(n + ',' + m + ',' + j)) return;
      const rx = n * a[0] + m * b[0] + q.x, ry = n * a[1] + m * b[1] + q.y;
      if (!inClip(rx, ry)) draw(q, o[0] + rx, o[1] + ry);
    });
    for (const q of (pat.local || []).map(q => ({ x: q.x, y: q.y, img: symbolCanvas(q.symbol), w: q.symbol.width * q.symbol.scale, h: q.symbol.height * q.symbol.scale }))) draw(q, o[0] + q.x, o[1] + q.y);
    g.setTransform(1, 0, 0, 1, 0, 0);
    // Yalnız ambalaj yüzeyinde.
    g.globalCompositeOperation = 'destination-in'; g.drawImage(packet, 0, 0);
    ctx.save(); ctx.globalAlpha = pat.level; ctx.drawImage(layer, 0, 0); ctx.restore();
    return true;
  }
  root.PackagePhotoUI = Object.freeze({ open, claimPhoto, owns: file => !!file && owned.has(file), drawGroundPattern });
})(typeof window !== 'undefined' ? window : globalThis);
