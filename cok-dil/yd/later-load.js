(function (root) {
  'use strict';
  const doc = root.document, src = doc?.querySelector?.('meta[name="hl-later"]')?.content || '';
  let loaded = !src, pending = null;
  function load() {
    if (loaded) return Promise.resolve();
    return pending || (pending = new Promise((resolve, reject) => {
      const s = doc.createElement('script'); s.src = src;
      s.onload = () => { loaded = true; resolve(); };
      s.onerror = () => { pending = null; s.remove(); reject(new Error('hl-later')); };
      doc.head.append(s);
    }));
  }
  root.HijyenLabLater = Object.freeze({ load, get loaded() { return loaded; } });
  if (loaded) return;
  doc.addEventListener('hl:ready', () => { load().catch(() => { /* dosya seçilince yeniden denenir */ }); }, { once: true });
  doc.addEventListener('DOMContentLoaded', () => {
    const route = root.routeUploadedFile;
    if (typeof route !== 'function') return;
    root.routeUploadedFile = function (...args) {
      if (loaded) return route.apply(this, args);
      return load().then(() => route.apply(this, args), () => { if (typeof root.status === 'function') root.status('Logo yüklenemedi.'); });
    };
  }, { once: true });
})(typeof window !== 'undefined' ? window : globalThis);
