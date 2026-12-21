/* HijyenLab atölye paketi: oshibori-fx.js, atolye-events.js, product-catalog.js, declared-quote.js, product-geometry.js, background.js, pantone-data.js, pantone.js, package-photo.js, photo-frame.js, photo-ink-separation.js, photo.js, illuminated-sign.js, quote-basis.js, upload-format.js, ink-extraction.js, white-carrier.js, flat-artwork.js, flexo-policy.js, flexo-design-proposal.js, flexo-preview-adapter.js, print-inks.js, screenshot-artwork.js, technical-frame.js, processing-session.js, photo-fidelity.js, print-renderer.js, mark-orientation.js, light-surface.js, colored-fidelity.js, placement.js, visible-artwork.js, flat-placement-evidence.js, quote-layout.js, combined-inks.js, shipping-location.js, unprinted-flow.js, source-context.js, kraft-photo.js, photo-candidate-quality.js, standard-photo.js, print-policy.js, logo-settle.js, journey-motion.js, content-safety.js, source-package-ground.js, logo-design.js, text-design.js, film-finish.js */
;
/* TCMB USD selling snapshot. No saved rate, fallback, or mixed-currency arithmetic. */
(function(root){'use strict';
let snapshot=null,pending=null;
function today(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
function valid(value,now=new Date()){
 if(!value||value.currency!=='USD'||value.baseCurrency!=='TRY'||value.rateType!=='ForexSelling'||value.source!=='TCMB'||value.sourceUrl!=='https://www.tcmb.gov.tr/kurlar/today.xml'||!Number.isFinite(value.rate)||value.rate<=0||value.rate>100000||value.requestedDate!==today(now))return false;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value.rateDate)||value.rateDate>value.requestedDate||!Number.isFinite(Date.parse(value.fetchedAt))||today(new Date(value.fetchedAt))!==value.requestedDate||Date.parse(value.fetchedAt)>now.getTime()+60000)return false;
 const fetched=Date.parse(value.fetchedAt);if(now.getTime()-fetched>300000)return false;const cutoff=Date.parse(value.requestedDate+'T15:30:00+03:00');if(fetched<cutoff&&now.getTime()>=cutoff)return false;
 if(!Number.isFinite(Date.parse(value.rateDate+'T00:00:00Z')))return false;
 if(new Date(value.rateDate+'T00:00:00Z').toISOString().slice(0,10)!==value.rateDate)return false;
 const age=(Date.parse(value.requestedDate)-Date.parse(value.rateDate))/86400000;
 return age>=0&&age<=10&&value.isPreviousPublication===(value.rateDate<value.requestedDate);
}
function get(){return valid(snapshot)?snapshot:null;}
function accept(value){if(!valid(value))throw Error('Güncel TCMB döviz satış kuru doğrulanamadı.');snapshot=Object.freeze({...value});return snapshot;}
async function request(){if(get())return get();if(pending)return pending;pending=(async()=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const response=await fetch('/api/exchange-rate',{cache:'no-store',credentials:'same-origin',signal:controller.signal});if(!response.ok)throw Error('TCMB kuru alınamadı. Fiyat oluşturulmadı; yeniden deneyin.');return accept(await response.json());}finally{clearTimeout(timer);}})();try{return await pending;}finally{pending=null;}}
function note(value){return value?.source==='TCMB'&&Number.isFinite(value.rate)?'Birim: 1 USD + KDV · TCMB döviz satış: '+value.rate.toLocaleString('tr-TR',{minimumFractionDigits:4,maximumFractionDigits:6})+' TL · Kur tarihi: '+value.rateDate+(value.isPreviousPublication?' (son yayımlanan kur)':''):'';}
const api=Object.freeze({today,valid,get,accept,request,note});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OshiboriFX=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Atölye, hijyenlab.com sayfasına iframe ile gömülüyken üst sayfaya ölçüm olayı bildirir (GA'yı üst sayfa yükler).
   Biçim: window.parent.postMessage({type:'hl_atolye', event, params}, hedefOrigin)
   - Yalnız iframe içindeyken (window.parent !== window) ve üst sayfa https://www.hijyenlab.com veya https://hijyenlab.com ise.
   - Olaylar: hl_atolye_logo, hl_atolye_urun (params.hl_urun), hl_atolye_teklif (params.hl_adim), hl_atolye_paylas (hl_yontem, hl_icerik),
     hl_atolye_isitici (teklife ısıtıcı eklendi), hl_atolye_numune (numune formu WhatsApp'a gönderildi),
     hl_atolye_whatsapp (WhatsApp'a geçildi; params.hl_icerik: teklif | yardim, params.hl_yontem: mesaj | sistem).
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
  const WHATSAPP_METHODS = Object.freeze(['mesaj', 'sistem']);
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
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module or Node regression harness. */
/* Verified product choices and commercial rules only; preview geometry is maintained separately. */
(function(root){'use strict';
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const child of Object.values(value))freeze(child);Object.freeze(value);}return value;}
function make(id,label,type,towelDimensions,oppDimensions,frontAsset,backAsset,white,colored,minimum,unitsPerBox){
 const priceRules=freeze({revision:id==='BM11'?'BM11-2026-11-01-r2':id==='BM13'?id+'-2026-10-31-r1':id==='BM12'?'BM12-2026-10-29-r1':id+'-2026-10-23-v4',product:id,source:id==='BM11'?'23 Ekim 2026 kullanıcı onaylı renkli zemin +0,50 TL; kayıtlı minimum/koli ve ortak uygulama kuralları':id==='BM13'?'Eylül 2026 müşteri satış tarifesi; kayıtlı ürün minimum/koli koşulları; 31 Ekim ortak uygulama kuralları':id==='BM12'?'29 Ekim 2026 kullanıcı fiyat onayı; diğer koşullar 23 Ekim 2026 v4 listesi':'23 Ekim 2026 v4 fiyat listesi; kullanıcı tarafından doğrulanan ürün koşulları',minimum:{white:minimum,colored:10000},unitsPerBox,whiteUnitKurus:white,coloredUnitKurus:colored,get coloredSurchargeKurus(){return this.coloredUnitKurus-this.whiteUnitKurus;},platePerInkKurus:100000,freightPerBoxKurus:20000,vatPercent:20,get vat(){return this.vatPercent/100;},maxQuantity:1000000});
 return freeze({id,label,type,towelDimensions,oppDimensions,frontAsset,backAsset,priceRules});
}
const fx=typeof module!=='undefined'&&module.exports?require('./oshibori-fx.js'):root.OshiboriFX;
function oshiboriRules(rate=fx?.get()){
 const ready=!!fx?.valid(rate),unit=ready?Number((rate.rate*100).toFixed(4)):null;
 return freeze({revision:'OSHIBORI-2026-11-01-r1',product:'OSHIBORI',source:'1 Kasım 2026 kullanıcı onayı; TCMB döviz satış kuru',currency:'TRY',sourceUnitPrice:{currency:'USD',minorUnits:100},fxSnapshot:ready?{...rate}:null,fxPending:!ready,minimum:{white:3000,colored:3000},unitsPerBox:250,whiteUnitKurus:unit,coloredUnitKurus:unit,coloredSurchargeKurus:0,platePerInkKurus:100000,freightPerBoxKurus:20000,vatPercent:20,vat:.2,maxQuantity:1000000});
}
const oshibori=freeze({id:'OSHIBORI',manufacturerCode:null,label:'Oshibori · 22,5 × 24,5 cm Pamuk Havlu',type:'oshibori',towelDimensions:[22.5,24.5],oppDimensions:[16,17],frontAsset:'assets/bm12-blank.png',backAsset:'assets/bm12-back-blank.png',material:'%100 pamuk',weightGramsPerTowel:15,productionCity:'Denizli',get priceRules(){return oshiboriRules();}});
const items=freeze([
 make('BM12','25 × 30 cm Rulo Islak Havlu','rulo',[25,30],[16,17],'assets/bm12-blank.png','assets/bm12-back-blank.png',290,330,5200,400),
 make('BM11','30 × 30 cm Rulo Islak Havlu','rulo',[30,30],[16,17],'assets/bm12-blank.png','assets/bm12-back-blank.png',350,400,5200,400),
 make('BM13','30 × 35 cm Rulo Islak Havlu','rulo',[30,35],[16,17],'assets/bm12-blank.png','assets/bm12-back-blank.png',380,430,5200,400),
 make('BM15','25 × 25 cm Rulo Islak Havlu','rulo',[25,25],[14,17],'assets/bm15-front.png','assets/bm15-back.png',250,300,5000,500),
 make('BM21','7 × 12 cm Islak Mendil','mendil',null,[7,12],'assets/bm21-soft-satin-blank.png','assets/bm21-soft-satin-blank.png',140,140,10000,1000),
 make('BM545','20 × 25 cm Katlı Islak Havlu','katlı',[20,25],[14,19],'assets/bm545-front.png','assets/bm545-back.png',240,290,5000,625),
 oshibori
]);
function get(id){const item=items.find(item=>item.id===id);if(!item)throw Error('Bu ürün için doğrulanmış ürün ve fiyat kuralı yok.');return item;}
function rules(id,rate){return id==='OSHIBORI'?oshiboriRules(rate):get(id).priceRules;}
function validRules(value){try{if(value?.product==='OSHIBORI'&&(!fx?.valid(value.fxSnapshot)||value.fxPending||value.currency!=='TRY'))return false;return JSON.stringify(value)===JSON.stringify(rules(value.product,value.fxSnapshot));}catch{return false;}}
// Commercial facts used by the request form and the server copy (scripts/sync-commercial-rules.mjs).
// Unprinted (blank) towels ship with a fixed scent: wet wipes Yeşil çay, towels Flambeau; Oshibori is chosen by the customer.
const UNPRINTED_FRAGRANCE=freeze({BM12:'flambau',BM11:'flambau',BM13:'flambau',BM15:'flambau',BM545:'flambau',BM21:'green_tea',OSHIBORI:null});
function commercialSummary(){const ids=items.map(i=>i.id),pick=f=>freeze(Object.fromEntries(ids.map(id=>[id,f(rules(id))])));return freeze({products:freeze(ids.slice()),minimumWhite:pick(r=>r.minimum.white),minimumColored:pick(r=>r.minimum.colored),cartons:pick(r=>r.unitsPerBox),unprintedFragrance:UNPRINTED_FRAGRANCE});}
// ?urun=<kod>: geçerli ürün kodu (büyük/küçük harf duyarsız) önceden seçilir; geçersiz değer yok sayılır.
function idFromQuery(search){let value=null;try{value=new URLSearchParams(String(search||'')).get('urun');}catch{return null;}if(typeof value!=='string')return null;const id=value.trim().toUpperCase();return items.some(item=>item.id===id)?id:null;}
// Tarayıcıda gösterilen ambalaj görselleri WebP (denetim Y5: ~1,3 MB PNG yerine ~50-140 KB; boyut ve saydamlık aynı,
// saydamlık kayıpsız). PNG asıl kaynak olarak kalır: testler ve ürün geometrisi PNG'yi okur, WebP açılamazsa PNG'ye dönülür.
const WEB_ASSETS=freeze(Object.fromEntries(['bm12-blank','bm12-back-blank','bm15-front','bm15-back','bm21-soft-satin-blank','bm545-front','bm545-back'].map(n=>['assets/'+n+'.png','assets/'+n+'.webp'])));
function webAsset(path){return WEB_ASSETS[path]||path;}
const api=freeze({items,get,rules,validRules,commercialSummary,idFromQuery,webAsset,WEB_ASSETS,defaultId:'BM12'});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ProductCatalog=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Customer statement, not uploaded artwork or press approval. No storage or network. */
(function(root){'use strict';
const VERSION='declared-inks-v1';
function valid(value){return !!value&&Object.prototype.toString.call(value)==='[object Object]'&&Object.keys(value).sort().join(',')==='count,ground,version'&&value.version===VERSION&&['white','colored'].includes(value.ground)&&Number.isInteger(value.count)&&value.count>=1&&value.count<=3;}
function error(value){return valid(value)?'':'Otomatik fiyat için toplam 1, 2 veya 3 baskı rengini seçin. 4+ veya emin olmadığınız renkler için bizimle görüşün.';}
function create(ground='white',count=null){return {version:VERSION,ground,count};}
function snapshotValid(s){
 if(!s||s.quoteSource!=='customer-declared'||s.printMode!=='printed'||!valid(s.declaration)||s.design!==null||s.rear!==null||s.inkCount!==String(s.declaration.count)||s.designApproval!==false||!s.rules||s.ruleVersion!==s.rules.revision||!s.price||s.price.ruleRevision!==s.ruleVersion)return false;
 const catalog=typeof require==='function'?require('./product-catalog.js'):root.ProductCatalog;
 if(!catalog||!catalog.items.some(item=>item.id===s.product))return false;
 if(s.product==='OSHIBORI'){if(typeof catalog.validRules!=='function'||!catalog.validRules(s.rules))return false;}else{
 const canonical=catalog.get(s.product).priceRules;
 if(JSON.stringify(s.rules)!==JSON.stringify(canonical))return false;
 }
 if(!['string','number'].includes(typeof s.quantity)||!/^\d+$/.test(String(s.quantity)))return false;
 if(!s.lead||!['customer','contact','phone','province'].every(k=>typeof s.lead[k]==='string'&&s.lead[k].trim())||s.lead.phone.replace(/\D/g,'').length<7)return false;
 const locations=typeof require==='function'?require('./shipping-location.js'):root.ShippingLocation;
 if(!locations||locations.error(s.lead.province,s.lead.district))return false;
 if(!['flambau','green_tea','bodrum_mandarin','lemon'].includes(s.fragrance?.id)||s.fragrance.productFamily!==(s.product==='BM21'?'wet_wipes':s.product==='OSHIBORI'?'oshibori':'towels'))return false;
 const r=s.rules,q=Number(s.quantity),p=s.price,min=r.minimum?.[s.declaration.ground];
 if(!['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI'].includes(s.product)||!Number.isSafeInteger(q)||q<min||q>r.maxQuantity||!Number.isSafeInteger(r.unitsPerBox)||r.unitsPerBox<1||s.cliche!=='new')return false;
 const boxes=Math.ceil(q/r.unitsPerBox),base=s.product==='OSHIBORI'?Math.round(q*r.whiteUnitKurus):q*r.whiteUnitKurus,color=s.declaration.ground==='white'?0:q*(r.coloredUnitKurus-r.whiteUnitKurus),plate=s.declaration.count*r.platePerInkKurus,shipping=s.lead?.province==='Muğla'&&s.lead?.district==='Bodrum'?0:boxes*r.freightPerBoxKurus;
 return [base,color,plate,shipping].every(Number.isSafeInteger)&&p.base===base&&p.color===color&&p.plate===plate&&p.shipping===shipping&&p.boxes===boxes&&p.subtotal===base+color+plate+shipping&&p.plateUnknown===false&&JSON.stringify(p.rules)===JSON.stringify(r);
}
const api=Object.freeze({VERSION,valid,error,create,snapshotValid});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DeclaredQuote=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Viewed-source preview silhouettes, not certified physical printing dimensions. */
(function(root){'use strict';
// BM21 material coefficients are visual preview tuning, not measured physical gloss.
// Both faces and all grounds share this profile; white retains the approved asset.
const profiles={
 BM21:{material:Object.freeze({finish:'soft-satin',diffuseFloor:.72,specularPeak:8,specularStart:.90,specularPower:1.6}),source:{width:1140,height:665},sourceRect:{x:56,y:296,width:1140,height:658},front:[[0,0],[1,0],[1,1],[0,1]],back:[[0,0],[1,0],[1,1],[0,1]],rear:{source:{width:1140,height:665},safe:{upper:{x:90,y:85,width:960,height:490}},seamless:true}},
 BM12:{area:{left:280,right:1320,top:210,bottom:640}},
 BM15:{source:{width:2060,height:763},front:[[.025,.095],[.04,.095],[.12,.19],[.24,.185],[.50,.185],[.88,.185],[.90,.165],[.97,.095],[.972,.105],[.972,.905],[.965,.915],[.89,.855],[.70,.845],[.50,.83],[.27,.84],[.13,.86],[.10,.87],[.025,.915]],back:[[.035,.10],[.10,.17],[.33,.18],[.60,.17],[.88,.17],[.968,.095],[.968,.93],[.89,.885],[.69,.865],[.48,.86],[.30,.885],[.105,.89],[.035,.935]],rear:{source:{width:2060,height:763},safe:{upper:{x:330,y:157,width:1400,height:175},seam:{x:68,y:362,width:1930,height:100}}}},
 BM545:{source:{width:1635,height:962},front:[[.03,.09],[.11,.175],[.125,.181],[.145,.173],[.49,.175],[.66,.19],[.87,.175],[.89,.16],[.972,.09],[.972,.955],[.89,.91],[.87,.905],[.65,.905],[.49,.885],[.15,.895],[.11,.915],[.10,.91],[.03,.955]],back:[[.043,.095],[.125,.175],[.29,.19],[.48,.18],[.84,.175],[.865,.185],[.88,.175],[.962,.095],[.962,.91],[.88,.875],[.86,.87],[.67,.86],[.49,.85],[.28,.865],[.115,.87],[.043,.91]],rear:{source:{width:1616,height:973},safe:{upper:{x:291,y:205,width:1034,height:192},seam:{x:65,y:430,width:1495,height:130}}}}
};
// User confirmed identical outer packets; only the inner cloth dimensions differ.
profiles.OSHIBORI=profiles.BM11=profiles.BM13=profiles.BM12;
function isStandardRulo(id){return get(id)===profiles.BM12;}
function get(id){if(!profiles[id])throw Error('Ürün geometrisi bulunamadı.');return profiles[id];}
function frame(id){const p=get(id);if(isStandardRulo(id))return {x:100,y:107,width:1400,height:636};const scale=Math.min(1400/p.source.width,700/p.source.height),width=p.source.width*scale,height=p.source.height*scale;return{x:(1600-width)/2,y:(850-height)/2,width,height};}
function area(id){if(isStandardRulo(id))return {...profiles.BM12.area};const f=frame(id);if(id==='BM21')return{left:f.x+f.width*.09,right:f.x+f.width*.91,top:f.y+f.height*.14,bottom:f.y+f.height*.86};return{left:f.x+f.width*.18,right:f.x+f.width*.82,top:f.y+f.height*.25,bottom:f.y+f.height*.78};}
function clip(ctx,id,side,width,height,x=0,y=0){const points=get(id)[side];if(!points)throw Error('Ürün dış hat profili bulunamadı.');ctx.beginPath();points.forEach(([a,b],i)=>i?ctx.lineTo(x+a*width,y+b*height):ctx.moveTo(x+a*width,y+b*height));ctx.closePath();ctx.clip();}
const api={get,frame,area,clip,isStandardRulo};if(typeof module!=='undefined')module.exports=api;else root.ProductGeometry=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Deterministic, client-only background classification and reversible edge mask. */
(function(root){
'use strict';
const distance=(a,b)=>Math.sqrt((a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2);
const hex=rgb=>'#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function edgeMask(data,w,h,rgb,tolerance=32){const seen=new Uint8Array(w*h),mask=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;function add(i){if(i<0||i>=w*h||seen[i])return;seen[i]=1;const j=i*4;if(data[j+3]<20||distance([data[j],data[j+1],data[j+2]],rgb)<=tolerance){mask[i]=1;queue[tail++]=i;}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}while(head<tail){const i=queue[head++];if(i%w)add(i-1);if(i%w<w-1)add(i+1);add(i-w);add(i+w);}return {mask,count:tail};}
// Classification-scale connectivity is not permission to erase at a different
// scale. Recompute against original pixels and fail closed on disagreement.
function assessMaskAgreement(data,w,h,detection){
 if(!detection||detection.maskAllowed===false||!['white','color'].includes(detection.kind)||!Array.isArray(detection.rgb)||data.length!==w*h*4)
  return {allowed:false,reason:'ground-mask-not-authorized'};
 const region=edgeMask(data,w,h,detection.rgb,detection.tolerance||32),actual=region.count/(w*h),expected=detection.connected;
 if(!Number.isFinite(expected))return {...region,allowed:false,reason:'missing-mask-evidence',actual};
 const delta=Math.abs(actual-expected),allowed=delta<=.08&&(Math.min(actual,expected)>=.25||delta<=Math.max(.025,expected*.4));
 return {...region,allowed,reason:allowed?'scale-consistent-ground':'mask-scale-disagreement',actual,expected};
}
// Compare the outer colour with several inward contours and the whole plane.
// A framing stroke can dominate the border without being removable ground.
function inspectFramedGround(data,w,h,edgeRGB){
 if(Math.min(w,h)<64||w*h>160000)return null;
 const bins=new Map();let total=0;
 const pad=Math.max(1,Math.round(Math.min(w,h)*.025));
 for(let y=pad;y<h-pad;y++)for(let x=pad;x<w-pad;x++){
  const i=(y*w+x)*4;if(data[i+3]<240)continue;total++;
  const rgb=[data[i],data[i+1],data[i+2]],key=rgb.map(v=>Math.round(v/16)).join(',');
  if(!bins.has(key))bins.set(key,{n:0,sum:[0,0,0]});const b=bins.get(key);b.n++;rgb.forEach((v,k)=>b.sum[k]+=v);
 }
 const winner=[...bins.values()].sort((a,b)=>b.n-a.n)[0];
 if(!winner||winner.n/total<.5)return null;
 const rgb=winner.sum.map(v=>Math.round(v/winner.n));if(distance(rgb,edgeRGB)<80)return null;
 const contours=[.025,.04,.06].map(f=>{
  const p=Math.max(1,Math.round(Math.min(w,h)*f));let n=0,edge=0,plane=0;
  function sample(x,y){const i=(y*w+x)*4;if(data[i+3]<240)return;n++;const c=[data[i],data[i+1],data[i+2]];if(distance(c,edgeRGB)<32)edge++;if(distance(c,rgb)<28)plane++;}
  for(let x=p;x<w-p;x++){sample(x,p);sample(x,h-1-p);}for(let y=p+1;y<h-1-p;y++){sample(p,y);sample(w-1-p,y);}
  return {inset:f,edgeFraction:edge/Math.max(1,n),planeFraction:plane/Math.max(1,n)};
 });
 if(contours.filter(c=>c.edgeFraction<.35&&c.planeFraction>.65).length<2)return null;
 const flat=inspectFlatGraphic(data,w,h);if(!flat.flatGraphic)return null;
 return {rgb,color:hex(rgb),interiorFraction:winner.n/total,contours};
}
function analyze(data,w,h){if(w<2||h<2||data.length!==w*h*4)return {kind:'ambiguous',reason:'invalid'};const sides=[[],[],[],[]],border=Math.max(1,Math.floor(Math.min(w,h)*.025));let allTransparent=0;for(let i=3;i<data.length;i+=4)if(data[i]<32)allTransparent++;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4,p=[data[j],data[j+1],data[j+2],data[j+3]];if(y<border)sides[0].push(p);if(x>=w-border)sides[1].push(p);if(y>=h-border)sides[2].push(p);if(x<border)sides[3].push(p);}const edges=sides.flat(),transparent=edges.filter(p=>p[3]<32).length/edges.length;if(allTransparent/(w*h)>=.025||(transparent>=.25&&allTransparent/(w*h)>=.005))return {kind:'transparent',color:'#ffffff',rgb:[255,255,255],confidence:transparent};const opaque=edges.filter(p=>p[3]>240);if(opaque.length/edges.length<.8)return {kind:'ambiguous',reason:'mixed-alpha'};const bins=new Map();for(const p of opaque){const key=p.slice(0,3).map(v=>Math.floor(v/16)).join(',');if(!bins.has(key))bins.set(key,[]);bins.get(key).push(p);}const candidates=[...bins.values()].sort((a,b)=>b.length-a.length).slice(0,12);let best=[];for(const group of candidates){const center=[0,1,2].map(k=>group.reduce((s,p)=>s+p[k],0)/group.length);const cluster=opaque.filter(p=>distance(p,center)<=28);if(cluster.length>best.length)best=cluster;}if(!best.length)return {kind:'ambiguous',reason:'no-color'};const rgb=[0,1,2].map(k=>{const values=best.map(p=>p[k]).sort((a,b)=>a-b);return values[Math.floor(values.length/2)];});const coverage=opaque.filter(p=>distance(p,rgb)<=30).length/edges.length;const perSide=sides.map(side=>side.filter(p=>p[3]>240&&distance(p,rgb)<=30).length/side.length);const region=edgeMask(data,w,h,rgb,32),connected=region.count/(w*h);const lumBins=new Uint32Array(16);let foreground=0;for(let i=0;i<w*h;i++){if(!region.mask[i]&&data[i*4+3]>240){const j=i*4,lum=Math.round((data[j]+data[j+1]+data[j+2])/3);lumBins[Math.min(15,Math.floor(lum/16))]++;foreground++;}}let entropy=0;for(const n of lumBins){if(n){const p=n/foreground;entropy-=p*Math.log2(p);}}if(foreground/(w*h)>.25&&entropy>2.7)return {kind:'ambiguous',reason:'photo-or-proof',suggestedColor:hex(rgb),confidence:coverage};const frame=inspectFramedGround(data,w,h,rgb);if(frame){const white=Math.min(...frame.rgb)>=245&&Math.max(...frame.rgb)-Math.min(...frame.rgb)<=12;return {kind:white?'white':'color',reason:'preserved-frame-ground',color:white?'#ffffff':frame.color,sourceGroundColor:frame.color,rgb:frame.rgb,confidence:frame.interiorFraction,connected:0,maskAllowed:false,preserveArtwork:true,groundEvidence:frame,edgeRGB:rgb};}const coherentSmall=Math.min(w,h)>=32&&Math.min(w,h)<64&&w*h<=32000&&coverage>=.85&&perSide.filter(v=>v>=.95).length>=3&&connected>=.65&&inspectFlatGraphic(data,w,h).flatGraphic;if(!coherentSmall&&(coverage<.8||Math.min(...perSide)<.65||connected<.12))return {kind:'ambiguous',reason:'nonuniform',suggestedColor:hex(rgb),confidence:coverage};const white=Math.min(...rgb)>=245&&Math.max(...rgb)-Math.min(...rgb)<=12;return {kind:white?'white':'color',color:white?'#ffffff':hex(rgb),rgb,confidence:coverage,connected,tolerance:32,...(coherentSmall?{reason:'coherent-small-flat-ground',sourceLimited:true}: {})};}
// A flat edge colour is not proof of a flat digital logo. Paper fibres and
// photographic noise can share its average RGB. This routes to photo review;
// it does NOT infer white paper, change pixels, or claim semantic recognition.
function inspectSurface(data,w,h,detection){
 const empty={photoLike:false,reason:'insufficient-background-evidence'};
 if(!detection||!['white','color'].includes(detection.kind)||!detection.rgb||w<96||h<96||w*h>160000||data.length!==w*h*4)return empty;
 const mask=edgeMask(data,w,h,detection.rgb,35).mask,tiles=new Map(),residuals=[];
 const lum=i=>(data[i*4]+data[i*4+1]+data[i*4+2])/3;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const i=y*w+x,ids=[i,i-1,i+1,i-w,i+w];
  if(!ids.every(j=>mask[j]&&data[j*4+3]>240))continue;
  const values=ids.map(lum),range=Math.max(...values)-Math.min(...values);
  // Exclude print edges, not shadows by their brightness or hue.
  if(range>=18)continue;
  const residual=Math.abs(values[0]-(values[1]+values[2]+values[3]+values[4])/4);
  const key=Math.floor(y/20)*Math.ceil(w/20)+Math.floor(x/20);
  if(!tiles.has(key))tiles.set(key,[]);tiles.get(key).push(residual);residuals.push(residual);
 }
 const median=a=>{a.sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
 const eligible=[...tiles.values()].filter(a=>a.length>=120);
 if(eligible.length<8||residuals.length<w*h*.25)return empty;
 const medianResidual=median(residuals),texturedTileFraction=eligible.filter(a=>median(a)>=1.25).length/eligible.length;
 return {photoLike:medianResidual>=1.25&&texturedTileFraction>=.55,reason:'edge-connected-surface-texture',medianResidual,texturedTileFraction,sampledPixels:residuals.length,tiles:eligible.length};
}
// Evidence for a ready flat graphic, independent of how much blank margin it has.
// Sample stable interiors, not JPEG/antialiased edge colours. This is a routing
// hint, never an extraction mask; screenshots/context are checked first.
function inspectFlatGraphic(data,w,h){
 const no={flatGraphic:false};
 if(w<32||h<32||w*h>160000||data.length!==w*h*4)return no;
 const bins=new Map();let total=0,stable=0;
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const i=y*w+x;if(data[i*4+3]<240)continue;total++;
  const ids=[i,i-2,i+2,i-2*w,i+2*w];
  if(![0,1,2].every(k=>{const v=ids.map(j=>data[j*4+k]);return Math.max(...v)-Math.min(...v)<=8;}))continue;
  stable++;const rgb=[0,1,2].map(k=>data[i*4+k]),key=rgb.map(v=>Math.round(v/16)).join(',');
  if(!bins.has(key))bins.set(key,{n:0,sum:[0,0,0]});const b=bins.get(key);b.n++;rgb.forEach((v,k)=>b.sum[k]+=v);
 }
 if(!total||stable/total<.35)return {...no,stableFraction:stable/Math.max(1,total)};
 const groups=[...bins.values()].sort((a,b)=>b.n-a.n),palette=[];let represented=0;
 for(const b of groups){const rgb=b.sum.map(v=>v/b.n);if(palette.some(c=>distance(c,rgb)<=20)){represented+=b.n;continue;}if(palette.length<6){palette.push(rgb);represented+=b.n;}}
 // At native small sizes a genuine stroke may never contain a 5px cross.
 // Admit an extra palette endpoint only from a coherent 3px line, not from
 // isolated extrema/noise, and only in the bounded low-resolution path.
 let thinStrokeSamples=0;
 if(Math.min(w,h)<64&&w*h<=32000){
  const thinBins=new Map();
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const i=y*w+x,rgb=[0,1,2].map(k=>data[i*4+k]);
   if(data[i*4+3]<240||palette.some(c=>distance(c,rgb)<60))continue;
   const pairs=[[i-1,i+1],[i-w,i+w],[i-w-1,i+w+1],[i-w+1,i+w-1]];
   if(!pairs.some(ids=>ids.every(j=>data[j*4+3]>240&&distance(rgb,[0,1,2].map(k=>data[j*4+k]))<=24)))continue;
   const key=rgb.map(v=>Math.round(v/24)).join(',');
   if(!thinBins.has(key))thinBins.set(key,{n:0,sum:[0,0,0]});
   const b=thinBins.get(key);b.n++;rgb.forEach((v,k)=>b.sum[k]+=v);
  }
  for(const b of [...thinBins.values()].sort((a,b)=>b.n-a.n)){
   if(b.n<Math.max(8,w*h*.0015))continue;
   const rgb=b.sum.map(v=>v/b.n);
   if(palette.length<6&&!palette.some(c=>distance(c,rgb)<=40)){palette.push(rgb);thinStrokeSamples+=b.n;}
  }
 }
 const concentration=represented/stable;
 let covered=0,transitions=0,opaque=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;if(data[i*4+3]<240)continue;opaque++;const rgb=[0,1,2].map(k=>data[i*4+k]);
  if(palette.some(c=>distance(c,rgb)<=24)){covered++;continue;}
  // Antialias/JPEG colours must lie between nearby palette colours at a real
  // spatial edge. A smooth gradient cannot explain its whole surface this way.
  const neighbors=[Math.max(0,x-2)+y*w,Math.min(w-1,x+2)+y*w,x+Math.max(0,y-2)*w,x+Math.min(h-1,y+2)*w].map(j=>[0,1,2].map(k=>data[j*4+k]));
  if(!neighbors.some(c=>distance(c,rgb)>28))continue;
  let explained=false;for(let a=0;a<palette.length&&!explained;a++)for(let b=a+1;b<palette.length;b++){
   const p=palette[a],v=palette[b].map((c,k)=>c-p[k]),den=v.reduce((n,c)=>n+c*c,0);if(!den)continue;
   const t=Math.max(0,Math.min(1,v.reduce((n,c,k)=>n+c*(rgb[k]-p[k]),0)/den));
   if(distance(rgb,p.map((c,k)=>c+t*v[k]))<=36){explained=true;break;}
  }
  if(explained)transitions++;
 }
 const paletteCoverage=covered/Math.max(1,opaque),explainedCoverage=(covered+transitions)/Math.max(1,opaque);
 return {flatGraphic:concentration>=.975&&paletteCoverage>=.72&&explainedCoverage>=.96,stableFraction:stable/total,concentration,paletteCoverage,explainedCoverage,paletteSize:palette.length,thinStrokeSamples};
}
// On a tightly cropped, textured single surface, a tiny subtitle is not the
// whole visible marking. Compare against SOURCE coordinates, before transforms.
function sourceRetention(data,w,h,detection,box,sourceW,sourceH){
 const surface=inspectSurface(data,w,h,detection);
 if(!surface.photoLike)return {applicable:false};
 if(!Array.isArray(box)||box.length!==4||!box.every(Number.isFinite)||!(sourceW>0&&sourceH>0))return {applicable:true,ok:false,reason:'missing-source-region'};
 const bg=detection.rgb,bgLum=(bg[0]+bg[1]+bg[2])/3;let total=0,inside=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const j=(y*w+x)*4;if(data[j+3]<240)continue;
  const rgb=[data[j],data[j+1],data[j+2]],lum=(rgb[0]+rgb[1]+rgb[2])/3;
  if(!(bgLum-lum>35||(distance(rgb,bg)>55&&Math.max(...rgb)-Math.min(...rgb)>35)))continue;
  total++;const sx=(x+.5)*sourceW/w,sy=(y+.5)*sourceH/h;
  if(sx>=box[0]&&sx<box[2]&&sy>=box[1]&&sy<box[3])inside++;
 }
 const retainedFraction=total?inside/total:0;
 return {applicable:true,ok:total>=24&&retainedFraction>=.9,retainedFraction,total,inside,reason:'source-marking-coverage',surface};
}
// Digital artwork on a large clean white exterior can contain shaded letters.
// This evidence does not flatten gradients or authorize photographic extraction.
function inspectWhiteGraphic(data,w,h,detection){
 if(data?.length!==w*h*4||w<32||h<32||w*h>160000||detection?.kind!=='white'||detection.maskAllowed===false)return false;
 const mask=edgeMask(data,w,h,[255,255,255],12);if(mask.count/(w*h)<.65)return false;
 let left=w,top=h,right=0,bottom=0,count=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(mask.mask[i]||data[i*4+3]<240)continue;count++;left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
 if(count<24||left<2||top<2||right>w-3||bottom>h-3)return false;
 return !inspectSurface(data,w,h,detection).photoLike;
}
// A ready logo file on a clean white exterior (PNG or JPEG) is not a photographed
// sign. Same evidence the upload router uses for a clean native surface, limited
// to a confident white exterior; JPEG noise is absorbed by the flat-graphic checks.
function inspectWhiteFlatFile(data,w,h){
 if(data?.length!==w*h*4||w<32||h<32||w*h>160000)return false;
 const detection=analyze(data,w,h);
 if(detection.kind!=='white'||!(detection.confidence>=.95)||inspectSurface(data,w,h,detection).photoLike)return false;
 return inspectFlatGraphic(data,w,h).flatGraphic||inspectWhiteGraphic(data,w,h,detection);
}
// Özgün çözünürlükteki düz palet: kayıpsız logo dosyasında piksellerin neredeyse tamamı birkaç renkte toplanır (ince ağ,
// tram, çizgi deseni dahil). Küçültülünce bu ince yapı gri ara tonlara dönüşüp fotoğraf gibi görünebilir; bu ölçüm
// küçültmeden (yumuşatmasız) yapılır. Fotoğraf ve ekran görüntüsünde en kalabalık 6 renk kutusu bu payın çok altındadır.
function inspectNativePalette(data,w,h){
 if(data?.length!==w*h*4||w<16||h<16)return {flat:false,coverage:0,colors:0};
 const bins=new Map();let n=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<=240)continue;n++;const k=(data[i]>>3)<<10|(data[i+1]>>3)<<5|(data[i+2]>>3);bins.set(k,(bins.get(k)||0)+1);}
 if(n<256)return {flat:false,coverage:0,colors:bins.size};
 const top=[...bins.values()].sort((a,b)=>b-a).slice(0,6).reduce((a,b)=>a+b,0),coverage=top/n;
 return {flat:coverage>=.97,coverage,colors:bins.size};
}
const api={analyze,edgeMask,assessMaskAgreement,hex,inspectSurface,inspectFlatGraphic,sourceRetention,inspectWhiteGraphic,inspectWhiteFlatFile,inspectNativePalette};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BackgroundAnalysis=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Approximate community RGB references; see licenses/. Not official Pantone data. */
window.PANTONE_APPROX_DATA=[{"code":"100 C","hex":"#f6eb61","rgb":[246,235,97]},{"code":"101 C","hex":"#f7ea48","rgb":[247,234,72]},{"code":"102 C","hex":"#fce300","rgb":[252,227,0]},{"code":"103 C","hex":"#c5a900","rgb":[197,169,0]},{"code":"104 C","hex":"#af9800","rgb":[175,152,0]},{"code":"105 C","hex":"#897a27","rgb":[137,122,39]},{"code":"106 C","hex":"#f9e547","rgb":[249,229,71]},{"code":"107 C","hex":"#fbe122","rgb":[251,225,34]},{"code":"108 C","hex":"#fedb00","rgb":[254,219,0]},{"code":"109 C","hex":"#ffd100","rgb":[255,209,0]},{"code":"110 C","hex":"#daaa00","rgb":[218,170,0]},{"code":"111 C","hex":"#aa8a00","rgb":[170,138,0]},{"code":"112 C","hex":"#9c8412","rgb":[156,132,18]},{"code":"113 C","hex":"#fae053","rgb":[250,224,83]},{"code":"114 C","hex":"#fbde40","rgb":[251,222,64]},{"code":"115 C","hex":"#fdda25","rgb":[253,218,37]},{"code":"116 C","hex":"#ffcd00","rgb":[255,205,0]},{"code":"117 C","hex":"#c99700","rgb":[201,151,0]},{"code":"118 C","hex":"#ac8400","rgb":[172,132,0]},{"code":"119 C","hex":"#897322","rgb":[137,115,34]},{"code":"120 C","hex":"#fbdb65","rgb":[251,219,101]},{"code":"121 C","hex":"#fcd757","rgb":[252,215,87]},{"code":"122 C","hex":"#fed141","rgb":[254,209,65]},{"code":"123 C","hex":"#ffc72c","rgb":[255,199,44]},{"code":"124 C","hex":"#eaaa00","rgb":[234,170,0]},{"code":"125 C","hex":"#b58500","rgb":[181,133,0]},{"code":"126 C","hex":"#9a7611","rgb":[154,118,17]},{"code":"127 C","hex":"#f3dd6d","rgb":[243,221,109]},{"code":"128 C","hex":"#f3d54e","rgb":[243,213,78]},{"code":"129 C","hex":"#f3d03e","rgb":[243,208,62]},{"code":"130 C","hex":"#f2a900","rgb":[242,169,0]},{"code":"131 C","hex":"#cc8a00","rgb":[204,138,0]},{"code":"132 C","hex":"#a07400","rgb":[160,116,0]},{"code":"133 C","hex":"#6c571b","rgb":[108,87,27]},{"code":"134 C","hex":"#fdd26e","rgb":[253,210,110]},{"code":"135 C","hex":"#ffc658","rgb":[255,198,88]},{"code":"136 C","hex":"#ffbf3f","rgb":[255,191,63]},{"code":"137 C","hex":"#ffa400","rgb":[255,164,0]},{"code":"138 C","hex":"#de7c00","rgb":[222,124,0]},{"code":"139 C","hex":"#af6d04","rgb":[175,109,4]},{"code":"140 C","hex":"#74531c","rgb":[116,83,28]},{"code":"141 C","hex":"#f2c75c","rgb":[242,199,92]},{"code":"142 C","hex":"#f1be48","rgb":[241,190,72]},{"code":"143 C","hex":"#f1b434","rgb":[241,180,52]},{"code":"144 C","hex":"#ed8b00","rgb":[237,139,0]},{"code":"145 C","hex":"#cf7f00","rgb":[207,127,0]},{"code":"146 C","hex":"#a76d11","rgb":[167,109,17]},{"code":"147 C","hex":"#715c2a","rgb":[113,92,42]},{"code":"148 C","hex":"#fecb8b","rgb":[254,203,139]},{"code":"149 C","hex":"#ffc27b","rgb":[255,194,123]},{"code":"150 C","hex":"#ffb25b","rgb":[255,178,91]},{"code":"151 C","hex":"#ff8200","rgb":[255,130,0]},{"code":"152 C","hex":"#e57200","rgb":[229,114,0]},{"code":"153 C","hex":"#be6a14","rgb":[190,106,20]},{"code":"154 C","hex":"#9b5a1a","rgb":[155,90,26]},{"code":"155 C","hex":"#efd19f","rgb":[239,209,159]},{"code":"156 C","hex":"#efbe7d","rgb":[239,190,125]},{"code":"157 C","hex":"#eca154","rgb":[236,161,84]},{"code":"158 C","hex":"#e87722","rgb":[232,119,34]},{"code":"159 C","hex":"#cb6015","rgb":[203,96,21]},{"code":"160 C","hex":"#a1561c","rgb":[161,86,28]},{"code":"161 C","hex":"#603d20","rgb":[96,61,32]},{"code":"162 C","hex":"#ffbe9f","rgb":[255,190,159]},{"code":"163 C","hex":"#ff9d6e","rgb":[255,157,110]},{"code":"164 C","hex":"#ff7f41","rgb":[255,127,65]},{"code":"165 C","hex":"#ff6720","rgb":[255,103,32]},{"code":"166 C","hex":"#e35205","rgb":[227,82,5]},{"code":"167 C","hex":"#be531c","rgb":[190,83,28]},{"code":"168 C","hex":"#73391d","rgb":[115,57,29]},{"code":"169 C","hex":"#ffb3ab","rgb":[255,179,171]},{"code":"170 C","hex":"#ff8674","rgb":[255,134,116]},{"code":"171 C","hex":"#ff5c39","rgb":[255,92,57]},{"code":"172 C","hex":"#fa4616","rgb":[250,70,22]},{"code":"173 C","hex":"#cf4520","rgb":[207,69,32]},{"code":"174 C","hex":"#963821","rgb":[150,56,33]},{"code":"175 C","hex":"#6b3529","rgb":[107,53,41]},{"code":"176 C","hex":"#ffb1bb","rgb":[255,177,187]},{"code":"177 C","hex":"#ff808b","rgb":[255,128,139]},{"code":"178 C","hex":"#ff585d","rgb":[255,88,93]},{"code":"179 C","hex":"#e03c31","rgb":[224,60,49]},{"code":"180 C","hex":"#be3a34","rgb":[190,58,52]},{"code":"181 C","hex":"#81312f","rgb":[129,49,47]},{"code":"182 C","hex":"#fabbcb","rgb":[250,187,203]},{"code":"183 C","hex":"#fc9bb3","rgb":[252,155,179]},{"code":"184 C","hex":"#f65275","rgb":[246,82,117]},{"code":"185 C","hex":"#e4002b","rgb":[228,0,43]},{"code":"186 C","hex":"#c8102e","rgb":[200,16,46]},{"code":"187 C","hex":"#a6192e","rgb":[166,25,46]},{"code":"188 C","hex":"#76232f","rgb":[118,35,47]},{"code":"189 C","hex":"#f8a3bc","rgb":[248,163,188]},{"code":"190 C","hex":"#f67599","rgb":[246,117,153]},{"code":"191 C","hex":"#ef426f","rgb":[239,66,111]},{"code":"192 C","hex":"#e40046","rgb":[228,0,70]},{"code":"193 C","hex":"#bf0d3e","rgb":[191,13,62]},{"code":"194 C","hex":"#9b2743","rgb":[155,39,67]},{"code":"196 C","hex":"#ecc7cd","rgb":[236,199,205]},{"code":"197 C","hex":"#e89cae","rgb":[232,156,174]},{"code":"198 C","hex":"#df4661","rgb":[223,70,97]},{"code":"199 C","hex":"#d50032","rgb":[213,0,50]},{"code":"200 C","hex":"#ba0c2f","rgb":[186,12,47]},{"code":"201 C","hex":"#9d2235","rgb":[157,34,53]},{"code":"202 C","hex":"#862633","rgb":[134,38,51]},{"code":"203 C","hex":"#ecb3cb","rgb":[236,179,203]},{"code":"204 C","hex":"#e782a9","rgb":[231,130,169]},{"code":"205 C","hex":"#e0457b","rgb":[224,69,123]},{"code":"206 C","hex":"#ce0037","rgb":[206,0,55]},{"code":"207 C","hex":"#a50034","rgb":[165,0,52]},{"code":"208 C","hex":"#862041","rgb":[134,32,65]},{"code":"209 C","hex":"#6f263d","rgb":[111,38,61]},{"code":"210 C","hex":"#f99fc9","rgb":[249,159,201]},{"code":"211 C","hex":"#f57eb6","rgb":[245,126,182]},{"code":"212 C","hex":"#f04e98","rgb":[240,78,152]},{"code":"213 C","hex":"#e31c79","rgb":[227,28,121]},{"code":"214 C","hex":"#ce0f69","rgb":[206,15,105]},{"code":"215 C","hex":"#ac145a","rgb":[172,20,90]},{"code":"216 C","hex":"#7d2248","rgb":[125,34,72]},{"code":"217 C","hex":"#eabedb","rgb":[234,190,219]},{"code":"218 C","hex":"#e56db1","rgb":[229,109,177]},{"code":"219 C","hex":"#da1984","rgb":[218,25,132]},{"code":"220 C","hex":"#a50050","rgb":[165,0,80]},{"code":"221 C","hex":"#910048","rgb":[145,0,72]},{"code":"222 C","hex":"#6c1d45","rgb":[108,29,69]},{"code":"223 C","hex":"#ef95cf","rgb":[239,149,207]},{"code":"224 C","hex":"#eb6fbd","rgb":[235,111,189]},{"code":"225 C","hex":"#df1995","rgb":[223,25,149]},{"code":"226 C","hex":"#d00070","rgb":[208,0,112]},{"code":"227 C","hex":"#aa0061","rgb":[170,0,97]},{"code":"228 C","hex":"#890c58","rgb":[137,12,88]},{"code":"229 C","hex":"#672146","rgb":[103,33,70]},{"code":"230 C","hex":"#f4a6d7","rgb":[244,166,215]},{"code":"231 C","hex":"#f277c6","rgb":[242,119,198]},{"code":"232 C","hex":"#e93cac","rgb":[233,60,172]},{"code":"233 C","hex":"#c6007e","rgb":[198,0,126]},{"code":"234 C","hex":"#a20067","rgb":[162,0,103]},{"code":"235 C","hex":"#840b55","rgb":[132,11,85]},{"code":"236 C","hex":"#f1a7dc","rgb":[241,167,220]},{"code":"237 C","hex":"#ec86d0","rgb":[236,134,208]},{"code":"238 C","hex":"#e45dbf","rgb":[228,93,191]},{"code":"239 C","hex":"#db3eb1","rgb":[219,62,177]},{"code":"240 C","hex":"#c5299b","rgb":[197,41,155]},{"code":"241 C","hex":"#af1685","rgb":[175,22,133]},{"code":"242 C","hex":"#80225f","rgb":[128,34,95]},{"code":"243 C","hex":"#eab8e4","rgb":[234,184,228]},{"code":"244 C","hex":"#e59bdc","rgb":[229,155,220]},{"code":"245 C","hex":"#dd7fd3","rgb":[221,127,211]},{"code":"246 C","hex":"#c724b1","rgb":[199,36,177]},{"code":"247 C","hex":"#bb16a3","rgb":[187,22,163]},{"code":"248 C","hex":"#a51890","rgb":[165,24,144]},{"code":"249 C","hex":"#80286c","rgb":[128,40,108]},{"code":"250 C","hex":"#e7bae4","rgb":[231,186,228]},{"code":"251 C","hex":"#dd9cdf","rgb":[221,156,223]},{"code":"252 C","hex":"#c964cf","rgb":[201,100,207]},{"code":"253 C","hex":"#ad1aac","rgb":[173,26,172]},{"code":"254 C","hex":"#981e97","rgb":[152,30,151]},{"code":"255 C","hex":"#72246c","rgb":[114,36,108]},{"code":"256 C","hex":"#d6bfdd","rgb":[214,191,221]},{"code":"257 C","hex":"#c6a1cf","rgb":[198,161,207]},{"code":"258 C","hex":"#8c4799","rgb":[140,71,153]},{"code":"259 C","hex":"#6d2077","rgb":[109,32,119]},{"code":"260 C","hex":"#642667","rgb":[100,38,103]},{"code":"261 C","hex":"#5d295f","rgb":[93,41,95]},{"code":"262 C","hex":"#51284f","rgb":[81,40,79]},{"code":"263 C","hex":"#d7c6e6","rgb":[215,198,230]},{"code":"264 C","hex":"#c1a7e2","rgb":[193,167,226]},{"code":"265 C","hex":"#9063cd","rgb":[144,99,205]},{"code":"266 C","hex":"#753bbd","rgb":[117,59,189]},{"code":"267 C","hex":"#5f249f","rgb":[95,36,159]},{"code":"268 C","hex":"#582c83","rgb":[88,44,131]},{"code":"269 C","hex":"#512d6d","rgb":[81,45,109]},{"code":"270 C","hex":"#b4b5df","rgb":[180,181,223]},{"code":"271 C","hex":"#9595d2","rgb":[149,149,210]},{"code":"272 C","hex":"#7474c1","rgb":[116,116,193]},{"code":"273 C","hex":"#24125f","rgb":[36,18,95]},{"code":"274 C","hex":"#221551","rgb":[34,21,81]},{"code":"275 C","hex":"#211747","rgb":[33,23,71]},{"code":"276 C","hex":"#221c35","rgb":[34,28,53]},{"code":"277 C","hex":"#abcae9","rgb":[171,202,233]},{"code":"278 C","hex":"#8bb8e8","rgb":[139,184,232]},{"code":"279 C","hex":"#418fde","rgb":[65,143,222]},{"code":"280 C","hex":"#012169","rgb":[1,33,105]},{"code":"281 C","hex":"#00205b","rgb":[0,32,91]},{"code":"282 C","hex":"#041e42","rgb":[4,30,66]},{"code":"283 C","hex":"#92c1e9","rgb":[146,193,233]},{"code":"284 C","hex":"#6cace4","rgb":[108,172,228]},{"code":"285 C","hex":"#0072ce","rgb":[0,114,206]},{"code":"286 C","hex":"#0032a0","rgb":[0,50,160]},{"code":"287 C","hex":"#003087","rgb":[0,48,135]},{"code":"288 C","hex":"#002d72","rgb":[0,45,114]},{"code":"289 C","hex":"#0c2340","rgb":[12,35,64]},{"code":"290 C","hex":"#b9d9eb","rgb":[185,217,235]},{"code":"291 C","hex":"#9bcbeb","rgb":[155,203,235]},{"code":"292 C","hex":"#69b3e7","rgb":[105,179,231]},{"code":"293 C","hex":"#003da5","rgb":[0,61,165]},{"code":"294 C","hex":"#002f6c","rgb":[0,47,108]},{"code":"295 C","hex":"#002855","rgb":[0,40,85]},{"code":"296 C","hex":"#051c2c","rgb":[5,28,44]},{"code":"297 C","hex":"#71c5e8","rgb":[113,197,232]},{"code":"298 C","hex":"#41b6e6","rgb":[65,182,230]},{"code":"299 C","hex":"#00a3e0","rgb":[0,163,224]},{"code":"300 C","hex":"#005eb8","rgb":[0,94,184]},{"code":"301 C","hex":"#004b87","rgb":[0,75,135]},{"code":"302 C","hex":"#003b5c","rgb":[0,59,92]},{"code":"303 C","hex":"#002a3a","rgb":[0,42,58]},{"code":"304 C","hex":"#9adbe8","rgb":[154,219,232]},{"code":"305 C","hex":"#59cbe8","rgb":[89,203,232]},{"code":"306 C","hex":"#00b5e2","rgb":[0,181,226]},{"code":"307 C","hex":"#006ba6","rgb":[0,107,166]},{"code":"308 C","hex":"#00587c","rgb":[0,88,124]},{"code":"309 C","hex":"#003b49","rgb":[0,59,73]},{"code":"310 C","hex":"#6ad1e3","rgb":[106,209,227]},{"code":"311 C","hex":"#05c3dd","rgb":[5,195,221]},{"code":"312 C","hex":"#00a9ce","rgb":[0,169,206]},{"code":"313 C","hex":"#0092bc","rgb":[0,146,188]},{"code":"314 C","hex":"#007fa3","rgb":[0,127,163]},{"code":"315 C","hex":"#00677f","rgb":[0,103,127]},{"code":"316 C","hex":"#004851","rgb":[0,72,81]},{"code":"317 C","hex":"#b1e4e3","rgb":[177,228,227]},{"code":"318 C","hex":"#88dbdf","rgb":[136,219,223]},{"code":"319 C","hex":"#2cccd3","rgb":[44,204,211]},{"code":"320 C","hex":"#009ca6","rgb":[0,156,166]},{"code":"321 C","hex":"#008c95","rgb":[0,140,149]},{"code":"322 C","hex":"#007377","rgb":[0,115,119]},{"code":"323 C","hex":"#005f61","rgb":[0,95,97]},{"code":"324 C","hex":"#9cdbd9","rgb":[156,219,217]},{"code":"325 C","hex":"#64ccc9","rgb":[100,204,201]},{"code":"326 C","hex":"#00b2a9","rgb":[0,178,169]},{"code":"327 C","hex":"#008675","rgb":[0,134,117]},{"code":"328 C","hex":"#007367","rgb":[0,115,103]},{"code":"329 C","hex":"#00685e","rgb":[0,104,94]},{"code":"330 C","hex":"#00534c","rgb":[0,83,76]},{"code":"331 C","hex":"#a7e6d7","rgb":[167,230,215]},{"code":"332 C","hex":"#8ce2d0","rgb":[140,226,208]},{"code":"333 C","hex":"#3cdbc0","rgb":[60,219,192]},{"code":"334 C","hex":"#009775","rgb":[0,151,117]},{"code":"335 C","hex":"#007b5f","rgb":[0,123,95]},{"code":"336 C","hex":"#00664f","rgb":[0,102,79]},{"code":"337 C","hex":"#8fd6bd","rgb":[143,214,189]},{"code":"338 C","hex":"#6eceb2","rgb":[110,206,178]},{"code":"339 C","hex":"#00b388","rgb":[0,179,136]},{"code":"340 C","hex":"#00965e","rgb":[0,150,94]},{"code":"341 C","hex":"#007a53","rgb":[0,122,83]},{"code":"342 C","hex":"#006747","rgb":[0,103,71]},{"code":"343 C","hex":"#115740","rgb":[17,87,64]},{"code":"344 C","hex":"#a0dab3","rgb":[160,218,179]},{"code":"345 C","hex":"#91d6ac","rgb":[145,214,172]},{"code":"346 C","hex":"#71cc98","rgb":[113,204,152]},{"code":"347 C","hex":"#009a44","rgb":[0,154,68]},{"code":"348 C","hex":"#00843d","rgb":[0,132,61]},{"code":"349 C","hex":"#046a38","rgb":[4,106,56]},{"code":"350 C","hex":"#2c5234","rgb":[44,82,52]},{"code":"351 C","hex":"#a2e4b8","rgb":[162,228,184]},{"code":"352 C","hex":"#8fe2b0","rgb":[143,226,176]},{"code":"353 C","hex":"#80e0a7","rgb":[128,224,167]},{"code":"354 C","hex":"#00b140","rgb":[0,177,64]},{"code":"355 C","hex":"#009739","rgb":[0,151,57]},{"code":"356 C","hex":"#007a33","rgb":[0,122,51]},{"code":"357 C","hex":"#215732","rgb":[33,87,50]},{"code":"358 C","hex":"#addc91","rgb":[173,220,145]},{"code":"359 C","hex":"#a1d884","rgb":[161,216,132]},{"code":"360 C","hex":"#6cc24a","rgb":[108,194,74]},{"code":"361 C","hex":"#43b02a","rgb":[67,176,42]},{"code":"362 C","hex":"#509e2f","rgb":[80,158,47]},{"code":"363 C","hex":"#4c8d2b","rgb":[76,141,43]},{"code":"364 C","hex":"#4a7729","rgb":[74,119,41]},{"code":"365 C","hex":"#c2e189","rgb":[194,225,137]},{"code":"366 C","hex":"#b7dd79","rgb":[183,221,121]},{"code":"367 C","hex":"#a4d65e","rgb":[164,214,94]},{"code":"368 C","hex":"#78be21","rgb":[120,190,33]},{"code":"369 C","hex":"#64a70b","rgb":[100,167,11]},{"code":"370 C","hex":"#658d1b","rgb":[101,141,27]},{"code":"371 C","hex":"#546223","rgb":[84,98,35]},{"code":"372 C","hex":"#d4ec8e","rgb":[212,236,142]},{"code":"373 C","hex":"#cdea80","rgb":[205,234,128]},{"code":"374 C","hex":"#c5e86c","rgb":[197,232,108]},{"code":"375 C","hex":"#97d700","rgb":[151,215,0]},{"code":"376 C","hex":"#84bd00","rgb":[132,189,0]},{"code":"377 C","hex":"#7a9a01","rgb":[122,154,1]},{"code":"378 C","hex":"#59621d","rgb":[89,98,29]},{"code":"379 C","hex":"#e2e868","rgb":[226,232,104]},{"code":"380 C","hex":"#dbe442","rgb":[219,228,66]},{"code":"381 C","hex":"#cedc00","rgb":[206,220,0]},{"code":"382 C","hex":"#c4d600","rgb":[196,214,0]},{"code":"383 C","hex":"#a8ad00","rgb":[168,173,0]},{"code":"384 C","hex":"#949300","rgb":[148,147,0]},{"code":"385 C","hex":"#787121","rgb":[120,113,33]},{"code":"386 C","hex":"#e9ec6b","rgb":[233,236,107]},{"code":"387 C","hex":"#e3e935","rgb":[227,233,53]},{"code":"388 C","hex":"#e0e722","rgb":[224,231,34]},{"code":"389 C","hex":"#d0df00","rgb":[208,223,0]},{"code":"390 C","hex":"#b5bd00","rgb":[181,189,0]},{"code":"391 C","hex":"#9a9500","rgb":[154,149,0]},{"code":"392 C","hex":"#827a04","rgb":[130,122,4]},{"code":"393 C","hex":"#f0ec74","rgb":[240,236,116]},{"code":"394 C","hex":"#ede939","rgb":[237,233,57]},{"code":"395 C","hex":"#ece81a","rgb":[236,232,26]},{"code":"396 C","hex":"#e1e000","rgb":[225,224,0]},{"code":"397 C","hex":"#bfb800","rgb":[191,184,0]},{"code":"398 C","hex":"#ada400","rgb":[173,164,0]},{"code":"399 C","hex":"#a09200","rgb":[160,146,0]},{"code":"400 C","hex":"#c4bfb6","rgb":[196,191,182]},{"code":"401 C","hex":"#afa9a0","rgb":[175,169,160]},{"code":"402 C","hex":"#9d968d","rgb":[157,150,141]},{"code":"403 C","hex":"#8c857b","rgb":[140,133,123]},{"code":"404 C","hex":"#776e64","rgb":[119,110,100]},{"code":"405 C","hex":"#696158","rgb":[105,97,88]},{"code":"406 C","hex":"#c4bcb7","rgb":[196,188,183]},{"code":"408 C","hex":"#978c87","rgb":[151,140,135]},{"code":"409 C","hex":"#857874","rgb":[133,120,116]},{"code":"410 C","hex":"#746661","rgb":[116,102,97]},{"code":"411 C","hex":"#5e514d","rgb":[94,81,77]},{"code":"412 C","hex":"#382f2d","rgb":[56,47,45]},{"code":"413 C","hex":"#babbb1","rgb":[186,187,177]},{"code":"414 C","hex":"#a8a99e","rgb":[168,169,158]},{"code":"415 C","hex":"#919388","rgb":[145,147,136]},{"code":"416 C","hex":"#7e7f74","rgb":[126,127,116]},{"code":"417 C","hex":"#65665c","rgb":[101,102,92]},{"code":"418 C","hex":"#51534a","rgb":[81,83,74]},{"code":"419 C","hex":"#212322","rgb":[33,35,34]},{"code":"420 C","hex":"#c7c9c7","rgb":[199,201,199]},{"code":"421 C","hex":"#b2b4b2","rgb":[178,180,178]},{"code":"422 C","hex":"#9ea2a2","rgb":[158,162,162]},{"code":"423 C","hex":"#898d8d","rgb":[137,141,141]},{"code":"424 C","hex":"#707372","rgb":[112,115,114]},{"code":"425 C","hex":"#545859","rgb":[84,88,89]},{"code":"426 C","hex":"#25282a","rgb":[37,40,42]},{"code":"427 C","hex":"#d0d3d4","rgb":[208,211,212]},{"code":"428 C","hex":"#c1c6c8","rgb":[193,198,200]},{"code":"429 C","hex":"#a2aaad","rgb":[162,170,173]},{"code":"430 C","hex":"#7c878e","rgb":[124,135,142]},{"code":"431 C","hex":"#5b6770","rgb":[91,103,112]},{"code":"432 C","hex":"#333f48","rgb":[51,63,72]},{"code":"433 C","hex":"#1d252d","rgb":[29,37,45]},{"code":"434 C","hex":"#d0c4c5","rgb":[208,196,197]},{"code":"435 C","hex":"#c1b2b6","rgb":[193,178,182]},{"code":"436 C","hex":"#ab989d","rgb":[171,152,157]},{"code":"437 C","hex":"#7b6469","rgb":[123,100,105]},{"code":"438 C","hex":"#584446","rgb":[88,68,70]},{"code":"439 C","hex":"#453536","rgb":[69,53,54]},{"code":"440 C","hex":"#382e2c","rgb":[56,46,44]},{"code":"441 C","hex":"#bec6c4","rgb":[190,198,196]},{"code":"442 C","hex":"#a2acab","rgb":[162,172,171]},{"code":"443 C","hex":"#919d9d","rgb":[145,157,157]},{"code":"444 C","hex":"#717c7d","rgb":[113,124,125]},{"code":"445 C","hex":"#505759","rgb":[80,87,89]},{"code":"446 C","hex":"#3f4443","rgb":[63,68,67]},{"code":"447 C","hex":"#373a36","rgb":[55,58,54]},{"code":"448 C","hex":"#4a412a","rgb":[74,65,42]},{"code":"449 C","hex":"#524627","rgb":[82,70,39]},{"code":"450 C","hex":"#594a25","rgb":[89,74,37]},{"code":"451 C","hex":"#9b945f","rgb":[155,148,95]},{"code":"452 C","hex":"#b0aa7e","rgb":[176,170,126]},{"code":"453 C","hex":"#bfbb98","rgb":[191,187,152]},{"code":"454 C","hex":"#cac7a7","rgb":[202,199,167]},{"code":"455 C","hex":"#695b24","rgb":[105,91,36]},{"code":"456 C","hex":"#a28e2a","rgb":[162,142,42]},{"code":"457 C","hex":"#b89d18","rgb":[184,157,24]},{"code":"458 C","hex":"#d9c756","rgb":[217,199,86]},{"code":"459 C","hex":"#decd63","rgb":[222,205,99]},{"code":"460 C","hex":"#e4d77e","rgb":[228,215,126]},{"code":"461 C","hex":"#e9df97","rgb":[233,223,151]},{"code":"462 C","hex":"#5c462b","rgb":[92,70,43]},{"code":"463 C","hex":"#744f28","rgb":[116,79,40]},{"code":"464 C","hex":"#8b5b29","rgb":[139,91,41]},{"code":"465 C","hex":"#b9975b","rgb":[185,151,91]},{"code":"466 C","hex":"#c6aa76","rgb":[198,170,118]},{"code":"467 C","hex":"#d3bc8d","rgb":[211,188,141]},{"code":"468 C","hex":"#ddcba4","rgb":[221,203,164]},{"code":"469 C","hex":"#693f23","rgb":[105,63,35]},{"code":"470 C","hex":"#a45a2a","rgb":[164,90,42]},{"code":"471 C","hex":"#b86125","rgb":[184,97,37]},{"code":"472 C","hex":"#e59e6d","rgb":[229,158,109]},{"code":"473 C","hex":"#f0bf9b","rgb":[240,191,155]},{"code":"474 C","hex":"#f1c6a6","rgb":[241,198,166]},{"code":"475 C","hex":"#f3cfb3","rgb":[243,207,179]},{"code":"476 C","hex":"#4e3629","rgb":[78,54,41]},{"code":"477 C","hex":"#623b2a","rgb":[98,59,42]},{"code":"478 C","hex":"#713f2a","rgb":[113,63,42]},{"code":"479 C","hex":"#aa8066","rgb":[170,128,102]},{"code":"480 C","hex":"#c6a992","rgb":[198,169,146]},{"code":"481 C","hex":"#d3bba8","rgb":[211,187,168]},{"code":"482 C","hex":"#dbc8b6","rgb":[219,200,182]},{"code":"483 C","hex":"#653024","rgb":[101,48,36]},{"code":"484 C","hex":"#9a3324","rgb":[154,51,36]},{"code":"485 C","hex":"#da291c","rgb":[218,41,28]},{"code":"486 C","hex":"#e8927c","rgb":[232,146,124]},{"code":"487 C","hex":"#eaa794","rgb":[234,167,148]},{"code":"488 C","hex":"#ecbaa8","rgb":[236,186,168]},{"code":"489 C","hex":"#ecc3b2","rgb":[236,195,178]},{"code":"490 C","hex":"#5d2a2c","rgb":[93,42,44]},{"code":"491 C","hex":"#7f3035","rgb":[127,48,53]},{"code":"492 C","hex":"#8f3237","rgb":[143,50,55]},{"code":"494 C","hex":"#e9a2b2","rgb":[233,162,178]},{"code":"495 C","hex":"#f1bdc8","rgb":[241,189,200]},{"code":"496 C","hex":"#f2c6cf","rgb":[242,198,207]},{"code":"497 C","hex":"#512f2e","rgb":[81,47,46]},{"code":"498 C","hex":"#6a3735","rgb":[106,55,53]},{"code":"499 C","hex":"#7a3e3a","rgb":[122,62,58]},{"code":"500 C","hex":"#c6858f","rgb":[198,133,143]},{"code":"501 C","hex":"#daa5ad","rgb":[218,165,173]},{"code":"502 C","hex":"#e5bac1","rgb":[229,186,193]},{"code":"503 C","hex":"#e9c5c7","rgb":[233,197,199]},{"code":"504 C","hex":"#572932","rgb":[87,41,50]},{"code":"505 C","hex":"#6f2c3f","rgb":[111,44,63]},{"code":"506 C","hex":"#84344e","rgb":[132,52,78]},{"code":"507 C","hex":"#d592aa","rgb":[213,146,170]},{"code":"508 C","hex":"#e4a9bb","rgb":[228,169,187]},{"code":"509 C","hex":"#e8b3c3","rgb":[232,179,195]},{"code":"510 C","hex":"#ebbecb","rgb":[235,190,203]},{"code":"511 C","hex":"#612c51","rgb":[97,44,81]},{"code":"512 C","hex":"#833177","rgb":[131,49,119]},{"code":"513 C","hex":"#93328e","rgb":[147,50,142]},{"code":"514 C","hex":"#d48bc8","rgb":[212,139,200]},{"code":"515 C","hex":"#e2acd7","rgb":[226,172,215]},{"code":"516 C","hex":"#e6bedd","rgb":[230,190,221]},{"code":"517 C","hex":"#ebc6df","rgb":[235,198,223]},{"code":"518 C","hex":"#4b3048","rgb":[75,48,72]},{"code":"519 C","hex":"#59315f","rgb":[89,49,95]},{"code":"520 C","hex":"#642f6c","rgb":[100,47,108]},{"code":"521 C","hex":"#a57fb2","rgb":[165,127,178]},{"code":"522 C","hex":"#ba9cc5","rgb":[186,156,197]},{"code":"523 C","hex":"#c9b1d0","rgb":[201,177,208]},{"code":"524 C","hex":"#d5c2d8","rgb":[213,194,216]},{"code":"525 C","hex":"#572c5f","rgb":[87,44,95]},{"code":"526 C","hex":"#702f8a","rgb":[112,47,138]},{"code":"527 C","hex":"#8031a7","rgb":[128,49,167]},{"code":"528 C","hex":"#b580d1","rgb":[181,128,209]},{"code":"529 C","hex":"#caa2dd","rgb":[202,162,221]},{"code":"530 C","hex":"#d7b9e4","rgb":[215,185,228]},{"code":"531 C","hex":"#dfc8e7","rgb":[223,200,231]},{"code":"532 C","hex":"#1d1f2a","rgb":[29,31,42]},{"code":"533 C","hex":"#202a44","rgb":[32,42,68]},{"code":"534 C","hex":"#1b365d","rgb":[27,54,93]},{"code":"535 C","hex":"#8e9fbc","rgb":[142,159,188]},{"code":"536 C","hex":"#a2b2c8","rgb":[162,178,200]},{"code":"537 C","hex":"#bbc7d6","rgb":[187,199,214]},{"code":"538 C","hex":"#c5cfda","rgb":[197,207,218]},{"code":"539 C","hex":"#00263a","rgb":[0,38,58]},{"code":"540 C","hex":"#003057","rgb":[0,48,87]},{"code":"541 C","hex":"#003c71","rgb":[0,60,113]},{"code":"542 C","hex":"#7bafd4","rgb":[123,175,212]},{"code":"543 C","hex":"#a4c8e1","rgb":[164,200,225]},{"code":"544 C","hex":"#bdd6e6","rgb":[189,214,230]},{"code":"545 C","hex":"#c6dae7","rgb":[198,218,231]},{"code":"546 C","hex":"#072b31","rgb":[7,43,49]},{"code":"547 C","hex":"#00313c","rgb":[0,49,60]},{"code":"548 C","hex":"#003d4c","rgb":[0,61,76]},{"code":"549 C","hex":"#6ba4b8","rgb":[107,164,184]},{"code":"550 C","hex":"#8db9ca","rgb":[141,185,202]},{"code":"551 C","hex":"#a3c7d2","rgb":[163,199,210]},{"code":"552 C","hex":"#b9d3dc","rgb":[185,211,220]},{"code":"553 C","hex":"#284734","rgb":[40,71,52]},{"code":"554 C","hex":"#205c40","rgb":[32,92,64]},{"code":"555 C","hex":"#28724f","rgb":[40,114,79]},{"code":"556 C","hex":"#6fa287","rgb":[111,162,135]},{"code":"557 C","hex":"#85b09a","rgb":[133,176,154]},{"code":"558 C","hex":"#9abeaa","rgb":[154,190,170]},{"code":"559 C","hex":"#adcab8","rgb":[173,202,184]},{"code":"560 C","hex":"#1d3c34","rgb":[29,60,52]},{"code":"561 C","hex":"#00594c","rgb":[0,89,76]},{"code":"562 C","hex":"#006f62","rgb":[0,111,98]},{"code":"563 C","hex":"#6bbbae","rgb":[107,187,174]},{"code":"564 C","hex":"#86c8bc","rgb":[134,200,188]},{"code":"565 C","hex":"#a1d6ca","rgb":[161,214,202]},{"code":"566 C","hex":"#b9dcd2","rgb":[185,220,210]},{"code":"567 C","hex":"#173f35","rgb":[23,63,53]},{"code":"569 C","hex":"#00816d","rgb":[0,129,109]},{"code":"570 C","hex":"#6bcaba","rgb":[107,202,186]},{"code":"571 C","hex":"#98dbce","rgb":[152,219,206]},{"code":"572 C","hex":"#a5dfd3","rgb":[165,223,211]},{"code":"573 C","hex":"#b5e3d8","rgb":[181,227,216]},{"code":"574 C","hex":"#4e5b31","rgb":[78,91,49]},{"code":"575 C","hex":"#67823a","rgb":[103,130,58]},{"code":"576 C","hex":"#789d4a","rgb":[120,157,74]},{"code":"577 C","hex":"#a9c47f","rgb":[169,196,127]},{"code":"578 C","hex":"#b7ce95","rgb":[183,206,149]},{"code":"579 C","hex":"#bcd19b","rgb":[188,209,155]},{"code":"580 C","hex":"#c4d6a4","rgb":[196,214,164]},{"code":"581 C","hex":"#625d20","rgb":[98,93,32]},{"code":"582 C","hex":"#8e8c13","rgb":[142,140,19]},{"code":"583 C","hex":"#b7bf10","rgb":[183,191,16]},{"code":"584 C","hex":"#d2d755","rgb":[210,215,85]},{"code":"585 C","hex":"#dbde70","rgb":[219,222,112]},{"code":"586 C","hex":"#e0e27c","rgb":[224,226,124]},{"code":"587 C","hex":"#e3e48d","rgb":[227,228,141]},{"code":"600 C","hex":"#f1eb9c","rgb":[241,235,156]},{"code":"601 C","hex":"#f0e991","rgb":[240,233,145]},{"code":"602 C","hex":"#f0e87b","rgb":[240,232,123]},{"code":"603 C","hex":"#ede04b","rgb":[237,224,75]},{"code":"604 C","hex":"#eada24","rgb":[234,218,36]},{"code":"605 C","hex":"#e1cd00","rgb":[225,205,0]},{"code":"606 C","hex":"#cfb500","rgb":[207,181,0]},{"code":"607 C","hex":"#ebe49a","rgb":[235,228,154]},{"code":"608 C","hex":"#e9e186","rgb":[233,225,134]},{"code":"609 C","hex":"#e6de77","rgb":[230,222,119]},{"code":"610 C","hex":"#e1d555","rgb":[225,213,85]},{"code":"611 C","hex":"#d7c826","rgb":[215,200,38]},{"code":"612 C","hex":"#c4b000","rgb":[196,176,0]},{"code":"613 C","hex":"#b39b00","rgb":[179,155,0]},{"code":"614 C","hex":"#dcd59a","rgb":[220,213,154]},{"code":"615 C","hex":"#d6cf8d","rgb":[214,207,141]},{"code":"616 C","hex":"#d0c883","rgb":[208,200,131]},{"code":"617 C","hex":"#c0b661","rgb":[192,182,97]},{"code":"618 C","hex":"#ac9f3c","rgb":[172,159,60]},{"code":"619 C","hex":"#9f912a","rgb":[159,145,42]},{"code":"620 C","hex":"#8a7b19","rgb":[138,123,25]},{"code":"621 C","hex":"#d1e0d7","rgb":[209,224,215]},{"code":"622 C","hex":"#b7cdc2","rgb":[183,205,194]},{"code":"623 C","hex":"#9ab9ad","rgb":[154,185,173]},{"code":"624 C","hex":"#789f90","rgb":[120,159,144]},{"code":"625 C","hex":"#507f70","rgb":[80,127,112]},{"code":"626 C","hex":"#285c4d","rgb":[40,92,77]},{"code":"627 C","hex":"#13322b","rgb":[19,50,43]},{"code":"628 C","hex":"#b7dde1","rgb":[183,221,225]},{"code":"629 C","hex":"#9bd3dd","rgb":[155,211,221]},{"code":"630 C","hex":"#77c5d5","rgb":[119,197,213]},{"code":"631 C","hex":"#3eb1c8","rgb":[62,177,200]},{"code":"632 C","hex":"#0093b2","rgb":[0,147,178]},{"code":"633 C","hex":"#007396","rgb":[0,115,150]},{"code":"634 C","hex":"#005f83","rgb":[0,95,131]},{"code":"635 C","hex":"#a4dbe8","rgb":[164,219,232]},{"code":"636 C","hex":"#8bd3e6","rgb":[139,211,230]},{"code":"637 C","hex":"#4ec3e0","rgb":[78,195,224]},{"code":"638 C","hex":"#00afd7","rgb":[0,175,215]},{"code":"639 C","hex":"#0095c8","rgb":[0,149,200]},{"code":"640 C","hex":"#0082ba","rgb":[0,130,186]},{"code":"641 C","hex":"#0067a0","rgb":[0,103,160]},{"code":"642 C","hex":"#d1dde6","rgb":[209,221,230]},{"code":"643 C","hex":"#c6d6e3","rgb":[198,214,227]},{"code":"644 C","hex":"#9bb8d3","rgb":[155,184,211]},{"code":"645 C","hex":"#7da1c4","rgb":[125,161,196]},{"code":"646 C","hex":"#5e8ab4","rgb":[94,138,180]},{"code":"647 C","hex":"#236192","rgb":[35,97,146]},{"code":"648 C","hex":"#002e5d","rgb":[0,46,93]},{"code":"649 C","hex":"#dbe2e9","rgb":[219,226,233]},{"code":"650 C","hex":"#ced9e5","rgb":[206,217,229]},{"code":"651 C","hex":"#a7bcd6","rgb":[167,188,214]},{"code":"652 C","hex":"#7d9cc0","rgb":[125,156,192]},{"code":"653 C","hex":"#326295","rgb":[50,98,149]},{"code":"654 C","hex":"#003a70","rgb":[0,58,112]},{"code":"655 C","hex":"#002554","rgb":[0,37,84]},{"code":"656 C","hex":"#dde5ed","rgb":[221,229,237]},{"code":"657 C","hex":"#c8d8eb","rgb":[200,216,235]},{"code":"658 C","hex":"#b1c9e8","rgb":[177,201,232]},{"code":"659 C","hex":"#7ba4db","rgb":[123,164,219]},{"code":"660 C","hex":"#407ec9","rgb":[64,126,201]},{"code":"661 C","hex":"#003594","rgb":[0,53,148]},{"code":"662 C","hex":"#001a70","rgb":[0,26,112]},{"code":"663 C","hex":"#e5e1e6","rgb":[229,225,230]},{"code":"664 C","hex":"#e0dbe3","rgb":[224,219,227]},{"code":"665 C","hex":"#c6bcd0","rgb":[198,188,208]},{"code":"666 C","hex":"#a192b2","rgb":[161,146,178]},{"code":"667 C","hex":"#7c6992","rgb":[124,105,146]},{"code":"668 C","hex":"#614b79","rgb":[97,75,121]},{"code":"669 C","hex":"#3f2a56","rgb":[63,42,86]},{"code":"670 C","hex":"#ead3e2","rgb":[234,211,226]},{"code":"671 C","hex":"#e6bcd7","rgb":[230,188,215]},{"code":"672 C","hex":"#dfa0c9","rgb":[223,160,201]},{"code":"673 C","hex":"#d986ba","rgb":[217,134,186]},{"code":"674 C","hex":"#c7579a","rgb":[199,87,154]},{"code":"675 C","hex":"#ae2573","rgb":[174,37,115]},{"code":"676 C","hex":"#960051","rgb":[150,0,81]},{"code":"677 C","hex":"#e5cedb","rgb":[229,206,219]},{"code":"678 C","hex":"#e3c8d8","rgb":[227,200,216]},{"code":"679 C","hex":"#debed2","rgb":[222,190,210]},{"code":"680 C","hex":"#c996b6","rgb":[201,150,182]},{"code":"681 C","hex":"#b06c95","rgb":[176,108,149]},{"code":"682 C","hex":"#994878","rgb":[153,72,120]},{"code":"683 C","hex":"#7c2855","rgb":[124,40,85]},{"code":"684 C","hex":"#e4c6d4","rgb":[228,198,212]},{"code":"685 C","hex":"#dcb6c9","rgb":[220,182,201]},{"code":"686 C","hex":"#d0a1ba","rgb":[208,161,186]},{"code":"687 C","hex":"#be84a3","rgb":[190,132,163]},{"code":"688 C","hex":"#a76389","rgb":[167,99,137]},{"code":"689 C","hex":"#893b67","rgb":[137,59,103]},{"code":"690 C","hex":"#612141","rgb":[97,33,65]},{"code":"691 C","hex":"#e9cdd0","rgb":[233,205,208]},{"code":"692 C","hex":"#e3bec3","rgb":[227,190,195]},{"code":"693 C","hex":"#d7a3ab","rgb":[215,163,171]},{"code":"694 C","hex":"#c48490","rgb":[196,132,144]},{"code":"695 C","hex":"#b46b7a","rgb":[180,107,122]},{"code":"696 C","hex":"#984857","rgb":[152,72,87]},{"code":"697 C","hex":"#893c47","rgb":[137,60,71]},{"code":"698 C","hex":"#f2d4d7","rgb":[242,212,215]},{"code":"699 C","hex":"#f4c3cc","rgb":[244,195,204]},{"code":"700 C","hex":"#f2acb9","rgb":[242,172,185]},{"code":"701 C","hex":"#e68699","rgb":[230,134,153]},{"code":"702 C","hex":"#d25b73","rgb":[210,91,115]},{"code":"703 C","hex":"#b83a4b","rgb":[184,58,75]},{"code":"704 C","hex":"#9e2b2f","rgb":[158,43,47]},{"code":"705 C","hex":"#f5dadf","rgb":[245,218,223]},{"code":"706 C","hex":"#f7ced7","rgb":[247,206,215]},{"code":"707 C","hex":"#f8b5c4","rgb":[248,181,196]},{"code":"708 C","hex":"#f891a5","rgb":[248,145,165]},{"code":"709 C","hex":"#ef6079","rgb":[239,96,121]},{"code":"710 C","hex":"#e03e52","rgb":[224,62,82]},{"code":"711 C","hex":"#cb2c30","rgb":[203,44,48]},{"code":"712 C","hex":"#fcc89b","rgb":[252,200,155]},{"code":"713 C","hex":"#fdbe87","rgb":[253,190,135]},{"code":"714 C","hex":"#fdaa63","rgb":[253,170,99]},{"code":"715 C","hex":"#f68d2e","rgb":[246,141,46]},{"code":"716 C","hex":"#ea7600","rgb":[234,118,0]},{"code":"717 C","hex":"#d45d00","rgb":[212,93,0]},{"code":"718 C","hex":"#be4d00","rgb":[190,77,0]},{"code":"719 C","hex":"#edc8a3","rgb":[237,200,163]},{"code":"720 C","hex":"#e7b78a","rgb":[231,183,138]},{"code":"721 C","hex":"#dda46f","rgb":[221,164,111]},{"code":"722 C","hex":"#c88242","rgb":[200,130,66]},{"code":"723 C","hex":"#b36924","rgb":[179,105,36]},{"code":"724 C","hex":"#934d11","rgb":[147,77,17]},{"code":"725 C","hex":"#7d4016","rgb":[125,64,22]},{"code":"726 C","hex":"#e0c09f","rgb":[224,192,159]},{"code":"727 C","hex":"#d9b48f","rgb":[217,180,143]},{"code":"728 C","hex":"#cda177","rgb":[205,161,119]},{"code":"729 C","hex":"#b58150","rgb":[181,129,80]},{"code":"730 C","hex":"#9e652e","rgb":[158,101,46]},{"code":"731 C","hex":"#774212","rgb":[119,66,18]},{"code":"732 C","hex":"#623412","rgb":[98,52,18]},{"code":"1205 C","hex":"#f8e08e","rgb":[248,224,142]},{"code":"1215 C","hex":"#fbd872","rgb":[251,216,114]},{"code":"1225 C","hex":"#ffc845","rgb":[255,200,69]},{"code":"1235 C","hex":"#ffb81c","rgb":[255,184,28]},{"code":"1245 C","hex":"#c69214","rgb":[198,146,20]},{"code":"1255 C","hex":"#ad841f","rgb":[173,132,31]},{"code":"1265 C","hex":"#886b25","rgb":[136,107,37]},{"code":"1345 C","hex":"#fdd086","rgb":[253,208,134]},{"code":"1355 C","hex":"#ffc56e","rgb":[255,197,110]},{"code":"1365 C","hex":"#ffb549","rgb":[255,181,73]},{"code":"1375 C","hex":"#ff9e1b","rgb":[255,158,27]},{"code":"1385 C","hex":"#d57800","rgb":[213,120,0]},{"code":"1395 C","hex":"#996017","rgb":[153,96,23]},{"code":"1405 C","hex":"#6e4c1e","rgb":[110,76,30]},{"code":"1485 C","hex":"#ffae62","rgb":[255,174,98]},{"code":"1495 C","hex":"#ff8f1c","rgb":[255,143,28]},{"code":"1505 C","hex":"#ff6900","rgb":[255,105,0]},{"code":"1525 C","hex":"#b94700","rgb":[185,71,0]},{"code":"1535 C","hex":"#94450b","rgb":[148,69,11]},{"code":"1545 C","hex":"#653818","rgb":[101,56,24]},{"code":"1555 C","hex":"#ffb990","rgb":[255,185,144]},{"code":"1565 C","hex":"#ffa06a","rgb":[255,160,106]},{"code":"1575 C","hex":"#ff7f32","rgb":[255,127,50]},{"code":"1585 C","hex":"#ff6a14","rgb":[255,106,20]},{"code":"1595 C","hex":"#d86018","rgb":[216,96,24]},{"code":"1605 C","hex":"#a65523","rgb":[166,85,35]},{"code":"1615 C","hex":"#8b4720","rgb":[139,71,32]},{"code":"1625 C","hex":"#ffa38b","rgb":[255,163,139]},{"code":"1635 C","hex":"#ff8d6d","rgb":[255,141,109]},{"code":"1645 C","hex":"#ff6a39","rgb":[255,106,57]},{"code":"1655 C","hex":"#fc4c02","rgb":[252,76,2]},{"code":"1665 C","hex":"#dc4405","rgb":[220,68,5]},{"code":"1675 C","hex":"#a9431e","rgb":[169,67,30]},{"code":"1685 C","hex":"#833921","rgb":[131,57,33]},{"code":"1765 C","hex":"#ffa3b5","rgb":[255,163,181]},{"code":"1767 C","hex":"#fcafc0","rgb":[252,175,192]},{"code":"1775 C","hex":"#ff8da1","rgb":[255,141,161]},{"code":"1777 C","hex":"#fb637e","rgb":[251,99,126]},{"code":"1785 C","hex":"#f8485e","rgb":[248,72,94]},{"code":"1787 C","hex":"#f4364c","rgb":[244,54,76]},{"code":"1788 C","hex":"#ee2737","rgb":[238,39,55]},{"code":"1795 C","hex":"#d22730","rgb":[210,39,48]},{"code":"1797 C","hex":"#cb333b","rgb":[203,51,59]},{"code":"1805 C","hex":"#af272f","rgb":[175,39,47]},{"code":"1807 C","hex":"#a4343a","rgb":[164,52,58]},{"code":"1815 C","hex":"#7c2629","rgb":[124,38,41]},{"code":"1817 C","hex":"#643335","rgb":[100,51,53]},{"code":"1895 C","hex":"#f5b6cd","rgb":[245,182,205]},{"code":"1905 C","hex":"#f59bbb","rgb":[245,155,187]},{"code":"1915 C","hex":"#ef4b81","rgb":[239,75,129]},{"code":"1925 C","hex":"#e0004d","rgb":[224,0,77]},{"code":"1935 C","hex":"#c5003e","rgb":[197,0,62]},{"code":"1945 C","hex":"#a60a3d","rgb":[166,10,61]},{"code":"1955 C","hex":"#8a1538","rgb":[138,21,56]},{"code":"2365 C","hex":"#efbae1","rgb":[239,186,225]},{"code":"2375 C","hex":"#e277cd","rgb":[226,119,205]},{"code":"2385 C","hex":"#d539b5","rgb":[213,57,181]},{"code":"2395 C","hex":"#c800a1","rgb":[200,0,161]},{"code":"2405 C","hex":"#b0008e","rgb":[176,0,142]},{"code":"2415 C","hex":"#9e007e","rgb":[158,0,126]},{"code":"2425 C","hex":"#830065","rgb":[131,0,101]},{"code":"2562 C","hex":"#d7a9e3","rgb":[215,169,227]},{"code":"2563 C","hex":"#cba3d8","rgb":[203,163,216]},{"code":"2567 C","hex":"#c1a0da","rgb":[193,160,218]},{"code":"2572 C","hex":"#c98bdb","rgb":[201,139,219]},{"code":"2573 C","hex":"#b884cb","rgb":[184,132,203]},{"code":"2577 C","hex":"#a77bca","rgb":[167,123,202]},{"code":"2582 C","hex":"#ac4fc6","rgb":[172,79,198]},{"code":"2583 C","hex":"#a05eb5","rgb":[160,94,181]},{"code":"2587 C","hex":"#8246af","rgb":[130,70,175]},{"code":"2592 C","hex":"#9b26b6","rgb":[155,38,182]},{"code":"2593 C","hex":"#84329b","rgb":[132,50,155]},{"code":"2597 C","hex":"#5c068c","rgb":[92,6,140]},{"code":"2602 C","hex":"#87189d","rgb":[135,24,157]},{"code":"2603 C","hex":"#702082","rgb":[112,32,130]},{"code":"2607 C","hex":"#500878","rgb":[80,8,120]},{"code":"2612 C","hex":"#772583","rgb":[119,37,131]},{"code":"2613 C","hex":"#671e75","rgb":[103,30,117]},{"code":"2617 C","hex":"#470a68","rgb":[71,10,104]},{"code":"2622 C","hex":"#653165","rgb":[101,49,101]},{"code":"2623 C","hex":"#5f2167","rgb":[95,33,103]},{"code":"2627 C","hex":"#3c1053","rgb":[60,16,83]},{"code":"2635 C","hex":"#c5b4e3","rgb":[197,180,227]},{"code":"2645 C","hex":"#ad96dc","rgb":[173,150,220]},{"code":"2655 C","hex":"#9678d3","rgb":[150,120,211]},{"code":"2665 C","hex":"#7d55c7","rgb":[125,85,199]},{"code":"2685 C","hex":"#330072","rgb":[51,0,114]},{"code":"2695 C","hex":"#2e1a47","rgb":[46,26,71]},{"code":"2705 C","hex":"#a7a4e0","rgb":[167,164,224]},{"code":"2706 C","hex":"#cbd3ea","rgb":[203,211,234]},{"code":"2707 C","hex":"#c3d7ee","rgb":[195,215,238]},{"code":"2708 C","hex":"#b8ccea","rgb":[184,204,234]},{"code":"2715 C","hex":"#8b84d7","rgb":[139,132,215]},{"code":"2716 C","hex":"#9faee5","rgb":[159,174,229]},{"code":"2717 C","hex":"#a7c6ed","rgb":[167,198,237]},{"code":"2718 C","hex":"#5c88da","rgb":[92,136,218]},{"code":"2725 C","hex":"#685bc7","rgb":[104,91,199]},{"code":"2726 C","hex":"#485cc7","rgb":[72,92,199]},{"code":"2727 C","hex":"#307fe2","rgb":[48,127,226]},{"code":"2728 C","hex":"#0047bb","rgb":[0,71,187]},{"code":"2735 C","hex":"#2e008b","rgb":[46,0,139]},{"code":"2736 C","hex":"#1e22aa","rgb":[30,34,170]},{"code":"2738 C","hex":"#06038d","rgb":[6,3,141]},{"code":"2745 C","hex":"#280071","rgb":[40,0,113]},{"code":"2746 C","hex":"#171c8f","rgb":[23,28,143]},{"code":"2747 C","hex":"#001a72","rgb":[0,26,114]},{"code":"2748 C","hex":"#001871","rgb":[0,24,113]},{"code":"2755 C","hex":"#250e62","rgb":[37,14,98]},{"code":"2756 C","hex":"#151f6d","rgb":[21,31,109]},{"code":"2757 C","hex":"#001e60","rgb":[0,30,96]},{"code":"2758 C","hex":"#001e62","rgb":[0,30,98]},{"code":"2765 C","hex":"#201547","rgb":[32,21,71]},{"code":"2766 C","hex":"#141b4d","rgb":[20,27,77]},{"code":"2767 C","hex":"#13294b","rgb":[19,41,75]},{"code":"2768 C","hex":"#071d49","rgb":[7,29,73]},{"code":"2905 C","hex":"#8dc8e8","rgb":[141,200,232]},{"code":"2915 C","hex":"#62b5e5","rgb":[98,181,229]},{"code":"2925 C","hex":"#009cde","rgb":[0,156,222]},{"code":"2935 C","hex":"#0057b7","rgb":[0,87,183]},{"code":"2945 C","hex":"#004c97","rgb":[0,76,151]},{"code":"2955 C","hex":"#003865","rgb":[0,56,101]},{"code":"2965 C","hex":"#00263e","rgb":[0,38,62]},{"code":"2975 C","hex":"#99d6ea","rgb":[153,214,234]},{"code":"2985 C","hex":"#5bc2e7","rgb":[91,194,231]},{"code":"2995 C","hex":"#00a9e0","rgb":[0,169,224]},{"code":"3005 C","hex":"#0077c8","rgb":[0,119,200]},{"code":"3015 C","hex":"#00629b","rgb":[0,98,155]},{"code":"3025 C","hex":"#004f71","rgb":[0,79,113]},{"code":"3035 C","hex":"#003e51","rgb":[0,62,81]},{"code":"3105 C","hex":"#67d2df","rgb":[103,210,223]},{"code":"3115 C","hex":"#00c1d4","rgb":[0,193,212]},{"code":"3125 C","hex":"#00aec7","rgb":[0,174,199]},{"code":"3135 C","hex":"#008eaa","rgb":[0,142,170]},{"code":"3145 C","hex":"#00778b","rgb":[0,119,139]},{"code":"3155 C","hex":"#006271","rgb":[0,98,113]},{"code":"3165 C","hex":"#004f59","rgb":[0,79,89]},{"code":"3242 C","hex":"#71dbd4","rgb":[113,219,212]},{"code":"3245 C","hex":"#7ce0d3","rgb":[124,224,211]},{"code":"3248 C","hex":"#6dcdb8","rgb":[109,205,184]},{"code":"3252 C","hex":"#2ad2c9","rgb":[42,210,201]},{"code":"3255 C","hex":"#2cd5c4","rgb":[44,213,196]},{"code":"3258 C","hex":"#49c5b1","rgb":[73,197,177]},{"code":"3262 C","hex":"#00bfb2","rgb":[0,191,178]},{"code":"3265 C","hex":"#00c7b1","rgb":[0,199,177]},{"code":"3268 C","hex":"#00ab8e","rgb":[0,171,142]},{"code":"3272 C","hex":"#00a499","rgb":[0,164,153]},{"code":"3275 C","hex":"#00b398","rgb":[0,179,152]},{"code":"3278 C","hex":"#009b77","rgb":[0,155,119]},{"code":"3282 C","hex":"#008578","rgb":[0,133,120]},{"code":"3285 C","hex":"#009681","rgb":[0,150,129]},{"code":"3288 C","hex":"#008264","rgb":[0,130,100]},{"code":"3292 C","hex":"#00594f","rgb":[0,89,79]},{"code":"3295 C","hex":"#007864","rgb":[0,120,100]},{"code":"3298 C","hex":"#006a52","rgb":[0,106,82]},{"code":"3302 C","hex":"#004c45","rgb":[0,76,69]},{"code":"3305 C","hex":"#004e42","rgb":[0,78,66]},{"code":"3308 C","hex":"#024638","rgb":[2,70,56]},{"code":"3375 C","hex":"#7ae1bf","rgb":[122,225,191]},{"code":"3385 C","hex":"#47d7ac","rgb":[71,215,172]},{"code":"3395 C","hex":"#00c389","rgb":[0,195,137]},{"code":"3405 C","hex":"#00af66","rgb":[0,175,102]},{"code":"3415 C","hex":"#007749","rgb":[0,119,73]},{"code":"3425 C","hex":"#006341","rgb":[0,99,65]},{"code":"3435 C","hex":"#154734","rgb":[21,71,52]},{"code":"3935 C","hex":"#f3ea5d","rgb":[243,234,93]},{"code":"3945 C","hex":"#f3e600","rgb":[243,230,0]},{"code":"3955 C","hex":"#efdf00","rgb":[239,223,0]},{"code":"3965 C","hex":"#eedc00","rgb":[238,220,0]},{"code":"3975 C","hex":"#bba600","rgb":[187,166,0]},{"code":"3985 C","hex":"#9a8700","rgb":[154,135,0]},{"code":"3995 C","hex":"#685c20","rgb":[104,92,32]},{"code":"4485 C","hex":"#614f25","rgb":[97,79,37]},{"code":"4495 C","hex":"#8c7732","rgb":[140,119,50]},{"code":"4505 C","hex":"#998542","rgb":[153,133,66]},{"code":"4515 C","hex":"#b3a369","rgb":[179,163,105]},{"code":"4525 C","hex":"#c5b783","rgb":[197,183,131]},{"code":"4535 C","hex":"#cfc493","rgb":[207,196,147]},{"code":"4545 C","hex":"#d5cb9f","rgb":[213,203,159]},{"code":"4625 C","hex":"#4f2c1d","rgb":[79,44,29]},{"code":"4635 C","hex":"#946037","rgb":[148,96,55]},{"code":"4645 C","hex":"#ad7c59","rgb":[173,124,89]},{"code":"4655 C","hex":"#bf9474","rgb":[191,148,116]},{"code":"4665 C","hex":"#cda788","rgb":[205,167,136]},{"code":"4675 C","hex":"#dcbfa6","rgb":[220,191,166]},{"code":"4685 C","hex":"#e0c6ad","rgb":[224,198,173]},{"code":"4695 C","hex":"#5b3427","rgb":[91,52,39]},{"code":"4705 C","hex":"#7c4d3a","rgb":[124,77,58]},{"code":"4715 C","hex":"#956c58","rgb":[149,108,88]},{"code":"4725 C","hex":"#ae8a79","rgb":[174,138,121]},{"code":"4735 C","hex":"#c0a392","rgb":[192,163,146]},{"code":"4745 C","hex":"#cdb5a7","rgb":[205,181,167]},{"code":"4755 C","hex":"#d7c4b7","rgb":[215,196,183]},{"code":"4975 C","hex":"#3f2021","rgb":[63,32,33]},{"code":"4985 C","hex":"#874b52","rgb":[135,75,82]},{"code":"4995 C","hex":"#9c6169","rgb":[156,97,105]},{"code":"5005 C","hex":"#b07c83","rgb":[176,124,131]},{"code":"5015 C","hex":"#cca1a6","rgb":[204,161,166]},{"code":"5025 C","hex":"#dbb7bb","rgb":[219,183,187]},{"code":"5035 C","hex":"#dfc2c3","rgb":[223,194,195]},{"code":"5115 C","hex":"#512a44","rgb":[81,42,68]},{"code":"5125 C","hex":"#693c5e","rgb":[105,60,94]},{"code":"5135 C","hex":"#7e5475","rgb":[126,84,117]},{"code":"5145 C","hex":"#9b7793","rgb":[155,119,147]},{"code":"5155 C","hex":"#bfa5b8","rgb":[191,165,184]},{"code":"5165 C","hex":"#d3c0cd","rgb":[211,192,205]},{"code":"5175 C","hex":"#d8c8d1","rgb":[216,200,209]},{"code":"5185 C","hex":"#4a3041","rgb":[74,48,65]},{"code":"5195 C","hex":"#66435a","rgb":[102,67,90]},{"code":"5205 C","hex":"#86647a","rgb":[134,100,122]},{"code":"5215 C","hex":"#af95a6","rgb":[175,149,166]},{"code":"5225 C","hex":"#c6b0bc","rgb":[198,176,188]},{"code":"5235 C","hex":"#d0bec7","rgb":[208,190,199]},{"code":"5245 C","hex":"#dbcdd3","rgb":[219,205,211]},{"code":"5255 C","hex":"#1e1a34","rgb":[30,26,52]},{"code":"5265 C","hex":"#403a60","rgb":[64,58,96]},{"code":"5275 C","hex":"#595478","rgb":[89,84,120]},{"code":"5285 C","hex":"#8d89a5","rgb":[141,137,165]},{"code":"5295 C","hex":"#b3b0c4","rgb":[179,176,196]},{"code":"5305 C","hex":"#c6c4d2","rgb":[198,196,210]},{"code":"5315 C","hex":"#d8d7df","rgb":[216,215,223]},{"code":"5395 C","hex":"#091f2c","rgb":[9,31,44]},{"code":"5405 C","hex":"#4f758b","rgb":[79,117,139]},{"code":"5415 C","hex":"#5b7f95","rgb":[91,127,149]},{"code":"5425 C","hex":"#7a99ac","rgb":[122,153,172]},{"code":"5435 C","hex":"#a6bbc8","rgb":[166,187,200]},{"code":"5445 C","hex":"#b7c9d3","rgb":[183,201,211]},{"code":"5455 C","hex":"#bfced6","rgb":[191,206,214]},{"code":"5463 C","hex":"#07272d","rgb":[7,39,45]},{"code":"5467 C","hex":"#18332f","rgb":[24,51,47]},{"code":"5473 C","hex":"#115e67","rgb":[17,94,103]},{"code":"5477 C","hex":"#3e5d58","rgb":[62,93,88]},{"code":"5483 C","hex":"#4f868e","rgb":[79,134,142]},{"code":"5487 C","hex":"#5e7975","rgb":[94,121,117]},{"code":"5493 C","hex":"#7fa9ae","rgb":[127,169,174]},{"code":"5497 C","hex":"#829995","rgb":[130,153,149]},{"code":"5503 C","hex":"#94b7bb","rgb":[148,183,187]},{"code":"5507 C","hex":"#9db0ac","rgb":[157,176,172]},{"code":"5513 C","hex":"#abc7c9","rgb":[171,199,201]},{"code":"5517 C","hex":"#b1c0bc","rgb":[177,192,188]},{"code":"5523 C","hex":"#b6cfd0","rgb":[182,207,208]},{"code":"5527 C","hex":"#bcc9c5","rgb":[188,201,197]},{"code":"5535 C","hex":"#183029","rgb":[24,48,41]},{"code":"5545 C","hex":"#43695b","rgb":[67,105,91]},{"code":"5555 C","hex":"#5c7f71","rgb":[92,127,113]},{"code":"5565 C","hex":"#7f9c90","rgb":[127,156,144]},{"code":"5575 C","hex":"#92aca0","rgb":[146,172,160]},{"code":"5585 C","hex":"#a7bdb1","rgb":[167,189,177]},{"code":"5595 C","hex":"#bfcec2","rgb":[191,206,194]},{"code":"5605 C","hex":"#22372b","rgb":[34,55,43]},{"code":"5615 C","hex":"#5e7461","rgb":[94,116,97]},{"code":"5625 C","hex":"#708573","rgb":[112,133,115]},{"code":"5635 C","hex":"#94a596","rgb":[148,165,150]},{"code":"5645 C","hex":"#a3b2a4","rgb":[163,178,164]},{"code":"5655 C","hex":"#b0bdb0","rgb":[176,189,176]},{"code":"5665 C","hex":"#bac5b9","rgb":[186,197,185]},{"code":"5743 C","hex":"#3e4827","rgb":[62,72,39]},{"code":"5747 C","hex":"#3d441e","rgb":[61,68,30]},{"code":"5753 C","hex":"#5e6738","rgb":[94,103,56]},{"code":"5757 C","hex":"#6d712e","rgb":[109,113,46]},{"code":"5763 C","hex":"#737b4c","rgb":[115,123,76]},{"code":"5767 C","hex":"#8a8d4a","rgb":[138,141,74]},{"code":"5773 C","hex":"#899064","rgb":[137,144,100]},{"code":"5777 C","hex":"#a2a568","rgb":[162,165,104]},{"code":"5783 C","hex":"#a3aa83","rgb":[163,170,131]},{"code":"5787 C","hex":"#babd8b","rgb":[186,189,139]},{"code":"5793 C","hex":"#b3b995","rgb":[179,185,149]},{"code":"5797 C","hex":"#c6c89b","rgb":[198,200,155]},{"code":"5803 C","hex":"#c3c6a8","rgb":[195,198,168]},{"code":"5807 C","hex":"#d0d1ab","rgb":[208,209,171]},{"code":"5815 C","hex":"#555025","rgb":[85,80,37]},{"code":"5825 C","hex":"#89813d","rgb":[137,129,61]},{"code":"5835 C","hex":"#a09958","rgb":[160,153,88]},{"code":"5845 C","hex":"#afa96e","rgb":[175,169,110]},{"code":"5855 C","hex":"#c0bb87","rgb":[192,187,135]},{"code":"5865 C","hex":"#cbc793","rgb":[203,199,147]},{"code":"5875 C","hex":"#d2ce9e","rgb":[210,206,158]}];
;
(function(root){'use strict';
function rgbToLab(rgb){const c=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});let x=(c[0]*.4124564+c[1]*.3575761+c[2]*.1804375)/.95047,y=c[0]*.2126729+c[1]*.7151522+c[2]*.072175,z=(c[0]*.0193339+c[1]*.119192+c[2]*.9503041)/1.08883;const f=v=>v>.008856?v**(1/3):7.787*v+16/116;[x,y,z]=[x,y,z].map(f);return[116*y-16,500*(x-y),200*(y-z)];}
const deltaE76=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
// CIEDE2000 (Sharma, Wu, Dalal 2005). Matbaa renk farkı standardı; mavi ve koyu tonlarda ΔE76'dan isabetlidir.
function deltaE2000(a,b){const[L1,a1,b1]=a,[L2,a2,b2]=b,rad=Math.PI/180,C1=Math.hypot(a1,b1),C2=Math.hypot(a2,b2),Cm=(C1+C2)/2,G=.5*(1-Math.sqrt(Cm**7/(Cm**7+25**7))),a1p=(1+G)*a1,a2p=(1+G)*a2,C1p=Math.hypot(a1p,b1),C2p=Math.hypot(a2p,b2),hp=(x,y)=>{if(x===0&&y===0)return 0;const h=Math.atan2(y,x)/rad;return h<0?h+360:h;},h1p=hp(a1p,b1),h2p=hp(a2p,b2),dLp=L2-L1,dCp=C2p-C1p;let dhp=0;if(C1p*C2p!==0){dhp=h2p-h1p;if(dhp>180)dhp-=360;else if(dhp<-180)dhp+=360;}const dHp=2*Math.sqrt(C1p*C2p)*Math.sin(dhp*rad/2),Lpm=(L1+L2)/2,Cpm=(C1p+C2p)/2;let hpm=h1p+h2p;if(C1p*C2p!==0){if(Math.abs(h1p-h2p)<=180)hpm/=2;else hpm=h1p+h2p<360?(hpm+360)/2:(hpm-360)/2;}const T=1-.17*Math.cos((hpm-30)*rad)+.24*Math.cos(2*hpm*rad)+.32*Math.cos((3*hpm+6)*rad)-.2*Math.cos((4*hpm-63)*rad),dTheta=30*Math.exp(-(((hpm-275)/25)**2)),Rc=2*Math.sqrt(Cpm**7/(Cpm**7+25**7)),Sl=1+.015*(Lpm-50)**2/Math.sqrt(20+(Lpm-50)**2),Sc=1+.045*Cpm,Sh=1+.015*Cpm*T,Rt=-Math.sin(2*dTheta*rad)*Rc;return Math.sqrt((dLp/Sl)**2+(dCp/Sc)**2+(dHp/Sh)**2+Rt*(dCp/Sc)*(dHp/Sh));}
function suggest(rgb,catalog,limit=3){const lab=rgbToLab(rgb);return catalog.map(c=>({...c,distance:deltaE2000(lab,c.lab||rgbToLab(c.rgb))})).sort((a,b)=>a.distance-b.distance).slice(0,limit);}
function extractInks(data,w,h,background){const bins=new Map(),distance=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));let total=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(data[i+3]<245)continue;const rgb=[data[i],data[i+1],data[i+2]];if(background&&['white','color'].includes(background.kind)&&distance(rgb,background.rgb)<35)continue;let flat=true;for(const k of [i-4,i+4,i-w*4,i+w*4])if(data[k+3]<245||distance(rgb,[data[k],data[k+1],data[k+2]])>20){flat=false;break;}if(!flat)continue;const key=rgb.map(v=>Math.floor(v/16)).join(',');let b=bins.get(key);if(!b){b={sum:[0,0,0],count:0};bins.set(key,b);}b.count++;rgb.forEach((v,k)=>b.sum[k]+=v);total++;}const ranked=[...bins.values()].map(b=>({rgb:b.sum.map(v=>Math.round(v/b.count)),count:b.count})).sort((a,b)=>b.count-a.count),merged=[];for(const c of ranked){const existing=merged.find(m=>distance(m.rgb,c.rgb)<24);if(existing){const n=existing.count+c.count;existing.rgb=existing.rgb.map((v,i)=>Math.round((v*existing.count+c.rgb[i]*c.count)/n));existing.count=n;}else merged.push({...c});}return merged.sort((a,b)=>b.count-a.count).filter(c=>c.count>=Math.max(8,total*.025)).slice(0,5).map(c=>({...c,share:c.count/Math.max(total,1)}));}
function lookup(code,catalog){const key=code.trim().toUpperCase().replace(/^PANTONE\s+/,'').replace(/\s+/g,' ');if(!key)return {status:'empty'};if(/ U$/.test(key))return {status:'unsupported-u'};if(!/ C$/.test(key))return {status:'suffix-required'};const n=parseInt(key);if(n>=801&&n<=814||n>=871&&n<=877)return {status:'special-ink'};const match=catalog.find(c=>c.code.toUpperCase()===key);return match?{status:'approximate',match}:{status:'unknown'};}
const api={rgbToLab,deltaE76,deltaE2000,suggest,extractInks,lookup};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PantoneApprox=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Paket / baskı fotoğrafından düz renkli tasarım ayırma (11 Aralık 2026 kararı).
   Müşteri fotoğrafta logonun yerini çerçeveler; bu modül yalnız o alanı işler. Yapay zekâ ve dış servis yoktur;
   her adım belirlenimlidir (aynı giriş → aynı çıkış):
   1) Işık düzeltme: yerel en parlak zemin tahmini ile bölünerek gölge/parlama dengelenir (zemin beyaza çekilir).
   2) Mürekkep bulma: koyu-renksiz pikseller siyah adayı; doygun pikseller ton (hue) tepelerine göre en fazla 3 renk.
   3) Ayırma: her renk, CIEDE2000 ile zemine veya en yakın mürekkebe atanır; 5×5 çoğunluk süzgeci kırıntıyı temizler.
   4) Kalite denetimi: zemin açık olmalı, renk sayısı 1–3, belirsiz piksel oranı ve ortalama renk farkı düşük olmalı.
   Sonuç önizleme içindir; baskı dosyası değildir. Denetimden geçmeyen fotoğraf için ekip yönlendirmesi yapılır. */
(function (root) {
  'use strict';
  // CIEDE2000 ve Lab dönüşümü pantone.js'ten (sayfada önce yüklenir; Node testlerinde globalThis.PantoneApprox tanımlanır).
  const P = root.PantoneApprox;
  const MAX_INKS = 3;
  const LIMITS = Object.freeze({ groundShare: 0.2, minCoverage: 0.002, maxCoverage: 0.8, maxUncertain: 0.06, maxMeanDistance: 10, maxInkSpread: 0.08 });

  function labToRgb(lab) {
    const [L, a, b] = lab, fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
    const inv = t => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787);
    const x = inv(fx) * 0.95047, y = inv(fy), z = inv(fz) * 1.08883;
    const lin = [3.2404542 * x - 1.5371385 * y - 0.4985314 * z, -0.969266 * x + 1.8760108 * y + 0.041556 * z, 0.0556434 * x - 0.2040259 * y + 1.0572252 * z];
    return lin.map(v => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))));
  }
  const hex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');

  // 1) Işık düzeltme. Bloklarda en parlak kanal → genişletme → yumuşatma → çift doğrusal örnekleme.
  function flatten(data, w, h) {
    const B = Math.max(4, Math.round(Math.max(w, h) / 48)), bw = Math.ceil(w / B), bh = Math.ceil(h / B);
    const blk = new Float32Array(bw * bh);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, m = Math.max(data[i], data[i + 1], data[i + 2]), k = ((y / B) | 0) * bw + ((x / B) | 0);
      if (m > blk[k]) blk[k] = m;
    }
    const sorted = Array.from(blk).sort((a, b) => a - b), floor = 0.7 * sorted[Math.floor(0.9 * (sorted.length - 1))];
    let cur = new Float32Array(bw * bh);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const yy = y + dy, xx = x + dx;
        if (yy >= 0 && yy < bh && xx >= 0 && xx < bw && blk[yy * bw + xx] > m) m = blk[yy * bw + xx];
      }
      cur[y * bw + x] = Math.max(m, floor, 1);
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = new Float32Array(bw * bh);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < bh && xx >= 0 && xx < bw) { s += cur[yy * bw + xx]; n++; }
        }
        next[y * bw + x] = s / n;
      }
      cur = next;
    }
    const out = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      const fy = Math.min(bh - 1, Math.max(0, (y + 0.5) / B - 0.5)), y0 = Math.floor(fy), y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < w; x++) {
        const fx = Math.min(bw - 1, Math.max(0, (x + 0.5) / B - 0.5)), x0 = Math.floor(fx), x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
        const bg = (cur[y0 * bw + x0] * (1 - tx) + cur[y0 * bw + x1] * tx) * (1 - ty) + (cur[y1 * bw + x0] * (1 - tx) + cur[y1 * bw + x1] * tx) * ty;
        const i = (y * w + x) * 4, s = 255 / bg;
        out[i] = data[i] * s; out[i + 1] = data[i + 1] * s; out[i + 2] = data[i + 2] * s; out[i + 3] = 255;
      }
    }
    return out;
  }

  // 6 bit/kanal renk anahtarı: aynı renk için Lab ve sınıf bir kez hesaplanır.
  const colorKey = (r, g, b) => ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
  const median = arr => { if (!arr.length) return 0; const s = Float64Array.from(arr).sort(); return s[s.length >> 1]; };

  // 2) Mürekkep bulma.
  function findInks(samples) {
    const n = samples.length, inks = [];
    const dark = samples.filter(([L, a, b]) => L < 38 && Math.hypot(a, b) < 22);
    if (dark.length > 0.002 * n) inks.push([0, 1, 2].map(c => median(dark.map(s => s[c]))));
    const vivid = samples.filter(([, a, b]) => Math.hypot(a, b) > 30), hue = s => ((Math.atan2(s[2], s[1]) * 180 / Math.PI) + 360) % 360;
    if (vivid.length > 0.002 * n) {
      const hist = new Array(36).fill(0);
      for (const s of vivid) hist[Math.min(35, Math.floor(hue(s) / 10))]++;
      const peaks = hist.map((v, i) => [v / vivid.length, i]).filter(([v, i]) => v >= 0.08 && v >= hist[(i + 35) % 36] / vivid.length && v >= hist[(i + 1) % 36] / vivid.length).sort((a, b) => b[0] - a[0]);
      for (const [, i] of peaks) {
        if (inks.length >= MAX_INKS) break;
        const center = i * 10 + 5, group = vivid.filter(s => Math.abs(((hue(s) - center + 540) % 360) - 180) < 20);
        if (!group.length) continue;
        const cMed = median(group.map(s => Math.hypot(s[1], s[2]))), strong = group.filter(s => Math.hypot(s[1], s[2]) >= cMed);
        const ink = [0, 1, 2].map(c => median(strong.map(s => s[c])));
        if (inks.every(o => P.deltaE2000(o, ink) >= 15)) inks.push(ink);
      }
    }
    return inks;
  }

  // 3b) 5×5 çoğunluk süzgeci (integral görüntülerle).
  function modeFilter(label, w, h, K, r = 2) {
    const W = w + 1, sums = [];
    for (let k = 0; k < K; k++) {
      const s = new Int32Array(W * (h + 1));
      for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += label[y * w + x] === k ? 1 : 0; s[(y + 1) * W + x + 1] = s[y * W + x + 1] + row; } }
      sums.push(s);
    }
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      const ya = Math.max(0, y - r), yb = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const xa = Math.max(0, x - r), xb = Math.min(w, x + r + 1);
        let best = label[y * w + x], bestN = -1;
        for (let k = 0; k < K; k++) { const s = sums[k], c = s[yb * W + xb] - s[ya * W + xb] - s[yb * W + xa] + s[ya * W + xa]; if (c > bestN) { bestN = c; best = k; } }
        out[y * w + x] = best;
      }
    }
    return out;
  }

  function extract(data, w, h) {
    if (!data || data.length !== w * h * 4 || w < 16 || h < 16) return { ok: false, reason: 'size' };
    const flat = flatten(data, w, h), N = w * h, keys = new Int32Array(N);
    const getLab = (() => { const cacheLab = new Map(); return k => { let v = cacheLab.get(k); if (!v) { v = P.rgbToLab([((k >> 12) & 63) * 4 + 2, ((k >> 6) & 63) * 4 + 2, (k & 63) * 4 + 2]); cacheLab.set(k, v); } return v; }; })();
    for (let p = 0; p < N; p++) keys[p] = colorKey(flat[4 * p], flat[4 * p + 1], flat[4 * p + 2]);
    const stride = Math.max(1, Math.floor(N / 60000)), samples = [];
    let ground = 0, seen = 0;
    for (let p = 0; p < N; p += stride) {
      const v = getLab(keys[p]); samples.push(v); seen++;
      if (v[0] > 82 && Math.hypot(v[1], v[2]) < 14) ground++;
    }
    if (ground / seen < LIMITS.groundShare) return { ok: false, reason: 'ground' };
    const inks = findInks(samples);
    if (!inks.length) return { ok: false, reason: 'no-ink' };
    const palette = [[100, 0, 0], ...inks], K = palette.length, cls = new Map(), label = new Uint8Array(N), dist = new Float32Array(N);
    for (let p = 0; p < N; p++) {
      const k = keys[p];
      let c = cls.get(k);
      if (!c) {
        const v = getLab(k); let bi = 0, bd = Infinity;
        for (let i = 0; i < K; i++) { const d = P.deltaE2000(v, palette[i]); if (d < bd) { bd = d; bi = i; } }
        c = [bi, bd]; cls.set(k, c);
      }
      label[p] = c[0]; dist[p] = c[1];
    }
    const clean = modeFilter(modeFilter(label, w, h, K), w, h, K);
    let inkPixels = 0, interior = 0, uncertain = 0, inkInterior = 0, inkDist = 0, inkFar = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, l = clean[p];
      if (l) { inkPixels++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) continue;
      if (clean[p - 1] !== l || clean[p + 1] !== l || clean[p - w] !== l || clean[p + w] !== l) continue;
      interior++;
      const d = P.deltaE2000(getLab(keys[p]), palette[l]);
      if (d > 28) uncertain++;
      if (l) { inkInterior++; inkDist += d; if (d > 18) inkFar++; }
    }
    const quality = { coverage: inkPixels / N, uncertain: interior ? uncertain / interior : 1, meanDistance: inkInterior ? inkDist / inkInterior : 0, inkSpread: inkInterior ? inkFar / inkInterior : 0, inks: inks.length };
    const inkRgb = inks.map(labToRgb), result = { inks: inkRgb.map(hex), quality, width: w, height: h };
    if (quality.coverage < LIMITS.minCoverage) return { ...result, ok: false, reason: 'no-ink' };
    if (quality.coverage > LIMITS.maxCoverage) return { ...result, ok: false, reason: 'ground' };
    if (quality.uncertain > LIMITS.maxUncertain || quality.meanDistance > LIMITS.maxMeanDistance || quality.inkSpread > LIMITS.maxInkSpread) return { ...result, ok: false, reason: 'tones' };
    const out = new Uint8ClampedArray(N * 4);
    for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = inkRgb[l - 1]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    return { ...result, ok: true, data: out, box: [x0, y0, x1 + 1, y1 + 1] };
  }

  // Telefon/kamera fotoğrafı: JPEG içindeki EXIF'te üretici, model veya çekim zamanı etiketi.
  function cameraPhoto(bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
    if (u.length < 4 || u[0] !== 0xFF || u[1] !== 0xD8) return false;
    let i = 2;
    while (i + 4 <= u.length && u[i] === 0xFF) {
      const marker = u[i + 1], len = (u[i + 2] << 8) | u[i + 3];
      if (marker === 0xDA || len < 2) break;
      if (marker === 0xE1 && u[i + 4] === 0x45 && u[i + 5] === 0x78 && u[i + 6] === 0x69 && u[i + 7] === 0x66) return tiffHasCamera(u.subarray(i + 10, i + 2 + len));
      i += 2 + len;
    }
    return false;
  }
  function tiffHasCamera(t) {
    if (t.length < 8) return false;
    const le = t[0] === 0x49, r16 = o => (o + 2 <= t.length ? (le ? t[o] | (t[o + 1] << 8) : (t[o] << 8) | t[o + 1]) : 0);
    const r32 = o => (o + 4 > t.length ? 0 : le ? t[o] + (t[o + 1] << 8) + (t[o + 2] << 16) + t[o + 3] * 16777216 : t[o] * 16777216 + (t[o + 1] << 16) + (t[o + 2] << 8) + t[o + 3]);
    const visit = (off, depth) => {
      if (!off || off + 2 > t.length || depth > 2) return false;
      const n = r16(off);
      for (let e = 0; e < n; e++) {
        const o = off + 2 + e * 12, tag = r16(o);
        if (tag === 0x010F || tag === 0x0110 || tag === 0x9003) return true;   // Make, Model, DateTimeOriginal
        // Yön etiketi 2–8 (dönük/aynalı çekim): telefonlar yazar, tasarım programları yazmaz. Paylaşırken üretici/model
        // silinen telefon fotoğraflarında çoğu zaman yalnız bu etiket kalır. 1 (düz) veya boş değer kanıt sayılmaz.
        if (tag === 0x0112 && depth === 0) { const v = r16(o + 8); if (v >= 2 && v <= 8) return true; }
        if (tag === 0x8769 && visit(r32(o + 8), depth + 1)) return true;        // Exif alt dizini
      }
      return false;
    };
    return visit(r32(4), 0);
  }

  const api = { LIMITS, MAX_INKS, flatten, findInks, extract, cameraPhoto, labToRgb };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PackagePhoto = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Fotoğraf çerçevesinin geometrisi (14 Aralık 2026). Çerçeve 0–1 göreli koordinatlarla tutulur:
   { x0, y0, x1, y1 } (sol, üst, sağ, alt). Köşe taşıma, bütün çerçeveyi taşıma ve 90° döndürme saf işlevlerdir;
   arayüz (package-photo-ui.js) yalnız bunları çağırır. Çerçeve görüntüden taşmaz ve MIN'den küçülmez. */
(function (root) {
  'use strict';
  const MIN = 0.04;
  // Varsayılan: ortada, görüntünün %60'ı. Müşteri her zaman kendisi onaylar.
  const DEFAULT_RECT = Object.freeze({ x0: 0.2, y0: 0.2, x1: 0.8, y1: 0.8 });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function moveCorner(r, corner, x, y) {
    const n = { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 };
    if (corner.includes('w')) n.x0 = clamp(x, 0, r.x1 - MIN); else n.x1 = clamp(x, r.x0 + MIN, 1);
    if (corner.includes('n')) n.y0 = clamp(y, 0, r.y1 - MIN); else n.y1 = clamp(y, r.y0 + MIN, 1);
    return n;
  }
  function moveRect(r, dx, dy) {
    const w = r.x1 - r.x0, h = r.y1 - r.y0, x0 = clamp(r.x0 + dx, 0, 1 - w), y0 = clamp(r.y0 + dy, 0, 1 - h);
    return { x0, y0, x1: x0 + w, y1: y0 + h };
  }
  // Saat yönünde 90°: (x, y) → (1 − y, x). Dört dönüş başlangıca döner.
  const rotateRect = r => ({ x0: 1 - r.y1, y0: r.x0, x1: 1 - r.y0, y1: r.x1 });
  // İki çerçeve noktası (sürükleyerek çizim) → çerçeve; çok küçükse null.
  function fromPoints(a, b) {
    if (Math.abs(a.x - b.x) < MIN || Math.abs(a.y - b.y) < MIN) return null;
    return { x0: clamp(Math.min(a.x, b.x), 0, 1), y0: clamp(Math.min(a.y, b.y), 0, 1), x1: clamp(Math.max(a.x, b.x), 0, 1), y1: clamp(Math.max(a.y, b.y), 0, 1) };
  }
  // Ok tuşu: köşe ya da çerçeve 1 % (Shift ile 5 %) kayar.
  function keyStep(key, shift) {
    const s = shift ? 0.05 : 0.01;
    return { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[key] || null;
  }
  // Göreli çerçeve → görüntü pikseli (tamsayı, en az 1 piksel).
  function pixelBox(r, width, height) {
    const sx = Math.round(r.x0 * width), sy = Math.round(r.y0 * height);
    return { sx, sy, sw: Math.max(1, Math.round((r.x1 - r.x0) * width)), sh: Math.max(1, Math.round((r.y1 - r.y0) * height)) };
  }
  const api = Object.freeze({ MIN, DEFAULT_RECT, moveCorner, moveRect, rotateRect, fromPoints, keyStep, pixelBox });
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PhotoFrame = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Çerçevelenmiş fotoğraf kesitinden düz renkli logo (14 Aralık 2026 kararı).
   Müşteri fotoğrafta logonun çevresine çerçeveyi kendisi koyar; bu modül yalnız o kesiti işler.
   Yapay zekâ, model, yazı tanıma (OCR) ve dış servis yoktur; her adım belirlenimlidir (aynı giriş → aynı çıkış):
   1) Renkli mürekkep: doygunluğu (max−min) yüksek pikseller ton histogramında en çok 3 kümeye ayrılır.
      Kesitin kenarını ve çoğunluğunu kaplayan renk kümesi zemindir (ör. kırmızı kamyon kapısı), mürekkep sayılmaz.
   2) Renksiz mürekkep: yerel zemin parlaklığı (blok yüksek yüzdeliği → genişletme → yumuşatma) tahmin edilir;
      zeminden belirgin koyu pikseller koyu mürekkep, koyu zeminde belirgin açık pikseller açık mürekkep olur.
   3) 3×3 çoğunluk süzgeci, küçük kırıntıların ve kesit kenarına değen ince düz çizgilerin silinmesi.
   4) Her mürekkep tek düz renge boyanır; geri kalan her şey şeffaftır.
   5) Güven denetimi: 3'ten çok mürekkep, çok az ya da çok fazla mürekkep, bulanık kenar → fiyat gösterilmez,
      tasarımcıya yönlendirilir. Yanlış logo sessizce gösterilmez. */
(function (root) {
  'use strict';
  const LIMITS = Object.freeze({
    satInk: 50,            // "açıkça renkli" piksel: max−min
    lumDelta: 55,          // zeminden bu kadar koyu/açık renksiz piksel mürekkeptir
    maxInks: 3,
    minCoverage: 0.01,     // kesitin %1'inden az mürekkep: güvenilmez
    maxCoverage: 0.7,      // kesitin %70'inden çok mürekkep: zemin ayrılamadı
    maxEdgeWidth: 7,       // kenar geçişi (piksel, medyan): daha genişse bulanık (4.5 küçük ama net logoları da reddediyordu)
    tintSat: 12,           // koyu pikselin bir renk kümesine katılması için en az renklilik (max−min)
    tintHue: 25,           // ve ton farkı (derece)
    shadowMax: 110,        // koyu mürekkebin ortanca en parlak kanalı bundan yüksekse (orta gri) gölge sayılabilir
    shadowShare: 0.15,     // ve toplam mürekkebin %15'inden azsa renkli mürekkebe katılır
    closeShare: 0.004,     // çentik kapama yarıçapı: kesitin kısa kenarının binde 4'ü
    partShare: 0.0001,     // toplam mürekkebin on binde birinden küçük kopuk parça kırıntıdır
    darkTintSat: 5,         // koyu mürekkebin bir renge katılması için ortanca renklilik
    darkTintHue: 30,       // ve ton farkı (derece); ince koyu yazı fotoğrafta mürekkebinden biraz kayık tonda çıkar
    sliverShare: 0.006,    // renkliye yapışık koyu parçanın en çok kalınlığı (kesit kısa kenarının binde 6'sı)
    skewMin: 0.8,          // bu açının altındaki yatıklık düzeltilmez (derece)
    skewGain: 1.015,        // izdüşüm keskinliği en az bu oranda artmalı (düz logoyu döndürmemek için)
    lineMin: 0.6,          // satır hizalama: satırın kalan eğimi bu açının altındaysa dokunulmaz (derece)
    lineMax: 8,            // bundan eğik satır tasarım sayılır, dokunulmaz
    lineFit: 0.06,         // harf altlarının düz çizgiden ortanca sapması (harf yüksekliğine oranla)
    lineBow: 0.04,         // satır ortasının uçlara göre bombesi (harf yüksekliğine oranla); kavisli yazı geçemez
    cylGain: 0.5,          // rulo: silindir modeli harf çizgisi kalınlıklarını düz modelin en çok bu oranı kadar hatayla açıklamalı
    cylVar: 0.06,          // düz modelde kalınlık sapması en az bu kadar olmalı (incelme gerçekten var)
    cylSquash: 0.85,       // kenardaki harf en az bu oranda daralmış olmalı
    cylBowMin: 0.05,       // satır bombesi (bakış açısı katsayısı) en az bu…
    cylBowMax: 0.35,       // …en çok bu kadar (~20°); daha eğik bakış rulo fotoğrafında beklenmez
    cylFit: 0.03,          // harf altlarının silindir yayından ortanca sapması (harf yüksekliğine oranla)
    frameNear: 0.85,       // çerçeve: parçanın piksellerinin en az bu kadarı dört kenara yakın olmalı
    frameCover: 0.8,       // ve en az üç kenar bu oranda dolu olmalı (dördüncüsü yarım kalabilir)
    perspMin: 0.03,        // perspektif katsayısı bunun altındaysa düzeltilmez
    perspMax: 0.35,        // en çok bu kadar düzeltilir
    perspT: 8,             // eğilimin belirginliği (gürültüye oranı) en az bu olmalı
    smoothLong: 2400,
    projT: 0.4,            // yarı ton: zeminden mürekkebe doğru en az bu kadar ilerlemiş piksel
    projPerp: 0.3,         // zemin–mürekkep doğrusundan en çok bu kadar sapma (mürekkep uzaklığına oranla)
    projChroma: 20,        // mürekkebin tonu bu kadar belirginse piksel tonda da kaymış olmalı (gri gölge elenir)
    projMinDist: 60,       // zemine bundan yakın mürekkepte uygulanmaz
    edgeWin: 0.07,         // kenar temizleme: köşe/yumuşatma penceresi (şekil boyuna oranla)
    edgeWinMax: 0.008,     // pencerenin üst sınırı (resmin uzun kenarına oranla)
    edgeStraight: 0.025,   // düz sayılacak parçanın en büyük sapması (şekil boyuna oranla)
    edgeDevMax: 0.0025,    // bu sapmanın üst sınırı (resmin uzun kenarına oranla)
    edgeCorner: 50,        // köşe sayılan en küçük dönüş açısı (derece)      // yumuşatılmış çıktının hedef uzun kenarı (piksel; en çok 4 kat büyütme)
    smoothRadius: 0.6,     // yumuşatma yarıçapı (özgün piksel cinsinden, kutu bulanıklığı ×3)
    holeShare: 0.0004,     // kesitin binde 0.4'ünden küçük kapalı boşluk parlama deliğidir, doldurulur
    minSide: 40,           // kesitin kısa kenarı (piksel)
    tramMin: 0.12,         // tram: zeminden beyaza doğru en az bu kadar açılmış piksel (yerel zemine göre)…
    tramMax: 0.85,         // …ve en çok bu kadar (daha açığı beyaz mürekkeptir)
    tramPerp: 0.2,         // zemin–beyaz doğrusundan en çok sapma (uzaklığa oranla): aynı mürekkebin açık tonu
    tramHalo: 0.006,       // mürekkep kenarından bu kadar (kısa kenara oranla) içerisi tram sayılmaz (kenar yumuşaması)
    tramParts: 6,          // tram deseni en az bu kadar benzer boyda parçanın tekrarıdır (parlama tek büyük lekedir)
    tramShare: 0.02,       // ve kesitin en az %2'sini kaplar
    groundTone: 40         // zemin renk kümesine bu RGB uzaklığından yakın renksiz piksel zemindir (koyu mürekkep sayılmaz)
  });
  const DARK_RGB = [25, 25, 25], LIGHT_RGB = [255, 255, 255];

  const hex = rgb => '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  function medianOf(arr, n) { if (!n) return 0; const s = Float64Array.from(arr.subarray ? arr.subarray(0, n) : arr.slice(0, n)).sort(); return s[n >> 1]; }

  // Ton (derece) — doygun pikseller için.
  function hueDist(a, b) { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function circularMean(degs) {
    let x = 0, y = 0; for (const d of degs) { x += Math.cos(d * Math.PI / 180); y += Math.sin(d * Math.PI / 180); }
    const m = Math.atan2(y, x) * 180 / Math.PI; return m < 0 ? m + 360 : m;
  }
  function hueOf(r, g, b) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!d) return 0;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60; return h < 0 ? h + 360 : h;
  }

  // Yerel zemin parlaklığı: B×B bloklarda yüzdelik → R blok genişletme (max veya min) → 2 kez 3×3 ortalama → çift doğrusal.
  // Yüksek yüzdelik (koyu mürekkep için) küçük parlama lekelerinden etkilenmez; genişletme kalın harflerin içini de zemine bağlar.
  function localGround(lum, w, h, bright, skip) {
    const short = Math.min(w, h), B = Math.max(4, Math.round(short / 30)), bw = Math.ceil(w / B), bh = Math.ceil(h / B);
    const blk = new Float32Array(bw * bh), hist = new Uint32Array(256), q = bright ? 0.9 : 0.1;
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
      hist.fill(0); let n = 0;
      for (let y = by * B; y < Math.min(h, by * B + B); y++) for (let x = bx * B; x < Math.min(w, bx * B + B); x++) { if (skip && skip[y * w + x]) continue; hist[lum[y * w + x] | 0]++; n++; }
      // Yalnız renkli mürekkep olan blok: genişletmede etkisiz değer (komşu blok belirler).
      if (!n) { blk[by * bw + bx] = bright ? 0 : 255; continue; }
      const target = q * (n - 1); let acc = 0, v = 0;
      for (; v < 255; v++) { acc += hist[v]; if (acc > target) break; }
      blk[by * bw + bx] = v;
    }
    const R = Math.max(1, Math.round(short / 3 / B));
    let cur = new Float32Array(bw * bh);
    // Ayrılabilir genişletme (önce yatay, sonra dikey).
    const tmp = new Float32Array(bw * bh);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = bright ? 0 : 255;
      for (let d = -R; d <= R; d++) { const xx = x + d; if (xx < 0 || xx >= bw) continue; const v = blk[y * bw + xx]; m = bright ? Math.max(m, v) : Math.min(m, v); }
      tmp[y * bw + x] = m;
    }
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let m = bright ? 0 : 255;
      for (let d = -R; d <= R; d++) { const yy = y + d; if (yy < 0 || yy >= bh) continue; const v = tmp[yy * bw + x]; m = bright ? Math.max(m, v) : Math.min(m, v); }
      cur[y * bw + x] = m;
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = new Float32Array(bw * bh);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < bh && xx >= 0 && xx < bw) { s += cur[yy * bw + xx]; n++; } }
        next[y * bw + x] = s / n;
      }
      cur = next;
    }
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const fy = Math.min(bh - 1, Math.max(0, (y + 0.5) / B - 0.5)), y0 = Math.floor(fy), y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < w; x++) {
        const fx = Math.min(bw - 1, Math.max(0, (x + 0.5) / B - 0.5)), x0 = Math.floor(fx), x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
        out[y * w + x] = (cur[y0 * bw + x0] * (1 - tx) + cur[y0 * bw + x1] * tx) * (1 - ty) + (cur[y1 * bw + x0] * (1 - tx) + cur[y1 * bw + x1] * tx) * ty;
      }
    }
    return out;
  }

  // Ton histogramından en çok birkaç küme: dairesel yumuşatma, tepe → iki yandaki vadiye kadar.
  function hueClusters(hues, n, minCount) {
    const hist = new Float64Array(36);
    for (let i = 0; i < n; i++) hist[Math.min(35, (hues[i] / 10) | 0)]++;
    const sm = new Float64Array(36);
    for (let i = 0; i < 36; i++) sm[i] = (hist[(i + 35) % 36] + 2 * hist[i] + hist[(i + 1) % 36]) / 4;
    const owner = new Int8Array(36).fill(-1), clusters = [];
    const peaks = [];
    for (let i = 0; i < 36; i++) if (sm[i] > 0 && sm[i] >= sm[(i + 35) % 36] && sm[i] > sm[(i + 1) % 36]) peaks.push(i);
    peaks.sort((a, b) => sm[b] - sm[a]);
    for (const p of peaks) {
      if (owner[p] >= 0) continue;
      const id = clusters.length, bins = [p]; owner[p] = id;
      for (const dir of [-1, 1]) {
        let i = p, prev = sm[p];
        for (let step = 0; step < 17; step++) {
          const j = (i + dir + 36) % 36;
          if (owner[j] >= 0 || sm[j] > prev || sm[j] === 0) break;
          owner[j] = id; bins.push(j); prev = sm[j]; i = j;
        }
      }
      let count = 0; for (const b of bins) count += hist[b];
      clusters.push({ id, bins, count });
    }
    const keep = clusters.filter(c => c.count >= minCount).sort((a, b) => b.count - a.count);
    return { owner, clusters: keep };
  }

  // Oran histogramında (0–1.2, 60 kutu) 0.25–0.75 arasındaki en derin vadi; mürekkep tarafı en az %0.3 olmalı.
  function valleyThreshold(skip, N, ratio) {
    const BINS = 60, hist = new Float64Array(BINS); let n = 0;
    for (let p = 0; p < N; p++) { if (skip[p]) continue; hist[Math.min(BINS - 1, Math.max(0, (ratio(p) / 1.2 * BINS) | 0))]++; n++; }
    if (!n) return 0;
    const sm = new Float64Array(BINS);
    for (let i = 0; i < BINS; i++) { let s = 0, k = 0; for (let d = -2; d <= 2; d++) { const j = i + d; if (j >= 0 && j < BINS) { s += hist[j]; k++; } } sm[i] = s / k; }
    const lo = Math.round(0.25 / 1.2 * BINS), hi = Math.round(0.75 / 1.2 * BINS);
    let best = -1; for (let i = lo; i <= hi; i++) if (best < 0 || sm[i] < sm[best]) best = i;
    let below = 0; for (let i = 0; i < best; i++) below += hist[i];
    let peakAbove = 0; for (let i = best; i < BINS; i++) peakAbove = Math.max(peakAbove, sm[i]);
    // Gerçek vadi: zemin tepesinin %15'inden sığ değil ve altında mürekkep var.
    if (below < 0.003 * n || sm[best] > 0.15 * peakAbove) return 0;
    return (best + 0.5) / BINS * 1.2;
  }

  // r yarıçaplı çoğunluk süzgeci (integral görüntülerle).
  function modeFilter(label, w, h, K, r = 1) {
    const W = w + 1, sums = [];
    for (let k = 0; k < K; k++) {
      const s = new Int32Array(W * (h + 1));
      for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += label[y * w + x] === k ? 1 : 0; s[(y + 1) * W + x + 1] = s[y * W + x + 1] + row; } }
      sums.push(s);
    }
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      const ya = Math.max(0, y - r), yb = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const xa = Math.max(0, x - r), xb = Math.min(w, x + r + 1);
        let best = label[y * w + x], bestN = -1;
        for (let k = 0; k < K; k++) { const s = sums[k], c = s[yb * W + xb] - s[ya * W + xb] - s[yb * W + xa] + s[ya * W + xa]; if (c > bestN || (c === bestN && k === label[y * w + x])) { bestN = c; best = k; } }
        out[y * w + x] = best;
      }
    }
    return out;
  }

  // 8-bağlantılı bileşenler; kırıntılar ve kenara değen ince düz çizgiler silinir.
  // Kenardan giren kama: çerçeveye giren arka plan parçası (ör. etiketin altındaki duvar şeridi). Bileşen bir
  // kenara yaslanır, o kenar boyunca her sütunda/satırda kenara kadar kesintisiz uzanır ve kalınlığı bir uçtan
  // öbür uca belirgin artar (kama). Sabit kalınlıklı alt çizgi ya da kenara değen harf bu tanıma girmez.
  function removeBorderWedges(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N);
    let removed = 0, id = 0;
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s] >= 0) continue;
      const members = []; let top = 0; stack[top++] = s; comp[s] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1]) if (q >= 0 && label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
      }
      const me = id++;
      if (members.length < 20) continue;
      // Dört kenar için: kenar boyunca her konumda kenardan içeri kesintisiz koşu uzunluğu.
      const sides = [
        { len: w, run: i => { let k = 0; while (k < h && comp[(h - 1 - k) * w + i] === me) k++; return k; } },
        { len: w, run: i => { let k = 0; while (k < h && comp[k * w + i] === me) k++; return k; } },
        { len: h, run: i => { let k = 0; while (k < w && comp[i * w + w - 1 - k] === me) k++; return k; } },
        { len: h, run: i => { let k = 0; while (k < w && comp[i * w + k] === me) k++; return k; } },
      ];
      for (const sd of sides) {
        const runs = []; let covered = 0;
        for (let i = 0; i < sd.len; i++) { const r = sd.run(i); if (r) { runs.push(r); covered += r; } }
        if (runs.length < sd.len * 0.2 || covered < members.length * 0.9) continue;
        const sorted = runs.slice().sort((a, b) => a - b), lo = sorted[Math.floor(sorted.length * 0.1)], hi = sorted[Math.floor(sorted.length * 0.9)];
        if (hi >= 3 * Math.max(1, lo) && hi <= Math.min(w, h) * 0.25) { for (const p of members) label[p] = 0; removed++; break; }
      }
    }
    return removed;
  }
  function removeSpecksAndEdgeLines(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), short = Math.min(w, h);
    const minArea = Math.max(4, Math.round(N * 0.00002)), lineThick = Math.max(3, short * 0.025);
    let removedSpecks = 0, removedLines = 0, id = 0;
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s] >= 0) continue;
      let top = 0, area = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
      stack[top++] = s; comp[s] = id;
      const members = [];
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p); area++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      id++;
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, len = Math.max(bw, bh), thick = area / len;
      const touches = x0 === 0 || y0 === 0 || x1 === w - 1 || y1 === h - 1;
      const edgeLine = touches && thick <= lineThick && (bw >= 0.15 * w || bh >= 0.15 * h || area < N * 0.0015);
      if (area < minArea || edgeLine) { for (const p of members) label[p] = 0; if (edgeLine) removedLines++; else removedSpecks++; }
    }
    return { removedSpecks, removedLines };
  }

  // Mürekkebin içindeki küçük delikler (parlama, buruşukluk) doldurulur: kesit kenarına değmeyen, tek bir mürekkeple
  // çevrili ve küçük boşluklar. Harf içi boşluklar (A, O, R gövdesi) bu sınırdan büyüktür, korunur.
  function fillSmallHoles(label, w, h, maxArea) {
    const N = w * h, seen = new Uint8Array(N), stack = new Int32Array(N);
    let filled = 0;
    for (let s = 0; s < N; s++) {
      if (label[s] || seen[s]) continue;
      let top = 0, touches = false, owner = -1, mixed = false; const members = [];
      stack[top++] = s; seen[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touches = true;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx, l = label[q];
          if (l) { if (owner < 0) owner = l; else if (owner !== l) mixed = true; }
          else if (!seen[q]) { seen[q] = 1; stack[top++] = q; }
        }
      }
      if (touches || mixed || owner < 0 || members.length > maxArea) continue;
      for (const p of members) label[p] = owner;
      filled++;
    }
    return filled;
  }

  // Kenar çentiklerini kapatma (morfolojik kapama): her mürekkep r piksel genişletilip daraltılır; yalnız boş pikseller
  // o mürekkeple dolar. Harf aralıkları 2r'den genişse birleşmez.
  function boxPass(src, w, h, r, horizontal, wantAll) {
    const out = new Uint8Array(w * h), lenA = horizontal ? h : w, lenB = horizontal ? w : h;
    for (let a = 0; a < lenA; a++) {
      let sum = 0; const at = b => src[horizontal ? a * w + b : b * w + a];
      for (let b = 0; b < Math.min(r, lenB); b++) sum += at(b);
      for (let b = 0; b < lenB; b++) {
        if (b + r < lenB) sum += at(b + r);
        if (b - r - 1 >= 0) sum -= at(b - r - 1);
        const span = Math.min(lenB - 1, b + r) - Math.max(0, b - r) + 1;
        out[horizontal ? a * w + b : b * w + a] = wantAll ? (sum === span ? 1 : 0) : (sum > 0 ? 1 : 0);
      }
    }
    return out;
  }
  function closeNotches(label, w, h, K, r) {
    let added = 0;
    for (let l = 1; l < K; l++) {
      const m = new Uint8Array(w * h); let any = false;
      for (let p = 0; p < w * h; p++) if (label[p] === l) { m[p] = 1; any = true; }
      if (!any) continue;
      const dil = boxPass(boxPass(m, w, h, r, true, false), w, h, r, false, false);
      const clo = boxPass(boxPass(dil, w, h, r, true, true), w, h, r, false, true);
      for (let p = 0; p < w * h; p++) if (clo[p] && !label[p]) { label[p] = l; added++; }
    }
    return added;
  }
  // Toplam mürekkebin binde birinden küçük kopuk parçalar kırıntıdır (parlama, toz); atılır.
  function dropTinyParts(label, w, h, share) {
    const N = w * h, comp = new Uint8Array(N), stack = new Int32Array(N); let ink = 0, dropped = 0;
    for (let p = 0; p < N; p++) if (label[p]) ink++;
    const minArea = Math.max(4, ink * share);
    for (let s = 0; s < N; s++) {
      if (!label[s] || comp[s]) continue;
      let top = 0; const members = []; stack[top++] = s; comp[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && !comp[q]) { comp[q] = 1; stack[top++] = q; }
        }
      }
      if (members.length < minArea) { for (const p of members) label[p] = 0; dropped++; }
    }
    return dropped;
  }

  // Kenar kırıntısı: kesitin kenar bandında (kısa kenarın %15'i), logonun büyük parçalarından uzakta (en büyük parçanın
  // yüksekliğinden fazla) duran küçük parçalar (her biri mürekkebin %0.5'inden az) paket kenarındaki parlama ya da
  // tırtıklı kenardır; logo değildir. Harfin noktası, ® işareti gibi logoya yakın küçük parçalar korunur.
  function dropStrayParts(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), parts = []; let ink = 0;
    for (let p = 0; p < N; p++) if (label[p]) ink++;
    if (!ink) return 0;
    for (let s0 = 0; s0 < N; s0++) {
      if (!label[s0] || comp[s0] >= 0) continue;
      let top = 0, n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1; const id = parts.length; stack[top++] = s0; comp[s0] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; n++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      parts.push({ n, box: [x0, y0, x1 + 1, y1 + 1] });
    }
    const large = parts.filter(c => c.n >= 0.02 * ink);
    if (!large.length) return 0;
    const reach = Math.max(...large.map(c => c.box[3] - c.box[1])), band = 0.15 * Math.min(w, h);
    const gap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
    const drop = new Uint8Array(parts.length); let dropped = 0;
    parts.forEach((c, i) => {
      if (c.n >= 0.005 * ink) return;
      const b = c.box, inBand = b[0] < band || b[1] < band || w - b[2] < band || h - b[3] < band;
      if (inBand && large.every(L => gap(b, L.box) > reach)) { drop[i] = 1; dropped++; }
    });
    if (dropped) for (let p = 0; p < N; p++) if (comp[p] >= 0 && drop[comp[p]]) label[p] = 0;
    return dropped;
  }

  // Renkli harfin kenarına yapışık ince koyu şerit (bulanık kenarın koyu tarafı) ayrı siyah mürekkep değildir:
  // komşu renkli mürekkebe katılır. Kalın ya da renkliye değmeyen koyu parçalar (gerçek siyah yazı) korunur.
  function mergeDarkSlivers(label, w, h, DARK, maxThick) {
    const N = w * h, seen = new Uint8Array(N), stack = new Int32Array(N); let merged = 0;
    for (let s = 0; s < N; s++) {
      if (label[s] !== DARK || seen[s]) continue;
      let top = 0; const members = []; const touch = new Map(); let edge = 0;
      stack[top++] = s; seen[s] = 1;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; members.push(p);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx, l = label[q];
          if (l === DARK) { if (!seen[q]) { seen[q] = 1; stack[top++] = q; } }
          else { edge++; if (l && l < DARK) touch.set(l, (touch.get(l) || 0) + 1); }
        }
      }
      if (!touch.size) continue;
      let ink = 0, inkN = 0; for (const [l, n] of touch) if (n > inkN) { ink = l; inkN = n; }
      // Kalınlık ≈ 2·alan/çevre. Çevrenin yarıdan fazlası renkli mürekkebe değmeli.
      const thick = 2 * members.length / Math.max(1, edge);
      if (thick <= maxThick && inkN >= 0.35 * edge) { for (const p of members) label[p] = ink; merged++; }
    }
    return merged;
  }

  // Fotoğraf rengini baskı rengine yaklaştırır: ton korunur, soluk/karanlık kayıt hafifçe canlandırılır.
  // gain: fotoğrafın pozlama düzeltmesi (açık zeminin beyaza oranı). Koyu renkler (lacivert, bordo) koyu kalır;
  // eskiden her renk en az %82 parlaklığa çekiliyordu, lacivert açık mavi-mora dönüyordu.
  function vivid(rgb, gain = 1.25) {
    const [r, g, b] = rgb, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx <= 0) return [0, 0, 0];
    const h = hueOf(r, g, b), s0 = (mx - mn) / mx, v0 = mx / 255;
    const s = Math.min(1, s0 * 1.15 + 0.05), v1 = v0 * gain, v = v1 >= 0.55 ? Math.max(v1, 0.82) : Math.max(0.12, Math.min(0.6, v1 * 1.1)); // orta/açık renk canlanır, koyu renk koyu kalır
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    const [rr, gg, bb] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [rr, gg, bb].map(t => Math.round(255 * (t + m)));
  }

  // "Açıkça renkli" piksel: mutlak doygunluk yüksek ya da (koyu lacivert gibi) parlaklığına göre belirgin doygun.
  const chromatic = (mx, sat) => mx > 45 && (sat > LIMITS.satInk || (sat >= 25 && sat > 0.45 * mx));

  function separate(data, w, h, options = {}) {
    if (!data || data.length !== w * h * 4 || w < 8 || h < 8) return { ok: false, reliable: false, reason: 'size', reasons: ['size'] };
    const N = w * h, lum = new Float32Array(N), hue = new Float32Array(N), chromCand = new Uint8Array(N);
    for (let p = 0; p < N; p++) {
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      lum[p] = (r + g + b) / 3; hue[p] = hueOf(r, g, b); chromCand[p] = chromatic(mx, mx - mn) ? 1 : 0;
    }
    const margin = Math.max(2, Math.round(Math.min(w, h) * 0.04));
    const border = p => { const x = p % w, y = (p - x) / w; return x < margin || y < margin || x >= w - margin || y >= h - margin; };
    // 1) Renkli mürekkep kümeleri (ton histogramı).
    const chromIdx = new Int32Array(N), chromHue = new Float32Array(N); let nc = 0;
    for (let p = 0; p < N; p++) if (chromCand[p]) { chromIdx[nc] = p; chromHue[nc++] = hue[p]; }
    const { owner, clusters } = hueClusters(chromHue, nc, Math.max(20, N * 0.003));
    const clusterOf = new Int8Array(N).fill(-1);
    for (let i = 0; i < nc; i++) { const o = owner[Math.min(35, (chromHue[i] / 10) | 0)], c = clusters.findIndex(k => k.id === o); if (c >= 0) clusterOf[chromIdx[i]] = c; }
    // Zemin olan renk kümesi: kesit kenarının yarısından çoğunu ya da kesitin %55'inden çoğunu kaplar.
    let borderN = 0; const borderShare = new Float64Array(clusters.length), share = new Float64Array(clusters.length);
    for (let p = 0; p < N; p++) { const c = clusterOf[p]; if (c >= 0) share[c]++; if (border(p)) { borderN++; if (c >= 0) borderShare[c]++; } }
    // Ayrıca kenarın ortanca rengine çok yakın (ör. soluk lavanta etiket; gürültüyle eşiğin iki yanına düşer) küme de zemindir.
    const borderRgb = [[], [], []], clusterRgb = clusters.map(() => [[], [], []]);
    for (let p = 0; p < N; p += 2) {
      const c = clusterOf[p];
      if (border(p)) for (let k = 0; k < 3; k++) borderRgb[k].push(data[4 * p + k]);
      if (c >= 0) for (let k = 0; k < 3; k++) clusterRgb[c][k].push(data[4 * p + k]);
    }
    const bMed = borderRgb.map(a => medianOf(a, a.length));
    const groundCluster = clusters.findIndex((c, i) => {
      if (borderShare[i] / borderN > 0.5 || share[i] / N > 0.55) return true;
      const m = clusterRgb[i].map(a => medianOf(a, a.length));
      return borderShare[i] / borderN > 0.15 && Math.hypot(m[0] - bMed[0], m[1] - bMed[1], m[2] - bMed[2]) < 40;
    });
    // 2) Renksiz mürekkep: yerel zemine göre koyu ve açık adaylar.
    const chromInk = new Uint8Array(N);
    for (let p = 0; p < N; p++) chromInk[p] = clusterOf[p] >= 0 && clusterOf[p] !== groundCluster ? 1 : 0;
    const hi = localGround(lum, w, h, true, chromInk), lo = localGround(lum, w, h, false, chromInk);
    // Eşik: renksiz piksellerde (zemine göre) oran histogramındaki vadi. Mürekkep ile zemin arasında boşluk vardır;
    // gölge ve JPEG gürültüsü zeminin tarafında kalır. Vadi bulunamazsa zeminden 55 birim (karanlık zeminde %38).
    const darkRatio = p => lum[p] / Math.max(1, hi[p]), lightRatio = p => (255 - lum[p]) / Math.max(1, 255 - lo[p]);
    const tDark = valleyThreshold(chromInk, N, darkRatio), tLight = valleyThreshold(chromInk, N, lightRatio);
    const isDark = p => hi[p] - lum[p] > 20 && (tDark ? darkRatio(p) < tDark : lum[p] < hi[p] - Math.min(LIMITS.lumDelta, 0.38 * hi[p]));
    const isLight = p => lum[p] - lo[p] > 20 && (tLight ? lightRatio(p) < tLight : lum[p] > lo[p] + Math.min(LIMITS.lumDelta, 0.38 * (255 - lo[p])));
    // Renkli zemin kesitin çoğunu kaplıyorsa (ör. mavi tabelada beyaz yazı) zemin o renktir: kenara giren başka
    // yüzey (ambalajın beyazı) zemin sanılmaz ve zemin rengindeki pikseller koyu mürekkep sayılmaz.
    const groundMajor = groundCluster >= 0 && share[groundCluster] / N > 0.55;
    const gLum = groundMajor ? clusterRgb[groundCluster].map(a => medianOf(a, a.length)).reduce((u, v) => u + v, 0) / 3 : 0;
    const groundLike = p => groundMajor && clusterOf[p] === groundCluster && lum[p] >= gLum - LIMITS.lumDelta;
    // Zemin renk kümesinin eşiğin altında kalan (az doygun) pikselleri de zemindir: kesit kenarındaki kraft/renkli
    // yüzey şeridi açık etikete göre koyu görünse de mürekkep değildir; zemin kümesinin ortanca rengine yakınsa sayılmaz.
    const gMed = groundCluster >= 0 ? clusterRgb[groundCluster].map(a => medianOf(a, a.length)) : null;
    const groundTone = p => !!gMed && Math.hypot(data[4 * p] - gMed[0], data[4 * p + 1] - gMed[1], data[4 * p + 2] - gMed[2]) < LIMITS.groundTone;
    let darkN = 0, lightN = 0; const bl = [];
    for (let p = 0; p < N; p++) {
      if (chromInk[p]) continue;
      if (isDark(p) && !groundLike(p) && !groundTone(p)) darkN++;
      if (isLight(p)) lightN++;
      if (border(p)) bl.push(lum[p]);
    }
    // Orta tonlu zeminde (ör. mavi etikette beyaz ve siyah yazı) iki yönde de gerçek vadi varsa ikisi de alınır.
    const borderLum = groundMajor ? gLum : bl.length ? medianOf(bl, bl.length) : 128;
    // Zemin kutbu: açık kenarda (≥150) koyu mürekkep, çok karanlık kenarda (≤35) açık mürekkep; arada mürekkep
    // azınlıktır: daha az aday piksel veren yön seçilir (az pozlanmış gri plakadaki siyah yazı gibi).
    // Bir yönde anlamlı aday yoksa (kesitin %0.5'inden az) öbür yön seçilir.
    const dSig = darkN >= 0.005 * N, lSig = lightN >= 0.005 * N;
    let polarity = borderLum >= 150 ? 'dark' : borderLum <= 35 ? 'light'
      : dSig !== lSig ? (dSig ? 'dark' : 'light') : (darkN <= lightN ? 'dark' : 'light');
    // Renkli zeminde kutup, zeminden belirgin (lumDelta) ayrışan piksel sayısıyla seçilir; zemin içi gölge sayılmaz.
    if (groundMajor) {
      let ds = 0, ls = 0;
      for (let p = 0; p < N; p++) { if (chromInk[p]) continue; if (lum[p] < gLum - LIMITS.lumDelta) ds++; else if (lum[p] > gLum + LIMITS.lumDelta) ls++; }
      if (ds >= 0.005 * N || ls >= 0.005 * N) polarity = ls >= ds ? 'light' : 'dark';
    }
    if (borderLum > 70 && borderLum < 150 && tDark && tLight && darkN >= 0.005 * N && lightN >= 0.005 * N && darkN + lightN < 0.6 * N) polarity = 'both';
    const wantDark = polarity !== 'light', wantLight = polarity !== 'dark';
    // 3) Etiketler: 0 zemin, 1..k renk kümeleri, sonra koyu ve açık renksiz mürekkep.
    const inkClusters = clusters.map((c, i) => i).filter(i => i !== groundCluster).slice(0, LIMITS.maxInks);
    const DARK = inkClusters.length + 1, LIGHT = DARK + 1, K = LIGHT + 1, label = new Uint8Array(N);
    // Aynı mürekkebin koyu/gölgeli kısmı (ör. lacivert yazının koyu yeri, altın yazının koyu kenarı) siyah sayılmaz:
    // hafif renkli ve tonu bir renk kümesine yakın koyu piksel o kümeye katılır. Aksi hâlde tek renk iki renk sayılır.
    const inkHue = inkClusters.map(i => circularMean(clusters[i].bins.map(b => b * 10 + 5)));
    const nearInk = p => {
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2], mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b);
      if (sat < LIMITS.tintSat || sat < 0.08 * mx) return -1;
      let best = -1, bestD = LIMITS.tintHue;
      for (let k = 0; k < inkHue.length; k++) { const d = hueDist(hue[p], inkHue[k]); if (d <= bestD) { bestD = d; best = k; } }
      return best;
    };
    for (let p = 0; p < N; p++) {
      const c = clusterOf[p], k = c >= 0 ? inkClusters.indexOf(c) : -1;
      if (k >= 0) label[p] = k + 1;
      else if (wantDark && isDark(p) && !groundLike(p) && !groundTone(p)) { const t = nearInk(p); label[p] = t >= 0 ? t + 1 : DARK; }
      else if (wantLight && isLight(p)) label[p] = LIGHT;
    }
    let clean = modeFilter(label, w, h, K, 1);
    // Az sayıda açık (veya iki yönlü durumda koyu) piksel mürekkep değil, parlama/yansıma ya da kesite giren
    // başka bir nesnedir: toplam mürekkebin %15'inden azsa atılır.
    if (polarity === 'both') {
      let nd = 0, nl = 0, all = 0;
      for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; all++; if (l === DARK) nd++; else if (l === LIGHT) nl++; }
      const drop = nl < 0.15 * all ? LIGHT : nd < 0.15 * all ? DARK : 0;
      if (drop) { clean = Uint8Array.from(clean, l => (l === drop ? 0 : l)); polarity = drop === LIGHT ? 'dark' : 'light'; }
    }
    const beforeEdges = Uint8Array.from(clean);
    const removed = removeSpecksAndEdgeLines(clean, w, h);
    removed.borderWedges = removeBorderWedges(clean, w, h);
    removed.closedNotches = closeNotches(clean, w, h, K, Math.max(1, Math.round(Math.min(w, h) * LIMITS.closeShare)));
    removed.filledHoles = fillSmallHoles(clean, w, h, Math.max(6, Math.round(N * LIMITS.holeShare)));
    removed.droppedParts = dropTinyParts(clean, w, h, LIMITS.partShare);
    removed.mergedSlivers = mergeDarkSlivers(clean, w, h, DARK, Math.max(2, Math.min(w, h) * LIMITS.sliverShare));
    removed.strayParts = dropStrayParts(clean, w, h);
    // Renkli mürekkebin yanında az sayıda ve gerçekte siyah olmayan (orta gri) "koyu" piksel, aynı mürekkebin
    // gölgesi/kenarıdır: en büyük renk mürekkebine katılır. Gerçek siyah mürekkep fotoğrafta da belirgin koyudur.
    // Pozlama: açık zeminde zemin beyaz kabul edilir (ör. gri görünen kâğıt 160 → ×1.5); koyu zeminde sabit.
    const gain = borderLum >= 120 ? Math.min(1.6, Math.max(1, 240 / borderLum)) : 1.25;
    let darkMax = null, darkTint = null;
    if (inkClusters.length) {
      const mxs = [], inkCount = new Float64Array(K);
      for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; inkCount[l]++; if (l === DARK) mxs.push(Math.max(data[4 * p], data[4 * p + 1], data[4 * p + 2])); }
      if (mxs.length) {
        darkMax = medianOf(mxs, mxs.length);
        let total = 0, big = 1; for (let l = 1; l < DARK; l++) { total += inkCount[l]; if (inkCount[l] > inkCount[big]) big = l; }
        if (darkMax > LIMITS.shadowMax && mxs.length < LIMITS.shadowShare * (total + mxs.length)) {
          for (let p = 0; p < N; p++) if (clean[p] === DARK) clean[p] = big;
        } else {
          // "Koyu" piksellerin ortanca rengi bir renkli mürekkebin tonundaysa (ör. küçük lacivert yazı fotoğrafta
          // siyaha yakın çıkar) ve renklilik taşıyorsa, o mürekkebin koyu kaydıdır: ona katılır.
          const med = c => { const a = []; for (let p = 0; p < N; p += 1) if (clean[p] === DARK) a.push(data[4 * p + c]); return medianOf(a, a.length); };
          const dm = [med(0), med(1), med(2)], dSat = Math.max(...dm) - Math.min(...dm), dHue = hueOf(dm[0], dm[1], dm[2]);
          let tint = -1, bd = LIMITS.darkTintHue;
          // Yalnız koyu renkli mürekkebe (lacivert, koyu yeşil, bordo) katılır; turuncu/kırmızı yanındaki gerçek siyah korunur.
          const darkInk = l => { const a = []; for (let p = 0; p < N; p += 3) if (clean[p] === l) a.push(Math.max(data[4 * p], data[4 * p + 1], data[4 * p + 2])); return a.length && medianOf(a, a.length) * gain < 0.55 * 255; };
          for (let l = 1; l < DARK; l++) { if (!inkCount[l]) continue; const d = hueDist(dHue, inkHue[l - 1]); if (d <= bd) { bd = d; tint = l; } }
          darkTint = { sat: dSat, hue: Math.round(dHue) };
          if (tint > 0 && dSat >= LIMITS.darkTintSat && darkInk(tint)) for (let p = 0; p < N; p++) if (clean[p] === DARK) clean[p] = tint;
        }
      }
    }
    // 4) Renkler: kümenin piksellerinin medyanı → canlandırma. Birbirine çok yakın renkler birleşir.
    const counts = new Float64Array(K), sums = Array.from({ length: K }, () => [[], [], []]), groundSum = [[], [], []];
    for (let p = 0; p < N; p++) {
      const l = clean[p];
      if (!l) { if (p % 3 === 0) for (let c = 0; c < 3; c++) groundSum[c].push(data[4 * p + c]); continue; }
      counts[l]++;
      if (l < DARK && label[p] === l) for (let c = 0; c < 3; c++) sums[l][c].push(data[4 * p + c]);
    }
    const paint = [];
    for (let l = 1; l < K; l++) {
      if (l === DARK) { paint[l] = DARK_RGB; continue; }
      if (l === LIGHT) { paint[l] = LIGHT_RGB; continue; }
      const s = sums[l], n = s[0].length;
      paint[l] = vivid(n ? [0, 1, 2].map(c => medianOf(s[c], n)) : [128, 128, 128], gain);
    }
    for (let a = 1; a < DARK; a++) for (let b = a + 1; b < DARK; b++) {
      if (!counts[a] || !counts[b]) continue;
      const d = Math.hypot(...[0, 1, 2].map(c => paint[a][c] - paint[b][c]));
      if (d < 40) { const keep = counts[a] >= counts[b] ? a : b, drop = keep === a ? b : a; for (let p = 0; p < N; p++) if (clean[p] === drop) clean[p] = keep; counts[keep] += counts[drop]; counts[drop] = 0; }
    }
    // 5) Güven denetimi.
    let inkPixels = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (clean[y * w + x]) { inkPixels++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const used = []; for (let l = 1; l < K; l++) if (counts[l] >= Math.max(1, inkPixels * 0.004)) used.push(l);
    const candidateInks = clusters.length - (groundCluster >= 0 ? 1 : 0) + (counts[DARK] ? 1 : 0) + (counts[LIGHT] ? 1 : 0);
    const edgeWidth = edgeTransition(data, w, h, clean);
    const gn = groundSum[0].length, groundRgb = gn ? [0, 1, 2].map(c => medianOf(groundSum[c], gn)) : [255, 255, 255];
    // Açık (beyaz) mürekkep beyaz ambalajda görünmez: zemin rengi ambalaj zemini olarak önerilir.
    const lightInk = used.includes(LIGHT), ground = lightInk ? (groundCluster >= 0 ? vivid(groundRgb) : groundRgb) : null;
    const quality = { coverage: inkPixels / N, darkMax, darkTint, inks: used.length, candidateInks, edgeWidth, polarity, borderLum: Math.round(borderLum), groundCluster: groundCluster >= 0, ...removed };
    const reasons = [];
    if (Math.min(w, h) < LIMITS.minSide) reasons.push('small');
    if (candidateInks > LIMITS.maxInks || used.length > LIMITS.maxInks) reasons.push('too-many-inks');
    if (quality.coverage < LIMITS.minCoverage) reasons.push('little-ink');
    if (quality.coverage > LIMITS.maxCoverage) reasons.push('too-much-ink');
    if (edgeWidth === null) reasons.push('low-contrast');
    else if (edgeWidth > LIMITS.maxEdgeWidth) reasons.push('blurry');
    if (lightInk && Math.min(...groundRgb) > 200) reasons.push('light-on-light');
    const inks = used.map(l => hex(paint[l]));
    const base = { width: w, height: h, inks, quality, reasons, reliable: reasons.length === 0, ground: ground ? hex(ground) : null };
    if (!inkPixels) return { ...base, ok: false, reliable: false, reason: 'no-ink', reasons: reasons.includes('little-ink') ? reasons : [...reasons, 'little-ink'] };
    const out = new Uint8ClampedArray(N * 4);
    for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = paint[l]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    const box = [x0, y0, x1 + 1, y1 + 1];
    // Düzeltilmiş kesitin sonucu ancak aynı logo çıkarsa kullanılır: aynı renk sayısı, aynı kutupluluk,
    // mürekkep payı ±%35 içinde. Aksi halde (ör. beyaz yazı kayboldu) düzeltme bırakılır.
    // Döndürmeden önce kenardan giren parçalar (çizgi, kama, benek) zemin rengine boyanır: döndürülen kesitte
    // artık kenara değmeyecekleri için ikinci geçişte logo sanılmasınlar.
    let fixData = null;
    const cleaned = () => {
      if (fixData) return fixData;
      fixData = Uint8ClampedArray.from(data);
      for (let p = 0; p < N; p++) if (beforeEdges[p] && !clean[p]) { fixData[4 * p] = groundRgb[0]; fixData[4 * p + 1] = groundRgb[1]; fixData[4 * p + 2] = groundRgb[2]; }
      return fixData;
    };
    const sameLogo = r2 => r2.ok && r2.inks.length === used.length && r2.quality.polarity === polarity &&
      r2.reasons.length <= reasons.length && (Math.abs(r2.quality.coverage - quality.coverage) <= 0.35 * quality.coverage ||
      // Düzeltme bir sorun uyarısını kaldırdıysa (ör. bulanık), eğik çekimde kaybolan ince parçalar geri gelmiş
      // demektir: mürekkep payının %75'e kadar artmasına izin verilir.
      (r2.reasons.length < reasons.length && r2.quality.coverage > quality.coverage && r2.quality.coverage <= 1.75 * quality.coverage));
    // Yatık çekim: logo 0.8°–15° yatıksa kesit o açı kadar döndürülür ve bir kez yeniden ayrıştırılır.
    if (options.deskew !== false) {
      const sk = estimateSkew(clean, w, h);
      quality.skew = sk;
      if (Math.abs(sk.angle) >= LIMITS.skewMin && sk.gain >= LIMITS.skewGain) {
        const rot = rotateRgba(cleaned(), w, h, -sk.angle, groundRgb);
        const again = separate(rot.data, rot.width, rot.height, { ...options, deskew: false });
        if (sameLogo(again)) { again.quality.skew = { ...sk, applied: true }; return again; }
      }
    }
    // Yandan çekim (perspektif): dikey kenarlar birbirine yaklaşıyor ya da yatay kenarlar açılıyorsa kesit
    // düzeltilir ve bir kez yeniden ayrıştırılır. Eğik (italik) yazı bozulmasın diye kayma düzeltilmez.
    if (options.perspective !== false) {
      const pe = estimatePerspective(clean, w, h);
      quality.perspective = pe;
      if (pe.gx || pe.gy) {
        const wr = warpPerspective(cleaned(), w, h, pe.gx, pe.gy, groundRgb);
        const again = separate(wr.data, wr.width, wr.height, { ...options, deskew: false, perspective: false });
        if (sameLogo(again)) { again.quality.perspective = { ...pe, applied: true }; if (quality.skew) again.quality.skew = quality.skew; return again; }
      }
    }
    // Rulo: harf çizgileri kenarlara doğru inceliyor ve satırlar aynı silindir yayını çiziyorsa rulo açılır.
    if (options.cylinder !== false) {
      const cyl = estimateCylinder(clean, w, h);
      quality.cylinder = cyl;
      if (cyl) {
        const un = unwrapCylinder(cleaned(), w, h, cyl, groundRgb);
        const again = separate(un.data, un.width, un.height, { ...options, deskew: false, perspective: false, cylinder: false });
        if (sameLogo(again)) { again.quality.cylinder = { ...cyl, applied: true }; if (quality.skew) again.quality.skew = quality.skew; return again; }
      }
    }
    // Dikdörtgen çerçeve fotoğrafta dalgalıysa düz çizilir (bir kez).
    if (options.frame !== false) {
      const fr = estimateFrame(clean, w, h);
      // Çerçeve en güvenilir yatay referanstır: yatıksa (≥0.2°) önce kesit çerçeve yatay olacak şekilde döndürülür.
      const deg = fr ? fr.angle * 180 / Math.PI : 0;
      if (fr && Math.abs(deg) >= 0.2 && options.frameTurn !== false) {
        const rot = rotateRgba(cleaned(), w, h, -deg, groundRgb);
        const again = separate(rot.data, rot.width, rot.height, { ...options, deskew: false, perspective: false, cylinder: false, frameTurn: false });
        if (sameLogo(again) && again.quality.frame) { for (const k of ['skew', 'perspective', 'cylinder']) if (quality[k] && !again.quality[k]) again.quality[k] = quality[k]; again.quality.frame.turned = deg; return again; }
      }
      if (fr) {
        const again = separate(redrawFrame(cleaned(), w, h, fr, groundRgb), w, h, { ...options, deskew: false, perspective: false, cylinder: false, frame: false });
        if (sameLogo(again)) { again.quality.frame = { angle: fr.angle, thick: fr.thick, applied: true }; for (const k of ['skew', 'perspective', 'cylinder']) if (quality[k] && !again.quality[k]) again.quality[k] = quality[k]; return again; }
      }
    }
    // Kavisli yüzey: satırlar farklı açıyla eğikse her satır ayrı hizalanır (bir kez).
    if (options.lines !== false) {
      const al = alignTextLines(clean, w, h);
      if (al) {
        const again = separate(shiftComponents(cleaned(), w, h, al, groundRgb), w, h, { ...options, deskew: false, perspective: false, lines: false });
        if (sameLogo(again)) { again.quality.lines = true; if (quality.skew) again.quality.skew = quality.skew; if (quality.perspective) again.quality.perspective = quality.perspective; return again; }
      }
    }
    // Yarı ton kurtarma (yalnız son çizim; tüm kararlar verildikten sonra): renk gruplaması bulanık ince çizgileri (zeminle karışmış piksel) zemin sayar. Zemin rengiyle
    // her renkli mürekkep arasındaki doğruda, mürekkebe doğru en az projT ilerlemiş ve doğrudan az sapan pikseller
    // o mürekkebe katılır. Koyu/açık (renksiz) mürekkeplere uygulanmaz: zemin gölgesi/parlaması onlara benzer.
    if (options.proj !== false) {
      const gs = [[], [], []], is = Array.from({ length: K }, () => [[], [], []]);
      for (let p = 0; p < N; p += 2) { const l = clean[p]; if (!l) { for (let c = 0; c < 3; c++) gs[c].push(data[4 * p + c]); } else if (l < DARK && label[p] === l) for (let c = 0; c < 3; c++) is[l][c].push(data[4 * p + c]); }
      if (gs[0].length) {
        const G = [0, 1, 2].map(c => medianOf(gs[c], gs[0].length)), axes = [];
        for (let l = 1; l < DARK; l++) {
          if (is[l][0].length < 20) continue;
          const I = [0, 1, 2].map(c => medianOf(is[l][c], is[l][0].length)), v = [I[0] - G[0], I[1] - G[1], I[2] - G[2]], L2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
          // Renk tonu ekseni (parlaklıktan arındırılmış): renkli mürekkepte piksel tonca da mürekkebe kaymış olmalı;
          // gri gölge koyulukta benzese de tonda kaymaz.
          const m = (v[0] + v[1] + v[2]) / 3, cv = [v[0] - m, v[1] - m, v[2] - m], C2 = cv[0] * cv[0] + cv[1] * cv[1] + cv[2] * cv[2];
          if (L2 >= LIMITS.projMinDist * LIMITS.projMinDist) axes.push({ l, v, L2, cv, C2 });
        }
        // Uygun pikseller yalnız mevcut mürekkepten başlayarak komşuluk boyunca katılır (kopuk çizgi birleşir;
        // mürekkebe bağlı olmayan gölge/leke katılmaz).
        const fit = new Uint8Array(N);
        if (axes.length) for (let p = 0; p < N; p++) {
          if (clean[p]) continue;
          const d = [data[4 * p] - G[0], data[4 * p + 1] - G[1], data[4 * p + 2] - G[2]]; let best = 0, bt = 0, be = Infinity;
          for (const a of axes) {
            const t = (d[0] * a.v[0] + d[1] * a.v[1] + d[2] * a.v[2]) / a.L2; if (t < 0.15 || t > 1.6) continue;
            const e0 = d[0] - t * a.v[0], e1 = d[1] - t * a.v[1], e2 = d[2] - t * a.v[2], e = (e0 * e0 + e1 * e1 + e2 * e2) / a.L2;
            if (e < be) { be = e; best = a.l; bt = t; }
          }
          if (!best || bt < LIMITS.projT || be > LIMITS.projPerp * LIMITS.projPerp) continue;
          const ax = axes.find(a => a.l === best);
          if (ax.C2 >= LIMITS.projChroma * LIMITS.projChroma) {
            const m = (d[0] + d[1] + d[2]) / 3, tc = ((d[0] - m) * ax.cv[0] + (d[1] - m) * ax.cv[1] + (d[2] - m) * ax.cv[2]) / ax.C2;
            if (tc < LIMITS.projT) continue;
          }
          fit[p] = best;
        }
        let added = 0; const queue = [];
        for (let p = 0; p < N; p++) if (clean[p] && clean[p] < DARK) queue.push(p);
        for (let qi = 0; qi < queue.length; qi++) {
          const p = queue[qi], l = clean[p], x = p % w, y = (p - x) / w;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
            const q = yy * w + xx; if (clean[q] || fit[q] !== l) continue;
            clean[q] = l; added++; queue.push(q);
          }
        }
        if (added) { clean = modeFilter(clean, w, h, K, 1); quality.halftone = added; }
      }
    }
    // Tram (yarım ton): renkli zemin mürekkebinin beyaza açılmış tonu (ör. mavi ambalajdaki açık mavi tekrar eden
    // işaretler). Baskıda ayrı mürekkep değildir, aynı mürekkebin noktalı basımıdır; ambalaja aynı açıklıkta
    // yarı saydam beyaz olarak işlenir ve baskı rengi sayısını artırmaz.
    const tram = options.tram === false ? null : tramLayer(data, w, h, clean, label, LIGHT, used.includes(LIGHT) && groundCluster >= 0);
    // Desen logoya işlenmez: zemin baskısının parçası olarak ayrı döndürülür (pattern) ve ambalajın bütün renkli
    // zeminine döşenir. Düzenli kafes varsa tek öğe kafes adımıyla; kafes yoksa (serpilmiş desen) logonun dışındaki
    // bir şerit karo olarak tekrarlanır. İkisi de kurulamazsa tram yalnız bulunduğu yerde logoya işlenir.
    const repeat = tram && (tram.lattice || tram.tile), lattice = tram && tram.lattice;
    if (tram) {
      quality.tram = { percent: tram.percent, parts: tram.parts, share: Math.round(tram.share * 1000) / 1000, lattice: !!lattice, tile: !lattice && !!repeat };
      if (!repeat) { box[0] = Math.min(box[0], tram.box[0]); box[1] = Math.min(box[1], tram.box[1]); box[2] = Math.max(box[2], tram.box[2]); box[3] = Math.max(box[3], tram.box[3]); }
    }
    const patternAt = k => repeat ? { level: tram.level, percent: tram.percent, a: repeat.a.map(v => v * k), b: repeat.b.map(v => v * k), origin: repeat.origin.map(v => v * k), parts: repeat.parts.map(q => ({ x: q.x * k, y: q.y * k, symbol: { ...q.symbol, scale: k } })), local: repeat.local ? repeat.local.map(q => ({ x: q.x * k, y: q.y * k, symbol: { ...q.symbol, scale: k } })) : null, clip: repeat.clip ? repeat.clip.map(v => v * k) : null, skip: repeat.skip } : null;
    if (options.smooth) {
      const sm = photoUpscale(data, w, h, clean, K, paint, groundRgb, options.targetLong || LIMITS.smoothLong);
      if (options.edges !== false) sm.data = cleanEdges(sm.data, sm.width, sm.height);
      if (tram && !repeat) paintTram(sm.data, sm.width, sm.height, tram, w, h, paint[LIGHT]);
      return { ...base, ok: true, reason: base.reliable ? null : reasons[0], width: sm.width, height: sm.height, scale: sm.scale, data: sm.data, box: box.map(v => v * sm.scale), pattern: patternAt(sm.scale) };
    }
    if (quality.halftone) for (let p = 0; p < N; p++) { const l = clean[p]; if (!l) continue; const c = paint[l]; out[4 * p] = c[0]; out[4 * p + 1] = c[1]; out[4 * p + 2] = c[2]; out[4 * p + 3] = 255; }
    if (tram && !repeat) paintTram(out, w, h, tram, w, h, paint[LIGHT]);
    return { ...base, ok: true, reason: base.reliable ? null : reasons[0], data: out, box, pattern: patternAt(1) };
  }

  // Tram katmanı: etiketsiz (zemin) piksellerden, zemin rengi ile fotoğraftaki beyaz mürekkep arasındaki doğru üzerinde,
  // yerel zeminden belirgin açık olanlar. Parlama ve ışık düşüşü yerel zeminle (blok alt yüzdeliği) ayıklanır;
  // mürekkep kenarındaki yumuşama halkası alınmaz. Desen sayılması için benzer boyda en az tramParts parça gerekir
  // (tekrar); tek büyük parlak leke ya da kenara giren yüzey desen değildir. Tek tram açıklığı (ortanca) kullanılır.
  function tramLayer(data, w, h, clean, label, LIGHT, eligible) {
    if (!eligible) return null;
    const N = w * h, gs = [[], [], []], ls = [[], [], []];
    for (let p = 0; p < N; p++) {
      if (!clean[p]) { if (p % 2 === 0) for (let c = 0; c < 3; c++) gs[c].push(data[4 * p + c]); }
      else if (clean[p] === LIGHT && label[p] === LIGHT) for (let c = 0; c < 3; c++) ls[c].push(data[4 * p + c]);
    }
    if (gs[0].length < 100 || ls[0].length < 20) return null;
    const G = gs.map(a => medianOf(a, a.length)), Lw = ls.map(a => medianOf(a, a.length));
    const v = [Lw[0] - G[0], Lw[1] - G[1], Lw[2] - G[2]], L2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
    if (L2 < LIMITS.projMinDist * LIMITS.projMinDist) return null;
    // Mürekkep ve çevresindeki yumuşama halkası.
    const halo = Math.max(2, Math.round(Math.min(w, h) * LIMITS.tramHalo)), near = new Uint8Array(N);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!clean[y * w + x]) continue;
      for (let dy = -halo; dy <= halo; dy++) { const yy = y + dy; if (yy < 0 || yy >= h) continue; for (let dx = -halo; dx <= halo; dx++) { const xx = x + dx; if (xx >= 0 && xx < w) near[yy * w + xx] = 1; } }
    }
    const t = new Float32Array(N), ok = new Uint8Array(N);
    for (let p = 0; p < N; p++) {
      if (near[p]) continue;
      const d0 = data[4 * p] - G[0], d1 = data[4 * p + 1] - G[1], d2 = data[4 * p + 2] - G[2], tt = (d0 * v[0] + d1 * v[1] + d2 * v[2]) / L2;
      const e0 = d0 - tt * v[0], e1 = d1 - tt * v[1], e2 = d2 - tt * v[2];
      t[p] = Math.max(0, Math.min(1, tt)) * 255;
      if ((e0 * e0 + e1 * e1 + e2 * e2) / L2 <= LIMITS.tramPerp * LIMITS.tramPerp) ok[p] = 1;
    }
    const base = localGround(t, w, h, false, near);
    let lab = new Uint8Array(N);
    for (let p = 0; p < N; p++) { if (!ok[p]) continue; const tl = (t[p] - base[p]) / 255; if (tl >= LIMITS.tramMin && tl <= LIMITS.tramMax) lab[p] = 1; }
    lab = modeFilter(lab, w, h, 2, 1);
    for (let p = 0; p < N; p++) if (near[p]) lab[p] = 0;
    // Parçalar.
    const comp = new Int32Array(N).fill(-1), stack = new Int32Array(N), parts = [];
    for (let s0 = 0; s0 < N; s0++) {
      if (!lab[s0] || comp[s0] >= 0) continue;
      let top = 0, n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1, edge = false, sx = 0, sy = 0; const id = parts.length; stack[top++] = s0; comp[s0] = id;
      while (top) {
        const p = stack[--top], x = p % w, y = (p - x) / w; n++; sx += x; sy += y;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (!x || !y || x === w - 1 || y === h - 1) edge = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (lab[q] && comp[q] < 0) { comp[q] = id; stack[top++] = q; }
        }
      }
      parts.push({ n, edge, box: [x0, y0, x1 + 1, y1 + 1], cx: sx / n, cy: sy / n });
    }
    const big = parts.filter(c => c.n >= Math.max(12, N * 0.00005) && !c.edge);
    if (big.length < LIMITS.tramParts) return null;
    // Tipik parça boyu alana göre ağırlıklı ortancadır: çok sayıda küçük kırıntı onu küçültemez.
    const sizes = big.map(c => c.n).sort((a, b) => a - b), total = sizes.reduce((a, b) => a + b, 0);
    let med = sizes[sizes.length - 1]; for (let i = 0, acc = 0; i < sizes.length; i++) { acc += sizes[i]; if (acc >= total / 2) { med = sizes[i]; break; } }
    const keep = new Uint8Array(parts.length);
    // Tipik parçanın kutu ölçüleri: benzer boydaki parçaların ortancası. Desen öğesi tekrar ettiği için ölçüsü de
    // benzerdir; kenar çizgisine (ör. paket ağzı) yapışmış ya da kenarda yarım kalmış parça bu ölçüye uymaz ve atılır.
    const sim = big.filter(c => c.n >= 0.5 * med && c.n <= 2 * med), similar = sim.length;
    const bw0 = medianOf(sim.map(c => c.box[2] - c.box[0]), sim.length), bh0 = medianOf(sim.map(c => c.box[3] - c.box[1]), sim.length);
    const shaped = c => { const bw = c.box[2] - c.box[0], bh = c.box[3] - c.box[1]; return bw >= 0.7 * bw0 && bw <= 1.4 * bw0 && bh >= 0.7 * bh0 && bh <= 1.4 * bh0; };
    let area = 0;
    parts.forEach((c, i) => { if (!c.edge && c.n >= 0.6 * med && c.n <= 1.6 * med && shaped(c)) { keep[i] = 1; area += c.n; } });
    if (similar < LIMITS.tramParts || area < LIMITS.tramShare * N) return null;
    const mask = new Uint8Array(N), tv = [], bx = [w, h, 0, 0]; let kept = 0;
    parts.forEach((c, i) => { if (keep[i]) { kept++; bx[0] = Math.min(bx[0], c.box[0]); bx[1] = Math.min(bx[1], c.box[1]); bx[2] = Math.max(bx[2], c.box[2]); bx[3] = Math.max(bx[3], c.box[3]); } });
    for (let p = 0; p < N; p++) if (comp[p] >= 0 && keep[comp[p]]) { mask[p] = 1; tv.push((t[p] - base[p]) / 255); }
    // Tek açıklık: ortanca; baskıdaki gibi %5 adımlara yuvarlanır.
    const level = Math.max(0.1, Math.min(0.9, Math.round(medianOf(tv, tv.length) * 20) / 20));
    const keptParts = parts.filter((c, i) => keep[i]), keptIds = []; keep.forEach((v, i) => { if (v) keptIds.push(i); });
    const lattice = tramLattice(keptParts, comp, keptIds, clean, w, h);
    const tile = lattice ? null : tramTile(keptParts, comp, keptIds, clean, w, h);
    return { mask, level, percent: Math.round((1 - level) * 100), parts: kept, share: area / N, box: bx, lattice, tile };
  }

  // Desen kafesi: tram parçaları düzenli bir ızgarada tekrar ediyorsa (yatay adım a, sonraki sıraya adım b; sıralar kaydırılmış
  // olabilir) kafes ve tek bir temiz desen öğesi çıkarılır. Öğe, bütün parçaların ağırlık merkezine göre hizalanmış
  // ortalamasıdır: parlamada bozulan tek tek parçalar temiz öğeyi bozmaz. Kesit içinde öğe beklenen ama bulunmayan ve
  // mürekkebe değen yerler (logonun çevresindeki boşluk) atlanır. Düzenli değilse null: desen yalnız bulunduğu yerde kalır.
  function tramLattice(parts, comp, keptIds, clean, w, h) {
    if (parts.length < LIMITS.tramParts) return null;
    const P = parts.map(c => [c.cx, c.cy]), sub = (u, v) => [u[0] - v[0], u[1] - v[1]], len = v => Math.hypot(v[0], v[1]);
    const nearest = (i, ok) => { let best = null, bd = Infinity; for (let j = 0; j < P.length; j++) { if (j === i) continue; const v = sub(P[j], P[i]); if (!ok(v)) continue; const d = len(v); if (d < bd) { bd = d; best = v; } } return best; };
    const av = P.map((_, i) => nearest(i, v => v[0] > 0 && Math.abs(v[1]) < 0.5 * v[0])).filter(Boolean);
    if (av.length < LIMITS.tramParts) return null;
    const a = [medianOf(av.map(v => v[0]), av.length), medianOf(av.map(v => v[1]), av.length)], A2 = a[0] * a[0] + a[1] * a[1], La = Math.sqrt(A2);
    const perpOf = v => (v[1] * a[0] - v[0] * a[1]) / La;
    const bv = P.map((_, i) => nearest(i, v => perpOf(v) > 0.35 * La)).filter(Boolean);
    if (bv.length < LIMITS.tramParts) return null;
    // b'nin a yönündeki payı a'ya göre dairesel (0..1); dik payı ortanca.
    let cs = 0, sn = 0; for (const v of bv) { const f = (v[0] * a[0] + v[1] * a[1]) / A2, ang = 2 * Math.PI * (f - Math.floor(f)); cs += Math.cos(ang); sn += Math.sin(ang); }
    let f = Math.atan2(sn, cs) / (2 * Math.PI); if (f < 0) f += 1;
    const pp = medianOf(bv.map(perpOf), bv.length), b = [f * a[0] - pp * a[1] / La, f * a[1] + pp * a[0] / La];
    if (len(b) < 0.3 * La) return null;
    // Kafes koordinatı: p = o + n·a + m·b. Başlangıç: merkeze en yakın parça; uyum: en yakın kafes noktasına uzaklık.
    const det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-6) return null;
    const coef = v => [(v[0] * b[1] - v[1] * b[0]) / det, (a[0] * v[1] - a[1] * v[0]) / det];
    let o = P[0], od = Infinity; for (const q of P) { const d = Math.hypot(q[0] - w / 2, q[1] - h / 2); if (d < od) { od = d; o = q; } }
    const tol = 0.3 * Math.min(La, Math.abs(pp)), fitOf = q => { const c = coef(sub(q, o)), n = Math.round(c[0]), m = Math.round(c[1]); const r = sub(q, [o[0] + n * a[0] + m * b[0], o[1] + n * a[1] + m * b[1]]); return { n, m, r, d: len(r) }; };
    let fits = P.map(fitOf); const good = fits.filter(x => x.d <= tol);
    // Fotoğraftaki kırışık/kavisli paket kafesi biraz büker: uyum payı adımın %30'u, parçaların %70'i uymalı.
    if (good.length < Math.max(LIMITS.tramParts, 0.7 * P.length)) return null;
    o = [o[0] + medianOf(good.map(x => x.r[0]), good.length), o[1] + medianOf(good.map(x => x.r[1]), good.length)];
    fits = P.map(fitOf);
    // Öğe: uyan parçaların ağırlık merkezine hizalı maske ortalaması.
    const ids = []; parts.forEach((c, i) => { if (fits[i].d <= tol) ids.push(i); });
    const sw = Math.ceil(Math.max(...ids.map(i => parts[i].box[2] - parts[i].box[0]))) + 4, sh = Math.ceil(Math.max(...ids.map(i => parts[i].box[3] - parts[i].box[1]))) + 4;
    const cov = new Float32Array(sw * sh); let k = 0;
    // Parçanın kimliği: comp etiketi; parts, keep sırasıyla süzülmüş olduğundan keptIds[i] ile eşlenir.
    for (const i of ids) {
      const c = parts[i], cid = keptIds[i], ox = c.cx - sw / 2, oy = c.cy - sh / 2;
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
        const X = Math.round(ox + x), Y = Math.round(oy + y); if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        if (comp[Y * w + X] === cid) cov[y * sw + x] += 1;
      }
      k++;
    }
    for (let i = 0; i < cov.length; i++) cov[i] /= k;
    // Atlanacak kafes noktaları: kesit içinde, öğe bulunmamış ve öğe penceresi mürekkebe değiyor.
    const found = new Set(ids.map(i => fits[i].n + ',' + fits[i].m)), skip = [];
    const c0 = [[0, 0], [w, 0], [0, h], [w, h]].map(q => coef(sub(q, o)));
    const nMin = Math.floor(Math.min(...c0.map(c => c[0]))) - 1, nMax = Math.ceil(Math.max(...c0.map(c => c[0]))) + 1, mMin = Math.floor(Math.min(...c0.map(c => c[1]))) - 1, mMax = Math.ceil(Math.max(...c0.map(c => c[1]))) + 1;
    for (let m = mMin; m <= mMax; m++) for (let n = nMin; n <= nMax; n++) {
      if (found.has(n + ',' + m)) continue;
      const cx = o[0] + n * a[0] + m * b[0], cy = o[1] + n * a[1] + m * b[1];
      const x0 = Math.round(cx - sw / 2), y0 = Math.round(cy - sh / 2), x1 = x0 + sw, y1 = y0 + sh;
      if (x1 <= 0 || y1 <= 0 || x0 >= w || y0 >= h) continue;
      let ink = false; for (let y = Math.max(0, y0); y < Math.min(h, y1) && !ink; y++) for (let x = Math.max(0, x0); x < Math.min(w, x1); x++) if (clean[y * w + x]) { ink = true; break; }
      if (ink) skip.push([n, m, 0]);
    }
    return { a, b, origin: o, parts: [{ x: 0, y: 0, symbol: { width: sw, height: sh, coverage: cov } }], skip, fitted: ids.length };
  }

  // Serpilmiş desen karosu: kafes yoksa logonun (mürekkebin) dışında kalan en kalabalık şerit (üst, alt, sol, sağ)
  // karo olur ve iki yönde, parçalar arasındaki olağan boşlukla tekrarlanır. Fotoğrafta desenin görüldüğü bölgede (bütün
  // parçaları kapsayan kutu, clip) karo çizilmez; oradaki parçalar fotoğraftaki yerlerinde ve şekilleriyle (local) aynen
  // kalır. Karo bu bölgenin dışında, fotoğraftaki yerinden başlayarak sürer.
  function tramTile(parts, comp, keptIds, clean, w, h) {
    const min = Math.max(3, Math.ceil(LIMITS.tramParts / 2)); if (parts.length < min) return null;
    let ix0 = w, iy0 = h, ix1 = -1, iy1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (clean[y * w + x]) { if (x < ix0) ix0 = x; if (x > ix1) ix1 = x; if (y < iy0) iy0 = y; if (y > iy1) iy1 = y; }
    const bw = medianOf(parts.map(c => c.box[2] - c.box[0]), parts.length), bh = medianOf(parts.map(c => c.box[3] - c.box[1]), parts.length);
    const strips = ix1 < 0 ? [[0, 0, w, h]] : [[0, 0, w, iy0 - bh / 2], [0, iy1 + 1 + bh / 2, w, h], [0, 0, ix0 - bw / 2, h], [ix1 + 1 + bw / 2, 0, w, h]];
    let sel = null;
    for (const r of strips) { const inside = parts.map((c, i) => i).filter(i => { const b = parts[i].box; return b[0] >= r[0] && b[1] >= r[1] && b[2] <= r[2] && b[3] <= r[3]; }); if (!sel || inside.length > sel.length) sel = inside; }
    if (!sel || sel.length < min) return null;
    // Olağan boşluk: en yakın komşu merkez uzaklığının ortancası − parça boyu (en az parça boyunun dörtte biri).
    const nn = sel.map(i => { let d = Infinity; for (const j of sel) if (j !== i) d = Math.min(d, Math.hypot(parts[j].cx - parts[i].cx, parts[j].cy - parts[i].cy)); return d; });
    const near = medianOf(nn, nn.length), gx = Math.max(0.25 * bw, near - bw), gy = Math.max(0.25 * bh, near - bh);
    const boxOf = ids => [Math.min(...ids.map(i => parts[i].box[0])), Math.min(...ids.map(i => parts[i].box[1])), Math.max(...ids.map(i => parts[i].box[2])), Math.max(...ids.map(i => parts[i].box[3]))];
    const U = boxOf(sel), a = [U[2] - U[0] + gx, 0], b = [0, U[3] - U[1] + gy], o = [U[0], U[1]];
    const item = i => {
      const c = parts[i], cid = keptIds[i], sw = c.box[2] - c.box[0] + 4, sh = c.box[3] - c.box[1] + 4, x0 = Math.round(c.cx - sw / 2), y0 = Math.round(c.cy - sh / 2), cov = new Float32Array(sw * sh);
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const X = x0 + x, Y = y0 + y; if (X >= 0 && Y >= 0 && X < w && Y < h && comp[Y * w + X] === cid) cov[y * sw + x] = 1; }
      return { x: x0 + sw / 2 - o[0], y: y0 + sh / 2 - o[1], symbol: { width: sw, height: sh, coverage: cov } };
    };
    const all = parts.map((c, i) => i), A = boxOf(all), clip = [A[0] - gx / 2 - o[0], A[1] - gy / 2 - o[1], A[2] + gx / 2 - o[0], A[3] + gy / 2 - o[1]];
    return { a, b, origin: o, parts: sel.map(item), local: all.map(item), clip, skip: [] };
  }

  // Tram maskesini (w×h) çıktı boyutuna (W×H) yumuşak kenarla büyütür ve mürekkebin ALTINA yarı saydam beyaz olarak işler.
  function paintTram(out, W, H, tram, w, h, white) {
    const N = w * h, f = new Float32Array(N);
    for (let p = 0; p < N; p++) f[p] = tram.mask[p];
    const m = boxBlur(f, w, h, 1), sx = w / W, sy = h / H, col = white || LIGHT_RGB;
    for (let Y = 0; Y < H; Y++) {
      const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) * sy - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
      for (let X = 0; X < W; X++) {
        const fx = Math.min(w - 1, Math.max(0, (X + 0.5) * sx - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
        const v = (m[y0 * w + x0] * (1 - tx) + m[y0 * w + x1] * tx) * (1 - ty) + (m[y1 * w + x0] * (1 - tx) + m[y1 * w + x1] * tx) * ty;
        const cov = Math.max(0, Math.min(1, (v - 0.5) * 3 + 0.5)); if (cov <= 0) continue;
        const at = tram.level * cov, q = 4 * (Y * W + X), ai = out[q + 3] / 255, a = ai + at * (1 - ai); if (a <= 0) continue;
        for (let c = 0; c < 3; c++) out[q + c] = Math.round((out[q + c] * ai + col[c] * at * (1 - ai)) / a);
        out[q + 3] = Math.round(a * 255);
      }
    }
  }

  // Satır hizalama: kavisli yüzeyden (şişe, bardak) çekilen fotoğrafta her yazı satırı farklı açıyla eğik çıkar;
  // tek açıyla döndürme hepsini düzeltemez. Benzer boydaki harflerden oluşan, alt çizgisi DÜZ ama eğik satırların
  // harfleri dikeyde kaydırılarak hizalanır. Kavisli (tasarım gereği eğri) yazılar, büyük şekiller dokunulmaz.
  // Dönüş: her bileşen için dikey kayma (piksel) ya da hiçbir satır uygun değilse null.
  // Yazı satırları: bağlantılı parçalar bulunur, dikeyde örtüşen benzer boydakiler satır olur.
  function textLines(label, w, h) {
    const N = w * h, comp = new Int32Array(N).fill(-1), comps = [], stack = new Int32Array(N);
    for (let p0 = 0; p0 < N; p0++) {
      if (!label[p0] || comp[p0] >= 0) continue;
      const id = comps.length; let sp = 0, n = 0, x0 = w, x1 = -1, y0 = h, y1 = -1, sx = 0;
      stack[sp++] = p0; comp[p0] = id;
      while (sp) {
        const p = stack[--sp], x = p % w, y = (p - x) / w; n++; sx += x;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx; if (label[q] && comp[q] < 0) { comp[q] = id; stack[sp++] = q; }
        }
      }
      comps.push({ id, n, x0, x1, y0, y1, cx: sx / n, hh: y1 - y0 + 1, line: -1 });
    }
    const cand = comps.filter(c => c.hh >= 6 && c.n >= 15).sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1));
    if (cand.length < 4) return { comp, comps, lines: [] };
    // Satır kümeleri: dikey örtüşmesi iki boyun büyüğünün yarısını aşan parçalar aynı satırdadır
    // (büyük şekil küçük harfle, ince yazı iri yazıyla aynı satıra girmez).
    const lines = [];
    for (const c of cand) {
      let best = null, bo = 0;
      for (const L of lines) { const ov = Math.min(c.y1, L.y1) - Math.max(c.y0, L.y0); const o = ov / Math.max(c.hh, L.y1 - L.y0 + 1); if (o > 0.5 && o > bo) { bo = o; best = L; } }
      if (best) { best.m.push(c); best.y0 = medianOf(best.m.map(m => m.y0), best.m.length); best.y1 = medianOf(best.m.map(m => m.y1), best.m.length); }
      else lines.push({ m: [c], y0: c.y0, y1: c.y1 });
    }
    for (const L of lines) { const lh0 = medianOf(L.m.map(c => c.hh), L.m.length); L.m = L.m.filter(c => c.hh >= 0.6 * lh0 && c.hh <= 1.6 * lh0); }
    for (const L of lines) L.lh = L.m.length ? medianOf(L.m.map(c => c.hh), L.m.length) : 0;
    return { comp, comps, lines: lines.filter(L => L.m.length) };
  }

  function alignTextLines(label, w, h) {
    const { comp, comps, lines } = textLines(label, w, h);
    if (!lines.length) return null;
    const shift = new Float64Array(comps.length); let any = false;
    for (const L of lines) {
      const m = L.m; if (m.length < 4) continue;
      const lh = medianOf(m.map(c => c.hh), m.length), xs = m.map(c => c.cx), span = Math.max(...m.map(c => c.x1)) - Math.min(...m.map(c => c.x0));
      if (span < 3 * lh) continue;
      // Theil–Sen eğimi: harf altları (p, y gibi kuyruklu harfler aykırı değer olarak elenir).
      const sl = []; for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) if (Math.abs(xs[j] - xs[i]) > lh * 0.5) sl.push((m[j].y1 - m[i].y1) / (xs[j] - xs[i]));
      if (sl.length < 3) continue;
      const slope = medianOf(sl, sl.length), ang = Math.abs(Math.atan(slope) * 180 / Math.PI);
      const res = m.map(c => c.y1 - slope * c.cx), b = medianOf(res, res.length);
      const dev = medianOf(res.map(r => Math.abs(r - b)), res.length);
      if (ang < LIMITS.lineMin || ang > LIMITS.lineMax || dev > LIMITS.lineFit * lh) continue;
      // Kavis denetimi: harfler soldan sağa üçe bölünür; ortadaki üçte birin sapması uçlarınkinden belirgin
      // farklıysa satır bilerek kavisli tasarlanmıştır (yay biçimli yazı), hizalanmaz.
      const ord = m.map((c, i) => [c.cx, res[i] - b]).sort((u, v) => u[0] - v[0]), k3 = Math.max(1, Math.floor(ord.length / 3));
      const outer = ord.slice(0, k3).concat(ord.slice(ord.length - k3)).map(v => v[1]), mid = ord.slice(k3, ord.length - k3).map(v => v[1]);
      if (!mid.length || Math.abs(medianOf(mid, mid.length) - medianOf(outer, outer.length)) > LIMITS.lineBow * lh) continue;
      const xm = (Math.min(...xs) + Math.max(...xs)) / 2, x0 = Math.min(...m.map(c => c.x0)), x1 = Math.max(...m.map(c => c.x1));
      // Satırın harfleri ve hemen üstündeki/altındaki küçük işaretler (ü noktası, şapka) birlikte kayar.
      for (const c of comps) {
        if (c.hh > 1.6 * lh || c.cx < x0 || c.cx > x1) continue;
        const inLine = m.includes(c) || (c.hh < 0.6 * lh && c.y1 >= L.y0 - 0.9 * lh && c.y0 <= L.y1 + 0.3 * lh);
        if (!inLine) continue;
        shift[c.id] = -slope * (c.cx - xm); if (Math.abs(shift[c.id]) >= 0.5) any = true;
      }
    }
    return any ? { comp, shift } : null;
  }

  // alignTextLines sonucunu fotoğrafa uygular: her bileşen çevresindeki 2 piksellik kenar halkasıyla birlikte
  // dikeyde kaydırılır, boşalan yer zemin rengiyle doldurulur.
  function shiftComponents(data, w, h, al, fill) {
    const N = w * h, out = Uint8ClampedArray.from(data), owner = new Int32Array(N).fill(-1), R = 2;
    for (let p = 0; p < N; p++) {
      const c = al.comp[p]; if (c < 0 || !Math.round(al.shift[c])) continue;
      const x = p % w, y = (p - x) / w;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const q = yy * w + xx; if (al.comp[q] < 0 || al.comp[q] === c) owner[q] = c;
      }
    }
    for (let p = 0; p < N; p++) if (owner[p] >= 0) { out[4 * p] = fill[0]; out[4 * p + 1] = fill[1]; out[4 * p + 2] = fill[2]; }
    for (let p = 0; p < N; p++) {
      const c = owner[p]; if (c < 0) continue;
      const x = p % w, y = (p - x) / w, ny = y + Math.round(al.shift[c]); if (ny < 0 || ny >= h) continue;
      const q = ny * w + x; out[4 * q] = data[4 * p]; out[4 * q + 1] = data[4 * p + 1]; out[4 * q + 2] = data[4 * p + 2];
    }
    return out;
  }

  // Küçük doğrusal denklem takımı (en küçük kareler, normal denklemler).
  function leastSquares(A, b) {
    const n = A[0].length, M = Array.from({ length: n }, () => new Float64Array(n + 1));
    for (let r = 0; r < A.length; r++) for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += A[r][i] * A[r][j]; M[i][n] += A[r][i] * b[r]; }
    for (let i = 0; i < n; i++) {
      let q = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[q][i])) q = r;
      [M[i], M[q]] = [M[q], M[i]]; if (Math.abs(M[i][i]) < 1e-9) return null;
      for (let r = 0; r < n; r++) { if (r === i) continue; const f = M[r][i] / M[i][i]; for (let j = i; j <= n; j++) M[r][j] -= f * M[i][j]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }

  // Rulo (silindir) üzerinde çekim: yüzey yana döndükçe harflerin dikey çizgileri incelir (cos θ) ve her satır
  // aynı silindirin elips yayını çizer. İkisi birlikte tutarsa rulo sayılır: {cx, R, k, t} (kesit pikseli cinsinden
  // eksen konumu, yarıçap, bakış katsayısı, eğim). Tasarım gereği kavisli yazıda çizgiler incelmez; düz yüzeyde
  // satırlar bombeli değildir; ikisinde de null döner.
  function estimateCylinder(label, w, h) {
    const { comp, lines } = textLines(label, w, h), L = lines.filter(l => l.m.length >= 4);
    const pts = [];
    L.forEach((ln, li) => {
      for (const c of ln.m) {
        const runs = [];
        for (let y = c.y0; y <= c.y1; y++) { let x = c.x0; while (x <= c.x1) { if (comp[y * w + x] === c.id) { let e = x; while (e <= c.x1 && comp[y * w + e] === c.id) e++; runs.push(e - x); x = e; } else x++; } }
        if (!runs.length) continue;
        runs.sort((a, b) => a - b); pts.push({ li, x: c.cx, y: c.y1, lh: ln.lh, sw: runs[Math.floor(runs.length * 0.3)] });
      }
    });
    if (pts.length < 8) return null;
    const nL = L.length, mean = a => a.reduce((u, v) => u + v, 0) / Math.max(1, a.length);
    const lineSw = L.map((_, li) => { const a = pts.filter(p => p.li === li).map(p => p.sw); return medianOf(a, a.length); });
    // İnce yazıda (çizgi < 8 piksel) incelme ölçülemez; yalnız kalın satırların harfleri kullanılır.
    const sp = pts.filter(p => lineSw[p.li] >= 8); if (sp.length < 5) return null;
    const flat = mean(sp.map(p => Math.abs(p.sw - lineSw[p.li]) / lineSw[p.li]));
    if (flat < LIMITS.cylVar) return null;
    let best = null;
    for (let cx = -0.25 * w; cx <= 1.25 * w; cx += w / 50) {
      const far = Math.max(...sp.map(p => Math.abs(p.x - cx)));
      for (let R = Math.max(far / 0.95, 1); R <= 4 * w; R *= 1.04) {
        const c = sp.map(p => Math.cos(Math.asin((p.x - cx) / R)));
        const sc = L.map((_, li) => { let a = 0, b = 0; sp.forEach((p, i) => { if (p.li === li) { a += p.sw * c[i]; b += c[i] * c[i]; } }); return b ? a / b : 1; });
        const r = mean(sp.map((p, i) => Math.abs(p.sw - sc[p.li] * c[i]) / (sc[p.li] * c[i])));
        if (!best || r < best.r) best = { r, cx, R, squash: Math.min(...c) };
      }
    }
    if (!best || best.r > LIMITS.cylGain * flat || best.squash > LIMITS.cylSquash) return null;
    // Bombe: eksen ve yarıçap sabitken harf altları y = c_satır + t·dx + k·(R − √(R² − dx²)).
    const { cx, R } = best, A = [], b = [];
    for (const p of pts) { if (Math.abs(p.x - cx) >= R) continue; const row = new Array(nL + 2).fill(0); row[p.li] = 1; row[nL] = p.x - cx; row[nL + 1] = R - Math.sqrt(R * R - (p.x - cx) ** 2); A.push(row); b.push(p.y); }
    if (A.length < nL + 3) return null;
    let sol = leastSquares(A, b); if (!sol) return null;
    const resid = () => A.map((row, i) => { let v = 0; for (let j = 0; j < row.length; j++) v += row[j] * sol[j]; return Math.abs(v - b[i]) / pts[0].lh; });
    // Kuyruklu harfler (p, y) aykırıdır: bir kez ayıklanıp yeniden çözülür.
    let rr = resid(); const m1 = medianOf(rr, rr.length), keep = rr.map(v => v <= Math.max(2.5 * m1, 0.02));
    const A2 = A.filter((_, i) => keep[i]), b2 = b.filter((_, i) => keep[i]);
    if (A2.length >= nL + 3) sol = leastSquares(A2, b2) || sol;
    rr = A.map((row, i) => { let v = 0; for (let j = 0; j < row.length; j++) v += row[j] * sol[j]; const p = pts.find(q => q.x - cx === row[nL] && q.y === b[i]); return Math.abs(v - b[i]) / (p ? p.lh : pts[0].lh); });
    const k = sol[nL + 1], t = sol[nL], fit = medianOf(rr, rr.length);
    if (Math.abs(k) < LIMITS.cylBowMin || Math.abs(k) > LIMITS.cylBowMax || Math.abs(t) > 0.1 || fit > LIMITS.cylFit) return null;
    return { cx, R, k, t, squash: best.squash };
  }

  // Ruloyu açar: yatayda yay uzunluğuna (x' = R·asin(dx/R)), dikeyde bombe ve eğim düzeltilerek. Eksenin
  // 0.97R ötesi (rulonun arkasına dönen kısım) atılır.
  function unwrapCylinder(data, w, h, cyl, fill) {
    const { cx, R, k, t } = cyl, xa = Math.max(0, cx - 0.97 * R), xb = Math.min(w - 1, cx + 0.97 * R);
    const u = x => R * Math.asin(Math.max(-1, Math.min(1, (x - cx) / R))), u0 = u(xa), u1 = u(xb);
    const shift = x => t * (x - cx) + k * (R - Math.sqrt(Math.max(0, R * R - (x - cx) ** 2)));
    let sMin = Infinity, sMax = -Infinity; for (let x = xa; x <= xb; x++) { const v = shift(x); if (v < sMin) sMin = v; if (v > sMax) sMax = v; }
    const W = Math.max(1, Math.round(u1 - u0)), H = Math.max(1, Math.round(h + sMax - sMin)), out = new Uint8ClampedArray(W * H * 4);
    for (let X = 0; X < W; X++) {
      const x = cx + R * Math.sin((u0 + X + 0.5) / R) - 0.5, sh = shift(x + 0.5) - sMax;
      const x0 = Math.floor(x), fx = x - x0;
      for (let Y = 0; Y < H; Y++) {
        const y = Y + sh, y0 = Math.floor(y), fy = y - y0, q = 4 * (Y * W + X);
        if (x0 < 0 || y0 < 0 || x0 + 1 >= w || y0 + 1 >= h) { out[q] = fill[0]; out[q + 1] = fill[1]; out[q + 2] = fill[2]; out[q + 3] = 255; continue; }
        for (let ch = 0; ch < 3; ch++) {
          const a = data[4 * (y0 * w + x0) + ch], bb = data[4 * (y0 * w + x0 + 1) + ch], c = data[4 * ((y0 + 1) * w + x0) + ch], d = data[4 * ((y0 + 1) * w + x0 + 1) + ch];
          out[q + ch] = (a * (1 - fx) + bb * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
        }
        out[q + 3] = 255;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Dikdörtgen çerçeve: logonun çoğunu saran, ince, pikselleri dört kenara yakın parça. Fotoğraftaki buruşukluk
  // çerçeveyi dalgalı gösterir; çerçeve aynı kalınlıkta düz bir dikdörtgen olarak yeniden çizilir. Yuvarlak, süslü
  // ya da elle çizilmiş çerçeveler dört düz kenara oturmadığı için dokunulmaz. Dönüş: {id, comp, angle, rect, thick} ya da null.
  function estimateFrame(label, w, h) {
    const { comp, comps } = textLines(label, w, h);
    for (const c of comps.slice().sort((a, b) => b.n - a.n)) {
      const cw = c.x1 - c.x0 + 1, ch = c.y1 - c.y0 + 1;
      if (cw < 0.4 * w || ch < 0.4 * h || c.n > 0.25 * cw * ch) continue;
      const tol = Math.max(4, 0.08 * Math.min(cw, ch)), sides = [[], [], [], []]; let near = 0;
      for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) {
        if (comp[y * w + x] !== c.id) continue;
        const d = [y - c.y0, c.x1 - x, c.y1 - y, x - c.x0]; let k = 0; for (let i = 1; i < 4; i++) if (d[i] < d[k]) k = i;
        if (d[k] <= tol) { near++; sides[k].push(x, y); }
      }
      if (near < LIMITS.frameNear * c.n) continue;
      // Kenar başına: dolu konum oranı, kalınlık (konum başına piksel), eğim (Theil–Sen).
      const fit = sides.map((ps, k) => {
        const horiz = k % 2 === 0, m = new Map();
        for (let i = 0; i < ps.length; i += 2) { const key = horiz ? ps[i] : ps[i + 1], v = horiz ? ps[i + 1] : ps[i]; const e = m.get(key); if (e) { e[0] += v; e[1]++; } else m.set(key, [v, 1]); }
        const keys = [...m.keys()].sort((a, b) => a - b), pos = keys.map(q => m.get(q)[0] / m.get(q)[1]), thick = keys.map(q => m.get(q)[1]);
        const sl = [], st = Math.max(1, Math.floor(keys.length / 60));
        for (let i = 0; i < keys.length; i += st) for (let j = i + st; j < keys.length; j += st) sl.push((pos[j] - pos[i]) / (keys[j] - keys[i]));
        return { horiz, cover: keys.length / (horiz ? cw : ch), slope: sl.length ? medianOf(sl, sl.length) : 0, thick: thick.length ? medianOf(thick, thick.length) : 0 };
      });
      const covers = fit.map(f => f.cover).sort((a, b) => a - b);
      if (covers[1] < LIMITS.frameCover || covers[0] < 0.3) continue;
      if (fit.some(f => f.cover >= 0.6 && Math.abs(f.slope) > 0.1)) continue;
      // Dikdörtgenin açısı: dolu yatay kenarların eğimi (dikey kenarlar ona diktir).
      const hs = fit.filter(f => f.horiz && f.cover >= 0.6), angle = Math.atan(hs.reduce((u, f) => u + f.slope * f.cover, 0) / Math.max(1e-9, hs.reduce((u, f) => u + f.cover, 0)));
      const co = Math.cos(angle), si = Math.sin(angle), rot = (x, y) => [x * co + y * si, -x * si + y * co];
      const edge = sides.map((ps, k) => { const a = []; for (let i = 0; i < ps.length; i += 2) a.push(rot(ps[i], ps[i + 1])[k % 2 === 0 ? 1 : 0]); return medianOf(a, a.length); });
      const thick = medianOf(fit.map(f => f.thick), 4);
      return { id: c.id, comp, angle, rect: { top: edge[0], right: edge[1], bottom: edge[2], left: edge[3] }, thick, box: [c.x0, c.y0, c.x1, c.y1] };
    }
    return null;
  }

  // Çerçeveyi fotoğrafta düz çizer: eski çerçeve (2 piksel halkasıyla) zemin rengine boyanır, yerine aynı renkte
  // ve kalınlıkta düz dikdörtgen çizilir.
  function redrawFrame(data, w, h, fr, fill) {
    const out = Uint8ClampedArray.from(data), R = Math.max(3, Math.round(fr.thick)), ink = [[], [], []];
    const [bx0, by0, bx1, by1] = fr.box;
    for (let y = Math.max(0, by0 - R); y <= Math.min(h - 1, by1 + R); y++) for (let x = Math.max(0, bx0 - R); x <= Math.min(w - 1, bx1 + R); x++) {
      const p = y * w + x; if (fr.comp[p] >= 0 && fr.comp[p] !== fr.id) continue;
      let hit = false; for (let dy = -R; dy <= R && !hit; dy++) for (let dx = -R; dx <= R; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h && fr.comp[yy * w + xx] === fr.id) { hit = true; break; } }
      if (!hit) continue;
      if (fr.comp[p] === fr.id) for (let k = 0; k < 3; k++) ink[k].push(data[4 * p + k]);
      out[4 * p] = fill[0]; out[4 * p + 1] = fill[1]; out[4 * p + 2] = fill[2];
    }
    const col = ink.map(a => medianOf(a, a.length)), co = Math.cos(fr.angle), si = Math.sin(fr.angle), t2 = fr.thick / 2, r = fr.rect;
    // Kenar yumuşatma: piksel merkezinin çizgi ortasına uzaklığına göre kısmi örtü; düz çizgi basamaklanmaz.
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x * co + y * si, v = -x * si + y * co;
      if (u < r.left - t2 - 1 || u > r.right + t2 + 1 || v < r.top - t2 - 1 || v > r.bottom + t2 + 1) continue;
      const dH = Math.min(Math.abs(v - r.top), Math.abs(v - r.bottom)), dV = Math.min(Math.abs(u - r.left), Math.abs(u - r.right));
      const c01 = v => Math.min(1, Math.max(0, v));
      // Çizgi uçları köşede dış kenarda kesilir (taşma olmaz).
      const endU = c01(Math.min(u - (r.left - t2) + 0.5, (r.right + t2) - u + 0.5)), endV = c01(Math.min(v - (r.top - t2) + 0.5, (r.bottom + t2) - v + 0.5));
      const cov = Math.max(c01(t2 + 0.5 - dH) * endU, c01(t2 + 0.5 - dV) * endV);
      if (cov <= 0) continue;
      const q = 4 * (y * w + x); for (let k = 0; k < 3; k++) out[q + k] = out[q + k] * (1 - cov) + col[k] * cov;
    }
    return out;
  }

  // Yatıklık ölçümü: mürekkep piksellerinin yatay ve dikey izdüşümleri en keskin (satır/sütunlar en dolu)
  // olduğu açı aranır (−15°…15°). Yazı tabanı ve dik çizgiler doğru açıda tek satırda toplanır.
  // gain: o açıdaki keskinliğin 0°'ye oranı; düz logoda 1 çıkar.
  function estimateSkew(label, w, h) {
    let n = 0; for (let p = 0; p < w * h; p++) if (label[p]) n++;
    if (n < 50) return { angle: 0, gain: 1 };
    const step = Math.max(1, Math.round(Math.sqrt(n / 40000))), pts = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (label[y * w + x]) pts.push(x - w / 2, y - h / 2);
    const m = pts.length / 2, R = Math.ceil(Math.hypot(w, h) / 2) + 2, H1 = new Float64Array(2 * R + 1), H2 = new Float64Array(2 * R + 1);
    const score = a => {
      const r = a * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r); H1.fill(0); H2.fill(0);
      for (let i = 0; i < m; i++) { const x = pts[2 * i], y = pts[2 * i + 1]; H1[Math.round(-x * sn + y * c) + R]++; H2[Math.round(x * c + y * sn) + R]++; }
      let q = 0; for (let k = 0; k < H1.length; k++) q += H1[k] * H1[k] + H2[k] * H2[k]; return q;
    };
    const s0 = score(0); let best = 0, bs = s0;
    for (let a = -15; a <= 15; a += 0.5) { const v = score(a); if (v > bs) { bs = v; best = a; } }
    const c0 = best; for (let a = c0 - 0.4; a <= c0 + 0.41; a += 0.1) { const v = score(a); if (v > bs) { bs = v; best = a; } }
    return { angle: Math.round(best * 10) / 10, gain: Math.round(bs / s0 * 1000) / 1000 };
  }
  // Döndürme (çift doğrusal); taşan köşeler zemin rengiyle dolar. Çıktı döndürülmüş resmin tamamını kapsar.
  function rotateRgba(data, w, h, deg, fill) {
    const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const W = Math.ceil(Math.abs(w * c) + Math.abs(h * s)), H = Math.ceil(Math.abs(w * s) + Math.abs(h * c));
    const out = new Uint8ClampedArray(W * H * 4), cx = w / 2, cy = h / 2, CX = W / 2, CY = H / 2;
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const dx = X + 0.5 - CX, dy = Y + 0.5 - CY, sx = dx * c + dy * s + cx - 0.5, sy = -dx * s + dy * c + cy - 0.5, P = 4 * (Y * W + X);
      if (sx < 0 || sy < 0 || sx > w - 1 || sy > h - 1) { out[P] = fill[0]; out[P + 1] = fill[1]; out[P + 2] = fill[2]; out[P + 3] = 255; continue; }
      const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = sx - x0, ty = sy - y0;
      for (let k = 0; k < 4; k++) {
        const a = data[4 * (y0 * w + x0) + k], b = data[4 * (y0 * w + x1) + k], cc = data[4 * (y1 * w + x0) + k], d = data[4 * (y1 * w + x1) + k];
        out[P + k] = (a * (1 - tx) + b * tx) * (1 - ty) + (cc * (1 - tx) + d * tx) * ty;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Perspektif ölçümü: yatay kenarların eğimi dikey konuma göre, dikey kenarların eğimi yatay konuma göre
  // doğrusal değişiyorsa (çizgiler birbirine yaklaşıyorsa) logo yandan çekilmiştir. Eğimin konuma göre değişimi
  // (b) doğrudan düzeltme katsayısıdır; yeterince örnek ve belirgin eğilim (t) yoksa düzeltilmez.
  function estimatePerspective(label, w, h) {
    const N = w * h, S = Math.max(w, h) / 2, m = new Float32Array(N);
    for (let p = 0; p < N; p++) m[p] = label[p] ? 1 : 0;
    const blur = a => { const o = new Float32Array(N); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let q = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) q += a[(y + j) * w + x + i]; o[y * w + x] = q / 9; } return o; };
    const b = blur(blur(m)), Hs = [], Vs = [];
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const p = y * w + x, v = b[p]; if (v < 0.2 || v > 0.8) continue;
      const gx = b[p + 1] - b[p - 1], gy = b[p + w] - b[p - w], g = Math.hypot(gx, gy); if (g < 0.15) continue;
      if (Math.abs(gy) > Math.abs(gx) * 2.75) Hs.push((y - h / 2) / S, -gx / gy, g);
      else if (Math.abs(gx) > Math.abs(gy) * 2.75) Vs.push((x - w / 2) / S, -gy / gx, g);
    }
    const fit = A => {
      const n = A.length / 3; if (n < 150) return null;
      let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
      for (let i = 0; i < n; i++) { const x = A[3 * i], y = A[3 * i + 1], k = A[3 * i + 2]; sw += k; sx += k * x; sy += k * y; sxx += k * x * x; sxy += k * x * y; }
      const vx = sxx / sw - (sx / sw) ** 2; if (vx < 1e-3) return null;
      const bb = (sxy / sw - (sx / sw) * (sy / sw)) / vx, a = sy / sw - bb * sx / sw;
      let se = 0; for (let i = 0; i < n; i++) { const r = A[3 * i + 1] - a - bb * A[3 * i]; se += A[3 * i + 2] * r * r; }
      const sd = Math.sqrt(se / sw / vx / n);
      return { b: bb, t: Math.abs(bb) / (sd || 1e-9), n };
    };
    const fh = fit(Hs), fv = fit(Vs);
    const take = f => f && f.t >= LIMITS.perspT && Math.abs(f.b) >= LIMITS.perspMin ? Math.max(-LIMITS.perspMax, Math.min(LIMITS.perspMax, f.b)) : 0;
    const r3 = v => Math.round(v * 1000) / 1000;
    return { gx: r3(take(fh)), gy: r3(take(fv)), tH: fh ? r3(fh.t) : 0, tV: fv ? r3(fv.t) : 0, bH: fh ? r3(fh.b) : 0, bV: fv ? r3(fv.b) : 0 };
  }
  // Perspektif düzeltme: (x, y) → (x, y) / (1 + gx·x + gy·y), merkezli ve max(w,h)/2 ile ölçekli koordinatlarda.
  // Ters eşleme kapalı biçimdedir: d = 1 / (1 − gx·x' − gy·y'), (x, y) = (x', y')·d. Taşan köşeler zemin rengi.
  function warpPerspective(data, w, h, gx, gy, fill) {
    const S = Math.max(w, h) / 2, cx = w / 2, cy = h / 2;
    const fwd = (x, y) => { const u = (x - cx) / S, v = (y - cy) / S, d = 1 + gx * u + gy * v; return [u / d, v / d]; };
    let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity;
    for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) { const [u, v] = fwd(x, y); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const W = Math.max(8, Math.min(2 * w, Math.round((u1 - u0) * S))), H = Math.max(8, Math.min(2 * h, Math.round((v1 - v0) * S)));
    const sxs = (u1 - u0) / W, sys = (v1 - v0) / H, out = new Uint8ClampedArray(W * H * 4);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const up = u0 + (X + 0.5) * sxs, vp = v0 + (Y + 0.5) * sys, den = 1 - gx * up - gy * vp, P = 4 * (Y * W + X);
      const sx = den > 0.05 ? up / den * S + cx - 0.5 : -1, sy = den > 0.05 ? vp / den * S + cy - 0.5 : -1;
      if (sx < 0 || sy < 0 || sx > w - 1 || sy > h - 1) { out[P] = fill[0]; out[P + 1] = fill[1]; out[P + 2] = fill[2]; out[P + 3] = 255; continue; }
      const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = sx - x0, ty = sy - y0;
      for (let k = 0; k < 4; k++) {
        const a = data[4 * (y0 * w + x0) + k], bb = data[4 * (y0 * w + x1) + k], c = data[4 * (y1 * w + x0) + k], d = data[4 * (y1 * w + x1) + k];
        out[P + k] = (a * (1 - tx) + bb * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
      }
    }
    return { data: out, width: W, height: H };
  }

  // Fotoğraftan kenar: hangi pikselin hangi mürekkep olduğunu etiket haritası söyler, ama kenarın tam yeri
  // fotoğrafın kendi renk geçişinden (zemin → mürekkep arasındaki konum, 0..1) alınır. Bu değer büyütülürken
  // ara noktalarda hesaplanır ve 0.5'te kesilir: piksel basamağı yerine fotoğraftaki gerçek eğri çıkar.
  // Parlama: etiketin içinde kalan, kâğıt kadar açık ama belirgin biçimde mürekkep rengine kaymış pikseller
  // mürekkep sayılır; soluk/nötr boşluklar (küçük harflerin içi) fotoğraftaki gibi açık kalır.
  function photoUpscale(data, w, h, clean, K, paint, groundRgb, targetLong) {
    const N = w * h, scale = Math.max(1, Math.min(4, Math.round(targetLong / Math.max(w, h)))), W = w * scale, H = h * scale;
    // Yerel zemin: etiketsiz piksellerin geniş ortalaması (ışık düşüşünü izler).
    const bw = new Float32Array(N), br = new Float32Array(N), bg = new Float32Array(N), bb = new Float32Array(N);
    for (let p = 0; p < N; p++) if (!clean[p]) { bw[p] = 1; br[p] = data[4 * p]; bg[p] = data[4 * p + 1]; bb[p] = data[4 * p + 2]; }
    const R = Math.max(6, Math.round(Math.min(w, h) / 10));
    const sw = boxBlur(bw, w, h, R), sr = boxBlur(br, w, h, R), sg = boxBlur(bg, w, h, R), sb = boxBlur(bb, w, h, R);
    const G = new Float32Array(N * 3);
    for (let p = 0; p < N; p++) {
      const k = sw[p];
      if (k > 0.02) { G[3 * p] = sr[p] / k; G[3 * p + 1] = sg[p] / k; G[3 * p + 2] = sb[p] / k; }
      else { G[3 * p] = groundRgb[0]; G[3 * p + 1] = groundRgb[1]; G[3 * p + 2] = groundRgb[2]; }
    }
    // Mürekkebin fotoğraftaki rengi: etiketin iç piksellerinin ortalaması.
    const ref = Array.from({ length: K }, () => [0, 0, 0, 0]);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const p = y * w + x, l = clean[p];
      if (!l || clean[p - 1] !== l || clean[p + 1] !== l || clean[p - w] !== l || clean[p + w] !== l) continue;
      const r0 = ref[l]; r0[0] += data[4 * p]; r0[1] += data[4 * p + 1]; r0[2] += data[4 * p + 2]; r0[3]++;
    }
    for (let l = 1; l < K; l++) { const r0 = ref[l]; if (r0[3]) { r0[0] /= r0[3]; r0[1] /= r0[3]; r0[2] /= r0[3]; } else ref[l] = paint[l] ? paint[l].slice() : [0, 0, 0]; }
    // Aday etiket: mürekkep pikselinin kendisi, zeminde ise 2 piksel içindeki mürekkep.
    let lab = Uint8Array.from(clean);
    for (let pass = 0; pass < 2; pass++) {
      const nx = Uint8Array.from(lab);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const p = y * w + x; if (lab[p]) continue;
        const n = (x > 0 && lab[p - 1]) || (x < w - 1 && lab[p + 1]) || (y > 0 && lab[p - w]) || (y < h - 1 && lab[p + w]);
        if (n) nx[p] = n;
      }
      lab = nx;
    }
    const t = new Float32Array(N);
    for (let p = 0; p < N; p++) {
      const l = lab[p]; if (!l) continue;
      const I = ref[l], gx = G[3 * p], gy = G[3 * p + 1], gz = G[3 * p + 2];
      const dx = I[0] - gx, dy = I[1] - gy, dz = I[2] - gz, dd = dx * dx + dy * dy + dz * dz;
      const r = data[4 * p], g = data[4 * p + 1], b = data[4 * p + 2];
      let v = dd > 1 ? ((r - gx) * dx + (g - gy) * dy + (b - gz) * dz) / dd : (clean[p] ? 1 : 0);
      v = Math.max(0, Math.min(1, v));
      if (clean[p] && v < 0.5) {
        const mx = Math.max(r, g, b), sat = mx - Math.min(r, g, b), gsat = Math.max(gx, gy, gz) - Math.min(gx, gy, gz);
        const isat = Math.max(...I) - Math.min(...I);
        // Parlama kâğıt kadar açıktır ve belirgin renk taşır; bulanık küçük harf içi daha soluk ve koyudur, açık kalır.
        const lum = 0.299 * r + 0.587 * g + 0.114 * b, glum = 0.299 * gx + 0.587 * gy + 0.114 * gz;
        if (isat >= LIMITS.satInk && lum >= glum - 15 && sat >= gsat + 14 && hueDist(hueOf(r, g, b), hueOf(I[0], I[1], I[2])) <= LIMITS.tintHue) v = 1;
      }
      t[p] = v;
    }
    // Hafif 1-2-1 süzgeç: JPEG gürültüsünü alır, köşeyi bozmaz.
    const tt = new Float32Array(N);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let acc = 0, ws = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const k = (i ? 1 : 2) * (j ? 1 : 2); acc += t[Y * w + X] * k; ws += k;
      }
      tt[y * w + x] = acc / ws;
    }
    const data2 = new Uint8ClampedArray(W * H * 4);
    for (let Y = 0; Y < H; Y++) {
      const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) / scale - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
      for (let X = 0; X < W; X++) {
        const fx = Math.min(w - 1, Math.max(0, (X + 0.5) / scale - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
        const a = tt[y0 * w + x0], b = tt[y0 * w + x1], c = tt[y1 * w + x0], d = tt[y1 * w + x1];
        const v = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
        if (v <= 0.3) continue;
        // Kenar genişliği: bir çıktı pikseli kadar yumuşak geçiş.
        const gxv = ((b - a) * (1 - ty) + (d - c) * ty), gyv = ((c - a) * (1 - tx) + (d - b) * tx);
        const grad = Math.hypot(gxv, gyv) / scale, al = Math.max(0, Math.min(1, (v - 0.5) / Math.max(grad, 0.02) + 0.5));
        if (al <= 0) continue;
        const near = (ty < 0.5 ? (tx < 0.5 ? y0 * w + x0 : y0 * w + x1) : (tx < 0.5 ? y1 * w + x0 : y1 * w + x1));
        const l = lab[near] || lab[y0 * w + x0] || lab[y0 * w + x1] || lab[y1 * w + x0] || lab[y1 * w + x1];
        if (!l) continue;
        const col = paint[l], P = Y * W + X;
        data2[4 * P] = col[0]; data2[4 * P + 1] = col[1]; data2[4 * P + 2] = col[2]; data2[4 * P + 3] = Math.round(255 * al);
      }
    }
    return { data: data2, width: W, height: H, scale };
  }

  // Kenar yumuşatma: her mürekkep maskesi büyütülür (çift doğrusal), bulanıklaştırılır ve 0.5 eşiğinde kesilir.
  // Fotoğraftan gelen piksel basamakları ve tırtıklar düzgün eğrilere döner; kenarda yumuşak geçiş (kenar
  // yumuşatma) bırakılır. Şekil değişmez: eşik ortada olduğundan çizgi kalınlığı korunur.
  function boxBlur(src, W, H, r) {
    const tmp = new Float32Array(W * H), out = new Float32Array(W * H), k = 1 / (2 * r + 1);
    for (let y = 0; y < H; y++) {
      let acc = 0; const row = y * W;
      for (let x = -r; x <= r; x++) acc += src[row + Math.min(W - 1, Math.max(0, x))];
      for (let x = 0; x < W; x++) {
        tmp[row + x] = acc * k;
        acc += src[row + Math.min(W - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < W; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[Math.min(H - 1, Math.max(0, y)) * W + x];
      for (let y = 0; y < H; y++) {
        out[y * W + x] = acc * k;
        acc += tmp[Math.min(H - 1, y + r + 1) * W + x] - tmp[Math.max(0, y - r) * W + x];
      }
    }
    return out;
  }
  function smoothUpscale(label, w, h, K, paint, targetLong) {
    const scale = Math.max(1, Math.min(4, Math.round(targetLong / Math.max(w, h)))), W = w * scale, H = h * scale;
    const best = new Float32Array(W * H), bestL = new Uint8Array(W * H);
    const r = Math.max(1, Math.round(scale * LIMITS.smoothRadius));
    for (let l = 1; l < K; l++) {
      let any = false; for (let p = 0; p < w * h; p++) if (label[p] === l) { any = true; break; }
      if (!any) continue;
      const m = new Float32Array(W * H);
      for (let Y = 0; Y < H; Y++) {
        const fy = Math.min(h - 1, Math.max(0, (Y + 0.5) / scale - 0.5)), y0 = Math.floor(fy), y1 = Math.min(h - 1, y0 + 1), ty = fy - y0;
        for (let X = 0; X < W; X++) {
          const fx = Math.min(w - 1, Math.max(0, (X + 0.5) / scale - 0.5)), x0 = Math.floor(fx), x1 = Math.min(w - 1, x0 + 1), tx = fx - x0;
          const a = label[y0 * w + x0] === l, b = label[y0 * w + x1] === l, c = label[y1 * w + x0] === l, d = label[y1 * w + x1] === l;
          m[Y * W + X] = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
        }
      }
      // Üç kutu bulanıklığı ≈ Gauss.
      const g = boxBlur(boxBlur(boxBlur(m, W, H, r), W, H, r), W, H, r);
      for (let P = 0; P < W * H; P++) if (g[P] > best[P]) { best[P] = g[P]; bestL[P] = l; }
    }
    const data = new Uint8ClampedArray(W * H * 4);
    for (let P = 0; P < W * H; P++) {
      const v = best[P]; if (v <= 0.38) continue;
      const c = paint[bestL[P]], t = Math.min(1, (v - 0.38) / 0.24), a = t * t * (3 - 2 * t);
      data[4 * P] = c[0]; data[4 * P + 1] = c[1]; data[4 * P + 2] = c[2]; data[4 * P + 3] = Math.round(255 * a);
    }
    return { data, width: W, height: H, scale };
  }

  // Bulanıklık: mürekkep kenarındaki renk farkı / renk eğimi ≈ geçiş genişliği (piksel). Keskin baskıda 1–3 piksel.
  function edgeTransition(data, w, h, clean) {
    let gr = 0, gg = 0, gb = 0, gn = 0;
    for (let p = 0; p < w * h; p += 3) if (!clean[p]) { gr += data[4 * p]; gg += data[4 * p + 1]; gb += data[4 * p + 2]; gn++; }
    if (!gn) return null;
    const ground = [gr / gn, gg / gn, gb / gn], inkSum = new Map();
    for (let p = 0; p < w * h; p++) { const l = clean[p]; if (!l) continue; let s = inkSum.get(l); if (!s) inkSum.set(l, s = [0, 0, 0, 0]); s[0] += data[4 * p]; s[1] += data[4 * p + 1]; s[2] += data[4 * p + 2]; s[3]++; }
    const inkMean = new Map([...inkSum].map(([l, s]) => [l, [s[0] / s[3], s[1] / s[3], s[2] / s[3]]]));
    const widths = [];
    const at = (x, y, c) => data[4 * (Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))) + c];
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const p = y * w + x, l = clean[p];
      if (!l || (clean[p - 1] && clean[p + 1] && clean[p - w] && clean[p + w])) continue;
      const ink = inkMean.get(l), contrast = Math.hypot(ink[0] - ground[0], ink[1] - ground[1], ink[2] - ground[2]);
      if (contrast < 40) continue;
      let g2 = 0;
      for (let c = 0; c < 3; c++) {
        const gx = (at(x + 1, y - 1, c) + 2 * at(x + 1, y, c) + at(x + 1, y + 1, c) - at(x - 1, y - 1, c) - 2 * at(x - 1, y, c) - at(x - 1, y + 1, c)) / 8;
        const gy = (at(x - 1, y + 1, c) + 2 * at(x, y + 1, c) + at(x + 1, y + 1, c) - at(x - 1, y - 1, c) - 2 * at(x, y - 1, c) - at(x + 1, y - 1, c)) / 8;
        g2 += gx * gx + gy * gy;
      }
      // Sobel/8 yaklaşık birim türev verir; ±1 pikselde ölçüldüğünden geçiş genişliği ≈ kontrast / eğim.
      widths.push(contrast / Math.max(1, Math.sqrt(g2)));
    }
    // Ölçülebilir kenar yok: mürekkep zeminden yeterince ayrışmıyor (düşük kontrast).
    if (widths.length < 20) return null;
    return Math.round(medianOf(widths, widths.length) * 100) / 100;
  }

  // Kenar temizleme (vektör benzeri, yalnız önizleme için): her mürekkep renginin konturu çıkarılır; köşeler korunur,
  // neredeyse düz kenarlar cetvelle çizilmiş gibi düzleşir, kavisler pürüzsüzleşir; sonra kenar yumuşatmalı yeniden boyanır.
  // Pencere ve düzlük eşiği şekil boyuna göre, ama resim boyuna göre üst sınırlı: büyük çizimler (hayvan, çiçek) çokgenleşmez.
  function contours(f, W, H, lev) {
    // Marching squares: hücre köşe değerlerinden lev eşik çizgisi; kenar anahtarlarıyla halkalara bağlanır.
    const segs = new Map(); // başlangıç anahtarı -> {key2, p1, p2}
    const val = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : f[y * W + x];
    const ek = (x, y, d) => (y * (W + 1) + x) * 2 + d; // d=0 yatay kenar (x,y)-(x+1,y), d=1 dikey (x,y)-(x,y+1)
    const pt = (x, y, d) => { if (d === 0) { const a = val(x, y), b = val(x + 1, y); return [x + (lev - a) / (b - a), y]; } const a = val(x, y), b = val(x, y + 1); return [x, y + (lev - a) / (b - a)]; };
    const next = new Map(), P = new Map();
    for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) {
      const a = val(x, y) >= lev, b = val(x + 1, y) >= lev, c = val(x + 1, y + 1) >= lev, d = val(x, y + 1) >= lev;
      const code = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (d ? 1 : 0); if (code === 0 || code === 15) continue;
      const T = ek(x, y, 0), R = ek(x + 1, y, 1), B = ek(x, y + 1, 0), L = ek(x, y, 1);
      const pts = { [T]: [x, y, 0], [R]: [x + 1, y, 1], [B]: [x, y + 1, 0], [L]: [x, y, 1] };
      // iç taraf solda kalacak yönle (saat yönü tersine dış kontur)
      let pairs;
      switch (code) {
        case 1: pairs = [[L, B]]; break; case 2: pairs = [[B, R]]; break; case 3: pairs = [[L, R]]; break;
        case 4: pairs = [[R, T]]; break; case 6: pairs = [[B, T]]; break; case 7: pairs = [[L, T]]; break;
        case 8: pairs = [[T, L]]; break; case 9: pairs = [[T, B]]; break; case 11: pairs = [[T, R]]; break;
        case 12: pairs = [[R, L]]; break; case 13: pairs = [[R, B]]; break; case 14: pairs = [[B, L]]; break;
        case 5: { const m = (val(x, y) + val(x + 1, y) + val(x + 1, y + 1) + val(x, y + 1)) / 4 >= lev; pairs = m ? [[L, T], [R, B]] : [[L, B], [R, T]]; break; }
        case 10: { const m = (val(x, y) + val(x + 1, y) + val(x + 1, y + 1) + val(x, y + 1)) / 4 >= lev; pairs = m ? [[T, R], [B, L]] : [[T, L], [B, R]]; break; }
      }
      for (const [s, e] of pairs) { next.set(s, e); if (!P.has(s)) P.set(s, pt(...pts[s])); if (!P.has(e)) P.set(e, pt(...pts[e])); }
    }
    const loops = [], seen = new Set();
    for (const s of next.keys()) {
      if (seen.has(s)) continue; const loop = []; let k = s;
      while (k !== undefined && !seen.has(k)) { seen.add(k); loop.push(P.get(k)); k = next.get(k); }
      if (loop.length >= 4) loops.push(loop);
    }
    return loops;
  }
  function resample(loop, step) {
    const out = []; let acc = 0; const n = loop.length;
    out.push(loop[0]);
    for (let i = 0; i < n; i++) {
      const a = loop[i], b = loop[(i + 1) % n]; let seg = Math.hypot(b[0] - a[0], b[1] - a[1]), t0 = 0;
      while (acc + seg - t0 >= step) { const t = t0 + (step - acc); out.push([a[0] + (b[0] - a[0]) * t / seg, a[1] + (b[1] - a[1]) * t / seg]); t0 = t; acc = 0; }
      acc += seg - t0;
    }
    if (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < step * 0.5) out.pop();
    return out;
  }
  function cleanLoop(loop, opt) {
    const n0 = loop.length; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of loop) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const size = Math.max(x1 - x0, y1 - y0); if (size < opt.minSize) return loop;
    const p = resample(loop, 1), n = p.length; if (n < 12) return loop;
    const k = Math.max(3, Math.min(opt.kMax ?? 1e9, Math.round(opt.win * size)));
    const ang = new Float64Array(n);
    for (let i = 0; i < n; i++) { const a = p[(i - k + n) % n], b = p[i], c = p[(i + k) % n]; const v1 = Math.atan2(b[1] - a[1], b[0] - a[0]), v2 = Math.atan2(c[1] - b[1], c[0] - b[0]); let d = Math.abs(v2 - v1); if (d > Math.PI) d = 2 * Math.PI - d; ang[i] = d; }
    const corners = [];
    for (let i = 0; i < n; i++) { if (ang[i] < opt.cornerRad) continue; let best = true; for (let j = -k; j <= k; j++) { if (j && ang[(i + j + n) % n] > ang[i]) { best = false; break; } if (j && ang[(i + j + n) % n] === ang[i] && j < 0) { best = false; break; } } if (best) corners.push(i); }
    const out = [];
    const smoothSeg = (seg, closed) => {
      const m = seg.length, s = Math.max(1, k * opt.sigma), R = Math.ceil(2.5 * s), w = []; for (let j = -R; j <= R; j++) w.push(Math.exp(-j * j / (2 * s * s)));
      const r = [];
      for (let i = 0; i < m; i++) {
        if (!closed && (i === 0 || i === m - 1)) { r.push(seg[i]); continue; }
        let sx = 0, sy = 0, sw = 0;
        for (let j = -R; j <= R; j++) {
          let q = i + j; if (closed) q = (q + m) % m; else { if (q < 0) q = -q; if (q > m - 1) q = 2 * (m - 1) - q; if (q < 0 || q > m - 1) continue; }
          // açık parçada uçlara yaklaştıkça pencere daralır: uç noktaya simetrik yansıma ile uç sabit kalır
          const ww = w[j + R]; sx += seg[q][0] * ww; sy += seg[q][1] * ww; sw += ww;
        }
        r.push([sx / sw, sy / sw]);
      }
      return r;
    };
    if (!corners.length) return smoothSeg(p, true);
    // Parçalar: düz olanlara tüm noktalarından geçen en uygun çizgi oturtulur (köşe noktasının pürüzü kenarı eğmesin).
    const segs = [];
    for (let c = 0; c < corners.length; c++) {
      const a = corners[c], b = corners[(c + 1) % corners.length], seg = [];
      for (let i = a; ; i = (i + 1) % n) { seg.push(p[i]); if (i === b && seg.length > 1) break; if (seg.length > n + 1) break; }
      const A = seg[0], B = seg[seg.length - 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      let dev = 0; for (const q of seg) { const d = L > 0 ? Math.abs((B[0] - A[0]) * (A[1] - q[1]) - (A[0] - q[0]) * (B[1] - A[1])) / L : 0; if (d > dev) dev = d; }
      if (L > 2 * k && dev <= Math.min(opt.straight * size, opt.devMax ?? 1e9)) {
        let mx = 0, my = 0; for (const q of seg) { mx += q[0]; my += q[1]; } mx /= seg.length; my /= seg.length;
        let sxx = 0, sxy = 0, syy = 0; for (const q of seg) { const dx = q[0] - mx, dy = q[1] - my; sxx += dx * dx; sxy += dx * dy; syy += dy * dy; }
        const th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
        segs.push({ seg, line: [mx, my, Math.cos(th), Math.sin(th)] });
      } else segs.push({ seg, line: null });
    }
    const onLine = (q, l) => { const t = (q[0] - l[0]) * l[2] + (q[1] - l[1]) * l[3]; return [l[0] + t * l[2], l[1] + t * l[3]]; };
    const cornerAt = c => {
      const P = segs[(c - 1 + segs.length) % segs.length].line, Q = segs[c].line, q = segs[c].seg[0];
      if (P && Q && segs.length > 1) {
        const det = P[2] * Q[3] - P[3] * Q[2];
        if (Math.abs(det) > 0.2) { const t = ((Q[0] - P[0]) * Q[3] - (Q[1] - P[1]) * Q[2]) / det, X = [P[0] + t * P[2], P[1] + t * P[3]]; if (Math.hypot(X[0] - q[0], X[1] - q[1]) <= 2 * k) return X; }
      }
      if (Q) return onLine(q, Q); if (P) return onLine(q, P); return q;
    };
    const cp = segs.map((_, c) => cornerAt(c));
    for (let c = 0; c < segs.length; c++) {
      out.push(cp[c]);
      if (segs[c].line) continue;                        // düz: kenar iki köşe arasında dümdüz
      const sm = smoothSeg(segs[c].seg, false); for (let i = 1; i < sm.length - 1; i++) out.push(sm[i]);
    }
    return out;
  }
  function fillLoops(loops, W, H) {
    const cov = new Float32Array(W * H), SS = 4, edges = [];
    for (const L of loops) for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; if (a[1] !== b[1]) edges.push(a[1] < b[1] ? [a[0], a[1], b[0], b[1]] : [b[0], b[1], a[0], a[1]]); }
    edges.sort((u, v) => u[1] - v[1]);
    const xs = [];
    for (let y = 0; y < H; y++) for (let j = 0; j < SS; j++) {
      const yc = y + (j + 0.5) / SS; xs.length = 0;
      for (const e of edges) { if (e[1] > yc) break; if (e[3] <= yc) continue; xs.push(e[0] + (yc - e[1]) * (e[2] - e[0]) / (e[3] - e[1])); }
      xs.sort((u, v) => u - v);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        // piksel merkezleri x+0.5'te: kapsama piksel aralığı [x, x+1]
        const a = Math.max(0, xs[i]), b = Math.min(W, xs[i + 1]); if (b <= a) continue;
        const ia = Math.floor(a), ib = Math.floor(b);
        if (ia === ib) { cov[y * W + ia] += (b - a) / SS; continue; }
        cov[y * W + ia] += (ia + 1 - a) / SS; for (let x = ia + 1; x < ib; x++) cov[y * W + x] += 1 / SS; if (ib < W) cov[y * W + ib] += (b - ib) / SS;
      }
    }
    return cov;
  }
  function cleanEdges(data, W, H, opt = {}) {
    opt = Object.assign({ minSize: 6, win: LIMITS.edgeWin, cornerRad: LIMITS.edgeCorner * Math.PI / 180, straight: LIMITS.edgeStraight, sigma: 1, kRel: LIMITS.edgeWinMax, devRel: LIMITS.edgeDevMax }, opt);
    const D = Math.max(W, H); if (opt.kRel != null) opt.kMax = Math.max(3, Math.round(opt.kRel * D)); if (opt.devRel != null) opt.devMax = opt.devRel * D;
    const cols = new Map();
    for (let p = 0; p < W * H; p++) { if (!data[4 * p + 3]) continue; const key = (data[4 * p] << 16) | (data[4 * p + 1] << 8) | data[4 * p + 2]; cols.set(key, (cols.get(key) || 0) + 1); }
    const out = new Uint8ClampedArray(W * H * 4);
    for (const key of cols.keys()) {
      const f = new Float32Array(W * H);
      for (let p = 0; p < W * H; p++) if (data[4 * p + 3] && ((data[4 * p] << 16) | (data[4 * p + 1] << 8) | data[4 * p + 2]) === key) f[p] = data[4 * p + 3] / 255;
      // piksel merkezleri: marching squares ızgarası piksel merkezlerinde; dolumda +0.5 kayma
      const loops = contours(f, W, H, 0.5).map(L => cleanLoop(L, opt).map(([x, y]) => [x + 0.5, y + 0.5]));
      const cov = fillLoops(loops, W, H), rgb = [(key >> 16) & 255, (key >> 8) & 255, key & 255];
      for (let p = 0; p < W * H; p++) { const a = Math.min(1, cov[p]); if (a <= 0) continue; const q = 4 * p; if (a * 255 > out[q + 3]) { out[q] = rgb[0]; out[q + 1] = rgb[1]; out[q + 2] = rgb[2]; out[q + 3] = Math.round(a * 255); } }
    }
    return out;
  }

  const api = { LIMITS, separate, tramLayer, smoothUpscale, photoUpscale, estimateSkew, rotateRgba, estimatePerspective, warpPerspective, removeBorderWedges, textLines, alignTextLines, estimateCylinder, unwrapCylinder, estimateFrame, redrawFrame, shiftComponents, cleanEdges, edgeContours: contours, cleanLoop, valleyThreshold, hueClusters, localGround, modeFilter, removeSpecksAndEdgeLines, vivid, edgeTransition };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PhotoInkSeparation = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
(function(root){'use strict';
function candidates(data,w,h){const border=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(x<4||y<4||x>w-5||y>h-5){const j=(y*w+x)*4;border.push([data[j],data[j+1],data[j+2]]);}const bins=new Map();for(const p of border){const k=p.map(v=>Math.floor(v/32)).join(',');if(!bins.has(k))bins.set(k,[]);bins.get(k).push(p);}const top=[...bins.values()].sort((a,b)=>b.length-a.length)[0],bg=[0,1,2].map(k=>top.reduce((s,p)=>s+p[k],0)/top.length),all=[];
for(const mode of [0,1,2]){const mask=new Uint8Array(w*h),seen=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const j=i*4,r=data[j],g=data[j+1],b=data[j+2];mask[i]=data[j+3]>240&&(mode===0?Math.hypot(r-bg[0],g-bg[1],b-bg[2])>48:mode===1?Math.min(r,g,b)>165&&Math.max(r,g,b)-Math.min(r,g,b)<80:Math.hypot((r-g)-(bg[0]-bg[1]),(b-g)-(bg[2]-bg[1]))>28)?1:0;}for(let start=0;start<w*h;start++){if(!mask[start]||seen[start])continue;const queue=[start],pts=[];seen[start]=1;let head=0,minX=w,minY=h,maxX=0,maxY=0;while(head<queue.length){const i=queue[head++],x=i%w,y=Math.floor(i/w);pts.push([x,y]);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);for(const n of [x?i-1:-1,x<w-1?i+1:-1,y?i-w:-1,y<h-1?i+w:-1])if(n>=0&&mask[n]&&!seen[n]){seen[n]=1;queue.push(n);}}if(pts.length<w*h*.025||pts.length>w*h*.8)continue;const touch=[minX<2,minY<2,maxX>w-3,maxY>h-3].filter(Boolean).length;if(touch>=2)continue;const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length;let xx=0,yy=0,xy=0;for(const [x,y]of pts){xx+=(x-cx)**2;yy+=(y-cy)**2;xy+=(x-cx)*(y-cy);}const angle=.5*Math.atan2(2*xy,xx-yy),co=Math.cos(angle),si=Math.sin(angle);let u0=Infinity,u1=-Infinity,v0=Infinity,v1=-Infinity;for(const [x,y]of pts){const u=(x-cx)*co+(y-cy)*si,v=-(x-cx)*si+(y-cy)*co;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v);}const ratio=(u1-u0)/(v1-v0);if(ratio<1.2||ratio>7||pts.length/((u1-u0)*(v1-v0))<.28)continue;const quad=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>({x:Math.max(0,Math.min(1,(cx+u*co-v*si)/w)),y:Math.max(0,Math.min(1,(cy+u*si+v*co)/h))}));const region=new Uint8Array(w*h);for(const [xx,yy]of pts)region[yy*w+xx]=1;const outside=new Uint8Array(w*h),fq=[];function flood(i){if(i<0||i>=w*h||outside[i]||region[i])return;outside[i]=1;fq.push(i);}for(let xx=0;xx<w;xx++){flood(xx);flood((h-1)*w+xx);}for(let yy=0;yy<h;yy++){flood(yy*w);flood(yy*w+w-1);}for(let k=0;k<fq.length;k++){const i=fq[k];if(i%w)flood(i-1);if(i%w<w-1)flood(i+1);flood(i-w);flood(i+w);}for(let i=0;i<region.length;i++)if(!outside[i])region[i]=1;all.push({quad,region:{data:region,width:w,height:h},backgroundRGB:bg.map(Math.round),score:pts.length/(w*h)*(touch?.45:1)*(mode===2?1.2:1),box:[minX/w,minY/h,maxX/w,maxY/h],clipped:touch>0});}}
all.sort((a,b)=>b.score-a.score);const result=[];for(const c of all){if(result.some(d=>{const a=c.box,b=d.box,ix=Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0])),iy=Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));return ix*iy/Math.min((a[2]-a[0])*(a[3]-a[1]),(b[2]-b[0])*(b[3]-b[1]))>.6;}))continue;result.push(c);if(result.length===5)break;}return result;}
function homography(q){const [p0,p1,p2,p3]=q,dx1=p1.x-p2.x,dx2=p3.x-p2.x,dx3=p0.x-p1.x+p2.x-p3.x,dy1=p1.y-p2.y,dy2=p3.y-p2.y,dy3=p0.y-p1.y+p2.y-p3.y;let g=0,h=0;if(Math.abs(dx3)+Math.abs(dy3)>1e-8){const den=dx1*dy2-dx2*dy1;if(Math.abs(den)<1e-8)throw Error('Alan köşeleri üst üste geldi. Alanı yeniden seçin.');g=(dx3*dy2-dx2*dy3)/den;h=(dx1*dy3-dx3*dy1)/den;}return [p1.x-p0.x+g*p1.x,p3.x-p0.x+h*p3.x,p0.x,p1.y-p0.y+g*p1.y,p3.y-p0.y+h*p3.y,p0.y,g,h];}
function valid(q){let sign=0,area=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=q[(i+2)%4],cross=(b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x);if(Math.abs(cross)<.0001)return false;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross);area+=a.x*b.y-a.y*b.x;}return Math.abs(area)>.01;}
function rectify(image,q,flip=false,region=null){if(!valid(q))throw Error('Alan köşeleri çapraz veya çok dar. Alanı düzeltin.');const src=document.createElement('canvas'),scale=Math.min(1,1800/Math.max(image.width,image.height));src.width=Math.round(image.width*scale);src.height=Math.round(image.height*scale);const sx=src.getContext('2d',{willReadFrequently:true});sx.drawImage(image,0,0,src.width,src.height);const input=sx.getImageData(0,0,src.width,src.height).data,dist=(a,b)=>Math.hypot((a.x-b.x)*src.width,(a.y-b.y)*src.height),ratio=(dist(q[0],q[1])+dist(q[3],q[2]))/(dist(q[0],q[3])+dist(q[1],q[2]));const out=document.createElement('canvas');out.width=Math.min(1200,Math.max(400,Math.round(src.width)));out.height=Math.max(180,Math.min(1000,Math.round(out.width/ratio)));const ox=out.getContext('2d'),pixels=ox.createImageData(out.width,out.height),a=homography(q);for(let y=0;y<out.height;y++)for(let x=0;x<out.width;x++){let u=x/(out.width-1),v=y/(out.height-1);if(flip){u=1-u;v=1-v;}const den=a[6]*u+a[7]*v+1,px=Math.max(0,Math.min(src.width-1,(a[0]*u+a[1]*v+a[2])/den*src.width)),py=Math.max(0,Math.min(src.height-1,(a[3]*u+a[4]*v+a[5])/den*src.height));const x0=Math.floor(px),y0=Math.floor(py),x1=Math.min(src.width-1,x0+1),y1=Math.min(src.height-1,y0+1),fx=px-x0,fy=py-y0,i=(y*out.width+x)*4;for(let k=0;k<4;k++)pixels.data[i+k]=input[(y0*src.width+x0)*4+k]*(1-fx)*(1-fy)+input[(y0*src.width+x1)*4+k]*fx*(1-fy)+input[(y1*src.width+x0)*4+k]*(1-fx)*fy+input[(y1*src.width+x1)*4+k]*fx*fy;if(region){const mx=Math.max(0,Math.min(region.width-1,Math.floor(px/src.width*region.width))),my=Math.max(0,Math.min(region.height-1,Math.floor(py/src.height*region.height)));if(!region.data[my*region.width+mx]){const gx=px/src.width*region.width-.5,gy=py/src.height*region.height-.5,x0=Math.floor(gx),y0=Math.floor(gy),fx=gx-x0,fy=gy-y0;const at=(xx,yy)=>region.data[Math.max(0,Math.min(region.height-1,yy))*region.width+Math.max(0,Math.min(region.width-1,xx))];const edge=at(x0,y0)*(1-fx)*(1-fy)+at(x0+1,y0)*fx*(1-fy)+at(x0,y0+1)*(1-fx)*fy+at(x0+1,y0+1)*fx*fy;pixels.data[i+3]*=edge;}}}ox.putImageData(pixels,0,0);return out;}
const api={candidates,homography,valid,rectify};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PhotoReference=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Extracts source pixels from a single bounded sign panel with contrasting lettering. */
(function (root) {
'use strict';
function fit(points) {
 const n=points.length;
 if(n<8)return null;
 const x=points.reduce((sum,p)=>sum+p[0],0)/n,y=points.reduce((sum,p)=>sum+p[1],0)/n;
 const spread=points.reduce((sum,p)=>sum+(p[0]-x)**2,0);
 if(!spread)return null;
 const slope=points.reduce((sum,p)=>sum+(p[0]-x)*(p[1]-y),0)/spread;
 const offset=y-slope*x;
 const residuals=points.map(p=>Math.abs(p[1]-slope*p[0]-offset)).sort((a,b)=>a-b);
 return residuals[Math.floor(n*.85)]<=2.4?{slope,offset}:null;
}
function intersect(horizontal,vertical) {
 const y=(horizontal.offset+horizontal.slope*vertical.offset)/(1-horizontal.slope*vertical.slope);
 return {x:vertical.slope*y+vertical.offset,y};
}
const luminance=([r,g,b])=>.2126*r+.7152*g+.0722*b;
const distance=(a,b)=>Math.max(...a.map((n,i)=>Math.abs(n-b[i])));
const hex=rgb=>'#'+rgb.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
// Fotoğraftaki kâğıt/krem/kırık beyaz yüzey: çok açık (en düşük kanal ≥ 220)
// ve neredeyse renksiz. Nötr griler en çok 10, sıcak kâğıt tonları (R≥G≥B)
// en çok 28 birim kanal farkına kadar kabul edilir. Açık mavi, pembe, yeşil
// veya belirgin açık sarı yüzeyler renkli zemin olarak kalır.
function paperWhite(rgb) {
 const [r,g,b]=rgb.map(Math.round),hi=Math.max(r,g,b),lo=Math.min(r,g,b);
 return lo>=220&&(hi-lo<=10||r>=g&&g>=b&&hi-lo<=28);
}
function surfaceColors(pixels) {
 const buckets=new Map();
 for(let i=0;i<pixels.length;i+=4){
  if(pixels[i+3]<245)continue;
  const rgb=[pixels[i],pixels[i+1],pixels[i+2]];
  const key=rgb.map(n=>n>>4).join(',');
  const bin=buckets.get(key)||{count:0,sum:[0,0,0]};
  bin.count++;
  rgb.forEach((n,c)=>bin.sum[c]+=n);
  buckets.set(key,bin);
 }
 const seeds=[];
 for(const {count,sum} of [...buckets.values()].sort((a,b)=>b.count-a.count)){
  if(count<pixels.length/4*.009||seeds.length>=10)break;
  const rgb=sum.map(n=>n/count);
  if(seeds.every(seed=>distance(rgb,seed)>29))seeds.push(rgb);
 }
 return seeds;
}
function findSurfaces(pixels,w,h,color) {
 const surface=new Uint8Array(w*h);
 const tolerance=24;
 const greenRed=color[1]-color[0],greenBlue=color[1]-color[2];
 for(let i=0;i<surface.length;i++){
  const p=i*4;
  surface[i]=pixels[p+3]>=245&&Math.max(Math.abs(pixels[p]-color[0]),Math.abs(pixels[p+1]-color[1]),Math.abs(pixels[p+2]-color[2]))<=tolerance&&
   Math.abs(pixels[p+1]-pixels[p]-greenRed)<=12&&Math.abs(pixels[p+1]-pixels[p+2]-greenBlue)<=12?1:0;
 }
 const mask=surface.slice();
 for(let y=0;y<h;y++){
  let last=-1;
  for(let x=0;x<w;x++){
   if(!surface[y*w+x])continue;
   if(last>=0&&x-last<=w*.14)mask.fill(1,y*w+last+1,y*w+x);
   last=x;
  }
 }
 // A row of bright writing can split a solid carrier into separate pieces.
 // Join bounded gaps in both axes using only matching surface endpoints.
 if(h>w*1.15)for(let x=0;x<w;x++){
  let last=-1;
  for(let y=0;y<h;y++){
   if(!surface[y*w+x])continue;
   if(last>=0&&y-last<=w*.30)for(let p=last+1;p<y;p++)mask[p*w+x]=1;
   last=y;
  }
 }
 const queue=new Int32Array(mask.length),result=[];
 for(let i=0;i<mask.length;i++){
  if(!mask[i])continue;
  let end=1,left=w,right=0,top=h,bottom=0;
  queue[0]=i;mask[i]=0;
  for(let j=0;j<end;j++){
   const p=queue[j],x=p%w,y=Math.floor(p/w);
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   for(const q of [x?p-1:-1,x<w-1?p+1:-1,y?p-w:-1,y<h-1?p+w:-1]){
    if(q>=0&&mask[q]){mask[q]=0;queue[end++]=q;}
   }
  }
  const width=right-left+1,height=bottom-top+1;
  if(width<w*.34||height<22||width/height<.48||width/height>12||end<width*height*.43||left<2||right>w-3||bottom>h-3)continue;
  const topAt=Array(w).fill(h),bottomAt=Array(w).fill(-1),leftAt=Array(h).fill(w),rightAt=Array(h).fill(-1);
  let sampled=0;
  for(let j=0;j<end;j++){
   const p=queue[j],x=p%w,y=Math.floor(p/w);
   topAt[x]=Math.min(topAt[x],y);bottomAt[x]=Math.max(bottomAt[x],y);
   leftAt[y]=Math.min(leftAt[y],x);rightAt[y]=Math.max(rightAt[y],x);
   sampled+=surface[p];
  }
  if(sampled<end*.48)continue;
  result.push({box:[left,top,right+1,bottom+1],width,height,topAt,bottomAt,leftAt,rightAt,color});
 }
 // A thick band of light may still divide a tall physical panel. Merge
 // neighbors only when both side edges agree and the gap is short.
 const joined=[];
 if(h>w*1.15)for(const first of result){
  const [l,t,r,b]=first.box;
  const next=result.find(other=>{
   const [ol,ot,or]=other.box;
   return ot>=b&&ot-b<=Math.min(h*.055,first.width*.2)&&
    Math.abs(l-ol)<=w*.045&&Math.abs(r-or)<=w*.045&&ot-t>=first.width*.55;
  });
  if(!next)continue;
  const [nl,nt,nr,nb]=next.box;
  const left=Math.min(l,nl),right=Math.max(r,nr),width=right-left,height=nb-t;
  if(width>=height||width>w*.8)continue;
  joined.push({box:[left,t,right,nb],width,height,color,parts:[first,next]});
 }
 return [...joined,...result.filter(item=>item.box[1]>=2&&!joined.some(pair=>pair.parts.includes(item)))];
}
function planarCorners(surface,w,h,photo) {
 const {box:[left,top,right,bottom],width,height,topAt,bottomAt,leftAt,rightAt}=surface;
 const across=Array.from({length:width},(_,n)=>left+n).filter(x=>x>left+width*.12&&x<right-width*.12);
 const down=Array.from({length:height},(_,n)=>top+n).filter(y=>y>top+height*.32&&y<bottom-height*.32&&rightAt[y]-leftAt[y]>width*.8);
 const [upper,lower,west,east]=[fit(across.map(x=>[x,topAt[x]])),fit(across.map(x=>[x,bottomAt[x]])),fit(down.map(y=>[y,leftAt[y]])),fit(down.map(y=>[y,rightAt[y]]))];
 if(!upper||!lower||!west||!east||Math.abs(upper.slope)>.4||Math.abs(lower.slope)>.4||Math.abs(west.slope)>.45||Math.abs(east.slope)>.45)return null;
 const corners=[intersect(upper,west),intersect(upper,east),intersect(lower,east),intersect(lower,west)];
 const quad=corners.map(p=>({x:p.x/w,y:p.y/h}));
 return photo.valid(quad)?quad:null;
}
// Sessiz yazı kaybı kanıtı (OCR yok). İki ölçüt:
// 1) Kaynak panelde zeminden belirgin ayrışan, fakat tek mürekkep katmanına
//    alınamayan pikseller (başka renkte ikinci satır ya da alınan harflerin
//    halesi dışında kalan soluk yazı) bir yazı satırı gibi diziliyorsa.
// 2) Harf kenarlarındaki geçiş bandı ortalama BLUR_EDGE pikselden genişse
//    (bulanık fotoğraf). Neon/ışıklı yazının doğal parıltısı bu ölçüte girmez.
const CONTENT_DELTA=36,OFF_COLOR=22,BLUR_EDGE=3.5;
function textEvidence(alpha,contrast,offColor,w,h,glow=false) {
 const r=Math.max(3,Math.round(Math.max(w,h)*.012)),kept=new Uint8Array(w*h),near=new Uint8Array(w*h);
 let soft=0;
 for(let p=0;p<alpha.length;p++){if(alpha[p]>=128)kept[p]=1;if(alpha[p]>=25&&alpha[p]<230)soft++;}
 const row=new Uint8Array(w*h);
 for(let y=0;y<h;y++){let last=-1e9;for(let x=0;x<w;x++){if(kept[y*w+x])last=x;if(x-last<=r)row[y*w+x]=1;}last=1e9;for(let x=w-1;x>=0;x--){if(kept[y*w+x])last=x;if(last-x<=r)row[y*w+x]=1;}}
 for(let x=0;x<w;x++){let last=-1e9;for(let y=0;y<h;y++){if(row[y*w+x])last=y;if(y-last<=r)near[y*w+x]=1;}last=1e9;for(let y=h-1;y>=0;y--){if(row[y*w+x])last=y;if(last-y<=r)near[y*w+x]=1;}}
 const lost=new Uint8Array(w*h);
 for(let p=0;p<lost.length;p++)if(contrast[p]>=CONTENT_DELTA&&(offColor[p]>=OFF_COLOR||alpha[p]<64&&!near[p]))lost[p]=1;
 let boundary=0;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const p=y*w+x;if(kept[p]&&(!kept[p-1]||!kept[p+1]||!kept[p-w]||!kept[p+w]))boundary++;}
 const edgeWidth=boundary?Math.round(soft/boundary*100)/100:0,lostLine=lostTextLine(lost,w,h),blurry=!glow&&edgeWidth>=BLUR_EDGE;
 return {edgeWidth,blurry,lostLine,textCheck:blurry||!!lostLine};
}
// Kaybolan piksellerin bir yazı satırı gibi dizilip dizilmediği: en az üç
// küçük, benzer yükseklikte ve aynı hizada küme. Ambalaj/ışık gölgesi gibi
// büyük, kenara dayanan lekeler satır sayılmaz.
function lostTextLine(lost,w,h) {
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h),parts=[],mx=Math.round(w*.03),my=Math.round(h*.03);
 for(let i=0;i<lost.length;i++){
  if(!lost[i]||seen[i])continue;
  let end=1,l=w,t=h,r=0,b=0;queue[0]=i;seen[i]=1;
  for(let j=0;j<end;j++){
   const p=queue[j],x=p%w,y=(p-x)/w;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy,q=yy*w+xx;if(xx>=0&&yy>=0&&xx<w&&yy<h&&lost[q]&&!seen[q]){seen[q]=1;queue[end++]=q;}}
  }
  const bw=r-l+1,bh=b-t+1;
  if(end<6||bh<Math.max(5,h*.02)||bh>h*.2||bw>w*.2||l<mx||t<my||r>=w-mx||b>=h-my||end>bw*bh*.9)continue;
  parts.push({l,r,t,b,h:bh,cy:(t+b)/2,area:end});
 }
 let best=null;
 for(const seed of parts){
  const row=parts.filter(p=>Math.abs(p.cy-seed.cy)<=seed.h*.6&&p.h<=seed.h*2.5&&seed.h<=p.h*2.5).sort((a,b)=>a.l-b.l);
  // Komşu kümeler arasında makul harf aralığı olan en uzun dizi.
  let run=[row[0]];const runs=[run];
  for(let k=1;k<row.length;k++){if(row[k].l-row[k-1].r<=seed.h*3)run.push(row[k]);else runs.push(run=[row[k]]);}
  for(const r of runs)if(r.length>=3&&(!best||r.length>best.count)){best={count:r.length,box:[r[0].l,Math.min(...r.map(p=>p.t)),r[r.length-1].r+1,Math.max(...r.map(p=>p.b))+1],area:r.reduce((s,p)=>s+p.area,0)};}
 }
 return best&&best.box[2]-best.box[0]>=w*.06?best:null;
}
function separate(out,surface,inside,screen) {
 const ctx=out.getContext('2d'),frame=ctx.getImageData(0,0,out.width,out.height),d=frame.data;
 const baseLum=luminance(surface.color),threshold=54;
 const groups=new Map(),probes=[];
 for(let y=0;y<out.height;y++)for(let x=0;x<out.width;x++){
  const i=(y*out.width+x)*4;
  if(!inside(x,y,0))continue;
  const rgb=[d[i],d[i+1],d[i+2]];
  const delta=distance(rgb,surface.color);
  if(delta<threshold)continue;
  const light=luminance(rgb)-baseLum;
  const polarity=Math.abs(light)>45?(light>0?'light':'dark'):'chroma';
  const key=polarity==='chroma'?rgb.map((v,c)=>Math.sign(v-surface.color[c])).join(','):polarity;
  const group=groups.get(key)||[];
  group.push({x,y,rgb,delta,edge:!inside(x,y,2)});
  groups.set(key,group);
 }
 const ranked=[...groups.values()].sort((a,b)=>b.length-a.length);
 const primary=ranked[0];
 const area=out.width*out.height;
 if(!primary||primary.length<area*.013||primary.length>area*.36||
    primary.filter(p=>p.edge).length>Math.max(3,primary.length*(screen?.006:.015))||
    (ranked[1]?.length||0)>primary.length*.13)return false;
 const first=primary.reduce((x,p)=>Math.min(x,p.x),out.width),last=primary.reduce((x,p)=>Math.max(x,p.x),0);
 const top=primary.reduce((y,p)=>Math.min(y,p.y),out.height),bottom=primary.reduce((y,p)=>Math.max(y,p.y),0);
 const density=primary.length/((last-first+1)*(bottom-top+1));
 if(last-first<out.width*.23||density>.72)return false;
 const strongest=primary.map(p=>p.delta).sort((a,b)=>a-b)[Math.floor(primary.length*.68)];
 for(const p of primary)if(p.delta>=strongest)probes.push(p.rgb);
 const ink=[0,1,2].map(c=>probes.reduce((sum,rgb)=>sum+rgb[c],0)/probes.length);
 if(probes.filter(rgb=>distance(rgb,ink)>55).length>probes.length*.12)return false;
 // Reuse the same contrast direction for weak antialias pixels. Neighboring
 // pixels in a different color direction are never recolored into this ink.
 const vector=ink.map((v,c)=>v-surface.color[c]),norm=vector.reduce((n,v)=>n+v*v,0);
 const refine=baseLum<90&&luminance(ink)-baseLum>100;
 if(norm<3600)return false;
 const n=out.width*out.height,alpha=new Uint8Array(n),contrast=new Uint8Array(n),offColor=new Uint8Array(n);
 for(let y=0;y<out.height;y++)for(let x=0;x<out.width;x++){
  const i=(y*out.width+x)*4,offset=[0,1,2].map(c=>d[i+c]-surface.color[c]);
  const t=offset.reduce((n,v,c)=>n+v*vector[c],0)/norm;
  const mismatch=Math.max(...offset.map((v,c)=>Math.abs(v-t*vector[c])));
  const a=inside(x,y,1)&&mismatch<55?Math.max(0,Math.min(255,(t-.29)*440)):0;
  const p=y*out.width+x;alpha[p]=a;contrast[p]=inside(x,y,2)?Math.min(255,Math.max(...offset.map(Math.abs))):0;offColor[p]=Math.min(255,mismatch);
  d.set([...ink,refine?refineNeonInk(a):a],i);
 }
 ctx.putImageData(frame,0,0);
 return {refine,evidence:textEvidence(alpha,contrast,offColor,out.width,out.height,refine)};
}
// A monotonic coverage curve makes lettering cores solid and reduces the
// faint edge halo. Keep every supported pixel and every transparent counter.
function refineNeonInk(coverage) {
 if(coverage<=0)return 0;
 const t=coverage/255;
 return Math.max(1,Math.round(255*t*t/(t*t+(1-t)*(1-t))));
}
// Cold neon cores remain distinguishable from warm spotlights and uneven
// reflections even when the panel itself is broken up by the light spill.
function separateNeon(out,inside) {
 const ctx=out.getContext('2d'),frame=ctx.getImageData(0,0,out.width,out.height),d=frame.data;
 const rows=new Uint32Array(out.height);
 let edge=0,count=0,first=out.width,last=0;
 for(let y=0;y<out.height;y++)for(let x=0;x<out.width;x++){
  const i=(y*out.width+x)*4,[r,g,b]=d.subarray(i,i+3),lum=luminance([r,g,b]);
  const neutral=r<=g+8&&r<=b+7&&b-g<48;
  const coverage=inside(x,y,0)&&neutral?Math.max(0,Math.min(255,(lum-151)*3.3)):0;
  if(coverage>100){
   count++;rows[y]++;first=Math.min(first,x);last=Math.max(last,x);
   if(!inside(x,y,2))edge++;
  }
  d.set([245,249,250,refineNeonInk(coverage)],i);
 }
 const active=rows.reduce((sum,row)=>sum+(row>=2),0);
 if(count<out.width*out.height*.012||count>out.width*out.height*.23||
    last-first<out.width*.38||active<out.height*.3||edge>Math.max(3,count*.012))return false;
 ctx.putImageData(frame,0,0);
 return true;
}
function prepare(img,makeCanvas,photo,{screen=false}={}) {
 const scale=Math.min(1,600/Math.max(img.width,img.height));
 const w=Math.round(img.width*scale),h=Math.round(img.height*scale);
 if(w<120||h<70)return null;
 const scan=makeCanvas(w,h),cx=scan.getContext('2d');
 cx.drawImage(img,0,0,w,h);
 const pixels=cx.getImageData(0,0,w,h).data;
 const candidates=[];
 for(const color of surfaceColors(pixels)){
  for(const surface of findSurfaces(pixels,w,h,color)){
   const {box:[l,t,r,b],width,height,topAt,bottomAt,leftAt,rightAt}=surface;
   if(screen&&width>w*.78)continue;
   const box=[l,t,r,b].map((v,i)=>Math.round(v/(i%2?h:w)*(i%2?img.height:img.width)));
   const quad=surface.parts?null:planarCorners(surface,w,h,photo);
   let out,inside;
   if(quad){
    const [a,p,c,e]=quad;
    const length=(u,v)=>Math.hypot((u.x-v.x)*img.width,(u.y-v.y)*img.height);
    const panel=photo.rectify(img,quad);
    const ratio=(length(a,e)+length(p,c))/(length(a,p)+length(e,c));
    const width=Math.min(panel.width,900,Math.floor(900/ratio));
    out=makeCanvas(width,Math.max(12,Math.round(width*ratio)));
    out.getContext('2d').drawImage(panel,0,0,out.width,out.height);
    inside=(x,y,margin)=>x>=margin&&y>=margin&&x<out.width-margin&&y<out.height-margin;
   }else{
    const [x,y,right,bottom]=box;
    const downscale=Math.min(1,900/Math.max(right-x,bottom-y));
    out=makeCanvas(Math.round((right-x)*downscale),Math.round((bottom-y)*downscale));
    out.getContext('2d').drawImage(img,x,y,right-x,bottom-y,0,0,out.width,out.height);
    inside=(x,y,margin)=>{
     if(surface.parts){
      const side=Math.max(2,Math.round(out.width*.045))+margin;
      return x>=side&&y>=margin&&x<out.width-side&&y<out.height-margin;
     }
     const sx=l+Math.floor(x*width/out.width),sy=t+Math.floor(y*height/out.height);
     return sx>=leftAt[sy]+margin&&sx<=rightAt[sy]-margin&&sy>=topAt[sx]+margin&&sy<=bottomAt[sx]-margin;
    };
   }
   const isTallDarkPanel=height>=width&&luminance(color)<85;
   const separated=!surface.parts&&separate(out,surface,inside,screen);
   const crispNeon=!!separated?.refine||!separated&&isTallDarkPanel&&separateNeon(out,inside);
   if(separated||crispNeon)candidates.push({canvas:out,ground:hex(color),paperWhite:paperWhite(color),quad,box,crispNeon,evidence:separated?.evidence||null});
   if(candidates.length>1)return {ambiguous:true};
  }
 }
 return candidates[0]||null;
}
const api={prepare,refineNeonInk,paperWhite};
if(typeof module!=='undefined')module.exports=api;
else root.IlluminatedSign=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Pricing basis only: never edits source pixels or claims ink/vector extraction. */
(function(root){'use strict';
function classify(data,mask=null){let count=0,colored=0,neutral=0,bright=0,dark=0;for(let n=0;n<data.length/4;n++){if(mask&&!mask[n])continue;const j=n*4;if(data[j+3]<240)continue;const r=data[j],g=data[j+1],b=data[j+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b);count++;if(hi-lo>35)colored++;if(hi-lo<32&&hi>110)neutral++;if(lo>185&&hi-lo<35)bright++;if(hi<90)dark++;}if(count<30)return'unknown';if(colored/count>.55||dark/count>.65)return'color';if(neutral/count>.72&&bright/count>.15&&colored/count<.15)return'white';return'unknown';}
function agree(results){return results.length&&results.every(x=>x===results[0]&&x!=='unknown')?results[0]:'unknown';}
const api={classify,agree};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.QuoteBasis=api;
})(typeof window!=='undefined'?window:globalThis);
;
(function(root){'use strict';
// Content recognition only. A recognized container is NOT proof of safe/complete decode.
// Browser implementation must still decode in bounded worker or native decoder and validate dimensions.
const MAX_BYTES=8*1024*1024, MAX_PIXELS=24000000, MAX_SIDE=16384;
function dimensions(w,h){if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||w>MAX_SIDE||h>MAX_SIDE||w*h>MAX_PIXELS)throw Error('Görsel boyutları bu cihaz önizlemesi için çok büyük veya geçersiz.');return {width:w,height:h};}
function inspect(input){const b=input instanceof Uint8Array?input:new Uint8Array(input); if(!b.length||b.length>MAX_BYTES)throw Error('Dosya boş veya 8 MB sınırını aşıyor.'); const v=new DataView(b.buffer,b.byteOffset,b.byteLength);const text=(p,n)=>String.fromCharCode(...b.subarray(p,p+n));let type=null,mime=null,size=null;
 if(b.length>=24&&[137,80,78,71,13,10,26,10].every((x,i)=>b[i]===x)&&text(12,4)==='IHDR'){type='png';mime='image/png';size=dimensions(v.getUint32(16),v.getUint32(20));}
 else if(b.length>=10&&/^GIF8[79]a$/.test(text(0,6))){type='gif';mime='image/gif';size=dimensions(v.getUint16(6,true),v.getUint16(8,true));}
 else if(b.length>=26&&text(0,2)==='BM'){type='bmp';mime='image/bmp';const dib=v.getUint32(14,true);if(dib===12)size=dimensions(v.getUint16(18,true),v.getUint16(20,true));else if(dib>=40)size=dimensions(v.getInt32(18,true),Math.abs(v.getInt32(22,true)));else throw Error('Bu BMP çeşidi desteklenmiyor.');}
 else if(b.length>=12&&text(0,4)==='RIFF'&&text(8,4)==='WEBP'){type='webp';mime='image/webp';for(let p=12;p+8<=b.length;){const k=text(p,4),n=v.getUint32(p+4,true),q=p+8;if(q+n>b.length)throw Error('WebP dosyası eksik.');if(k==='VP8X'&&n>=10){const u24=i=>b[i]|b[i+1]<<8|b[i+2]<<16;size=dimensions(1+u24(q+4),1+u24(q+7));break;}if(k==='VP8L'&&n>=5&&b[q]===47){const z=v.getUint32(q+1,true);size=dimensions((z&16383)+1,((z>>>14)&16383)+1);break;}if(k==='VP8 '&&n>=10&&b[q+3]===157&&b[q+4]===1&&b[q+5]===42){size=dimensions(v.getUint16(q+6,true)&16383,v.getUint16(q+8,true)&16383);break;}p=q+n+(n&1);}}
 else if(b.length>=4&&b[0]===255&&b[1]===216&&b[2]===255){type='jpeg';mime='image/jpeg';let p=2;while(p+3<b.length){if(b[p++]!==255)throw Error('JPEG başlığı geçersiz.');while(b[p]===255)p++;const m=b[p++];if(m===217||m===218)break;if(m===1||(m>=208&&m<=215))continue;if(p+2>b.length)break;const n=v.getUint16(p);if(n<2||p+n>b.length)throw Error('JPEG dosyası eksik.');if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m)){if(n<8)throw Error('JPEG boyutu eksik.');size=dimensions(v.getUint16(p+5),v.getUint16(p+3));break;}p+=n;}}
 else if(text(0,5)==='%PDF-'){type='pdf';mime='application/pdf';}
 else if(b.length>=8&&((text(0,2)==='II'&&v.getUint16(2,true)===42)||(text(0,2)==='MM'&&v.getUint16(2)===42))){type='tiff';mime='image/tiff';}
 else if(b.length>=12&&text(4,4)==='ftyp'){const n=v.getUint32(0);if(n<16||n>b.length)throw Error('HEIF/AVIF başlığı geçersiz.');const brands=[text(8,4)];for(let p=16;p+4<=n;p+=4)brands.push(text(p,4));if(brands.some(x=>['avif','avis'].includes(x))){type='avif';mime='image/avif';}else if(brands.some(x=>['heic','heix','hevc','hevx','mif1','msf1'].includes(x))){type='heif';mime='image/heic';}}
 else {const t=new TextDecoder().decode(b.subarray(0,Math.min(b.length,4096))).replace(/^\uFEFF/,'').trimStart();if(/^(?:<\?xml[\s\S]*?\?>\s*)?(?:<!--[\s\S]*?-->\s*)*<svg(?:\s|>)/i.test(t)){type='svg';mime='image/svg+xml';}}
 if(!type)throw Error('Bu dosyanın görsel içeriği tanınamadı. PNG, JPG, PDF veya SVG olarak dışa aktarın.');return {type,mime,...size,needsDecoder:['heif','tiff'].includes(type),requiresSanitizer:type==='svg',requiresPagePicker:type==='pdf',dimensionsVerified:!!size};}
const api={inspect,dimensions,MAX_BYTES,MAX_PIXELS,MAX_SIDE};if(typeof module!=='undefined')module.exports=api;else root.UploadFormat=api;})(typeof window!=='undefined'?window:globalThis);
;
(function(root){'use strict';
function filter(a,w,h,r,max=true){const tmp=new Float32Array(a.length),out=new Float32Array(a.length);function line(src,dst,start,step,n){const q=new Int32Array(n),v=new Float32Array(n);let head=0,tail=0,next=0;for(let x=0;x<n;x++){while(next<n&&next<=x+r){const value=src[start+next*step];while(tail>head&&(max?v[tail-1]<=value:v[tail-1]>=value))tail--;q[tail]=next;v[tail++]=value;next++;}while(head<tail&&q[head]<x-r)head++;dst[start+x*step]=v[head];}}for(let y=0;y<h;y++)line(a,tmp,y*w,1,w);for(let x=0;x<w;x++)line(tmp,out,x,w,h);return out;}
function components(mask,w,h){const seen=new Uint8Array(mask.length),all=[];for(let i=0;i<mask.length;i++){if(!mask[i]||seen[i])continue;const pts=[i];seen[i]=1;let x0=w,y0=h,x1=0,y1=0;for(let k=0;k<pts.length;k++){const p=pts[k],x=p%w,y=(p/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const z of [x?p-1:-1,x<w-1?p+1:-1,y?p-w:-1,y<h-1?p+w:-1])if(z>=0&&mask[z]&&!seen[z]){seen[z]=1;pts.push(z);}}all.push({pts,box:[x0,y0,x1+1,y1+1]});}return all;}
function detect(data,w,h){const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),bg=filter(lum,w,h,10),mask=Uint8Array.from(lum,(v,i)=>v<135&&bg[i]-v>35?1:0),parts=components(mask,w,h).filter(p=>p.pts.length>=3&&p.pts.length<w*h*.04&&Math.max(p.box[2]-p.box[0],p.box[3]-p.box[1])<Math.max(w,h)*.3);const clean=new Float32Array(w*h);for(const p of parts)for(const i of p.pts)clean[i]=1;const joined=filter(clean,w,h,8),groups=components(joined,w,h),result=[];for(const g of groups){const [x0,y0,x1,y1]=g.box,ww=x1-x0,hh=y1-y0;if(Math.min(ww,hh)<30||ww*hh>w*h*.18||Math.max(ww,hh)/Math.min(ww,hh)>7||Math.min(x0,y0,w-x1,h-y1)<8)continue;let ink=0,light=0,near=0;for(const i of g.pts){if(clean[i])ink++;else{near++;const j=i*4;if(lum[i]>145&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<45)light++;}}const density=ink/(ww*hh);if(ink<60||density<.025||density>.45||light/Math.max(1,near)<.8)continue;result.push({box:g.box,inkPixels:ink});}return result.sort((a,b)=>b.inkPixels-a.inkPixels);}
function matte(data,w,h){const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),closed=filter(filter(lum,w,h,22),w,h,22,false),contrast=Float32Array.from(lum,(v,i)=>closed[i]-v),sorted=Array.from(lum).sort((a,b)=>a-b),cut=sorted[Math.floor(sorted.length*.2)],seed=[[],[],[]];for(let i=0;i<lum.length;i++)if(contrast[i]>35&&lum[i]<cut){const j=i*4,sum=data[j]+data[j+1]+data[j+2]||1;for(let k=0;k<3;k++)seed[k].push(data[j+k]/sum);}if(seed[0].length<20)return null;const family=seed.map(a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]),alpha=Float32Array.from(contrast,v=>Math.max(0,Math.min(1,(v-8)/24))),weak=Uint8Array.from(alpha,v=>v>.05?1:0),keep=new Uint8Array(lum.length);for(const p of components(weak,w,h)){let strong=0;for(const i of p.pts)if(contrast[i]>35)strong++;if(strong>=2)for(const i of p.pts)keep[i]=1;}const out=new Uint8ClampedArray(data.length);for(let i=0;i<lum.length;i++){const j=i*4,sum=data[j]+data[j+1]+data[j+2]||1,dist=Math.hypot(...family.map((v,k)=>data[j+k]/sum-v));const a=Math.round(255*alpha[i]*keep[i]*Math.max(0,Math.min(1,(.15-dist)/.06)));if(a){out[j]=data[j];out[j+1]=data[j+1];out[j+2]=data[j+2];out[j+3]=a;}}return out;}
function quantile(a,q=.5){if(!a.length)return null;a.sort((x,y)=>x-y);return a[Math.floor((a.length-1)*q)];}
function preservesChromaticInk(data,out,w,h){const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),near=filter(lum,w,h,10);let colored=0,missing=0;for(let i=0;i<lum.length;i++){const j=i*4,chroma=Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2]);if(chroma>40&&lum[i]<210&&near[i]-lum[i]>12){colored++;if(out[j+3]<80)missing++;}}return !(missing>30&&missing/Math.max(1,colored)>.2);}
function whiteMatte(data,w,h){if(h>w){const rotated=new Uint8ClampedArray(data.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++)rotated.set(data.slice((y*w+x)*4,(y*w+x)*4+4),(x*h+(h-1-y))*4);const result=whiteMatte(rotated,h,w);if(!result)return null;const out=new Uint8ClampedArray(data.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++)out.set(result.slice((x*h+h-1-y)*4,(x*h+h-1-y)*4+4),(y*w+x)*4);return out;}const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),top=[],bottom=[];for(let x=0;x<w;x++){const ys=[];for(let y=0;y<h;y++)if(lum[y*w+x]>175)ys.push(y);top[x]=ys.length>h*.25?quantile(ys,.015):null;bottom[x]=ys.length>h*.25?quantile(ys,.985):null;}const good=top.map((v,i)=>v===null?-1:i).filter(i=>i>=0);if(good.length<w*.5)return null;for(let x=0;x<w;x++)if(top[x]===null){let l=good.filter(i=>i<x).pop(),r=good.find(i=>i>x);if(l===undefined)l=r;if(r===undefined)r=l;const t=l===r?0:(x-l)/(r-l);top[x]=top[l]*(1-t)+top[r]*t;bottom[x]=bottom[l]*(1-t)+bottom[r]*t;}const smooth=a=>a.map((_,x)=>quantile(a.slice(Math.max(0,x-10),Math.min(w,x+11))));const lo=smooth(top),hi=smooth(bottom),alpha=Float32Array.from(lum,(v,i)=>{const x=i%w,y=(i/w)|0;return y>=lo[x]&&y<=hi[x]?Math.max(0,Math.min(1,(165-v)/55)):0;}),mask=Uint8Array.from(alpha,v=>v>.04?1:0),keep=new Uint8Array(lum.length);for(const p of components(mask,w,h))if(p.pts.some(i=>lum[i]<110))for(const i of p.pts)keep[i]=1;const bins=new Map();for(let i=0;i<lum.length;i++)if(lum[i]<100){const rgb=Array.from(data.slice(i*4,i*4+3)),key=rgb.map(v=>(v/40)|0).join(',');if(!bins.has(key))bins.set(key,[]);bins.get(key).push(rgb);}const palette=[...bins.values()].sort((a,b)=>b.length-a.length).slice(0,6).map(group=>[0,1,2].map(k=>quantile(group.map(p=>p[k]))));if(!palette.length)return null;const out=new Uint8ClampedArray(data.length);for(let i=0;i<lum.length;i++){const a=alpha[i]*keep[i];if(!a)continue;const j=i*4,rgb=Array.from(data.slice(j,j+3));if(a<1){const sum=rgb.reduce((x,y)=>x+y,0)||1;let best=palette[0],bd=Infinity;for(const c of palette){const cs=c.reduce((x,y)=>x+y,0)||1,d=c.reduce((n,v,k)=>n+(rgb[k]/sum-v/cs)**2,0);if(d<bd){bd=d;best=c;}}out.set(best,j);}else out.set(rgb,j);out[j+3]=Math.round(a*255);}return preservesChromaticInk(data,out,w,h)?out:null;}
function hsv(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;let hue=0;if(d)hue=hi===r?((g-b)/d+6)%6:hi===g?(b-r)/d+2:(r-g)/d+4;return[hue/6*256,hi?d/hi:0,hi/255];}
function colorExtract(data,w,h){const colors=Array.from({length:w*h},(_,i)=>hsv(data[i*4],data[i*4+1],data[i*4+2])),sat=Float32Array.from(colors,c=>c[1]>.4&&c[2]>.25?1:0),closed=filter(filter(sat,w,h,3),w,h,3,false),parts=components(closed,w,h).sort((a,b)=>b.pts.length-a.pts.length);if(!parts.length||parts[0].pts.length<w*h*.08||parts[0].pts.length>w*h*.8)return null;const carrier=parts[0];const border=carrier.pts.filter(i=>i%w<2||i%w>=w-2||i<w*2||i>=w*(h-2)).length;if(border>Math.max(8,(w+h)*.01))return null;const reg=new Uint8Array(w*h);for(const i of carrier.pts)reg[i]=1; // Fill enclosed lettering holes, never outside background.
const outside=new Uint8Array(w*h),queue=[];function add(i){if(i<0||i>=reg.length||reg[i]||outside[i])return;outside[i]=1;queue.push(i);}for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}for(let k=0;k<queue.length;k++){const i=queue[k],x=i%w;add(i-w);add(i+w);if(x)add(i-1);if(x<w-1)add(i+1);}for(let i=0;i<reg.length;i++)if(!outside[i])reg[i]=1;const box=parts[0].box,r=Math.max(1,Math.round(Math.min(box[2]-box[0],box[3]-box[1])*.035)),inner=filter(reg,w,h,r,false),hist=new Uint32Array(256);for(let i=0;i<reg.length;i++)if(reg[i])hist[Math.floor(colors[i][0])%256]++;const hue=hist.indexOf(Math.max(...hist)),dist=colors.map(c=>Math.min(Math.abs(c[0]-hue),256-Math.abs(c[0]-hue))),mask=Uint8Array.from(colors,(c,i)=>inner[i]&&dist[i]>30&&c[1]>.25&&c[2]<.8?1:0),inks=components(mask,w,h).sort((a,b)=>b.pts.length-a.pts.length);if(!inks.length||inks[0].pts.length<40)return null;const main=new Float32Array(w*h);for(const i of inks[0].pts)main[i]=1;for(let k=0;k<8;k++){const near=filter(main,w,h,Math.max(3,Math.round(w*.03)));let count=0;for(const p of inks)if(p.pts.some(i=>near[i]))for(const i of p.pts)if(!main[i]){main[i]=1;count++;}if(!count)break;}if(inks.some(p=>p.pts.length>inks[0].pts.length*.15&&!p.pts.some(i=>main[i])))return null;const near=filter(main,w,h,5),N=[[],[],[]],W=[[],[],[]],B=[[],[],[]];for(let i=0;i<reg.length;i++)for(let k=0;k<3;k++){if(main[i])N[k].push(data[i*4+k]);if(near[i]&&colors[i][1]<.25&&colors[i][2]>.5)W[k].push(data[i*4+k]);if(inner[i]&&dist[i]<10&&colors[i][1]>.65)B[k].push(data[i*4+k]);}if(N[0].length<30||W[0].length<10||B[0].length<100)return null;const n=N.map(a=>quantile(a)),white=W.map(a=>quantile(a,.85)),bg=B.map(a=>quantile(a)),v=n.map((x,k)=>x-bg[k]),z=white.map((x,k)=>x-bg[k]),aa=v.reduce((s,x)=>s+x*x,0),bb=z.reduce((s,x)=>s+x*x,0),ab=v.reduce((s,x,k)=>s+x*z[k],0),det=aa*bb-ab*ab;if(det<100)return null;const out=new Uint8ClampedArray(data.length);let x0=w,y0=h,x1=0,y1=0;for(let i=0;i<reg.length;i++){if(!near[i])continue;const d=[0,1,2].map(k=>data[i*4+k]-bg[k]),vd=v.reduce((s,x,k)=>s+x*d[k],0),zd=z.reduce((s,x,k)=>s+x*d[k],0),c1=Math.max(0,Math.min(1,(bb*vd-ab*zd)/det)),c2=Math.max(0,Math.min(1,(aa*zd-ab*vd)/det)),sum=c1+c2,alpha=Math.min(1,sum);if(alpha<.02)continue;const j=i*4;for(let k=0;k<3;k++)out[j+k]=(c1*n[k]+c2*white[k])/sum;out[j+3]=Math.round(alpha*255);const x=i%w,y=(i/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}if(x1<=x0)return null;return{data:out,box:[Math.max(0,x0-3),Math.max(0,y0-3),Math.min(w,x1+4),Math.min(h,y1+4)],background:bg,refinement:{width:w,height:h,background:bg,ink:n,whiteInk:white,support:Uint8Array.from(near,v=>v?1:0),modelVersion:1}};}

function neutralDetect(data,w,h){const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),local=filter(lum,w,h,10),seed=Uint8Array.from(lum,(v,i)=>v<70&&local[i]-v>35?1:0),clean=new Float32Array(w*h);for(const p of components(seed,w,h))if(p.pts.length>=3&&p.pts.length<w*h*.08)for(const i of p.pts)clean[i]=1;let groups=components(filter(clean,w,h,4),w,h).map(g=>{const[x0,y0,x1,y1]=g.box,ww=x1-x0,hh=y1-y0;let ink=0,neutral=0,near=0;for(const i of g.pts){if(clean[i])ink++;else{near++;const j=i*4;if(lum[i]>105&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<40)neutral++;}}return{box:g.box,ink,density:ink/(ww*hh),neutral:neutral/Math.max(1,near),ww,hh};}).filter(g=>g.ink>60&&g.density>.08&&g.density<.45&&g.neutral>.75&&Math.min(g.ww,g.hh)>12&&Math.max(g.ww,g.hh)/Math.min(g.ww,g.hh)<7&&g.ww*g.hh<w*h*.22&&Math.min(g.box[0],g.box[1],w-g.box[2],h-g.box[3])>8).sort((a,b)=>b.ink-a.ink);if(!groups.length)return null;const main=groups[0];if(main.ink<200||main.ww*main.hh<w*h*.01||Math.max(main.ww,main.hh)/Math.min(main.ww,main.hh)>4)return null;const horizontal=main.ww>=main.hh,a=horizontal?0:1,b=horizontal?1:0,chosen=[main];for(const g of groups.slice(1)){const overlap=Math.max(0,Math.min(main.box[a+2],g.box[a+2])-Math.max(main.box[a],g.box[a])),span=g.box[a+2]-g.box[a],gap=Math.max(0,main.box[b]-g.box[b+2],g.box[b]-main.box[b+2]);if(overlap/span>.65&&gap<Math.min(main.ww,main.hh)*.8&&g.ink>main.ink*.08)chosen.push(g);}if(groups.some(g=>!chosen.includes(g)&&g.ink>main.ink*.5))return null;const box=[Math.max(0,Math.min(...chosen.map(g=>g.box[0]))-8),Math.max(0,Math.min(...chosen.map(g=>g.box[1]))-8),Math.min(w,Math.max(...chosen.map(g=>g.box[2]))+8),Math.min(h,Math.max(...chosen.map(g=>g.box[3]))+8)];if((box[2]-box[0])*(box[3]-box[1])>w*h*.3)return null;const carrier=[];for(let y=box[1];y<box[3];y++)for(let x=box[0];x<box[2];x++){const i=y*w+x,j=i*4;if(lum[i]>105&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<40)carrier.push(lum[i]);}if(carrier.length<(box[2]-box[0])*(box[3]-box[1])*.4||quantile(carrier) >=145||quantile(carrier,.75)>=175)return null;return{box,groups:chosen};}

function neutralMatte(data,w,h){const lum=Float32Array.from({length:w*h},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),chroma=Float32Array.from(lum,(_,i)=>Math.max(data[i*4],data[i*4+1],data[i*4+2])-Math.min(data[i*4],data[i*4+1],data[i*4+2])),r=Math.max(7,Math.round(Math.min(w,h)*.085)),bg=filter(filter(lum,w,h,r),w,h,r,false),contrast=Float32Array.from(lum,(v,i)=>bg[i]-v),strong=Uint8Array.from(lum,(v,i)=>(v<55||(chroma[i]>45&&v<105&&contrast[i]>28))?1:0),weak=Uint8Array.from(lum,(v,i)=>(v<80||(chroma[i]>30&&v<120&&contrast[i]>12))?1:0),keep=new Uint8Array(w*h);for(const p of components(weak,w,h))if(p.pts.reduce((n,i)=>n+strong[i],0)>=3)for(const i of p.pts)keep[i]=1;const out=new Uint8ClampedArray(data.length);let retained=0;for(let i=0;i<lum.length;i++){const alpha=Math.max(Math.max(0,Math.min(1,(80-lum[i])/30)),Math.max(0,Math.min(1,(chroma[i]-30)/25)))*keep[i];if(alpha<=0)continue;out.set(data.slice(i*4,i*4+3),i*4);out[i*4+3]=Math.round(alpha*255);if(alpha>.5)retained++;}return retained>100&&retained<w*h*.5&&preservesChromaticInk(data,out,w,h)?out:null;}

const api={detect,matte,filter,components,whiteMatte,colorExtract,neutralDetect,neutralMatte,preservesChromaticInk};if(typeof module!=='undefined')module.exports=api;else root.LocalInkExtraction=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Bounded white-carrier proposals. Physical-domain checks are independent of the output ink mask; no semantic brand recognition. */
(function(root){'use strict';
const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;
const Orientation=typeof module!=='undefined'?require('./mark-orientation.js'):root.MarkOrientation;
function fill(mask,w,h){const outside=new Uint8Array(w*h),q=[];function add(i){if(i>=0&&i<w*h&&!mask[i]&&!outside[i]){outside[i]=1;q.push(i);}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}for(let k=0;k<q.length;k++){const i=q[k],x=i%w;add(i-w);add(i+w);if(x)add(i-1);if(x<w-1)add(i+1);}return Uint8Array.from(outside,v=>1-v);}
// Compare a proposed carrier with compatible source markings, not just its own ROI.
// A lighting stripe must not turn one glyph from a longer word into a whole logo.
function sourceGroupCompleteness(data,w,h,inner,comps,domain){
 const chroma=i=>Math.max(data[i*4],data[i*4+1],data[i*4+2])-Math.min(data[i*4],data[i*4+1],data[i*4+2]);
 const vector=i=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),c=chroma(i);return [0,1,2].map(k=>(data[j+k]-lo)/c);};
 const seeds=comps.flatMap(p=>p.pts).filter(i=>chroma(i)>40);if(seeds.length<20)return {applicable:false};
 const palette=[];for(const i of seeds){const v=vector(i);if(!palette.some(p=>Math.hypot(...p.map((x,k)=>x-v[k]))<.25))palette.push(v);if(palette.length>12)return {applicable:false};}
 const y0=Math.min(...comps.map(p=>p.box[1])),y1=Math.max(...comps.map(p=>p.box[3]));
 const mask=Uint8Array.from({length:w*h},(_,i)=>{if(inner[i]||(domain&&!domain[i])||chroma(i)<=40)return 0;const j=i*4;if((data[j]+data[j+1]+data[j+2])/3>=210)return 0;const v=vector(i);return palette.some(p=>Math.hypot(...p.map((x,k)=>x-v[k]))<.25)?1:0;});
 const outside=E.components(mask,w,h).filter(p=>p.pts.length>=Math.max(3,seeds.length*.015)&&Math.max(0,Math.min(y1,p.box[3])-Math.max(y0,p.box[1]))>=Math.min(y1-y0,p.box[3]-p.box[1])*.5);
 const missing=outside.reduce((n,p)=>n+p.pts.length,0);return {applicable:true,insidePixels:seeds.length,outsidePixels:missing,outsideGroups:outside.length,complete:!(outside.length>=3&&missing>seeds.length*4)};
}
function propose(data,w,h,sourceWidth=w,sourceHeight=h){
 if(data.length!==w*h*4)throw Error('RGBA size mismatch');
 const light=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);return lo>160&&hi-lo<40?1:0;});
 const r=Math.max(1,Math.round(Math.max(w,h)/300)),clean=E.filter(E.filter(light,w,h,r,false),w,h,r),parts=E.components(clean,w,h).filter(p=>p.pts.length>w*h*.03&&p.pts.length<w*h*.65),out=[];
 for(const part of parts){
  let mx=0,my=0;for(const i of part.pts){mx+=i%w;my+=Math.floor(i/w);}mx/=part.pts.length;my/=part.pts.length;let xx=0,yy=0,xy=0;for(const i of part.pts){const x=i%w-mx,y=Math.floor(i/w)-my;xx+=x*x;yy+=y*y;xy+=x*y;}const delta=Math.hypot(xx-yy,2*xy),elongation=Math.sqrt((xx+yy+delta)/Math.max(1,xx+yy-delta));if(elongation<2||elongation>12)continue;
  const mask=new Uint8Array(w*h);for(const i of part.pts)mask[i]=1;const support=fill(mask,w,h),inner=E.filter(support,w,h,r,false);
  const color=Uint8Array.from(inner,(v,i)=>{const j=i*4,hi=Math.max(data[j],data[j+1],data[j+2]),lo=Math.min(data[j],data[j+1],data[j+2]);const l=(data[j]+data[j+1]+data[j+2])/3;return v&&((hi-lo>40&&l<210)||l<95)?1:0;});
  const comps=E.components(color,w,h).filter(p=>p.pts.length>=Math.max(3,w*h*.000015));if(!comps.length)continue;
  const broad=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);return lo>100&&hi-lo<50?1:0;});const domains=E.components(E.filter(E.filter(broad,w,h,r,false),w,h,r),w,h).filter(p=>p.pts.length>w*h*.03&&p.pts.length<w*h*.8&&p.box[0]>1&&p.box[1]>1&&p.box[2]<w-1&&p.box[3]<h-1);let domain=null;for(const dp of domains){let m=new Uint8Array(w*h);for(const i of dp.pts)m[i]=1;m=fill(m,w,h);const hit=part.pts.reduce((n,i)=>n+m[i],0)/part.pts.length;if(hit>.95){if(domain){domain=null;break;}domain=m;}}const completeness=sourceGroupCompleteness(data,w,h,inner,comps,domain);if(completeness.complete===false){const error=Error('Source marking groups extend beyond the proposed carrier; partial logo rejected');error.code='INCOMPLETE_SOURCE_GROUPS';error.evidence=completeness;throw error;}
  // Preserve every qualified component; never select a dominant hue or largest logo only.
  const total=comps.reduce((n,p)=>n+p.pts.length,0);if(total<30||total/part.pts.length>.35)continue;
  const x0=Math.min(...comps.map(p=>p.box[0])),y0=Math.min(...comps.map(p=>p.box[1])),x1=Math.max(...comps.map(p=>p.box[2])),y1=Math.max(...comps.map(p=>p.box[3])),pad=Math.max(4,Math.round(Math.max(x1-x0,y1-y0)*.08));
  const box=[Math.max(0,Math.floor((x0-pad)*sourceWidth/w)),Math.max(0,Math.floor((y0-pad)*sourceHeight/h)),Math.min(sourceWidth,Math.ceil((x1+pad)*sourceWidth/w)),Math.min(sourceHeight,Math.ceil((y1+pad)*sourceHeight/h))];
  const runs=[];for(let y=0;y<h;y++){let start=-1;for(let x=0;x<=w;x++){const v=x<w&&inner[y*w+x];if(v&&start<0)start=x;if(!v&&start>=0){runs.push([y,start,x]);start=-1;}}}
  out.push({sourceCompleteness:completeness,carrierDomainEvidence:domain?{basis:'independent-bounded-neutral-substrate',neutralFloor:100,maximumChroma:50,sourceCoordinates:'browser-decoded'}:null,carrierSupport:{width:w,height:h,sourceWidth,sourceHeight,runs,unErodedRuns:Array.from({length:h},(_,y)=>{const a=[];let start=-1;for(let x=0;x<=w;x++){const v=x<w&&support[y*w+x];if(v&&start<0)start=x;if(!v&&start>=0){a.push([y,start,x]);start=-1;}}return a;}).flat()},method:'white-carrier-chromatic-and-dark-components',methodVersion:'experiment-2',sourceCoordinates:'browser-decoded',box,carrierBox:part.box.map((v,i)=>v*(i%2?sourceHeight/h:sourceWidth/w)),carrierAngleRadians:.5*Math.atan2(2*xy,xx-yy),carrierElongation:elongation,componentCount:comps.length,components:comps.map(p=>({box:p.box.map((v,i)=>v*(i%2?sourceHeight/h:sourceWidth/w)),pixels:p.pts.length})),maskBasis:'Neutral-light elongated carrier, hole-filled support, all chromatic components independently of hue',limitations:['Heuristic proposal, not semantic brand/product recognition','Dark neutral markings retained as potential brand content; faint neutral markings remain uncertain','All chromatic objects on carrier are retained; multiple brands not semantically resolved','No perspective or nonplanar recovery','A white elongated card/menu may match; target/source review required']});
 }
 return out;
}
function extract(data,w,h,candidate){const b=candidate.box,cw=b[2]-b[0],ch=b[3]-b[1],raw=new Uint8ClampedArray(cw*ch*4);for(let y=0;y<ch;y++)raw.set(data.subarray(((b[1]+y)*w+b[0])*4,((b[1]+y)*w+b[2])*4),y*cw*4);
 if(w!==candidate.carrierSupport.sourceWidth||h!==candidate.carrierSupport.sourceHeight)throw Error('Source dimensions mismatch');
 return extractCrop(raw,cw,ch,candidate);
}
function extractCrop(raw,cw,ch,candidate){
 const b=candidate.box,supInfo=candidate.carrierSupport,w=supInfo.sourceWidth,h=supInfo.sourceHeight;
 if(![cw,ch,w,h,...b].every(Number.isSafeInteger)||cw<=0||ch<=0||w<=0||h<=0||b[0]<0||b[1]<0||b[2]>w||b[3]>h||cw!==b[2]-b[0]||ch!==b[3]-b[1]||raw.length!==cw*ch*4)throw Error('ROI dimensions or source box mismatch');
 // Source-resolution hysteresis: retain chromatic connected strokes, independent of their darkness.
 const sup=candidate.carrierSupport,support=new Uint8Array(sup.width*sup.height);for(const [y,x0,x1] of sup.runs)for(let x=x0;x<x1;x++)support[y*sup.width+x]=1;const inCarrier=i=>support[Math.min(sup.height-1,Math.floor((b[1]+Math.floor(i/cw))*sup.height/h))*sup.width+Math.min(sup.width-1,Math.floor((b[0]+i%cw)*sup.width/w))];
 const auditSupport=new Uint8Array(sup.width*sup.height);for(const [y,x0,x1] of (sup.unErodedRuns||sup.runs))for(let x=x0;x<x1;x++)auditSupport[y*sup.width+x]=1;const inAudit=i=>auditSupport[Math.min(sup.height-1,Math.floor((b[1]+Math.floor(i/cw))*sup.height/h))*sup.width+Math.min(sup.width-1,Math.floor((b[0]+i%cw)*sup.width/w))];const n=cw*ch,chroma=Float32Array.from({length:n},(_,i)=>Math.max(raw[i*4],raw[i*4+1],raw[i*4+2])-Math.min(raw[i*4],raw[i*4+1],raw[i*4+2])),lum=Float32Array.from({length:n},(_,i)=>(raw[i*4]+raw[i*4+1]+raw[i*4+2])/3),weak=Uint8Array.from(chroma,(c,i)=>inCarrier(i)&&(c>18||lum[i]<130)?1:0),keep=new Uint8Array(n);
 for(const p of E.components(weak,cw,ch))if(p.pts.filter(i=>chroma[i]>40||lum[i]<95).length>=3)for(const i of p.pts)keep[i]=1;
 const matte=new Uint8ClampedArray(raw.length);for(let i=0;i<n;i++)if(keep[i]){matte.set(raw.subarray(i*4,i*4+3),i*4);matte[i*4+3]=Math.round(Math.min(1,Math.max(0,(chroma[i]-18)/12,(130-lum[i])/35))*255);}

 const seeds=Uint8Array.from({length:cw*ch},(_,i)=>{const j=i*4,hi=Math.max(raw[j],raw[j+1],raw[j+2]),lo=Math.min(raw[j],raw[j+1],raw[j+2]);return inAudit(i)&&hi-lo>40&&(raw[j]+raw[j+1]+raw[j+2])/3<180?1:0;}),parts=E.components(seeds,cw,ch).filter(p=>p.pts.length>=Math.max(3,cw*ch*.0001));
 const checks=parts.map(p=>({box:p.box,pixels:p.pts.length,retained:p.pts.filter(i=>matte[i*4+3]>=80).length}));if(checks.some(c=>c.retained/c.pixels<.9))return{ok:false,reason:'Chromatic component retention below 90%',checks};
 return{ok:true,data:matte,raw,width:cw,height:ch,checks,metadata:{...candidate,retention:{basis:sup.unErodedRuns?'independent-uneroded-carrier-support':'legacy-carrier-support',passed:true,minimumComponentCoverage:.9,componentCount:checks.length},status:'needs-selection',candidates:[candidate],preservedRegions:[{box:b,reason:'All detected chromatic components; source crop includes carrier white; alpha semantics white-substrate only'}],excludedRegions:[],maskBasis:'Source-resolution chromatic hysteresis; original RGB retained without palette redraw. Source-neutral whites become alpha; white-ground preview only.',transformOrder:['decode orientation','low-resolution neutral carrier proposal','all-chromatic-component bounds mapped to decoded source','source-resolution crop','source-resolution chromatic connected hysteresis','per-component retention check'],limitations:[...candidate.limitations,'White-ground preview only; source-white/knockout intent unknown','No automatic correctness certificate; alpha and brand identity require visual review','No deskew applied; geometry remains photographic']}};
}
function orientHeaderSubtitle(result){
 if(!result.ok)return result;
 const {data,width:w,height:h}=result,n=w*h;
 const colored=E.components(Uint8Array.from({length:n},(_,i)=>data[i*4+3]>150&&Math.max(data[i*4],data[i*4+1],data[i*4+2])-Math.min(data[i*4],data[i*4+1],data[i*4+2])>40?1:0),w,h).filter(p=>p.pts.length>Math.max(30,n*.0005));
 const heights=colored.map(p=>p.box[3]-p.box[1]).sort((a,b)=>a-b),mh=heights[Math.floor(heights.length/2)];if(!mh)return result;
 const glyphs=colored.filter(p=>p.box[3]-p.box[1]>mh*.6&&p.box[3]-p.box[1]<mh*1.6);if(glyphs.length<4)return result;
 const y0=Math.min(...glyphs.map(p=>p.box[1])),y1=Math.max(...glyphs.map(p=>p.box[3])),x0=Math.min(...glyphs.map(p=>p.box[0])),x1=Math.max(...glyphs.map(p=>p.box[2]));const mx=glyphs.reduce((n,p)=>n+(p.box[0]+p.box[2])/2,0)/glyphs.length,my=glyphs.reduce((n,p)=>n+(p.box[1]+p.box[3])/2,0)/glyphs.length,slope=glyphs.reduce((n,p)=>n+((p.box[0]+p.box[2])/2-mx)*((p.box[1]+p.box[3])/2-my),0)/glyphs.reduce((n,p)=>n+((p.box[0]+p.box[2])/2-mx)**2,0),residual=Math.sqrt(glyphs.reduce((n,p)=>n+((p.box[1]+p.box[3])/2-my-slope*((p.box[0]+p.box[2])/2-mx))**2,0)/glyphs.length);if(residual>mh*.25||Math.abs(slope)>.3||x1-x0<mh*4)return result;
 const neutral=E.components(Uint8Array.from({length:n},(_,i)=>{const y=Math.floor(i/w)-slope*(i%w-mx),j=i*4;return Math.abs(y-my)>mh*.65&&data[j+3]>150&&Math.max(data[j],data[j+1],data[j+2])<130?1:0;}),w,h).filter(p=>{const bw=p.box[2]-p.box[0],bh=p.box[3]-p.box[1];return p.pts.length>=20&&bh>mh*.35&&bh<mh*1.3&&bw>bh*.1&&bw<bh*1.8&&p.box[0]>=x0-mh&&p.box[2]<=x1+mh;});
 const groups=[];for(const p of neutral){const cy=(p.box[1]+p.box[3])/2-slope*((p.box[0]+p.box[2])/2-mx);let g=groups.find(g=>Math.abs(g.cy-cy)<mh*.35);if(!g)groups.push(g={cy,parts:[]});g.parts.push(p);}
 const rows=groups.filter(g=>g.parts.length>=4&&Math.max(...g.parts.map(p=>p.box[2]))-Math.min(...g.parts.map(p=>p.box[0]))>(x1-x0)*.4&&Math.abs(g.cy-my)<mh*2.5);
 if(rows.length!==1)return result;const row=rows[0],rowHeights=row.parts.map(p=>p.box[3]-p.box[1]).sort((a,b)=>a-b),rowSpan=Math.max(...row.parts.map(p=>p.box[2]))-Math.min(...row.parts.map(p=>p.box[0]));if(rowHeights[Math.floor(rowHeights.length/2)]>=mh*.95||rowSpan>=(x1-x0)*.9)return result;const flip=row.cy<my-mh*.65;
 if(!(flip||row.cy>my+mh*.65))return result;
  // Refine only after independent two-row layout evidence. Regions include
 // disconnected marks; seeds are source colors, never output-shape guesses.
 const strong=Uint8Array.from({length:n},(_,i)=>{const j=i*4;return data[j+3]>150&&(Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])>40||Math.max(data[j],data[j+1],data[j+2])<130)?1:0;});
 const associations=E.components(strong,w,h).filter(p=>{const xx=(p.box[0]+p.box[2])/2,yy=(p.box[1]+p.box[3])/2-slope*(xx-mx);return p.pts.length>=2&&p.box[0]>=x0-mh*.35&&p.box[2]<=x1+mh*.35&&(Math.abs(yy-my)<mh*.85||Math.abs(yy-row.cy)<mh*.6);});
 const regions=new Uint8Array(n),pad=Math.max(3,Math.ceil(mh*.12));for(const p of associations)for(let y=Math.max(0,p.box[1]-pad);y<Math.min(h,p.box[3]+pad);y++)for(let x=Math.max(0,p.box[0]-pad);x<Math.min(w,p.box[2]+pad);x++)regions[y*w+x]=1;
 const seeds=Uint8Array.from(strong,(v,i)=>v&&regions[i]?1:0),near=E.filter(seeds,w,h,2),cleaned=new Uint8ClampedArray(data.length);let seedCount=0,retainedSeeds=0;
 for(let i=0;i<n;i++){const j=i*4,hi=Math.max(data[j],data[j+1],data[j+2]),lo=Math.min(data[j],data[j+1],data[j+2]);if(seeds[i])seedCount++;if(regions[i]&&near[i]&&data[j+3]&&(seeds[i]||hi-lo>25||hi<175)){cleaned.set(data.subarray(j,j+4),j);if(seeds[i])retainedSeeds++;}}
 // Every chromatic source group already qualified by the physical-domain
 // audit must remain; row cleanup is not permission to drop a colored symbol.
 const chromaticGroups=E.components(Uint8Array.from({length:n},(_,i)=>data[i*4+3]>150&&Math.max(data[i*4],data[i*4+1],data[i*4+2])-Math.min(data[i*4],data[i*4+1],data[i*4+2])>40?1:0),w,h).filter(p=>p.pts.length>=3);
 const groupRetention=chromaticGroups.map(p=>({box:p.box,pixels:p.pts.length,retained:p.pts.filter(i=>cleaned[i*4+3]>=80).length})),neutralRetention=row.parts.map(p=>({box:p.box,pixels:p.pts.length,retained:p.pts.filter(i=>cleaned[i*4+3]>=80).length}));if(groupRetention.some(p=>p.retained/p.pixels<.9)||neutralRetention.some(p=>p.retained/p.pixels<.9))return result;
 result={...result,data:cleaned,metadata:{...result.metadata,rowRefinement:{basis:'independent-header-subtitle-component-regions',coordinateFrame:'deskewed-preview-before-optional-half-turn',regions:associations.map(p=>p.box),seedCount,retainedSeeds,componentRetention:groupRetention,neutralRetention,passed:true,sourceRGBUnchanged:true,edgeGrowthPixels:2},transformOrder:[...(result.metadata?.transformOrder||[]),'source-RGB glyph-region matte with bounded edge growth and post-cleanup component audit']}};

 const orientation={method:'chromatic-header-neutral-subtitle-layout',applied:flip,quarterTurns:flip?2:0,chromaticGlyphs:glyphs.length,subtitleGlyphs:row.parts.length,limitations:['Layout-based upright hypothesis, not OCR or semantic orientation certainty.']};
 if(!flip)return {...result,metadata:{...result.metadata,orientation,orientationAmbiguous180:false}};
 const out=new Uint8ClampedArray(data.length);for(let i=0;i<n;i++)out.set(result.data.subarray(i*4,i*4+4),(n-1-i)*4);
 return {...result,data:out,metadata:{...result.metadata,orientation,orientationAmbiguous180:false,transformOrder:[...(result.metadata?.transformOrder||[]),'lossless whole-result half-turn from independent header/subtitle row layout']}};
}

function finalizeWhiteOrientation(result){const oriented=orientHeaderSubtitle(result),engine=Orientation||root.MarkOrientation;if(!oriented.metadata?.rowRefinement?.passed||!engine?.correct)return oriented;const leveled=engine.correct(oriented);return {...leveled,metadata:{...leveled.metadata,orientation:oriented.metadata.orientation,fineOrientation:leveled.orientation}};}
function deskew(result,angle){
 if(!result.ok)return result;
 const {data,width:w,height:h}=result,c=Math.cos(angle),s=Math.sin(angle),ow=Math.ceil(Math.abs(c)*w+Math.abs(s)*h),oh=Math.ceil(Math.abs(s)*w+Math.abs(c)*h),out=new Uint8ClampedArray(ow*oh*4);
 for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){
  const dx=x+.5-ow/2,dy=y+.5-oh/2,sx=c*dx-s*dy+w/2-.5,sy=s*dx+c*dy+h/2-.5,x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0;let a=0,r=0,g=0,b=0;
  for(let yy=0;yy<2;yy++)for(let xx=0;xx<2;xx++){const px=x0+xx,py=y0+yy;if(px<0||py<0||px>=w||py>=h)continue;const q=(py*w+px)*4,wt=(xx?fx:1-fx)*(yy?fy:1-fy),aw=data[q+3]/255*wt;a+=aw;r+=data[q]*aw;g+=data[q+1]*aw;b+=data[q+2]*aw;}
  const j=(y*ow+x)*4;if(a){out[j]=r/a;out[j+1]=g/a;out[j+2]=b/a;out[j+3]=a*255;}
 }
 return finalizeWhiteOrientation({...result,data:out,width:ow,height:oh,raw:undefined,metadata:{...result.metadata,deskewRadians:-angle,orientationAmbiguous180:true,transformOrder:[...result.metadata.transformOrder,'reviewable carrier-axis rotation; 180-degree text orientation unresolved'],limitations:[...result.metadata.limitations,'Carrier axis is a deskew proposal, not proof of intended logo orientation']}});
}

const api={propose,extract,extractCrop,deskew,orientHeaderSubtitle,sourceGroupCompleteness};if(typeof module!=='undefined')module.exports=api;else root.WhiteCarrier=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Recognize a flat artwork panel inside uniform exterior padding. Not a photo/brand classifier. */
(function(root){'use strict';
const B=typeof module!=='undefined'?require('./background.js'):root.BackgroundAnalysis;
function detect(data,w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<40||h<40||data.length!==w*h*4)return null;
 const rgb=i=>[data[i*4],data[i*4+1],data[i*4+2]],dist=(p,c)=>Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2]);
 const padding=rgb(0);if(data[3]<240)return null;
 const pad=i=>data[i*4+3]>240&&dist(rgb(i),padding)<20;
 const row=y=>{let n=0;for(let x=0;x<w;x++)if(pad(y*w+x))n++;return n/w>.995;};
 const col=x=>{let n=0;for(let y=0;y<h;y++)if(pad(y*w+x))n++;return n/h>.995;};
 let top=0,bottom=h,left=0,right=w;while(top<h&&row(top))top++;while(bottom>top&&row(bottom-1))bottom--;
 while(left<w&&col(left))left++;while(right>left&&col(right-1))right--;
 const horizontal=top>=h*.025&&h-bottom>=h*.025,vertical=left>=w*.025&&w-right>=w*.025;
 if(!(horizontal||vertical)||bottom-top<h*.2||right-left<w*.2)return null;
 // Never discard a nonuniform transition strip: it may contain a thin logo stroke.
 const uniformRow=y=>{const c=rgb(y*w+left);for(let x=left;x<right;x++)if(dist(rgb(y*w+x),c)>24)return false;return true;};
 const uniformCol=x=>{const c=rgb(top*w+x);for(let y=top;y<bottom;y++)if(dist(rgb(y*w+x),c)>24)return false;return true;};
 if(top&&(!uniformRow(top)||!uniformRow(top+1)))return null;
 if(bottom<h&&(!uniformRow(bottom-1)||!uniformRow(bottom-2)))return null;
 if(left&&(!uniformCol(left)||!uniformCol(left+1)))return null;
 if(right<w&&(!uniformCol(right-1)||!uniformCol(right-2)))return null;
 // Two flat transition pixels are excluded only at detected padding boundaries.
 if(top)top+=2;if(bottom<h)bottom-=2;if(left)left+=2;if(right<w)right-=2;
 const cw=right-left,ch=bottom-top;if(cw<20||ch<20)return null;
 const ratio=Math.min(1,320/Math.max(cw,ch)),sw=Math.max(2,Math.round(cw*ratio)),sh=Math.max(2,Math.round(ch*ratio)),sample=new Uint8ClampedArray(sw*sh*4);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const sx=Math.min(right-1,left+Math.floor((x+.5)*cw/sw)),sy=Math.min(bottom-1,top+Math.floor((y+.5)*ch/sh));sample.set(data.subarray((sy*w+sx)*4,(sy*w+sx)*4+4),(y*sw+x)*4);}
 const background=B.analyze(sample,sw,sh);if(!['white','color'].includes(background.kind)||background.confidence<.97||background.connected<.65)return null;
 if(dist(background.rgb,padding)<60)return null;
 const palette=new Map();let foreground=0,opaque=0;
 for(let i=0;i<sw*sh;i++){const j=i*4;if(sample[j+3]<240)return null;opaque++;const p=[sample[j],sample[j+1],sample[j+2]];if(dist(p,background.rgb)<=40)continue;foreground++;const key=p.map(v=>Math.floor(v/48)).join(',');palette.set(key,(palette.get(key)||0)+1);}
 const concentration=[...palette.values()].sort((a,b)=>b-a).slice(0,12).reduce((a,b)=>a+b,0)/Math.max(1,foreground);
 if(foreground<12||foreground/opaque>.35||concentration<.96)return null;
 return{box:[left,top,right,bottom],background:background.color,confidence:background.confidence,connected:background.connected,paletteConcentration:concentration,axis:horizontal&&vertical?'both':horizontal?'horizontal':'vertical'};
}
const api={detect};if(typeof module!=='undefined')module.exports=api;else root.FlatArtwork=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Permanent production capability policy. RGB preview samples are not press separations.
 * This module grants no quote, order, producer confirmation or design approval.
 */
(function(root){'use strict';
const RULESET='white-opp-three-spot-flat-v1',MAX_SPOT_INKS=3;
const COLOR=/^#[0-9a-f]{6}$/i,validColor=c=>typeof c==='string'&&COLOR.test(c),white=c=>validColor(c)&&c.toLowerCase()==='#ffffff';
function countPhysicalInks({spotInks=[],ground=null,substrate='white-opp'}={}){
 if(substrate!=='white-opp')return {known:false,count:null,reason:'unsupported-substrate'};
 if(!Array.isArray(spotInks))return {known:false,count:null,reason:'invalid-spot-ink-evidence'};
 const ids=new Set();
 for(const ink of spotInks){if(!ink||typeof ink.id!=='string'||!ink.id.trim()||!validColor(ink.solidRgb))return {known:false,count:null,reason:'invalid-spot-ink-evidence'};if(!white(ink.solidRgb))ids.add(ink.id);}
 if(ground){if(!validColor(ground.rgb))return {known:false,count:null,reason:'invalid-ground'};if(!white(ground.rgb)){if(typeof ground.spotInkId!=='string'||!ground.spotInkId.trim())return {known:false,count:null,reason:'colored-ground-ink-unresolved'};ids.add(ground.spotInkId);}}
 return {known:true,count:ids.size,inkIds:[...ids],whiteIsUnprintedSubstrate:true};
}
function validTramProfile(profile,artwork){
 return !!profile&&profile.producerConfirmed===true&&typeof profile.profileId==='string'&&!!profile.profileId.trim()&&typeof profile.confirmationId==='string'&&!!profile.confirmationId.trim()&&profile.process==='spot-ink-tram'&&profile.sourceSHA256===artwork?.sourceSHA256&&/^[a-f0-9]{64}$/i.test(profile.sourceSHA256||'')&&Number.isInteger(profile.designRevision)&&profile.designRevision===artwork?.designRevision&&typeof profile.spotInkId==='string'&&Array.isArray(profile.approvedTintRange)&&profile.approvedTintRange.length===2&&profile.approvedTintRange.every(Number.isFinite)&&profile.approvedTintRange[0]>=0&&profile.approvedTintRange[1]<=1&&profile.approvedTintRange[0]<=profile.approvedTintRange[1];
}
function evaluate(input={}){
 const artwork=input.artwork||{},physical=countPhysicalInks(input),reasons=[];
 const trustedPhysical=['producer-confirmed','explicit-spot-artwork'].includes(input.inkEvidence);
 const physicalCount=trustedPhysical&&physical.known?physical.count:null,declaredKnown=Number.isInteger(input.knownActualInkCount)&&input.knownActualInkCount>=0?input.knownActualInkCount:null;
 const knownCount=physicalCount===null?declaredKnown:declaredKnown===null?physicalCount:Math.max(physicalCount,declaredKnown);
 if(physicalCount!==null&&declaredKnown!==null&&physicalCount!==declaredKnown)reasons.push('conflicting-physical-ink-evidence');
 if(input.substrate&&input.substrate!=='white-opp')reasons.push('unsupported-substrate');
 if(knownCount!==null&&knownCount>MAX_SPOT_INKS)reasons.push('more-than-three-actual-inks');
 if(Number.isInteger(input.originalKnownActualInkCount)&&input.originalKnownActualInkCount>MAX_SPOT_INKS)reasons.push('original-over-limit-needs-producer-review');
 const content=artwork.content||'unknown';
 if(content==='continuous-gradient')reasons.push('continuous-gradient-not-supported');
 else if(content==='tram-tint'){
  const p=input.tramProfile,tints=artwork.tints;
  if(!validTramProfile(p,artwork)||!Array.isArray(tints)||!tints.length||!tints.every(t=>t.spotInkId===p.spotInkId&&Number.isFinite(t.coverage)&&t.coverage>=p.approvedTintRange[0]&&t.coverage<=p.approvedTintRange[1])||!physical.inkIds?.includes(p.spotInkId))reasons.push('job-specific-producer-tram-profile-required');
  // A confirmed limited tram profile is not a general gradient capability.
  reasons.push('partial-tram-requires-production-review');
 }else if(content!=='flat-colors')reasons.push('artwork-print-content-unresolved');
 if(input.sourceRole==='packaging-photo'||input.sourceRole==='mockup')reasons.push('lighting-rgb-is-not-ink-evidence');
 if(input.sourceRole==='adapted-proposal')reasons.push('adapted-design-awaits-current-revision-approval');
 if(knownCount===null)reasons.push('physical-ink-count-unresolved');
 if(!physical.known&&trustedPhysical)reasons.push(physical.reason);
 return Object.freeze({ruleset:RULESET,maxSpotInks:MAX_SPOT_INKS,substrate:'white-opp',whiteInkCount:0,knownActualInkCount:knownCount,sourceRole:input.sourceRole||'original-artwork',status:reasons.length?'technical-review-required':'within-production-envelope',blocked:reasons.length>0,reasons:[...new Set(reasons)],continuousGradientsSupported:false,tram:'producer-confirmed-job-specific-only',commercialPermission:false,estimateOnly:true});
}
const api=Object.freeze({RULESET,MAX_SPOT_INKS,countPhysicalInks,validTramProfile,evaluate});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FlexoPolicy=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Source-derived flat-color DESIGN proposal. Never an assertion about original inks. */
(function(root){'use strict';
const hue=c=>{const hi=Math.max(...c),lo=Math.min(...c),d=hi-lo;if(!d)return 0;return ((hi===c[0]?(c[1]-c[2])/d:hi===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4)*60+360)%360;};
const gap=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
const luminance=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
const chroma=c=>Math.max(...c)-Math.min(...c);
const neutral=c=>chroma(c)<18||Math.max(...c)<45;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const jpegWhite=c=>Math.min(...c)>=247&&chroma(c)<=6;
// This is a complete-source adapter, not a segmenter: disconnected lettering,
// dots and holes are retained. White carrier evidence and graphics/texture
// checks replace the former single-connected-component veto.
function sourceEvidence(data,w,h){
 const n=w*h,substrate=new Uint8Array(n),candidate=new Uint8Array(n),queue=new Int32Array(n),borderTones=[];let tail=0,border=0,clear=0;
 for(let p=0;p<n;p++){
  const i=p*4,x=p%w,y=Math.floor(p/w),c=[data[i],data[i+1],data[i+2]],outside=x===0||y===0||x===w-1||y===h-1;
  candidate[p]=!data[i+3]||(Math.min(...c)>=235&&chroma(c)<=12)?1:0;
  // Exact white knockouts are always protected, including enclosed ones.
  if(!data[i+3]||c.every(v=>v===255)||(outside&&candidate[p])){substrate[p]=1;queue[tail++]=p;}
  if(outside){border++;if(candidate[p]){clear++;if(data[i+3])borderTones.push(luminance(c));}}
 }
 if(clear/border<.98)return {passed:false,reason:'clear-carrier-border-required'};
 // A white-connected near-white pixel is not automatically carrier: a pale
 // word/logo can be connected to white on every side. Protect coherent pale
 // cores distinct from the observed border, away from dark/color JPEG edge
 // ringing, then retain their non-exact-white antialias footprint. This is not
 // a blanket keep-all-near-white rule; unseeded compression tones still flood.
 const borderTone=borderTones.length?borderTones.sort((a,b)=>a-b)[Math.floor(borderTones.length/2)]:255;
 const pale=new Uint8Array(n),paleQueue=[];
 const paleTone=p=>candidate[p]&&data[p*4+3]===255&&Math.min(data[p*4],data[p*4+1],data[p*4+2])<254;
 for(let p=0;p<n;p++){
  const i=p*4;if(!paleTone(p)||Math.max(data[i],data[i+1],data[i+2])>borderTone-2)continue;
  const x=p%w,y=Math.floor(p/w);if(x<4||y<4||x>=w-4||y>=h-4)continue;
  const same=q=>paleTone(q)&&[0,1,2].every(k=>Math.abs(data[q*4+k]-data[i+k])<=1);
  if(!((same(p-1)&&same(p+1))||(same(p-w)&&same(p+w))||(same(p+1)&&same(p+w)&&same(p+w+1))))continue;
  let edgeRinging=false;
  for(let dy=-3;dy<=3&&!edgeRinging;dy++)for(let dx=-3;dx<=3&&!edgeRinging;dx++){const q=(y+dy)*w+x+dx;if(data[q*4+3]&&!candidate[q])edgeRinging=true;}
  if(!edgeRinging){pale[p]=1;paleQueue.push(p);}
 }
 const protectedPale=[];
 for(const seed of paleQueue){
  if(pale[seed]===2)continue;const component=[seed],tones=new Map();let touchesInk=false,mode=0;pale[seed]=2;
  for(let head=0;head<component.length;head++){
   const p=component[head],i=p*4,x=p%w,y=Math.floor(p/w),key=data[i]*65536+data[i+1]*256+data[i+2],count=(tones.get(key)||0)+1;tones.set(key,count);mode=Math.max(mode,count);
   for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1]){
    if(q<0)continue;if(data[q*4+3]&&!candidate[q])touchesInk=true;
    if(pale[q]!==2&&paleTone(q)){pale[q]=2;component.push(q);}
   }
  }
  // A varying light ramp attached to colored ink is edge/highlight evidence,
  // not a new pale glyph. Detached coherent lettering, or a stable pale core
  // with its antialias edge, remains foreground even next to another color.
  if(!touchesInk||mode/component.length>=.30)for(const p of component){candidate[p]=0;protectedPale.push(p);}
 }
 for(let head=0;head<tail;head++){
  const p=queue[head],x=p%w,y=Math.floor(p/w);
  for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&!substrate[q]&&candidate[q]){substrate[q]=1;queue[tail++]=q;}
 }
 // JPEG: a white knockout inside ink (white letters or a white stripe in a
 // colored band) decodes as near-white with chroma bleed from the adjacent ink
 // (4:2:0 subsampling keeps luma, smears color): e.g. 232/254/255 beside blue.
 // A near-white region by luma that touches an inner white knockout, or whose own
 // dominant tone is JPEG white, is the white film showing through, not a pale
 // ink. Protected pale text/cores and anything with real color depth stay ink.
 const protectedSet=new Uint8Array(n);for(const p of protectedPale)protectedSet[p]=1;
 const whiteish=p=>{const i=p*4;if(data[i+3]!==255||substrate[p]||protectedSet[p])return false;const c=[data[i],data[i+1],data[i+2]];return .299*c[0]+.587*c[1]+.114*c[2]>=240&&distance(c,[255,255,255])<=40;};
 // Only knockouts inside the artwork count: the outer carrier is excluded, so
 // the pale end of a gradient that fades into the outer white is never erased.
 const exterior=new Uint8Array(n),outer=[];
 for(let p=0;p<n;p++){const x=p%w,y=Math.floor(p/w);if(substrate[p]&&(x===0||y===0||x===w-1||y===h-1)){exterior[p]=1;outer.push(p);}}
 for(let head=0;head<outer.length;head++){const p=outer[head],x=p%w,y=Math.floor(p/w);for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&substrate[q]&&!exterior[q]){exterior[q]=1;outer.push(q);}}
 const enclosedSeen=new Uint8Array(n);
 for(let start=0;start<n;start++){
  if(enclosedSeen[start]||!whiteish(start))continue;
  const component=[start],tones=new Map();let mode=0,modeKey=0,touchesWhite=false;enclosedSeen[start]=1;
  for(let head=0;head<component.length;head++){
   const p=component[head],i=p*4,x=p%w,y=Math.floor(p/w),key=data[i]*65536+data[i+1]*256+data[i+2],count=(tones.get(key)||0)+1;tones.set(key,count);if(count>mode){mode=count;modeKey=key;}
   for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1]){if(q<0)continue;if(substrate[q]){if(!exterior[q])touchesWhite=true;}else if(!enclosedSeen[q]&&whiteish(q)){enclosedSeen[q]=1;component.push(q);}}
  }
  if(touchesWhite||jpegWhite([modeKey>>16,(modeKey>>8)&255,modeKey&255]))for(const p of component)substrate[p]=1;
 }
 let total=0,minX=w,minY=h,maxX=0,maxY=0;
 for(let p=0;p<n;p++)if(!substrate[p]&&data[p*4+3]){const x=p%w,y=Math.floor(p/w);total++;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
 if(total<12)return {passed:false,reason:'insufficient-color-artwork'};
 const occupancy=total/((maxX-minX+1)*(maxY-minY+1));
 // A filled photo/card rectangle is not evidence of a complete isolated logo.
 // A solid rectangular logo can instead use its already accepted native route.
 if(occupancy>.965)return {passed:false,reason:'rectangular-source-needs-review'};
 return {passed:true,reason:'complete-isolated-graphic',substrate,total,occupancy,protectedPalePixels:protectedPale.length,bounds:[minX,minY,maxX,maxY]};
}
function proposePixels(data,width,height){
 const decline=reason=>({applied:false,reason});
 if(!(data instanceof Uint8ClampedArray)||!Number.isInteger(width)||!Number.isInteger(height)||width<5||height<5||width*height>4000000||data.length!==width*height*4)return decline('unsupported-source-size');
 const n=width*height,color=p=>[data[p*4],data[p*4+1],data[p*4+2]];
 // Flatten RGB, not interior transparency: such a source needs explicit review.
 for(let p=0;p<n;p++){const alpha=data[p*4+3];if(alpha===0||alpha===255)continue;const x=p%width,y=Math.floor(p/width);let edge=false;for(let dy=-2;dy<=2&&!edge;dy++)for(let dx=-2;dx<=2&&!edge;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height||data[(yy*width+xx)*4+3]===0)edge=true;}if(!edge)return decline('interior-opacity-ramp-needs-review');}
 const evidence=sourceEvidence(data,width,height);if(!evidence.passed)return decline(evidence.reason);
 const {substrate,total}=evidence,bins=new Map(),binAt=new Uint16Array(n),coreAt=new Uint8Array(n),exactCoreColors=new Set();let corePixels=0,roughPixels=0;
 for(let p=0;p<n;p++){
  if(substrate[p]||!data[p*4+3])continue;
  const c=color(p),x=p%width,y=Math.floor(p/width),key=(c[0]>>4)*256+(c[1]>>4)*16+(c[2]>>4);binAt[p]=key;
  let core=data[p*4+3]>=250,flatCore=true,rough=0;
  for(const q of [x>0?p-1:-1,x<width-1?p+1:-1,y>0?p-width:-1,y<height-1?p+width:-1]){
   if(q<0||substrate[q]||data[q*4+3]<250){core=false;continue;}
   const delta=distance(c,color(q));if(delta>2)flatCore=false;if(delta>26)core=false;if(delta>48)rough++;
  }
  if(core){corePixels++;coreAt[p]=1;if(exactCoreColors.size<4)exactCoreColors.add(hex(c));}if(rough>=3)roughPixels++;
  let bin=bins.get(key);if(!bin){bin={key,count:0,cores:0,flatCores:0,sum:[0,0,0],coreSum:[0,0,0],min:c.slice(),max:c.slice(),samples:[]};bins.set(key,bin);}
  bin.count++;if(bin.samples.length<6)bin.samples.push(p);if(core){bin.cores++;if(flatCore)bin.flatCores++;}for(let k=0;k<3;k++){bin.sum[k]+=c[k];bin.min[k]=Math.min(bin.min[k],c[k]);bin.max[k]=Math.max(bin.max[k],c[k]);if(core)bin.coreSum[k]+=c[k];}
 }
 if(corePixels/total<.32||roughPixels/total>.18)return decline('photographic-or-noisy-source-needs-review');
 const preserveFlatColors=exactCoreColors.size>=2&&exactCoreColors.size<=3;
 const ranked=[...bins.values()].map(b=>Object.assign(b,{color:b.sum.map(v=>Math.round(v/b.count)),weight:b.cores*5+b.count})).sort((a,b)=>b.weight-a.weight||a.key-b.key),groups=[];
 // Local stable cores dominate over antialias/JPEG/metallic-edge samples.
 // Keep luminance modes separate until adjacency evidence permits a merge.
 for(const bin of ranked){
  let best=-1,bestCost=Infinity;
  for(let j=0;j<groups.length;j++){
   const c=groups[j].color,sameNeutral=neutral(c)&&neutral(bin.color),sameHue=!neutral(c)&&!neutral(bin.color)&&gap(hue(c),hue(bin.color))<=30;
   const close=distance(c,bin.color)<=35||(sameNeutral&&Math.abs(luminance(c)-luminance(bin.color))<=38)||(sameHue&&Math.abs(luminance(c)-luminance(bin.color))<=44);
   const cost=distance(c,bin.color),distinctFlatCore=(preserveFlatColors&&bin.cores>0&&groups[j].cores>0&&cost>2)||(bin.flatCores>=Math.max(16,bin.cores*.5)&&groups[j].flatCores>=Math.max(16,groups[j].cores*.5)&&cost>35);if(close&&!distinctFlatCore&&cost<bestCost){best=j;bestCost=cost;}
  }
  if(best<0){best=groups.length;groups.push({color:bin.color,weight:0,count:0,cores:0,flatCores:0,bins:[]});}
  const group=groups[best];group.weight+=bin.weight;group.count+=bin.count;group.cores+=bin.cores;group.flatCores+=bin.flatCores;group.bins.push(bin);bin.group=best;
 }
 const substantial=groups.filter(g=>g.cores>=Math.max(12,corePixels*.008));
 const hueFamilies=[];for(const g of substantial){if(neutral(g.color))continue;const angle=hue(g.color);if(!hueFamilies.some(h=>gap(h,angle)<34))hueFamilies.push(angle);}
 if(substantial.length>22||hueFamilies.length>7)return decline('photographic-color-complexity-needs-review');
 // Tiny compression-only clusters attach to their nearest learned source core;
 // their pixels remain present. Core-bearing small shapes stay independent.
 for(const g of groups)g.flatDominance=Math.max(...g.bins.map(b=>b.cores))/Math.max(1,g.cores);
 const coherentTinyBin=b=>{if(b.count<3||b.count>5||!b.max.every((v,k)=>v===b.min[k]))return false;const seen=new Set([b.samples[0]]);for(let pass=0;pass<5;pass++)for(const p of b.samples)if(b.samples.some(q=>seen.has(q)&&(Math.abs(p-q)===width||(Math.abs(p-q)===1&&Math.floor(p/width)===Math.floor(q/width)))))seen.add(p);return seen.size>=3;};
 // A coreless group lying on the blend line between a cored ink and the white substrate is
 // anti-aliasing at that ink's edge, not an independent ink; its pixels follow the ink.
 const toWhite=(c,a)=>{const v=a.map(n=>255-n),den=v.reduce((n,x)=>n+x*x,0);if(!den)return distance(c,a);const t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-a[k]),0)/den));return distance(c,a.map((n,k)=>n+t*v[k]));};
 // A real pale ink has a large run of identical pixels; an edge halo is a few scattered shades.
 const biggestBin=g=>Math.max(0,...g.bins.map(b=>b.count));
 // ...and it sits right next to that ink: nearly every sampled pixel has the ink within two pixels.
 // Separate pale lettering far from any ink is never treated as a halo.
 const nextToInk=(g,h)=>{const pts=g.bins.flatMap(b=>b.samples);if(!pts.length)return false;let near=0;for(const p of pts){const x=p%width,y=Math.floor(p/width);let hit=false;for(let dy=-2;dy<=2&&!hit;dy++)for(let dx=-2;dx<=2&&!hit;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const q=yy*width+xx;if(data[q*4+3]>=250&&distance(color(q),h.color)<40)hit=true;}if(hit)near++;}return near>=pts.length*.8;};
 const edgeBlend=g=>g.cores===0&&biggestBin(g)<Math.max(48,total*.01)&&groups.some(h=>h.cores>=Math.max(8,total*.0005)&&toWhite(g.color,h.color)<=16&&nextToInk(g,h));
 const stable=groups.map((g,k)=>({g,k})).filter(({g})=>!edgeBlend(g)&&(g.cores>=Math.max(8,total*.0005)||g.bins.some(b=>(b.count>=6&&b.max.every((v,k)=>v-b.min[k]<=2))||coherentTinyBin(b))));
 if(!stable.length||stable.length>36)return decline('source-core-complexity-needs-review');
 const nearest=(c,list)=>list.reduce((best,j)=>distance(c,groups[j].color)<distance(c,groups[best].color)?j:best,list[0]);
 const stableIds=stable.map(v=>v.k),redirect=groups.map((g,k)=>stableIds.includes(k)?k:nearest(g.color,stableIds));
 const labels=new Int16Array(n).fill(-1);for(let p=0;p<n;p++)if(!substrate[p]&&data[p*4+3])labels[p]=redirect[bins.get(binAt[p]).group];
 const edges=new Map(),whiteEdges=new Map();
 for(let p=0;p<n;p++){const label=labels[p];if(label<0)continue;const x=p%width,y=Math.floor(p/width);if([x>0?p-1:-1,x<width-1?p+1:-1,y>0?p-width:-1,y<height-1?p+width:-1].some(q=>q>=0&&substrate[q]))whiteEdges.set(label,(whiteEdges.get(label)||0)+1);}
 function adjacent(a,b,p,q){
  if(a<0||b<0||a===b)return;const ca=color(p),cb=color(q),ga=groups[a],gb=groups[b];
  if(distance(ca,cb)<55||distance(ca,ga.color)>40||distance(cb,gb.color)>40)return;
  // Broad tonal boundaries and gray/black details are structural; fine same-
  // hue metallic/shadow tones may share ink. Different-hue details are kept.
  const differentFamily=neutral(ga.color)!==neutral(gb.color)||(!neutral(ga.color)&&gap(hue(ga.color),hue(gb.color))>38);
  const structuralTone=ga.flatDominance>.6&&gb.flatDominance>.6&&ga.cores>=8&&gb.cores>=8&&Math.abs(luminance(ca)-luminance(cb))>35;
  if(!differentFamily&&!structuralTone)return;
  const key=Math.min(a,b)+':'+Math.max(a,b);edges.set(key,(edges.get(key)||0)+1);
 }
 for(let p=0;p<n;p++){if(labels[p]<0)continue;const x=p%width,y=Math.floor(p/width);if(x+1<width)adjacent(labels[p],labels[p+1],p,p+1);if(y+1<height)adjacent(labels[p],labels[p+width],p,p+width);}
 // Smooth interior ramps provide positive evidence that tonal modes belong to
 // one ink family. Hue similarity alone is never enough: flat navy/blue areas
 // (including detached or JPEG-compressed ones) must keep their own inks.
 // Probe across an actual mode boundary, away from carrier/antialias pixels;
 // a short edge blend or JPEG ringing cannot qualify as a sustained ramp.
 const gradientEdges=new Map(),gradientModes=new Map();
 const sameFamily=(a,b)=>neutral(a)&&neutral(b)||(!neutral(a)&&!neutral(b)&&gap(hue(a),hue(b))<=38);
 function continuousRamp(p,q,step){
  const a=labels[p],b=labels[q];if(a<0||b<0||!coreAt[p]||!coreAt[q]||!sameFamily(groups[a].color,groups[b].color))return;
  const delta=distance(color(p),color(q));if(delta<.8||delta>18)return;
  for(const radius of [4,8,16]){
   const x=p%width,y=Math.floor(p/width);if(step===1?(x<radius||x+radius>=width):(y<radius||y+radius>=height))continue;
   const first=p-radius*step,last=p+radius*step;if(!coreAt[first]||!coreAt[last])continue;
   const start=color(first),end=color(last),net=distance(start,end);if(net<24||Math.abs(luminance(start)-luminance(end))<16||!sameFamily(start,end))continue;
   let length=0,changes=0,valid=true,previous=start;
   for(let k=1;k<=radius*2;k++){
    const at=first+k*step;if(!coreAt[at]){valid=false;break;}const next=color(at),delta=distance(previous,next);
    if(delta>18||!sameFamily(start,next)){valid=false;break;}length+=delta;if(delta>=.8)changes++;previous=next;
   }
   if(valid&&changes>=5&&length<=net*1.4){gradientModes.set(a,(gradientModes.get(a)||0)+1);if(a!==b){const key=Math.min(a,b)+':'+Math.max(a,b);gradientEdges.set(key,(gradientEdges.get(key)||0)+1);}return;}
  }
 }
 if(!preserveFlatColors)for(let p=0;p<n;p++){
  if(labels[p]<0||!coreAt[p])continue;const x=p%width,y=Math.floor(p/width);
  if(x+1<width)continuousRamp(p,p+1,1);if(y+1<height)continuousRamp(p,p+width,width);
 }
 const gradientLinks=new Set([...gradientEdges].filter(([,count])=>count>=2).map(([key])=>key));
 // Disconnected letters can occupy disjoint portions of the same continuous
 // ramp; requiring them to touch would preserve a false second/third tone.
 // Associate their modes only after sustained interior-ramp evidence exists.
 const rampAnchors=[...gradientModes].filter(([,count])=>count>=2).map(([id])=>id);
 for(const anchor of rampAnchors){
  const fringes=new Set();
  const family=stableIds.filter(id=>{
   const g=groups[id],edgeTint=g.cores<g.count*.18&&(whiteEdges.get(id)||0)>=g.count*.4&&chroma(g.color)>=3&&(gap(hue(groups[anchor].color),hue(g.color))<=38||(distance(g.color,[255,255,255])<28&&g.cores<g.count*.1));
   if(edgeTint)fringes.add(id);return sameFamily(groups[anchor].color,g.color)||edgeTint;
  });
  for(let i=0;i<family.length;i++)for(let j=i+1;j<family.length;j++){
   const a=family[i],b=family[j],key=Math.min(a,b)+':'+Math.max(a,b);
   if(!edges.has(key)||fringes.has(a)||fringes.has(b))gradientLinks.add(key);
  }
 }
 const conflicts=new Set([...edges].filter(([key,count])=>count>=2&&!gradientLinks.has(key)).map(([key])=>key));
 let clusters=stableIds.map(k=>({ids:[k],weight:groups[k].weight,color:groups[k].color}));
 const conflicting=(a,b)=>a.ids.some(i=>b.ids.some(j=>conflicts.has(Math.min(i,j)+':'+Math.max(i,j))));
 const similarity=(a,b)=>{
  const c=a.color,d=b.color,same=neutral(c)&&neutral(d)||(!neutral(c)&&!neutral(d)&&gap(hue(c),hue(d))<=38);
  return (same?.12:1)*(distance(c,d)+(!neutral(c)&&!neutral(d)?gap(hue(c),hue(d))*.6:50))*Math.min(a.weight,b.weight);
 };
 // Flatten each evidenced gradient family before applying the three-ink
 // ceiling. Three is a maximum, never the desired number of tonal steps.
 // The representative is an observed source core in the dominant source bin,
 // not an invented gold color, averaged metallic palette or user/brand lookup.
 function dominantSourceColor(ids){
  const candidates=ids.flatMap(id=>groups[id].bins).filter(bin=>bin.cores>0).sort((a,b)=>b.weight-a.weight||a.key-b.key);
  // Near-white JPEG/antialias fringes may outnumber a fine glyph's interiors;
  // they are not its dominant ink. Prefer a genuine non-carrier core band.
  const dominant=candidates.find(bin=>distance(bin.color,[255,255,255])>=52)||candidates[0];
  if(!dominant)return groups[ids[0]].color;
  const center=dominant.coreSum.map(v=>v/dominant.cores);let chosen=null,best=Infinity;
  for(let p=0;p<n;p++)if(coreAt[p]&&binAt[p]===dominant.key){const c=color(p),d=distance(c,center);if(d<best){chosen=c;best=d;}}
  return chosen||dominant.color;
 }
 let flattenedGradientFamilies=0;
 // Geçiş bağları zincirleme izlenir (mavi↔beyaz hale↔siyah). Hale/kenar kümesi köprü olup iki ayrı
 // renk ailesini (ör. mavi ve siyah) tek mürekkepte birleştirmesin: belirgin çekirdekli kümelerin aileleri uyuşmalı.
 const strongId=id=>groups[id].cores>=Math.max(12,corePixels*.02)&&distance(groups[id].color,[255,255,255])>=52;
 const familiesAgree=(x,y)=>{const A=x.ids.filter(strongId),B=y.ids.filter(strongId);return A.every(i=>B.every(j=>sameFamily(groups[i].color,groups[j].color)));};
 for(const key of gradientLinks){
  const [a,b]=key.split(':').map(Number),i=clusters.findIndex(c=>c.ids.includes(a)),j=clusters.findIndex(c=>c.ids.includes(b));
  if(i<0||j<0||i===j||conflicting(clusters[i],clusters[j])||!familiesAgree(clusters[i],clusters[j]))continue;
  const first=clusters[i],second=clusters[j],ids=first.ids.concat(second.ids);clusters[i]={ids,weight:first.weight+second.weight,color:dominantSourceColor(ids),gradient:true};clusters.splice(j,1);
 }
 flattenedGradientFamilies=clusters.filter(c=>c.gradient).length;
 // Gölgeli, çok renkli resim (maskot/illüstrasyon): birden çok renk geçişi ailesini düzleştirmek tasarımı bozar.
 // Öneri yapılmaz; görsel özgün renkleriyle kalır, baskı yöntemi teknik incelemede belirlenir.
 if(flattenedGradientFamilies>=3||(substantial.length>=6&&stableIds.length>=9))return decline('full-color-illustration-preserved');
 // Preserve an already-two/three-color logo, but merge tonal variants of the
 // same family first when reduction is needed. This is real pixel remapping.
 while(clusters.length>3){
  let pair=null,cost=Infinity;
  for(let i=0;i<clusters.length;i++)for(let j=i+1;j<clusters.length;j++)if(!conflicting(clusters[i],clusters[j])&&sameFamily(clusters[i].color,clusters[j].color)){const value=similarity(clusters[i],clusters[j]);if(value<cost){pair=[i,j];cost=value;}}
  // Aynı aileden çift yoksa farklı aileler birleşir: en az yer kaplayan renk, kendisine en yakın renge katılır.
  // Böylece marka adı gibi büyük alanlar kendi rengini korur (kurul 17.12.2026, madde 10).
  if(!pair){let area=Infinity;for(let i=0;i<clusters.length;i++)for(let j=i+1;j<clusters.length;j++)if(!conflicting(clusters[i],clusters[j])){const small=Math.min(clusters[i].weight,clusters[j].weight),value=distance(clusters[i].color,clusters[j].color);if(small<area||(small===area&&value<cost)){pair=[i,j];area=small;cost=value;}}}
  if(!pair)return decline('contrasting-adjacencies-need-more-than-three-inks');
  const [i,j]=pair,a=clusters[i],b=clusters[j];clusters[i]={ids:a.ids.concat(b.ids),weight:a.weight+b.weight,color:a.weight>=b.weight?a.color:b.color};clusters.splice(j,1);
 }
 // Gradient/shadow-only modes can collapse below three. Do not add an ink to
 // fill the budget, and do not merge genuinely distinct source colors <=3.
 // Ayrı düz renk sayılmak için grubun kendine ait yeterli çekirdeği olmalı (tek tük kenar pikseli yetmez).
 const flatInk=id=>groups[id].cores>=Math.max(12,corePixels*.005);
 for(let i=0;i<clusters.length;i++)for(let j=clusters.length-1;j>i;j--){const a=clusters[i],b=clusters[j];const edgeOnly=c=>c.ids.every(id=>!groups[id].cores&&(whiteEdges.get(id)||0)>=groups[id].count*.25);const sameFamily=neutral(a.color)&&neutral(b.color)||(!neutral(a.color)&&!neutral(b.color)&&gap(hue(a.color),hue(b.color))<=38);if(!conflicting(a,b)&&((distance(a.color,b.color)<36&&!(preserveFlatColors&&a.ids.some(flatInk)&&b.ids.some(flatInk)))||(sameFamily&&(edgeOnly(a)||edgeOnly(b))))){clusters[i]={ids:a.ids.concat(b.ids),weight:a.weight+b.weight,color:a.weight>=b.weight?a.color:b.color};clusters.splice(j,1);}}
 const mapping=new Map();for(const cluster of clusters)for(const id of cluster.ids)mapping.set(id,cluster.color);
 for(const key of conflicts){const [a,b]=key.split(':').map(Number);if(distance(mapping.get(a),mapping.get(b))<45)return decline('rendered-contrast-needs-review');}
 // Every classified foreground pixel gets a nonwhite ink. No component/letter
 // deletion, dilation, inpainting, contour redraw or alpha normalization.
 const output=new Uint8ClampedArray(data),used=new Set();let changedPixels=0,whitePixels=0;
 for(let p=0;p<n;p++){
  const i=p*4;if(!data[i+3])continue;const target=substrate[p]?[255,255,255]:mapping.get(labels[p]);
  if(!target)return decline('unmapped-source-detail');
  if(target.some((v,k)=>v!==data[i+k]))changedPixels++;output.set(target,i);
  if(substrate[p])whitePixels++;else used.add(hex(target));
 }
 const palette=[...used];if(!palette.length||palette.length>3)return decline('rendered-palette-over-limit');
 const shape={passed:true,reason:evidence.reason,occupancy:evidence.occupancy,bounds:evidence.bounds,foregroundPixels:total,protectedPalePixels:evidence.protectedPalePixels,coreFraction:corePixels/total};
 return {applied:true,data:output,originalData:new Uint8ClampedArray(data),metadata:{method:'source-flat-flexo-proposal-v1',algorithmRevision:'continuous-source-family-v3',width,height,shapeEvidence:shape,actualProposedPalette:palette,proposedInkCount:palette.length,whiteIsSubstrate:true,alphaUnchanged:true,sourceOriginalPreserved:true,customerApprovalRequired:true,commercialPermission:false,physicalInkCountConfirmed:false,changedPixels,whitePixels,contrastEvidence:{method:'source-core-sharp-adjacencies',checkedPairs:conflicts.size,preserved:true},paletteReduction:{method:'continuous-family-then-weighted-cores-with-adjacency-guards',gradientEvidence:{method:'sustained-interior-source-ramps',linkedModePairs:gradientLinks.size,flattenedFamilies:flattenedGradientFamilies},sourceCoreGroupCount:stable.length,maximumProposedInks:3,actualRenderedInkCount:palette.length},sourceCoreGroupCount:stable.length,limitations:['New flat-color design proposal, not original ink count or print master','Source pixel positions and alpha retained; gradients, shadows and metallic texture are flattened','Carrier/foreground are inferred locally; review all lettering and holes, especially near-white details','Customer approval of this output and separate producer review required; not all photographs or incomplete sources can be adapted']}};
}
async function digest(bytes){const value=await root.crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(value),v=>v.toString(16).padStart(2,'0')).join('');}
async function propose(data,width,height,options={}){if(!/^[a-f0-9]{64}$/i.test(options.sourceSHA256||''))return {applied:false,reason:'source-hash-required'};const result=proposePixels(data,width,height);if(!result.applied)return result;result.metadata=Object.freeze({...result.metadata,sourceSHA256:options.sourceSHA256,sourcePixelSHA256:await digest(result.originalData),outputPixelSHA256:await digest(result.data),actualProposedPalette:Object.freeze(result.metadata.actualProposedPalette)});return result;}
const api=Object.freeze({propose,proposePixels});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FlexoDesignProposal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Browser-local accepted-artwork proposal adapter. No external provider. */
(function(root){'use strict';
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Dual browser/CommonJS module.
const Policy=typeof module!=='undefined'&&module.exports?require('./flexo-policy.js'):root.FlexoPolicy;
async function digest(bytes){if(!root.crypto?.subtle)throw Error('Local WebCrypto required');const value=typeof bytes==='string'?new TextEncoder().encode(bytes):bytes;const hash=await root.crypto.subtle.digest('SHA-256',value);return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');}
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
async function propose({data,width,height,mask,whiteKnockoutMask=null,acceptance,current,targetPalette,groundRgb='#ffffff',originalKnownActualInkCount=null}){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height>4000000||!(data instanceof Uint8ClampedArray||(typeof Buffer!=='undefined'&&Buffer.isBuffer(data)))||data.length!==width*height*4)throw Error('Invalid or oversized artwork pixels');
 if(!(mask instanceof Uint8Array)||mask.length!==width*height||!mask.some(Boolean)||mask.some(v=>v!==0&&v!==1))throw Error('Accepted binary artwork mask required');
 if(whiteKnockoutMask&&(!(whiteKnockoutMask instanceof Uint8Array)||whiteKnockoutMask.length!==mask.length||whiteKnockoutMask.some(v=>v!==0&&v!==1)))throw Error('Invalid protected white knockout mask');
 if(whiteKnockoutMask)for(let p=0;p<mask.length;p++){const i=p*4;if(whiteKnockoutMask[p]&&data[i+3]&&!(data[i]===255&&data[i+1]===255&&data[i+2]===255))throw Error('Protected white knockout contains nonwhite source color; cannot certify a flat proposed palette');}
 // Snapshot before the first asynchronous hash: later caller mutations cannot
 // change which pixels or revision this proposal represents. Applying it still
 // requires rechecking approvalBinding against the then-current app revision.
 data=new Uint8ClampedArray(data);mask=new Uint8Array(mask);whiteKnockoutMask=whiteKnockoutMask?new Uint8Array(whiteKnockoutMask):null;acceptance=acceptance?{...acceptance}:null;current=current?{...current}:null;targetPalette=Array.isArray(targetPalette)?targetPalette.slice():targetPalette;
 if(acceptance?.kind!=='accepted-brand-artwork'||acceptance.approved!==true||acceptance.sourceRole!=='artwork'||acceptance.sourceLimited||acceptance.pending||!['accepted-artwork-alpha','accepted-foreground-mask'].includes(acceptance.maskBasis))throw Error('Only already accepted complete brand artwork can be adapted; never photos or pending proposals');
 if(!/^[a-f0-9]{64}$/i.test(acceptance.sourceSHA256||'')||!Number.isInteger(acceptance.operationId)||!Number.isInteger(acceptance.designRevision)||acceptance.operationId!==current?.operationId||acceptance.designRevision!==current?.designRevision||acceptance.sourceSHA256!==current?.sourceSHA256||current.status!=='ready'||current.approved!==true)throw Error('Stale artwork acceptance');
 // Keep genuine antialias coverage at a mask edge, but do not label an
 // interior opacity ramp 'flat'. Flattening that ramp would change geometry
 // or invent an unapproved tram process, so this adapter declines it.
 for(let p=0;p<mask.length;p++){const alpha=data[p*4+3];if(!mask[p]||alpha===0||alpha===255)continue;const x=p%width,y=Math.floor(p/width);let edge=false;for(let dy=-2;dy<=2&&!edge;dy++)for(let dx=-2;dx<=2&&!edge;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height||!mask[yy*width+xx]||data[(yy*width+xx)*4+3]===0)edge=true;}if(!edge)throw Error('Interior opacity tint/ramp needs separate producer review; alpha will not be flattened');}
 const sourcePixelSHA256=await digest(data),maskSHA256=await digest(mask);
 if(acceptance.pixelSHA256!==sourcePixelSHA256||acceptance.maskSHA256!==maskSHA256||acceptance.whiteMaskSHA256!==(whiteKnockoutMask?await digest(whiteKnockoutMask):null))throw Error('Acceptance does not match current pixels and masks');
 if(!Array.isArray(targetPalette)||!targetPalette.length||targetPalette.some(c=>!/^#[0-9a-f]{6}$/i.test(c))||!/^#[0-9a-f]{6}$/i.test(groundRgb))throw Error('Explicit proposed palette and ground required');
 const palette=[...new Set(targetPalette.map(c=>c.toLowerCase()))];
 // Existing white stays substrate. Quantizing a nonwhite mark to white could
 // erase its visible geometry, so this bounded adapter does not offer that move.
 if(palette.includes('#ffffff'))throw Error('White is a protected substrate knockout, not a target ink for this adapter');
 const proposedInks=[...new Set(palette.concat(groundRgb.toLowerCase()==='#ffffff'?[]:[groundRgb.toLowerCase()]))];
 if(proposedInks.length>Policy.MAX_SPOT_INKS)throw Error('Proposed palette plus colored ground exceeds three inks');
 const ground=rgb(groundRgb);
 for(let p=0;p<mask.length;p++){const i=p*4;if(mask[p]||!data[i+3]||whiteKnockoutMask?.[p])continue;const white=data[i]===255&&data[i+1]===255&&data[i+2]===255;if(!white&&!ground.every((v,k)=>v===data[i+k]))throw Error('Accepted mask omits visible nonwhite source content');}
 const colors=palette.map(rgb),output=new Uint8ClampedArray(data),used=new Set();let changedPixels=0,retainedWhitePixels=0;
 for(let p=0;p<mask.length;p++){const i=p*4;if(!mask[p]||!data[i+3])continue;if(whiteKnockoutMask?.[p]||(data[i]===255&&data[i+1]===255&&data[i+2]===255)){retainedWhitePixels++;continue;}
  let best=0,distance=Infinity;for(let n=0;n<colors.length;n++){const d=colors[n].reduce((sum,v,k)=>sum+(v-data[i+k])**2,0);if(d<distance){distance=d;best=n;}}
  used.add(palette[best]);if(colors[best].some((v,k)=>v!==data[i+k]))changedPixels++;for(let k=0;k<3;k++)output[i+k]=colors[best][k];
 }
 const actualProposedPalette=[...new Set([...used,...(groundRgb.toLowerCase()==='#ffffff'?[]:[groundRgb.toLowerCase()])])];
 const metadata={method:'accepted-artwork-flat-color-proposal-v1',sourceSHA256:acceptance.sourceSHA256,sourcePixelSHA256,maskSHA256,operationId:acceptance.operationId,sourceDesignRevision:acceptance.designRevision,width,height,targetPalette:palette,actualProposedPalette,groundRgb:groundRgb.toLowerCase(),originalKnownActualInkCount,outputSHA256:await digest(output)};
 const proposalId=await digest(JSON.stringify(metadata));
 return {data:output,originalData:new Uint8ClampedArray(data),...metadata,proposalId,status:'proposed-design',customerApprovalRequired:true,approvalBinding:{proposalId,sourceSHA256:acceptance.sourceSHA256,operationId:acceptance.operationId,sourceDesignRevision:acceptance.designRevision,requiresNewDesignRevision:true},sourceOriginalPreserved:true,alphaUnchanged:true,changedPixels,retainedWhitePixels,whiteIsSubstrate:true,proposedInkCount:actualProposedPalette.length,physicalInkCountConfirmed:false,commercialPermission:false,originalOverLimitStillContact:Number.isInteger(originalKnownActualInkCount)&&originalKnownActualInkCount>3,financialPolicy:Policy.evaluate({sourceRole:'adapted-proposal',originalKnownActualInkCount,artwork:{content:'flat-colors'},inkEvidence:'unknown'}),limitations:['A proposed flat-color reinterpretation, not the original design','RGB nearest-color mapping is not physical spot separation or tram simulation','No new stroke, OCR, missing-geometry completion, extraction or photo relighting','Source alpha and protected white holes remain unchanged; color boundaries may change','Customer approval must bind this proposal to a new current design revision; producer review remains separate']};
}
const api=Object.freeze({propose,digest});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FlexoPreviewAdapter=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Estimated spot-ink palette from artwork pixels, never from mockup material.
 * Screen RGB cannot establish physical ink separations. White is substrate;
 * clustering removes small JPEG/antialias variations, not semantic content.
 */
(function(root){'use strict';
const rgb=v=>Array.isArray(v)?v:typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):null;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const white=c=>Math.min(...c)>=238&&Math.max(...c)-Math.min(...c)<18;
// Hız (F13-1): sıcak piksel döngülerinde dizi üretmeden karşılaştırma. Kare uzaklık eşikten açıkça uzaksa karar
// doğrudan verilir; eşiğe göreli 1e-9 kadar yakınsa özgün Math.hypot kullanılır. Kararlar dist() ile birebir aynıdır.
const cmp3=(x,y,z,t)=>{const s=x*x+y*y+z*z,q=t*t;if(s<q*(1-1e-9))return -1;if(s>q*(1+1e-9))return 1;const d=Math.hypot(x,y,z);return d<t?-1:d>t?1:0;};
const whiteAt=(d,i)=>{const r=d[i],g=d[i+1],b=d[i+2],lo=Math.min(r,g,b),hi=Math.max(r,g,b);return lo>=238&&hi-lo<18;};
// segmentDistance ile aynı işlem sırası (aynı kayan nokta sonucu), dizisiz
const seg3=(p0,p1,p2,a,b)=>{const v0=b[0]-a[0],v1=b[1]-a[1],v2=b[2]-a[2],den=0+v0*v0+v1*v1+v2*v2;if(!den)return Math.hypot(p0-a[0],p1-a[1],p2-a[2]);
 const t=Math.max(0,Math.min(1,(0+v0*(p0-a[0])+v1*(p1-a[1])+v2*(p2-a[2]))/den));return Math.hypot(p0-(a[0]+t*v0),p1-(a[1]+t*v1),p2-(a[2]+t*v2));};
const WHITE=[255,255,255],BLACK=[0,0,0];
// 3x3 / 5x5 çekirdek: komşuların tamamı opak ve renkçe 12'den yakın mı (özgün: dist(c,komşu)>12 → çekirdek değil)
function solidCore(data,width,i,radius){const r=data[i],g=data[i+1],b=data[i+2];
 for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){const j=i+(dy*width+dx)*4;if(data[j+3]<220||cmp3(r-data[j],g-data[j+1],b-data[j+2],12)>0)return false;}return true;}
// En yakın küme (<48, eşitlikte ilk küme): özgün forEach/dist döngüsüyle aynı seçim
function nearestCluster(r,g,b,clusters){let best=-1,delta=48;for(let n=0;n<clusters.length;n++){const k=clusters[n].color,x=r-k[0],y=g-k[1],z=b-k[2];if(x*x+y*y+z*z>=2304*(1+1e-9))continue;const d=Math.hypot(x,y,z);if(d<delta){best=n;delta=d;}}return best;}
const hex=c=>'#'+c.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
// A preview-only second pass for already isolated artwork. Unsupported shades
// may be edge/matte/light variations, but two genuine flat inks retain their
// own local cores even when they have the same hue. This never edits artwork.
function artworkCorePalette(data,width,height,clusters,radius=1,spatialPairs=false,allowFlat=false){
 const support=clusters.map(()=>0),segmentDistance=(p,a,b)=>seg3(p[0],p[1],p[2],a,b);
 for(let y=radius;y<height-radius;y++)for(let x=radius;x<width-radius;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i)||!solidCore(data,width,i,radius))continue;
  const best=nearestCluster(data[i],data[i+1],data[i+2],clusters);if(best>=0)support[best]++;
 }
 // A near-white tint with almost no solid core is compression ringing around white
 // knockouts (JPEG), not a printable ink; it still has to pass the checks below.
 const coreTotal=support.reduce((a,b)=>a+b,0),ringing=i=>support[i]<coreTotal*.005&&dist(clusters[i].color,[255,255,255])<=48;
 const kept=clusters.filter((_,i)=>support[i]>=4&&!ringing(i)),removed=clusters.filter((_,i)=>support[i]<4||ringing(i));
 if(!kept.length||kept.length>6||(!removed.length&&!allowFlat))return null;
 // Validating a flat palette does not require deleting an unsupported shade.
 // A thin real mark may have no square core. Do not erase a detached line
 // just because its RGB lies on an ink-to-black/white blend segment.
 for(let i=0;i<data.length&&removed.length;i+=4){
  if(data[i+3]<220||whiteAt(data,i))continue;const r=data[i],g=data[i+1],b=data[i+2],near3=(k,t)=>cmp3(r-k.color[0],g-k.color[1],b-k.color[2],t);
  if(!removed.some(k=>near3(k,12)<=0)||kept.some(k=>near3(k,48)<0))continue;
  if(cmp3(r-255,g-255,b-255,32)<=0&&clusters.some((k,n)=>ringing(n)&&near3(k,12)<=0))continue;
  const x=i/4%width,y=Math.floor(i/4/width);let near=false;
  for(let dy=-6;dy<=6&&!near;dy++)for(let dx=-6;dx<=6&&!near;dx++){
   const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;
   if(data[j+3]>=220&&kept.some(k=>cmp3(data[j]-k.color[0],data[j+1]-k.color[1],data[j+2]-k.color[2],48)<0))near=true;
  }
  if(!near)return null;
 }
 // A stable ink-sized patch is retained above. Only unsupported, explained
 // shades are omitted; a new unrelated colour remains unresolved, not free.
 function localPair(c,index){
  if(!spatialPairs)return false;const edgeColors=kept.map(k=>k.color).concat([[255,255,255]]);const x=index/4%width,y=Math.floor(index/4/width);
  for(let a=0;a<edgeColors.length;a++)for(let b=a+1;b<edgeColors.length;b++){
   if(segmentDistance(c,edgeColors[a],edgeColors[b])>48)continue;
   let nearA=false,nearB=false;
   for(let dy=-6;dy<=6&&!(nearA&&nearB);dy++)for(let dx=-6;dx<=6&&!(nearA&&nearB);dx++){
    const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;if(data[j+3]<220)continue;
    const ea=edgeColors[a],eb=edgeColors[b];if(cmp3(data[j]-ea[0],data[j+1]-ea[1],data[j+2]-ea[2],48)<0)nearA=true;if(cmp3(data[j]-eb[0],data[j+1]-eb[1],data[j+2]-eb[2],48)<0)nearB=true;
   }
   if(nearA&&nearB)return true;
  }return false;
 }
 let total=0,explained=0,pairExplained=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<220||whiteAt(data,i))continue;total++;const r=data[i],g=data[i+1],b=data[i+2];
  if(kept.some(k=>seg3(r,g,b,k.color,WHITE)<=32||seg3(r,g,b,k.color,BLACK)<=32))explained++;else if(localPair([r,g,b],i)){explained++;pairExplained++;}
 }
 const coverage=total?explained/total:0;
 if(coverage<.97||removed.some(k=>Math.min(...kept.map(a=>Math.min(segmentDistance(k.color,a.color,[255,255,255]),segmentDistance(k.color,a.color,[0,0,0]))))>32&&!(spatialPairs&&kept.some(a=>kept.some(b=>segmentDistance(k.color,a.color,b.color)<=32)))))return null;
 return {colors:kept.map(k=>k.color),evidence:{coreSupport:support,explainedFraction:coverage,discardedUnsupportedShades:removed.length,coreRadius:radius,spatialPairPixels:pairExplained}};
}
// Preserve coherent one-pixel strokes that the square-core sampler cannot
// represent. A detached run is not antialiasing of a distant palette anchor.
function hasDetachedColorRun(data,width,height,colors){
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i))continue;const r=data[i],g=data[i+1],b=data[i+2];
  if(cmp3(r-255,g-255,b-255,48)<0||colors.some(a=>cmp3(r-a[0],g-a[1],b-a[2],48)<0))continue;
  const run=[[1,0],[0,1],[1,1],[-1,1]].some(([dx,dy])=>{
   for(let n=1;n<4;n++){const xx=x+dx*n,yy=y+dy*n;if(xx<0||xx>=width||yy>=height)return false;const j=(yy*width+xx)*4;if(data[j+3]<220||cmp3(r-data[j],g-data[j+1],b-data[j+2],12)>0)return false;}return true;
  });
  if(!run)continue;let near=false;
  for(let dy=-6;dy<=6&&!near;dy++)for(let dx=-6;dx<=6&&!near;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;if(data[j+3]>=220&&colors.some(a=>cmp3(a[0]-data[j],a[1]-data[j+1],a[2]-data[j+2],48)<0))near=true;}
  if(!near)return true;
 }return false;
}
// A continuous spatial colour ramp is not a set of flat spot inks, even when
// quantisation happens to create fewer than six bins. JPEG texture interrupts
// this strictly monotonic run; it is not classified as a ramp by hue alone.
function hasContinuousRamp(data,width,height,alphaOnly=false){
 if(!data)return false;
 for(const vertical of [false,true]){const across=vertical?width:height,along=vertical?height:width;
  for(let row=0;row<across;row+=Math.max(1,Math.floor(across/48))){let start=null,previous=null,direction=[0,0,0],run=0;
   for(let col=0;col<along;col++){const x=vertical?row:col,y=vertical?col:row,i=(y*width+x)*4,source=[data[i],data[i+1],data[i+2]],c=alphaOnly?[data[i+3],data[i+3],data[i+3]]:source;
    let usable=alphaOnly?data[i+3]>0:data[i+3]>=220&&!white(source);
    // Opacity is a tone only inside an existing mark. Do not classify its
    // transparent antialias boundary as a continuous artwork gradient.
    if(alphaOnly&&usable){if(x<1||y<1||x>=width-1||y>=height-1)usable=false;
     for(let dy=-1;dy<=1&&usable;dy++)for(let dx=-1;dx<=1&&usable;dx++){const j=((y+dy)*width+x+dx)*4;if(!data[j+3]||dist(source,[data[j],data[j+1],data[j+2]])>12)usable=false;}
    }
    if(!usable){start=previous=null;run=0;direction=[0,0,0];continue;}
    const delta=previous&&c.map((v,k)=>v-previous[k]);
    const smooth=delta&&Math.hypot(...delta)<=8&&delta.every((v,k)=>!direction[k]||!v||Math.sign(v)===direction[k]);
    if(!smooth){start=c;run=1;direction=[0,0,0];}else{run++;delta.forEach((v,k)=>{if(v)direction[k]=Math.sign(v);});if(run>=32&&dist(start,c)>64)return true;}
    previous=c;
   }
  }
 }
 return false;
}

// Single-ink line art (black drawing on white) at low resolution or as JPEG:
// thin strokes become gray tints that pass the 4-neighbour stability test, so a
// one-plate drawing looked like four inks. Only a fully neutral artwork qualifies,
// with exactly one cluster that has solid 3x3 cores and every other cluster
// coreless AND on that ink's own tint ramp to white. A gray with any solid core
// (a real second gray ink) or any chroma keeps the ordinary estimate.
function neutralSingleInk(data,width,height,clusters){
 if(clusters.length<2||clusters.some(k=>Math.max(...k.color)-Math.min(...k.color)>18))return null;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<220)continue;if(!whiteAt(data,i)&&Math.max(data[i],data[i+1],data[i+2])-Math.min(data[i],data[i+1],data[i+2])>18)return null;}
 const support=clusters.map(()=>0);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i)||!solidCore(data,width,i,1))continue;
  const best=nearestCluster(data[i],data[i+1],data[i+2],clusters);if(best>=0)support[best]++;
 }
 const cored=clusters.filter((_,n)=>support[n]>0);if(cored.length!==1)return null;
 const ink=cored[0].color;if(Math.max(...ink)>=120||support[clusters.indexOf(cored[0])]<12)return null;
 const toWhite=c=>{const v=ink.map(n=>255-n),den=v.reduce((n,x)=>n+x*x,0),t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-ink[k]),0)/den));return dist(c,ink.map((n,k)=>n+t*v[k]));};
 if(clusters.some(k=>k!==cored[0]&&toWhite(k.color)>24))return null;
 return {ink,evidence:{coreSupport:support,coredClusters:1,tintClusters:clusters.length-1}};
}
function estimateRgb(data,width,height,options={}){
 const palette=[],explicitColors=[],add=(c,explicit=false)=>{if(!c||(explicit?c.every(v=>v===255):white(c)))return;const exact=explicitColors.some(p=>dist(p,c)===0),differentExplicit=explicitColors.some(p=>dist(p,c)>0&&dist(p,c)<48);if(!exact&&((explicit&&differentExplicit)||!palette.some(p=>dist(p,c)<48)))palette.push(c);if(explicit&&!exact)explicitColors.push(c);};
 const background=rgb(options.background),text=rgb(options.textColor),recolor=rgb(options.recolor);
 add(background,true);let stable=0,visible=0,visibleNonWhite=0,bins=new Map(),unresolvedColors=[];
 if(data&&data.length===width*height*4){
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const i=(y*width+x)*4;if(data[i+3]<220)continue;visible++;
   if(whiteAt(data,i))continue;visibleNonWhite++;const r=data[i],g=data[i+1],bl=data[i+2];
   let same=0,neighbors=0;
   for(let n=0;n<4;n++){const nx=x+(n===0?-1:n===1?1:0),ny=y+(n===2?-1:n===3?1:0);if(nx<0||ny<0||nx>=width||ny>=height)continue;neighbors++;const j=(ny*width+nx)*4;if(data[j+3]>=220&&cmp3(r-data[j],g-data[j+1],bl-data[j+2],25)<0)same++;}
   // Reject transition pixels rather than treating every anti-aliased shade as ink.
   if(neighbors&&same<Math.min(3,neighbors)){if(Math.max(r,g,bl)-Math.min(r,g,bl)>24)unresolvedColors.push([r,g,bl]);continue;}stable++;
   // Kova anahtarı sayısal (24'lük basamaklar 0–10); Map ekleme sırası metin anahtarla aynıdır.
   const key=(Math.floor(r/24)*16+Math.floor(g/24))*16+Math.floor(bl/24);let b=bins.get(key);if(!b){b={n:0,sum:[0,0,0]};bins.set(key,b);}b.n++;b.sum[0]+=r;b.sum[1]+=g;b.sum[2]+=bl;
  }
 }
 let unexplained=0,clusters=[];
 if(recolor){if(visible)add(recolor,true);}else{
  for(const b of [...bins.values()].sort((a,b)=>b.n-a.n)){
   const c=b.sum.map(v=>v/b.n),found=clusters.find(k=>dist(k.color,c)<48);
   if(found){found.n+=b.n;continue;}
   if(b.n<Math.max(4,stable*.001)){unexplained+=b.n;continue;}
   clusters.push({color:c,n:b.n});
  }
  for(const c of clusters)add(c.color);
 }
 add(text,true);
 const dominantCoverage=stable?[...bins.values()].sort((a,b)=>b.n-a.n).slice(0,12).reduce((n,b)=>n+b.n,0)/stable:1;
 const anchors=palette.concat([[255,255,255]]);
 const blend=c=>{for(let i=0;i<anchors.length;i++)for(let j=i+1;j<anchors.length;j++){const a=anchors[i],b=anchors[j],v=b.map((n,k)=>n-a[k]),den=v.reduce((n,x)=>n+x*x,0);if(!den)continue;const t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-a[k]),0)/den));if(dist(c,a.map((n,k)=>n+t*v[k]))<22)return true;}return false;};
 const unresolved=unresolvedColors.filter(c=>!palette.some(p=>dist(p,c)<60)&&!blend(c)).length;
 const opacityRamp=hasContinuousRamp(data,width,height,true);
 const ramp=opacityRamp||(!recolor&&hasContinuousRamp(data,width,height));
 let uncertain=ramp||palette.length>6||(!recolor&&unresolved>Math.max(8,visible*.002))||palette.some(c=>Math.min(...c)>210&&Math.max(...c)-Math.min(...c)<18)||(!recolor&&dominantCoverage<.88)||(!recolor&&stable>0&&unexplained/stable>.06)||(!recolor&&visibleNonWhite>20&&stable===0);
 if(!ramp&&options.acceptedArtwork===true&&!recolor&&data&&data.length===width*height*4){
  const neutral=!text&&(!background||white(background))?neutralSingleInk(data,width,height,clusters):null;
  if(neutral)return {contentEvidence:{content:'flat-colors',basis:'neutral-single-ink-tints',physicalInksConfirmed:false},count:1,visibleNonWhite,colors:[hex(neutral.ink)],uncertain:false,method:'accepted-artwork-neutral-single-ink',evidence:neutral.evidence,reason:'Tek renkli çizimin ince çizgilerindeki gri tonlar aynı mürekkebin kenar tonlarıdır; yaklaşık klişe hesabı, baskı ayrımı garantisi değildir.'};
  const resolved=(uncertain?artworkCorePalette(data,width,height,clusters):null)||artworkCorePalette(data,width,height,clusters,2,true)||artworkCorePalette(data,width,height,clusters,1,false,true);
  // Cleanup cannot turn an already-certain over-limit palette into a payable
  // in-limit count. Proximity alone cannot distinguish a real fourth thin ink.
  if(resolved&&((!uncertain&&palette.length>3&&resolved.colors.length<=3)||hasDetachedColorRun(data,width,height,resolved.colors)))uncertain=true;
  else if(resolved){const result=estimate(null,0,0,{background:options.background,textColor:options.textColor});
   const inks=resolved.colors.slice();for(const color of result.colors){const c=rgb(color);if(!inks.some(p=>dist(p,c)<48))inks.push(c);}
   // Explicit colours stay distinct from one another, including very close RGB.
   const explicit=[background,text].filter(c=>c&&!c.every(v=>v===255));if(explicit.length===2&&dist(explicit[0],explicit[1])>0&&dist(explicit[0],explicit[1])<48&&inks.filter(p=>explicit.some(c=>dist(p,c)<48)).length<2)inks.push(explicit[1]);
   if(inks.length<=6)return {contentEvidence:{content:'flat-colors',basis:'accepted-artwork-core-palette',physicalInksConfirmed:false},count:inks.length,visibleNonWhite,colors:inks.map(hex),uncertain:false,method:'accepted-artwork-core-palette',evidence:resolved.evidence,reason:'Ayrıştırılmış görseldeki renk çekirdeklerinden yaklaşık klişe hesabı; baskı ayrımı garantisi değildir.'};
  }
 }
 return{contentEvidence:{content:ramp?'continuous-gradient':data&&options.acceptedArtwork===true&&!uncertain?'flat-colors':'unknown',basis:opacityRamp?'continuous-artwork-opacity-ramp':ramp?'continuous-artwork-rgb-ramp':'rgb-palette-estimate',physicalInksConfirmed:false},count:palette.length,visibleNonWhite,colors:palette.map(hex),uncertain,reason:uncertain?'Renk ayrımı bu görselde güvenilir değil; teknik kontrol gerekli.':'Yaklaşık baskı rengi sayısı; teknik kontrolde kesinleşir.'};
}
// Acceptance proves which artwork to preview, not photographic ink separations.
// Keep every measured RGB cluster for diagnostics; never clamp or merge it into
// an invented physical palette merely because illumination may explain shades.
function estimate(data,width,height,options={}){
 const result=estimateRgb(data,width,height,options);
 if(options.photoDerived!==true||options.recolor)return result;
 return {...result,uncertain:true,physicalInkCount:null,rgbClusterCount:result.count,
  contentEvidence:{content:'unknown',basis:'photographic-artwork-rgb-clusters',physicalInksConfirmed:false},
  reason:'Fotoğraftaki ışık ve gölge tonları ayrı baskı rengi olarak doğrulanamaz; gerçek renk ayrımı teknik inceleme gerektirir.'};
}
// Tram (yarım ton): baskıda bir mürekkebin noktalı basımı, gözde o rengin beyaza açılmış tonudur. Paletteki bir renk
// başka bir palet renginin (ya da renkli zeminin) beyazla birebir karışımıysa (kanal başına en çok 4 birim sapma,
// %8–%92 arası) ayrı mürekkep değil o mürekkebin tramıdır; sayıdan düşülür. Kendisi başka rengin tramı olan renk
// taban olamaz. Belirsiz tahmine dokunulmaz. Yalnız belirgin renkli mürekkebin tramı: siyahın yanındaki gri ayrı
// baskı rengi sayılmaya devam eder (mevcut fiyat kuralı).
function tramTints(estimate,ground){
 if(!estimate||estimate.uncertain||!Array.isArray(estimate.colors)||!estimate.colors.length)return estimate;
 const cols=estimate.colors.map(rgb),g=rgb(ground);if(cols.some(c=>!c))return estimate;
 const bases=cols.concat(g&&!white(g)?[g]:[]),tint=(c,b)=>{if(Math.max(...b)-Math.min(...b)<60)return false;const den=b.reduce((s,v)=>s+(255-v)*(255-v),0);if(den<1600)return false;
  const a=b.reduce((s,v,i)=>s+(255-v)*(255-c[i]),0)/den;return a>=0.08&&a<=0.92&&c.every((v,i)=>Math.abs(v-(255-a*(255-b[i])))<=4);};
 const tram=new Set();cols.forEach((c,i)=>{if(bases.some((b,j)=>j!==i&&!(j<cols.length&&tram.has(j))&&tint(c,b)))tram.add(i);});
 if(!tram.size)return estimate;
 const colors=estimate.colors.filter((c,i)=>!tram.has(i)),tints=estimate.colors.filter((c,i)=>tram.has(i));
 return {...estimate,colors,count:Number.isInteger(estimate.count)?estimate.count-(estimate.colors.length-colors.length):estimate.count,tramTints:tints};
}
const api={estimate,tramTints};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PrintInks=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Conservative phone-screen chrome detection, not general semantic logo recognition.
 * Returns an original-pixel central region proposal requiring visual confirmation.
 * Never reconstructs clipped artwork or treats arbitrary margins as screen controls. */
(function(root){'use strict';
// A composite page may contain a product photo AND an already isolated graphic.
// Analyze whitespace-separated panels, not a particular phone model, caption, brand or location.
// This is a review proposal: it does not infer that two representations are the same brand.
function composite(data,width,height){
 if(!data||data.length!==width*height*4||width<160||height<320||height/width<1.2||height/width>4)return null;
 const scale=Math.min(1,1000/height),w=Math.round(width*scale),h=Math.round(height*scale),ink=new Uint8Array(w*h),rows=new Uint32Array(h);let opaque=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(Math.min(height-1,Math.floor(y*height/h))*width+Math.min(width-1,Math.floor(x*width/w)))*4;
  if(data[i+3]<245)continue;opaque++;if(Math.min(data[i],data[i+1],data[i+2])<235){ink[y*w+x]=1;rows[y]++;}
 }
 if(opaque<w*h*.99)return null;
 const bands=[],gap=Math.max(3,Math.round(w*.018));let start=-1,last=-1;
 for(let y=0;y<h;y++)if(rows[y]>=2){if(start<0)start=y;else if(y-last>gap){bands.push([start,last+1]);start=y;}last=y;}
 if(start>=0)bands.push([start,last+1]);if(bands.length<3)return null;
 const panels=bands.map(([y0,y1])=>{let x0=w,x1=0,n=0;for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)if(ink[y*w+x]){x0=Math.min(x0,x);x1=Math.max(x1,x+1);n++;}return{x0,y0,x1,y1,n,bw:x1-x0,bh:y1-y0,density:n/((x1-x0)*(y1-y0))};});
 // Require surrounding document/UI evidence. A stand-alone sparse logo is untouched.
 const dense=panels.some(p=>p.bw>w*.65&&p.density>.55&&(p.bh>w*.3||(p.bh>w*.06&&p.bh<w*.22)));
 const captions=panels.some(p=>p.bh<w*.10&&p.bw>w*.2);
 if(!dense||!captions)return null;
 const candidates=[];
 for(const p of panels){
  const {x0,x1,y0,y1,bw,bh,density}=p;
  if(bw<w*.22||bh<w*.18||bw/bh<.35||bw/bh>4||density<.025||density>.38||x0<w*.06||x1>w*.94||y0<gap||y1>h-gap)continue;
  // Plain paragraph text has no tall graphic stroke. Rectangular help-card borders
  // are not artwork evidence either; assess component geometry, never read the text.
  const seen=new Uint8Array(w*bh),queue=new Int32Array(bw*bh);let graphic=false;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const index=(y-y0)*w+x;if(!ink[y*w+x]||seen[index])continue;
   let head=0,tail=0,cx0=x,cx1=x,cy0=y,cy1=y;queue[tail++]=y*w+x;seen[index]=1;
   while(head<tail){const v=queue[head++],vx=v%w,vy=Math.floor(v/w);cx0=Math.min(cx0,vx);cx1=Math.max(cx1,vx);cy0=Math.min(cy0,vy);cy1=Math.max(cy1,vy);
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=vx+dx,ny=vy+dy,ni=(ny-y0)*w+nx;if(nx<x0||nx>=x1||ny<y0||ny>=y1||seen[ni]||!ink[ny*w+nx])continue;seen[ni]=1;queue[tail++]=ny*w+nx;}
   }
   const cw=cx1-cx0+1,ch=cy1-cy0+1;if(ch<bh*.3||cw<bw*.12||tail/(cw*ch)>.55)continue;
   let edge=0;const rim=Math.max(1,Math.min(cw,ch)*.035);for(let j=0;j<tail;j++){const vx=queue[j]%w,vy=Math.floor(queue[j]/w);if(vx-cx0<rim||cx1-vx<rim||vy-cy0<rim||cy1-vy<rim)edge++;}
   if(edge/tail<.65)graphic=true;
  }
  if(graphic)candidates.push(p);
 }
 if(!candidates.length)return null;
 if(candidates.length!==1)return{needsSelection:true,reason:'Birden fazla ayrı grafik alanı bulundu; kullanacağınız logoyu seçin.'};
 const p=candidates[0],pad=Math.max(3,Math.round(w*.02)),index=panels.indexOf(p),previous=panels[index-1],next=panels[index+1];
 // Keep small adjacent typography instead of silently dropping an isolated tagline.
 // Close captions make this proposal ambiguous; the user can select the full group.
 if((previous&&p.y0-previous.y1<gap*2)||(next&&next.y0-p.y1<gap*2))return{needsSelection:true,reason:'Grafiğe yakın ek yazı var; marka alanının tamamını seçin.'};
 const top=Math.max(previous?previous.y1+1:0,p.y0-pad),bottom=Math.min(next?next.y0-1:h,p.y1+pad);
 return{box:[0,Math.floor(top*height/h),width,Math.ceil(bottom*height/h)],confidence:'isolated-composite-graphic',reason:'Fotoğraf ve arayüzden ayrı grafik alanı önerildi; tüm yazı ve simgeleri kontrol edin.',requiresConfirmation:true};
}
// A viewer without a centered camera pill still needs independent evidence:
// a filled status capsule, bilateral status indicators, a separate title/action
// row, and a matching isolated lower-corner control. No individual icon is proof.
function cornerViewer(data,width,height){
 if(!data||data.length!==width*height*4||width<160||height<320||height/width<1.65||height/width>2.65)return null;
 const scale=Math.min(1,1000/height),w=Math.round(width*scale),h=Math.round(height*scale),core=new Uint8Array(w*h),rows=new Uint32Array(h);let light=0,opaque=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(Math.min(height-1,Math.floor(y*height/h))*width+Math.min(width-1,Math.floor(x*width/w)))*4;
  if(data[i+3]<245)continue;opaque++;const lo=Math.min(data[i],data[i+1],data[i+2]);if(lo>240)light++;if(lo<170)core[y*w+x]=1;if(lo<253)rows[y]++;
 }
 if(opaque<w*h*.99||light<w*h*.70)return null;
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h),parts=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;if(!core[i]||seen[i])continue;let head=0,tail=0,x0=x,x1=x+1,y0=y,y1=y+1;queue[tail++]=i;seen[i]=1;
  while(head<tail){const p=queue[head++],px=p%w,py=Math.floor(p/w);x0=Math.min(x0,px);x1=Math.max(x1,px+1);y0=Math.min(y0,py);y1=Math.max(y1,py+1);
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=px+dx,ny=py+dy,n=ny*w+nx;if(nx<0||nx>=w||ny<0||ny>=h||seen[n]||!core[n])continue;seen[n]=1;queue[tail++]=n;}
  }
  if(tail>=3)parts.push({x0,x1,y0,y1,bw:x1-x0,bh:y1-y0,n:tail,density:tail/((x1-x0)*(y1-y0))});
 }
 const capsule=parts.find(p=>p.x0>w*.025&&p.x1<w*.35&&p.y0<h*.045&&p.y1<h*.065&&p.bw>w*.10&&p.bw<w*.28&&p.bh>h*.012&&p.bh<h*.04&&p.bw/p.bh>2&&p.bw/p.bh<5&&p.density>.5);
 if(!capsule)return null;
 const indicators=parts.filter(p=>p.x0>w*.7&&p.x1<w*.98&&p.y0<h*.065&&p.y1<h*.075&&p.bh<h*.035&&p.bw<w*.12);
 if(indicators.length<3||indicators.reduce((n,p)=>n+p.n,0)<w*h*.0005)return null;
 const action=parts.find(p=>p.x0>w*.8&&p.x1<w*.98&&p.y0>h*.055&&p.y1<h*.14&&p.bw>w*.035&&p.bw<w*.10&&p.bh>h*.016&&p.bh<h*.04&&p.density>.2&&p.density<.8);
 if(!action)return null;
 const title=parts.filter(p=>p.x0>w*.12&&p.x1<w*.78&&p.y0>h*.055&&p.y1<h*.14&&p.bh>h*.008&&p.bh<h*.04);
 if(title.length<5||Math.max(...title.map(p=>p.x1))-Math.min(...title.map(p=>p.x0))<w*.25)return null;
 const lower=parts.filter(p=>p.y0>h*.88);
 if(!lower.length||lower.length>4)return null;
 const control={x0:Math.min(...lower.map(p=>p.x0)),x1:Math.max(...lower.map(p=>p.x1)),y0:Math.min(...lower.map(p=>p.y0)),y1:Math.max(...lower.map(p=>p.y1)),n:lower.reduce((n,p)=>n+p.n,0)};control.bw=control.x1-control.x0;control.bh=control.y1-control.y0;control.density=control.n/(control.bw*control.bh);
 if(control.x0<w*.78||control.x1>w*.98||control.y1>h*.98||control.bw<w*.035||control.bw>w*.12||control.bh<h*.018||control.bh>h*.055||control.density<.18||control.density>.75||Math.abs((control.x0+control.x1)-(action.x0+action.x1))>w*.12)return null;
 const uncertain=reason=>({needsSelection:true,reason,confidence:'viewer-context-ambiguous'});
 // Once viewer context is established, ambiguity MUST stop native fallback.
 // Find every interior row (including pale/gray strokes), not a largest component.
 const bands=[];let start=-1,last=-1;
 for(let y=Math.floor(h*.16);y<Math.floor(h*.87);y++)if(rows[y]>=2){if(start<0)start=y;else if(y-last>h*.035){bands.push([start,last+1]);start=y;}last=y;}
 if(start>=0)bands.push([start,last+1]);
 if(bands.length!==1)return uncertain('Ekran içeriği tek bir güvenli marka alanı olarak doğrulanamadı.');
 const [y0,y1]=bands[0];if(y0<h*.20||y1>h*.83||y1-y0<h*.05||y1-y0>h*.60)return uncertain('Ekran içeriğinin sınırları güvenle doğrulanamadı.');
 // Verify blank separators, so a frame/caption cannot be clipped at scan limits.
 if(rows.slice(Math.floor(h*.14),Math.floor(h*.20)).some(n=>n>1)||rows.slice(Math.floor(h*.83),Math.floor(h*.88)).some(n=>n>1))return uncertain('Marka ile ekran araçları arasında ek içerik var.');
 const pad=Math.max(4,Math.ceil(w*.025)),top=Math.max(Math.ceil(h*.16),y0-pad),bottom=Math.min(Math.floor(h*.87),y1+pad);
 const box=[0,Math.floor(top*height/h),width,Math.ceil(bottom*height/h)];
 // Audit discarded interior at original resolution: a tiny detached mark may
 // disappear in the detector's bounded scan, but must never disappear in output.
 for(let y=Math.ceil(height*.16);y<Math.floor(height*.87);y++){
  if(y>=box[1]&&y<box[3])continue;let marks=0;
  for(let x=0;x<width;x++){const i=(y*width+x)*4;if(data[i+3]>=245&&Math.min(data[i],data[i+1],data[i+2])<253)marks++;}
  if(marks>=2)return uncertain('Önerilen alan dışında korunması gereken soluk veya küçük içerik var.');
 }
 // Cropping does not certify a photo as printable art. Retain existing flat/surface
 // evidence gates, independently of ink-count and commercial policy.
 // eslint-disable-next-line @typescript-eslint/no-require-imports -- Shared browser/Node pixel module.
 const B=typeof module!=='undefined'?require('./background.js'):root.BackgroundAnalysis;
 if(!B)return uncertain('Marka alanının düz grafik olduğu doğrulanamadı.');
 const ch=box[3]-box[1],sampleScale=Math.min(1,400/width),sw=Math.round(width*sampleScale),sh=Math.round(ch*sampleScale),crop=new Uint8ClampedArray(sw*sh*4);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const i=((box[1]+Math.min(ch-1,Math.floor(y*ch/sh)))*width+Math.min(width-1,Math.floor(x*width/sw)))*4;crop.set(data.subarray(i,i+4),(y*sw+x)*4);}
 const flat=B.inspectFlatGraphic(crop,sw,sh),surface=B.inspectSurface(crop,sw,sh,{kind:'white',rgb:[255,255,255]});
 if(!flat.flatGraphic||surface.photoLike)return uncertain('Ekran içindeki içerik temiz grafik olarak doğrulanamadı.');
 return{box,confidence:'joint-viewer-chrome',requiresConfirmation:true,reason:'Bağımsız ekran araçları ayrıldı; tüm marka grubu özgün pikselleriyle korundu.'};
}

function detect(data,width,height){
 const viewer=cornerViewer(data,width,height);if(viewer)return viewer;
 const panel=composite(data,width,height);if(panel)return panel;
 if(!data||data.length!==width*height*4||width<160||height<320||height/width<1.65||height/width>2.65)return null;
 const scale=Math.min(1,800/height),w=Math.round(width*scale),h=Math.round(height*scale),ink=new Uint8Array(w*h),dark=new Uint8Array(w*h),rows=new Uint32Array(h);let opaque=0,light=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(Math.min(height-1,Math.floor(y/scale))*width+Math.min(width-1,Math.floor(x/scale)))*4,j=y*w+x;if(data[i+3]<245)continue;opaque++;const lo=Math.min(data[i],data[i+1],data[i+2]),hi=Math.max(data[i],data[i+1],data[i+2]);if(lo>240)light++;if(lo<235){ink[j]=1;rows[y]++;}if(hi<110)dark[j]=1;}
 if(opaque/(w*h)<.99||light/(w*h)<.65)return null;
 // Require a top-centered solid camera/status pill, not merely a row of text.
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let pill=null;
 for(let y=0;y<Math.floor(h*.12);y++)for(let x=0;x<w;x++){
  const start=y*w+x;if(!dark[start]||seen[start])continue;let head=0,tail=0;queue[tail++]=start;seen[start]=1;let x0=x,x1=x,y0=y,y1=y;
  while(head<tail){const p=queue[head++],px=p%w,py=Math.floor(p/w);x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);for(const n of [px?p-1:-1,px<w-1?p+1:-1,py?p-w:-1,py<h-1?p+w:-1])if(n>=0&&!seen[n]&&dark[n]){seen[n]=1;queue[tail++]=n;}}
  const bw=x1-x0+1,bh=y1-y0+1;if(y0<h*.08&&y1<h*.12&&bw>w*.18&&bw<w*.4&&bh>h*.012&&bh<h*.065&&bw/bh>2.5&&bw/bh<6&&Math.abs((x0+x1)/2-w/2)<w*.08&&tail/(bw*bh)>.72)pill={x0,x1,y0,y1};
 }
 if(!pill)return null;
 const mass=(x0,y0,x1,y1)=>{let n=0;for(let y=Math.max(0,Math.floor(y0));y<Math.min(h,Math.ceil(y1));y++)for(let x=Math.max(0,Math.floor(x0));x<Math.min(w,Math.ceil(x1));x++)n+=ink[y*w+x];return n;};
 // Clock/status at both sides and separate lower left/right viewer controls.
 if(mass(0,0,w*.3,h*.075)<w*h*.0005||mass(w*.7,0,w,h*.075)<w*h*.0005)return null;
 if(mass(0,pill.y1+2,w*.25,h*.16)<w*h*.00035||mass(w*.7,pill.y1+2,w,h*.16)<w*h*.00035)return null;
 // Centered, isolated bottom navigation control: chevron or short home indicator.
 let bottom={x0:w,y0:h,x1:-1,y1:-1,n:0};for(let y=Math.floor(h*.88);y<h;y++)for(let x=0;x<w;x++)if(ink[y*w+x]){bottom.x0=Math.min(bottom.x0,x);bottom.x1=Math.max(bottom.x1,x);bottom.y0=Math.min(bottom.y0,y);bottom.y1=Math.max(bottom.y1,y);bottom.n++;}
 const bw=bottom.x1-bottom.x0+1,bh=bottom.y1-bottom.y0+1;
 if(bottom.n<8||bottom.n>w*h*.008||bw<w*.035||bw>w*.38||bh>h*.035||Math.abs((bottom.x0+bottom.x1)/2-w/2)>w*.08)return null;
 const uncertain=reason=>({needsSelection:true,reason});
 if(mass(0,h*.12,w,h*.16)>w*h*.00005)return uncertain('Ekran araçları ile marka arasında ek içerik var; korunacak alanı seçin.');
 // Group ink rows, bridging small inter-letter gaps but not separate designs.
 const bands=[];let start=-1,last=-1;for(let y=Math.floor(h*.16);y<Math.floor(h*.88);y++){if(rows[y]>=Math.max(2,w*.002)){if(start<0)start=y;else if(y-last>h*.035){bands.push([start,last+1]);start=y;}last=y;}}if(start>=0)bands.push([start,last+1]);
 if(bands.length!==1)return uncertain('Ekran araçları bulundu; marka alanı tek bir güvenli bölge olarak ayrılamadı.');
 const [y0,y1]=bands[0];if(y0<h*.2||y1>h*.84||y1-y0<h*.12||y1-y0>h*.62)return uncertain('Ekran görüntüsündeki marka alanını seçin.');
 let x0=w,x1=-1,n=0;for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)if(ink[y*w+x]){x0=Math.min(x0,x);x1=Math.max(x1,x);n++;}
 if(x1-x0<w*.35||n/(w*(y1-y0))>.5)return uncertain('Merkezdeki alan temiz logo olarak doğrulanamadı; alanı seçin.');
 // Entire source width preserves border-touching curves; only verified blank bands removed.
 const pad=Math.max(3,Math.ceil(w*.02)),top=Math.max(Math.ceil(h*.16),y0-pad),bottomEdge=Math.min(Math.floor(h*.88),y1+pad);
 return{box:[0,Math.max(0,Math.floor(top/scale)),width,Math.min(height,Math.ceil(bottomEdge/scale))],confidence:'bounded-screen-chrome',reason:'Telefon ekranı araçları dışarıda bırakıldı; logoyu ve tüm yazıları kontrol edin.',requiresConfirmation:true};
}
// A shaded neutral packet on a light portrait page is not ready artwork.
// Locate its shell first; only then propose ALL interior marking groups.
// No app text, logo identity, hue, device or fixed source coordinates are used.
function productPanel(data,w,h){
 if(!data||data.length!==w*h*4||w<100||h/w<1.2||w*h>400000)return null;
 // eslint-disable-next-line @typescript-eslint/no-require-imports -- This pixel module supports both browser globals and Node regression tests.
 const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;if(!E)return null;
 let light=0;const shell=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);if(data[j+3]>245&&lo>230)light++;return data[j+3]>245&&lo>130&&hi<235&&hi-lo<15?1:0;});
 if(light<w*h*.5)return null;
 const r=Math.max(1,Math.round(w/200)),parts=E.components(E.filter(E.filter(shell,w,h,r),w,h,r,false),w,h),groups=E.detect(data,w,h),candidates=[];
 for(const p of parts){const [x0,y0,x1,y1]=p.box,bw=x1-x0,bh=y1-y0,density=p.pts.length/(bw*bh);
  if(bw<w*.35||bw/bh<1.5||bw/bh>6||bh<h*.055||bw*bh>w*h*.35||density<.08||density>.65||x0<r||x1>w-r||y0<h*.1||y1>h*.9)continue;
  const tones=new Set(p.pts.filter(i=>shell[i]).map(i=>Math.floor(data[i*4]/12)));if(tones.size<4)continue;
  const inside=groups.filter(g=>{const b=g.box;return b[0]>x0+bw*.10&&b[2]<x1-bw*.10&&b[1]>y0+bh*.12&&b[3]<y1-bh*.12;});if(!inside.length)continue;
  const b=[Math.min(...inside.map(g=>g.box[0])),Math.min(...inside.map(g=>g.box[1])),Math.max(...inside.map(g=>g.box[2])),Math.max(...inside.map(g=>g.box[3]))];
  // Reject shells whose interior marking evidence extends beyond selected groups.
  // This preserves secondary logos rather than silently picking a dominant one.
  let outside=0,total=0;for(let y=Math.ceil(y0+bh*.12);y<y1-bh*.12;y++)for(let x=Math.ceil(x0+bw*.10);x<x1-bw*.10;x++){const j=(y*w+x)*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);if(hi<110||hi-lo>45&&lo<170){total++;if(x<b[0]||x>=b[2]||y<b[1]||y>=b[3])outside++;}}
  const neutral=new Uint8Array(w*h);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const j=(y*w+x)*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);if(hi-lo<25&&lo<225)neutral[y*w+x]=1;}
  // Components connected into the outer carrier shell are substrate evidence.
  // Detached gray content remains in the preview, including isolated emblems.
  const neutralParts=E.components(neutral,w,h).filter(q=>{const a=q.box;return q.pts.length>=3&&a[0]>x0+bw*.1&&a[2]<x1-bw*.1&&a[1]>y0+bh*.12&&a[3]<y1-bh*.12;});
  const extended=neutralParts.length?[Math.min(b[0],...neutralParts.map(q=>q.box[0])),Math.min(b[1],...neutralParts.map(q=>q.box[1])),Math.max(b[2],...neutralParts.map(q=>q.box[2])),Math.max(b[3],...neutralParts.map(q=>q.box[3]))]:b;
  if(total<60||outside>Math.max(10,total*.025))continue;
  // Require actual page content outside the product, not a plain photo/flat logo.
  if(!groups.some(g=>g.box[3]<y0||g.box[1]>y1))continue;
  candidates.push({kind:'product-panel',box:extended,hasNeutralAmbiguity:neutralParts.some(q=>q.box[0]<b[0]||q.box[1]<b[1]||q.box[2]>b[2]||q.box[3]>b[3]),neutralComponentCount:neutralParts.length,carrierBox:p.box,groupCount:inside.length,requiresConfirmation:true});
 }
 if(candidates.length>1)return{needsSelection:true,reason:'Birden fazla ürün alanı bulundu.'};return candidates[0]||null;
}

const api={detect,productPanel};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ScreenshotArtwork=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Geometric technical-outline proposal, not proof that a border is non-brand art.
 * Original pixels only; all proposals require explicit visual confirmation. */
(function(root){'use strict';
function detect(data,w,h){
 if(!data||data.length!==w*h*4||w<100||h<100||w*h>5000000)return null;
 const ink=new Uint8Array(w*h),seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let light=0,opaque=0;
 for(let i=0;i<w*h;i++){const j=i*4;if(data[j+3]<245)continue;opaque++;const low=Math.min(data[j],data[j+1],data[j+2]);if(low>240)light++;if(low<210)ink[i]=1;}
 if(opaque/(w*h)<.99||light/(w*h)<.8)return null;
 const components=[];
 for(let start=0;start<w*h;start++){if(!ink[start]||seen[start])continue;let head=0,tail=0;queue[tail++]=start;seen[start]=1;const pixels=[];let x0=w,y0=h,x1=-1,y1=-1;
  while(head<tail){const p=queue[head++],x=p%w,y=Math.floor(p/w);pixels.push(p);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const n=ny*w+nx;if(ink[n]&&!seen[n]){seen[n]=1;queue[tail++]=n;}}}
  components.push({pixels,x0,y0,x1,y1});
 }
 let candidate=null;
 for(const c of components){const cw=c.x1-c.x0+1,ch=c.y1-c.y0+1;if(cw<w*.55||ch<h*.55||c.x0<2||c.y0<2||c.x1>w-3||c.y1>h-3||c.pixels.length/(cw*ch)>.035)continue;
  const left=new Int32Array(ch).fill(w),right=new Int32Array(ch).fill(-1),count=new Uint32Array(ch);
  for(const p of c.pixels){const y=Math.floor(p/w)-c.y0,x=p%w;left[y]=Math.min(left[y],x);right[y]=Math.max(right[y],x);count[y]++;}
  const edgeBand=Math.max(2,Math.ceil(ch*.02)),topRows=Array.from({length:edgeBand},(_,i)=>i),bottomRows=Array.from({length:edgeBand},(_,i)=>ch-1-i);
  const top=topRows.reduce((a,b)=>count[b]>count[a]?b:a),bottom=bottomRows.reduce((a,b)=>count[b]>count[a]?b:a),topSpan=right[top]-left[top]+1,bottomSpan=right[bottom]-left[bottom]+1;
  if(count[top]<cw*.85||count[bottom]<cw*.55||count[bottom]<bottomSpan*.85||topSpan/bottomSpan<1.08||topSpan/bottomSpan>1.55)continue;
  let valid=true,lastL=-1,lastR=w,totalSideRows=0;const maxThickness=Math.max(4,Math.ceil(cw*.018));
  for(let y=edgeBand;y<ch-edgeBand;y++){if(right[y]<0||count[y]>maxThickness*2){valid=false;break;}const l=left[y],r=right[y];if(r-l<bottomSpan*.85||l<lastL-2||r>lastR+2){valid=false;break;}lastL=l;lastR=r;totalSideRows++;}
  if(!valid||totalSideRows<ch*.9)continue;
  // Every side-row pixel must lie close to its two boundaries, not attached artwork.
  for(const p of c.pixels){const y=Math.floor(p/w)-c.y0,x=p%w;if(y>=edgeBand&&y<ch-edgeBand&&x-left[y]>maxThickness&&right[y]-x>maxThickness){valid=false;break;}}
  if(!valid)continue;if(candidate)return{needsSelection:true,reason:'Birden fazla olası teknik çerçeve var; korunacak alanı seçin.'};candidate={c,left,right};
 }
 if(!candidate)return null;
 const {c,left,right}=candidate,framePixels=new Set(c.pixels),gap=Math.max(4,Math.round(Math.min(c.x1-c.x0,c.y1-c.y0)*.035));let x0=w,y0=h,x1=-1,y1=-1,n=0;
 for(let i=0;i<w*h;i++)if(ink[i]&&!framePixels.has(i)){const x=i%w,y=Math.floor(i/w);if(y<=c.y0+gap||y>=c.y1-gap||x<=left[y-c.y0]+gap||x>=right[y-c.y0]-gap)return{needsSelection:true,reason:'Çerçeveye yakın veya dışında ek içerik var; korunacak alanı seçin.'};x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);n++;}
 if(n<20||x1-x0<(c.x1-c.x0)*.15||y1-y0<(c.y1-c.y0)*.08)return null;
 const pad=Math.max(3,Math.ceil(Math.max(x1-x0,y1-y0)*.025));
 return{box:[Math.max(c.x0+gap,x0-pad),Math.max(c.y0+gap,y0-pad),Math.min(c.x1-gap,x1+pad+1),Math.min(c.y1-gap,y1+pad+1)],requiresConfirmation:true,confidence:'thin-tapered-frame-proposal',reason:'İnce dış çizgi teknik çerçeve olabilir. Kaldırılan çizginin markanın parçası olmadığını ve tüm yazıların korunduğunu kontrol edin.'};
}
const api={detect};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TechnicalFrame=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Dual browser/CommonJS module. */
/* One local operation/revision authority. No UI, network, persistence or image heuristics. */
(function(root){'use strict';
const clone=value=>value===undefined?undefined:JSON.parse(JSON.stringify(value));
function stable(value){if(value===undefined)return 'undefined';if(typeof value==='number'&&!Number.isFinite(value))return 'number:'+String(value);if(value===null||typeof value!=='object')return JSON.stringify(value);if(Array.isArray(value))return '['+value.map(stable).join(',')+']';return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+stable(value[k])).join(',')+'}';}
function text(value,name){if(typeof value!=='string'||!value.trim())throw new TypeError(name+' must be a nonempty string');return value;}
function validateBox(box,frame,name='box'){if(!Array.isArray(box)||box.length!==4||box.some(n=>!Number.isFinite(n))||box[0]<0||box[1]<0||box[2]<=box[0]||box[3]<=box[1]||box[2]>frame.width||box[3]>frame.height)throw new TypeError(name+' must be a nonempty [x0,y0,x1,y1] inside the browser-decoded frame');return box;}
function validateCandidate(value,frame,allowUnknown=false){if(!value||typeof value!=='object')throw new TypeError('candidate must be an object');text(value.method,'method');text(value.methodVersion,'methodVersion');if(value.sourceCoordinates!==frame.coordinateFrame)throw new TypeError('candidate coordinate frame mismatch');if(value.box!==null||!allowUnknown)validateBox(value.box,frame);return value;}
function validateRegions(values,frame,name){if(!Array.isArray(values))throw new TypeError(name+' must be an explicit array');for(const region of values){if(!region||typeof region!=='object')throw new TypeError(name+' entry must be an object');validateBox(region.box,frame,name);text(region.reason,'region reason');}return values;}
function validateResult(value,frame,source){validateCandidate(value,frame,true);if(!/^[a-f0-9]{64}$/i.test(source.sha256||''))throw new TypeError('source SHA256 must be established before commit');if(!Array.isArray(value.candidates))throw new TypeError('candidates must be an explicit array');for(const candidate of value.candidates)validateCandidate(candidate,frame);validateRegions(value.preservedRegions,frame,'preservedRegions');validateRegions(value.excludedRegions,frame,'excludedRegions');if(value.box!==null&&value.preservedRegions.length===0)throw new TypeError('at least one preserved region is required for known bounds');text(value.maskBasis,'maskBasis');for(const name of ['transformOrder','limitations']){if(!Array.isArray(value[name]))throw new TypeError(name+' must be an explicit array');value[name].forEach(v=>text(v,name));}if(value.box===null&&(!value.limitations.length||value.coordinateStatus!=='unrecorded'))throw new TypeError('unknown source bounds need coordinateStatus unrecorded and explicit limitations');if(value.status!==undefined&&!['ready','needs-selection'].includes(value.status))throw new TypeError('unsupported result status');if(value.transformOrder.length===0)throw new TypeError('transformOrder must describe the processing order');if(Object.prototype.hasOwnProperty.call(value,'confidence')&&typeof value.confidence==='number')throw new TypeError('uncalibrated numeric confidence is not accepted');return value;}
// FX-derived prices must retain their canonical source/date snapshot on every quote path.
function productQuoteRulesValid(snapshot){
 if(snapshot?.product!=='OSHIBORI')return true;
 const catalog=typeof module!=='undefined'&&module.exports?require('./product-catalog.js'):root.ProductCatalog;
 return !!catalog?.validRules?.(snapshot.rules)&&snapshot.rules.product==='OSHIBORI'&&snapshot.ruleVersion===snapshot.rules.revision&&snapshot.price?.ruleRevision===snapshot.ruleVersion&&JSON.stringify(snapshot.price.rules)===JSON.stringify(snapshot.rules);
}
// A blank catalog product is not artwork and must never manufacture an approval.
function unprintedQuote(snapshot){
 if(!snapshot||snapshot.printMode!=='unprinted'||snapshot.design!==null||snapshot.rear!==null||String(snapshot.inkCount)!=='0'||snapshot.cliche!=='none'||(snapshot.product==='OSHIBORI'?!['flambau','green_tea','bodrum_mandarin','lemon'].includes(snapshot.fragrance?.id):snapshot.fragrance?.id!==(snapshot.product==='BM21'?'green_tea':'flambau')))return false;
 const units={BM12:400,BM11:400,BM13:400,BM15:500,BM545:625,BM21:1000,OSHIBORI:250}[snapshot.product],quantity=Number(snapshot.quantity);
 return !!units&&Number.isSafeInteger(quantity)&&quantity>=units&&quantity<=1000000&&quantity%units===0;
}
function declaredQuote(snapshot){const validator=typeof module!=='undefined'&&module.exports?require('./declared-quote.js'):root.DeclaredQuote;return !!validator?.snapshotValid(snapshot);}
// Tasarım parmak izindeki ürün kodu. multi-logo-ui.js ön yüzde ek logo varken parmak izini
// JSON.stringify([taban,ekLogolar]) biçiminde sarar; ürün kodu taban parmak izinin ilk öğesidir.
function fingerprintProduct(value){let item=JSON.parse(value);for(let depth=0;depth<4&&Array.isArray(item)&&typeof item[0]==='string'&&item[0].startsWith('[');depth++)item=JSON.parse(item[0]);return Array.isArray(item)&&typeof item[0]==='string'?item[0]:null;}
function create({bindQuoteDesign=false}={}){
 const quoteTokens=new WeakSet();
 let quoteJobSequence=0;
 let operationId=0,activeToken=null,status='idle',source=null,frame=null,result=null,pendingCandidates=[],designRevision=0,fingerprint=null,approval=null,error=null;
 const revoke=()=>{quoteJobSequence++;approval=null;if(result)result.approval={required:true,approvedRevision:null};};
 const current=token=>token===activeToken&&token!==null&&!['cancelled','failed','idle'].includes(status);
 const writable=token=>current(token)&&['loading','decoded','proposed','needs-selection'].includes(status);
 const referenceQuote=snapshot=>status==='ready'&&!error&&result?.method==='source-reference'&&snapshot?.quoteSource==='source-reference'&&snapshot.designApproval===false&&snapshot.rear===null&&snapshot.reference?.artworkApplied===false&&snapshot.reference.sourceSHA256===source?.sha256&&snapshot.reference.operationId===operationId&&snapshot.reference.extractionRevision===result.extractionRevision&&snapshot.design===fingerprint;
 const logoQuote=snapshot=>{
  const method='locally-created-logo-artwork',relevant=result?.method===method||snapshot?.quoteSource===method||snapshot?.logoDesign;
  if(!relevant)return true;
  const model=typeof module!=='undefined'&&module.exports?require('./logo-design.js'):root.LogoDesign;
  try{const descriptor=model.validate(snapshot?.logoDesign),art=result?.logoArtwork;
   return status==='ready'&&!error&&!!descriptor.name.trim()&&result?.method===method&&result.methodVersion===model.VERSION&&snapshot.quoteSource===method&&snapshot.printMode==='printed'&&snapshot.textDesign==null&&descriptor.productId===snapshot.product&&source?.provenance==='customer-created-logo'&&source?.identityBasis==='locally-created-logo-and-raster-bytes'&&stable(descriptor)===stable(source.logoDesign)&&stable(descriptor)===stable(art?.descriptor)&&art?.renderedPixelsVerified===true&&/^[a-f0-9]{64}$/i.test(art.outputPixelSHA256||'')&&Array.isArray(art.palette)&&art.palette.length>=1&&art.palette.length<=2&&art.palette.every(c=>/^#[a-f0-9]{6}$/i.test(c)&&model.colorsFor(descriptor).includes(c))&&art.width===frame?.width&&art.height===frame?.height;
  }catch{return false;}
 };
 const adaptedPhotoQuote=snapshot=>{
  const method='source-grouped-photo-proposal-v1',p=result?.flatPrintProposal,a=snapshot?.artworkAdaptation;
  if(result?.method!==method&&a?.adaptationMethod!==method)return true;
  return status==='ready'&&!error&&result?.method===method&&p?.adaptationMethod===method&&p.whiteKnockout===true&&p.renderedPixelsVerified===true&&p.sourceSHA256===source?.sha256&&snapshot.quoteSource==='uploaded-artwork'&&snapshot.printMode==='printed'&&snapshot.design===fingerprint&&a?.method==='source-flat-flexo-proposal-v1'&&a.adaptationMethod===method&&a.physicalInksConfirmed===false&&a.sourceSHA256===source?.sha256&&a.outputPixelSHA256===p.outputPixelSHA256&&/^[a-f0-9]{64}$/i.test(p.outputPixelSHA256||'')&&Array.isArray(a.proposedPalette)&&a.proposedPalette.length===0&&/^#[a-f0-9]{6}$/i.test(a.groundRgb||'');
 };
 const matchesDesign=snapshot=>{
  if(!bindQuoteDesign)return true;
  if(!snapshot||!/^[a-f0-9]{64}$/i.test(source?.sha256||'')||snapshot.design!==fingerprint||snapshot.sourceSHA256!==source?.sha256||snapshot.designRevision!==designRevision)return false;
  try{return fingerprintProduct(fingerprint)===snapshot.product;}catch{return false;}
 };
 const nextRevision=()=>{if(designRevision>=Number.MAX_SAFE_INTEGER){revoke();throw new RangeError("design revision exhausted");}return ++designRevision;};
 const api={
  begin(metadata={}){operationId++;activeToken=Object.freeze({operationId});status='loading';source=clone(metadata)||{};frame=null;result=null;pendingCandidates=[];fingerprint=null;error=null;revoke();return activeToken;},
  isCurrent:current,
  setSource(token,metadata){if(!writable(token))return false;if(!metadata||typeof metadata!=='object')throw new TypeError('source metadata must be an object');source={...source,...clone(metadata)};return true;},
  decoded(token,value){if(!writable(token))return false;if(!value||!Number.isInteger(value.width)||!Number.isInteger(value.height)||value.width<1||value.height<1||!['browser-decoded','pdf-rendered-page'].includes(value.coordinateFrame))throw new TypeError('decoded frame needs positive integer dimensions and browser-decoded or pdf-rendered-page coordinates');frame={width:value.width,height:value.height,coordinateFrame:value.coordinateFrame};status='decoded';pendingCandidates=[];result=null;fingerprint=null;revoke();return true;},
  candidate(token,value){if(!writable(token))return false;if(!frame)throw new TypeError('decode before proposing a candidate');validateCandidate(value,frame);pendingCandidates.push(clone(value));status='proposed';return true;},
  commit(token,value){if(!writable(token))return false;if(!frame)throw new TypeError('decode before commit');validateResult(value,frame,source);nextRevision();fingerprint=null;approval=null;result={...clone(value),schemaVersion:1,source:clone(source),operation:{operationId},frame:clone(frame),extractionRevision:designRevision,designRevision,approval:{required:true,approvedRevision:null}};status=value.status||'ready';error=null;return clone(result);},
  pendingSelection(token,reason){if(!writable(token))return false;status='needs-selection';result=null;fingerprint=null;error=typeof reason==='string'?reason:null;revoke();return true;},
  fail(token,reason){if(!current(token))return false;error=typeof reason==='string'?reason:String(reason||'Processing failed');status='failed';result=null;revoke();return true;},
  cancel(){operationId++;activeToken=null;status='cancelled';result=null;pendingCandidates=[];fingerprint=null;revoke();return true;},
  touchDesign(value){text(value,'design fingerprint');if(value!==fingerprint){nextRevision();fingerprint=value;if(result)result.designRevision=designRevision;revoke();}return designRevision;},
  approve(value){if(status!=='ready'||!result||result.method==='source-reference'||typeof value!=='string'||value!==fingerprint)return false;approval={operationId,designRevision,fingerprint:value};result.approval={required:true,approvedRevision:designRevision};return true;},
  isApproved(value){return status==='ready'&&!!approval&&approval.operationId===operationId&&approval.designRevision===designRevision&&approval.fingerprint===fingerprint&&value===fingerprint;},
  invalidateQuotes(){quoteJobSequence++;return quoteJobSequence;},
  quoteToken(snapshot){if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))return null;if(!logoQuote(snapshot)||!adaptedPhotoQuote(snapshot)||!productQuoteRulesValid(snapshot))return null;const blank=unprintedQuote(snapshot),declared=declaredQuote(snapshot),reference=referenceQuote(snapshot);if(snapshot?.quoteSource==='customer-declared'&&!declared)return null;if(snapshot?.quoteSource==='source-reference'&&!reference)return null;if(!blank&&!declared&&!reference&&(!matchesDesign(snapshot)||!api.isApproved(fingerprint)))return null;if(snapshot?.printMode==='unprinted'&&!blank)return null;quoteJobSequence++;const token=Object.freeze({operationId,designRevision,fingerprint,quoteJobSequence,unprinted:blank,declared,reference,snapshot:stable(snapshot)});quoteTokens.add(token);return token;},
  isQuoteCurrent(token,snapshot){return logoQuote(snapshot)&&adaptedPhotoQuote(snapshot)&&productQuoteRulesValid(snapshot)&&!!token&&quoteTokens.has(token)&&token.quoteJobSequence===quoteJobSequence&&(token.reference?referenceQuote(snapshot):token.declared?declaredQuote(snapshot):token.unprinted?unprintedQuote(snapshot):matchesDesign(snapshot)&&api.isApproved(fingerprint))&&token.operationId===operationId&&token.designRevision===designRevision&&token.fingerprint===fingerprint&&token.snapshot===stable(snapshot);},
  getState(){return clone({operationId,quoteJobSequence,status,source,frame,result,candidates:pendingCandidates,designRevision,fingerprint,approval,error});}
 };
 return api;
}
const api={create,validateBox,validateResult};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ProcessingSession=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Source-resolution white-carrier preview. Geometry is evidence-based planar approximation, never type reconstruction. */
(function(root){'use strict';
const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;
const P=typeof module!=='undefined'?require('./photo.js'):root.PhotoReference;
const median=a=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.floor(b.length/2)];};
function line(points){if(points.length<8)return null;let p=points.slice(),a=0,b=0;for(let k=0;k<3;k++){const n=p.length,sx=p.reduce((s,q)=>s+q[0],0),sy=p.reduce((s,q)=>s+q[1],0),sxx=p.reduce((s,q)=>s+q[0]*q[0],0),sxy=p.reduce((s,q)=>s+q[0]*q[1],0);a=(n*sxy-sx*sy)/Math.max(1e-9,n*sxx-sx*sx);b=(sy-a*sx)/n;const errors=p.map(q=>Math.abs(q[1]-a*q[0]-b)),cut=Math.max(1.5,median(errors)*3);p=p.filter(q=>Math.abs(q[1]-a*q[0]-b)<=cut);if(p.length<8)return null;}return{a,b,residual:median(p.map(q=>Math.abs(q[1]-a*q[0]-b))),n:p.length};}
function carrier(data,w,h,inkBox,sourceW=w,sourceH=h){
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||w*h>4e6||data.length!==w*h*4||!Array.isArray(inkBox)||inkBox.length!==4||!inkBox.every(Number.isFinite)||!Number.isSafeInteger(sourceW)||!Number.isSafeInteger(sourceH)||sourceW<1||sourceH<1)return null;
 const light=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);return lo>155&&hi-lo<50?1:0;});
 const r=Math.max(2,Math.round(Math.max(w,h)/300)),closed=E.filter(E.filter(light,w,h,r),w,h,r,false),parts=E.components(closed,w,h).filter(p=>p.pts.length>w*h*.025&&p.pts.length<w*h*.7);
 const cx=(inkBox[0]+inkBox[2])/2,cy=(inkBox[1]+inkBox[3])/2,eligible=parts.filter(p=>cx>=p.box[0]&&cx<=p.box[2]&&cy>=p.box[1]&&cy<=p.box[3]&&p.box[2]-p.box[0]>(inkBox[2]-inkBox[0])*.9&&p.box[3]-p.box[1]>(inkBox[3]-inkBox[1])*.7);
 if(eligible.length!==1)return null;const part=eligible[0],bw=part.box[2]-part.box[0],bh=part.box[3]-part.box[1];if(bw/bh<1.5||bw/bh>8)return null;
 const columns=Array.from({length:w},()=>[]);for(const i of part.pts)columns[i%w].push(Math.floor(i/w));const x0=Math.ceil(part.box[0]+bw*.15),x1=Math.floor(part.box[2]-bw*.15),top=[],bottom=[];
 for(let x=x0;x<=x1;x++){const a=columns[x].sort((a,b)=>a-b);if(a.length<bh*.4)continue;top.push([x,a[Math.floor(a.length*.02)]]);bottom.push([x,a[Math.floor(a.length*.98)]]);}
 const t=line(top),b=line(bottom);if(!t||!b||t.residual>bh*.04||b.residual>bh*.04||Math.abs(t.a-b.a)>.16)return null;
 // Use the central body, not serrated seals; retain original coordinate trace.
 const left=Math.max(part.box[0]+bw*.08,Math.min(inkBox[0]-2,x0)),right=Math.min(part.box[2]-bw*.08,Math.max(inkBox[2]+2,x1));
 const slope=(t.a+b.a)/2, inset=Math.max(1,bh*.025);const corner=(x,edge,offset)=>{const mid=((t.a+b.a)*x+t.b+b.b)/2;const xx=(x+slope*mid-slope*(edge.b+offset))/(1+slope*edge.a);return{x:xx,y:edge.a*xx+edge.b+offset};};const q=[corner(left,t,inset),corner(right,t,inset),corner(right,b,-inset),corner(left,b,-inset)].map(p=>({x:p.x*sourceW/w,y:p.y*sourceH/h}));
 const box=[Math.max(0,Math.floor(Math.min(...q.map(p=>p.x)))),Math.max(0,Math.floor(Math.min(...q.map(p=>p.y)))),Math.min(sourceW,Math.ceil(Math.max(...q.map(p=>p.x)))),Math.min(sourceH,Math.ceil(Math.max(...q.map(p=>p.y))))];
 if((box[2]-box[0])*(box[3]-box[1])>4e6)return null;
 return{quad:q,box,sourceWidth:sourceW,sourceHeight:sourceH,topSlope:t.a,bottomSlope:b.a,boundaryResidual:Math.max(t.residual,b.residual),method:'white-carrier-boundary-planar',methodVersion:'1',limitations:['Planar boundary approximation; curved film and missing details are not recovered.','Source layout retained proportionally; physical print area still needs manufacturer validation.']};
}
function matte(raw,w,h,options={}){
 const n=w*h,lum=Float32Array.from({length:n},(_,i)=>(raw[i*4]+raw[i*4+1]+raw[i*4+2])/3),r=Math.max(5,Math.round(Math.min(w,h)*.045)),bg=[0,1,2].map(k=>E.filter(E.filter(Float32Array.from(lum,(_,i)=>raw[i*4+k]),w,h,r),w,h,r,false)),near=Float32Array.from(lum,(_,i)=>(bg[0][i]+bg[1][i]+bg[2][i])/3),chroma=Float32Array.from(lum,(_,i)=>Math.max(raw[i*4],raw[i*4+1],raw[i*4+2])-Math.min(raw[i*4],raw[i*4+1],raw[i*4+2]));
 const seeds=Float32Array.from(lum,(v,i)=>(v<105||chroma[i]>45)?1:0),nearSeed=E.filter(seeds,w,h,2),weak=Uint8Array.from(lum,(v,i)=>nearSeed[i]&&(seeds[i]||(near[i]-v>8&&v<215)||(chroma[i]>25&&v<210))?1:0),out=new Uint8ClampedArray(raw.length);let strong=0,retained=0;
 // Thin genuine outlines have repeated local source color even without a
 // 3x3 interior. Keep those pixels; only inconsistent chromatic edge mixtures
 // fall through to the existing substrate/foreground alpha estimate.
 function coherentBand(i){
  const x=i%w,y=Math.floor(i/w),j=i*4;let support=0;
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const k=(yy*w+xx)*4;if([0,1,2].every(ch=>Math.abs(raw[k+ch]-raw[j+ch])<=5))support++;}
  return support>=7;
 }

 for(const p of E.components(weak,w,h)){
  const solid=p.pts.filter(i=>seeds[i]);if(solid.length<2)continue;
  const foreground=[0,1,2].map(k=>{const a=solid.map(i=>raw[i*4+k]).sort((a,b)=>a-b);return a[Math.floor(a.length*.2)];});
  for(const i of p.pts){const j=i*4;if(lum[i]<80||(chroma[i]>45&&lum[i]<145&&(!options.carrierQualified||Math.hypot(...foreground.map((v,k)=>v-raw[j+k]))<=32||coherentBand(i)))){out.set(raw.subarray(j,j+3),j);out[j+3]=255;continue;}const vector=foreground.map((v,k)=>bg[k][i]-v),delta=vector.map((v,k)=>bg[k][i]-raw[j+k]),den=vector.reduce((s,v)=>s+v*v,0),alpha=den>100?Math.max(0,Math.min(1,vector.reduce((s,v,k)=>s+v*delta[k],0)/den)):1;if(alpha<.015)continue;out.set(foreground,j);out[j+3]=Math.round(alpha*255);}
 }
 for(let i=0;i<n;i++)if(lum[i]<110){strong++;if(out[i*4+3]>128)retained++;}
 return{data:out,quality:{strongInkPixels:strong,retainedStrongInkPixels:retained,coverage:strong?retained/strong:0},limitations:['Foreground and edge coverage estimated per connected ink component against local white substrate; colors are approximate.','Faint neutral details and shadows can remain ambiguous.']};
}
// Only the carrier-qualified planar path supplies source marking regions. A
// detached low-contrast neutral crease at a carrier edge is not a printed mark.
// Interior grays and any dark/chromatic component remain untouched.
function excludeCarrierFragments(data,w,h,c,H,raw,sourceW,sourceH){
 if(!Array.isArray(c.inkRegions)||!c.inkRegions.length)return [];
 // Require continuity into a broad neutral region OUTSIDE the photographed
 // carrier plane. Isolated printed gray marks, even near its edge, do not qualify.
 const exterior=new Uint8Array(sourceW*sourceH),q=c.quad.map(p=>({x:p.x-c.box[0],y:p.y-c.box[1]}));
 const edgeY=(x,a,b)=>a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x);
 const substrate=Uint8Array.from({length:sourceW*sourceH},(_,i)=>{const a=raw.subarray(i*4,i*4+3);return Math.max(...a)<190&&Math.max(...a)-Math.min(...a)<40?1:0;});
 for(const p of E.components(substrate,sourceW,sourceH)){if(p.pts.length<sourceW*sourceH*.02)continue;let outside=0;for(const i of p.pts){const x=i%sourceW,y=Math.floor(i/sourceW);if(y<edgeY(x,q[0],q[1])||y>edgeY(x,q[3],q[2]))outside++;}if(outside>sourceW*sourceH*.02&&outside/p.pts.length>.2)for(const i of p.pts)exterior[i]=1;}
 const excluded=[],source=(x,y)=>{const u=(x+.5)/w,v=(y+.5)/h,d=H[6]*u+H[7]*v+1;return [(H[0]*u+H[1]*v+H[2])/d+c.box[0],(H[3]*u+H[4]*v+H[5])/d+c.box[1]];};
 for(const part of E.components(Uint8Array.from({length:w*h},(_,i)=>data[i*4+3]>0?1:0),w,h)){
  let edge=0,ink=0,supported=0,exteriorConnected=0,boundaryCount=0,sharpBoundary=0;const sharpDirections=[0,0,0,0];for(const i of part.pts){const x=i%w,y=Math.floor(i/w),j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]),p=source(x,y);const sx=Math.floor(p[0]-c.box[0]),sy=Math.floor(p[1]-c.box[1]);let connected=false;for(let dy=-2;dy<=2&&!connected;dy++)for(let dx=-2;dx<=2;dx++){const xx=sx+dx,yy=sy+dy;if(xx>=0&&xx<sourceW&&yy>=0&&yy<sourceH&&exterior[yy*sourceW+xx]){connected=true;break;}}if(connected)exteriorConnected++;
   if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>x+dx<0||x+dx>=w||y+dy<0||y+dy>=h||data[((y+dy)*w+x+dx)*4+3]===0)){
    boundaryCount++;if(sx>=0&&sx<sourceW&&sy>=0&&sy<sourceH){const j0=(sy*sourceW+sx)*4,local=(raw[j0]+raw[j0+1]+raw[j0+2])/3;let sharp=false;for(const [direction,[dx,dy]] of [[2,0],[-2,0],[0,2],[0,-2]].entries()){const xx=sx+dx,yy=sy+dy;if(xx<0||xx>=sourceW||yy<0||yy>=sourceH)continue;const jj=(yy*sourceW+xx)*4;if((raw[jj]+raw[jj+1]+raw[jj+2])/3-local>35){sharp=true;sharpDirections[direction]++;}}if(sharp)sharpBoundary++;}
   }if(hi<80||hi-lo>30)ink++;if(y<h*.18||y>h*.82)edge++;if(c.inkRegions.some(b=>p[0]>=b[0]-3&&p[0]<=b[2]+3&&p[1]>=b[1]-3&&p[1]<=b[3]+3))supported++;}
  if(Math.max(Math.min(sharpDirections[0],sharpDirections[1]),Math.min(sharpDirections[2],sharpDirections[3]))>boundaryCount*.15||exteriorConnected<part.pts.length*.8||supported>part.pts.length*.02||ink>part.pts.length*.01||edge<part.pts.length*.9||part.pts.length>w*h*.01)continue;
  for(const i of part.pts)data.fill(0,i*4,i*4+4);
  const lo=source(part.box[0],part.box[1]),hi=source(part.box[2],part.box[3]);excluded.push({box:[...lo,...hi],pixels:part.pts.length,reason:'Detached neutral residue outside printed regions, connected in source pixels to broad exterior substrate across the carrier boundary, without a sharp printed boundary'});
 }
 return excluded;
}

function rectifyCrop(raw,w,h,c,options={}){if(raw.length!==w*h*4||w!==c.box[2]-c.box[0]||h!==c.box[3]-c.box[1])throw Error('Source ROI mismatch');const q=c.quad.map(p=>({x:p.x-c.box[0],y:p.y-c.box[1]})),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ow=Math.max(1,Math.round((dist(q[0],q[1])+dist(q[3],q[2]))/2)),oh=Math.max(1,Math.round((dist(q[0],q[3])+dist(q[1],q[2]))/2));if(ow*oh>4e6)throw Error('Rectified region exceeds budget');const masked=matte(raw,w,h,{carrierQualified:options.carrierQualified===true}),out=new Uint8ClampedArray(ow*oh*4),H=P.homography(q);
 for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){const u=(x+.5)/ow,v=(y+.5)/oh,d=H[6]*u+H[7]*v+1,sx=(H[0]*u+H[1]*v+H[2])/d-.5,sy=(H[3]*u+H[4]*v+H[5])/d-.5,x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0;let a=0,r=0,g=0,b=0;for(let yy=0;yy<2;yy++)for(let xx=0;xx<2;xx++){const px=x0+xx,py=y0+yy;if(px<0||px>=w||py<0||py>=h)continue;const j=(py*w+px)*4,wt=(xx?fx:1-fx)*(yy?fy:1-fy),aw=masked.data[j+3]/255*wt;a+=aw;r+=masked.data[j]*aw;g+=masked.data[j+1]*aw;b+=masked.data[j+2]*aw;}const j=(y*ow+x)*4;if(a){out[j]=r/a;out[j+1]=g/a;out[j+2]=b/a;out[j+3]=a*255;}}
 let rectifiedAlphaBefore=0;for(let i=3;i<out.length;i+=4)rectifiedAlphaBefore+=out[i];
 const excludedRegions=excludeCarrierFragments(out,ow,oh,c,H,raw,w,h);
 if(excludedRegions.length&&!options.carrierQualified)return rectifyCrop(raw,w,h,c,{carrierQualified:true});
 let rectifiedAlphaAfter=0;for(let i=3;i<out.length;i+=4)rectifiedAlphaAfter+=out[i];
 return{data:out,width:ow,height:oh,quality:{sourceMatte:masked.quality,rectifiedAlphaBefore,rectifiedAlphaAfter,coverage:rectifiedAlphaBefore?rectifiedAlphaAfter/rectifiedAlphaBefore:0,excludedCarrierPixels:excludedRegions.reduce((n,p)=>n+p.pixels,0),coverageBasis:'Rectified alpha retained after explicit carrier-residue exclusions; original matte statistics nested separately'},excludedRegions,sourceQuad:c.quad,sourceBox:c.box,limitations:[...c.limitations,...masked.limitations]};}
const api={carrier,matte,rectifyCrop};if(typeof module!=='undefined')module.exports=api;else root.PhotoFidelity=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Keep source coverage exactly once. Material affects RGB, never the ink alpha. */
(function(root){'use strict';
function shade(ink,material,width,height,clip={left:0,right:width},materialResponse=null){if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||ink.length!==width*height*4||material.length!==ink.length)throw Error('Print raster dimensions mismatch');const out=new Uint8ClampedArray(ink.length);for(let i=0;i<ink.length;i+=4){const x=(i/4)%width;if(x<clip.left||x>=clip.right)continue;const a=ink[i+3]*material[i+3]/255;if(!a)continue;if(materialResponse){const lum=(.2126*material[i]+.7152*material[i+1]+.0722*material[i+2])/255,rgb=materialResponse([ink[i],ink[i+1],ink[i+2]],lum);out[i]=rgb[0];out[i+1]=rgb[1];out[i+2]=rgb[2];}else{out[i]=ink[i]*material[i]/255;out[i+1]=ink[i+1]*material[i+1]/255;out[i+2]=ink[i+2]*material[i+2]/255;}out[i+3]=a;}return out;}
const api={shade};if(typeof module!=='undefined')module.exports=api;else root.PrintRenderer=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Whole-mark rotation from agreeing text-like component baselines; never OCR or ellipse normalization. */
(function(root){'use strict';
const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;
function rows(data,w,h){const mask=Uint8Array.from({length:w*h},(_,i)=>data[i*4+3]>150?1:0),cs=E.components(mask,w,h).map(p=>{const[x,y,x1,y1]=p.box;return{box:p.box,x:(x+x1)/2,y:(y+y1)/2,b:y1,w:x1-x,h:y1-y,n:p.pts.length}}).filter(p=>p.n>=8&&p.h>=8&&p.h<h*.7&&p.w>p.h*.18&&p.w<p.h*2.5&&p.n/(p.w*p.h)>.07);if(cs.length>160)return [];let rows=[];for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){const a=cs[i],b=cs[j];if(Math.max(a.h,b.h)/Math.min(a.h,b.h)>1.4||Math.abs(a.x-b.x)<Math.max(a.h,b.h)*1.3)continue;const slope=(b.b-a.b)/(b.x-a.x);if(Math.abs(slope)>.65)continue;const members=cs.filter(c=>Math.max(c.h,a.h)/Math.min(c.h,a.h)<1.4&&Math.abs(c.b-a.b-slope*(c.x-a.x))<a.h*.13);if(members.length<3)continue;const span=Math.max(...members.map(p=>p.x))-Math.min(...members.map(p=>p.x));if(span<a.h*2.5)continue;const unique=[...members].sort((a,b)=>a.x-b.x);if(unique.some((p,k)=>k&&p.x-unique[k-1].x<Math.min(p.w,unique[k-1].w)*.5))continue;let n=members.length,mx=members.reduce((s,p)=>s+p.x,0)/n,my=members.reduce((s,p)=>s+p.b,0)/n,sl=members.reduce((s,p)=>s+(p.x-mx)*(p.b-my),0)/members.reduce((s,p)=>s+(p.x-mx)**2,0),res=Math.sqrt(members.reduce((s,p)=>s+(p.b-my-sl*(p.x-mx))**2,0)/n);rows.push({angle:Math.atan(sl)*180/Math.PI,n,res,span,h:a.h,boxes:members.map(p=>p.box)});}return rows.sort((a,b)=>(b.n*3+b.span/b.h-b.res/b.h*10)-(a.n*3+a.span/a.h-a.res/a.h*10))}

function estimate(data,w,h){
 if(![w,h].every(n=>Number.isSafeInteger(n)&&n>0)||w*h>4e6||data.length!==w*h*4)return {ok:false,reason:'Invalid or oversized image'};
 const candidates=rows(data,w,h),unique=[];
 for(const row of candidates){if(row.n<4||row.res/row.h>.1)continue;const ids=new Set(row.boxes.map(b=>b.join(',')));if(unique.some(other=>other.boxes.some(b=>ids.has(b.join(',')))))continue;unique.push(row);}
 if(unique.length<2)return {ok:false,reason:'Fewer than two independent text-like rows',rows:unique};
 const anchor=unique[0],agree=unique.filter(r=>Math.abs(r.angle-anchor.angle)<=2);
 if(agree.length<2||unique.some(r=>r.span>anchor.span*.5&&Math.abs(r.angle-anchor.angle)>3))return {ok:false,reason:'Row orientation disagreement',rows:unique};
 const weight=agree.reduce((s,r)=>s+r.span,0),degrees=agree.reduce((s,r)=>s+r.angle*r.span,0)/weight;
 if(Math.abs(degrees)>30)return {ok:false,reason:'Orientation outside bounded near-horizontal scope',rows:agree};
 return {ok:true,degrees,radians:degrees*Math.PI/180,rows:agree,method:'independent-mark-row-baselines',methodVersion:'1',limitations:['Text-like alignment proposal; no OCR or semantic identity guarantee.','Rotation only: perspective, curvature and intended decorative slant are not reconstructed.']};
}
function correct(result){
 const estimateResult=estimate(result.data,result.width,result.height);if(!estimateResult.ok||Math.abs(estimateResult.degrees)<.75)return {...result,orientation:{...estimateResult,applied:false}};
 const w=result.width,h=result.height,angle=estimateResult.radians,c=Math.cos(angle),s=Math.sin(angle),ow=Math.ceil(Math.abs(c)*w+Math.abs(s)*h)+2,oh=Math.ceil(Math.abs(s)*w+Math.abs(c)*h)+2;if(ow*oh>4e6)return {...result,orientation:{ok:false,applied:false,reason:'Rotated canvas exceeds budget'}};
 const out=new Uint8ClampedArray(ow*oh*4);
 for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){const dx=x+.5-ow/2,dy=y+.5-oh/2,sx=c*dx-s*dy+w/2-.5,sy=s*dx+c*dy+h/2-.5,x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0;let alpha=0,r=0,g=0,b=0;for(let yy=0;yy<2;yy++)for(let xx=0;xx<2;xx++){const px=x0+xx,py=y0+yy;if(px<0||py<0||px>=w||py>=h)continue;const q=(py*w+px)*4,wt=(xx?fx:1-fx)*(yy?fy:1-fy),a=result.data[q+3]/255*wt;alpha+=a;r+=result.data[q]*a;g+=result.data[q+1]*a;b+=result.data[q+2]*a;}if(alpha){const j=(y*ow+x)*4;out[j]=r/alpha;out[j+1]=g/alpha;out[j+2]=b/alpha;out[j+3]=alpha*255;}}
 return {...result,data:out,width:ow,height:oh,orientation:{...estimateResult,applied:true,correctionDegrees:-estimateResult.degrees},metadata:{...result.metadata,orientation:{...estimateResult,applied:true,correctionDegrees:-estimateResult.degrees},transformOrder:[...(result.metadata?.transformOrder||[]),'whole-mark rotation from agreeing source-row baselines'],limitations:[...(result.metadata?.limitations||[]),...estimateResult.limitations]}};
}
// A screenshot can contain an already extracted, but oblique, mark. An oval
// is not evidence of a circle: retain both axes and correct only measured shear.
function frameGeometry(data,w,h,options={}){
 if(![w,h].every(n=>Number.isSafeInteger(n)&&n>0)||w*h>4e6||data.length!==w*h*4)return {ok:false,reason:'Invalid or oversized image'};
 let border=0,white=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(data[i+3]!==255)return {ok:false,reason:'Affine screenshot correction requires opaque white substrate'};if(x<2||y<2||x>=w-2||y>=h-2){border++;if(Math.min(data[i],data[i+1],data[i+2])>=245)white++;}}if(white/Math.max(1,border)<.98)return {ok:false,reason:'Affine screenshot correction requires quiet white border'};
 const mask=Uint8Array.from({length:w*h},(_,i)=>data[i*4+3]>150&&Math.min(data[i*4],data[i*4+1],data[i*4+2])<(options.threshold||180)?1:0);
 const parts=E.components(mask,w,h).filter(p=>p.pts.length>=12);if(parts.length<4||parts.length>160)return {ok:false,reason:'Insufficient isolated frame evidence'};
 const x0=Math.min(...parts.map(p=>p.box[0])),x1=Math.max(...parts.map(p=>p.box[2])),y0=Math.min(...parts.map(p=>p.box[1])),y1=Math.max(...parts.map(p=>p.box[3])),bw=x1-x0,bh=y1-y0;
 const arcs=parts.filter(p=>{const a=p.box[2]-p.box[0],b=p.box[3]-p.box[1];return a>bw*(options.fragments ? .15 : .45)&&b>bh*.13&&b<bh*.48&&p.pts.length/(a*b)<(options.fragments ? .16 : .11);});
 if(!arcs.some(p=>p.box[3]<y0+bh*.48)||!arcs.some(p=>p.box[1]>y0+bh*.52))return {ok:false,reason:'No independent upper and lower frame arcs'};
 // Two separate horizontal rules provide an independent front-on axis. A
 // decorative tilted ellipse without that evidence must remain untouched.
 let ruleParts=parts;
 if(options.fragments){
  // Join only short, near-collinear rule fragments separated by small gaps.
  // This is evidence grouping; no source pixel is joined or reconstructed.
  const segments=parts.filter(p=>{const a=p.box[2]-p.box[0],b=p.box[3]-p.box[1];return a>3*b&&b<bh*.035;}).map(p=>({box:p.box.slice()})).sort((a,b)=>a.box[0]-b.box[0]),joined=[];
  for(const p of segments){const b=p.box,q=joined.find(q=>{const a=q.box;return b[0]-a[2]>=0&&b[0]-a[2]<bw*.04&&Math.abs((a[1]+a[3]-b[1]-b[3])/2)<=Math.max(2,bh*.012);});if(q)q.box=[q.box[0],Math.min(q.box[1],b[1]),b[2],Math.max(q.box[3],b[3])];else joined.push(p);}
  ruleParts=joined;
 }
 const rules=ruleParts.filter(p=>{const a=p.box[2]-p.box[0],b=p.box[3]-p.box[1];return a>bw*.15&&a>8*b&&b<bh*.05;});
 let baseline=null;for(let i=0;i<rules.length;i++)for(let j=i+1;j<rules.length;j++){const a=rules[i].box,b=rules[j].box,dx=(b[0]+b[2]-a[0]-a[2])/2,dy=(b[1]+b[3]-a[1]-a[3])/2;if(Math.abs(dx)>bw*.35&&Math.abs(dy/dx)<.025)baseline={slope:dy/dx,boxes:[a,b]};}
 if(!baseline)return {ok:false,reason:'No independent near-level rule pair'};
 const scan=Array.from({length:h},()=>[]);for(const arc of arcs)for(const i of arc.pts)scan[Math.floor(i/w)].push(i%w);
 const points=[];for(let y=0;y<h;y++){const row=scan[y];if(!row.length)continue;const lo=Math.min(...row),hi=Math.max(...row),span=hi-lo;if(span>bw*.25&&span<bw*.78)points.push({x:(lo+hi)/2,y});}
 if(points.length<Math.max(24,bh*.25)||!points.some(p=>p.y<y0+bh*.25)||!points.some(p=>p.y>y0+bh*.75))return {ok:false,reason:'Insufficient bilateral arc coverage'};
 const fit=ps=>{const n=ps.length,mx=ps.reduce((s,p)=>s+p.x,0)/n,my=ps.reduce((s,p)=>s+p.y,0)/n,shear=ps.reduce((s,p)=>s+(p.y-my)*(p.x-mx),0)/ps.reduce((s,p)=>s+(p.y-my)**2,0),residual=Math.sqrt(ps.reduce((s,p)=>s+(p.x-mx-shear*(p.y-my))**2,0)/n);return {mx,my,shear,residual};};
 let fitted=fit(points),retained=points;
 if(options.fragments){
  // Broken outer/inner strokes can disagree on a minority of scanlines.
  // Trim at most 20%, then require both distant arc bands and the original
  // strict residual bound; agreement across intensity thresholds is separate.
  retained=points.slice().sort((a,b)=>Math.abs(a.x-fitted.mx-fitted.shear*(a.y-fitted.my))-Math.abs(b.x-fitted.mx-fitted.shear*(b.y-fitted.my))).slice(0,Math.ceil(points.length*.8));
  if(!retained.some(p=>p.y<y0+bh*.25)||!retained.some(p=>p.y>y0+bh*.75))return {ok:false,reason:'Fragment inliers do not cover both arcs'};
  fitted=fit(retained);
 }
 const {my,shear,residual}=fitted,n=points.length;
 if(residual>Math.max(.9,bw*.004)||Math.abs(shear)>.3)return {ok:false,reason:'Frame is asymmetric or outside bounded affine scope',residual};
 return {ok:true,shear,centerY:my,residual,sampleRows:n,retainedRows:retained.length,baseline,method:'bilateral-frame-affine-rectification',methodVersion:'1',limitations:['Review-only affine rectification from frame symmetry and independent level rules; not recovery of an original master.','Oval proportions retained; no circle assumption, OCR, redrawing or nonlinear letter reconstruction.']};
}
function correctFrame(result){
 if(result.geometry?.applied||result.metadata?.geometry?.applied)return result;
 const geometry=frameGeometry(result.data,result.width,result.height);if(!geometry.ok||Math.abs(geometry.shear)<.025)return {...result,geometry:{...geometry,applied:false}};
 const w=result.width,h=result.height,k=geometry.shear,pad=Math.ceil(Math.abs(k)*h/2)+2,ow=w+2*pad;if(ow*h>4e6)return {...result,geometry:{ok:false,applied:false,reason:'Affine canvas exceeds budget'}};
 // Inverse affine sampling of the complete source, including every small word
 // and symbol. No component is removed or independently repositioned.
 const out=new Uint8ClampedArray(ow*h*4);out.fill(255);
 for(let y=0;y<h;y++)for(let x=0;x<ow;x++){const sx=x-pad+k*(y-h/2),lo=Math.floor(sx),f=sx-lo,j=(y*ow+x)*4;for(let c=0;c<4;c++){const a=lo>=0&&lo<w?result.data[(y*w+lo)*4+c]:255,b=lo+1>=0&&lo+1<w?result.data[(y*w+lo+1)*4+c]:255;out[j+c]=a*(1-f)+b*f;}}
 return {...result,data:out,width:ow,height:h,geometry:{...geometry,applied:true},metadata:{...result.metadata,geometry:{...geometry,applied:true},transformOrder:[...(result.metadata?.transformOrder||[]),'whole-source affine shear rectification'],limitations:[...(result.metadata?.limitations||[]),...geometry.limitations]}};
}
// Photo extractors already supply an alpha matte. White is analysis-only:
// never bake a white rectangle into the output or discard source alpha/color.
function correctPhotoFrame(result){
 if(result.geometry?.applied||result.metadata?.geometry?.applied)return result;
 const {data,width:w,height:h}=result;if(![w,h].every(n=>Number.isSafeInteger(n)&&n>0)||w*h>4e6||data?.length!==w*h*4)return {...result,geometry:{ok:false,applied:false,reason:'Invalid or oversized photo matte'}};
 const analysis=new Uint8ClampedArray(data.length);for(let i=0;i<data.length;i+=4){const a=data[i+3]/255;for(let c=0;c<3;c++)analysis[i+c]=data[i+c]*a+255*(1-a);analysis[i+3]=255;}
 let geometry=frameGeometry(analysis,w,h);if(!geometry.ok){const candidates=[160,180,200].map(threshold=>frameGeometry(analysis,w,h,{threshold,fragments:true})).filter(g=>g.ok);if(candidates.length>=2&&Math.max(...candidates.map(g=>g.shear))-Math.min(...candidates.map(g=>g.shear))<.015){const chosen=candidates.sort((a,b)=>a.residual-b.residual)[0];geometry={...chosen,methodVersion:'2',evidence:'paired arc fragments and collinear rule fragments; threshold consensus',thresholdEstimates:candidates.map(g=>g.shear)};}}if(!geometry.ok||Math.abs(geometry.shear)<.025)return {...result,geometry:{...geometry,applied:false,status:geometry.ok?'already-aligned':'insufficient-evidence'}};
 const k=geometry.shear,pad=Math.ceil(Math.abs(k)*h/2)+2,ow=w+2*pad;if(ow*h>4e6)return {...result,geometry:{ok:false,applied:false,reason:'Affine canvas exceeds budget'}};
 const out=new Uint8ClampedArray(ow*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<ow;x++){const sx=x-pad+k*(y-h/2),lo=Math.floor(sx),f=sx-lo,j=(y*ow+x)*4;let alpha=0,r=0,g=0,b=0;for(let n=0;n<2;n++){const px=lo+n;if(px<0||px>=w)continue;const q=(y*w+px)*4,aw=data[q+3]/255*(n?f:1-f);alpha+=aw;r+=data[q]*aw;g+=data[q+1]*aw;b+=data[q+2]*aw;}if(alpha){out[j]=r/alpha;out[j+1]=g/alpha;out[j+2]=b/alpha;out[j+3]=alpha*255;}}
 const applied={...geometry,applied:true,status:'corrected',alphaPreserved:true,analysisBasis:'temporary white composite of extracted photo matte'};
 return {...result,data:out,width:ow,height:h,geometry:applied,metadata:{...result.metadata,geometry:applied,transformOrder:[...(result.metadata?.transformOrder||result.metadata?.transforms||[]),'whole-source premultiplied-alpha affine shear rectification'],limitations:[...(result.metadata?.limitations||[]),...geometry.limitations]}};
}
// Residual print-plane approximation only after an evidenced carrier transform.
// Independent cap and baseline supports must converge; parallel intentional tilt
// and stem/italic slant are not evidence. No horizontal coordinates are changed.
function correctPrintedPlanes(result,carrier){
 const {data,width:w,height:h}=result;
 if(carrier?.method!=='white-carrier-boundary-planar'||!Array.isArray(carrier.inkRegions)||carrier.inkRegions.length<2)return result;
 const mask=Uint8Array.from({length:w*h},(_,i)=>data[i*4+3]>100?1:0),columns=new Uint32Array(w);for(let i=0;i<mask.length;i++)if(mask[i])columns[i%w]++;
 const spans=[];let start=-1,last=-1;for(let x=0;x<w;x++)if(columns[x]){if(start<0)start=x;else if(x-last>Math.max(20,h*.25)){spans.push([Math.max(0,start-3),Math.min(w,last+4)]);start=x;}last=x;}if(start>=0)spans.push([Math.max(0,start-3),Math.min(w,last+4)]);if(spans.length<2||spans.length>3)return result;
 const fit=points=>{const mx=points.reduce((s,p)=>s+p[0],0)/points.length,my=points.reduce((s,p)=>s+p[1],0)/points.length,den=points.reduce((s,p)=>s+(p[0]-mx)**2,0);if(!den)return null;const a=points.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/den,b=my-a*mx,res=Math.sqrt(points.reduce((s,p)=>s+(p[1]-a*p[0]-b)**2,0)/points.length);return {a,b,res};};
 const plans=[];
 for(const span of spans){
  const estimates=[];
  for(const threshold of [100,150,200]){
   const parts=E.components(Uint8Array.from({length:w*h},(_,i)=>i%w>=span[0]&&i%w<span[1]&&data[i*4+3]>threshold?1:0),w,h).filter(p=>p.pts.length>=12);
   if(!parts.length)break;const gy0=Math.min(...parts.map(p=>p.box[1])),gy1=Math.max(...parts.map(p=>p.box[3])),gh=gy1-gy0;
   const letters=parts.filter(p=>{const bw=p.box[2]-p.box[0],bh=p.box[3]-p.box[1];return bh>gh*.55&&bh<gh*.95&&bw>bh*.12&&bw<bh*1.3&&p.pts.length/(bw*bh)>.12;});
   if(letters.length<5||letters.length>20)break;
   const heights=letters.map(p=>p.box[3]-p.box[1]),height=medianValue(heights);if(Math.max(...heights)/Math.min(...heights)>1.3||span[1]-span[0]<height*3)break;
   const tops=[],bottoms=[];for(const p of letters){const ys=p.pts.map(i=>Math.floor(i/w)).sort((a,b)=>a-b),lo=ys[Math.floor(ys.length*.03)],hi=ys[Math.floor(ys.length*.97)],upper=p.pts.filter(i=>Math.floor(i/w)<=lo),lower=p.pts.filter(i=>Math.floor(i/w)>=hi);tops.push([upper.reduce((s,i)=>s+i%w,0)/upper.length,upper.reduce((s,i)=>s+Math.floor(i/w),0)/upper.length]);bottoms.push([lower.reduce((s,i)=>s+i%w,0)/lower.length,lower.reduce((s,i)=>s+Math.floor(i/w),0)/lower.length]);}
   const top=fit(tops),bottom=fit(bottoms);if(!top||!bottom||Math.max(top.res,bottom.res)>height*.025||Math.max(Math.abs(top.a),Math.abs(bottom.a))>.105||Math.abs(bottom.a-top.a)<.008||Math.abs(bottom.a)<.0175)break;
   estimates.push({top,bottom,n:letters.length,height,gy0,gy1});
  }
  if(estimates.length!==3||['top','bottom'].some(k=>Math.max(...estimates.map(e=>e[k].a))-Math.min(...estimates.map(e=>e[k].a))>.005))continue;
  const p=estimates[1],center=(span[0]+span[1])/2,topY=p.top.a*center+p.top.b,bottomY=p.bottom.a*center+p.bottom.b,targetH=bottomY-topY;
  const projected=[];for(const x of span)for(const y of [p.gy0-2,p.gy1+2])projected.push(topY+(y-(p.top.a*x+p.top.b))*targetH/((p.bottom.a-p.top.a)*x+p.bottom.b-p.top.b));
  if(Math.min(...projected)<1||Math.max(...projected)>h-2)continue;
  plans.push({...p,span,topY,targetH,thresholdAgreement:true});
 }
 if(!plans.length)return result;
 const out=data.slice();for(const p of plans)for(let x=p.span[0];x<p.span[1];x++)for(let y=0;y<h;y++){
  const sy=p.top.a*x+p.top.b+(y-p.topY)*((p.bottom.a-p.top.a)*x+p.bottom.b-p.top.b)/p.targetH,y0=Math.floor(sy),f=sy-y0,j=(y*w+x)*4;let a=0,r=0,g=0,b=0;for(let k=0;k<2;k++){const yy=y0+k;if(yy<0||yy>=h)continue;const q=(yy*w+x)*4,aw=data[q+3]/255*(k?f:1-f);a+=aw;r+=data[q]*aw;g+=data[q+1]*aw;b+=data[q+2]*aw;}out.fill(0,j,j+4);if(a){out[j]=r/a;out[j+1]=g/a;out[j+2]=b/a;out[j+3]=a*255;}}
 return {...result,data:out,printedPlanes:{method:'independent-cap-baseline-photo-rectification',applied:true,groups:plans,limitations:['Residual print-plane approximation from independent cap and baseline supports; not an original master.','Horizontal positions and italic stem slant retained; no OCR, redraw, or curved-surface recovery.']}};
}
function medianValue(values){return values.slice().sort((a,b)=>a-b)[Math.floor(values.length/2)];}

const api={correctPrintedPlanes,estimate,correct,frameGeometry,correctFrame,correctPhotoFrame};if(typeof module!=='undefined')module.exports=api;else root.MarkOrientation=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Review-only localized marking proposals. No OCR, brand recognition, or physical-plane claim. */
(function(root){'use strict';
const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;
const F=typeof module!=='undefined'?require('./photo-fidelity.js'):root.PhotoFidelity;
function propose(data,w,h,sourceW=w,sourceH=h){
 if(![w,h,sourceW,sourceH].every(x=>Number.isSafeInteger(x)&&x>0)||w*h>1e6||data.length!==w*h*4)return [];
 const n=w*h,lum=Float32Array.from({length:n},(_,i)=>(data[i*4]+data[i*4+1]+data[i*4+2])/3),r=Math.max(2,Math.round(Math.max(w,h)/120)),bg=E.filter(E.filter(lum,w,h,r),w,h,r,false);
 const mask=Uint8Array.from(lum,(l,i)=>bg[i]-l>20&&(Math.max(data[i*4],data[i*4+1],data[i*4+2])-Math.min(data[i*4],data[i*4+1],data[i*4+2])>28||l<100)?1:0);
 // Texture-aware substrate evidence only: final mask and lettering use original pixels.
 const smooth=new Float32Array(n);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let sum=0,count=0;for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){sum+=lum[yy*w+xx];count++;}smooth[y*w+x]=sum/count;}
 const surfaceBg=E.filter(E.filter(smooth,w,h,r),w,h,r,false);
 const allParts=E.components(mask,w,h).filter(p=>p.pts.length>=3),denseBlocks=allParts.filter(p=>{const a=p.box[2]-p.box[0],b=p.box[3]-p.box[1];return Math.min(a,b)>20&&Math.max(a,b)/Math.min(a,b)<1.5&&p.pts.length/(a*b)>.3;}),parts=allParts.filter(p=>!denseBlocks.some(q=>p.box[0]>=q.box[0]-2&&p.box[1]>=q.box[1]-2&&p.box[2]<=q.box[2]+2&&p.box[3]<=q.box[3]+2)),clean=new Uint8Array(n);for(const p of parts)for(const i of p.pts)clean[i]=1;
 const groups=[...E.detect(data,w,h).map(p=>({...p,existingDetector:true})),...E.components(E.filter(clean,w,h,r+1),w,h)],out=[];
 for(const group of groups){
  const [x0,y0,x1,y1]=group.box,bw=x1-x0,bh=y1-y0;if(Math.min(bw,bh)<20||Math.max(bw,bh)/Math.min(bw,bh)>5||Math.min(x0,y0,w-x1,h-y1)<r||bw*bh>n*.3)continue;
  const members=parts.filter(p=>p.box[0]>=x0&&p.box[1]>=y0&&p.box[2]<=x1&&p.box[3]<=y1),ink=members.reduce((s,p)=>s+p.pts.length,0);if(members.length<3||ink<60||ink/(bw*bh)<.025||ink/(bw*bh)>.4)continue;
  // Dense matrix-like blocks are not silently treated as branding or removed from a group.
  if(members.some(p=>{const a=p.box[2]-p.box[0],b=p.box[3]-p.box[1];return p.pts.length>ink*.45&&p.pts.length/(a*b)>.4&&Math.max(a,b)/Math.min(a,b)<1.6;}))continue;
  if(denseBlocks.some(p=>Math.max(x0,p.box[0])<Math.min(x1,p.box[2])&&Math.max(y0,p.box[1])<Math.min(y1,p.box[3])))continue;
  let light=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x,j=i*4;if(lum[i]>115&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<65)light++;}if(light/(bw*bh)<.78)continue;
  let border=0,quiet=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(x<x0+2||x>=x1-2||y<y0+2||y>=y1-2){const i=y*w+x,j=i*4;border++;if(lum[i]>115&&surfaceBg[i]-smooth[i]<18&&Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2])<65)quiet++;}
  if(quiet/Math.max(1,border)<.92)continue;
  const box=[Math.floor(x0*sourceW/w),Math.floor(y0*sourceH/h),Math.ceil(x1*sourceW/w),Math.ceil(y1*sourceH/h)];if((box[2]-box[0])*(box[3]-box[1])>4e6)continue;
  if(out.some(p=>{const b=p.box,intersection=Math.max(0,Math.min(b[2],box[2])-Math.max(b[0],box[0]))*Math.max(0,Math.min(b[3],box[3])-Math.max(b[1],box[1]));return intersection/Math.min((b[2]-b[0])*(b[3]-b[1]),(box[2]-box[0])*(box[3]-box[1]))>.8;}))continue;
  out.push({box,sourceWidth:sourceW,sourceHeight:sourceH,method:'light-surface-localized-marking',methodVersion:'1',sourceCoordinates:'browser-decoded',componentCount:members.length,quietBorderRatio:quiet/border,limitations:['Review-only marking proposal, not semantic brand recognition.','No perspective or curved-surface correction; photographed geometry retained.','White-ground preview only; all words and symbols require comparison.']});
 }
 return out;
}
function extractCrop(raw,w,h,candidate){
 if(raw.length!==w*h*4||w!==candidate.box[2]-candidate.box[0]||h!==candidate.box[3]-candidate.box[1]||w*h>4e6)return {ok:false,reason:'ROI mismatch or budget'};
 const result=F.matte(raw,w,h);if(!E.preservesChromaticInk(raw,result.data,w,h))return {ok:false,reason:'Chromatic component loss'};
 let retained=0,boundary=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(result.data[(y*w+x)*4+3]>100){retained++;if(x<2||y<2||x>=w-2||y>=h-2)boundary++;}}
 if(retained<30||retained>w*h*.5||boundary>Math.max(3,retained*.002))return {ok:false,reason:'Empty, overfilled, or clipped marking'};
 return {...result,ok:true,width:w,height:h,metadata:{...candidate,status:'needs-selection',candidates:[candidate],maskBasis:'Source-resolution local substrate/foreground estimate; no redrawn letters',transformOrder:['browser-decode','local-contrast marking proposal','source-resolution ROI','local alpha estimate','review before placement'],limitations:[...candidate.limitations,...result.limitations]}};
}
const api={propose,extractCrop};if(typeof module!=='undefined')module.exports=api;else root.LightSurface=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Refine an already detected colored-carrier proposal at source resolution.
 * Not semantic recognition. The bounded two-ink/carrier model is approximate. */
(function(root){'use strict';
const MAX_ROI_PIXELS=4000000;
function validRGB(a){return Array.isArray(a)&&a.length===3&&a.every(v=>Number.isFinite(v)&&v>=0&&v<=255);}
function validModel(m){return m&&m.modelVersion===1&&Number.isSafeInteger(m.width)&&Number.isSafeInteger(m.height)&&m.width>0&&m.height>0&&m.width*m.height<=1440000&&m.support?.length===m.width*m.height&&validRGB(m.background)&&validRGB(m.ink)&&validRGB(m.whiteInk);}
function plan(detection,sourceWidth,sourceHeight){
 const m=detection?.refinement,b=detection?.box;
 if(!validModel(m)||![sourceWidth,sourceHeight].every(v=>Number.isSafeInteger(v)&&v>0)||!Array.isArray(b)||b.length!==4||!b.every(Number.isFinite)||b[0]<0||b[1]<0||b[2]>m.width||b[3]>m.height||b[2]<=b[0]||b[3]<=b[1])return null;
 const sx=sourceWidth/m.width,sy=sourceHeight/m.height;
 const box=[Math.max(0,Math.floor(b[0]*sx)),Math.max(0,Math.floor(b[1]*sy)),Math.min(sourceWidth,Math.ceil(b[2]*sx)),Math.min(sourceHeight,Math.ceil(b[3]*sy))];
 const width=box[2]-box[0],height=box[3]-box[1];if(width*height>MAX_ROI_PIXELS)return null;
 return{box,width,height,sourceWidth,sourceHeight,analysisWidth:m.width,analysisHeight:m.height};
}
function refine(data,width,height,p,m){
 if(!validModel(m)||!p||![p.sourceWidth,p.sourceHeight,p.width,p.height].every(n=>Number.isSafeInteger(n)&&n>0)||!Array.isArray(p.box)||p.box.length!==4||!p.box.every(Number.isSafeInteger)||p.box[0]<0||p.box[1]<0||p.box[2]>p.sourceWidth||p.box[3]>p.sourceHeight||!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>MAX_ROI_PIXELS||data.length!==width*height*4||p.width!==width||p.height!==height||p.box[2]-p.box[0]!==width||p.box[3]-p.box[1]!==height||p.analysisWidth!==m.width||p.analysisHeight!==m.height)return null;
 const bg=m.background,v=m.ink.map((x,k)=>x-bg[k]),z=m.whiteInk.map((x,k)=>x-bg[k]),aa=v.reduce((s,x)=>s+x*x,0),bb=z.reduce((s,x)=>s+x*x,0),ab=v.reduce((s,x,k)=>s+x*z[k],0),det=aa*bb-ab*ab;if(det<100)return null;
 const out=new Uint8ClampedArray(data.length);let retained=0,residualTotal=0,maxResidual=0,incompatiblePixels=0,boundaryInkPixels=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const ax=Math.min(m.width-1,Math.max(0,Math.floor((p.box[0]+x+.5)*m.width/p.sourceWidth))),ay=Math.min(m.height-1,Math.max(0,Math.floor((p.box[1]+y+.5)*m.height/p.sourceHeight)));
  if(!m.support[ay*m.width+ax])continue;
  const j=(y*width+x)*4;if(!data[j+3])continue;
  let vd=0,zd=0;for(let k=0;k<3;k++){const d=data[j+k]-bg[k];vd+=v[k]*d;zd+=z[k]*d;}
  const c1=Math.max(0,Math.min(1,(bb*vd-ab*zd)/det)),c2=Math.max(0,Math.min(1,(aa*zd-ab*vd)/det)),alpha=Math.min(1,c1+c2);
  if(alpha<.02)continue;
  let residual=0;for(let k=0;k<3;k++){
   // Unmatting estimates edge color; opaque source cores remain exact RGB.
   out[j+k]=alpha>=.995?data[j+k]:Math.max(0,Math.min(255,(data[j+k]-bg[k]*(1-alpha))/alpha));
   residual+=(data[j+k]-(bg[k]+c1*v[k]+c2*z[k]))**2;
  }
  out[j+3]=Math.round(alpha*data[j+3]/255*255);retained++;residual=Math.sqrt(residual);residualTotal+=residual;maxResidual=Math.max(maxResidual,residual);if(alpha>.15&&residual>45)incompatiblePixels++;if(alpha>.25&&(x<2||y<2||x>=width-2||y>=height-2))boundaryInkPixels++;
 }
 if(!retained||incompatiblePixels/retained>.05||boundaryInkPixels>3)return null;
 return{data:out,width,height,background:bg.slice(),box:p.box.slice(),method:'colored-source-resolution-matte',methodVersion:'1',checks:{retainedPixels:retained,meanModelResidual:residualTotal/retained,maxModelResidual:maxResidual,incompatiblePixels,boundaryInkPixels},limitations:['Existing colored-carrier proposal, not semantic brand recognition.','Fine alpha is estimated from original source pixels; edge RGB is estimated by unmatting.','A fixed residual/boundary guard rejects obvious model mismatch or clipped support; it does not verify arbitrary extra ink, glare, white-detail completeness or physical print colors.','Planar perspective and curved packaging are not corrected by this module.'],requiresApproval:true};
}
const api={MAX_ROI_PIXELS,plan,refine};if(typeof module!=='undefined')module.exports=api;else root.ColoredFidelity=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Preview-only safety rectangle; does not claim a manufacturer-certified print profile. */
(function(root){'use strict';
const AREA=Object.freeze({left:280,right:1320,top:210,bottom:640});
function bounds(p){if(!p||![p.width,p.height,p.x,p.y,p.rotation].every(Number.isFinite)||p.width<=0||p.height<=0)return null;const a=p.rotation*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),hx=(p.width*c+p.height*s)/2,hy=(p.width*s+p.height*c)/2;return{left:p.x-hx,right:p.x+hx,top:p.y-hy,bottom:p.y+hy,hx,hy};}
function contains(p,area=AREA){const b=bounds(p),e=1e-7;return !!b&&b.left>=area.left-e&&b.right<=area.right+e&&b.top>=area.top-e&&b.bottom<=area.bottom+e;}
function contain(p,area=AREA){const b=bounds(p);if(!b)return null;const scale=Math.min(1,(area.right-area.left)/(2*b.hx),(area.bottom-area.top)/(2*b.hy)),hx=b.hx*scale,hy=b.hy*scale;return{...p,width:p.width*scale,height:p.height*scale,x:Math.max(area.left+hx,Math.min(area.right-hx,p.x)),y:Math.max(area.top+hy,Math.min(area.bottom-hy,p.y)),scale};}
const api={AREA,bounds,contains,contain};if(typeof module!=='undefined')module.exports=api;else root.LogoPlacement=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Geometry only: never edits source pixels or infers a brand from photographic colors. */
(function(root){'use strict';
function measure(data,width,height,options={}){
 if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||!data||data.length!==width*height*4)throw TypeError('Invalid source pixels');
 const foreground=options.foregroundMask;
 if(foreground&&(!options.maskTrusted||foreground.length!==width*height))throw TypeError('Foreground mask requires explicit trusted provenance and source dimensions');
 let hasTransparency=false;for(let i=3;i<data.length;i+=4)if(data[i]!==255){hasTransparency=true;break;}
 if(options.sourceKind==='photo'||options.sourceKind==='unresolved')return full('unresolved-source');
 if(!foreground&&!hasTransparency)return full('opaque-source-without-foreground-evidence');
 let left=width,top=height,right=0,bottom=0,count=0;
 // No minimum component size, opacity threshold, hue ranking or selected dominant logo.
 // A one-pixel dot/descender or a distant member of a lockup contributes to the union.
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*width+x;if(data[i*4+3]===0||foreground&&!foreground[i])continue;left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x+1);bottom=Math.max(bottom,y+1);count++;}
 if(!count)return {empty:true,width,height,bounds:null,basis:foreground?'trusted-foreground-mask':'source-alpha',count:0};
 return {empty:false,width,height,bounds:{left,top,right,bottom},basis:foreground?'trusted-foreground-mask':'source-alpha',count,maskProvenance:foreground?options.maskProvenance||'caller-supplied':null};
 function full(reason){return {empty:false,width,height,bounds:{left:0,top:0,right:width,bottom:height},basis:'full-source-conservative',reason,count:null};}
}
function plan(measured,area,options={}){
 if(!measured||measured.empty)return null;
 const b=measured.bounds,margin=options.margin??0,rotation=options.rotation??0,size=options.size??100;
 if(!b||![b.left,b.top,b.right,b.bottom,area?.left,area?.top,area?.right,area?.bottom,margin,rotation,size].every(Number.isFinite)||margin<0||size<=0||size>100||b.left<0||b.top<0||b.right>measured.width||b.bottom>measured.height||b.right<=b.left||b.bottom<=b.top)throw TypeError('Invalid artwork geometry');
 const safe={left:area.left+margin,top:area.top+margin,right:area.right-margin,bottom:area.bottom-margin};
 if(safe.right<=safe.left||safe.bottom<=safe.top)throw TypeError('Empty safe print area');
 const anchor=options.anchorBounds||b;if(options.anchorBounds&&!options.anchorTrusted)throw TypeError('Placement anchor requires trusted independent evidence');if(![anchor.left,anchor.top,anchor.right,anchor.bottom].every(Number.isFinite)||anchor.left<b.left||anchor.top<b.top||anchor.right>b.right||anchor.bottom>b.bottom||anchor.right<=anchor.left||anchor.bottom<=anchor.top)throw TypeError('Invalid placement anchor');
 const ax=(anchor.left+anchor.right)/2,ay=(anchor.top+anchor.bottom)/2;
 const width=b.right-b.left,height=b.bottom-b.top,radians=rotation*Math.PI/180,c=Math.abs(Math.cos(radians)),s=Math.abs(Math.sin(radians));
 const cs=Math.cos(radians),sn=Math.sin(radians),corners=[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]].map(([x,y])=>({x:(x-ax)*cs-(y-ay)*sn,y:(x-ax)*sn+(y-ay)*cs}));
 const relative={left:Math.min(...corners.map(p=>p.x)),right:Math.max(...corners.map(p=>p.x)),top:Math.min(...corners.map(p=>p.y)),bottom:Math.max(...corners.map(p=>p.y))};
 // Fit ALL retained pixels, even when an independent anchor ignores faint export noise.
 const scale=Math.min((safe.right-safe.left)/(2*Math.max(-relative.left,relative.right)),(safe.bottom-safe.top)/(2*Math.max(-relative.top,relative.bottom)))*size/100;
 const center={x:(safe.left+safe.right)/2,y:(safe.top+safe.bottom)/2};
 return {sourceRect:{x:b.left,y:b.top,width,height},anchorBounds:anchor,center,rotation,scale,width:width*scale,height:height*scale,rotatedBounds:{left:center.x+relative.left*scale,right:center.x+relative.right*scale,top:center.y+relative.top*scale,bottom:center.y+relative.bottom*scale},safe,basis:measured.basis,
 // Canvas: translate(center); rotate(rotation); drawImage(source,...sourceRect,...drawRect).
 drawRect:{x:(b.left-ax)*scale,y:(b.top-ay)*scale,width:width*scale,height:height*scale},
 // Equivalent full-source transform; no faint source pixels are deleted by anchor choice.
 fullSourceRect:{x:-ax*scale,y:-ay*scale,width:measured.width*scale,height:measured.height*scale}};
}
// Visual balance inside the SAME product safe area: wide wordmarks default to 90%.
// Opaque/unresolved photographs are not treated as extracted logos.
function defaultSize(measured){
 if(!measured||measured.empty||measured.basis==='full-source-conservative')return 100;
 const b=measured.bounds,ratio=(b.right-b.left)/(b.bottom-b.top);
 return ratio>=2.5?90:100;
}
const api={measure,plan,defaultSize};if(typeof module!=='undefined')module.exports=api;else root.VisibleArtwork=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Placement-only flat-raster evidence; never authorizes masks, recolor or ink counts. */
(function(root){'use strict';
const B=typeof module!=='undefined'?require('./background.js'):root.BackgroundAnalysis;
const clamp=v=>Math.max(0,Math.min(1,v));
const quantile=(a,q)=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.floor((b.length-1)*q)];};
function analyzeCoverage(data,width,height){
 if(data.length!==width*height*4||width<4||height<4)throw Error('Invalid pixels');
 const border=[[],[],[]];for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(x<2||y<2||x>=width-2||y>=height-2){const i=(y*width+x)*4;for(let k=0;k<3;k++)border[k].push(data[i+k]);}
 const background=border.map(v=>quantile(v,.5)),bg=background.reduce((a,b)=>a+b)/3;if(bg>80)throw Error('Not a dark flat carrier');
 let flat=0;const bright=[];for(let i=0;i<data.length;i+=4){const lum=(data[i]+data[i+1]+data[i+2])/3;if(Math.hypot(...background.map((v,k)=>v-data[i+k]))<16)flat++;if(lum>bg+32&&Math.max(data[i],data[i+1],data[i+2])-Math.min(data[i],data[i+1],data[i+2])<24)bright.push(lum);}
 if(flat/(width*height)<.65||bright.length<8)throw Error('Not supported: requires mostly flat dark carrier and pale single ink');
 const ink=quantile(bright,.95);if(ink-bg<100)throw Error('Insufficient source contrast');
 const alpha=new Float32Array(width*height);let rejectedChromatic=0;
 for(let p=0;p<alpha.length;p++){const i=p*4,lum=(data[i]+data[i+1]+data[i+2])/3,coverage=(lum-bg)/(ink-bg),a=clamp(coverage),expected=background.map(v=>v+coverage*(ink-v));const residual=Math.hypot(...expected.map((v,k)=>v-data[i+k]));if(residual>24){rejectedChromatic++;continue;}alpha[p]=a*(data[i+3]/255);}
 if(rejectedChromatic/(width*height)>.02)throw Error('Multiple colors or photographic contamination; no single-white-ink claim');
 return {alpha,background,estimatedSourceInk:ink,rejectedChromatic,flatFraction:flat/(width*height)};
}
function topology(alpha,width,height,threshold=.5){const seen=new Uint8Array(alpha.length),components=[];for(let p=0;p<alpha.length;p++){if(seen[p]||alpha[p]<threshold)continue;const queue=[p];seen[p]=1;let minX=width,minY=height,maxX=0,maxY=0;for(let n=0;n<queue.length;n++){const q=queue[n],x=q%width,y=Math.floor(q/width);minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy,j=yy*width+xx;if(xx<0||yy<0||xx>=width||yy>=height||seen[j]||alpha[j]<threshold)continue;seen[j]=1;queue.push(j);}}components.push({pixels:queue.length,box:[minX,minY,maxX+1,maxY+1]});}return components.sort((a,b)=>b.pixels-a.pixels);}
function inspectPlacement(data,width,height,{backgroundAnalysis,flatGraphic}={}){
 const rejected=reason=>({trusted:false,reason,sourceWidth:width,sourceHeight:height});
 if(!backgroundAnalysis||!['color','white'].includes(backgroundAnalysis.kind)||flatGraphic?.flatGraphic!==true)return rejected('No independent flat-carrier evidence');
 if(Math.max(width,height)>512||width<4||height<4||data.length!==width*height*4)return rejected('Outside bounded small-raster scope');
 for(let i=3;i<data.length;i+=4)if(data[i]<250)return rejected('Use native-alpha placement instead');
 const carrier=backgroundAnalysis.rgb;if(!Array.isArray(carrier)||carrier.length!==3)return rejected('Missing carrier RGB');
 const mean=carrier.reduce((a,b)=>a+b)/3;if(mean>80&&mean<175)return rejected('Insufficient carrier polarity');
 const inverse=mean>=175,pixels=inverse?Uint8ClampedArray.from(data,(v,i)=>i%4===3?v:255-v):data;let result;
 try{result=analyzeCoverage(pixels,width,height);}catch(error){return rejected(error.message);}
 // A separate faint solid ink must not disappear from placement evidence just
 // because a brighter family sets the coverage endpoint. Decline instead.
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){const a=result.alpha[y*width+x];if(a<.1||a>=.4)continue;let solid=true;for(let dy=-1;dy<=1&&solid;dy++)for(let dx=-1;dx<=1&&solid;dx++)if(Math.abs(result.alpha[(y+dy)*width+x+dx]-a)>.03)solid=false;if(solid)return rejected('Independent faint solid ink may be omitted');}
 const sets=[.4,.5,.6].map(t=>topology(result.alpha,width,height,t));
 if(!sets[1].length||sets.some(a=>a.length!==sets[1].length))return rejected('Unstable foreground component evidence');
 const bounds=[width,height,0,0];for(const component of sets[1]){bounds[0]=Math.min(bounds[0],component.box[0]);bounds[1]=Math.min(bounds[1],component.box[1]);bounds[2]=Math.max(bounds[2],component.box[2]);bounds[3]=Math.max(bounds[3],component.box[3]);}
 if(bounds[0]===0||bounds[1]===0||bounds[2]===width||bounds[3]===height)return rejected('Foreground touches source frame');
 return {trusted:true,bounds,sourceWidth:width,sourceHeight:height,basis:'flat-carrier-relative half-coverage anchor; all stable components included; placement only',componentCount:sets[1].length,sourcePixelsMustRemainUnchanged:true,sourceFrame:[0,0,width,height],polarity:inverse?'dark-on-light':'pale-on-dark',flatFraction:result.flatFraction};
}
function inspect(data,w,h){if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<4||h<4||Math.max(w,h)>512||!data||data.length!==w*h*4)return {trusted:false,reason:'Outside bounded small-raster scope'};for(let i=3;i<data.length;i+=4)if(data[i]<250)return {trusted:false,reason:'Use native-alpha placement instead'};const e=inspectPlacement(data,w,h,{backgroundAnalysis:B.analyze(data,w,h),flatGraphic:B.inspectFlatGraphic(data,w,h)});return e.trusted?{...e,anchorBounds:{left:e.bounds[0],top:e.bounds[1],right:e.bounds[2],bottom:e.bounds[3]}}:e;}
const api={inspect};if(typeof module!=='undefined')module.exports=api;else root.FlatPlacementEvidence=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Quote-only geometry. Crops transparent canvas margins, never changes package artwork. */
(function(root){'use strict';
function alphaVisibleBounds(rgba,width,height){
 if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<=0||height<=0||!rgba||rgba.length!==width*height*4)throw Error('Teklif görselinin piksel verisi geçerli değil.');
 let left=width,top=height,right=-1,bottom=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const alpha=rgba[(y*width+x)*4+3];if(!Number.isFinite(alpha)||alpha<0||alpha>255)throw Error('Teklif görselinin saydamlık verisi geçerli değil.');if(alpha>8){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}}
 if(right<left)throw Error('Teklif için görünür ambalaj bulunamadı.');
 return {x:left,y:top,width:right-left+1,height:bottom-top+1};
}
function validRect(r){return r&&['x','y','width','height'].every(k=>Number.isFinite(r[k]))&&r.x>=0&&r.y>=0&&r.width>0&&r.height>0;}
function pairPlan(frontBounds,backBounds,allocatedRect,options={}){
 if(!validRect(frontBounds)||!validRect(backBounds)||!validRect(allocatedRect))throw Error('Teklif ön ve arka yüz ölçüleri geçerli değil.');
 const direction=options.direction||'vertical',gap=options.gap===undefined?30:options.gap,maxWidth=options.maxWidth===undefined?1180:options.maxWidth,maxHeight=options.maxHeight===undefined?330:options.maxHeight;
 if(!['vertical','horizontal'].includes(direction)||![gap,maxWidth,maxHeight].every(Number.isFinite)||gap<0||maxWidth<=0||maxHeight<=0)throw Error('Teklif görsel yerleşimi geçerli değil.');
 const r=allocatedRect,pw=direction==='vertical'?r.width:(r.width-gap)/2,ph=direction==='vertical'?(r.height-gap)/2:r.height;
 if(pw<=0||ph<=0)throw Error('Teklif görsellerine ayrılan alan yetersiz.');
 const panels=[0,1].map(i=>({x:r.x+(direction==='horizontal'?i*(pw+gap):0),y:r.y+(direction==='vertical'?i*(ph+gap):0),width:pw,height:ph}));
 const width=Math.min(pw,maxWidth,Math.min(ph,maxHeight)*frontBounds.width/frontBounds.height,Math.min(ph,maxHeight)*backBounds.width/backBounds.height);
 if(!Number.isFinite(width)||width<=0)throw Error('Teklif görselleri bu alana yerleştirilemiyor.');
 const faces=[frontBounds,backBounds].map((b,i)=>{const height=width*b.height/b.width,p=panels[i];return {source:{...b},destination:{x:p.x+(p.width-width)/2,y:p.y+(p.height-height)/2,width,height},panel:p};});
 return {front:faces[0],back:faces[1],commonWidth:width,direction};
}
const api={alphaVisibleBounds,pairPlan};if(typeof module!=='undefined')module.exports=api;else root.QuoteLayout=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Combined front/rear spot-ink estimate. RGB agreement is not physical press separation. */
(function(root){'use strict';
const parse=v=>typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=255)?v.map(Math.round):null;
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])),neutral=c=>Math.max(...c)-Math.min(...c)<18,white=c=>c.every(n=>n===255),sampleWhite=c=>white(c),hex=c=>'#'+c.map(n=>n.toString(16).padStart(2,'0')).join('');
function selectQrInk(colors){
 const failure=reason=>({ok:false,color:null,contrast:null,reason});
 if(!Array.isArray(colors)||colors.some(c=>!parse(c)))return failure('QR için mevcut baskı renkleri doğrulanamadı.');
 const palette=colors.map(parse).filter(c=>!white(c));
 if(!palette.length)return failure('QR için mevcut tasarımda uygun bir baskı rengi bulunmuyor. Yeni renk otomatik eklenmedi.');
 const luminance=c=>c.map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
 const darkest=palette.reduce((a,b)=>luminance(a)<=luminance(b)?a:b),contrast=1.05/(luminance(darkest)+.05);
 if(contrast<4.5)return {ok:false,color:null,contrast,reason:'Mevcut baskı renkleri QR için beyaz zeminde yeterince koyu değil. Yeni renk otomatik eklenmedi; teknik kontrol gerekli.'};
 return {ok:true,color:hex(darkest),contrast,reason:'QR mevcut en koyu baskı rengini kullanır; ekran kontrastı fiziksel baskı okunabilirliği garantisi değildir.'};
}
// Every selected rear text color, including explicit white/knockout, uses the
// same screen-contrast threshold. A failed check never picks a new ink.
function checkTextContrast(color,background){
 const ink=parse(color),ground=parse(background),failure=(reason,contrast=null)=>({ok:false,color:null,contrast,reason});
 if(![ink,ground].every(c=>c&&Array.from(c).every(Number.isFinite)))return failure('Yazı veya ambalaj zemin rengi doğrulanamadı. Renk seçimini kontrol edin.');
 const luminance=c=>c.map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0),a=luminance(ink),b=luminance(ground),contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 if(contrast<4.5)return failure('Bu yazı rengi seçili zeminde yeterince okunaklı değil. Aşağıdaki okunaklı renklerden birini seçin veya ön yüzde zemini kontrol edin. Seçiminiz kendiliğinden değiştirilmedi.',contrast);
 return {ok:true,color:hex(ink),contrast};
}
// Automatic rear text reuses a readable existing ink, never a new fallback plate.
// Explicit user colors are resolved by the caller, outside this selector.
function selectTextInk(colors,background){
 const valid=raw=>{const color=parse(raw);return color&&Array.from(color).every(Number.isFinite)?color:null;};
 const failure=(reason,contrast=null)=>({ok:false,color:null,contrast,reason}),ground=valid(background);
 if(!ground||!Array.isArray(colors)||Array.from(colors).some(c=>!valid(c)))return failure('Arka yazı için mevcut baskı renkleri veya ambalaj zemini doğrulanamadı.');
 const palette=colors.map(parse).filter(c=>!white(c));
 if(!palette.length)return failure('Arka yazı için mevcut bir baskı rengi bulunmuyor. Yeni renk otomatik eklenmedi.');
 const luminance=c=>c.map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0),bg=luminance(ground);
 let selected=null,bestContrast=0;
 for(const color of palette){const light=luminance(color),contrast=(Math.max(light,bg)+.05)/(Math.min(light,bg)+.05);bestContrast=Math.max(bestContrast,contrast);if(contrast>=4.5&&(!selected||light<selected.light))selected={color,light,contrast};}
 if(!selected)return failure('Mevcut baskı renkleri seçili zeminde arka yazı için yeterince okunaklı değil. Yeni renk otomatik eklenmedi; yazı rengini seçin veya zemini kontrol edin.',bestContrast);
 return {ok:true,color:hex(selected.color),contrast:selected.contrast,reason:'Arka yazı, seçili zeminde yeterli ekran kontrastı sağlayan mevcut renklerin en koyusunu kullanır; fiziksel baskı okunabilirliği ayrıca kontrol edilir.'};
}
function estimate(input={}){
 const colors=[],actualInkColors=[],reasons=[],explicit=[],pendingChosen=[],front=input.front,rear=input.rear||{};
 // A verified rendered proposal owns exact ink identities. Do not re-cluster its
 // palette for price only: any new rear/extra/ground ink must stay visible in count.
 const exactPalette=front?.inkIdentity==='verified-rendered-flat-palette'||rear.sponsor?.palette?.inkIdentity==='verified-rendered-flat-palette';
 function add(raw,chosen=false,flush=false){if(chosen&&!flush){pendingChosen.push(raw);return;}let c=parse(raw);if(!c){reasons.push('Geçersiz veya bilinmeyen baskı rengi.');return;}if(chosen?white(c):sampleWhite(c))return;if(actualInkColors.some(p=>distance(p,c)===0)){if(chosen&&!explicit.some(p=>distance(p,c)===0))explicit.push(c.slice());return;}actualInkColors.push(c.slice());
 // Count-only estimate: sampled dark JPEG neutrals may share black; explicitly chosen gray above 40 stays distinct. Actual QR colors were retained above.
 if(!exactPalette&&!chosen&&neutral(c)&&Math.max(...c)<=64)c=[0,0,0];
 const match=colors.find(p=>distance(p,c)<=(exactPalette||chosen?0:24)),differentChosen=chosen&&!explicit.some(p=>distance(p,c)===0)&&explicit.some(p=>distance(p,c)>0&&distance(p,c)<=24);
 if(!match||differentChosen)colors.push(c);if(chosen&&!explicit.some(p=>distance(p,c)===0))explicit.push(c);
 }
 if(!front||!['estimated','none'].includes(front.status)||front.uncertain)reasons.push('Ön yüz baskı renkleri henüz güvenilir biçimde tahmin edilemedi.');
 else if(front.status==='none'){if(front.colors?.length)reasons.push('Ön yüz renk durumu tutarsız.');}
 else if(!Array.isArray(front.colors)||front.colors.length>12||front.colors.some(c=>!parse(c)))reasons.push('Ön yüz renk paleti eksik veya geçersiz.');
 else if(front.monochrome===true&&!exactPalette){const cs=front.colors.map(parse).filter(c=>!sampleWhite(c));if(cs.length){if(cs.every(neutral))add(cs.reduce((a,b)=>a.reduce((s,n)=>s+n,0)<b.reduce((s,n)=>s+n,0)?a:b));else if(cs.every(c=>distance(c,cs[0])<=32))add(cs[0]);else reasons.push('Tek renk iddiası ön yüz renkleriyle uyuşmuyor.');}}
 else front.colors.forEach(c=>add(c));
 if(input.frontTextColor!=null)add(input.frontTextColor,true);
 if(input.background==null)reasons.push('Ambalaj zemin rengi bilinmiyor.');else add(input.background,true);
 if(rear.textColor!=null)add(rear.textColor,rear.textColorFromExisting!==true);
 if(rear.qr!=null&&rear.qr!==false&&rear.qr!==true)reasons.push('QR baskı durumu geçersiz.');
 const s=rear.sponsor;
 if(s&&s.status!=='none'){
 if(s.recolor!=null&&s.status==='estimated')add(s.recolor,true);
 else if(s.palette!==undefined){
  const palette=s.palette;
  if(s.status!=='estimated'||!palette||palette.uncertain!==false||palette.status==='unknown'||!Array.isArray(palette.colors)||palette.colors.length>12||palette.colors.some(c=>!parse(c)))reasons.push('Arka logo baskı renkleri henüz güvenilir biçimde tahmin edilemedi.');
  else palette.colors.forEach(c=>add(c));
 }
 // Compatibility only for older prepared assets without an analyzed pixel palette.
 else if(s.status!=='estimated'||!['native-alpha-trim','uniform-light-carrier-source-pixels'].includes(s.method))reasons.push('Sponsor fotoğrafının baskı rengi ayrımı teknik inceleme gerektiriyor.');
 else if(!Array.isArray(s.inkSamples)||!s.inkSamples.length||s.inkSamples.length>64||s.inkSamples.some(p=>!parse(p.rgb)||!Number.isFinite(p.count)||p.count<=0))reasons.push('Sponsor logosunun renk örnekleri eksik veya geçersiz.');
 else{const samples=s.inkSamples.filter(p=>!sampleWhite(parse(p.rgb))).sort((a,b)=>b.count-a.count),anchor=samples[0]&&parse(samples[0].rgb);if(anchor){if(samples.every(p=>distance(parse(p.rgb),anchor)<=32))add(anchor);else if(s.monochrome===true&&samples.every(p=>neutral(parse(p.rgb))))add(samples.map(p=>parse(p.rgb)).reduce((a,b)=>a.reduce((s,n)=>s+n,0)<b.reduce((s,n)=>s+n,0)?a:b));else reasons.push('Sponsor logosunun çok renkli veya tonlu ayrımı henüz doğrulanmadı.');}}
 }
 // Additional prepared assets contribute palettes, never per-asset plate counts.
 // Preserve every asset's uncertainty even when other logos use known inks.
 if(input.additional!==undefined){
  if(!Array.isArray(input.additional)||input.additional.length>6)reasons.push('Ek logoların renk bilgileri eksik veya geçersiz.');
  else for(const asset of input.additional){
   if(!asset||asset.status!=='estimated'||asset.uncertain===true||(asset.uncertain!==undefined&&typeof asset.uncertain!=='boolean'))reasons.push('Ek logolardan birinin baskı renkleri henüz güvenilir biçimde tahmin edilemedi.');
   else if(!Array.isArray(asset.colors)||asset.colors.length>12||Array.from(asset.colors).some(c=>typeof c!=='string'||!parse(c)))reasons.push('Ek logo renk paleti eksik veya geçersiz.');
   else asset.colors.forEach(c=>add(c));
  }
 }
 // Resolve all sampled artwork before explicit choices so a later near sample
 // cannot swallow an earlier chosen text, ground or sponsor recolor.
 for(const color of pendingChosen)add(color,true,true);
 if(colors.length>6)reasons.push('Birleşik renk tahmini desteklenen otomatik sınırı aşıyor.');
 let qrColor=null;if(rear.qr===true&&!reasons.length){const selection=selectQrInk(actualInkColors);if(selection.ok)qrColor=selection.color;else reasons.push(selection.reason);}
 return {qrColor,inkIdentity:exactPalette?'verified-rendered-flat-palette':null,actualInkColors:actualInkColors.map(hex),status:reasons.length?'unknown':'estimated',count:reasons.length?null:colors.length,colors:colors.map(hex),reason:reasons.length?[...new Set(reasons)].join(' '):exactPalette?'Onaylanan önerinin gerçek renk paleti; ön, arka, ek yazı/logo ve zemin birlikte, aynı renk bir kez, beyaz hariç. Fiziksel klişe ayrımı teknik onay gerektirir.':'Ön ve arka yüz birlikte yaklaşık hesaplandı; ortak renk bir kez, beyaz hariç. Fiziksel klişe ayrımı teknik onay gerektirir.',estimateOnly:true};
}
const api=Object.freeze({estimate,selectQrInk,selectTextInk,checkTextContrast});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CombinedInks=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Delivery location validation only; no price or freight-rate policy.
 * Province names verified 2026-10-30 against Ministry's full 81-province directory:
 * https://www.aile.gov.tr/sgbd/istatistik-sayfalari/il-verileri/
 * Muğla district names verified against official district directorate list:
 * https://mugla.tarimorman.gov.tr/Menu/69/
 * No external lookup occurs in the customer application.
 */
(function(root){'use strict';
const provinces=Object.freeze(['Adana','Adıyaman','Afyonkarahisar','Ağrı','Amasya','Ankara','Antalya','Artvin','Aydın','Balıkesir','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa','Çanakkale','Çankırı','Çorum','Denizli','Diyarbakır','Edirne','Elazığ','Erzincan','Erzurum','Eskişehir','Gaziantep','Giresun','Gümüşhane','Hakkari','Hatay','Isparta','Mersin','İstanbul','İzmir','Kars','Kastamonu','Kayseri','Kırklareli','Kırşehir','Kocaeli','Konya','Kütahya','Malatya','Manisa','Kahramanmaraş','Mardin','Muğla','Muş','Nevşehir','Niğde','Ordu','Rize','Sakarya','Samsun','Siirt','Sinop','Sivas','Tekirdağ','Tokat','Trabzon','Tunceli','Şanlıurfa','Uşak','Van','Yozgat','Zonguldak','Aksaray','Bayburt','Karaman','Kırıkkale','Batman','Şırnak','Bartın','Ardahan','Iğdır','Yalova','Karabük','Kilis','Osmaniye','Düzce']);
const muglaDistricts=Object.freeze(['Bodrum','Dalaman','Datça','Fethiye','Kavaklıdere','Köyceğiz','Marmaris','Menteşe','Milas','Ortaca','Seydikemer','Ula','Yatağan']);
function error(province,district){if(!provinces.includes(province))return ['province','Lütfen teslimat ilinizi seçin.'];if(province==='Muğla'&&!muglaDistricts.includes(district))return ['district','Lütfen Muğla için teslimat ilçenizi seçin.'];return null;}
function label(province,district){return province==='Muğla'&&muglaDistricts.includes(district)?province+' / '+district:provinces.includes(province)?province:'';}
function isBodrum(province,district){return province==='Muğla'&&district==='Bodrum';}
const api=Object.freeze({provinces,muglaDistricts,error,label,isBodrum});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ShippingLocation=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module or Node regression harness. */
/* White, blank catalogue products; prices always come from ProductCatalog. */
(function(root){'use strict';
function validQuantity(q,rules){return Number.isSafeInteger(q)&&q>=rules.unitsPerBox&&q<=rules.maxQuantity&&q%rules.unitsPerBox===0;}
function maxError(rules){return Error('En fazla '+Math.floor(rules.maxQuantity/rules.unitsPerBox).toLocaleString('tr-TR')+' koli seçilebilir.');}
function quantity(cartons,rules){if(Number.isSafeInteger(cartons)&&cartons>Math.floor(rules.maxQuantity/rules.unitsPerBox))throw maxError(rules);if(!Number.isSafeInteger(cartons)||cartons<1)throw Error('En az 1 koli seçin; koli sayısı tam sayı olmalıdır.');return cartons*rules.unitsPerBox;}
function pricing(q,province,district,rules){if(rules.product==='OSHIBORI'){const catalog=typeof module!=='undefined'&&module.exports?require('./product-catalog.js'):root.ProductCatalog;if(!catalog.validRules(rules))throw Error('Güncel TCMB kuru doğrulanmadan fiyat oluşturulamaz.');}if(Number.isFinite(q)&&q>rules.maxQuantity)throw maxError(rules);if(!validQuantity(q,rules))throw Error('En az 1 koli seçin; koli sayısı tam sayı olmalıdır.');const boxes=q/rules.unitsPerBox,base=rules.product==='OSHIBORI'?Math.round(q*rules.whiteUnitKurus):q*rules.whiteUnitKurus,shipping=province==='Muğla'&&district==='Bodrum'?0:boxes*rules.freightPerBoxKurus,subtotal=base+shipping,tax=Math.round(subtotal*rules.vatPercent/100);return{boxes,base,color:0,plate:0,shipping,subtotal,tax,total:subtotal+tax,minimum:rules.unitsPerBox,plateUnknown:false,platePending:false,totalStatus:'estimated-complete',rules,ruleRevision:rules.revision,printMode:'unprinted'};}
const api=Object.freeze({validQuantity,quantity,pricing});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.UnprintedFlow=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Geometric document/UI context guard, not OCR or a screenshot certainty classifier.
 * Multiple filled control-like panels on a light portrait page require source-region selection.
 * No brand name, caption, hue, device, or source coordinate is assumed. */
(function(root){'use strict';
function phoneControls(data,w,h){
 if(!data||data.length!==w*h*4||w<80||h/w<1.5||w*h>400000)return null;
 const dark=(x,y)=>{const i=(y*w+x)*4;return data[i+3]>240&&Math.max(data[i],data[i+1],data[i+2])<85;};
 let home=false;
 for(let y=Math.floor(h*.94);y<h-1&&!home;y++){
  let left=Math.floor(w*.2),right=Math.ceil(w*.8),start=-1;
  for(let x=left;x<right;x++){
   if(dark(x,y)&&start<0)start=x;
   if((!dark(x,y)||x===right-1)&&start>=0){const end=x,length=end-start,center=(start+end)/2;if(length>=w*.22&&length<=w*.55&&Math.abs(center-w/2)<w*.06&&length>4){const pad=Math.max(2,Math.ceil(w*.02));if(y-pad>=0&&y+pad<h&&!dark(Math.floor(center),y-pad)&&!dark(Math.floor(center),y+pad))home=true;}start=-1;}
  }
 }
 // Independent controls in both top corners corroborate the bottom home bar.
 let left=0,right=0,center=0;for(let y=0;y<Math.ceil(Math.min(h*.045,w*.085));y++)for(let x=0;x<w;x++)if(dark(x,y)){if(x<w*.28)left++;else if(x>w*.68)right++;else center++;}
 if(left<w*h*.0004||right<w*h*.0004||center>(left+right)*2)return null;
 // iOS captures may omit the home indicator. Independent green/blue help
 // controls on a light lower page corroborate the status corners instead.
 let green=0,blue=0,gx=0,bx=0,light=0,total=0;
 for(let y=Math.floor(h*.75);y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,r=data[i],g=data[i+1],b=data[i+2];if(data[i+3]<240)continue;total++;if(Math.min(r,g,b)>220)light++;if(x>w*.55&&g>120&&g>r*1.4&&g>b*1.15){green++;gx+=x;}if(x>w*.55&&b>120&&b>r*1.5&&b>g*1.15){blue++;bx+=x;}}
 const help=light/Math.max(1,total)>.6&&green>w*h*.0005&&blue>w*h*.0005&&Math.abs(gx/green-bx/blue)>w*.08;
 if(!home&&!help)return null;
 return {needsSelection:true,evidence:home?'phone-controls-and-home-bar':'phone-status-and-help-controls',reason:'Telefon ekranı marka değildir; marka alanı ayrılmadan tasarıma uygulanamaz.',panels:[]};
}
// Fixed paired footer controls plus independent status marks identify a mobile
// design preview. Use shape and saturation so site theme colors can vary.
function mobilePreviewControls(data,w,h){
 if(h/w<1.7||h/w>2.7)return false;
 let topLeft=0,topRight=0;
 for(let y=0;y<h*.045;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;
  if(Math.max(data[i],data[i+1],data[i+2])>=95)continue;
  if(x<w*.26)topLeft++;
  else if(x>w*.73)topRight++;
 }
 if(Math.min(topLeft,topRight)<w*h*.00025)return false;
 let pairedRows=0;
 for(let y=Math.floor(h*.875);y<h*.97;y++){
  const runs=[];
  let start=-1;
  for(let x=Math.floor(w*.60);x<w;x++){
   const i=(y*w+x)*4, r=data[i],g=data[i+1],b=data[i+2];
   const saturated=x<w-1&&Math.max(r,g,b)-Math.min(r,g,b)>100;
   if(saturated&&start<0)start=x;
   if(!saturated&&start>=0){if(x-start>w*.06&&x-start<w*.15)runs.push([start,x]);start=-1;}
  }
  if(runs.length===2&&runs[1][0]-runs[0][1]>w*.035&&runs[1][1]>w*.91)pairedRows++;
 }
 return pairedRows>h*.028;
}
// Baskı/teknik çizim sayfası: ince, pembe-macenta ölçü çizgileri hem yatay hem dikey eksende uzanır
// (ör. "160 mm" / "140 mm" ölçüleri). Böyle bir sayfanın tamamı logo değildir; marka alanı ayrılmalıdır.
function technicalSheet(data,w,h){
 if(!data||data.length!==w*h*4||w<120||h<120||w*h>400000)return null;
 const mag=new Uint8Array(w*h);let count=0;
 for(let i=0;i<w*h;i++){const j=i*4,r=data[j],g=data[j+1],b=data[j+2];if(data[j+3]>200&&r>150&&b>80&&g<130&&r-g>70&&b-g>25&&r>=b){mag[i]=1;count++;}}
 if(count<w*h*.0005||count>w*h*.04)return null;
 const longestRun=(len,at)=>{let best=0,run=0,gap=0;for(let t=0;t<len;t++){if(at(t)){run+=gap+1;gap=0;best=Math.max(best,run);}else if(run&&gap<2)gap++;else{run=0;gap=0;}}return best;};
 let hRow=-1,vCol=-1;
 for(let y=0;y<h&&hRow<0;y++)if(longestRun(w,x=>mag[y*w+x])>=w*.18){let thick=0;for(let k=y;k<h&&longestRun(w,x=>mag[k*w+x])>=w*.18;k++)thick++;if(thick<=Math.max(2,h*.008))hRow=y;else y+=thick;}
 for(let x=0;x<w&&vCol<0;x++)if(longestRun(h,y=>mag[y*w+x])>=h*.18){let thick=0;for(let k=x;k<w&&longestRun(h,y=>mag[y*w+k])>=h*.18;k++)thick++;if(thick<=Math.max(2,w*.008))vCol=x;else x+=thick;}
 if(hRow<0||vCol<0)return null;
 return {needsSelection:true,evidence:'technical-drawing-dimension-lines',reason:'Bu bir teknik çizim/baskı sayfası. Sayfanın tamamı logo değildir; yalnız marka alanını seçin.',panels:[]};
}
function inspect(data,w,h){
 const controls=phoneControls(data,w,h);if(controls)return controls;
 const sheet=technicalSheet(data,w,h);if(sheet)return sheet;
 if(!data||data.length!==w*h*4||w<80||h<120||h/w<1.2||w*h>400000)return null;
 const mask=new Uint8Array(w*h);let light=0,opaque=0;
 for(let i=0;i<w*h;i++){const j=i*4;if(data[j+3]<245)continue;opaque++;const lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);if(lo>230)light++;if((lo+hi)/2<210)mask[i]=1;}
 if(opaque<w*h*.98||light<w*h*.5)return null;
 if(mobilePreviewControls(data,w,h))return {
  needsSelection:true,evidence:'mobile-preview-controls',
  reason:'Telefon arayüzü görselden güvenle ayrılamadı.',panels:[]
 };
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h),panels=[];
 for(let i=0;i<mask.length;i++){if(!mask[i]||seen[i])continue;let head=0,tail=1,x0=i%w,x1=x0,y0=Math.floor(i/w),y1=y0;queue[0]=i;seen[i]=1;
  while(head<tail){const p=queue[head++],x=p%w,y=Math.floor(p/w);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const n of [x?p-1:-1,x<w-1?p+1:-1,y?p-w:-1,y<h-1?p+w:-1])if(n>=0&&mask[n]&&!seen[n]){seen[n]=1;queue[tail++]=n;}}
  const bw=x1-x0+1,bh=y1-y0+1;if(bw>w*.25&&bh>w*.035&&bh<w*.25&&bw/bh>2.5&&tail/(bw*bh)>.65)panels.push({box:[x0,y0,x1+1,y1+1],density:tail/(bw*bh)});
 }
 if(panels.length<2||!panels.some(p=>p.box[2]-p.box[0]>w*.55))return null;
 return {needsSelection:true,reason:'Ekran veya belge üzerinde birden fazla ayrı alan var. Düğme ve açıklamaları almamak için yalnız ambalajın veya marka grubunun bulunduğu alanı seçin.',evidence:'multiple-filled-panels-on-light-page',panels:panels.map(p=>p.box)};
}
function inspectImage(img,options={}){const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,scale=Math.min(1,600/Math.max(w,h)),make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;}),c=make(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));try{const cx=c.getContext('2d');cx.drawImage(img,0,0,c.width,c.height);return inspect(cx.getImageData(0,0,c.width,c.height).data,c.width,c.height);}finally{c.width=c.height=1;}}
function assertRegion(img,options={}){const result=inspectImage(img,options);if(result){const error=Error(result.reason);error.code='SOURCE_REGION_REQUIRED';error.sourceContext=result;throw error;}}
const api={inspect,inspectImage,assertRegion,phoneControls,technicalSheet};if(typeof module!=='undefined')module.exports=api;else root.SourceContext=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node regression module. */
/* Bounded warm-paper/dark-print photo proposal. Source pixels only; no OCR or brand templates. */
(function(root){'use strict';
const node=typeof module!=='undefined',E=node?require('./ink-extraction.js'):root.LocalInkExtraction,P=node?require('./photo.js'):root.PhotoReference;
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function hull(points){const p=points.slice().sort((a,b)=>a.x-b.x||a.y-b.y),lo=[],hi=[];for(const q of p){while(lo.length>1&&cross(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q);}for(const q of p.slice().reverse()){while(hi.length>1&&cross(hi[hi.length-2],hi[hi.length-1],q)<=0)hi.pop();hi.push(q);}return lo.slice(0,-1).concat(hi.slice(0,-1));}
function quadFor(part,w,h){
 const b=part.box;if(b[0]<3||b[1]<3||b[2]>w-3||b[3]>h-3)return null;
 const edge=[],mask=new Uint8Array(w*h);for(const i of part.pts)mask[i]=1;for(const i of part.pts){const x=i%w,y=Math.floor(i/w);if(!mask[i-1]||!mask[i+1]||!mask[i-w]||!mask[i+w])edge.push({x,y});}
 const boundary=hull(edge),q=boundary.slice();while(q.length>4){let at=-1,best=Infinity;for(let i=0;i<q.length;i++){const area=Math.abs(cross(q[(i+q.length-1)%q.length],q[i],q[(i+1)%q.length]));if(area<best){best=area;at=i;}}q.splice(at,1);}if(q.length!==4)return null;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),lengths=q.map((p,i)=>dist(p,q[(i+1)%4]));let start=lengths[0]+lengths[2]>=lengths[1]+lengths[3]?0:1;
 // Choose the upper long edge, with left-to-right reading-frame direction.
 if((q[start].y+q[(start+1)%4].y)>(q[(start+2)%4].y+q[(start+3)%4].y))start=(start+2)%4;
 let ordered=Array.from({length:4},(_,i)=>q[(start+i)%4]);if(ordered[0].x>ordered[1].x)ordered=[ordered[1],ordered[0],ordered[3],ordered[2]];
 const wide=(dist(ordered[0],ordered[1])+dist(ordered[3],ordered[2]))/2,high=(dist(ordered[0],ordered[3])+dist(ordered[1],ordered[2]))/2,area=Math.abs(ordered.reduce((n,p,i)=>n+p.x*ordered[(i+1)%4].y-p.y*ordered[(i+1)%4].x,0))/2;
 if(wide/high<1.5||wide/high>5||part.pts.length/area<.82||part.pts.length/area>1.12)return null;
 const distance=(p,a,b)=>Math.abs(cross(a,b,p))/dist(a,b),errors=boundary.map(p=>Math.min(...ordered.map((a,i)=>distance(p,a,ordered[(i+1)%4])))).sort((a,b)=>a-b),residual=errors[Math.floor(errors.length*.85)];if(residual>Math.max(2,high*.035))return null;
 if(!P.valid(ordered.map(p=>({x:p.x/w,y:p.y/h}))))return null;return {quad:ordered,boundaryResidual:residual,area,aspect:wide/high};
}
function detect(data,w,h,trace=()=>{}){
 if(data.length!==w*h*4||w*h>1e6)return null;
 // Independent substrate evidence: moderately warm, light paper bounded away
 // from the image edge. Dark marks are holes, never the carrier-selection seed.
 const seed=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,r=data[j],g=data[j+1],b=data[j+2];return data[j+3]>250&&(r+g+b)/3>130&&r>b+12&&r-b<95&&g>=b&&r-g<45?1:0;}),closed=E.filter(E.filter(seed,w,h,3),w,h,3,false),parts=E.components(closed,w,h).filter(p=>p.pts.length>w*h*.035&&p.pts.length<w*h*.7),candidates=[];
 for(const part of parts){const geometry=quadFor(part,w,h);if(geometry)candidates.push({...geometry,box:part.box});}trace({stage:'kraft-carriers',count:candidates.length});return candidates.length===1?candidates[0]:null;
}
function sample(raw,sw,sh,q,w,h){const H=P.homography(q),out=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/(w-1),v=y/(h-1),den=H[6]*u+H[7]*v+1,px=Math.max(0,Math.min(sw-1,(H[0]*u+H[1]*v+H[2])/den)),py=Math.max(0,Math.min(sh-1,(H[3]*u+H[4]*v+H[5])/den)),xx=Math.floor(px),yy=Math.floor(py),x1=Math.min(sw-1,xx+1),y1=Math.min(sh-1,yy+1),fx=px-xx,fy=py-yy;for(let k=0;k<4;k++)out[(y*w+x)*4+k]=raw[(yy*sw+xx)*4+k]*(1-fx)*(1-fy)+raw[(yy*sw+x1)*4+k]*fx*(1-fy)+raw[(y1*sw+xx)*4+k]*(1-fx)*fy+raw[(y1*sw+x1)*4+k]*fx*fy;}return out;}
function extract(raw,w,h,trace=()=>{}){
 const lum=Float32Array.from({length:w*h},(_,i)=>(raw[i*4]+raw[i*4+1]+raw[i*4+2])/3),radius=Math.max(8,Math.round(h*.1)),bg=E.filter(E.filter(lum,w,h,radius),w,h,radius,false),chroma=Float32Array.from(lum,(_,i)=>Math.max(raw[i*4],raw[i*4+1],raw[i*4+2])-Math.min(raw[i*4],raw[i*4+1],raw[i*4+2])),strong=Uint8Array.from(lum,(l,i)=>bg[i]-l>42&&l<145&&chroma[i]<28?1:0),weak=Uint8Array.from(lum,(l,i)=>bg[i]-l>24&&l<165&&chroma[i]<35?1:0),parts=E.components(weak,w,h),kept=[],excluded=[];
 const foreign=Uint8Array.from(lum,(l,i)=>{const x=i%w,y=Math.floor(i/w),j=i*4,r=raw[j],g=raw[j+1],b=raw[j+2];return x>w*.1&&x<w*.9&&y>h*.06&&y<h*.94&&bg[i]-l>20&&chroma[i]>40&&(b>r+8||g>r+8||r-g>45)?1:0;});if(E.components(foreign,w,h).some(p=>p.pts.length>=8)){trace({stage:'kraft-decline',reason:'incompatible-chromatic-mark'});return null;}
 for(const p of parts){const core=p.pts.reduce((n,i)=>n+strong[i],0);if(core<3)continue;const b=p.box,bw=b[2]-b[0],bh=b[3]-b[1];if(b[0]<w*.06||b[2]>w*.94||b[1]<h*.04||b[3]>h*.96){excluded.push(p);continue;}if(p.pts.length>w*h*.09||bw>w*.55&&bh>h*.3)return null;kept.push(p);}
 const count=kept.reduce((n,p)=>n+p.pts.length,0);trace({stage:'kraft-dark-components',count:kept.length,pixels:count,excluded:excluded.map(p=>({box:p.box,pixels:p.pts.length,borderFraction:p.pts.filter(i=>i%w<w*.09||i%w>w*.91||i/w<h*.06||i/w>h*.94).length/p.pts.length}))});if(kept.length<6||count<w*h*.012||count>w*h*.35)return null;
 // Reject substantial off-axis marks rather than silently trimming a logo.
 if(excluded.some(p=>p.pts.length>count*.025&&p.pts.filter(i=>i%w<w*.09||i%w>w*.91||i/w<h*.06||i/w>h*.94).length/p.pts.length<.97))return null;
 const box=[Math.max(0,Math.min(...kept.map(p=>p.box[0]))-5),Math.max(0,Math.min(...kept.map(p=>p.box[1]))-5),Math.min(w,Math.max(...kept.map(p=>p.box[2]))+5),Math.min(h,Math.max(...kept.map(p=>p.box[3]))+5)],out=new Uint8ClampedArray(raw.length);
 for(const p of kept){const tones=p.pts.filter(i=>strong[i]);const ink=[0,1,2].map(k=>median(tones.map(i=>raw[i*4+k])));for(const i of p.pts){const alpha=Math.max(0,Math.min(1,(bg[i]-lum[i])/Math.max(25,bg[i]-(ink[0]+ink[1]+ink[2])/3)));const j=i*4;out.set(ink,j);out[j+3]=Math.round(alpha*255);}}
 return {data:out,box,components:kept.map(p=>({box:p.box,pixels:p.pts.length})),excluded:excluded.map(p=>({box:p.box,pixels:p.pts.length,reason:'Peripheral seam-like mark outside retained carrier body; compare original'}))};
}
async function prepare(image,options={}){
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;}),trace=options.trace||(()=>{}),sw=image.width,sh=image.height;if(!Number.isSafeInteger(sw)||!Number.isSafeInteger(sh)||sw<2||sh<2||sw*sh>4e6)return null;
 const source=make(sw,sh),sx=source.getContext('2d');sx.drawImage(image,0,0);const raw=sx.getImageData(0,0,sw,sh).data,scale=Math.min(1,600/Math.max(sw,sh)),aw=Math.round(sw*scale),ah=Math.round(sh*scale),analysis=sample(raw,sw,sh,[{x:0,y:0},{x:sw-1,y:0},{x:sw-1,y:sh-1},{x:0,y:sh-1}],aw,ah),carrier=detect(analysis,aw,ah,trace);if(!carrier)return null;
 const quad=carrier.quad.map(p=>({x:p.x*(sw-1)/(aw-1),y:p.y*(sh-1)/(ah-1)})),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),w=Math.round((dist(quad[0],quad[1])+dist(quad[3],quad[2]))/2),h=Math.round((dist(quad[0],quad[3])+dist(quad[1],quad[2]))/2);if(w*h>4e6)return null;const rectified=sample(raw,sw,sh,quad,w,h),ink=extract(rectified,w,h,trace);if(!ink)return null;
 const full=make(w,h),cx=full.getContext('2d'),pixels=cx.createImageData(w,h);pixels.data.set(ink.data);cx.putImageData(pixels,0,0);const b=ink.box,out=make(b[2]-b[0],b[3]-b[1]);out.getContext('2d').drawImage(full,b[0],b[1],out.width,out.height,0,0,out.width,out.height);
 const alpha=out.getContext('2d').getImageData(0,0,out.width,out.height).data,bands=[];let active=null;for(let y=0;y<out.height;y++){let n=0;for(let x=0;x<out.width;x++)if(alpha[(y*out.width+x)*4+3]>100)n++;if(n>2){if(!active){active={top:y,bottom:y,pixels:0};bands.push(active);}active.bottom=y;active.pixels+=n;}else active=null;}const rows=bands.filter(r=>r.bottom-r.top>=3),main=rows.slice().sort((a,b)=>b.pixels-a.pixels)[0],halfTurn=!!(main&&(main.top+main.bottom)/2>out.height*.55&&rows.filter(r=>r.bottom<main.top).length>=2);let output=out;if(halfTurn){output=make(out.width,out.height);const ox=output.getContext('2d');ox.translate(out.width,out.height);ox.rotate(Math.PI);ox.drawImage(out,0,0);}
 const box=[Math.floor(Math.min(...quad.map(p=>p.x))),Math.floor(Math.min(...quad.map(p=>p.y))),Math.ceil(Math.max(...quad.map(p=>p.x))),Math.ceil(Math.max(...quad.map(p=>p.y)))];return {canvas:output,background:'#ffffff',processing:{method:'kraft-dark-print-planar',methodVersion:'1',box,sourceQuad:quad,sourceCoordinates:'browser-decoded',retainedRegions:ink.components,excludedRegions:ink.excluded,rectifiedDimensions:{width:w,height:h},groupBox:b,placementProfile:rows.length>=3?'photo-business-block':null,orientation:{halfTurn,method:'dominant-mark-row-with-subordinate-lines',semanticReadingDirectionVerified:false},geometryQuality:{boundaryResidual:carrier.boundaryResidual/scale},maskBasis:'Bounded warm-paper carrier; source-connected dark print against local substrate; no invented glyphs',transforms:['browser-decode','warm-paper carrier evidence','four-corner homography','local-substrate dark-print alpha','all retained source-mark crop','aspect-safe-fit'],limitations:['Review-only photographic proposal, not original artwork or confirmed physical inks.','Kraft paper is treated as source substrate, not automatically as an ink or requested new package color.','Planar approximation cannot repair folds, hidden text or lens distortion.','Compare every word, symbol and small detail with the original before approving.'],requiresApproval:true}};
}
const api={prepare,detect,extract,quadFor};if(node)module.exports=api;else root.KraftPhoto=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Bounded, local preview checks; never OCR, redraw, or certify physical ink. */
(function(root){'use strict';
const VERSION=2,MAX_SIDE=512;
// Compare only registered crops. Whole-image contrast totals can hide a lost
// small word or disconnected mark when a much larger symbol survives.
function lightRegions(source,candidate,ground){
 if(source.width!==candidate.width||source.height!==candidate.height)return null;
 const {width,height}=source,threshold=Math.max(140,(ground[0]+ground[1]+ground[2])/3+55);
 const size=width*height;
 if(size>MAX_SIDE*MAX_SIDE)return null;
 function light(pixels,i){
  const j=i*4,r=pixels[j],g=pixels[j+1],b=pixels[j+2];
  return pixels[j+3]>=128&&(r+g+b)/3>threshold&&Math.max(r,g,b)-Math.min(r,g,b)<55;
 }
 const visited=new Uint8Array(size),queue=new Int32Array(size),regions=[];
 for(let start=0;start<size;start++){
  if(visited[start]||!light(source.data,start))continue;
  let head=0,tail=1,retained=0,x0=width,y0=height,x1=0,y1=0;
  queue[0]=start;visited[start]=1;
  while(head<tail){
   const i=queue[head++],x=i%width,y=Math.floor(i/width);
   x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
   let found=false;
   // One-pixel tolerance accommodates sampling and alpha-edge changes.
   for(let dy=-1;dy<=1&&!found;dy++)for(let dx=-1;dx<=1;dx++){
    const nx=x+dx,ny=y+dy;
    if(nx>=0&&nx<width&&ny>=0&&ny<height&&light(candidate.data,ny*width+nx)){found=true;break;}
   }
   if(found)retained++;
   const neighbors=[y>0?i-width:-1,y+1<height?i+width:-1,x>0?i-1:-1,x+1<width?i+1:-1];
   for(const next of neighbors)if(next>=0&&!visited[next]&&light(source.data,next)){visited[next]=1;queue[tail++]=next;}
  }
  // Single-pixel noise has no independent completeness claim.
  if(tail>=4)regions.push({box:[x0,y0,x1+1,y1+1],pixels:tail,retention:retained/tail});
 }
 return regions;
}
function rgb(value){return /^#[\da-f]{6}$/i.test(value||'')?value.slice(1).match(/../g).map(v=>parseInt(v,16)):null;}
function measure(data,width,height,ground){
 if(!data||data.length!==width*height*4||!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1)throw Error('invalid-quality-pixels');
 let alpha=0,visible=0,light=0,dark=0;const bg=ground||[255,255,255],lum=(bg[0]+bg[1]+bg[2])/3;
 // Exclude only the outer 2% for source/candidate contrast-mass comparison, not visibility.
 let interior=0;for(let y=0;y<height;y++)for(let x=0;x<width;x++){const j=(y*width+x)*4,a=data[j+3]/255,r=data[j],g=data[j+1],b=data[j+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b),l=(r+g+b)/3;alpha+=a;
  if(Math.max(Math.abs(r-bg[0]),Math.abs(g-bg[1]),Math.abs(b-bg[2]))*a>=24)visible+=a;
  if(x>=width*.02&&x<width*.98&&y>=height*.02&&y<height*.98){interior++;if(l>Math.max(140,lum+55)&&hi-lo<55)light+=a;if(l<Math.min(100,lum-55))dark+=a;}
 }
 return {width,height,alphaFraction:alpha/(width*height),visibleFraction:visible/(width*height),visibleAlphaFraction:alpha?visible/alpha:0,lightFraction:light/Math.max(1,interior),darkFraction:dark/Math.max(1,interior)};
}
function assessPixels(candidate,options={}){
 const ground=rgb(options.ground);if(!ground)return {accepted:false,reason:'ground-unverified',evidence:{version:VERSION}};
 const evidence={version:VERSION,scope:'local-source-and-rendered-artwork-preview-only',ground:options.ground,sourceIdentity:options.sourceIdentity||null,limitations:['Not semantic completeness, OCR, physical ink, or print-readiness certification.'],candidate:measure(candidate.data,candidate.width,candidate.height,ground)};
 const reject=reason=>({accepted:false,reason,evidence});
 if(evidence.candidate.alphaFraction<.0001)return reject('empty-candidate');
 if(options.source){evidence.source=measure(options.source.data,options.source.width,options.source.height,ground);evidence.sourceComparison='same-source-crop-contrast-mass';for(const role of ['light','dark']){const key=role+'Fraction',baseline=evidence.source[key];if(baseline>=.01){const retained=evidence.candidate[key]/baseline;evidence[role+'Retention']=retained;if(retained<.45)return reject('source-'+role+'-content-lost');}}}
 if(options.source){
  const regions=lightRegions(options.source,candidate,ground);
  if(regions){
   evidence.lightRegions=regions;
   if(regions.some(region=>region.retention<.45))return reject('source-light-region-lost');
  }
 }
 const output=options.rendered?measure(options.rendered.data,options.rendered.width,options.rendered.height,ground):evidence.candidate;evidence.rendered=output;evidence.outputBasis=options.rendered?'actual-processed-artwork-layer':'candidate-layer';
 if(output.alphaFraction<.0001)return reject('empty-rendered-artwork');
 if(output.visibleAlphaFraction<.35||output.visibleFraction<.0001)return reject('insufficient-ground-contrast');
 // Normalize by alpha, not canvas size: legitimate cropping/resizing must not look like loss.
 if(options.rendered&&evidence.candidate.lightFraction/evidence.candidate.alphaFraction>.35&&output.lightFraction/Math.max(output.alphaFraction,.000001)<.15)return reject('rendered-light-content-lost');
 return {accepted:true,reason:'bounded-preview-checks-passed',evidence};
}
function assess(original,result,options={}){
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;});
 function pixels(image,box){if(!image||!(image.width>0)||!(image.height>0))throw Error('missing-quality-image');const w=box?box[2]-box[0]:image.width,h=box?box[3]-box[1]:image.height,s=Math.min(1,MAX_SIDE/Math.max(w,h)),c=make(Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s))),cx=c.getContext('2d',{willReadFrequently:true});try{if(box)cx.drawImage(image,box[0],box[1],w,h,0,0,c.width,c.height);else cx.drawImage(image,0,0,c.width,c.height);return cx.getImageData(0,0,c.width,c.height);}finally{c.width=c.height=1;}}
 try{
  const candidate=pixels(result?.canvas),ground=options.ground||result.background||'#ffffff',p=result.processing||{},box=p.box;
  // Only compare directly mapped crops. Rectification, selected groups, native content and
  // white-carrier reconstruction cannot claim this pixel correspondence.
  const direct=!result.whiteCarrier&&p.sourceCoordinates==='browser-decoded'&&Array.isArray(box)&&box.length===4&&box.every(Number.isFinite)&&box[0]>=0&&box[1]>=0&&box[2]<=original?.width&&box[3]<=original?.height&&Math.abs(box[2]-box[0]-result.canvas.width)<=1&&Math.abs(box[3]-box[1]-result.canvas.height)<=1;
  const sourceGround=rgb(result.background),colored=sourceGround&&Math.max(...sourceGround)-Math.min(...sourceGround)>=20;
  return assessPixels(candidate,{ground,source:direct&&colored&&ground===result.background?pixels(original,box):null,rendered:options.renderedCanvas?pixels(options.renderedCanvas):null,sourceIdentity:options.sourceIdentity||p.source||null});
 }catch(error){return {accepted:false,reason:'quality-inspection-unavailable',evidence:{version:VERSION,error:String(error?.message||error),sourceIdentity:options.sourceIdentity||result?.processing?.source||null}};}
}
const api={assess,assessPixels,measure};if(typeof module!=='undefined')module.exports=api;else root.PhotoCandidateQuality=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node regression module. */
/* Shared front/rear standard photo extraction. No workflow state or semantic brand guessing. */
(function(root){'use strict';
const node=typeof module!=='undefined',LocalInkExtraction=node?require('./ink-extraction.js'):root.LocalInkExtraction,ColoredFidelity=node?require('./colored-fidelity.js'):root.ColoredFidelity,BackgroundAnalysis=node?require('./background.js'):root.BackgroundAnalysis,PhotoFidelity=node?require('./photo-fidelity.js'):root.PhotoFidelity,MarkOrientation=node?require('./mark-orientation.js'):root.MarkOrientation;
function pixelsFor(context,data,width,height){const pixels=context.createImageData(width,height);pixels.data.set(data);return pixels;}
function hsv(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;let h=0;if(d)h=hi===r?((g-b)/d+6)%6:hi===g?(b-r)/d+2:(r-g)/d+4;return[h/6*256,hi?d/hi:0,hi/255]}
function median(a){a.sort((x,y)=>x-y);return a[Math.floor(a.length/2)]}
async function prepareColoredApprox(im,createCanvas){
const E=LocalInkExtraction;let scale=Math.min(1,600/Math.max(im.width,im.height)),c=createCanvas(Math.round(im.width*scale),Math.round(im.height*scale)),cx=c.getContext('2d');cx.drawImage(im,0,0,c.width,c.height);let d=cx.getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i]<250)return null;let w=c.width,h=c.height,colors=Array.from({length:w*h},(_,i)=>hsv(d[i*4],d[i*4+1],d[i*4+2])),sat=Float32Array.from(colors,c=>c[1]>.4&&c[2]>.25?1:0),closed=E.filter(E.filter(sat,w,h,3),w,h,3,false),ps=E.components(closed,w,h).sort((a,b)=>b.pts.length-a.pts.length),p=ps[0];if(!p||p.pts.length<w*h*.08||p.pts.length>w*h*.8)return null;const border=p.pts.filter(i=>i%w<2||i%w>=w-2||i<w*2||i>=w*(h-2)).length;if(border>Math.max(8,(w+h)*.01))return null;const bw=p.box[2]-p.box[0],bh=p.box[3]-p.box[1];if(Math.max(bw,bh)/Math.min(bw,bh)<1.2||p.pts.length/(bw*bh)<.65)return null;if(ps[1]&&ps[1].pts.length>p.pts.length*.15&&ps[1].pts.length>w*h*.04)throw Error('Multiple colored carriers require a complete unambiguous source');if(im.width*im.height>4000000)throw Error('Recognized colored carrier exceeds source-resolution preview budget');
let support=new Uint8Array(w*h);for(let i of p.pts)support[i]=1;const outside=new Uint8Array(w*h),q=[];function add(i){if(i<0||i>=support.length||support[i]||outside[i])return;outside[i]=1;q.push(i)}for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}for(let k=0;k<q.length;k++){let i=q[k],x=i%w;add(i-w);add(i+w);if(x)add(i-1);if(x<w-1)add(i+1)}for(let i=0;i<support.length;i++)if(!outside[i])support[i]=1;let inner=E.filter(support,w,h,Math.max(1,Math.round(Math.min(bw,bh)*.035)),false),hist=new Uint32Array(256);for(let i=0;i<support.length;i++)if(support[i])hist[Math.floor(colors[i][0])%256]++;let hue=hist.indexOf(Math.max(...hist)),hd=h=>Math.min(Math.abs(h-hue),256-Math.abs(h-hue)),bg=[[],[],[]];for(let i=0;i<inner.length;i++)if(inner[i]&&hd(colors[i][0])<10&&colors[i][1]>.4)for(let k=0;k<3;k++)bg[k].push(d[i*4+k]);if(bg[0].length<100)throw Error('Recognized colored carrier has no reliable local tone estimate');bg=bg.map(median);
// Local carrier tone prevents smooth illumination from masquerading as same-hue print.
const stride=w+1,sums=[0,1,2,3].map(()=>new Float64Array((w+1)*(h+1)));for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let k=0;k<4;k++){const a=(y+1)*stride+x+1;sums[k][a]=(support[y*w+x]?(k===3?1:d[(y*w+x)*4+k]):0)+sums[k][a-1]+sums[k][a-stride]-sums[k][a-stride-1];}
const local=Array.from({length:w*h},(_,i)=>{const x=i%w,y=Math.floor(i/w),radius=Math.max(3,Math.round(Math.min(bw,bh)*.04)),x0=Math.max(0,x-radius),x1=Math.min(w,x+radius+1),y0=Math.max(0,y-radius),y1=Math.min(h,y+radius+1),area=(x1-x0)*(y1-y0);const sum=a=>a[y1*stride+x1]-a[y0*stride+x1]-a[y1*stride+x0]+a[y0*stride+x0],count=sum(sums[3]);return sums.slice(0,3).map(a=>count?sum(a)/count:0);});
const rawCanvas=createCanvas(im.width,im.height),rx=rawCanvas.getContext('2d');rx.drawImage(im,0,0);let raw=rx.getImageData(0,0,im.width,im.height).data,mask=new Uint8Array(im.width*im.height),out=new Uint8ClampedArray(raw.length);for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){let i=y*im.width+x,j=i*4,si=Math.min(h-1,Math.floor(y*h/im.height))*w+Math.min(w-1,Math.floor(x*w/im.width));if(!support[si])continue;let a=hsv(raw[j],raw[j+1],raw[j+2]),lum=(raw[j]+raw[j+1]+raw[j+2])/3;if(hd(a[0])>30&&a[1]>.25||Math.hypot(raw[j]-bg[0],raw[j+1]-bg[1],raw[j+2]-bg[2])>35&&(a[1]<.25||Math.hypot(raw[j]-local[si][0],raw[j+1]-local[si][1],raw[j+2]-local[si][2])>25))mask[i]=1;}
// Original-pixel edge support retains antialias and fine connected subtitle strokes.
const near=E.filter(mask,im.width,im.height,2);for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){const i=y*im.width+x,j=i*4,si=Math.min(h-1,Math.floor(y*h/im.height))*w+Math.min(w-1,Math.floor(x*w/im.width));if(mask[i]||!near[i]||!support[si])continue;const a=hsv(raw[j],raw[j+1],raw[j+2]);if(Math.hypot(raw[j]-bg[0],raw[j+1]-bg[1],raw[j+2]-bg[2])>25)mask[i]=1;}
// Fill only enclosed source-contrasting interiors, never redraw holes or infer missing letters.
const exterior=new Uint8Array(mask.length),queue=[];function visit(i){if(i>=0&&i<mask.length&&!mask[i]&&!exterior[i]){exterior[i]=1;queue.push(i);}}for(let x=0;x<im.width;x++){visit(x);visit((im.height-1)*im.width+x);}for(let y=0;y<im.height;y++){visit(y*im.width);visit(y*im.width+im.width-1);}for(let k=0;k<queue.length;k++){const i=queue[k],x=i%im.width;visit(i-im.width);visit(i+im.width);if(x)visit(i-1);if(x<im.width-1)visit(i+1);}for(let i=0;i<mask.length;i++){const j=i*4;if(!mask[i]&&!exterior[i]&&Math.hypot(raw[j]-bg[0],raw[j+1]-bg[1],raw[j+2]-bg[2])>35)mask[i]=1;}
let parts=E.components(mask,im.width,im.height).filter(p=>p.pts.length>=3),pixels=0;for(let p of parts)for(let i of p.pts){out.set(raw.subarray(i*4,i*4+3),i*4);out[i*4+3]=255;pixels++}if(!parts.length)throw Error('Colored carrier found but complete marking separation is uncertain');let b=[Math.min(...parts.map(p=>p.box[0])),Math.min(...parts.map(p=>p.box[1])),Math.max(...parts.map(p=>p.box[2])),Math.max(...parts.map(p=>p.box[3]))],result=createCanvas(im.width,im.height),px=result.getContext('2d').createImageData(im.width,im.height);px.data.set(out);result.getContext('2d').putImageData(px,0,0);const box=b.map((v,i)=>i<2?Math.max(0,v-3):Math.min(i%2?im.height:im.width,v+3)),cropped=createCanvas(box[2]-box[0],box[3]-box[1]);cropped.getContext('2d').drawImage(result,box[0],box[1],cropped.width,cropped.height,0,0,cropped.width,cropped.height);
return {canvas:cropped,background:BackgroundAnalysis.hex(bg),processing:{method:'bounded-colored-carrier-source-pixels',methodVersion:'1',box,carrierBox:p.box.map((v,i)=>v*(i%2?im.height/h:im.width/w)),sourceCoordinates:'browser-decoded',componentCount:parts.length,preservedRegions:parts.map(group=>({box:group.box,pixels:group.pts.length,interiorPixels:group.pts.filter(i=>inner[Math.min(h-1,Math.floor(Math.floor(i/im.width)*h/im.height))*w+Math.min(w-1,Math.floor((i%im.width)*w/im.width))]).length,reason:'Original contrasting source-pixel group within the same bounded carrier'})),maskBasis:'Bounded colored carrier; all contrasting chromatic, neutral and locally contrasted same-hue groups; source-pixel edge support and enclosed contrasting interiors; no dominant mark selection',transforms:['browser-decode','bounded colored carrier support','all-group original-resolution source pixels','source bounds crop','aspect-safe-fit'],limitations:['Approximate photographic preview, not print artwork','Original RGB retained; background is a photographed estimate','Creases and minor substrate residue may remain','No invented glyphs, OCR reconstruction or palette certification']}};
}

async function prepare(img,options={}){
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;});
 if(!img||!(img.width>0)||!(img.height>0))return null;
 const enclosed=node?require('./enclosed-mark.js'):root.EnclosedMark;
 if(enclosed){const result=await enclosed.prepare(img,{createCanvas:make});if(result)return result;}
 const work=make(1,1),scale=Math.min(1,1200/Math.max(img.width,img.height));work.width=Math.round(img.width*scale);work.height=Math.round(img.height*scale);const wc=work.getContext('2d',{willReadFrequently:true});wc.drawImage(img,0,0,work.width,work.height);const full=wc.getImageData(0,0,work.width,work.height);const colored=LocalInkExtraction.colorExtract(full.data,work.width,work.height);
 if(colored){const plan=ColoredFidelity.plan(colored,img.width,img.height);if(!plan||plan.width*plan.height>4000000)throw Error('Colored carrier source exceeds supported extraction bounds');const roi=make(1,1);roi.width=plan.width;roi.height=plan.height;const rc=roi.getContext('2d');rc.drawImage(img,plan.box[0],plan.box[1],plan.width,plan.height,0,0,plan.width,plan.height);const raw=rc.getImageData(0,0,plan.width,plan.height),refined=ColoredFidelity.refine(raw.data,plan.width,plan.height,plan,colored.refinement);if(!refined){const approximate=await prepareColoredApprox(img,make);if(approximate)return approximate;throw Error('Recognized colored carrier could not be separated');}rc.putImageData(pixelsFor(rc,refined.data,plan.width,plan.height),0,0);return {canvas:roi,background:BackgroundAnalysis.hex(refined.background),processing:{method:refined.method,methodVersion:refined.methodVersion,box:plan.box,maskBasis:'Original-resolution ROI pixels; approximate carrier/ink/white alpha model; coarse support only',transforms:['browser-decode','low-resolution carrier proposal','source-resolution ROI','source-resolution alpha estimation','aspect-safe-fit'],limitations:refined.limitations}};}
 const approximate=await prepareColoredApprox(img,make);if(approximate)return approximate;
 const kraft=node?require('./kraft-photo.js'):root.KraftPhoto;if(kraft){const proposal=await kraft.prepare(img,{createCanvas:make});if(proposal)return proposal;}
 const small=make(1,1),r=Math.min(1,600/Math.max(img.width,img.height));small.width=Math.round(img.width*r);small.height=Math.round(img.height*r);const sc=small.getContext('2d',{willReadFrequently:true});sc.drawImage(img,0,0,small.width,small.height);const analysis=sc.getImageData(0,0,small.width,small.height),candidates=LocalInkExtraction.detect(analysis.data,small.width,small.height);if(!candidates.length||candidates.length>3)return null;
 const inkBox=[Math.min(...candidates.map(c=>c.box[0])),Math.min(...candidates.map(c=>c.box[1])),Math.max(...candidates.map(c=>c.box[2])),Math.max(...candidates.map(c=>c.box[3]))],geometry=PhotoFidelity.carrier(analysis.data,small.width,small.height,inkBox,img.width,img.height);if(!geometry)return null;
 geometry.inkRegions=candidates.map(c=>c.box.map((v,i)=>v*(i%2?img.height/small.height:img.width/small.width)));
 const box=geometry.box;if((box[2]-box[0])*(box[3]-box[1])>4000000)return null;const roi=make(1,1);roi.width=box[2]-box[0];roi.height=box[3]-box[1];const rc=roi.getContext('2d',{willReadFrequently:true});rc.drawImage(img,box[0],box[1],roi.width,roi.height,0,0,roi.width,roi.height);const pixels=rc.getImageData(0,0,roi.width,roi.height),result=MarkOrientation.correctPrintedPlanes(PhotoFidelity.rectifyCrop(pixels.data,roi.width,roi.height,geometry),geometry),out=make(1,1);out.width=result.width;out.height=result.height;out.getContext('2d').putImageData(pixelsFor(out.getContext('2d'),result.data,result.width,result.height),0,0);
 return{whiteCarrier:true,canvas:out,background:'#ffffff',processing:{method:geometry.method,methodVersion:result.printedPlanes?.applied||result.excludedRegions?.length?'2':geometry.methodVersion,box,sourceCoordinates:'browser-decoded',candidates:[{method:geometry.method,methodVersion:geometry.methodVersion,box,sourceCoordinates:'browser-decoded'}],preservedRegions:[{box,reason:'Source-resolution brand group within carrier body, with relative typography geometry retained.'}],excludedRegions:result.excludedRegions||[],maskBasis:'Source-resolution ROI, local foreground/background coverage estimate, premultiplied planar rectification',transformOrder:['browser-decode','low-resolution ink-and-carrier proposal','source-resolution ROI without image-wide downsampling','source-resolution matte','carrier-boundary planar rectification',...(result.excludedRegions?.length?['source-connected exterior residue exclusion','carrier-residue-qualified chromatic matte recovery']:[]),...(result.printedPlanes?.applied?['independent group cap/baseline print-plane approximation']:[]),'proportional mockup placement'],limitations:[...result.limitations,...(result.printedPlanes?.limitations||[])],extractionQuality:result.quality,sourceQuad:geometry.quad,printedPlanes:result.printedPlanes,geometryQuality:{boundaryResidual:geometry.boundaryResidual},status:'needs-selection'}};
}
const api={prepare,prepareColoredApprox};if(node)module.exports=api;else root.StandardPhoto=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Customer-approved automatic quote limit. This never changes the detected ink count. */
(function(root){'use strict';
const MAX_PRINT_INKS=3;
const UNCERTAIN_MESSAGE='Bu görselde baskı renklerini üç renk sınırı içinde güvenle doğrulayamadık. Uygun baskı seçenekleri için WhatsApp’tan yazın veya bizi arayın.';
const CONTACT_MESSAGE='Bu tasarım 3 renkten fazla baskı rengi içeriyor. Size uygun baskı ve fiyat seçenekleri için WhatsApp’tan yazın veya bizi arayın.';
const valid=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c),normalize=c=>c.toLowerCase();
function evaluate(estimate){
 const count=typeof estimate==='number'?estimate:estimate?.count;
 const known=Number.isInteger(count)&&count>=0,blocked=known&&count>MAX_PRINT_INKS;
 if(estimate&&typeof estimate==='object'&&estimate.hasArtwork===true&&(estimate.uncertain===true||estimate.status==='unknown'))return {blocked:true,count:null,detectedCount:Number.isInteger(estimate.detectedCount)?estimate.detectedCount:known?count:null,reason:UNCERTAIN_MESSAGE,status:'contact-required'};
 return {blocked,count:known?count:null,reason:blocked?CONTACT_MESSAGE:known?'':'Baskı rengi sayısı henüz belirlenemedi.',status:blocked?'contact-required':known?'within-limit':'unknown'};
}
function guardCount(count){const result=evaluate(count);if(result.blocked)throw new Error(CONTACT_MESSAGE);return result;}
function permitsTextColor(colors,color){
 if(!Array.isArray(colors)||!valid(color)||colors.some(c=>!valid(c)))return false;
 const palette=new Set(colors.map(normalize).filter(c=>c!=='#ffffff')),chosen=normalize(color);
 if(chosen!=='#ffffff')palette.add(chosen);
 return palette.size<=MAX_PRINT_INKS;
}
const api=Object.freeze({MAX_PRINT_INKS,CONTACT_MESSAGE,UNCERTAIN_MESSAGE,evaluate,guardCount,permitsTextColor});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PrintPolicy=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* One finite presentation of a newly applied logo. Never writes artwork pixels,
 * placement, approval or quote state; the real canvas remains the export source. */
(function(root){'use strict';
const DURATION=1400;
const PHASE_EASING='cubic-bezier(.4,0,.2,1)';
function geometry(plan,x,y,area){
 const d=plan?.drawRect,r=(plan?.rotation||0)*Math.PI/180;
 if(!d||![d.x,d.y,d.width,d.height,x,y,area?.left,area?.right,area?.top,area?.bottom,r].every(Number.isFinite)||d.width<=0||d.height<=0)return null;
 const corners=[[d.x,d.y],[d.x+d.width,d.y],[d.x+d.width,d.y+d.height],[d.x,d.y+d.height]].map(([a,b])=>({x:x+a*Math.cos(r)-b*Math.sin(r),y:y+a*Math.sin(r)+b*Math.cos(r)}));
 const bounds={left:Math.min(...corners.map(p=>p.x)),right:Math.max(...corners.map(p=>p.x)),top:Math.min(...corners.map(p=>p.y)),bottom:Math.max(...corners.map(p=>p.y))};
 if(bounds.left<area.left-1e-6||bounds.right>area.right+1e-6||bounds.top<area.top-1e-6||bounds.bottom>area.bottom+1e-6)return null;
 // Animate around the visible mark's center, not the package or an asymmetric
 // source anchor. Even a largest-fit mark stays wholly inside its safe rectangle.
 const center={x:(bounds.left+bounds.right)/2,y:(bounds.top+bounds.bottom)/2};
 const room=Math.min((center.x-area.left)/(center.x-bounds.left),(area.right-center.x)/(bounds.right-center.x),(center.y-area.top)/(center.y-bounds.top),(area.bottom-center.y)/(bounds.bottom-center.y));
 return {bounds,center,peak:Math.max(1,Math.min(1.035,room))};
}
function displayRect(canvas,rect){
 const scale=Math.min(rect.width/canvas.width,rect.height/canvas.height),width=canvas.width*scale,height=canvas.height*scale;
 return {left:rect.left+(rect.width-width)/2,top:rect.top+(rect.height-height)/2,width,height};
}
function create(doc,media,env=root){
 let queued=null,armed=null,active=null,suspended=false,stopWaiting=null;
 const seen=new Set(),schedule=env.queueMicrotask?.bind(env)|| (fn=>Promise.resolve().then(fn));
 function editing(node){return !!node&&(node.isContentEditable||['TEXTAREA','SELECT'].includes(node.tagName)||node.tagName==='INPUT'&&!['radio','checkbox','color','button','submit','range','file'].includes(node.type));}
 function eligible(canvas){
  if(suspended||media?.matches||doc.hidden||!canvas||canvas.closest?.('[hidden]'))return false;
  if(editing(doc.activeElement))return false;
  for(let p=canvas.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open)return false;
  const rect=canvas.getBoundingClientRect?.();
  return !!rect&&rect.width>0&&rect.height>0&&rect.top+rect.height>0&&rect.top<(env.innerHeight||Infinity);
 }
 function cancel(){
  armed=null;
  const old=active;active=null;
  if(!old)return;
  old.animation.onfinish=old.animation.oncancel=null;
  old.animation.cancel();old.overlay.remove();
  old.canvas.style.opacity=old.opacity;
 }
 function reset(){queued=null;const stop=stopWaiting;stopWaiting=null;stop?.();cancel();}
 function request(event){
  if(!event?.token||typeof event.current!=='function'||typeof event.render!=='function'||seen.has(event.token))return false;
  reset();queued=event;
  // Let the successful apply's synchronous refresh/go(1) finish. Those existing
  // navigation cancellations cannot erase this not-yet-started success response;
  // a different source, actual navigation, reset or hidden tab fails the guard.
  schedule(()=>{
   if(queued!==event)return;seen.add(event.token);
   const ready=settled=>{
    if(queued!==event)return;queued=null;stopWaiting=null;
    if(!settled||!event.current()||!eligible(doc.getElementById('package')))return;
    armed=event;
    try{event.render();}catch{cancel();}finally{armed=null;}
   };
   // A first apply may schedule section focus/smooth scroll for the next frame.
   // Wait for that controller's observed settlement, not an arbitrary delay.
   const journey=env.HijyenLabResponsiveJourney;
   if(journey?.afterNavigation){const stop=journey.afterNavigation(ready);if(queued===event)stopWaiting=stop;}
   else ready(true);
  });
  return true;
 }
 function beforeDraw(){if(active)cancel();}
 function capture({canvas,asset,printed,plan,x,y,area}){
  const event=armed;armed=null;
  if(!event||!event.current()||!eligible(canvas))return false;
  const fit=geometry(plan,x,y,area);if(!fit)return false;
  const rect=displayRect(canvas,canvas.getBoundingClientRect()),overlay=doc.createElement('div'),base=doc.createElement('canvas'),clip=doc.createElement('div'),logo=doc.createElement('canvas');
  if(!logo.animate)return false;
  for(const node of [base,logo]){node.width=canvas.width;node.height=canvas.height;Object.assign(node.style,{position:'absolute',inset:'0',width:'100%',height:'100%',maxWidth:'none',pointerEvents:'none'});}
  Object.assign(overlay.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',pointerEvents:'none',zIndex:'10',overflow:'hidden'});
  overlay.className='logoSettlePreview';overlay.setAttribute('aria-hidden','true');
  Object.assign(clip.style,{position:'absolute',inset:'0',pointerEvents:'none',clipPath:`inset(${(area.top-2)/canvas.height*100}% ${(canvas.width-area.right-2)/canvas.width*100}% ${(canvas.height-area.bottom-2)/canvas.height*100}% ${(area.left-2)/canvas.width*100}%)`});
  logo.style.transformOrigin=`${fit.center.x/canvas.width*100}% ${fit.center.y/canvas.height*100}%`;
  try{base.getContext('2d').drawImage(asset,0,0);logo.getContext('2d').drawImage(printed,0,0);}catch{return false;}
  clip.append(logo);overlay.append(base,clip);doc.body.append(overlay);
  const opacity=canvas.style.opacity;
  // Opacity preserves geometry and hit testing, unlike display/visibility. Input
  // capture cancels this layer before any drag coordinates are interpreted.
  canvas.style.opacity='0';
  let animation;
  // Show the shrink itself, rather than first appearing already small. One
  // deliberate shrink/grow/settle is easier to follow; its peak is still the
  // geometry-capped value and the real computed final placement never changes.
  try{animation=logo.animate([{transform:'scale(1)',offset:0,easing:PHASE_EASING},{transform:'scale(.97)',offset:.28,easing:PHASE_EASING},{transform:`scale(${fit.peak})`,offset:.72,easing:PHASE_EASING},{transform:'scale(1)',offset:1}],{duration:DURATION,easing:'linear',iterations:1});}
  catch{overlay.remove();canvas.style.opacity=opacity;return false;}
  const entry={overlay,canvas,opacity,animation};active=entry;
  const done=()=>{if(active===entry){active=null;overlay.remove();canvas.style.opacity=opacity;}};
  animation.onfinish=done;animation.oncancel=done;
  return true;
 }
 for(const type of ['pointerdown','input','change','keydown','wheel','touchstart'])doc.addEventListener?.(type,reset,{capture:true,passive:true});
 // Programmatic section-heading focus belongs to navigation; editable focus is
 // user work and cancels both pending and visible feedback.
 doc.addEventListener?.('focusin',event=>{if(editing(event.target))reset();},true);
 // Waiting has no fixed overlay yet. The navigation controller owns its scroll;
 // any scroll after capture still removes the fixed layer immediately.
 env.addEventListener?.('scroll',cancel,{capture:true,passive:true});
 for(const type of ['resize','pagehide'])env.addEventListener?.(type,reset,{capture:true,passive:true});
 doc.addEventListener?.('visibilitychange',()=>{if(doc.hidden)reset();});
 media?.addEventListener?.('change',()=>{if(media.matches)reset();});
 return Object.freeze({request,beforeDraw,capture,cancel,reset,suspend(value){suspended=!!value;if(suspended)reset();}});
}
const api={create,geometry,displayRect,DURATION};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.HijyenLabLogoSettle=create(root.document,root.matchMedia?.('(prefers-reduced-motion: reduce)'));
})(typeof window!=='undefined'?window:globalThis);
;
/* Silent, finite presentation responses. Never reads pixels, prices or customer values. */
(function (root) {
  'use strict';
  function create(doc, media) {
    const active = new Map();
    let suspended = false, quoteToken = null, surface = null;
    const cleanups = new Map(), quoteNodes = new Set();
    const get = id => doc.getElementById(id);
    function cancel(node) { const old = active.get(node); if (old) { active.delete(node); old.cancel(); } const cleanup = cleanups.get(node); cleanups.delete(node); cleanup?.(); }
    function cancelAll() { root.HijyenLabLogoSettle?.cancel(); for (const node of [...active.keys()]) cancel(node); if (surface) { surface.remove(); surface = null; } }
    const textField = node => node?.tagName === 'TEXTAREA' || (node?.tagName === 'INPUT' && !['radio','checkbox','color','button','submit','range','file'].includes(node.type));
    function eligible(node) {
      if (!node) return false;
      const editing = textField(doc.activeElement);
      const rect = node.getBoundingClientRect?.();
      const offscreen = rect && (rect.top + rect.height <= 0 || rect.top >= (root.innerHeight || Infinity));
      let closed = false;
      for (let parent = node.parentElement; parent; parent = parent.parentElement) if (parent.tagName === 'DETAILS' && !parent.open) closed = true;
      return !(suspended || media?.matches || doc.hidden || editing || offscreen || closed || node.closest?.('[hidden]') || !node.animate);
    }
    function play(node, frames, duration = 280, cleanup) {
      if (!node) return;
      cancel(node);
      if (!eligible(node)) { cleanup?.(); return; }
      if (cleanup) cleanups.set(node, cleanup);
      const animation = node.animate(frames, { duration, easing: 'cubic-bezier(.2,.7,.2,1)', iterations: 1 });
      active.set(node, animation);
      const done = () => { if (active.get(node) === animation) { active.delete(node); const cleanup = cleanups.get(node); cleanups.delete(node); cleanup?.(); } };
      animation.onfinish = done; animation.oncancel = done;
    }
    const settle = node => play(node, [{ transform: 'translateY(-5px) rotate(-.65deg)', opacity: .9 }, { transform: 'translateY(0) rotate(0)', opacity: 1 }], 340);
    const highlight = node => play(node, [{ boxShadow: '0 0 0 3px #0876e82e' }, { boxShadow: '0 0 0 0px #0876e800' }]);
    function slot(input) {
      if (!input || input.parentElement?.querySelector('.journeyFieldCheck')) return;
      input.parentElement.classList.add('journeyField');
      const check = doc.createElement('span'); check.className = 'journeyFieldCheck'; check.textContent = '✓'; check.setAttribute('aria-hidden', 'true');
      input.parentElement.append(check);
    }
    function lead(input, valid, completed) {
      const check = input?.parentElement?.querySelector('.journeyFieldCheck');
      if (!check) return;
      const was = check.classList.contains('is-valid');
      check.classList.toggle('is-valid', !!valid && !!completed);
      if (!completed || !valid) cancel(check);
      else if (!was) play(check, [{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)' }], 220);
    }
    function reset() {
      cancelAll(); root.HijyenLabLogoSettle?.reset(); hideColorPreview(); quoteToken = null;
      for (const check of doc.querySelectorAll('.journeyFieldCheck.is-valid')) check.classList.remove('is-valid');
    }
    function hideColorPreview() {
      const preview = get('journeyColorPreview');
      if (preview) preview.style.visibility = 'hidden';
    }
    function colorPreview() {
      const panel = get('bgPanel'), source = get('package');
      if (!panel?.open || panel.closest?.('[hidden]') || !source) return null;
      let preview = get('journeyColorPreview');
      if (!preview) {
        preview = doc.createElement('canvas'); preview.id = 'journeyColorPreview'; preview.width = 640; preview.height = 340;
        preview.setAttribute('aria-label', 'Seçili ambalaj renginin güncel önizlemesi');
        get('backgrounds')?.before(preview);
      }
      const ctx = preview.getContext('2d'), scale = Math.min(640 / source.width, 340 / source.height);
      ctx.clearRect(0, 0, 640, 340);
      ctx.drawImage(source, (640 - source.width * scale) / 2, (340 - source.height * scale) / 2, source.width * scale, source.height * scale);
      preview.style.visibility = 'visible'; return preview;
    }
    function beforeBackground() {
      if (surface) cancel(surface);
      if (surface) { surface.remove(); surface = null; }
      const main = get('package'), local = get('journeyColorPreview');
      const mainRect = main?.getBoundingClientRect();
      const mainVisible = mainRect && mainRect.top >= 0 && mainRect.top + mainRect.height <= (root.innerHeight || Infinity);
      const source = !mainVisible && local?.style.visibility === 'visible' ? local : main;
      if (!eligible(source)) return;
      // One bounded bitmap copy per committed color action; no readback or artwork preparation.
      const rect = source.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const copy = doc.createElement('canvas');
      copy.width = source.width; copy.height = source.height;
      copy.setAttribute('aria-hidden', 'true'); copy.className = 'journeySurfaceSweep';
      Object.assign(copy.style, { position: 'fixed', left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px', objectFit: 'contain', pointerEvents: 'none', zIndex: '10' });
      try { copy.getContext('2d').drawImage(source, 0, 0); } catch { return; }
      surface = copy; doc.body.append(copy);
    }
    function background() {
      colorPreview();
      const copy = surface;
      if (!copy) return;
      play(copy, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], 320, () => { copy.remove(); if (surface === copy) surface = null; });
    }
    function composeQuote(data) {
      if (!data?.front) return null;
      const front = get('finalImage');
      if (!front) return null;
      let faces = get('journeyQuoteFaces');
      if (!faces) { faces = doc.createElement('div'); faces.id = 'journeyQuoteFaces'; front.before(faces); faces.append(front); }
      let rear = get('journeyQuoteRear');
      if (!rear) { rear = doc.createElement('img'); rear.id = 'journeyQuoteRear'; rear.alt = 'Onaylanan arka yüz önizlemesi'; faces.append(rear); }
      front.src = data.front; rear.hidden = !data.rear;
      if (data.rear) rear.src = data.rear; else rear.removeAttribute('src');
      faces.classList.toggle('has-rear', !!data.rear);
      let costs = get('journeyQuoteCosts');
      if (!costs) { costs = doc.createElement('div'); costs.id = 'journeyQuoteCosts'; get('finalDetails').before(costs); }
      costs.replaceChildren();
      // One primary offer: real current cost rows, including exactly one total.
      for (const row of data.breakdown?.querySelectorAll('.priceRow') || []) {
        const copy = row.cloneNode(true); copy.removeAttribute('id');
        for (const identified of copy.querySelectorAll('[id]')) identified.removeAttribute('id');
        costs.append(copy);
      }
      let note = get('journeyQuoteNote');
      if (!note) { note = doc.createElement('p'); note.id = 'journeyQuoteNote'; note.className = 'hint'; costs.after(note); }
      note.textContent = data.vat || '';
      let description = get('journeyQuoteDescription');
      if (!description) { description = doc.createElement('p'); description.id = 'journeyQuoteDescription'; description.className = 'hint'; faces.after(description); }
      description.textContent = [...get('finalDetails').children].slice(0, 3).map(row => row.textContent).join(' · ');
      const downloadPreview = get('quoteDownloadPreview');
      if (downloadPreview && !get('journeyQuoteJpeg')) {
        const disclosure = doc.createElement('details'); disclosure.id = 'journeyQuoteJpeg';
        const heading = doc.createElement('summary'); heading.textContent = 'JPG önizlemesini aç';
        downloadPreview.before(disclosure); disclosure.append(heading, downloadPreview);
      }
      const disclosure = get('journeyQuoteJpeg'); if (disclosure) { disclosure.hidden = false; disclosure.open = false; }
      faces.hidden = false; costs.hidden = false; note.hidden = false; description.hidden = false;
      return { front, rear: data.rear ? rear : null, rows: [...costs.children] };
    }
    function quote(token, ready, data) {
      if (!ready || !token) { for (const node of quoteNodes) cancel(node); quoteNodes.clear(); cancel(get('quoteImage')); cancel(get('finalDetails')); for (const id of ['journeyQuoteFaces','journeyQuoteCosts','journeyQuoteNote','journeyQuoteDescription','journeyQuoteJpeg']) { const node = get(id); if (node) node.hidden = true; } const costs = get('journeyQuoteCosts'); if (costs) costs.replaceChildren(); const rear = get('journeyQuoteRear'); if (rear) { rear.hidden = true; rear.removeAttribute('src'); } return; }
      if (token === quoteToken) return;
      quoteToken = token;
      const composition = composeQuote(data);
      if (composition) {
        for (const node of [composition.front, composition.rear, ...composition.rows]) if (node) quoteNodes.add(node);
        play(composition.front, [{ transform: 'translateX(-12px) rotate(-1deg)' }, { transform: 'translateX(0) rotate(0)' }], 340);
        play(composition.rear, [{ transform: 'translateX(12px) rotate(1deg)' }, { transform: 'translateX(0) rotate(0)' }], 340);
        composition.rows.forEach((row, index) => play(row, [{ transform: 'translateX(' + (index % 2 ? 8 : -8) + 'px)', opacity: .7 }, { transform: 'translateX(0)', opacity: 1 }], 260 + Math.min(index, 5) * 20));
        return;
      }
      play(get('quoteImage'), [{ opacity: .65, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], 360);
      play(get('finalDetails'), [{ opacity: .65 }, { opacity: 1 }], 300);
    }
    for (const event of ['pointerdown', 'pointermove']) get('package')?.addEventListener?.(event, e => { if (event === 'pointermove' && !e?.buttons) return; cancelAll(); hideColorPreview(); }, true);
    get('bgPanel')?.addEventListener?.('toggle', () => { if (get('bgPanel').open) colorPreview(); else hideColorPreview(); });
    // Cancellation only: no values, validation, artwork or layout reads on typing.
    for (const event of ['focusin', 'input']) doc.addEventListener?.(event, e => { if (textField(e.target)) cancelAll(); }, true);
    root.addEventListener?.('pagehide', cancelAll);
    // Only the fixed-position color copy is invalid during scrolling. DOM-attached
    // finite feedback follows its target and should survive navigation's own scroll.
    root.addEventListener?.('scroll', () => { if (surface) { cancel(surface); surface?.remove(); surface = null; } }, { capture: true, passive: true });
    root.addEventListener?.('resize', cancelAll);
    doc.addEventListener?.('visibilitychange', () => { if (doc.hidden) cancelAll(); });
    media?.addEventListener?.('change', () => { if (media.matches) cancelAll(); });
    return Object.freeze({
      product() { highlight(get('productSelect')); settle(get('package')); },
      logo(event) { if (!suspended) root.HijyenLabLogoSettle?.request(event); },
      beforeBackground, background, colorPreview, hideColorPreview,
      front() { highlight(get('rearTitle')); },
      rear() { if (!get('rearEditor')?.contains(doc.activeElement)) settle(get('rearBlankImage')); },
      fragrance(node) { settle(node?.querySelector('.fragranceIcon')); highlight(node); },
      slot, lead, quote, reset, cancelAll,
      suspend(value) { suspended = !!value; root.HijyenLabLogoSettle?.suspend(suspended); if (suspended) reset(); }
    });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { create };
  else root.HijyenLabJourneyMotion = create(root.document, root.matchMedia?.('(prefers-reduced-motion: reduce)'));
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Local business-policy hints only. No network, OCR, legal verdict or production approval. */
(function(root){'use strict';
const POLICY_VERSION='content-policy-local-v2';
const STATES=Object.freeze(['clear_local','blocked','review_needed','not_checked','service_unavailable']);
// Deliberately small, high-specificity seed phrases. Not a complete language dictionary.
const PHRASES=Object.freeze(['siktir git','orospu çocuğu','fuck you','motherfucker','son of a bitch','fick dich','hurensohn','va te faire foutre','hijo de puta','vaffanculo','сука блядь','иди нахуй','ابن القحبة']);
function normalize(value){return String(value||'').normalize('NFKC').toLowerCase().replace(/\u0130/g,'i').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').replace(/i\u0307/g,'i').replace(/\s+/gu,' ').trim();}
function letters(value){return normalize(value).replace(/[^\p{L}\p{N}]/gu,'');}
const exact=new Set(PHRASES.map(letters));
// Paired quotation marks are a context signal, not approval. Keep them before
// the compact comparison, which otherwise erases the distinction from abuse.
const QUOTE_PAIRS=Object.freeze([['"','"'],["'","'"],['“','”'],['‘','’'],['«','»'],['‹','›'],['„','“'],['「','」'],['『','』']]);
function isWholeQuotation(value){
 const quoted=value.replace(/[.!?…]+$/u,'').trim();
 return QUOTE_PAIRS.some(([open,close])=>quoted.startsWith(open)&&quoted.endsWith(close)&&quoted.length>open.length+close.length);
}
function result(state,reason,field){return {state,reason,field:field||null,policyVersion:POLICY_VERSION,legalApproval:false,serverApproval:false};}
function checkText(value,field){
 if(typeof value!=='string')return result('not_checked','missing_text',field);
 const normalized=normalize(value);
 if(!normalized)return result('clear_local','no_local_match',field);
 // Entire-field comparison avoids Scunthorpe/brand substring false positives.
 // Separator/zero-width obfuscation of an otherwise exact phrase is covered.
 if(exact.has(letters(normalized)))return isWholeQuotation(normalized)?result('review_needed','quotation_context_required',field):result('blocked','explicit_abuse_phrase',field);
 // Longer contexts may quote, condemn, or report abuse. Never auto-convict them.
 for(const phrase of PHRASES){const p=normalize(phrase),at=normalized.indexOf(p);if(at>=0){const before=normalized.slice(0,at),after=normalized.slice(at+p.length);if((!before||!/[\p{L}\p{N}]$/u.test(before))&&(!after||! /^[\p{L}\p{N}]/u.test(after)))return result('review_needed','context_required',field);}}
 return result('clear_local','no_local_match',field);
}
function assess(input){
 if(!input||typeof input!=='object')return result('not_checked','missing_input');
 const fields=input.fields&&typeof input.fields==='object'?input.fields:{};
 let pending=null;
 for(const [name,value] of Object.entries(fields)){const checked=checkText(value,name);if(checked.state==='blocked')return checked;if(checked.state==='review_needed')pending=checked;}
 if(pending)return pending;
 // Image presence/poor OCR is NOT unsafe, nor a reason to interrupt preview.
 if(input.hasImages||input.hasQr)return result('not_checked',input.hasImages?'image_context_unconfigured':'link_context_unconfigured');
 return result('clear_local','no_local_match');
}
function assessPayload(payload){
 const fields={};
 function collect(value,path){if(typeof value==='string')fields[path]=value;else if(value&&typeof value==='object')for(const [key,item] of Object.entries(value))collect(item,path?path+'.'+key:key);}
 collect(payload,'');return assess({fields});
}
function message(check,stage='preview'){
 if(check?.state==='blocked')return 'Bu ifade içerik kurallarımıza uygun değil. Lütfen metni düzenleyin; diğer seçimleriniz korunur.';
 if(check?.state==='review_needed')return stage==='preview'?'':'İfadenin bağlamı yerel kontrolde belirlenemedi. Bu bir ret kararı değildir; tasarımınızı düzenlemeye devam edebilirsiniz. Henüz gönderim yapılmadı.';
 if(stage==='preview')return '';
 return 'İçerik kontrolü henüz tamamlanmadı. Tasarımınızı düzenlemeye devam edebilirsiniz; şu anda gönderim yapılmadı.';
}
const api=Object.freeze({POLICY_VERSION,STATES,normalize,checkText,assess,assessPayload,message});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HijyenContentSafety=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Bounded package-layout evidence, not a general scene/brand recognizer.
 * A colored rectangle alone is NEVER package evidence. Require an independent
 * sealed-packet silhouette and a second matching layout/packet region.
 * Read-only pixels; no masking, recoloring, or generated brand details. */
/* eslint-disable @typescript-eslint/no-require-imports -- Shared browser/CommonJS pure pixel module, exercised directly by Node regression tests. */
(function(root){'use strict';
const B=typeof module!=='undefined'&&module.exports?require('./background.js'):root.BackgroundAnalysis;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const median=a=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.floor(b.length/2)];};
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function foregroundBounds(data,w,h,detection){
 if(!data||data.length!==w*h*4||w<32||h<32||w*h>160000||detection?.kind!=='color'||!/^#[a-f0-9]{6}$/i.test(detection.color||''))return null;
 const rgb=[1,3,5].map(i=>parseInt(detection.color.slice(i,i+2),16));let left=w,top=h,right=0,bottom=0,count=0;
 // Intentionally low threshold: include faint solid details, white holes and
 // antialias fringes. Noise can make this decline; it must never justify deleting
 // pixels. The full original raster remains the drawn source, not this box.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(data[i+3]<250)return null;if(distance([data[i],data[i+1],data[i+2]],rgb)>8){left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);count++;}}
 if(count<12||count>w*h*.35||left<2||top<2||right>w-2||bottom>h-2||right-left<4||bottom-top<4)return null;
 return {left:Math.max(0,left-2),top:Math.max(0,top-2),right:Math.min(w,right+2),bottom:Math.min(h,bottom+2)};
}
function canonicalGroundPalette(data,w,h,estimate,background){
 // One physical role can acquire a one-channel difference between an edge
 // median and a JPEG/core cluster centroid. Alias ONLY that independently
 // supported exterior role; never change pixels, force a count, or merge inks.
 if(!estimate||estimate.uncertain!==false||estimate.method!=='accepted-artwork-core-palette'||estimate.contentEvidence?.content!=='flat-colors'||!Array.isArray(estimate.colors)||estimate.count!==estimate.colors.length||!/^#[a-f0-9]{6}$/i.test(background||'')||!data||data.length!==w*h*4||!Number.isInteger(w)||!Number.isInteger(h)||w<32||h<32||w*h>4000000)return estimate;
 const parse=c=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c)?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null,ground=parse(background),palette=estimate.colors.map(parse);if(palette.some(c=>!c)||Math.min(...ground)>230)return estimate;
 const near=palette.map((c,i)=>({i,delta:distance(c,ground)})).filter(v=>v.delta<=32);if(near.length!==1||near[0].delta===0||near[0].delta>4)return estimate;
 const scale=Math.min(1,320/Math.max(w,h)),sw=Math.round(w*scale),sh=Math.round(h*scale),sample=new Uint8ClampedArray(sw*sh*4);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const sx=Math.min(w-1,Math.floor((x+.5)*w/sw)),sy=Math.min(h-1,Math.floor((y+.5)*h/sh));sample.set(data.subarray((sy*w+sx)*4,(sy*w+sx)*4+4),(y*sw+x)*4);}
 const detection=B.analyze(sample,sw,sh);if(detection.kind!=='color'||detection.maskAllowed===false||detection.confidence<.985||detection.connected<.65||distance(detection.rgb,ground)>4)return estimate;
 const selected=near[0].i,colors=estimate.colors.slice();colors[selected]=background.toLowerCase();
 return {...estimate,colors,sampledColors:estimate.colors.slice(),groundRole:{basis:'source-connected-exterior-core-identity',sampledColor:estimate.colors[selected],canonicalColor:background.toLowerCase(),maxRGBDelta:4,preserveSourcePixels:true,physicalInksConfirmed:false}};
}
// An appearance recommendation, NOT evidence of the original package. The
// normal front-appearance approval and an alternative local-panel view remain
// authoritative. Only an opaque, flat, edge-to-edge field is eligible.
function nativeProposal(data,w,h,detection){
 // Halkayla bölünmüş rozet dış zemini "bağlı zemin" oranını düşürür; yalnız bu doğrulanmış durumda oran şartı aranmaz.
 const badgeCandidate=data&&data.length===w*h*4&&detection?.kind==='color'&&detection.connected<.65&&root.FrameTrim?.badgeGround?root.FrameTrim.badgeGround(data,w,h):null;
 if(!data||data.length!==w*h*4||w<32||h<32||w*h>160000||detection?.kind!=='color'||detection.maskAllowed===false||(detection.connected<.65&&!badgeCandidate)||!/^#[a-f0-9]{6}$/i.test(detection.color||''))return null;
 const flat=B.inspectFlatGraphic(data,w,h);if(!flat.flatGraphic)return null;
 const rgb=[1,3,5].map(i=>parseInt(detection.color.slice(i,i+2),16));let edge=0,matched=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(data[i+3]<250)return null;if(x<2||y<2||x>=w-2||y>=h-2){edge++;if(distance([data[i],data[i+1],data[i+2]],rgb)<=24)matched++;}}
 const strict=detection.confidence>=.97&&matched/edge>=.985;
 let groundEvidence=null;
 let smoothLightMark=false;
 if(!strict&&Math.min(w,h)>=64&&!B.inspectSurface(data,w,h,detection).photoLike){
  let edgeTotal=0,edgeNear=0,foreground=0,lightMark=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4,c=[data[i],data[i+1],data[i+2]],gap=distance(c,rgb);
   if(x<3||y<3||x>=w-3||y>=h-3){edgeTotal++;if(gap<=40)edgeNear++;}
   if(gap>48){foreground++;if(Math.min(...c)>220&&Math.max(...c)-Math.min(...c)<18)lightMark++;}
  }
  // Bounded digital light-on-color appearance proposal. No photographic
  // surface, frame, competing dark marks or arbitrary edge hue is promoted.
  smoothLightMark=edgeNear/Math.max(1,edgeTotal)>=.97&&foreground>=24&&lightMark/foreground>=.98&&foreground/(w*h)<.3;
 }
 // Yuvarlak rozet düz renkli kare zeminin ortasında: kenara bağlı zemin rozeti tamamen çevreler (frame-trim.js).
 // Ambalaj zemini olarak bu renk önerilir; rozet özgün renkleriyle korunur.
 let badgeGround=false;
 if(!strict&&!smoothLightMark&&root.FrameTrim?.badgeGround){const badge=badgeCandidate||root.FrameTrim.badgeGround(data,w,h);if(badge&&distance([1,3,5].map(i=>parseInt(badge.color.slice(i,i+2),16)),rgb)<=24){badgeGround=true;groundEvidence={basis:'badge-exterior-ground',badgeBox:badge.box};}}
 if(!strict&&!smoothLightMark&&!badgeGround){
  // A separate bounded path for tiny native artwork, NOT a relaxed global
  // border threshold. Recompute evidence from this frame (not caller metadata).
  const measured=B.analyze(data,w,h);
  if(Math.min(w,h)>=64||w*h>32000||measured.reason!=='coherent-small-flat-ground'||measured.color!==detection.color||measured.connected<.65)return null;
  const sides=[[],[],[],[]],insets=[[],[],[],[]];
  const match=(x,y)=>{const i=(y*w+x)*4;return distance([data[i],data[i+1],data[i+2]],rgb)<=24?1:0;};
  for(let x=0;x<w;x++){sides[0].push(match(x,0),match(x,1));sides[2].push(match(x,h-1),match(x,h-2));insets[0].push(match(x,2));insets[2].push(match(x,h-3));}
  for(let y=0;y<h;y++){sides[1].push(match(w-1,y),match(w-2,y));sides[3].push(match(0,y),match(1,y));insets[1].push(match(w-3,y));insets[3].push(match(2,y));}
  const fraction=a=>a.reduce((sum,v)=>sum+v,0)/a.length,coverage=sides.map(fraction),failed=coverage.map((v,i)=>v<.985?i:-1).filter(i=>i>=0);
  if(failed.length!==1||fraction(insets[failed[0]])<.985)return null;
  groundEvidence={basis:'coherent-small-flat-thin-boundary',boundarySide:['top','right','bottom','left'][failed[0]],maxBoundaryWidth:2,sideCoverage:coverage,insetCoverage:fraction(insets[failed[0]]),sourceLimited:true};
 }
 return {basis:'native-fullbleed-appearance-proposal',...(groundEvidence?{groundEvidence}: {}),...(smoothLightMark?{groundEvidence:{basis:'smooth-digital-field-with-light-mark'},appearanceOnly:true}:{}),color:detection.color.toLowerCase(),fullBleed:true,flatGraphic:true,opaque:true,sourceGroundVerified:false,preserveSourcePixels:true,width:w,height:h,foregroundBounds:foregroundBounds(data,w,h,detection)};
}
function detect(data,w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<100||h<100||w*h>640*640||!data||data.length!==w*h*4)return null;
 const bins=new Map();let opaque=0;
 for(let i=0;i<w*h;i++){const j=i*4;if(data[j+3]<245)continue;opaque++;const rgb=[data[j],data[j+1],data[j+2]];if(Math.min(...rgb)>230)continue;const key=rgb.map(v=>Math.floor(v/24)).join(',');if(!bins.has(key))bins.set(key,{n:0,sum:[0,0,0]});const b=bins.get(key);b.n++;rgb.forEach((v,k)=>b.sum[k]+=v);}
 if(opaque<w*h*.98)return null;
 const colors=[];for(const b of [...bins.values()].sort((a,b)=>b.n-a.n)){if(b.n<w*h*.015)break;const rgb=b.sum.map(v=>v/b.n);if(!colors.some(c=>distance(c,rgb)<36))colors.push(rgb);if(colors.length===10)break;}
 const candidates=[];
 for(const color of colors){
  const mask=new Uint8Array(w*h),seen=new Uint8Array(w*h),queue=new Int32Array(w*h),regions=[];
  for(let i=0;i<w*h;i++){const j=i*4;if(data[j+3]>=245&&distance([data[j],data[j+1],data[j+2]],color)<=32)mask[i]=1;}
  for(let seed=0;seed<mask.length;seed++){
   if(!mask[seed]||seen[seed])continue;let head=0,tail=0,x0=w,y0=h,x1=0,y1=0;queue[tail++]=seed;seen[seed]=1;
   while(head<tail){const p=queue[head++],x=p%w,y=Math.floor(p/w);x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1);for(const q of [y?p-w:-1,y<h-1?p+w:-1,x?p-1:-1,x<w-1?p+1:-1])if(q>=0&&mask[q]&&!seen[q]){seen[q]=1;queue[tail++]=q;}}
   const bw=x1-x0,bh=y1-y0,area=bw*bh;if(tail<w*h*.025||bw<30||bh<20||tail/area<.65||x0<2||y0<2||x1>w-2||y1>h-2)continue;
   const top=new Int32Array(bw).fill(h),bottom=new Int32Array(bw).fill(-1),rgb=[[],[],[]];
   for(let k=0;k<tail;k++){const p=queue[k],x=p%w-x0,y=Math.floor(p/w);top[x]=Math.min(top[x],y);bottom[x]=Math.max(bottom[x],y);if(k%7===0)for(let c=0;c<3;c++)rgb[c].push(data[p*4+c]);}
   const segment=(a,from,to)=>Array.from(a).slice(Math.floor(bw*from),Math.max(Math.floor(bw*from)+1,Math.ceil(bw*to)));
   const t=median(segment(top,.3,.7)),b=median(segment(bottom,.3,.7));
   const ends=[[.005,.06],[.94,.995]].map(([l,r])=>({top:median(segment(top,l,r)),bottom:median(segment(bottom,l,r))}));
   const packet=bw/bh>=1.5&&bw/bh<=5&&ends.every(e=>t-e.top>=bh*.025&&e.bottom-b>=bh*.025&&t-e.top<bh*.24&&e.bottom-b<bh*.24);
   const rectangle=tail/area>.85&&median(Array.from(top).map(y=>Math.abs(y-y0)))<=2&&median(Array.from(bottom).map(y=>Math.abs(y-(y1-1))))<=2;
   regions.push({box:[x0,y0,x1,y1],area,coverage:tail/area,packet,rectangle,rgb:rgb.map(median)});
  }
  const packets=regions.filter(r=>r.packet);if(!packets.length)continue;
  for(const packet of packets){const corroboration=regions.filter(r=>r!==packet&&(r.packet||r.rectangle)&&r.area>=packet.area*.45&&r.area<=packet.area*5&&distance(r.rgb,packet.rgb)<=24);if(corroboration.length)candidates.push({packet,corroboration});}
 }
 if(!candidates.length)return null;
 // Different package colors on one proof are genuinely ambiguous.
 if(candidates.some(c=>distance(c.packet.rgb,candidates[0].packet.rgb)>24))return null;
 const best=candidates.sort((a,b)=>b.packet.area-a.packet.area)[0];
 return {scope:'package',basis:'detected-product-layout',color:hex(best.packet.rgb),verifiedGeometry:true,confidence:'bounded-layout',width:w,height:h,carrierBoxes:[best.packet.box,...best.corroboration.filter(r=>r.packet).map(r=>r.box)],corroboratingRegions:best.corroboration.map(r=>({box:r.box,kind:r.packet?'sealed-packet':'flat-layout',color:hex(r.rgb)})),preserveSourcePixels:true};
}
function prepareTechnicalProof(image,createCanvas){
 if(!image||!Number.isInteger(image.width)||!Number.isInteger(image.height)||image.width*image.height>4000000)return null;
 const scale=Math.min(1,640/Math.max(image.width,image.height)),scan=createCanvas(Math.round(image.width*scale),Math.round(image.height*scale)),sc=scan.getContext('2d');sc.drawImage(image,0,0,scan.width,scan.height);
 const sourcePixels=sc.getImageData(0,0,scan.width,scan.height).data,evidence=detect(sourcePixels,scan.width,scan.height);
 // The flat layout is independent document evidence. Two objects in a scene
 // alone are not permission to select one or paste photographic surroundings.
 if(!evidence||!evidence.corroboratingRegions.some(r=>r.kind==='flat-layout'))return null;
 const candidates=[];let uncertain=false;
 for(const carrier of evidence.carrierBoxes){
  const cw=carrier[2]-carrier[0],ch=carrier[3]-carrier[1];
  // Interior straight body only: exclude seals and exterior gray page/shadow.
  // Never infer missing marks beyond the body or silently clip touching ink.
  const box=[carrier[0]+cw*.08,carrier[1]+ch*.15,carrier[2]-cw*.08,carrier[3]-ch*.15].map((v,i)=>Math.round(v*(i%2?image.height/scan.height:image.width/scan.width)));
  // Verify that the chosen straight body does not leave other markings on the
  // seals/shoulders. The enclosing field determines silhouette interior; gray
  // document exterior is excluded, but contrasting interior marks are retained.
  const ground=[1,3,5].map(i=>parseInt(evidence.color.slice(i,i+2),16)),scanBox=box.map((v,i)=>v*(i%2?scan.height/image.height:scan.width/image.width));let outsideMarks=0;
  for(let x=carrier[0]+2;x<carrier[2]-2;x++){let top=-1,bottom=-1;for(let y=carrier[1];y<carrier[3];y++){const i=(y*scan.width+x)*4;if(distance([sourcePixels[i],sourcePixels[i+1],sourcePixels[i+2]],ground)<=24){if(top<0)top=y;bottom=y;}}if(top<0)continue;for(let y=top+2;y<bottom-1;y++){if(x>=scanBox[0]&&x<scanBox[2]&&y>=scanBox[1]&&y<scanBox[3])continue;const i=(y*scan.width+x)*4;if(distance([sourcePixels[i],sourcePixels[i+1],sourcePixels[i+2]],ground)>24)outsideMarks++;}}
  if(outsideMarks>4){uncertain=true;continue;}
  const out=createCanvas(box[2]-box[0],box[3]-box[1]),oc=out.getContext('2d');oc.drawImage(image,box[0],box[1],out.width,out.height,0,0,out.width,out.height);
  const ratio=Math.min(1,320/Math.max(out.width,out.height)),small=createCanvas(Math.round(out.width*ratio),Math.round(out.height*ratio)),c=small.getContext('2d');c.drawImage(out,0,0,small.width,small.height);const data=c.getImageData(0,0,small.width,small.height).data,detection=B.analyze(data,small.width,small.height);
  if(detection.kind!=='color'||detection.confidence<.97||detection.connected<.65||distance(detection.rgb,[1,3,5].map(i=>parseInt(evidence.color.slice(i,i+2),16)))>24){uncertain=true;continue;}
  let contrast=0;for(let i=0;i<data.length;i+=4)if(distance([data[i],data[i+1],data[i+2]],detection.rgb)>24)contrast++;
  if(contrast<12)continue; // genuinely blank reverse face, not a design choice
  const bounds=foregroundBounds(data,small.width,small.height,detection);
  if(!bounds||!B.inspectFlatGraphic(data,small.width,small.height).flatGraphic){uncertain=true;continue;}
  candidates.push({canvas:out,box,background:detection.color,carrierBox:carrier.map((v,i)=>v*(i%2?image.height/scan.height:image.width/scan.width)),foregroundBounds:bounds,foregroundFrame:{width:small.width,height:small.height}});
 }
 if(uncertain||candidates.length!==1)return {needsSelection:true,basis:'technical-proof-competing-or-uncertain-marked-faces',candidates:candidates.map(({box,background})=>({box,background})),evidence};
 const result=candidates[0];return {...result,evidence,processing:{method:'technical-proof-single-marked-packet-body',methodVersion:'1',box:result.box,carrierBox:result.carrierBox,sourceCoordinates:'browser-decoded',preserveSourcePixels:true,automaticSelectionBasis:'Only one independently bounded packet body has retained flat markings; blank reverse excluded.',appearanceApprovalRequired:true,limitations:['Bounded technical-proof layout, not semantic business-name recognition.','Original packet-body pixels retained; compare all business markings before appearance approval.']}};
}
const api=Object.freeze({detect,nativeProposal,foregroundBounds,prepareTechnicalProof,canonicalGroundPalette});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SourcePackageGround=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Original local canvas compositions. No AI, network, uploaded source, price rules or font downloads. */
(function(root){'use strict';
const VERSION='logo-design-v1',METHOD='locally-created-logo-artwork',MAX_TEXT=120,MAX_WISH=180;
const PRODUCTS=Object.freeze(['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI']);
const STYLES=Object.freeze([{id:'name',label:'İsim ön planda'},{id:'symbol',label:'Simgeyle birlikte'},{id:'badge',label:'Çerçeveli görünüm'}].map(Object.freeze));
const COLORS=Object.freeze([{value:'#102f59',label:'Lacivert'},{value:'#245b47',label:'Yeşil'},{value:'#800d2e',label:'Bordo'},{value:'#111111',label:'Siyah'},{value:'#ad5424',label:'Karamel'},{value:'#68418c',label:'Mor'}].map(Object.freeze));
const SECTORS=Object.freeze([{id:'',label:'Siz önerin'},{id:'icecream',label:'Dondurma / tatlı'},{id:'cafe',label:'Kafe / kahve'},{id:'food',label:'Yemek / restoran'},{id:'beauty',label:'Bakım / güzellik'},{id:'other',label:'Diğer / kişisel'}].map(Object.freeze));
const KEYS=['version','name','sector','colors','wish','style','variation','productId'];
function validate(v){
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length!==KEYS.length||Object.keys(v).some(k=>!KEYS.includes(k))||v.version!==VERSION||typeof v.name!=='string'||v.name.length>MAX_TEXT||/[\u0000-\u001f\u007f]/.test(v.name)||typeof v.wish!=='string'||v.wish.length>MAX_WISH||/[\u0000-\u001f\u007f]/.test(v.wish)||!SECTORS.some(s=>s.id===v.sector)||!STYLES.some(s=>s.id===v.style)||!PRODUCTS.includes(v.productId)||!Number.isSafeInteger(v.variation)||v.variation<0||v.variation>9999||!Array.isArray(v.colors)||v.colors.length>2||new Set(v.colors).size!==v.colors.length||v.colors.some(c=>!COLORS.some(p=>p.value===c)))throw Error('Tasarım bilgisi geçersiz.');
 return {version:VERSION,name:v.name,sector:v.sector,colors:[...v.colors],wish:v.wish,style:v.style,variation:v.variation,productId:v.productId};
}
function descriptor({name='',sector='',colors=[],wish='',style='name',variation=0,productId}={}){return validate({version:VERSION,name,sector,colors,wish,style,variation,productId});}
function colorsFor(v){const d=validate(v);return d.colors.length?[...d.colors]:['#102f59'];}
function wishHint(v){
 const d=validate(v),w=d.wish.toLocaleLowerCase('tr-TR');
 if(/sadece yazı|yalnız yazı|simgesiz/.test(w))return {symbol:'none',matched:true,message:'“Yalnız yazı” isteğine uygun, simgesiz hazır düzenler gösteriliyor.'};
 if(d.sector)return {symbol:d.sector,matched:false,message:d.wish?'Kısa isteğiniz korunur; bu yerel öneriler seçtiğiniz sektörün hazır şekillerini kullanır.':''};
 for(const [pattern,symbol]of [[/dondurma|külah|tatlı/,'icecream'],[/kahve|kafe|fincan/,'cafe'],[/yemek|restoran|lokanta/,'food'],[/çiçek|güzellik|bakım/,'beauty']])if(pattern.test(w))return {symbol,matched:true,message:'İsteğinizdeki sözcükle eşleşen hazır simge kullanılıyor.'};
 return {symbol:'other',matched:false,message:d.wish?'İsteğiniz korunur; her isteği yorumlayan yapay zekâ değildir. Aşağıda hazır düzenlerden öneriler gösterilir.':''};
}
function linesFor(text,width,measure,font){const lines=[];let remaining=text;while(remaining.length){if(measure(remaining,font)<=width){lines.push(remaining);break;}let cut=-1;for(let i=1;i<remaining.length;i++)if(remaining[i]===' '&&remaining.slice(0,i).trim()&&measure(remaining.slice(0,i),font)<=width)cut=i;if(cut<0)return null;lines.push(remaining.slice(0,cut));remaining=remaining.slice(cut+1);if(lines.length>=3)return null;}return lines;}
function layout(value,area,measure){
 const d=validate(value);if(!d.name.trim())return {ok:false,error:'Ambalajın üzerine yazılacak ismi girin.'};
 const aw=(area.right-area.left)*.86,ah=(area.bottom-area.top)*.78;if(!(aw>0&&ah>0)||typeof measure!=='function')throw Error('Tasarım alanı kullanılamıyor.');
 const mode=d.style,variant=d.variation%3,colors=colorsFor(d),symbol=wishHint(d).symbol;
 // Different spatial compositions; neither name spelling nor case is changed.
 for(let size=100;size>=42;size-=2){
  const font=`${mode==='name'?700:600} ${size}px ${mode==='badge'?'Georgia, serif':'Arial, sans-serif'}`;
  const icon=mode==='symbol'&&symbol!=='none'?size*1.9:0,gap=icon?size*.5:0,pad=mode==='badge'?size*.55:0;
  const available=aw-icon-gap-pad*2,lines=linesFor(d.name,available,measure,font);if(!lines)continue;
  const widths=lines.map(t=>measure(t,font)),tw=Math.max(...widths),th=lines.length*size*1.3;
  const width=tw+icon+gap+pad*2,height=Math.max(th,icon)+pad*2+(mode==='name'?size*.35:0);
  if(width>aw||height>ah)continue;
  return {ok:true,descriptor:d,style:mode,variant,symbol,colors,font,size,lines,widths,textWidth:tw,textHeight:th,icon,gap,pad,width,height,x:(area.left+area.right)/2,y:(area.top+area.bottom)/2,sourceText:d.name};
 }
 return {ok:false,error:'Bu isim bu alanda küçük kalıyor. İsterseniz daha kısa yazın veya başka görünümü seçin.'};
}
function circle(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
function polygon(c,points){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
// These geometric symbols are authored here, not fetched or copied from an icon set.
function drawSymbol(c,s,x,y,n,variant){
 c.save();c.translate(x,y);c.scale(n*.88,n*.88);
 if(s==='icecream'){polygon(c,[[-.30,.04],[.30,.04],[0,.48]]);circle(c,0,-.18,.29);if(variant===1){circle(c,-.17,-.13,.18);circle(c,.17,-.13,.18);}if(variant===2){c.fillRect(-.31,.02,.62,.07);}}
 else if(s==='cafe'){c.beginPath();c.moveTo(-.34,-.15);c.lineTo(.23,-.15);c.lineTo(.17,.29);c.quadraticCurveTo(-.04,.42,-.28,.29);c.closePath();c.fill();c.lineWidth=.065;c.beginPath();c.arc(.22,.04,.18,-Math.PI/2,Math.PI/2);c.stroke();c.fillRect(-.36,.40,.65,.05);if(variant!==1){c.fillRect(-.17,-.42,.04,.16);c.fillRect(.04,-.38,.04,.12);}}
 else if(s==='food'){c.lineWidth=.07;c.beginPath();c.arc(0,0,.30,0,Math.PI*2);c.stroke();c.fillRect(-.47,-.36,.055,.80);for(let i=0;i<3;i++)c.fillRect(-.53+i*.065,-.39,.035,.21);c.fillRect(.40,-.37,.06,.81);if(variant===2)circle(c,0,0,.07);}
 else if(s==='beauty'){const petals=variant===1?4:5;for(let i=0;i<petals;i++){const a=i*Math.PI*2/petals-Math.PI/2;circle(c,Math.cos(a)*.22,Math.sin(a)*.22,.17);}circle(c,0,0,.15);}
 else {if(variant===0)polygon(c,[[0,-.44],[.37,0],[0,.44],[-.37,0]]);else if(variant===1){circle(c,-.14,0,.23);circle(c,.20,0,.12);}else{polygon(c,[[-.4,.3],[0,-.4],[.4,.3]]);}}
 c.restore();
}
function paint(ctx,p,x=p.x,y=p.y){
 if(!p.ok)return;ctx.save();ctx.font=p.font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=p.colors[0];ctx.strokeStyle=p.colors[0];
 const accent=p.colors[1]||p.colors[0],reversed=p.style==='symbol'&&p.variant===1;
 const textX=p.style==='symbol'?(x+(reversed?-1:1)*(p.icon+p.gap)/2):x;
 const textY=p.style==='name'?y-p.size*.175:y;
 for(const [i,line]of p.lines.entries())ctx.fillText(line,textX,textY+(i-(p.lines.length-1)/2)*p.size*1.3);
 ctx.fillStyle=accent;ctx.strokeStyle=accent;
 if(p.style==='name'){
  const yy=y+p.height/2-p.size*.10,w=p.variant===0?p.textWidth*.42:p.variant===1?p.textWidth*.76:p.textWidth*.25;
  if(p.variant===2){circle(ctx,x-w*.65,yy,p.size*.045);circle(ctx,x,yy,p.size*.045);circle(ctx,x+w*.65,yy,p.size*.045);}else ctx.fillRect(x-w/2,yy-p.size*.025,w,p.size*.05);
 }else if(p.style==='symbol'&&p.icon){const iconX=x+(reversed?1:-1)*(p.textWidth+p.gap)/2;drawSymbol(ctx,p.symbol,iconX,y,p.icon,p.variant);}
 else if(p.style==='badge'){
  // Open corner frames/side brackets leave clear space around all letters.
  const left=x-p.width/2,right=x+p.width/2,top=y-p.height/2,bottom=y+p.height/2,l=p.size*.38,t=p.size*.045;
  if(p.variant===0){for(const xx of [left,right-t]){ctx.fillRect(xx,top,t,p.height);ctx.fillRect(xx===left?left:right-l,top,l,t);ctx.fillRect(xx===left?left:right-l,bottom-t,l,t);}}
  else if(p.variant===1){ctx.fillRect(left,top,p.width,t);ctx.fillRect(left,bottom-t,p.width,t);for(const xx of [left,right-t]){ctx.fillRect(xx,top,t,l);ctx.fillRect(xx,bottom-l,t,l);}}
  else {for(const xx of [left+p.size*.07,right-p.size*.07]){circle(ctx,xx,y,p.size*.07);}ctx.fillRect(x-p.textWidth*.25,top,p.textWidth*.5,t);ctx.fillRect(x-p.textWidth*.25,bottom-t,p.textWidth*.5,t);}
 }
 ctx.restore();
}
// Canonicalize only renderer-owned masks, never imported or arbitrary artwork.
// Browser source-over math can round RGB when same-ink antialiased paths overlap.
// Alpha is the geometric coverage; the selected recipe, not rounded mask RGB,
// supplies each ink identity. Different ink masks must remain disjoint.
function rasterize(ctx,plan,x,y,createCanvas){
 if(!plan?.ok||typeof createCanvas!=='function'||!ctx?.canvas||!Array.isArray(plan.colors)||plan.colors.length<1||plan.colors.length>2||new Set(plan.colors).size!==plan.colors.length||plan.colors.some(c=>!COLORS.some(v=>v.value===c)))throw Error('Logo görünümü hazırlanamadı.');
 const width=ctx.canvas.width,height=ctx.canvas.height;if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>2500000||!Number.isFinite(x)||!Number.isFinite(y))throw Error('Logo görünümü boyutu geçersiz.');
 const output=ctx.createImageData(width,height);
 for(const ink of plan.colors){
  const mask=createCanvas(width,height);mask.width=width;mask.height=height;const mc=mask.getContext('2d',{willReadFrequently:true});
  paint(mc,{...plan,colors:plan.colors.map(c=>c===ink?'#ffffff':'rgba(0,0,0,0)')},x,y);
  const coverage=mc.getImageData(0,0,width,height).data,rgb=[1,3,5].map(i=>parseInt(ink.slice(i,i+2),16));
  for(let i=0;i<coverage.length;i+=4){const alpha=coverage[i+3];if(!alpha)continue;if(output.data[i+3])throw Error('Renk alanları çakıştı. Başka bir görünüm seçin.');output.data[i]=rgb[0];output.data[i+1]=rgb[1];output.data[i+2]=rgb[2];output.data[i+3]=alpha;}
  mask.width=mask.height=1;
 }
 ctx.putImageData(output,0,0);return ctx.canvas;
}
function raster(plan,createCanvas){const c=createCanvas(Math.ceil(plan.width+plan.size),Math.ceil(plan.height+plan.size));c.width=Math.ceil(plan.width+plan.size);c.height=Math.ceil(plan.height+plan.size);return rasterize(c.getContext('2d'),plan,c.width/2,c.height/2,createCanvas);}
function palette(data,width,height,expectedColors){
 if(!data||!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>2500000||data.length!==width*height*4||!Array.isArray(expectedColors)||expectedColors.length<1||expectedColors.length>2||new Set(expectedColors).size!==expectedColors.length||expectedColors.some(c=>!COLORS.some(p=>p.value===c)))return null;
 const found=new Set();for(let i=0;i<data.length;i+=4){if(data[i+3]!==255)continue;const c='#'+[data[i],data[i+1],data[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');if(!expectedColors.includes(c))return null;found.add(c);}
 return found.size?expectedColors.filter(c=>found.has(c)):null;
}
const api=Object.freeze({VERSION,METHOD,MAX_TEXT,MAX_WISH,PRODUCTS,STYLES,COLORS,SECTORS,descriptor,validate,colorsFor,wishHint,layout,paint,rasterize,raster,palette});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LogoDesign=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Local text artwork contract. No network, font downloads, storage or price rules. */
(function(root){'use strict';
const VERSION='text-design-v1',METHOD='text-created-artwork',INK='#102f59',MAX_TEXT=240;
const PRODUCTS=Object.freeze(['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI']);
const STYLES=Object.freeze([
 Object.freeze({id:'simple',label:'Sade',family:'Arial, sans-serif',font:'sans-serif',weight:400}),
 Object.freeze({id:'classic',label:'Klasik',family:'Georgia, "Times New Roman", serif',font:'serif',weight:400}),
 Object.freeze({id:'bold',label:'Güçlü',family:'Arial, sans-serif',font:'sans-serif',weight:700})
]);
function validate(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length!==4||Object.keys(value).some(k=>!['version','text','style','productId'].includes(k))||value.version!==VERSION||typeof value.text!=='string'||value.text.length>MAX_TEXT||/[\u0000-\u001f\u007f]/.test(value.text)||!STYLES.some(s=>s.id===value.style)||!PRODUCTS.includes(value.productId))throw Error('Yazı tasarımı bilgisi geçersiz.');
 return {version:VERSION,text:value.text,style:value.style,productId:value.productId};
}
function descriptor(text,style,productId){return validate({version:VERSION,text,style,productId});}
function font(style,size){const s=STYLES.find(s=>s.id===style);if(!s)throw Error('Yazı görünümü geçersiz.');return `${s.weight} ${size}px ${s.family}`;}
function layout(value,area,measure){
 const d=validate(value);if(!d.text.trim())return {ok:false,error:'Yazıyı girin.'};
 const width=(area.right-area.left)*.86,height=(area.bottom-area.top)*.78;
 if(!(width>0&&height>0)||typeof measure!=='function')throw Error('Yazı alanı kullanılamıyor.');
 // At most three readable lines, broken only at existing spaces. The
 // displayed line join reproduces the exact source text; no case/spelling edits.
 let best=null;
 for(let size=112;size>=56;size-=2){
  const css=font(d.style,size),lines=[];let remaining=d.text;
  while(remaining.length){
   if(measure(remaining,css)<=width){lines.push(remaining);break;}
   let cut=-1;
   for(let i=1;i<remaining.length;i++)if(remaining[i]===' '&&remaining.slice(0,i).trim()&&measure(remaining.slice(0,i),css)<=width)cut=i;
   if(cut<0){lines.length=4;break;}
   lines.push(remaining.slice(0,cut));remaining=remaining.slice(cut+1);
   if(lines.length>=3){lines.length=4;break;}
  }
  if(lines.length<1||lines.length>3)continue;
  const widths=lines.map(line=>measure(line,css)),blockHeight=lines.length*size*1.3;
  if(Math.max(...widths)<=width&&blockHeight<=height){best={lines,widths,size,width:Math.max(...widths),height:blockHeight};break;}
 }
 if(!best)return {ok:false,error:'Yazıyı biraz kısaltın.'};
 return {ok:true,...best,font:font(d.style,best.size),x:(area.left+area.right)/2,y:(area.top+area.bottom)/2,ink:INK,sourceText:d.text};
}
function paint(ctx,plan,x=plan.x,y=plan.y){if(!plan.ok)return;ctx.save();ctx.font=plan.font;ctx.fillStyle=plan.ink;ctx.textAlign='center';ctx.textBaseline='middle';for(const [i,line]of plan.lines.entries())ctx.fillText(line,x,y+(i-(plan.lines.length-1)/2)*plan.size*1.3);ctx.restore();}
function palette(data,width,height){
 if(!data||!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>2500000||data.length!==width*height*4)return null;
 const colors=new Set();let core=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]!==255)continue;const color='#'+[data[i],data[i+1],data[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');if(color==='#ffffff')continue;colors.add(color);core++;}
 if(!core||colors.size!==1||!colors.has(INK))return null;
 return [...colors];
}
const api=Object.freeze({VERSION,METHOD,INK,MAX_TEXT,STYLES,validate,descriptor,font,layout,paint,palette});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TextDesign=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Appearance only. The finish never changes ink count, alpha or pricing. */
(function(root){'use strict';
const labels=Object.freeze({matte:'Mat selefon',gloss:'Parlak selefon'});
function valid(value){return Object.hasOwn(labels,value);}
function eligible({background,printed=true,reference=false,productType}={}){return printed&&!reference&&productType!=='mendil'&&/^#[0-9a-f]{6}$/i.test(background||'')&&background.toLowerCase()!=='#ffffff';}
function label(value){return valid(value)?labels[value]:'';}
function apply(data,finish){
 if(!valid(finish))return data;
 for(let i=0;i<data.length;i+=4){
  if(!data[i+3])continue;
  const light=(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/255;
  // Matte compresses bright reflections and lifts dark folds.
  // Gloss deepens folds and concentrates highlights.
  const response=finish==='matte'?.68+.29*light
   :Math.max(0,Math.min(1,light-.085*(1-light)+.09*Math.pow(light,9)));
  const shift=(response-light)*255;
  for(let channel=0;channel<3;channel++)data[i+channel]=data[i+channel]+shift;
 }
 return data;
}
// Specular light must be added after the material is tinted. Otherwise a dark
// ground absorbs the highlight in the same way as the diffuse light.
function reflect(data,width,height,frame={x:0,y:0,width,height},material=data.slice()){
 const clamp=(value)=>Math.max(0,Math.min(1,value));
 const smooth=(value)=>{const t=clamp(value);return t*t*(3-2*t);};
 const left=Math.max(0,Math.floor(frame.x)),top=Math.max(0,Math.floor(frame.y));
 const right=Math.min(width,Math.ceil(frame.x+frame.width)),bottom=Math.min(height,Math.ceil(frame.y+frame.height));
 const dx=Math.max(1,Math.round(frame.width*.018)),dy=Math.max(1,Math.round(frame.height*.045));
 const sample=(x,y,i)=>{
  const j=(y*width+x)*4;
  return material[j+3]?material[j]:material[i];
 };
 for(let y=top;y<bottom;y++){
  const v=(y-frame.y)/frame.height;
  for(let x=left;x<right;x++){
   const i=(y*width+x)*4;
   if(!data[i+3])continue;
   const u=(x-frame.x)/frame.width;
   const tone=material[i];
   const nearby=(sample(Math.max(left,x-dx),y,i)+sample(Math.min(right-1,x+dx),y,i)
    +sample(x,Math.max(top,y-dy),i)+sample(x,Math.min(bottom-1,y+dy),i))/4;
   const fold=clamp((tone-nearby)/42);
   // Broad overhead reflection on the upper shoulder, with soft ends.
   const distanceFromSeal=Math.min(u,1-u);
   const face=smooth((distanceFromSeal-.065)/.115);
   const shoulder=.272+.022*Math.sin(Math.PI*u)+.012*(u-.5);
   const upperDistance=(v-shoulder)/(v<shoulder?.077:.145);
   const lowerDistance=(v-.79)/.077;
   const visibility=smooth((tone-128)/100);
   const upper=.43*Math.exp(-upperDistance*upperDistance);
   const bounce=.077*Math.exp(-lowerDistance*lowerDistance);
   // Use the actual material ridges for the small, sharp reflections.
   const nearSeal=1-smooth((distanceFromSeal-.12)/.14);
   const crease=.32*fold*nearSeal;
   const strength=face*(upper+bounce)*visibility+crease;
   for(let channel=0;channel<3;channel++)data[i+channel]+=(255-data[i+channel])*strength;
  }
 }
 return data;
}
const api=Object.freeze({valid,eligible,label,apply,reflect});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FilmFinish=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
