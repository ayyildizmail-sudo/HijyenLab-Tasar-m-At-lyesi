/* Isıtıcı dolap BM41 (RTD-23A) ayrı ürün olarak (11 Aralık 2026 kararı).
   - Logo yüklemeden açılır: ürün listesinden, ?urun=BM41 bağlantısından ya da ana site komutundan açılır.
   - Türkiye: 360 $ + KDV / adet; havluyla birlikte %10 indirimli 324 $ + KDV (11 Aralık 2026 site sahibi kararı).
     Kargo adet başına 350 TL + KDV (indirimsiz). Fiyatlar heater-offer.js ile aynıdır.
     Teklif WhatsApp mesajı ve bu cihazda hazırlanan JPG görsel olarak alınır.
   - Yurt dışı: fiyat gösterilmez (yalnız fiyatsız %10 indirim cümlesi); talep e-posta ya da WhatsApp ile iletilir.
   - Sunucuya hiçbir şey gönderilmez, hiçbir şey saklanmaz. Adet 1–20. */
(function (root) {
  'use strict';
  const ID = 'BM41';
  const MODEL = 'RTD-23A';
  const NAME = 'Islak havlu ısıtıcısı BM41 (RTD-23A)';
  const MAX_QUANTITY = 20;
  const UNIT_USD = 360;
  const TOWEL_USD = 324;
  const FREIGHT_TL = 350;
  const EMAIL = 'info@hijyenlab.com';
  const SPECS = Object.freeze([
    '60–70 ambalajlı ıslak havlu alır, yaklaşık 70–80°C’de sıcak tutar',
    '23 litre · 200 W · 220–230 V, 50/60 Hz',
    'Dış ölçü yaklaşık 45,2 × 28,5 × 35 cm (genişlik × derinlik × yükseklik)',
    'Silikon contalı kapak, iki çıkarılabilir paslanmaz tel sepet'
  ]);
  function clampQuantity(value) { const n = Math.round(Number(value)); return Number.isFinite(n) ? Math.min(MAX_QUANTITY, Math.max(1, n)) : 1; }
  function idFromQuery(search) { try { return String(new URLSearchParams(String(search || '')).get('urun') || '').trim().toUpperCase() === ID; } catch { return false; } }
  const group = n => n.toLocaleString('tr-TR');
  function totals(quantity) { const n = clampQuantity(quantity); return { quantity: n, usd: n * UNIT_USD, freightTl: n * FREIGHT_TL }; }
  const clean = v => typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120) : '';
  // Türkiye WhatsApp mesajı (Türkçe; müşteri kendisi gönderir).
  function turkishMessage(quantity, contact) {
    const t = totals(quantity), c = contact || {};
    const lines = ['Merhaba, ıslak havlu ısıtıcısı için teklif almak istiyorum.', 'Ürün: ' + NAME, 'Adet: ' + t.quantity,
      'Ön fiyat: ' + group(t.usd) + ' $ + KDV (' + t.quantity + ' × ' + UNIT_USD + ' $)', 'Havluyla birlikte alırsam: adet başına ' + TOWEL_USD + ' $ + KDV (%10 indirim)', 'Kargo: ' + group(t.freightTl) + ' TL + KDV (' + t.quantity + ' × ' + FREIGHT_TL + ' TL)'];
    for (const [label, value] of [['İşletme', c.company], ['İlgili kişi', c.name], ['Telefon', c.phone]]) { const v = clean(value); if (v) lines.push(label + ': ' + v); }
    return lines.join('\n');
  }
  // Yurt dışı talep mesajı (fiyatsız). Satırlar seçili dile çevrilir (HLI18n.message).
  function foreignMessage(quantity, contact) {
    const n = clampQuantity(quantity), c = contact || {};
    const lines = ['Merhaba, ıslak havlu ısıtıcısı için teklif almak istiyorum.', 'Ürün: ' + NAME, 'Adet: ' + n];
    for (const [label, value] of [['Firma', c.company], ['Ülke', c.country], ['E-posta', c.email]]) { const v = clean(value); if (v) lines.push(label + ': ' + v); }
    return lines.join('\n');
  }
  const api = { ID, MODEL, NAME, MAX_QUANTITY, UNIT_USD, TOWEL_USD, FREIGHT_TL, SPECS, clampQuantity, idFromQuery, totals, turkishMessage, foreignMessage };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  const doc = root.document;
  const i18n = root.HLI18n;
  const foreign = i18n?.abroad === true;
  const tr = s => (i18n ? i18n.t(s) : s);
  const msg = s => (i18n ? i18n.message(s) : s);
  const el = (tag, props = {}, ...children) => { const n = doc.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') n.className = v; else if (k in n) n[k] = v; else n.setAttribute(k, v); } n.append(...children.filter(c => c !== null && c !== undefined)); return n; };
  const events = () => root.HijyenLabAtolyeEvents;
  let quantity = 1, isOpen = false;

  const qty = el('input', { id: 'heaterProductQty', type: 'number', min: '1', max: String(MAX_QUANTITY), step: '1', value: '1', inputMode: 'numeric' });
  qty.setAttribute('aria-label', 'Isıtıcı adedi');
  const minus = el('button', { type: 'button', class: 'heaterStep', id: 'heaterProductMinus' }, '−'); minus.setAttribute('aria-label', 'Azalt');
  const plus = el('button', { type: 'button', class: 'heaterStep', id: 'heaterProductPlus' }, '+'); plus.setAttribute('aria-label', 'Artır');
  const field = (id, label, type, autocomplete) => { const input = el('input', { id, type, maxLength: 120, autocomplete }); return [el('label', {}, label, input), input]; };

  const section = el('section', { id: 'heaterProduct', hidden: true });
  section.setAttribute('aria-labelledby', 'heaterProductTitle');
  const back = el('button', { type: 'button', class: 'back heaterBack', id: 'heaterProductBack' }, '← Islak havlu ve mendil ürünleri');
  const product = el('article', { class: 'heaterProductCard' },
    // %10 indirim etiketi fotoğrafın köşesinde ve fiyatın yanında (11 Aralık 2026 kullanıcı isteği).
    el('div', { class: 'heaterPhoto' }, el('img', { loading: 'lazy', src: 'assets/isitici-rtd23a.jpg', alt: 'Islak havlu ısıtıcısı BM41 (RTD-23A), içinde ambalajlı ıslak havlular', width: 900, height: 602 }), el('span', { class: 'heaterBadge' }, '%10 İNDİRİM')),
    el('h1', { id: 'heaterProductTitle' }, NAME),
    foreign ? null : el('p', { class: 'heaterUnit' }, '360 $ + KDV / adet'),
    el('div', { class: 'heaterDeal' }, el('span', { class: 'heaterDealTag' }, '%10 İNDİRİM'), foreign ? el('strong', {}, 'Havluyla birlikte alırsanız ısıtıcıda %10 indirim') : el('span', { class: 'heaterDealText' }, el('small', {}, 'Havluyla birlikte'), el('strong', {}, '324 $ + KDV / adet'))),
    el('ul', {}, ...SPECS.map(s => el('li', {}, s))),
    el('small', {}, 'Görseldeki paketler temsilidir.'));
  const qtyCard = el('article', { class: 'heaterQtyCard' }, el('h2', {}, 'Kaç adet?'), el('div', { class: 'heaterQty' }, minus, qty, plus, el('span', { class: 'hint' }, 'En çok 20 adet')));
  const parts = [back, product, qtyCard];

  const usdOut = el('b', { id: 'heaterProductUsd' }), freightOut = el('b', { id: 'heaterProductFreight' }), totalOut = el('b', { id: 'heaterProductTotal' });
  const unitLabel = el('span', {}), freightLabel = el('span', {});
  let contactInputs;
  const action = el('a', { id: 'heaterProductRequest', class: 'primary full heaterRequest', target: '_blank', rel: 'noopener' });
  if (!foreign) {
    parts.push(el('article', { class: 'heaterPriceCard' }, el('h2', {}, 'Ön fiyat'),
      el('div', { class: 'priceRow' }, unitLabel, usdOut),
      el('div', { class: 'priceRow' }, freightLabel, freightOut),
      el('div', { class: 'priceRow total' }, el('span', {}, 'Toplam'), totalOut),
      el('p', { class: 'hint' }, 'Havluyla birlikte alırsanız ısıtıcı adet başına 324 $ + KDV (%10 indirim). Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır. Bu ön teklif 15 gün geçerlidir.')));
    const [company, companyInput] = field('heaterProductCompany', 'İşletme adı', 'text', 'organization');
    const [name, nameInput] = field('heaterProductName', 'İlgili kişi', 'text', 'name');
    const [phone, phoneInput] = field('heaterProductPhone', 'Telefon', 'tel', 'tel');
    contactInputs = { company: companyInput, name: nameInput, phone: phoneInput };
    action.textContent = 'WhatsApp ile teklif iste';
    const download = el('button', { type: 'button', id: 'heaterProductDownload', class: 'outline full' }, 'Teklif görselini indir (JPG)');
    download.onclick = () => downloadQuote();
    parts.push(el('article', { class: 'heaterContactCard' }, el('h2', {}, 'Teklif için bilgileriniz'), el('p', { class: 'hint' }, 'İsteğe bağlı. Yalnız WhatsApp mesajınıza ve teklif görseline eklenir; hiçbir yere kaydedilmez.'), el('div', { class: 'heaterFields' }, company, name, phone), action, download));
    const design = el('button', { type: 'button', id: 'heaterProductDesign', class: 'outline full' }, 'Islak havlu tasarla →');
    design.onclick = () => designTowels();
    parts.push(el('article', { class: 'heaterUpsell' }, el('h2', {}, 'Islak havlunuzu da tasarlamak ister misiniz?'), el('p', { class: 'hint' }, 'Havluyla birlikte ısıtıcı 324 $ + KDV olur (%10 indirim). Logonuzu yükleyin; seçtiğiniz ısıtıcı adedi havlu teklifinize eklenir ve havlularla aynı sevkiyatta gönderilir.'), design));
  } else {
    const [company, companyInput] = field('heaterProductCompany', 'Firma', 'text', 'organization');
    const [country, countryInput] = field('heaterProductCountry', 'Ülke', 'text', 'country-name');
    const [email, emailInput] = field('heaterProductEmail', 'E-posta', 'email', 'email');
    contactInputs = { company: companyInput, country: countryInput, email: emailInput };
    action.textContent = 'E-posta ile teklif iste';
    action.removeAttribute('target');
    const whatsapp = el('a', { id: 'heaterProductWhatsapp', class: 'outline full heaterRequest', target: '_blank', rel: 'noopener' }, 'WhatsApp ile teklif iste');
    parts.push(el('article', { class: 'heaterContactCard' }, el('h2', {}, 'Bilgileriniz'), el('p', { class: 'hint' }, 'Fiyat ve kargo ülkenize göre ekibimizce bildirilir.'), el('div', { class: 'heaterFields' }, company, country, email), action, whatsapp));
  }
  section.append(...parts);

  function contact() { const out = {}; for (const [k, input] of Object.entries(contactInputs)) out[k] = input.value; return out; }
  function sync() {
    qty.value = String(quantity);
    minus.disabled = quantity <= 1; plus.disabled = quantity >= MAX_QUANTITY;
    const help = root.HijyenLabContactHelp;
    if (!foreign) {
      const t = totals(quantity);
      unitLabel.textContent = 'Isıtıcı · ' + t.quantity + ' × 360 $'; usdOut.textContent = group(t.usd) + ' $ + KDV';
      freightLabel.textContent = 'Kargo · ' + t.quantity + ' × 350 TL'; freightOut.textContent = group(t.freightTl) + ' TL + KDV';
      totalOut.textContent = group(t.usd) + ' $ + ' + group(t.freightTl) + ' TL + KDV';
      if (help) action.href = help.messageLink(turkishMessage(quantity, contact()), { translated: true });
    } else {
      const text = msg(foreignMessage(quantity, contact()));
      action.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(tr('Isıtıcı teklif talebi') + ' · BM41 (RTD-23A)') + '&body=' + encodeURIComponent(text);
      const wa = doc.getElementById('heaterProductWhatsapp');
      if (wa && help) wa.href = help.messageLink(text, { translated: true });
    }
  }
  minus.onclick = () => { quantity = clampQuantity(quantity - 1); sync(); };
  plus.onclick = () => { quantity = clampQuantity(quantity + 1); sync(); };
  qty.onchange = () => { quantity = clampQuantity(qty.value); sync(); };
  for (const input of Object.values(contactInputs)) input.oninput = sync;
  // Düğme yalnız WhatsApp'ı ya da e-postayı açar; mesajın gönderildiği bilinmez, bu yüzden "talep" sayılmaz.
  for (const link of section.querySelectorAll('a.heaterRequest')) link.addEventListener('click', () => events()?.send('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: link.href.startsWith('mailto:') ? 'eposta' : 'mesaj' }));

  function loadImage(src) { return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = reject; img.src = src; }); }
  async function downloadQuote() {
    const [brand, photo] = await Promise.all([loadImage('assets/hijyenlab-logo.png'), loadImage('assets/isitici-rtd23a.jpg')]);
    const t = totals(quantity), c = contact();
    const canvas = doc.createElement('canvas'); canvas.width = 1400; canvas.height = 1240;
    const g = canvas.getContext('2d'), font = (w, s) => w + ' ' + s + 'px Blinker, Arial, sans-serif';
    g.fillStyle = '#fff'; g.fillRect(0, 0, 1400, 1240); g.fillStyle = '#1638c4'; g.fillRect(0, 0, 1400, 28);
    g.drawImage(brand, 70, 70, 280, 280 * brand.height / brand.width);
    g.fillStyle = '#0b2286'; g.font = font('bold', 46); g.fillText('Islak havlu ısıtıcısı ön teklifi', 70, 250);
    g.fillStyle = '#5f6b76'; g.font = font('', 24); g.fillText(new Date().toLocaleDateString('tr-TR') + ' · Bu ön teklif 15 gün geçerlidir.', 70, 292);
    g.drawImage(photo, 70, 340, 560, 560 * photo.height / photo.width);
    let y = 380; g.fillStyle = '#0b2286'; g.font = font('bold', 32); g.fillText(NAME, 670, y, 660);
    g.fillStyle = '#334a66'; g.font = font('', 23); y += 50; for (const s of SPECS) { g.fillText('• ' + s, 670, y, 660); y += 40; }
    y = 800; const row = (label, value, bold) => { g.font = font(bold ? 'bold' : '', bold ? 32 : 28); g.fillStyle = '#0b2286'; g.fillText(label, 70, y); g.textAlign = 'right'; g.fillText(value, 1330, y); g.textAlign = 'left'; g.fillStyle = '#e8eef5'; g.fillRect(70, y + 22, 1260, 2); y += 70; };
    row('Isıtıcı · ' + t.quantity + ' × 360 $', group(t.usd) + ' $ + KDV');
    row('Kargo · ' + t.quantity + ' × 350 TL', group(t.freightTl) + ' TL + KDV');
    row('Toplam', group(t.usd) + ' $ + ' + group(t.freightTl) + ' TL + KDV', true);
    g.fillStyle = '#127a46'; g.font = font('bold', 24); g.fillText('Havluyla birlikte alırsanız ısıtıcı adet başına 324 $ + KDV (%10 indirim).', 70, y); y += 40;
    g.fillStyle = '#5f6b76'; g.font = font('', 22); g.fillText('Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır.', 70, y, 1260); y += 34; g.fillText('Sipariş ve ödeme bu ekranda alınmaz.', 70, y, 1260); y += 50;
    const who = [['İşletme', c.company], ['İlgili kişi', c.name], ['Telefon', c.phone]].filter(([, v]) => clean(v)).map(([k, v]) => k + ': ' + clean(v));
    g.fillStyle = '#0b2286'; g.font = font('', 24); for (const line of who) { g.fillText(line, 70, y); y += 36; }
    g.fillStyle = '#5f6b76'; g.font = font('', 22); g.fillText('HijyenLab · ' + EMAIL + ' · ' + (root.HijyenLabContactHelp?.CONTACT.display || ''), 70, 1200);
    const a = doc.createElement('a'); a.href = canvas.toDataURL('image/jpeg', 0.9); a.download = 'hijyenlab-isitici-teklif.jpg'; doc.body.append(a); a.click(); a.remove();
    events()?.send('hl_atolye_teklif', { hl_adim: 'teklif_gorseli' });
  }

  const select = doc.getElementById('productSelect');
  function open() {
    if (!isOpen) { isOpen = true; section.hidden = false; doc.body.classList.add('heaterProductOpen'); events()?.send('hl_atolye_urun', { hl_urun: ID }); }
    if (select) select.value = ID;
    sync(); root.scrollTo?.(0, 0);
    return Promise.resolve(true);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false; section.hidden = true; doc.body.classList.remove('heaterProductOpen');
    if (select) select.value = root.selectedProductId || 'BM12';
  }
  function designTowels() {
    root.HijyenLabHeaterOffer?.setRequested(quantity);
    doc.getElementById('heaterOffer')?.refreshHeater?.();
    close();
    if (!root.HijyenLabHeaterOffer?.applies(root.selectedProductId) && typeof root.selectProduct === 'function') root.selectProduct(root.ProductCatalog?.defaultId || 'BM12');
    root.scrollTo?.(0, 0);
  }
  back.onclick = () => { close(); root.scrollTo?.(0, 0); };

  // Ürün listesine ekle; başka ürün seçilince (liste, ana site komutu, öneri) ısıtıcı ekranı kapanır.
  if (select && !select.querySelector('option[value="' + ID + '"]')) { select.append(el('option', { value: ID }, 'Islak havlu ısıtıcısı BM41')); }
  if (select) { const original = select.onchange; select.onchange = e => { if (select.value === ID) { open(); return; } close(); return original?.call(select, e); }; }
  if (typeof root.selectProduct === 'function') { const original = root.selectProduct; root.selectProduct = function (id) { if (id === ID) return open(); close(); return original.apply(this, arguments); }; }
  (doc.querySelector('main > header') || doc.querySelector('main')?.firstChild)?.after(section);
  root.HijyenLabHeaterProduct = Object.freeze({ ...api, open, close, isOpen: () => isOpen });
  if (idFromQuery(root.location?.search)) open();
})(typeof window !== 'undefined' ? window : globalThis);
