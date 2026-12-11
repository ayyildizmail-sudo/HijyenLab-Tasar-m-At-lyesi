/* Yerel görsel işleme modeli (~25 MB: ONNX çalışma ortamı + yazı tanıma/yön modelleri + yazı tipleri) indirilmeden önce
   müşteriye sorulur. Hücresel bağlantı veya veri tasarrufu açıksa varsayılan seçenek "Atla"dır.
   Fotoğraftan tasarım hazırlanamazsa tek, tutarlı bir mesaj gösterilir: "Görsel yüklemeden fiyat al" + WhatsApp.
   Web worker yok; görsel hiçbir yere gönderilmez; ad, telefon, dosya adı okunmaz. */
(function (root) {
  'use strict';
  const MODEL_MB = 25;
  const COPY = Object.freeze({
    title: 'Fotoğraftaki yazıları okumak için ek dosya gerekiyor',
    body: 'Yaklaşık 25 MB’lık görsel işleme modeli bu cihaza indirilecek ve yalnız tarayıcınızda çalışacak. Fotoğrafınız hiçbir yere gönderilmez.',
    data: 'Mobil veri veya veri tasarrufu açık görünüyor; atlamanızı öneririz.',
    skipNote: 'Atlarsanız fotoğraf modelsiz, daha basit yöntemle işlenir.',
    download: 'İndir ve devam et',
    skip: 'Atla',
    failTitle: 'Bu fotoğraftan ambalaj tasarımı hazırlanamadı.',
    failBody: 'Görsel yüklemeden fiyat alabilir ya da WhatsApp’tan bize yazabilirsiniz.',
    failQuote: 'Görsel yüklemeden fiyat al',
    failWhatsApp: 'WhatsApp’tan yazın',
    whatsappMessage: 'Merhaba, fotoğrafımdan ambalaj tasarımı hazırlanamadı. Yardım almak istiyorum.'
  });
  // navigator.connection: saveData veya type 'cellular' → varsayılan "Atla".
  function prefersSkip(nav) {
    const c = nav && (nav.connection || nav.mozConnection || nav.webkitConnection);
    return !!c && (c.saveData === true || c.type === 'cellular');
  }
  function defaultChoice(nav) { return prefersSkip(nav) ? 'skip' : 'download'; }
  const api = { MODEL_MB, COPY, prefersSkip, defaultChoice };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const doc = root.document;
  if (!doc) return;
  let decision = null, pending = null, card = null, failure = null, failureFor = null;
  const style = doc.createElement('style');
  style.textContent = 'body.modelConsentOpen #photoBusyBanner{display:none!important}' +
    '#modelConsent{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:1002;width:min(92vw,460px);max-height:80vh;overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.25);background:#fff}' +
    '#modelConsent .modelConsentActions,#photoFailure .photoFailureActions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}' +
    '#modelConsent button,#photoFailure :is(button,a){min-height:44px}' +
    '#photoFailure a{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;border:1px solid #25d366;border-radius:10px;color:#0b5132;background:#e9fbf0;text-decoration:none;font-weight:700}' +
    'body.photoFailureActive #referenceRecovery>h2,body.photoFailureActive #referenceRecovery>p,body.photoFailureActive #designError,body.photoFailureActive #uploadRecoveryText{display:none!important}body.photoFailureActive #status{visibility:hidden}';
  doc.head.append(style);
  function make(tag, id, text, cls) { const n = doc.createElement(tag); if (id) n.id = id; if (text) n.textContent = text; if (cls) n.className = cls; return n; }
  function buildCard(skipFirst) {
    const box = make('div', 'modelConsent', '', 'notice light');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false'); box.setAttribute('aria-labelledby', 'modelConsentTitle');
    const title = make('p', 'modelConsentTitle'); title.append(make('strong', '', COPY.title));
    const body = make('p', '', COPY.body), note = make('p', 'modelConsentData', COPY.data, 'hint');
    note.hidden = !skipFirst;
    const skipNote = make('p', '', COPY.skipNote, 'hint');
    const actions = make('div', '', '', 'modelConsentActions');
    const download = make('button', 'modelConsentDownload', COPY.download, skipFirst ? 'outline' : 'primary');
    const skip = make('button', 'modelConsentSkip', COPY.skip, skipFirst ? 'primary' : 'outline');
    download.type = skip.type = 'button';
    // Varsayılan seçenek önce gelir ve odak alır (Enter onu seçer).
    if (skipFirst) actions.append(skip, download); else actions.append(download, skip);
    box.append(title, body, note, skipNote, actions);
    return { box, download, skip };
  }
  // Karar sayfa oturumu boyunca hatırlanır; aynı anda gelen çağrılar tek soruyu paylaşır.
  function consent() {
    if (decision !== null) return Promise.resolve(decision);
    if (pending) return pending;
    pending = new Promise(resolve => {
      const skipFirst = defaultChoice(root.navigator) === 'skip';
      const ui = buildCard(skipFirst); card = ui.box;
      const finish = value => { decision = value; pending = null; ui.box.remove(); card = null; doc.body.classList.remove('modelConsentOpen'); resolve(value); };
      ui.download.onclick = () => finish(true);
      ui.skip.onclick = () => finish(false);
      ui.box.addEventListener('keydown', e => { if (e.key === 'Escape') finish(false); });
      doc.body.append(ui.box); doc.body.classList.add('modelConsentOpen');
      (skipFirst ? ui.skip : ui.download).focus({ preventScroll: true });
    });
    return pending;
  }
  function startDeclared() {
    clearFailure();
    const reset = doc.getElementById('reset');
    if (reset && typeof reset.onclick === 'function') reset.onclick();
    root.setTimeout(() => {
      const panel = doc.getElementById('personaNoLogo');
      if (!panel) return;
      panel.hidden = false; panel.open = true;
      panel.scrollIntoView?.({ block: 'center' });
      panel.querySelector('summary')?.focus({ preventScroll: true });
    }, 0);
  }
  function buildFailure() {
    const box = make('section', 'photoFailure', '', 'notice light');
    box.setAttribute('role', 'alert'); box.hidden = true;
    const title = make('p'); title.append(make('strong', '', COPY.failTitle));
    const body = make('p', '', COPY.failBody);
    const actions = make('div', '', '', 'photoFailureActions');
    const quote = make('button', 'photoFailureQuote', COPY.failQuote, 'primary'); quote.type = 'button';
    quote.onclick = startDeclared;
    const wa = make('a', 'photoFailureWhatsApp', COPY.failWhatsApp); wa.target = '_blank'; wa.rel = 'noopener noreferrer';
    actions.append(quote, wa); box.append(title, body, actions);
    const anchor = doc.getElementById('referenceRecovery') || doc.querySelector('.workspace') || doc.getElementById('status');
    if (anchor) anchor.before(box); else doc.body.append(box);
    return box;
  }
  function showFailure(file) {
    if (!failure) failure = buildFailure();
    const help = root.HijyenLabContactHelp;
    const wa = failure.querySelector('#photoFailureWhatsApp');
    if (help && typeof help.messageLink === 'function') { wa.href = help.messageLink(COPY.whatsappMessage); wa.hidden = false; } else wa.hidden = true;
    failureFor = file || null; failure.hidden = false; doc.body.classList.add('photoFailureActive');
  }
  function clearFailure() { failureFor = null; if (failure) failure.hidden = true; doc.body.classList.remove('photoFailureActive'); }
  root.HijyenLabModelGate = Object.freeze({ ...api, consent, decided: () => decision, asking: () => !!card, showFailure, clearFailure, failureFor: () => failureFor, failureVisible: () => !!failure && !failure.hidden });
})(typeof window !== 'undefined' ? window : globalThis);
