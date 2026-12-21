/* Fotoğraftan ambalaj tasarımı hazırlanamadığında tek, tutarlı bir mesaj gösterilir: "Görsel yüklemeden fiyat al" + WhatsApp.
   (Eskiden yerel model indirme izni de buradaydı; model 19.12.2026'da kaldırıldı, uygulamada yapay zekâ yoktur.)
   Görsel hiçbir yere gönderilmez; ad, telefon, dosya adı okunmaz. */
(function (root) {
  'use strict';
  const COPY = Object.freeze({
    failTitle: 'Bu fotoğraftan ambalaj tasarımı hazırlanamadı.',
    failBody: 'Görsel yüklemeden fiyat alabilir ya da WhatsApp’tan bize yazabilirsiniz.',
    failQuote: 'Görsel yüklemeden fiyat al',
    failWhatsApp: 'WhatsApp’tan yazın',
    whatsappMessage: 'Merhaba, fotoğrafımdan ambalaj tasarımı hazırlanamadı. Yardım almak istiyorum.'
  });
  const api = { COPY };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const doc = root.document;
  if (!doc) return;
  let failure = null, failureFor = null;
  const style = doc.createElement('style');
  style.textContent = '#photoFailure .photoFailureActions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}' +
    '#photoFailure :is(button,a){min-height:44px}' +
    '#photoFailure a{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;border:1px solid #25d366;border-radius:10px;color:#0b5132;background:#e9fbf0;text-decoration:none;font-weight:700}' +
    'body.photoFailureActive #referenceRecovery>h2,body.photoFailureActive #referenceRecovery>p,body.photoFailureActive #designError,body.photoFailureActive #uploadRecoveryText{display:none!important}body.photoFailureActive #status{visibility:hidden}';
  doc.head.append(style);
  function make(tag, id, text, cls) { const n = doc.createElement(tag); if (id) n.id = id; if (text) n.textContent = text; if (cls) n.className = cls; return n; }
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
  root.HijyenLabModelGate = Object.freeze({ ...api, showFailure, clearFailure, failureFor: () => failureFor, failureVisible: () => !!failure && !failure.hidden });
})(typeof window !== 'undefined' ? window : globalThis);
