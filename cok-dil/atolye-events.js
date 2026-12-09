/* Atölye, hijyenlab.com sayfasına iframe ile gömülüyken üst sayfaya ölçüm olayı bildirir (GA'yı üst sayfa yükler).
   Biçim: window.parent.postMessage({type:'hl_atolye', event, params}, hedefOrigin)
   - Yalnız iframe içindeyken (window.parent !== window) ve üst sayfa https://www.hijyenlab.com veya https://hijyenlab.com ise.
   - Olaylar: hl_atolye_logo, hl_atolye_urun (params.hl_urun), hl_atolye_teklif (params.hl_adim).
   - Her olayda params.hl_dil. Kişisel veri (ad, telefon, e-posta, dosya adı, logo) hiçbir zaman yok: parametreler izin listesinden.
   Ters yön (ana site → atölye): {type:'hl_site', komut:'urun', urun:'BM545'} gelirse ürün, tasarım korunarak değişir;
   yanıt {type:'hl_atolye', event:'hl_atolye_urun_hazir', params:{hl_dil, hl_urun, hl_sonuc:'tamam'|'gecersiz'}} mesajı gönderenin origin'ine gider.
   Yalnız üst çerçeveden (e.source === parent) ve hijyenlab.com'dan kabul edilir; atölye github.io önizlemesinde çalışıyorsa önizleme origin'i de.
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
  const PREVIEW_ORIGIN = 'https://ayyildizmail-sudo.github.io';
  // Ana siteden gelen komutu kabul edecek origin'ler. Önizleme origin'i yalnız atölyenin kendisi o önizlemede çalışırken geçerli.
  function commandOrigins(selfOrigin) { return selfOrigin === PREVIEW_ORIGIN ? ORIGINS.concat(PREVIEW_ORIGIN) : ORIGINS.slice(); }
  // Ana siteden gelen komutu doğrular: {type:'hl_site', komut:'urun', urun}. Geçerliyse ürün kimliği, değilse '' döner; tanınmayan mesajda null.
  function siteCommand(data) {
    if (!data || typeof data !== 'object' || data.type !== 'hl_site' || data.komut !== 'urun') return null;
    const id = typeof data.urun === 'string' ? data.urun.trim().toUpperCase() : '';
    return PRODUCTS.includes(id) ? id : '';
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
  // Ana site → atölye ürün değiştirme. select(id) ürünü seçen işlevdir (Promise dönebilir).
  function listen(win, select) {
    const accepted = commandOrigins(win.location && win.location.origin);
    function onMessage(e) {
      try {
        if (!e || e.source !== win.parent || win.parent === win || !accepted.includes(e.origin)) return;
        const id = siteCommand(e.data);
        if (id === null) return;
        const reply = ok => { try { e.source.postMessage({ type: TYPE, event: 'hl_atolye_urun_hazir', params: { hl_dil: LANGS.includes(win.HLI18n && win.HLI18n.lang) ? win.HLI18n.lang : 'tr', hl_urun: ok ? id : '', hl_sonuc: ok ? 'tamam' : 'gecersiz' } }, e.origin); } catch { /* yanıt gönderilemezse ana site eski yönteme döner */ } };
        if (!id) { reply(false); return; }
        // Seçim başarısızsa (ör. atölye hazır olamadı) yanıt verilmez; ana site süre dolunca eski yönteme (yeniden yükleme) döner.
        Promise.resolve().then(() => select(id)).then(() => reply(true), () => {});
      } catch { /* yok say */ }
    }
    win.addEventListener('message', onMessage);
    return onMessage;
  }
  const api = { TYPE, ORIGINS, EVENTS, PRODUCTS, PREVIEW_ORIGIN, targetOrigin, payload, commandOrigins, siteCommand, listen, create };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const events = create(root);
  root.HijyenLabAtolyeEvents = Object.freeze({ ...api, send: events.send });
  const doc = root.document;
  if (!doc) return;
  // Ürün seçimi product-ui.js'teki selectProduct ile yapılır (tasarım korunur, yeni ambalajda yerleşim onayı istenir).
  // Atölye henüz yükleniyorsa (ürün betikleri çalışmadan) gelen komut, sayfa hazır olunca uygulanır; böylece erken tıklama kaybolmaz.
  let ready = doc.readyState === 'complete' || (doc.readyState === 'interactive' && typeof root.selectProduct === 'function');
  const waiting = [];
  function markReady() { if (ready) return; ready = true; for (const go of waiting.splice(0)) go(); }
  doc.addEventListener('DOMContentLoaded', markReady, { once: true });
  root.addEventListener('load', markReady, { once: true });
  function whenReady() { return ready ? Promise.resolve() : new Promise((resolve, reject) => { waiting.push(resolve); root.setTimeout(() => reject(Error('zaman aşımı')), 20000); }); }
  listen(root, id => whenReady().then(() => {
    if (typeof root.selectProduct !== 'function') throw Error('hazır değil');
    return root.selectProduct(id);
  }));
  // Logo/görsel yüklendi: dosya seçildiğinde (dosya adı ya da içerik gönderilmez).
  doc.addEventListener('change', e => {
    const input = e.target;
    if (input && input.tagName === 'INPUT' && input.type === 'file' && input.files && input.files.length && ['unifiedUpload', 'photoUpload', 'upload'].includes(input.id)) events.send('hl_atolye_logo');
  }, true);
})(typeof window !== 'undefined' ? window : globalThis);
