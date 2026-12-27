(function (root) {
  'use strict';
  const TYPE = 'hl_atolye';
  const ORIGINS = Object.freeze(['https://www.hijyenlab.com', 'https://hijyenlab.com']);
  const EVENTS = Object.freeze(['hl_atolye_logo', 'hl_atolye_urun', 'hl_atolye_teklif', 'hl_atolye_paylas', 'hl_atolye_isitici', 'hl_atolye_numune', 'hl_atolye_whatsapp']);
  const LANGS = Object.freeze(['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']);
  const PRODUCTS = Object.freeze(['BM12', 'BM11', 'BM13', 'BM15', 'BM545', 'BM21', 'OSHIBORI'].concat('BM41'));
  const STEPS = Object.freeze(['teklif_gorseli', 'talep']);
  const SHARE_METHODS = Object.freeze(['png', 'pdf', 'sistem', 'whatsapp', 'eposta', 'baglanti']);
  const SHARE_CONTENT = Object.freeze(['tasarim', 'teklif']);
  const WHATSAPP_CONTENT = Object.freeze(['teklif', 'yardim']);
  const WHATSAPP_METHODS = Object.freeze(['mesaj', 'sistem', 'eposta']);
  function originOf(value) { try { return new URL(String(value)).origin; } catch { return null; } }
  function targetOrigin(referrer, ancestorOrigins) {
    const parent = ancestorOrigins && ancestorOrigins.length ? String(ancestorOrigins[0]) : null;
    const candidate = parent !== null ? parent : originOf(referrer);
    return ORIGINS.includes(candidate) ? candidate : null;
  }
  function payload(event, params, lang) {
    if (!EVENTS.includes(event)) return null;
    const out = { hl_dil: LANGS.includes(lang) ? lang : 'tr' };
    if (event === 'hl_atolye_urun') {
      const id = String(params && params.hl_urun || '').toUpperCase();
      if (!PRODUCTS.includes(id)) return null;
      out.hl_urun = id;
    }
    if (event === 'hl_atolye_teklif' && params && STEPS.includes(params.hl_adim)) out.hl_adim = params.hl_adim;
    if (event === 'hl_atolye_paylas') {
      if (!params || !SHARE_METHODS.includes(params.hl_yontem)) return null;
      out.hl_yontem = params.hl_yontem;
      out.hl_icerik = SHARE_CONTENT.includes(params.hl_icerik) ? params.hl_icerik : 'tasarim';
    }
    if (event === 'hl_atolye_whatsapp') {
      out.hl_icerik = params && WHATSAPP_CONTENT.includes(params.hl_icerik) ? params.hl_icerik : 'yardim';
      out.hl_yontem = params && WHATSAPP_METHODS.includes(params.hl_yontem) ? params.hl_yontem : 'mesaj';
    }
    return { type: TYPE, event, params: out };
  }
  const PREVIEW_ORIGIN = 'https://ayyildizmail-sudo.github.io';
  function commandOrigins(selfOrigin) { return selfOrigin === PREVIEW_ORIGIN ? ORIGINS.concat(PREVIEW_ORIGIN) : ORIGINS.slice(); }
  function siteCommand(data) {
    if (!data || typeof data !== 'object' || data.type !== 'hl_site' || data.komut !== 'urun') return null;
    const id = typeof data.urun === 'string' ? data.urun.trim().toUpperCase() : '';
    return PRODUCTS.includes(id) ? id : '';
  }
  function isSampleCommand(data) { return !!data && typeof data === 'object' && data.type === 'hl_site' && data.komut === 'numune'; }
  function parentOrigin(referrer, ancestorOrigins, selfOrigin) {
    const parent = ancestorOrigins && ancestorOrigins.length ? String(ancestorOrigins[0]) : null;
    const candidate = parent !== null ? parent : originOf(referrer);
    return commandOrigins(selfOrigin).includes(candidate) ? candidate : null;
  }
  const HEIGHT_STEP = 8, HEIGHT_INTERVAL = 200;
  function designMessage(has) { return { type: TYPE, event: 'hl_atolye_tasarim', params: { hl_var: !!has } }; }
  function designWatcher(post) {
    let last = false;
    return { check(has) { const value = !!has; if (value === last) return false; last = value; post(designMessage(value)); return true; }, last: () => last };
  }
  function heightMessage(px) {
    const n = Math.ceil(Number(px));
    return Number.isFinite(n) && n > 0 ? { type: TYPE, event: 'hl_atolye_yukseklik', params: { yukseklik: n } } : null;
  }
  function heightReporter({ post, now, schedule }) {
    let last = null, lastAt = -Infinity, pending = null, waiting = false;
    function flush() {
      waiting = false;
      if (pending === null) return;
      const value = pending; pending = null;
      if (last !== null && Math.abs(value - last) < HEIGHT_STEP) return;
      last = value; lastAt = now(); post(value);
    }
    function report(px) {
      const value = Math.ceil(Number(px));
      if (!Number.isFinite(value) || value <= 0) return;
      pending = value;
      if (waiting) return;
      const wait = lastAt + HEIGHT_INTERVAL - now();
      if (wait <= 0) flush(); else { waiting = true; schedule(flush, wait); }
    }
    return { report, last: () => last };
  }
  function create(win) {
    function send(event, params) {
      try {
        if (!win || !win.parent || win.parent === win) return false;
        const doc = win.document, origin = targetOrigin(doc && doc.referrer, win.location && win.location.ancestorOrigins);
        if (!origin) return false;
        const message = payload(event, params, win.HLI18n && win.HLI18n.lang);
        if (!message) return false;
        win.parent.postMessage(message, origin);
        return true;
      } catch { return false; }
    }
    return { send };
  }
  function listen(win, select, openSample) {
    const accepted = commandOrigins(win.location && win.location.origin);
    function onMessage(e) {
      try {
        if (!e || e.source !== win.parent || win.parent === win || !accepted.includes(e.origin)) return;
        const lang = () => LANGS.includes(win.HLI18n && win.HLI18n.lang) ? win.HLI18n.lang : 'tr';
        if (isSampleCommand(e.data)) {
          const answer = ok => { try { e.source.postMessage({ type: TYPE, event: 'hl_atolye_numune_acildi', params: { hl_dil: lang(), hl_sonuc: ok ? 'tamam' : 'gecersiz' } }, e.origin); } catch { /* yok say */ } };
          Promise.resolve().then(() => (typeof openSample === 'function' ? openSample() : false)).then(ok => answer(!!ok), () => answer(false));
          return;
        }
        const id = siteCommand(e.data);
        if (id === null) return;
        const reply = ok => { try { e.source.postMessage({ type: TYPE, event: 'hl_atolye_urun_hazir', params: { hl_dil: LANGS.includes(win.HLI18n && win.HLI18n.lang) ? win.HLI18n.lang : 'tr', hl_urun: ok ? id : '', hl_sonuc: ok ? 'tamam' : 'gecersiz' } }, e.origin); } catch { /* yanıt gönderilemezse ana site eski yönteme döner */ } };
        if (!id) { reply(false); return; }
        try { e.source.postMessage({ type: TYPE, event: 'hl_atolye_urun_alindi', params: { hl_dil: LANGS.includes(win.HLI18n && win.HLI18n.lang) ? win.HLI18n.lang : 'tr', hl_urun: id } }, e.origin); } catch { /* yok say */ }
        Promise.resolve().then(() => select(id)).then(() => reply(true), () => {});
      } catch { /* yok say */ }
    }
    win.addEventListener('message', onMessage);
    return onMessage;
  }
  function readyMessage(lang) { return { type: TYPE, event: 'hl_atolye_hazir', params: { hl_dil: LANGS.includes(lang) ? lang : 'tr' } }; }
  function openingTarget(doc) {
    if (!doc) return null;
    const list = [doc.getElementById('welcomeTitle')].concat(Array.from(doc.querySelectorAll('main h1')));
    return list.find(el => el && typeof el.getClientRects === 'function' && el.getClientRects().length > 0) || null;
  }
  function focusOpening(doc) {
    const active = doc.activeElement;
    if (active && active !== doc.body && active !== doc.documentElement) return false;
    const target = openingTarget(doc);
    if (!target) return false;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    try { target.focus({ preventScroll: true }); } catch { return false; }
    return doc.activeElement === target;
  }
  const api = { TYPE, ORIGINS, EVENTS, SHARE_METHODS, SHARE_CONTENT, WHATSAPP_CONTENT, WHATSAPP_METHODS, PRODUCTS, PREVIEW_ORIGIN, HEIGHT_STEP, HEIGHT_INTERVAL, targetOrigin, parentOrigin, payload, commandOrigins, siteCommand, isSampleCommand, heightMessage, heightReporter, designMessage, designWatcher, readyMessage, openingTarget, focusOpening, listen, create };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const events = create(root);
  root.HijyenLabAtolyeEvents = Object.freeze({ ...api, send: events.send });
  const doc = root.document;
  if (!doc) return;
  let ready = doc.readyState === 'complete' || (doc.readyState === 'interactive' && typeof root.selectProduct === 'function');
  const waiting = [];
  function markReady() { if (ready) return; ready = true; for (const go of waiting.splice(0)) go(); }
  doc.addEventListener('DOMContentLoaded', markReady, { once: true });
  root.addEventListener('load', markReady, { once: true });
  function whenReady() { return ready ? Promise.resolve() : new Promise((resolve, reject) => { waiting.push(resolve); root.setTimeout(() => reject(Error('zaman aşımı')), 20000); }); }
  listen(root, id => whenReady().then(() => {
    if (id === 'BM41') { if (!root.HijyenLabHeaterProduct) throw Error('hazır değil'); return root.HijyenLabHeaterProduct.open(); }
    if (typeof root.selectProduct !== 'function') throw Error('hazır değil');
    return root.selectProduct(id);
  }), () => whenReady().then(() => !!(root.HijyenLabSampleRequest && root.HijyenLabSampleRequest.open())));
  function framedOrigin() {
    if (!root.parent || root.parent === root) return null;
    return parentOrigin(doc.referrer, root.location && root.location.ancestorOrigins, root.location && root.location.origin);
  }
  function postToParent(message) {
    const origin = message && framedOrigin();
    if (!origin) return false;
    try { root.parent.postMessage(message, origin); return true; } catch { return false; }
  }
  if (framedOrigin()) {
    const reporter = heightReporter({ post: px => postToParent(heightMessage(px)), now: () => Date.now(), schedule: (fn, ms) => root.setTimeout(fn, ms) });
    const measure = () => { const body = doc.body; if (body) reporter.report(Math.max(body.scrollHeight, body.getBoundingClientRect().height)); };
    const start = () => {
      measure();
      if (typeof root.ResizeObserver === 'function') { const observer = new root.ResizeObserver(measure); observer.observe(doc.body); observer.observe(doc.documentElement); }
    };
    if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start, { once: true });
    root.addEventListener('load', measure);
    const design = designWatcher(postToParent);
    root.setInterval(() => { try { if (typeof root.hasCustomerDesign === 'function') design.check(root.hasCustomerDesign()); } catch { /* yok say */ } }, 400);
  }
  if (framedOrigin()) {
    let pointer = false, opened = false;
    doc.addEventListener('pointerdown', () => { pointer = true; }, { capture: true, once: true });
    const onFocus = () => { if (!pointer) focusOpening(doc); };
    const open = () => {
      if (opened) return;
      opened = true;
      postToParent(readyMessage(root.HLI18n && root.HLI18n.lang));
      const live = doc.createElement('p');
      live.id = 'hlOpeningAnnounce'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
      live.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0';
      doc.body.append(live);
      root.setTimeout(() => { live.textContent = root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t('Tasarım Atölyesi açıldı') : 'Tasarım Atölyesi açıldı'; }, 150);
      root.setTimeout(() => { live.textContent = ''; }, 6000);
      if (typeof doc.hasFocus === 'function' && doc.hasFocus()) onFocus();
      else root.addEventListener('focus', onFocus, { once: true });
    };
    if (root.HijyenLabBoot && root.HijyenLabBoot.ready) open();
    else { doc.addEventListener('hl:ready', open, { once: true }); root.addEventListener('load', () => root.setTimeout(open, 3000), { once: true }); }
  }
  doc.addEventListener('change', e => {
    const input = e.target;
    if (input && input.tagName === 'INPUT' && input.type === 'file' && input.files && input.files.length && ['unifiedUpload', 'photoUpload', 'upload'].includes(input.id)) events.send('hl_atolye_logo');
  }, true);
})(typeof window !== 'undefined' ? window : globalThis);
