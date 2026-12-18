(function (root) {
  'use strict';
  const OPEN_CLASS = 'noLogoOpen';
  function ensure(doc) {
    const main = doc.querySelector('main'), primary = doc.querySelector('.simplePrimary');
    if (!main || !primary) return null;
    let toggle = doc.getElementById('noLogoToggle');
    if (!toggle) {
      toggle = doc.createElement('button'); toggle.type = 'button'; toggle.id = 'noLogoToggle'; toggle.className = 'outline';
      toggle.textContent = 'Logom yok'; toggle.setAttribute('aria-expanded', 'false');
      toggle.addEventListener('click', () => set(doc, !main.classList.contains(OPEN_CLASS)));
    }
    const upload = primary.querySelector(':scope > label');
    const anchor = upload || primary.firstElementChild;
    if (anchor && anchor.nextElementSibling !== toggle) anchor.after(toggle);
    else if (!anchor && toggle.parentNode !== primary) primary.prepend(toggle);
    if (doc.getElementById('personaNoLogo')?.open && !main.classList.contains(OPEN_CLASS)) set(doc, true);
    return toggle;
  }
  function set(doc, open) {
    const main = doc.querySelector('main'), toggle = doc.getElementById('noLogoToggle');
    if (!main || !toggle) return;
    main.classList.toggle(OPEN_CLASS, open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) doc.getElementById('textDesignStart')?.focus?.();
  }
  function install() {
    const doc = root.document; let busy = false;
    const run = () => { if (busy) return; busy = true; try { ensure(doc); } finally { busy = false; } };
    run();
    const main = doc.querySelector('main');
    if (main) new root.MutationObserver(run).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
  }
  const api = { OPEN_CLASS, ensure, set };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabNoLogoMenu = api;
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
