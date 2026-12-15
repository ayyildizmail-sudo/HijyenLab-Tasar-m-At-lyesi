(function (root) {
  'use strict';
  const doc = root.document;
  if (!doc || !doc.documentElement) return;
  const wait = ms => new Promise(resolve => root.setTimeout(resolve, ms));
  let shown = false;
  function reveal() {
    if (shown) return;
    shown = true;
    doc.documentElement.classList.remove('hlBoot');
    try { doc.dispatchEvent(new root.CustomEvent('hl:ready')); } catch { /* eski tarayıcı */ }
  }
  function frames() { return new Promise(resolve => { if (typeof root.requestAnimationFrame !== 'function') { resolve(); return; } root.requestAnimationFrame(() => root.requestAnimationFrame(resolve)); }); }
  function settle() {
    const fonts = doc.fonts && doc.fonts.ready ? Promise.race([doc.fonts.ready, wait(2500)]) : Promise.resolve();
    fonts.then(() => Promise.race([frames(), wait(250)])).then(reveal, reveal);
  }
  root.HijyenLabBoot = Object.freeze({ reveal, get ready() { return shown; } });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', settle, { once: true });
  else settle();
})(typeof window !== 'undefined' ? window : globalThis);
