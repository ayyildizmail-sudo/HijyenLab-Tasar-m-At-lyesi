/* Direct contact only: no widget, measurement, or automatic send. Summary message carries the business, contact name and phone the customer typed
 * (kurul 17.12.2026 madde 13); the customer sees the message in WhatsApp and presses Send.
 * Format: https://faq.whatsapp.com/5913398998672934
 * Small-viewport unfixing: https://www.w3.org/WAI/WCAG21/Techniques/css/C34
 */
(function (root) {
  'use strict';
  let showDifferentProductDraft = null, activeDraftGuard = null, showAttachNote = null, draftKind = 'yardim', summaryHandler = null;
  // experience-ui.js teklif ekranındaki ana düğmenin işleyicisini buraya bağlar (köşedeki simge aynı yolu kullanır).
  function setSummaryHandler(fn) { summaryHandler = typeof fn === 'function' ? fn : null; }
  function summaryContext() {
    let context;
    try { context = root.getHijyenLabSummaryHelpContext?.(); } catch { return null; }
    if (!context || typeof context.product !== 'string' || !context.product.trim() || typeof context.fragrance !== 'string' || !context.fragrance.trim() || !Number.isSafeInteger(context.quantity) || context.quantity <= 0 || context.quantity > 1000000) return null;
    const line = v => typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120) : '';
    return { printMode: ['printed', 'unprinted'].includes(context.printMode) ? context.printMode : null, product: context.product.trim().slice(0, 140), quantity: context.quantity, fragrance: context.fragrance.trim().slice(0, 140), customScent: line(context.customScent).slice(0, 60), business: line(context.business).slice(0, 80), contact: line(context.contact).slice(0, 80), phone: /^[+\d\s().-]{7,24}$/.test(line(context.phone)) ? line(context.phone) : '', finish: line(context.finishLine), place: line(context.placeLine), price: [line(context.goodsLine), line(context.plateLine), line(context.shippingLine), line(context.totalLine)].filter(Boolean) };
  }
  // customScent: müşterinin yazdığı özel koku adı. Yalnız mesajda gösterilir; fragrance teklif kodunun parçasıdır, değişmez.
  function reorderLine() {
    let code = null; try { code = root.HijyenLabReorder?.code?.(); } catch { code = null; }
    return typeof code === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(code) ? '\nTeklif kodu: ' + code : '';
  }
  function heaterLine() {
    try { const h = root.HijyenLabHeaterOffer; return h ? h.requestLine(root.selectedProductId) : ''; } catch { return ''; }
  }
  // Reklam kaynağı kodu: ana site iframe adresine &kaynak=IG-OSH12 ekler; teklif mesajının sonuna "(#IG-OSH12)" yazılır.
  // Yalnız harf/rakam ve en çok 3 tire, en çok 24 karakter; büyük harfe çevrilir. Uymayan değer yok sayılır.
  function sourceTag(search) {
    let raw = '';
    try { raw = new URLSearchParams(search == null ? (root.location && root.location.search) || '' : String(search)).get('kaynak') || ''; } catch { return ''; }
    const code = raw.trim().toUpperCase();
    return code.length <= 24 && /^[A-Z0-9]{1,12}(?:-[A-Z0-9]{1,12}){0,3}$/.test(code) ? '(#' + code + ')' : '';
  }
  function sourceLine() { const tag = sourceTag(); return tag ? '\n' + tag : ''; }
  // Teklif ekranı mesajı (WhatsApp taslağı ve telefondaki doğrudan bağlantı aynı metni kullanır).
  function summaryDraftText() {
    const context = summaryContext();
    if (!context) return null;
    return (context.printMode === 'unprinted' ? 'Merhaba, baskısız ürün teklifini görüşmek istiyorum.\nBaskısız; klişe uygulanmaz.' : 'Merhaba, bu tasarımı görüşmek istiyorum.') + (context.business ? '\nİşletme: ' + context.business : '') + (context.contact ? '\nYetkili: ' + context.contact : '') + (context.phone ? '\nTelefon: ' + context.phone : '') + '\nÜrün: ' + context.product + '\nAdet: ' + (Number.isFinite(Number(context.quantity)) ? Number(context.quantity).toLocaleString('tr-TR') : context.quantity) + '\nKoku: ' + context.fragrance + (context.customScent ? ': ' + context.customScent : '') + (context.finish ? '\n' + context.finish : '') + (context.place ? '\n' + context.place : '') + (context.price.length ? '\n' + context.price.join('\n') + '\nBu ön teklif 15 gün geçerlidir.' : '') + (context.printMode === 'unprinted' ? (context.fragrance === 'Diğer' ? '\nTeslim tarihi sipariş aşamasında teyit edilir.' : '\nTahmini teslim: yaklaşık 5 gün') : '') + reorderLine() + heaterLine() + sourceLine();
  }
  // Telefonda doğrudan HijyenLab sohbeti: wa.me/905425699869?text=… (teklif kodu ve varsa kaynak kodu mesajda).
  function summaryDirectLink() { const text = summaryDraftText(); return text ? messageLink(text) : null; }
  // options.attachNote: bilgisayarda teklif JPG'si indirildi; WhatsApp'ta elle eklenmesi pencerede açıkça anlatılır.
  function openSummaryDraft(options) {
    const context = summaryContext(), text = summaryDraftText();
    if (!context || !text || !showDifferentProductDraft) return false;
    const key = JSON.stringify(context);
    if (!showDifferentProductDraft(text)) return false;
    draftKind = 'teklif';
    if (options && options.attachNote && showAttachNote) showAttachNote();
    activeDraftGuard = () => { const fresh = summaryContext(); return !!fresh && JSON.stringify(fresh) === key; };
    return true;
  }
  function differentProductMessage(description) {
    const text = typeof description === 'string' ? description.trim().slice(0, 300) : '';
    return text ? 'Merhaba, önerilen ürünlerden farklı bir ürün arıyorum. İstediğim ürün: ' + text : 'Merhaba, ürün seçimi konusunda yardım almak istiyorum.';
  }
  function openDifferentProductDraft(description) {
    if (!showDifferentProductDraft) return false;
    return showDifferentProductDraft(differentProductMessage(description));
  }
  function openDeclaredQuoteDraft(context={}) {
    if(!showDifferentProductDraft||!['white','colored'].includes(context.ground)||![1,2,3,'4+','unknown'].includes(context.count))return false;
    const product=typeof context.product==='string'?context.product.replace(/[\r\n\t]+/g,' ').slice(0,140):'';
    return showDifferentProductDraft('Merhaba, görsel yüklemeden fiyat için yardım istiyorum.\nÜrün: '+product+'\nAmbalaj zemini: '+(context.ground==='white'?'Beyaz':'Renkli')+'\nToplam baskı rengi (beyanım): '+(context.count==='unknown'?'Emin değilim':context.count)+'.\nLogo ve grafik kontrolü henüz yapılmadı.');
  }
  function openInstitutionDraft() {
    if (!showDifferentProductDraft) return false;
    return showDifferentProductDraft('Merhaba, kamu kurumu veya resmî kuruluş adına talebimizi görüşmek istiyorum.');
  }
  const CONTACT = Object.freeze({
    international: '+905425699869',
    display: '0 (542) 569 98 69',
    email: 'info@hijyenlab.com',
    message: 'Merhaba, HijyenLab Tasarım Atölyesi uygulamasında yardım almak istiyorum.'
  });
  const links = Object.freeze({
    whatsapp: 'https://wa.me/' + CONTACT.international.slice(1) + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(CONTACT.message)),
    telephone: 'tel:' + CONTACT.international
  });
  function translateMessage(message) { return (globalThis.HLI18n ? globalThis.HLI18n.message : String)(message); }
  // translated:true → metin zaten seçili dilde (ör. müşteriye gösterilen taslak); ikinci kez çevrilmez.
  function messageLink(message, options) {
    const text = options && options.translated === true ? String(message) : translateMessage(message);
    return 'https://wa.me/' + CONTACT.international.slice(1) + '?text=' + encodeURIComponent(text);
  }
  // Konusu (ve istenirse metni) hazır e-posta bağlantısı; müşteri kendi e-posta uygulamasından gönderir.
  function emailLink(subject, body) {
    return 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('HijyenLab · ' + translateMessage(subject)) + (body ? '&body=' + encodeURIComponent(String(body).replace(/\r?\n/g, '\r\n')) : '');
  }
  function buildMessage(context = {}) {
    // Allowlist only; never serialize the provider object or read customer fields.
    const clean = value => typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 140) : '';
    const lines = [CONTACT.message];
    if (context.printMode === 'unprinted') lines.push('Baskı seçimi: Baskısız; klişe uygulanmaz');
    else if (context.printMode === 'printed') lines.push('Baskı seçimi: Baskılı');
    for (const [label, value] of [['Ürün', context.product], ['Bulunduğum aşama', context.stage], ['Seçtiğim koku', context.fragrance]]) {
      const text = clean(value);
      if (text) lines.push(label + ': ' + text);
    }
    if (Number.isSafeInteger(context.quantity) && context.quantity > 0 && context.quantity <= 1000000) lines.push('Seçtiğim adet: ' + context.quantity);
    if(Number.isSafeInteger(context.printInkCount)&&context.printInkCount>0&&context.printInkCount<=12)lines.push('Tasarımım '+context.printInkCount+' baskı rengi içeriyor. Uygun baskı seçeneklerini görüşmek istiyorum.');
    else if(context.printInkUncertain===true)lines.push('Tasarımımın baskı renkleri üç renk sınırı içinde doğrulanamadı. Uygun baskı seçeneklerini görüşmek istiyorum.');
    const heater = heaterLine().trim(); if (heater) lines.push(heater);
    return lines.join('\n');
  }
  // Local SVG artwork; control labels stay on the button/link, not the decorative icon.
  function contactIcon(doc, kind) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '26'); svg.setAttribute('height', '26');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', kind === 'email' ? 'M3.5 5.5h17v13h-17z M3.5 6.5l8.5 6.6 8.5-6.6' : kind === 'whatsapp'
      ? 'M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z M8.1 7.2l1.6-.2 1.1 2.6-1.2 1.1a9.1 9.1 0 0 0 3.7 3.7l1.1-1.2 2.6 1.1-.2 1.6c-.1.9-1 1.4-1.9 1.2-4.3-.9-7.6-4.2-8.5-8.5-.2-.9.3-1.8 1.2-1.9Z'
      : 'M7.1 3.5H4.8c-.8 0-1.4.7-1.3 1.5 1 8.2 7.5 14.7 15.7 15.5.8.1 1.3-.5 1.3-1.3v-2.3c0-.6-.4-1.1-.9-1.3l-3.1-1.1c-.5-.2-1.1 0-1.4.4l-1.4 1.5a15 15 0 0 1-6.1-6.1l1.5-1.4c.4-.3.6-.9.4-1.4L8.4 4.4c-.2-.5-.7-.9-1.3-.9Z');
    svg.append(path);
    return svg;
  }
  function mount(doc) {
    if (doc.getElementById('contactHelp')) return;
    const bar = doc.createElement('aside');
    bar.id = 'contactHelp';
    bar.setAttribute('aria-label', 'HijyenLab ile iletişim');
    const inner = doc.createElement('div');
    inner.className = 'contactHelpInner';
    const prompt = doc.createElement('strong');
    prompt.textContent = 'Yardım ister misiniz?';
    const actions = doc.createElement('div');
    actions.className = 'contactHelpActions';
    const wa = doc.createElement('button');
    wa.id = 'contactWhatsApp';
    wa.type = 'button';
    wa.setAttribute('aria-haspopup', 'dialog');
    wa.append(contactIcon(doc, 'whatsapp'));
    wa.title = 'WhatsApp’tan sor';
    wa.setAttribute('aria-label', 'WhatsApp yardım mesajını hazırla');
    // Yurt dışında telefon yerine konusu hazır e-posta; numara yalnız altbilgide durur (foreign-market.js).
    const abroad = root.HLI18n?.abroad === true;
    const phone = doc.createElement('a');
    phone.id = abroad ? 'contactEmail' : 'contactTelephone';
    phone.href = abroad ? emailLink('Tasarım Atölyesi: sorum var') : links.telephone;
    phone.append(contactIcon(doc, abroad ? 'email' : 'telephone'));
    phone.title = abroad ? 'E-posta gönder' : 'Telefonla ara';
    phone.setAttribute('aria-label', abroad ? 'E-posta gönder: ' + CONTACT.email : 'HijyenLab’ı telefonla ara: ' + CONTACT.display);
    actions.append(wa, phone);
    const note = doc.createElement('p');
    note.id = 'contactHelpNote';
    note.textContent = 'Mesajı önce görüp düzenlersiniz. Görsel otomatik gönderilmez; isterseniz JPG’yi indirip WhatsApp’ta kendiniz ekleyebilirsiniz.';
    wa.setAttribute('aria-describedby', note.id);
    inner.append(prompt, actions, note);
    bar.append(inner);
    doc.body.append(bar);
    const dialog = doc.createElement('dialog');
    dialog.id = 'contactHelpDialog';
    dialog.setAttribute('aria-labelledby', 'contactHelpTitle');
    dialog.setAttribute('aria-describedby', 'contactDraftNote');
    const heading = doc.createElement('h2');
    heading.id = 'contactHelpTitle';
    heading.textContent = 'WhatsApp mesajınız';
    heading.tabIndex = -1;
    const draftNote = doc.createElement('p');
    draftNote.id = 'contactDraftNote';
    draftNote.textContent = 'İsterseniz mesajı değiştirin. WhatsApp açıldığında Gönder’e siz basarsınız. Bu, otomatik bir işletme yanıtı değildir.';
    const label = doc.createElement('label');
    label.htmlFor = 'contactMessage';
    label.textContent = 'Göndermek istediğiniz mesaj';
    const draft = doc.createElement('textarea');
    draft.id = 'contactMessage';
    draft.rows = 6;
    draft.maxLength = 2000;
    const buttons = doc.createElement('div');
    buttons.className = 'contactDraftActions';
    const cancel = doc.createElement('button');
    cancel.id = 'contactCancel';
    cancel.type = 'button';
    cancel.textContent = 'Vazgeç';
    const proceed = doc.createElement('a');
    proceed.id = 'contactProceed';
    proceed.target = '_blank';
    proceed.rel = 'noopener noreferrer';
    proceed.textContent = 'WhatsApp’a geç ↗';
    proceed.setAttribute('aria-label', 'WhatsApp’a geç (yeni sekme veya uygulama)');
    const returnNote = doc.createElement('p');
    returnNote.textContent = 'Uygulamaya dönmek için bu sekmeyi açık tutun. Sayfa yenilenirse taslağınız kaybolabilir.';
    buttons.append(cancel, proceed);
    const attachNote = doc.createElement('p'); attachNote.id = 'contactAttachNote'; attachNote.className = 'notice'; attachNote.hidden = true;
    attachNote.textContent = 'Teklif görseli cihazınıza indirildi (HijyenLab-On-Teklif-HL-….jpg). WhatsApp açılınca ataç (📎) simgesine basıp bu dosyayı ekleyin, sonra Gönder’e basın.';
    showAttachNote = () => { attachNote.hidden = false; };
    dialog.append(heading, attachNote, draftNote, label, draft, buttons, returnNote);
    doc.body.append(dialog);
    const syncDraft = () => {
      const text = draft.value.trim();
      if (text) proceed.href = messageLink(text, { translated: true });
      else proceed.removeAttribute('href');
      proceed.setAttribute('aria-disabled', String(!text));
    };
    const freshnessError = doc.createElement('p'); freshnessError.id = 'contactFreshnessError'; freshnessError.setAttribute('role', 'alert'); freshnessError.hidden = true; buttons.before(freshnessError);
    const closeDraft = () => dialog.close();
    cancel.onclick = closeDraft;
    let returnFocus = wa;
    dialog.addEventListener('close', () => returnFocus.focus({ preventScroll: true }));
    draft.addEventListener('input', syncDraft);
    proceed.onclick = event => {
      if (activeDraftGuard && !activeDraftGuard()) {
        event.preventDefault(); proceed.removeAttribute('href'); proceed.setAttribute('aria-disabled', 'true');
        freshnessError.textContent = 'Ürün veya tasarım bilgileri değişti. Bu pencereyi kapatıp ilgili mesajı yeniden açın.'; freshnessError.hidden = false;
        return;
      }
      syncDraft();
      if (!draft.value.trim()) { event.preventDefault(); draft.focus(); return; }
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_whatsapp', { hl_icerik: draftKind, hl_yontem: 'mesaj' }); } catch { /* ölçüm isteğe bağlı */ }
      closeDraft();
    };
    showDifferentProductDraft = message => {
      // Never stack dialogs or overwrite an in-progress draft on repeated activation.
      if (dialog.open || doc.querySelector?.('dialog[open]')) return false;
      returnFocus = doc.activeElement?.focus ? doc.activeElement : wa;
      activeDraftGuard = null; freshnessError.hidden = true; attachNote.hidden = true; draftKind = 'yardim';
      // Taslak seçili dilde gösterilir (TEXTAREA içeriğine DOM çevirici dokunmaz); gönderimde yeniden çevrilmez.
      draft.value = translateMessage(message);
      syncDraft();
      dialog.showModal();
      // Read the summary first; do not immediately summon the phone keyboard.
      heading.focus({ preventScroll: true });
      return true;
    };
    const helpContext = () => {
      let context = {};
      try { context = root.getHijyenLabHelpContext?.() || {}; } catch { /* Generic help remains available. */ }
      let policy=null;try{policy=root.currentPrintPolicy?.();}catch{/* No unverified policy claim. */}
      return {...context,printInkCount:policy?.blocked&&Number.isSafeInteger(policy.count)&&policy.count>0&&policy.count<=12?policy.count:null,printInkUncertain:policy?.blocked===true&&policy.count===null};
    };
    wa.onclick = () => {
      // Teklif ekranında köşedeki WhatsApp simgesi de teklifli mesajı açar (ana düğmeyle aynı yol: telefonda paylaş, bilgisayarda JPG + taslak).
      const summary = doc.getElementById('summary');
      if (summaryHandler && summary && !summary.hidden && summaryContext() && summaryHandler() !== false) return;
      const message=buildMessage(helpContext());
      if(showDifferentProductDraft(message))activeDraftGuard=()=>buildMessage(helpContext())===message;
    };
    const pricing = doc.getElementById('pricing');
    if (pricing) {
      const section = doc.createElement('p'); section.id = 'institutionContactHelp';
      const ask = doc.createElement('button'); ask.type = 'button'; ask.id = 'institutionContactDraft';
      ask.textContent = 'Kamu kurumları ve resmî kuruluşların talepleri için bizimle iletişime geçebilirsiniz.';
      ask.setAttribute('aria-haspopup', 'dialog');
      ask.onclick = () => openInstitutionDraft();
      section.append(ask);
      const review = doc.getElementById('review');
      if (review) review.before(section); else pricing.append(section);
    }
    doc.body.classList.add('hasContactHelp');
    const measure = () => doc.documentElement.style.setProperty('--contact-help-height', Math.ceil(bar.getBoundingClientRect().height) + 'px');
    const updateEditing = () => {
      const active = doc.activeElement;
      // Unfix while using a field: never float above the mobile keyboard.
      // Onay kutusu ve seçenek düğmeleri klavye açmaz; onlarda çubuk yerinden oynamaz (ilk tıklama kaybolmasın).
      const editing = !!active && (['TEXTAREA', 'SELECT'].includes(active.tagName) || (active.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit', 'range', 'file', 'color'].includes(active.type)) || active.isContentEditable);
      doc.body.classList.toggle('contactHelpEditing', editing);
      measure();
    };
    // Alandan çıkarken bir düğmeye basılıyorsa çubuk, dokunuş bitene kadar geri gelmez; yoksa düğmenin üstüne biner ve dokunuş ona gider.
    let pressed = false, waiting = false;
    const settle = () => { if (pressed) waiting = true; else updateEditing(); };
    const release = () => root.setTimeout(() => { pressed = false; if (waiting) { waiting = false; updateEditing(); } }, 60);
    doc.addEventListener('pointerdown', () => { pressed = true; }, true);
    for (const event of ['pointerup', 'pointercancel']) doc.addEventListener(event, release, true);
    doc.addEventListener('focusin', settle);
    doc.addEventListener('focusout', () => root.setTimeout(settle, 0));
    const updateViewport = () => {
      // visualViewport also catches browser chrome, zoom and software-keyboard height changes.
      const height = root.visualViewport?.height || root.innerHeight;
      doc.body.classList.toggle('contactHelpShortViewport', Number.isFinite(height) && height <= 600);
      measure();
    };
    root.addEventListener('resize', updateViewport);
    root.visualViewport?.addEventListener('resize', updateViewport);
    if (root.ResizeObserver) new root.ResizeObserver(measure).observe(bar);
    updateViewport();
  }
  // Telefon yazılışı: noktalı, eğik çizgili, Arap/Fars rakamlı ya da rehberden yapıştırılan numara düz biçime çevrilir.
  // Harf gibi başka bir işaret varsa yazı aynen kalır; formun kendi kuralı uyarır.
  function plainPhone(value) {
    const raw = String(value ?? '');
    const plain = raw.replace(/[\u0660-\u0669\u06f0-\u06f9]/g, d => String(d.charCodeAt(0) & 15)).normalize('NFKC')
      .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-')
      .replace(/[./\\\u00b7\u2022]/g, ' ').replace(/\s+/g, ' ').trim();
    return /^\+?[0-9 ()-]+$/.test(plain) ? plain : raw;
  }
  // Yalnız müşterinin iletişim alanları; ambalajın arkasına basılan telefon (rearPhone) yazıldığı gibi kalır.
  const PHONE_FIELDS = ['contactPhone', 'requestPhone', 'samplePhone', 'fqPhone', 'heaterProductPhone'];
  function mountPhoneFields(doc) {
    doc.addEventListener('change', e => {
      const input = e.target;
      if (!input || !PHONE_FIELDS.includes(input.id)) return;
      const plain = plainPhone(input.value);
      if (plain === input.value) return;
      input.value = plain; input.dispatchEvent(new root.Event('input', { bubbles: true }));
    }, true);
  }
  const api = Object.freeze({ plainPhone, CONTACT, links, messageLink, emailLink, buildMessage, differentProductMessage, openDifferentProductDraft, summaryDraftText, summaryDirectLink, sourceTag, openSummaryDraft, setSummaryHandler, openInstitutionDraft, openDeclaredQuoteDraft, mount });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabContactHelp = api;
    mountPhoneFields(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true });
    else mount(root.document);
  }
})(typeof window !== 'undefined' ? window : globalThis);
