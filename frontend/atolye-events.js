/* Atölye, hijyenlab.com sayfasına iframe ile gömülüyken üst sayfaya ölçüm olayı bildirir (GA'yı üst sayfa yükler).
   Biçim: window.parent.postMessage({type:'hl_atolye', event, params}, hedefOrigin)
   - Yalnız iframe içindeyken (window.parent !== window) ve üst sayfa https://www.hijyenlab.com veya https://hijyenlab.com ise.
   - Olaylar: hl_atolye_logo, hl_atolye_urun (params.hl_urun), hl_atolye_teklif (params.hl_adim), hl_atolye_paylas (hl_yontem, hl_icerik),
     hl_atolye_isitici (teklife ısıtıcı eklendi), hl_atolye_numune (numune formu WhatsApp'a gönderildi),
     hl_atolye_whatsapp (WhatsApp'a ya da yurt dışı ısıtıcı sayfasında e-postaya geçildi; params.hl_icerik: teklif | yardim,
     params.hl_yontem: mesaj | sistem | eposta).
   - Her olayda params.hl_dil. Kişisel veri (ad, telefon, e-posta, dosya adı, logo) hiçbir zaman yok: parametreler izin listesinden.
   Ters yön (ana site → atölye): {type:'hl_site', komut:'urun', urun:'BM545'} gelirse ürün, tasarım korunarak değişir;
   yanıt {type:'hl_atolye', event:'hl_atolye_urun_hazir', params:{hl_dil, hl_urun, hl_sonuc:'tamam'|'gecersiz'}} mesajı gönderenin origin'ine gider.
   Yalnız üst çerçeveden (e.source === parent) ve hijyenlab.com'dan kabul edilir; atölye github.io önizlemesinde çalışıyorsa önizleme origin'i de.
   GA olayı olmayan yükseklik bildirimi: {type:'hl_atolye', event:'hl_atolye_yukseklik', params:{yukseklik:<px tamsayı>}}; iframe içindeyken,
   içerik yüksekliği ≥8 px değişince, en çok ≈5/sn, üst çerçevenin origin'ine (hijyenlab.com; önizlemede github.io önizleme origin'i de).
   Aynı hedefe (GA olayı değil): {type:'hl_atolye', event:'hl_atolye_tasarim', params:{hl_var:true|false}} — tasarım başlayınca true, sıfırlanınca false.
   Numune komutu: {type:'hl_site', komut:'numune'} gelirse (aynı origin doğrulaması) tasarım korunarak numune formu açılır ve görünür alana kaydırılır;
   yanıt (GA olayı değil) {type:'hl_atolye', event:'hl_atolye_numune_acildi', params:{hl_dil, hl_sonuc:'tamam'|'gecersiz'}} gönderenin origin'ine gider.
   Ürün komutu geçerliyse hemen {type:'hl_atolye', event:'hl_atolye_urun_alindi', params:{hl_dil, hl_urun}}, ürün hazır olunca hl_atolye_urun_hazir.
   Açılış (GA olayı değil): atölye hazır olunca (hl:ready) {type:'hl_atolye', event:'hl_atolye_hazir', params:{hl_dil}} üst çerçevenin origin'ine
   gider; ana site isterse bunun üzerine iframe.focus() çağırır. Atölye penceresi ilk kez klavyeyle/programla odak alınca (fareyle tıklama değil)
   ve odak henüz bir öğede değilse, odak görünen ilk başlığa (tabindex=-1) taşınır; ekran okuyucuya "Tasarım Atölyesi açıldı" duyurulur.
   Atölye GA/gtag yüklemez, çerez/depolama kullanmaz; izin (consent) üst sayfanın işidir. */
(function (root) {
  'use strict';
  const TYPE = 'hl_atolye';
  const ORIGINS = Object.freeze(['https://www.hijyenlab.com', 'https://hijyenlab.com']);
  const EVENTS = Object.freeze(['hl_atolye_logo', 'hl_atolye_urun', 'hl_atolye_teklif', 'hl_atolye_paylas', 'hl_atolye_isitici', 'hl_atolye_numune', 'hl_atolye_whatsapp']);
  const LANGS = Object.freeze(['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']);
  // Katalog ürünleri + BM41 ısıtıcı dolap (logo gerekmez; heater-product.js açar, ürün kataloğunda değildir).
  const PRODUCTS = Object.freeze(['BM12', 'BM11', 'BM13', 'BM15', 'BM545', 'BM21', 'OSHIBORI'].concat('BM41'));
  const STEPS = Object.freeze(['teklif_gorseli', 'talep']);
  // İndirme/paylaşma ölçümü: yöntem ve içerik (tasarım görseli ya da teklif görseli). Görselin kendisi hiçbir zaman gönderilmez.
  const SHARE_METHODS = Object.freeze(['png', 'pdf', 'sistem', 'whatsapp', 'eposta', 'baglanti']);
  const SHARE_CONTENT = Object.freeze(['tasarim', 'teklif']);
  const WHATSAPP_CONTENT = Object.freeze(['teklif', 'yardim']);
  const WHATSAPP_METHODS = Object.freeze(['mesaj', 'sistem', 'eposta']);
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
  // Ana siteden gelen komutu kabul edecek origin'ler. Önizleme origin'i yalnız atölyenin kendisi o önizlemede çalışırken geçerli.
  function commandOrigins(selfOrigin) { return selfOrigin === PREVIEW_ORIGIN ? ORIGINS.concat(PREVIEW_ORIGIN) : ORIGINS.slice(); }
  // Ana siteden gelen komutu doğrular: {type:'hl_site', komut:'urun', urun}. Geçerliyse ürün kimliği, değilse '' döner; tanınmayan mesajda null.
  function siteCommand(data) {
    if (!data || typeof data !== 'object' || data.type !== 'hl_site' || data.komut !== 'urun') return null;
    const id = typeof data.urun === 'string' ? data.urun.trim().toUpperCase() : '';
    return PRODUCTS.includes(id) ? id : '';
  }
  // Ana siteden numune formu açma komutu mu: {type:'hl_site', komut:'numune'}.
  function isSampleCommand(data) { return !!data && typeof data === 'object' && data.type === 'hl_site' && data.komut === 'numune'; }
  // Olay dışı (GA'ya gitmeyen) mesajların hedefi: doğrudan üst çerçevenin origin'i, komut kabul edilen origin'lerden biriyse.
  // Atölye github.io önizlemesinde çalışıyorsa önizleme origin'i de geçerli (commandOrigins ile aynı mantık).
  function parentOrigin(referrer, ancestorOrigins, selfOrigin) {
    const parent = ancestorOrigins && ancestorOrigins.length ? String(ancestorOrigins[0]) : null;
    const candidate = parent !== null ? parent : originOf(referrer);
    return commandOrigins(selfOrigin).includes(candidate) ? candidate : null;
  }
  // İçerik yüksekliği bildirimi (GA olayı değil): üst sayfa iframe yüksekliğini buna göre ayarlar.
  const HEIGHT_STEP = 8, HEIGHT_INTERVAL = 200;
  // Tasarım başladı / sıfırlandı bildirimi (GA olayı değil).
  function designMessage(has) { return { type: TYPE, event: 'hl_atolye_tasarim', params: { hl_var: !!has } }; }
  // Yalnız değişimde gönderir; ilk "yok" durumu gönderilmez (başlangıç zaten yok).
  function designWatcher(post) {
    let last = false;
    return { check(has) { const value = !!has; if (value === last) return false; last = value; post(designMessage(value)); return true; }, last: () => last };
  }
  function heightMessage(px) {
    const n = Math.ceil(Number(px));
    return Number.isFinite(n) && n > 0 ? { type: TYPE, event: 'hl_atolye_yukseklik', params: { yukseklik: n } } : null;
  }
  // En az HEIGHT_STEP px değişimde ve en çok HEIGHT_INTERVAL ms'de bir (≈5/sn) gönderir; aradaki son değer süre dolunca gider.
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
  // Ana site → atölye ürün değiştirme. select(id) ürünü seçen işlevdir (Promise dönebilir).
  // openSample() numune formunu açar (true/false ya da Promise); verilmezse numune komutu 'gecersiz' yanıtlanır.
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
        // Komut alındı: ürün değişimi başlamadan hemen bildirilir (ana site bekleme göstergesini buna göre açar). GA olayı değil.
        try { e.source.postMessage({ type: TYPE, event: 'hl_atolye_urun_alindi', params: { hl_dil: LANGS.includes(win.HLI18n && win.HLI18n.lang) ? win.HLI18n.lang : 'tr', hl_urun: id } }, e.origin); } catch { /* yok say */ }
        // Seçim başarısızsa (ör. atölye hazır olamadı) yanıt verilmez; ana site süre dolunca eski yönteme (yeniden yükleme) döner.
        Promise.resolve().then(() => select(id)).then(() => reply(true), () => {});
      } catch { /* yok say */ }
    }
    win.addEventListener('message', onMessage);
    return onMessage;
  }
  // Açılış bildirimi (GA olayı değil).
  function readyMessage(lang) { return { type: TYPE, event: 'hl_atolye_hazir', params: { hl_dil: LANGS.includes(lang) ? lang : 'tr' } }; }
  // Açılışta odaklanacak başlık: karşılama başlığı, yoksa görünen ilk bölüm başlığı (h1). Gizli (hidden/display:none) olan atlanır.
  function openingTarget(doc) {
    if (!doc) return null;
    const list = [doc.getElementById('welcomeTitle')].concat(Array.from(doc.querySelectorAll('main h1')));
    return list.find(el => el && typeof el.getClientRects === 'function' && el.getClientRects().length > 0) || null;
  }
  // Odak henüz bir öğede değilse (body/yok) başlığa taşır; başarılıysa true.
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
  // Ürün seçimi product-ui.js'teki selectProduct ile yapılır (tasarım korunur, yeni ambalajda yerleşim onayı istenir).
  // Atölye henüz yükleniyorsa (ürün betikleri çalışmadan) gelen komut, sayfa hazır olunca uygulanır; böylece erken tıklama kaybolmaz.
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
  // iframe içindeyken içerik yüksekliğini üst sayfaya bildir (ResizeObserver; ≥8 px değişim, en çok ≈5/sn).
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
    // Tasarım var/yok: app.js hasCustomerDesign() ~400 ms aralıkla yoklanır, yalnız değişince gönderilir.
    const design = designWatcher(postToParent);
    root.setInterval(() => { try { if (typeof root.hasCustomerDesign === 'function') design.check(root.hasCustomerDesign()); } catch { /* yok say */ } }, 400);
  }
  // Açılış: iframe içindeyken hazır bildirimi, ilk klavye/program odağında başlığa odak, ekran okuyucu duyurusu.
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
      // Boş bölge önce eklenir, metin kısa süre sonra yazılır: ekran okuyucular yalnız değişimi duyurur.
      root.setTimeout(() => { live.textContent = root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t('Tasarım Atölyesi açıldı') : 'Tasarım Atölyesi açıldı'; }, 150);
      root.setTimeout(() => { live.textContent = ''; }, 6000);
      if (typeof doc.hasFocus === 'function' && doc.hasFocus()) onFocus();
      else root.addEventListener('focus', onFocus, { once: true });
    };
    if (root.HijyenLabBoot && root.HijyenLabBoot.ready) open();
    else { doc.addEventListener('hl:ready', open, { once: true }); root.addEventListener('load', () => root.setTimeout(open, 3000), { once: true }); }
  }
  // Logo/görsel yüklendi: dosya seçildiğinde (dosya adı ya da içerik gönderilmez).
  doc.addEventListener('change', e => {
    const input = e.target;
    if (input && input.tagName === 'INPUT' && input.type === 'file' && input.files && input.files.length && ['unifiedUpload', 'photoUpload', 'upload'].includes(input.id)) events.send('hl_atolye_logo');
  }, true);
})(typeof window !== 'undefined' ? window : globalThis);
