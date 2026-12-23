/* Adımları (tasarım → arka yüz → koku → teklif → özet) tarayıcı geçmişine yazar: geri tuşu önceki adıma döner.
   - Adresi değiştirmez (yalnız history.state). İlk adım replaceState ile işaretlenir; ilk adımda geri tuşu önceki sayfaya
     (iframe içindeyken ana sitenin önceki sayfasına) gider.
   - Uygulama içi "geri" düğmeleri de geçmişte geri gider (history.go), böylece ileri/geri yığını tarayıcıyla aynı kalır.
   - Kaydedilmemiş tasarım varken sayfadan çıkışta tarayıcının standart uyarısı (beforeunload). Cihazdaki taslak güncelse
     ya da teklif talebi gönderildiyse uyarı yok.
   Not: app.js'teki üst seviye `let history` dizisi window.history'yi gölgeler; burada hep root.history kullanılır. */
(function (root) {
  'use strict';
  const SCREENS = Object.freeze(['design', 'rear', 'fragrance', 'pricing', 'summary']);
  // Saf yığın mantığı (test edilir). nav(screen) uygulamada görünen ekran değişince çağrılır.
  function createStack(initial) {
    let stack = [initial], idx = 0;
    return {
      get idx() { return idx; },
      get list() { return stack.slice(); },
      current() { return stack[idx]; },
      // { op:'none' } | { op:'push', idx } | { op:'go', delta, idx }
      nav(screen) {
        if (screen === stack[idx]) return { op: 'none' };
        const back = stack.lastIndexOf(screen, idx - 1);
        if (idx > 0 && back >= 0) { const delta = back - idx; idx = back; return { op: 'go', delta, idx }; }
        stack = stack.slice(0, idx + 1); stack.push(screen); idx = stack.length - 1;
        return { op: 'push', idx };
      },
      // Tarayıcı geri/ileri: hedef dizin (geçmişte kayıtlı). Ekran adı yığında yoksa kayıttan alınır.
      pop(toIdx, screen) {
        if (!Number.isInteger(toIdx) || toIdx < 0) return null;
        if (toIdx >= stack.length) { while (stack.length < toIdx) stack.push(stack[stack.length - 1]); stack[toIdx] = screen; }
        else if (screen && stack[toIdx] !== screen) stack[toIdx] = screen;
        idx = toIdx; return stack[idx];
      },
      replace(screen) { stack[idx] = screen; },
    };
  }
  const api = { SCREENS, createStack };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const doc = root.document, hist = root.history;
  if (!doc || !hist || typeof hist.pushState !== 'function') { root.HijyenLabStepHistory = Object.freeze(api); return; }
  const el = id => doc.getElementById(id);
  const visible = id => { const node = el(id); return !!node && !node.hidden; };
  function currentScreen() {
    if (visible('summary')) return 'summary';
    if (visible('pricing')) return 'pricing';
    if (visible('fragrancePanel')) return 'fragrance';
    if (visible('rearPreview')) return 'rear';
    return 'design';
  }
  const KEY = 'hlStep';
  const stateFor = (screen, idx) => Object.assign({}, hist.state && typeof hist.state === 'object' ? hist.state : {}, { [KEY]: screen, hlIdx: idx });
  let stack = null, expectPops = 0, applying = false, queued = false, sentWhileDesign = false;
  function write(kind, screen, idx) { try { hist[kind](stateFor(screen, idx), ''); } catch { /* geçmiş kullanılamazsa adımlar yine çalışır */ } }
  // Tasarım (ya da baskısız seçim / renk beyanı) yoksa koku, teklif ve özet adımı açılmaz; ör. yenilemeden sonra Geri tuşu.
  function hasWork() {
    try {
      if (root.selectedPrintMode === 'unprinted' || root.isDeclaredQuote?.() || root.isReferencePreview?.()) return true;
      return typeof root.hasCustomerDesign !== 'function' || !!root.hasCustomerDesign();
    } catch { return true; }
  }
  function open(wanted) {
    const screen = wanted !== 'design' && !hasWork() ? 'design' : wanted;
    try {
      if (screen === 'design') { if (typeof root.go === 'function') root.go(1); }
      else if (screen === 'rear') { if (typeof root.hideFragrance === 'function') root.hideFragrance(); if (typeof root.showRearPreview === 'function') root.showRearPreview(); }
      else if (screen === 'fragrance') { if (typeof root.showFragrance === 'function') root.showFragrance(); }
      else if (screen === 'pricing') { if (typeof root.go === 'function') root.go(2); }
      else if (screen === 'summary') { if (typeof root.go === 'function') root.go(3); }
    } catch { /* ekran açılamazsa mevcut ekran kalır */ }
  }
  function sync() {
    queued = false;
    if (!stack || applying) return;
    const screen = currentScreen(), result = stack.nav(screen);
    if (result.op === 'push') write('pushState', screen, result.idx);
    else if (result.op === 'go') { expectPops++; try { hist.go(result.delta); } catch { expectPops--; } }
  }
  function queue() { if (!queued) { queued = true; Promise.resolve().then(sync); } }
  function onPop(e) {
    const data = e && e.state;
    if (!stack || !data || typeof data !== 'object' || !SCREENS.includes(data[KEY])) return;
    if (expectPops > 0) { expectPops--; stack.pop(data.hlIdx, data[KEY]); return; }
    const target = stack.pop(data.hlIdx, data[KEY]);
    if (!target || target === currentScreen()) return;
    applying = true;
    open(target);
    Promise.resolve().then(() => {
      applying = false;
      // Ekran açılamadıysa (ör. tasarım sorunu) bu geçmiş kaydı gerçekte görünen ekrana göre düzeltilir.
      const actual = currentScreen();
      if (actual !== target) { stack.replace(actual); write('replaceState', actual, stack.idx); }
    });
  }
  function start() {
    stack = createStack(currentScreen());
    write('replaceState', stack.current(), 0);
    const observer = new root.MutationObserver(queue);
    for (const id of ['design', 'rearPreview', 'fragrancePanel', 'pricing', 'summary']) { const node = el(id); if (node) observer.observe(node, { attributes: true, attributeFilter: ['hidden'] }); }
    root.addEventListener('popstate', onPop);
  }
  // Çıkış uyarısı.
  function designStarted() { try { return typeof root.hasCustomerDesign === 'function' && !!root.hasCustomerDesign(); } catch { return false; } }
  function needsWarning() {
    if (!designStarted()) { sentWhileDesign = false; return false; }
    if (sentWhileDesign) return false;
    try { if (root.HijyenLabDraftUI && typeof root.HijyenLabDraftUI.isSaved === 'function' && root.HijyenLabDraftUI.isSaved()) return false; } catch { /* yok say */ }
    return true;
  }
  root.addEventListener('beforeunload', e => { if (!needsWarning()) return; e.preventDefault(); e.returnValue = ''; return ''; });
  function markSent() { sentWhileDesign = designStarted(); }
  root.HijyenLabStepHistory = Object.freeze({ ...api, currentScreen, needsWarning, markSent, stack: () => stack && stack.list, index: () => stack && stack.idx });
  // Taslak geri yükleme ya da yerel durum ilk ekranı değiştirebilir; yükleme bitince başlar.
  if (doc.readyState === 'complete') start(); else root.addEventListener('load', start, { once: true });
})(typeof window !== 'undefined' ? window : globalThis);
