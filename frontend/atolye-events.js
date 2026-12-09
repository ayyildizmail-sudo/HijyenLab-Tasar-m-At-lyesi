/* Atölye, hijyenlab.com sayfasına iframe ile gömülüyken üst sayfaya ölçüm olayı bildirir (GA'yı üst sayfa yükler).
   Biçim: window.parent.postMessage({type:'hl_atolye', event, params}, hedefOrigin)
   - Yalnız iframe içindeyken (window.parent !== window) ve üst sayfa https://www.hijyenlab.com veya https://hijyenlab.com ise.
   - Olaylar: hl_atolye_logo, hl_atolye_urun (params.hl_urun), hl_atolye_teklif (params.hl_adim).
   - Her olayda params.hl_dil. Kişisel veri (ad, telefon, e-posta, dosya adı, logo) hiçbir zaman yok: parametreler izin listesinden.
   Atölye GA/gtag yüklemez, çerez/depolama kullanmaz; izin (consent) üst sayfanın işidir. */
(function (root) {
  'use strict';
  const TYPE = 'hl_atolye';
  const ORIGINS = Object.freeze(['https://www.hijyenlab.com', 'https://hijyenlab.com']);
  const EVENTS = Object.freeze(['hl_atolye_logo', 'hl_atolye_urun', 'hl_atolye_teklif']);
  const LANGS = Object.freeze(['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']);
  const PRODUCTS = Object.freeze(['BM12', 'BM11', 'BM13', 'BM15', 'BM545', 'BM21', 'OSHIBORI']);
  const STEPS = Object.freeze(['teklif_gorseli', 'talep']);
  function originOf(value) { try { return new URL(String(value)).origin; } catch { return null; } }
  // Doğrudan üst çerçevenin origin'i: önce ancestorOrigins[0] (Chromium/Safari), yoksa document.referrer.
  function targetOrigin(referrer, ancestorOrigins) {
    const parent = ancestorOrigins && ancestorOrigins.length ? String(ancestorOrigins[0]) : null;
    const candidate = parent !== null ? parent : originOf(referrer);
    return ORIGINS.includes(candidate) ? candidate : null;
  }
  // İzin listesi: yalnız bilinen olay + bilinen anahtar/değerler. Başka her şey düşer.
  function payload(event, params, lang) {
    if (!EVENTS.includes(event)) return null;
    const out = { hl_dil: LANGS.includes(lang) ? lang : 'tr' };
    if (event === 'hl_atolye_urun') {
      const id = String(params && params.hl_urun || '').toUpperCase();
      if (!PRODUCTS.includes(id)) return null;
      out.hl_urun = id;
    }
    if (event === 'hl_atolye_teklif' && params && STEPS.includes(params.hl_adim)) out.hl_adim = params.hl_adim;
    return { type: TYPE, event, params: out };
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
  const api = { TYPE, ORIGINS, EVENTS, PRODUCTS, targetOrigin, payload, create };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const events = create(root);
  root.HijyenLabAtolyeEvents = Object.freeze({ ...api, send: events.send });
  const doc = root.document;
  if (!doc) return;
  // Logo/görsel yüklendi: dosya seçildiğinde (dosya adı ya da içerik gönderilmez).
  doc.addEventListener('change', e => {
    const input = e.target;
    if (input && input.tagName === 'INPUT' && input.type === 'file' && input.files && input.files.length && ['unifiedUpload', 'photoUpload', 'upload'].includes(input.id)) events.send('hl_atolye_logo');
  }, true);
})(typeof window !== 'undefined' ? window : globalThis);
