/* Tasarımı indirme ve ekiple paylaşma (10 Aralık 2026 kararı).
   - PNG ve PDF yalnız bu cihazda hazırlanır; hiçbir yere yüklenmez, sunucuda saklanmaz.
   - "Ekibime gönder": destekleyen cihazda görselin kendisi sistem paylaş menüsüyle gönderilir.
     Desteklemeyen cihazda görsel indirilir ve WhatsApp / e-posta hazır bir mesajla açılır.
   - Atölye bağlantısı tasarımı içermez; yalnız seçili ürünle atölyeyi açar.
   - Ana siteye ölçüm için hl_atolye_paylas {hl_yontem, hl_icerik} gider (görsel gitmez). */
(function (root) {
  'use strict';
  const PDF_FOOTER = 'HijyenLab · Görsel önizleme — baskıya hazır değildir';
  const enc = s => new TextEncoder().encode(s);
  // Tek sayfalık, A4 yatay PDF: sayfaya ortalanmış tek JPEG görsel (DCTDecode). Yazı tipi gömülmez; metin görselin içindedir.
  function buildPdf(jpeg, width, height) {
    const pageW = 842, pageH = 595, margin = 28, scale = Math.min((pageW - 2 * margin) / width, (pageH - 2 * margin) / height);
    const w = +(width * scale).toFixed(2), h = +(height * scale).toFixed(2), x = +((pageW - w) / 2).toFixed(2), y = +((pageH - h) / 2).toFixed(2);
    const content = `q ${w} 0 0 ${h} ${x} ${y} cm /Im0 Do Q`;
    const parts = [], offsets = [];
    let length = 0;
    const push = chunk => { const bytes = typeof chunk === 'string' ? enc(chunk) : chunk; parts.push(bytes); length += bytes.length; };
    const object = (n, body) => { offsets[n] = length; push(`${n} 0 obj\n`); for (const b of [].concat(body)) push(b); push('\nendobj\n'); };
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    object(1, '<< /Type /Catalog /Pages 2 0 R >>');
    object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    object(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    object(4, [`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream']);
    object(5, `<< /Length ${enc(content).length} >>\nstream\n${content}\nendstream`);
    const xref = length;
    push(`xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    const out = new Uint8Array(length);
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  }
  function dataUrlBytes(dataURL) {
    const match = /^data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataURL || ''));
    if (!match) throw Error('Geçerli yerel görsel bulunamadı.');
    const binary = atob(match[2]), bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return { type: match[1], bytes };
  }
  function whatsappUrl(text) { return 'https://wa.me/?text=' + encodeURIComponent(text); }
  function mailtoUrl(subject, body) { return 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
  // Ana sitedeki atölye bölümüne, seçili ürünle gider. Tasarımın kendisi bağlantıda yoktur.
  // kaynak: bağlantının nereden geldiğini gösteren sabit kod (kişisel bilgi taşımaz).
  const SOURCES = { whatsapp: 'PAYLAS-WA', eposta: 'PAYLAS-EPOSTA', sistem: 'PAYLAS-MENU', baglanti: 'PAYLAS-LINK' };
  function atelierLink(lang, product, siteTarget, method) {
    const base = typeof siteTarget === 'function' ? siteTarget(lang) : 'https://www.hijyenlab.com/';
    const id = /^[A-Z0-9]{2,12}$/.test(String(product || '')) ? product : 'BM12';
    return base + '?urun=' + id + (SOURCES[method] ? '&kaynak=' + SOURCES[method] : '') + '#hl-atolye-uygulama';
  }
  const api = { PDF_FOOTER, buildPdf, dataUrlBytes, whatsappUrl, mailtoUrl, atelierLink };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabDesignShare = api;

  const doc = root.document, t = (s, v) => (root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t(s, v) : s);
  const fileBase = () => t('HijyenLab-tasarim-onizleme');
  const lang = () => (root.HLI18n && root.HLI18n.lang) || 'tr';
  const product = () => root.selectedProductId || 'BM12';
  const say = m => { if (typeof root.status === 'function') root.status(m); };
  const track = (method, content) => { try { root.HijyenLabAtolyeEvents && root.HijyenLabAtolyeEvents.send('hl_atolye_paylas', { hl_yontem: method, hl_icerik: content }); } catch { /* ölçüm isteğe bağlı */ } };
  function saveBytes(bytes, type, filename) {
    const url = URL.createObjectURL(new Blob([bytes], { type })), link = doc.createElement('a');
    try { link.href = url; link.download = filename; link.hidden = true; doc.body.append(link); link.click(); }
    finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); }
  }
  function loadImage(src) { return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => reject(Error('Görsel hazırlanamadı.')); img.src = src; }); }
  // Tasarım görseli + altta şerit: solda HijyenLab logosu, ortada "baskıya hazır değildir" notu, sağda web adresi.
  async function designImage(type) {
    const label = doc.querySelector('#design [data-product-label]'), caption = t(PDF_FOOTER) + (label && label.textContent ? ' · ' + t(label.textContent.trim()) : '');
    // Kiril harfler ayrı yazı tipi dosyasında: çizmeden önce yüklenmesi beklenir (en çok 3 sn).
    try { await Promise.race([doc.fonts.load('600 34px Blinker', caption), new Promise(r => setTimeout(r, 3000))]); } catch { /* yedek yazı tipiyle çizilir */ }
    const png = root.imageData(), [img, logo] = await Promise.all([loadImage(png), loadImage('assets/hijyenlab-logo-ekran.png')]), band = 96, edge = 40, c = doc.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight + band;
    const g = c.getContext('2d');
    // PNG'de tasarımın saydam zemini korunur; yalnız şerit beyazdır.
    const top = img.naturalHeight, middle = top + band / 2, logoH = 58, logoW = logoH * logo.naturalWidth / logo.naturalHeight;
    g.fillStyle = '#ffffff'; g.fillRect(0, type === 'image/png' ? top : 0, c.width, c.height); g.drawImage(img, 0, 0); g.drawImage(logo, edge, middle - logoH / 2, logoW, logoH);
    g.fillStyle = '#0b2286'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.font = '600 30px Blinker, Arial, sans-serif';
    const site = 'www.hijyenlab.com', left = edge + logoW + 30, right = c.width - edge - g.measureText(site).width - 30; g.fillText(site, c.width - edge, middle);
    g.textAlign = 'center'; g.font = '600 26px Blinker, Arial, sans-serif'; g.direction = (root.HLI18n && root.HLI18n.dir) || 'ltr';
    g.fillText(caption, (left + right) / 2, middle, right - left);
    return { dataURL: c.toDataURL(type, 0.92), width: c.width, height: c.height };
  }
  function guard() {
    if (typeof root.showContentSafetyBlock === 'function' && root.showContentSafetyBlock()) return false;
    const s = typeof state !== 'undefined' ? state : null;
    if (s && s.textPending && s.text && s.text.trim()) { if (typeof root.showDesignIssue === 'function') root.showDesignIssue(); return false; }
    const policy = typeof root.printPolicyError === 'function' ? root.printPolicyError() : '';
    if (policy) { say(policy); return false; }
    return true;
  }
  async function downloadPng() {
    if (!guard()) return;
    try { root.downloadLocalImage((await designImage('image/png')).dataURL, fileBase() + '.png'); track('png', 'tasarim'); say(t('İndirme başlatıldı. Baskıya hazır dosya değildir.')); }
    catch (e) { say(e && e.message ? e.message : t('İndirme başlatılamadı. Tarayıcınızın indirme iznini kontrol edip yeniden deneyin.')); }
  }
  async function downloadPdf() {
    if (!guard()) return;
    try { const j = await designImage('image/jpeg'); saveBytes(buildPdf(dataUrlBytes(j.dataURL).bytes, j.width, j.height), 'application/pdf', fileBase() + '.pdf'); track('pdf', 'tasarim'); say(t('PDF indirme başlatıldı. Baskıya hazır dosya değildir.')); }
    catch (e) { say(e && e.message ? e.message : t('İndirme başlatılamadı. Tarayıcınızın indirme iznini kontrol edip yeniden deneyin.')); }
  }
  // İçerik: tasarım (dosya oluşturulur) ya da teklif (ekrandaki teklif JPG'si).
  async function sharedFile(content) {
    if (content === 'teklif') {
      const src = doc.getElementById('quoteImage') && doc.getElementById('quoteImage').getAttribute('src');
      if (!src) throw Error(t('Önce teklif görselini oluşturun.'));
      let name = t('HijyenLab-On-Teklif') + '.jpg'; try { name = root.HijyenLabReorder?.fileName?.() || name; } catch { /* kodsuz ad kalır */ }
      return { dataURL: src, name };
    }
    const j = await designImage('image/jpeg');
    return { dataURL: j.dataURL, name: fileBase() + '.jpg' };
  }
  function message(content, method) {
    return (content === 'teklif'
      ? t('HijyenLab ön teklifim ekte. Birlikte değerlendirebilir miyiz?')
      : t('HijyenLab Tasarım Atölyesinde hazırladığım ambalaj tasarımı ekte. Görüşünüzü alabilir miyim?')) + '\n\n' + link(method);
  }
  const link = method => atelierLink(lang(), product(), root.HijyenLabSiteReturn && root.HijyenLabSiteReturn.target, method);
  async function shareSystem(content, menu) {
    if (content === 'tasarim' && !guard()) return;
    let file;
    try { file = await sharedFile(content); } catch (e) { say(e.message); return; }
    const { bytes, type } = dataUrlBytes(file.dataURL);
    let shareFile = null;
    try { shareFile = new File([bytes], file.name, { type }); } catch { shareFile = null; }
    const nav = root.navigator;
    if (shareFile && nav && typeof nav.share === 'function' && typeof nav.canShare === 'function' && nav.canShare({ files: [shareFile] })) {
      try { await nav.share({ files: [shareFile], title: t('Ambalaj tasarımı – HijyenLab'), text: message(content, 'sistem') }); track('sistem', content); return; }
      catch (e) { if (e && e.name === 'AbortError') return; /* izin yoksa (ör. iframe) seçeneklere geçilir */ }
    }
    menu.hidden = false;
    const first = menu.querySelector('button'); if (first) first.focus();
  }
  async function shareVia(method, content) {
    let file;
    try { file = await sharedFile(content); } catch (e) { say(e.message); return; }
    const { bytes, type } = dataUrlBytes(file.dataURL);
    saveBytes(bytes, type, file.name);
    const text = message(content, method);
    if (method === 'whatsapp') { root.open(whatsappUrl(text), '_blank', 'noopener'); say(t('Görsel indirildi. WhatsApp mesajına ekleyin.')); }
    else { root.location.href = mailtoUrl(t('Ambalaj tasarımı – HijyenLab'), text); say(t('Görsel indirildi. E-postaya ekleyin.')); }
    track(method, content);
  }
  async function copyLink(content) {
    const address = link('baglanti');
    try { await root.navigator.clipboard.writeText(address); say(t('Atölye bağlantısı kopyalandı. Bağlantı tasarımı içermez; görseli ayrıca ekleyin.')); track('baglanti', content); }
    catch { root.prompt(t('Bağlantıyı kopyalayın:'), address); track('baglanti', content); }
  }
  function button(label, cls, onClick) { const b = doc.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label; b.addEventListener('click', onClick); return b; }
  function shareMenu(content) {
    const menu = doc.createElement('div'); menu.className = 'shareMenu'; menu.hidden = true;
    menu.append(button('WhatsApp ile gönder', 'outline', () => shareVia('whatsapp', content)), button('E-posta ile gönder', 'outline', () => shareVia('eposta', content)), button('Atölye bağlantısını kopyala', 'outline', () => copyLink(content)));
    const note = doc.createElement('p'); note.className = 'hint'; note.textContent = 'Görsel cihazınıza indirilir; mesaja siz eklersiniz. Bağlantı tasarımı içermez.'; menu.append(note);
    return menu;
  }
  function install() {
    if (doc.getElementById('designShare')) return;
    // Tasarım ekranında tek dolu ana düğme kalsın: indir ve paylaş kapalı "Paylaş / indir" menüsünde durur.
    const box = doc.createElement('details'); box.id = 'designShare'; box.className = 'designShare';
    const h = doc.createElement('summary'); h.id = 'designShareTitle'; h.textContent = 'Paylaş / indir';
    const row = doc.createElement('div'); row.className = 'shareRow';
    const menu = shareMenu('tasarim');
    row.append(button('PNG indir', 'outline', downloadPng), button('PDF indir', 'outline', downloadPdf), button('Ekibime gönder', 'outline', () => shareSystem('tasarim', menu)));
    const hint = doc.createElement('p'); hint.className = 'hint'; hint.textContent = 'Dosyalar yalnız bu cihazda hazırlanır; hiçbir yere yüklenmez.';
    box.append(h, row, menu, hint);
    const details = doc.getElementById('simpleDetails'), actions = doc.querySelector('#design .actions');
    if (details && details.parentNode) details.parentNode.insertBefore(box, details);
    else if (actions && actions.parentNode) actions.parentNode.insertBefore(box, actions.nextSibling);
    else return;
    const quoteButton = doc.getElementById('downloadQuote');
    if (quoteButton && !doc.getElementById('quoteShare')) {
      const qbox = doc.createElement('div'); qbox.id = 'quoteShare'; qbox.className = 'designShare quoteShare';
      const qmenu = shareMenu('teklif');
      qbox.append(button('Teklifi ekibime gönder', 'outline full', () => shareSystem('teklif', qmenu)), qmenu);
      quoteButton.parentNode.insertBefore(qbox, (doc.getElementById('quoteDownloadPreview') || quoteButton).nextSibling);
    }
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
