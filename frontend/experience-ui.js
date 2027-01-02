/* Compact truthful progress and recoverable upload guidance. No form writes or network calls. */
(function (root) {
  'use strict';
  let renderStatus = null;
  function uploadFailure(message) {
    const raw = typeof message === 'string' ? message : '';
    if (/Dosya en fazla 8 MB olmalı/.test(raw)) return { short: 'Dosya çok büyük. En fazla 8 MB bir görsel seçin.', raw };
    if (/Dosya boş veya 8 MB sınırını/.test(raw)) return { short: 'Boş olmayan, en fazla 8 MB bir dosya seçin.', raw };
    if (/HEIC\/HEIF ve TIFF/.test(raw)) return { short: 'HEIC/HEIF ve TIFF açılamıyor. PNG, JPG veya PDF seçin.', raw };
    if (/Görsel boyutları bu cihaz/.test(raw)) return { short: 'Görsel boyutu uygun değil. Daha küçük bir görsel seçin.', raw };
    if (/Bu dosyanın görsel içeriği tanınamadı|Bu dosya çözülemedi|Görsel okunamadı|Görsel dönüştürülemedi|JPEG (başlığı geçersiz|dosyası eksik|boyutu eksik)|WebP dosyası eksik|HEIF\/AVIF başlığı geçersiz|Bu BMP çeşidi desteklenmiyor/.test(raw)) return { short: 'Bu dosya açılamadı. PNG, JPG, SVG veya PDF olarak yeniden seçin.', raw };
    if (/Bu görselden temiz logo ayrılamadı|Bu fotoğraftaki marka ayrıntılarının tamamını/.test(raw)) return { short: 'Logo net ayrılamadı. Daha net bir görsel veya logo dosyası seçin.', raw };
    if (/^Bu PDF şifreli/.test(raw)) return { short: 'Bu PDF şifreli. Şifresiz bir kopyasını yükleyin.', raw };
    if (/^SVG |Geçerli bir SVG seçin/.test(raw)) return { short: 'Bu SVG dosyası açılamadı. PNG, JPG veya PDF olarak yükleyin.', raw };
    if (/Dosya türü desteklenmiyor|Yalnızca PNG, JPG veya SVG yükleyin/.test(raw)) return { short: 'Bu dosya türü açılamıyor. PNG, JPG, SVG veya PDF seçin.', raw };
    if (/en fazla 12 sayfalık PDF/.test(raw)) return { short: 'PDF en fazla 12 sayfa olabilir. İlgili sayfayı ayrı PDF olarak yükleyin.', raw };
    if (/^PDF sayfası açılamadı:/.test(raw)) return { short: 'PDF sayfası açılamadı. Başka bir sayfa veya dosya seçin.', raw };
    return null;
  }
  function onStatus(message) {
    const error = uploadFailure(message);
    if (renderStatus) renderStatus(error);
    return error ? error.short : message;
  }
  function stepFromPanels(visible) {
    if (visible('summary') || visible('pricing')) return 'quote';
    if (visible('fragrancePanel')) return 'fragrance';
    return 'design';
  }
  function mount(doc) {
    if (doc.getElementById('journeyProgress')) return;
    const main = doc.querySelector('main');
    if (!main) return;
    const progress = doc.createElement('div'); progress.id = 'journeyProgress';
    progress.setAttribute('role', 'navigation'); progress.setAttribute('aria-label', 'İşlem aşamaları');
    const list = doc.createElement('ol');
    const steps = new Map();
    for (const [key, label] of [['design', 'Tasarım'], ['fragrance', 'Koku'], ['quote', 'Teklif']]) {
      const item = doc.createElement('li'); item.textContent = label; item.dataset.step = key; steps.set(key, item); list.append(item);
    }
    progress.append(list);
    const header = main.querySelector('header');
    if (header) header.after(progress); else main.prepend(progress);
    const help = doc.createElement('section'); help.id = 'uploadRecovery'; help.hidden = true;
    help.setAttribute('aria-label', 'Görsel için yardım');
    const errorText = doc.createElement('p'); errorText.id = 'uploadRecoveryText'; errorText.setAttribute('role', 'alert');
    const actions = doc.createElement('div'); actions.className = 'uploadRecoveryActions';
    const change = doc.createElement('button'); change.type = 'button'; change.id = 'uploadRecoveryChange'; change.className = 'outline'; change.textContent = 'Görseli değiştir';
    change.onclick = () => doc.getElementById('unifiedUpload')?.click();
    const ask = doc.createElement('button'); ask.type = 'button'; ask.id = 'uploadRecoveryHelp'; ask.className = 'outline'; ask.textContent = 'Yardım iste';
    ask.onclick = () => doc.getElementById('contactWhatsApp')?.click();
    const price = doc.createElement('button'); price.type = 'button'; price.id = 'uploadRecoveryPrice'; price.className = 'primary'; price.textContent = 'Fiyatı gör →'; price.hidden = true;
    price.onclick = () => { help.hidden = true; root.HijyenLabLogoFiles?.continueWithPrice?.(); };
    actions.append(price, change, ask);
    const details = doc.createElement('details'); const summary = doc.createElement('summary'); summary.textContent = 'Hata ayrıntısı';
    const original = doc.createElement('p'); original.id = 'uploadRecoveryOriginal'; details.append(summary, original);
    help.append(errorText, actions, details); progress.after(help);
    let previousUploadError = '';
    renderStatus = error => {
      help.hidden = !error;
      if (error) {
        // Dosya bize gönderilebiliyorsa müşteriden başka dosya istenmez (logo-file.js).
        const held = root.HijyenLabLogoFiles?.held?.(error.raw) === true;
        errorText.textContent = held ? 'Dosyanız eklendi. Bu dosya ekranda gösterilemiyor; logonuzu pakete ekibimiz yerleştirir. Fiyat alıp talebinizi gönderebilirsiniz.' : error.short;
        price.hidden = !held; details.hidden = held; original.textContent = error.raw; details.open = false;
        if (error.raw !== previousUploadError) root.HijyenLabResponsiveJourney?.reveal('uploadRecovery');
      }
      previousUploadError = error?.raw || '';
    };
    const summaryPanel = doc.getElementById('summary');
    const discussion = doc.createElement('div'); discussion.id = 'summaryDiscussion';
    const discuss = doc.createElement('button'); discuss.type = 'button'; discuss.id = 'discussDesign'; discuss.className = 'primary full'; discuss.textContent = 'WhatsApp’tan gönder';
    const note = doc.createElement('p'); note.className = 'hint'; note.textContent = 'Mesajı önce görüp düzenlersiniz. Görsel otomatik gönderilmez; isterseniz JPG’yi indirip WhatsApp’ta kendiniz ekleyebilirsiniz.';
    const reviewPromise = doc.createElement('p'); reviewPromise.id = 'reviewPromise'; reviewPromise.className = 'hint'; reviewPromise.textContent = 'Tasarımcımız tasarımınızı 2 saat içinde kontrol eder.';
    const discussionError = doc.createElement('p'); discussionError.id = 'summaryDiscussionError'; discussionError.setAttribute('role', 'alert'); discussionError.hidden = true;
    discuss.onclick = () => {
      // Telefonda teklif görseli ve mesaj paylaş menüsüyle birlikte gider; dosya paylaşımı yoksa ya da açılamazsa sohbet açılır.
      const shared = shareQuote(doc);
      if (!shared) return openChat();
      discussionError.hidden = true;
      shared.then(result => {
        if (result === 'unsupported') openChat();
        else if (result === 'shared') { try { root.HijyenLabAtolyeEvents?.send('hl_atolye_paylas', { hl_yontem: 'sistem', hl_icerik: 'teklif' }); } catch { /* ölçüm isteğe bağlı */ } }
      });
    };
    // Telefonda doğrudan HijyenLab WhatsApp sohbeti (mesajda teklif kodu vardır); bilgisayarda önce mesaj penceresi.
    const openChat = () => {
      if (isTouch()) {
        const link = root.HijyenLabContactHelp?.summaryDirectLink?.();
        if (link) {
          discussionError.hidden = true;
          root.open(link, '_blank', 'noopener');
          try { root.HijyenLabAtolyeEvents?.send('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: 'mesaj' }); } catch { /* ölçüm isteğe bağlı */ }
          return;
        }
      }
      fallback();
    };
    const fallback = () => {
      // Bilgisayarda (dosya paylaşımı yok) teklif JPG'si önce indirilir; pencere ataçla eklemeyi anlatır.
      const download = !canShareFiles() && doc.getElementById('downloadQuote');
      const ready = !!download && !download.disabled;
      const opened = root.HijyenLabContactHelp?.openSummaryDraft?.({ attachNote: ready }) === true;
      if (opened && ready) { try { download.click(); } catch { /* Elle indirme düğmesi yerinde kalır. */ } }
      discussionError.hidden = opened;
      if (!opened) discussionError.textContent = 'Tasarım değişmiş olabilir. Teklif önizlemesini yeniden oluşturun.';
    };
    discussion.append(discuss, note, reviewPromise, discussionError);
    // Yardım çubuğundaki WhatsApp düğmesi her zaman HijyenLab sohbetini açar (HijyenLab rehberde kayıtlı olmasa da).
    root.HijyenLabContactHelp?.setSummaryHandler?.(() => { if (discuss.disabled) return false; openChat(); return true; });
    // Tek ana düğme toplamın hemen altında; diğer eylemler (kod, indir, ekibe gönder, düzenle) ikincil olarak altta kalır.
    if (summaryPanel) { const total = doc.getElementById('finalDetails'), back = doc.getElementById('summaryBack'); if (total) total.after(discussion); else if (back) back.before(discussion); else summaryPanel.append(discussion); }
    const visible = id => { const el = doc.getElementById(id); return !!el && !el.hidden; };
    function sync() {
      const current = stepFromPanels(visible);
      const blank = root.HijyenLabPrintMode?.get() === 'unprinted';
      const designLabel = blank ? 'Ürün' : 'Tasarım';
      if (steps.get('design').textContent !== designLabel) steps.get('design').textContent = designLabel;
      // Baskısız üründe logo yönergesi yoktur; dokunmatik ekranda ok tuşu yerine parmakla sürükleme anlatılır.
      const hint = doc.getElementById('packageKeyHint'), hintText = blank ? '' : isTouch() ? 'Logoyu parmağınızla sürükleyin.' : 'Logo eklendiğinde önizleme seçiliyken ok tuşlarıyla logoyu kaydırabilirsiniz; Shift ile daha büyük adım.';
      if (hint && hint.textContent !== hintText) hint.textContent = hintText;
      if (reviewPromise.hidden !== blank) reviewPromise.hidden = blank; // baskısız üründe tasarım yoktur
      if (steps.get('fragrance').hidden !== blank) steps.get('fragrance').hidden = blank;
      for (const [key, item] of steps) {
        if (key === current) { if (item.getAttribute('aria-current') !== 'step') item.setAttribute('aria-current', 'step'); }
        else item.removeAttribute('aria-current');
      }
      let ready = false;
      if (visible('summary')) { try { ready = !!root.getHijyenLabSummaryHelpContext?.(); } catch (_) { /* Invalid/unavailable snapshot fails closed. */ } }
      if (discuss.disabled !== !ready) discuss.disabled = !ready;
    }
    if (root.MutationObserver) new root.MutationObserver(sync).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden', 'src'] });
    doc.addEventListener('input', sync); doc.addEventListener('change', sync);
    doc.addEventListener('hijyenlab:quote-state', sync);
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    const existing = doc.getElementById('status')?.textContent;
    if (existing) onStatus(existing);
    sync();
  }
  function isTouch() { try { return !!root.matchMedia?.('(pointer: coarse)').matches; } catch { return false; } }
  // Telefonda paylaş menüsü: navigator.share({files}) yalnız dokunmatik cihazda ve dosya paylaşımı destekleniyorsa.
  function canShareFiles() {
    const nav = root.navigator;
    try { return !!(nav && nav.share && nav.canShare && root.matchMedia?.('(pointer: coarse)').matches && root.File && nav.canShare({ files: [new root.File([''], 'a.jpg', { type: 'image/jpeg' })] })); } catch { return false; }
  }
  function jpegFile(src) {
    const b64 = String(src).split(',')[1] || '', bin = root.atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    let name = 'HijyenLab-On-Teklif.jpg'; try { name = root.HijyenLabReorder?.fileName?.() || name; } catch { /* kodsuz ad kalır */ }
    return new root.File([bytes], name, { type: 'image/jpeg' });
  }
  // Paylaşım başlatıldıysa Promise ('shared' | 'cancelled' | 'unsupported'), başlatılamadıysa null döner (eski yol kullanılır).
  function shareQuote(doc) {
    if (!canShareFiles()) return null;
    const src = doc.getElementById('quoteImage')?.src || '';
    let text = null; try { text = root.HijyenLabContactHelp?.summaryDraftText?.(); } catch { text = null; }
    if (!text || !src.startsWith('data:image/jpeg')) return null;
    let file; try { file = jpegFile(src); if (!root.navigator.canShare({ files: [file] })) return null; } catch { return null; }
    return root.navigator.share({ files: [file], text }).then(() => 'shared', error => (error && error.name === 'AbortError' ? 'cancelled' : 'unsupported'));
  }
  const api = Object.freeze({ uploadFailure, onStatus, stepFromPanels, mount, canShareFiles, shareQuote, isTouch });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabExperience = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
