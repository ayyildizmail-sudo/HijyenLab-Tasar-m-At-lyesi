/* Yabancı pazar akışı (?lang≠tr). Türkçede hiçbir şey yapmaz.
 * Kurallar (iş kararı): TL fiyat, KDV, il/ilçe ve Türkiye kargo hesabı gösterilmez; fiyat yerine "teklif iste".
 * En az sipariş 1 palet = 36 koli; altında form gönderilmez, ürün karıştırmak isteyen e-posta ile yazar. Adet koli ile girilir.
 * Özel koku en az 2 palet (72 koli); Oshibori'de 1 palet (36 koli) (Fragrance.customPallets). Baskılı: üretim 25 gün, nakliye teklifte. Baskısız: 5 günde hazır (özel kokuda teslim tarihi siparişte teyit edilir).
 * Numune ücretsiz, kargo müşteriye ait. Isıtıcı dolap fiyatsız gösterilir. Kur API'si çağrılmaz. */
(function (root) {
  'use strict';
  const PALLET_CARTONS = 36, CUSTOM_FRAGRANCE_CARTONS = 72, MAX_CARTONS = 2000;
  const WHATSAPP = '905425699869', PHONE_LABEL = '+90 542 569 98 69', EMAIL = 'info@hijyenlab.com';
  const REGIONS = 'AD AE AF AG AI AL AM AO AR AT AU AW AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MQ MR MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WS XK YE YT ZA ZM ZW'.split(' ');
  const pure = { PALLET_CARTONS, CUSTOM_FRAGRANCE_CARTONS, MAX_CARTONS, REGIONS,
    // Koli sayısı kuralı; hata yoksa ''. Metinler Türkçe kaynak anahtarlarıdır (HLI18n.t ile çevrilir).
    // Özel koku alt sınırı (koli): ürüne göre palet × 36 (Oshibori 1 palet, diğerleri 2 palet).
    customCartons(productId) { const pallets = root.Fragrance?.customPallets?.(productId) ?? (productId === 'OSHIBORI' ? 1 : 2); return pallets * PALLET_CARTONS; },
    cartonError(cartons, customFragrance, productId) {
      if (!Number.isSafeInteger(cartons) || cartons < 1 || cartons > MAX_CARTONS) return 'Koli sayısını 36 ile 2.000 arasında bir tam sayı olarak yazın.';
      if (cartons < PALLET_CARTONS) return 'En az 1 palet (36 koli) gerekir.';
      if (customFragrance && cartons < pure.customCartons(productId)) return pure.customCartons(productId) === PALLET_CARTONS ? 'Özel koku için en az 1 palet (36 koli) gerekir.' : 'Özel koku için en az 2 palet (72 koli) gerekir.';
      return '';
    },
    countries(locale) {
      let names; try { names = new Intl.DisplayNames([locale], { type: 'region' }); } catch { names = null; }
      return REGIONS.map(code => ({ code, name: (names && names.of(code)) || code })).sort((a, b) => a.name.localeCompare(b.name, locale));
    }
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = pure; return; }
  root.HijyenLabForeignMarket = pure;
  const I = root.HLI18n;
  if (!I || !I.abroad) return;
  const doc = root.document, t = (s, v) => I.t(s, v), $ = id => doc.getElementById(id);
  const fmt = n => I.number(n);

  // Türkiye'ye özel hesaplar devre dışı: TCMB kuru alınmaz, yardım mesajı fiyat taşımaz.
  root.ensureOshiboriRate = function () {};
  root.getHijyenLabSummaryHelpContext = function () { return null; };

  function el(tag, props, ...children) { const e = doc.createElement(tag); Object.assign(e, props || {}); for (const c of children) if (c !== null && c !== undefined) e.append(c); return e; }
  function product() { try { return root.ProductCatalog?.get?.(root.selectedProductId) || null; } catch { return null; } }
  function productId() { return root.selectedProductId || 'BM12'; }
  function cartonSize() { try { return root.ProductCatalog.rules(productId()).unitsPerBox; } catch { return null; } }
  function unprinted() { return root.selectedPrintMode === 'unprinted'; }
  function productLabel() { const p = product(); return p ? t(p.label) : productId(); }
  function fragranceInfo() { try { return typeof root.fragranceSnapshot === 'function' ? root.fragranceSnapshot() : null; } catch { return null; } }
  function deliveryText() { return unprinted() && customFragrance() ? t('Teslim tarihi sipariş aşamasında teyit edilir.') : unprinted() ? t('Baskısız ürün: palet bazında, 5 günde hazır. Nakliye süresi teklifinizde bildirilir.') : t('Üretim süresi 25 gün. Nakliye süresi teklifinizde bildirilir.'); }
  function mail(subject, text) { return el('a', { href: root.HijyenLabContactHelp?.emailLink?.(subject) || 'mailto:' + EMAIL, textContent: text || EMAIL }); }
  // En az sipariş cümlesi + tıklanabilir e-posta; withSize: ürünün koli/palet adedi eklenir. Metin aynıysa DOM'a dokunulmaz.
  function fillMinimum(node, withSize) {
    const size = withSize ? cartonSize() : null;
    const detail = size ? sizeText(size) : '';
    if (!node || (node.dataset.minimum === 'x' + detail && node.childNodes.length)) return;
    node.dataset.minimum = 'x' + detail;
    node.replaceChildren(t('En az sipariş 1 palet (36 koli). Farklı ürünleri aynı palette birleştirmek isterseniz bize yazın:') + ' ', mail('Aynı palette farklı ürünler'), ...(detail ? [el('br'), detail] : []));
  }
  function sizeText(size) {
    return (size ? t('{product}: koli içi {carton} adet · 1 palet = {pallet} adet.', { product: productLabel(), carton: fmt(size), pallet: fmt(size * PALLET_CARTONS) }) : '').trim();
  }

  // 1) Açılış: tahmini teslim tarihi ve Türkiye minimumları yerine yurt dışı kuralları.
  function welcome() {
    const delivery = $('welcomeDelivery');
    if (delivery && !$('foreignDelivery')) delivery.after(el('p', { id: 'foreignDelivery', className: 'foreignNote' }));
    const minimum = $('personaMinimum');
    if (minimum && !$('foreignMinimum')) minimum.after(el('p', { id: 'foreignMinimum', className: 'foreignNote' }));
    if ($('foreignDelivery')) $('foreignDelivery').textContent = deliveryText();
    if ($('foreignMinimum')) fillMinimum($('foreignMinimum'), true);
  }

  // 2) Fiyat sayfası yerine teklif isteği.
  let panel = null, sent = false, sending = false, thanked = false, capabilities = null, tried = false, pendingDraft = null;
  function errorLine(id) { return el('p', { id: id + 'Error', className: 'foreignError', hidden: true }); }
  function field(id, label, input, hint) { input.id = id; const l = el('label', { className: 'foreignField', htmlFor: id }, el('span', { textContent: label })); l.append(input); if (hint) l.append(el('small', { textContent: hint })); return l; }
  // Koli/palet görseli (yazısız): 1 palet = 36 koli. Küçük durur, dokununca büyür; yazı her dilde metin olarak verilir.
  function pallet() {
    const img = el('img', { src: 'assets/palet-36.jpg', alt: t('1 palet = 36 koli · yükseklik yaklaşık 195 cm'), width: 64, height: 82, loading: 'lazy', decoding: 'async' });
    const zoom = el('button', { type: 'button', className: 'foreignPalletZoom' }, img);
    zoom.setAttribute('aria-expanded', 'false');
    const box = el('div', { className: 'foreignPallet' }, zoom, el('p', { id: 'fqMinimum', className: 'foreignNote' }));
    zoom.onclick = () => { const big = box.classList.toggle('big'); zoom.setAttribute('aria-expanded', String(big)); };
    return box;
  }
  function build() {
    const pricing = $('pricing');
    if (!pricing || panel) return;
    const cartons = el('input', { type: 'number', min: String(PALLET_CARTONS), max: String(MAX_CARTONS), step: '1', inputMode: 'numeric', value: String(PALLET_CARTONS), required: true });
    const units = el('output', { id: 'fqUnits', className: 'foreignUnits' });
    const cartonsWarn = el('p', { id: 'fqCartonsWarn', className: 'foreignWarn' }); cartonsWarn.setAttribute('aria-live', 'polite');
    const country = el('select', { required: true, autocomplete: 'country' });
    country.append(el('option', { value: '', textContent: t('Ülke seçin') }));
    for (const c of pure.countries(I.locale)) { const o = el('option', { value: c.code, textContent: c.name }); o.setAttribute('data-no-i18n', ''); country.append(o); }
    const company = el('input', { type: 'text', maxLength: 120, autocomplete: 'organization', required: true });
    const name = el('input', { type: 'text', maxLength: 120, autocomplete: 'name', required: true });
    const email = el('input', { type: 'email', maxLength: 254, autocomplete: 'email', required: true });
    const phone = el('input', { type: 'tel', maxLength: 32, autocomplete: 'tel' });
    for (const [mine, theirs] of [[company, 'customerName'], [name, 'contactName']]) if ($(theirs)?.value) mine.value = $(theirs).value;
    const consent = el('input', { type: 'checkbox', id: 'fqConsent' });
    const consentLabel = el('label', { className: 'requestConsent', htmlFor: 'fqConsent' }, consent, el('span', { textContent: t('Yukarıdaki bilgilerle talebimin kaydedilmesine ve talebim için benimle iletişime geçilmesine izin veriyorum.') }));
    const privacy = el('p', { className: 'hint' }, el('a', { href: 'kvkk-' + I.lang + '.html', target: '_blank', rel: 'noopener', textContent: t('KVKK Aydınlatma Metni') }));
    const send = el('button', { type: 'button', id: 'fqSend', className: 'primary full', textContent: t('Teklif isteğimi gönder') });
    const whatsapp = el('a', { id: 'fqWhatsApp', className: 'foreignWhatsAppLink', target: '_blank', rel: 'noopener', textContent: t('WhatsApp ile sor') });
    const statusLine = el('p', { id: 'fqStatus', role: 'status' });
    const heaterHost = el('div', { id: 'fqHeater' });
    panel = el('section', { id: 'foreignQuote', className: 'foreignQuote' },
      el('h2', { id: 'fqProduct' }),
      el('p', { id: 'fqDelivery', className: 'foreignNote' }),
      field('fqCartons', t('Koli sayısı'), cartons), units,
      cartonsWarn,
      pallet(),
      el('p', { id: 'fqFragrance', className: 'foreignNote' }),
      field('fqCountry', t('Ülke'), country), errorLine('fqCountry'),
      field('fqCompany', t('Firma adı'), company), errorLine('fqCompany'),
      field('fqName', t('Adınız'), name), errorLine('fqName'),
      field('fqEmail', t('E-posta'), email), errorLine('fqEmail'),
      field('fqPhone', t('Telefon / WhatsApp (isteğe bağlı)'), phone), errorLine('fqPhone'),
      el('p', { className: 'hint', textContent: t('Fiyat teklifinizi kısa sürede iletiyoruz. Bu form sipariş değildir; ödeme alınmaz.') }),
      // Isıtıcı isteğe bağlı ek üründür; iletişim bilgilerinden sonra, onaydan önce sorulur.
      heaterHost,
      el('p', { id: 'fqLogoNote', className: 'hint', textContent: t('Logo dosyanız bu formla gönderilmez; teklif için sizden ayrıca isteyeceğiz.') }),
      consentLabel, errorLine('fqConsent'), privacy, statusLine, send, whatsapp);
    pricing.querySelector('h1')?.after(panel);
    const controls = { cartons, country, company, name, email, phone, consent, send, whatsapp, statusLine };
    panel.controls = controls;
    if (pendingDraft) { const saved = pendingDraft; pendingDraft = null; restoreForm(saved); }
    const refresh = () => sync();
    for (const c of [cartons, country, company, name, email, phone, consent]) { c.addEventListener('input', refresh); c.addEventListener('change', refresh); }
    send.addEventListener('click', submit);
  }
  function logoFiles() { return unprinted() ? [] : root.HijyenLabLogoFiles?.files?.() || []; }
  function cartonsValue() { const v = Number(panel.controls.cartons.value); return Number.isFinite(v) ? Math.round(v) : NaN; }
  // Teklif kodu (reorder.js) talebe eklenir; panelde bu kodla aranır. Yurt dışında TL fiyat gönderilmez.
  function quoteCodeField() { let code = null; try { code = root.HijyenLabReorder?.code?.(); } catch { code = null; } return typeof code === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(code) ? { quoteCode: code } : {}; }
  function finishLabel() { try { return typeof currentFilmFinish === 'function' ? root.FilmFinish.label(currentFilmFinish()) : ''; } catch { return ''; } }
  function customFragrance() { const f = fragranceInfo(); return f && f.id === 'other' ? String(f.customName || '').trim() : ''; }
  // Gönderilen isteğin özeti. Ürün, koli, koku, baskı, kaplama ya da iletişim değişince bu yeni bir istektir: teşekkür yazısı kalkar,
  // düğme açılır. Aynı bilgilere dönülürse istek yine gönderilmiş görünür.
  const sentRequests = new Set(), logoLost = new Set();
  function requestKey() {
    const c = panel.controls, ground = root.effectiveBackground?.() || '';
    return JSON.stringify([productId(), unprinted(), cartonsValue(), customFragrance() || fragranceInfo()?.id || '', inkLine(), unprinted() ? '' : ground, finishLabel(), root.HijyenLabHeaterOffer?.requestedQuantity(productId()) || 0, c.country.value, contact()]);
  }
  function syncSent() {
    sent = sentRequests.has(requestKey());
    if (sent && !thanked) { if (logoLost.has(requestKey())) say(t('Talebiniz alındı, ama logo dosyanız bize ulaşmadı. Lütfen dosyayı buradan gönderin:'), true); else say(t('Teşekkürler. Talebiniz alındı; fiyat teklifinizi kısa sürede iletiyoruz.')); }
    else if (!sent && thanked) say('');
    thanked = sent;
  }
  function sync() {
    if (!panel) return;
    const c = panel.controls, size = cartonSize(), n = cartonsValue(), custom = customFragrance();
    const customMin = pure.customCartons(productId());
    if (custom && document.activeElement !== c.cartons && n < customMin) c.cartons.value = String(customMin);
    $('fqProduct').textContent = productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'));
    $('fqLogoNote').hidden = unprinted() || logoFiles().length > 0;
    $('fqDelivery').textContent = deliveryText();
    fillMinimum($('fqMinimum'), true);
    const f = fragranceInfo();
    $('fqFragrance').textContent = custom ? (customMin === PALLET_CARTONS ? t('Özel koku: {name}. Özel koku en az 1 palettir ({cartons} koli).', { name: custom, cartons: customMin }) : t('Özel koku: {name}. Özel koku en az {pallets} palettir ({cartons} koli).', { name: custom, pallets: customMin / PALLET_CARTONS, cartons: customMin })) : (f && f.label ? t('Koku:') + ' ' + t(f.label) : '');
    const count = cartonsValue();
    const pallets = Math.round(count / PALLET_CARTONS * 100) / 100;
    $('fqUnits').textContent = size && Number.isSafeInteger(count) && count > 0 ? t(pallets === 1 ? '{cartons} koli × {carton} adet = {units} adet (1 palet)' : '{cartons} koli × {carton} adet = {units} adet ({pallets} palet)', { cartons: count, carton: size, units: count * size, pallets }) : '';
    // Koli sayısı yazılırken anında uyarı: geçersiz/özel koku alt sınırı hatası ya da 1 paletin altı bilgisi.
    const typed = String(c.cartons.value).trim() !== '', cartonProblem = typed ? pure.cartonError(count, !!custom, productId()) : '';
    const warn = $('fqCartonsWarn');
    if (Number.isSafeInteger(count) && count >= 1 && count < PALLET_CARTONS) fillMinimum(warn, false);
    else { delete warn.dataset.minimum; const text = cartonProblem || tried && !typed ? t(cartonProblem || pure.cartonError(NaN)) : ''; if (warn.textContent !== text) warn.textContent = text; }
    if (sentRequests.size) syncSent();
    mark();
    c.whatsapp.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message());
    c.send.disabled = sent || sending;
    // Isıtıcı dolap (BM21 hariç), fiyatsız; özet sayfasındaki blok buraya taşınır.
    const heater = $('heaterOffer');
    if (heater && heater.parentElement !== $('fqHeater')) $('fqHeater').append(heater);
    if (heater) heater.hidden = !root.HijyenLabHeaterOffer?.applies(productId());
  }
  // Bütün eksik/hatalı alanlar, formdaki sırayla: [denetim, hata satırı, mesaj].
  function problems() {
    const c = panel.controls, info = contact(), n = cartonsValue(), list = [];
    const add = (input, line, message) => { if (message) list.push([input, line, message]); };
    add(c.cartons, 'fqCartonsWarn', pure.cartonError(n, !!customFragrance(), productId()));
    add(c.country, 'fqCountryError', c.country.value ? '' : 'Ülkenizi seçin.');
    add(c.company, 'fqCompanyError', info.companyName ? '' : 'Firma adını yazın.');
    add(c.name, 'fqNameError', info.contactName ? '' : 'Adınızı yazın.');
    add(c.email, 'fqEmailError', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email) ? '' : 'Geçerli bir e-posta adresi yazın.');
    add(c.phone, 'fqPhoneError', info.phone && (!/^\+?[0-9 ()-]+$/.test(info.phone) || info.phone.replace(/\D/g, '').length < 7 || info.phone.replace(/\D/g, '').length > 15) ? 'Geçerli bir telefon numarası yazın.' : '');
    add(c.consent, 'fqConsentError', c.consent.checked ? '' : 'Devam etmek için izin kutusunu işaretleyin.');
    return list;
  }
  // İlk gönderme denemesinden sonra hatalı alan kırmızı kenar, aria-invalid ve altında bağlı hata metni alır; düzelince kalkar.
  function mark() {
    const c = panel.controls, bad = new Map((tried && !sent ? problems() : []).map(([input, line, message]) => [input, [line, message]]));
    if (!bad.has(c.cartons) && $('fqCartonsWarn').childNodes.length) bad.set(c.cartons, ['fqCartonsWarn', null]);
    for (const [input, line] of [[c.cartons, 'fqCartonsWarn'], [c.country, 'fqCountryError'], [c.company, 'fqCompanyError'], [c.name, 'fqNameError'], [c.email, 'fqEmailError'], [c.phone, 'fqPhoneError'], [c.consent, 'fqConsentError']]) {
      const entry = bad.get(input), node = $(line);
      if (entry) { if (input.getAttribute('aria-invalid') !== 'true') { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', line); } }
      else if (input.hasAttribute('aria-invalid')) { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
      if (line === 'fqCartonsWarn') continue;
      const text = entry ? t(entry[1]) : '';
      if (node.textContent !== text) node.textContent = text;
      if (node.hidden !== !text) node.hidden = !text;
    }
  }
  // Taslak (draft-ui.js): yalnız müşteri "taslağımı sakla" dediyse çağrılır; onay kutusu hiç saklanmaz.
  const DRAFT_FIELDS = ['cartons', 'country', 'company', 'name', 'email', 'phone'];
  pure.formSnapshot = function () {
    if (!panel) return pendingDraft;
    const out = { heater: root.HijyenLabHeaterOffer?.requestedQuantity(productId()) || 0 };
    for (const k of DRAFT_FIELDS) out[k] = String(panel.controls[k].value);
    return out;
  };
  function restoreForm(saved) {
    if (!saved) return;
    if (!panel) { pendingDraft = saved; return; }
    for (const k of DRAFT_FIELDS) if (typeof saved[k] === 'string') panel.controls[k].value = saved[k];
    if (saved.heater && root.HijyenLabHeaterOffer) { root.HijyenLabHeaterOffer.setRequested(saved.heater); const q = $('heaterQty'); if (q) q.value = String(saved.heater); $('heaterOffer')?.refreshHeater?.(); }
    sync();
  }
  pure.restoreForm = restoreForm;
  function contact() { const c = panel.controls; return { companyName: c.company.value.trim(), contactName: c.name.value.trim(), phone: c.phone.value.trim(), email: c.email.value.trim(), province: '', district: '' }; }
  function countryName(code) { try { return new Intl.DisplayNames([I.locale], { type: 'region' }).of(code); } catch { return code; } }
  function message() {
    const c = panel ? panel.controls : null, size = cartonSize(), n = c ? cartonsValue() : PALLET_CARTONS, f = fragranceInfo(), custom = customFragrance();
    const heater = root.HijyenLabHeaterOffer?.requestedQuantity(productId()) || 0;
    // Teklif kodu mesajda ve kayıtlı talepte aynıdır (reorder.js); müşterinin tekrar siparişinde aranır.
    let code = null;
    try { if (size && Number.isSafeInteger(n) && n > 0) code = root.HijyenLabReorder?.ensure?.({ p: productId(), l: product()?.label || productId(), f: custom ? 'Diğer' : f?.label || '', q: n * size, m: unprinted() ? 'unprinted' : 'printed' }) || null; } catch { code = null; }
    const lines = [I.lang === 'tr' ? 'Yurt dışı teslim için teklif' : t('Merhaba, fiyat teklifi almak istiyorum.'), t('Ürün:') + ' ' + productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'))];
    if (Number.isSafeInteger(n) && n > 0) lines.push(t('Koli sayısı:') + ' ' + fmt(n) + (size ? ' (' + fmt(n * size) + ' ' + t('adet') + ')' : ''));
    const inks = inkLine(); if (inks) lines.push(inks);
    if (custom) lines.push(t('Özel koku:') + ' ' + custom); else if (f?.label) lines.push(t('Koku:') + ' ' + t(f.label));
    if (finishLabel()) lines.push(t('Ambalaj kaplaması:') + ' ' + t(finishLabel()));
    if (heater) lines.push(t('Islak havlu ısıtıcısı BM41 (RTD-23A):') + ' ' + fmt(heater) + ' ' + t('adet'));
    if (c?.country.value) lines.push(t('Ülke:') + ' ' + countryName(c.country.value));
    if (c?.company.value.trim()) lines.push(t('Firma:') + ' ' + c.company.value.trim());
    if (c?.name.value.trim()) lines.push(t('Ad:') + ' ' + c.name.value.trim());
    if (c?.email.value.trim()) lines.push(t('E-posta:') + ' ' + c.email.value.trim());
    if (code) lines.push(t('Teklif kodu:') + ' ' + code);
    return lines.join('\n');
  }
  // "Baskı rengi sayısı: 2 · Renkli zemin": yalnız tasarım ya da müşteri beyanı varsa.
  function inkLine() {
    if (unprinted()) return '';
    let count = null, ground = null;
    try {
      const s = typeof state === 'undefined' ? null : state;
      if (s?.declaration) { count = s.declaration.count; ground = s.declaration.ground; }
      else if (s && (s.logo || s.photoLayout)) { count = $('inks')?.value === '' ? null : Number($('inks')?.value); ground = root.effectiveBackground?.() === '#ffffff' ? 'white' : 'colored'; }
    } catch { return ''; }
    if (!ground) return '';
    return t('Baskı rengi sayısı:') + ' ' + (Number.isSafeInteger(count) && count > 0 ? fmt(count) : '—') + ' · ' + t(ground === 'white' ? 'Beyaz zemin' : 'Renkli zemin');
  }
  // reach: gönderilemeyen talepte önce e-posta, sonra WhatsApp bağlantısı gösterilir.
  function say(text, reach) {
    const line = panel.controls.statusLine;
    line.replaceChildren(text);
    if (reach) line.append(' ', el('a', { href: root.HijyenLabContactHelp?.emailLink?.('Fiyat teklifi isteği', message()) || 'mailto:' + EMAIL, textContent: EMAIL }), ' · ', el('a', { href: panel.controls.whatsapp.href, target: '_blank', rel: 'noopener', textContent: 'WhatsApp' }));
  }
  // Yanıt vermeyen bağlantı formu kilitlemesin: 30 saniyede bırakılır, müşteri yeniden dener.
  async function request(path, options) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 30000);
    try { return await root.fetch(path, { credentials: 'same-origin', cache: 'no-store', signal: controller.signal, ...options }); } finally { clearTimeout(timer); }
  }
  // true: açık, false: kapalı, null: sorulamadı (bağlantı). Yalnız "açık" yanıtı saklanır; diğerleri sonraki basışta yeniden sorulur.
  async function leadEnabled() {
    if (capabilities) return true;
    let value;
    try { const r = await request('/api/lead-capabilities'); if (!r.ok) return null; value = await r.json(); } catch { return null; }
    if (value?.leadEnabled !== true || value.leadConsentVersion !== 'lead-v1') return false;
    capabilities = value; root.HijyenLabLogoFiles?.setEnabled(value.logoFiles === true); return true;
  }
  // Yanıtı alınamayan talep aynı numarayla yeniden gider; sunucu aynı numaralı aynı talebi ikinci kez kaydetmez.
  const unconfirmed = new Map();
  async function submit() {
    if (sent || sending) return;
    const c = panel.controls, n = cartonsValue(), custom = customFragrance(), info = contact();
    tried = true;
    const problem = problems();
    if (problem.length) { say(''); sync(); const target = problem[0][0]; target.focus({ preventScroll: true }); target.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    let base = null; try { base = root.getHijyenLabLeadRequestContext?.('contact_request') || null; } catch { base = null; }
    const size = cartonSize();
    if (!base || !size) { say(t('Talep hazırlanamadı. Lütfen bize yazın:'), true); return; }
    const standard = !custom && base.fragrance ? base.fragrance : null;
    const kind = !custom && standard && (base.printMode === 'unprinted' || base.design) ? 'complete' : 'contact_request';
    const payload = { kind, printMode: base.printMode, consent: { accepted: true, version: 'lead-v1' }, productId: base.productId, quantity: n * size, fragrance: custom ? null : standard, contact: info, design: base.printMode === 'unprinted' ? null : base.design, heaterQuantity: base.heaterQuantity || null, ...quoteCodeField(), market: { lang: I.lang, country: c.country.value, cartons: n, customFragrance: custom } };
    const key = requestKey(), content = JSON.stringify(payload);
    if (!unconfirmed.has(content)) unconfirmed.set(content, root.crypto.randomUUID());
    sending = true; c.send.disabled = true; say(t('Talebiniz gönderiliyor…'));
    try {
      const enabled = await leadEnabled();
      if (enabled === false) { say(t('Talep formu şu anda kullanılamıyor. Lütfen bize yazın:'), true); return; }
      if (enabled === null) throw Error('connection');
      const response = await request('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ requestId: unconfirmed.get(content), ...payload }) });
      if (!response.ok) throw Object.assign(Error('http'), { status: response.status });
      const requestId = unconfirmed.get(content), files = logoFiles();
      if (files.length) {
        say(t('Talebiniz kaydedildi. Logo dosyanız gönderiliyor…'));
        if (!await root.HijyenLabLogoFiles.send(requestId, files).catch(() => false) || files.missing) logoLost.add(key);
      }
      unconfirmed.delete(content); sentRequests.add(key); tried = false; thanked = false;
      if (requestKey() !== key) say('');
      root.HijyenLabAtolyeEvents?.send('hl_atolye_teklif', { hl_adim: 'talep' });
      root.HijyenLabStepHistory?.markSent();
    } catch (error) {
      if (error && error.status === 422) say(t('Bu ifade içerik kurallarımıza uygun değil. Lütfen metni düzenleyin; diğer seçimleriniz korunur.'));
      else say(t(error && error.status === 429 ? 'Şu anda çok sayıda talep geliyor; talebiniz kaydedilemedi. Lütfen bize yazın:' : 'Talebiniz gönderilemedi. Lütfen yeniden deneyin veya bize yazın:'), true);
    } finally { sending = false; sync(); }
  }

  // 3) Ücretsiz numune: kargo ücreti müşteriye aittir.
  function sample() {
    const form = $('sampleName')?.closest('form,section,dialog,div');
    if (form && !$('foreignSampleNote')) { const note = el('p', { id: 'foreignSampleNote', className: 'foreignNote', textContent: t('Numune ücretsizdir; kargo ücreti alıcıya aittir.') }); const first = form.querySelector('p'); if (first) first.after(note); else form.prepend(note); }
  }
  // Gizlilik bildirimi bağlantıları dilin kendi sayfasına gider (Türkçe kvkk.html aynen kalır).
  function links() { for (const a of doc.querySelectorAll('a[href="kvkk.html"]')) a.setAttribute('href', 'kvkk-' + I.lang + '.html'); }
  // Telefon numarası yurt dışında yalnız altbilgide durur.
  function footerPhone() { const f = doc.querySelector('footer'); if (f && !$('foreignPhone')) f.append(' · ', el('a', { id: 'foreignPhone', href: 'tel:+' + WHATSAPP, dir: 'ltr', textContent: PHONE_LABEL })); }
  // Özel koku seçildiyse gizli adet alanı yurt dışı alt sınırına (ürünün özel koku kolisi × koli içi adet) çekilir;
  // aynı kural (ör. en az 72 koli, Oshibori 36 koli) teklif isteğinde ayrıca uygulanır.
  function customQuantity() { const q = $('qty'), size = cartonSize(); if (!q || !customFragrance() || !size) return; const min = pure.customCartons(productId()) * size; if (Number(q.value) < min) { q.value = String(min); q.dispatchEvent(new root.Event('input', { bubbles: true })); q.dispatchEvent(new root.Event('change', { bubbles: true })); } }
  // Türkiye fiyat metinleri (birim fiyat, KDV notu, fiyat dökümü) yabancı dilde gizlenmekle kalmaz, sayfadan çıkarılır.
  function scrub() {
    for (const n of doc.querySelectorAll('[data-commercial-prices],[data-commercial-vat],[data-commercial-quantities],#pricing details.priceNotes,#pricing h2 > small,#domesticNote')) n.remove();
    for (const id of ['breakdown', 'deliveryNote']) { const e = $(id); if (e && e.childNodes.length) e.replaceChildren(); }
  }
  // Türkçe yurt dışı modunda (?teslim=yurtdisi) "fiyat" düğmeleri teklif isteğine döner (yabancı dillerde sözlük aynısını yapar).
  const TR_ABROAD = Object.freeze({ 'Tercihimi onayla ve fiyatı gör': 'Tercihimi onayla ve teklif iste', 'Görsel yüklemeden fiyat al': 'Görsel yüklemeden teklif iste', 'Fiyatı gör →': 'Teklif iste →', 'Fiyatınız': 'Teklif isteğiniz', 'Fiyat / teklif': 'Teklif isteği', 'Merhaba, fiyat teklifi almak istiyorum.': 'Merhaba, yurt dışı teslim için teklif almak istiyorum.' });
  function abroadWording() {
    if (I.lang !== 'tr') return;
    const w = doc.createTreeWalker(doc.body, root.NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { const k = n.nodeValue.trim(); if (Object.hasOwn(TR_ABROAD, k)) n.nodeValue = n.nodeValue.replace(k, TR_ABROAD[k]); }
  }
  // Yurt dışı formunda telefon isteğe bağlı, e-posta zorunlu; açılıştaki beklenti cümlesi buna uyar.
  function expectation() { const q = $('personaQuoteExpectation'), s = t('Teklif aşamasında işletme adı, ilgili kişi ve e-posta gerekir.'); if (q && q.textContent !== s) q.textContent = s; }
  function tick() { try { scrub(); abroadWording(); expectation(); links(); footerPhone(); customQuantity(); welcome(); build(); sync(); sample(); } catch (error) { root.console?.warn?.('[foreign-market]', error); } }
  function start() { tick(); for (const id of ['breakdown', 'deliveryNote']) { const e = $(id); if (e && root.MutationObserver) new root.MutationObserver(scrub).observe(e, { childList: true, characterData: true, subtree: true }); } root.setInterval(tick, 700); doc.addEventListener('change', () => setTimeout(tick, 0)); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})(typeof window !== 'undefined' ? window : globalThis);
