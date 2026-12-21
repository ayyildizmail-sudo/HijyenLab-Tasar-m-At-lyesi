/* Yabancı pazar akışı (?lang≠tr). Türkçede hiçbir şey yapmaz.
 * Kurallar (iş kararı): TL fiyat, KDV, il/ilçe ve Türkiye kargo hesabı gösterilmez; fiyat yerine "teklif iste".
 * En az sipariş 1 palet = 36 koli (ürünler aynı palette karışık olabilir); adet koli ile girilir.
 * Özel koku en az 2 palet (72 koli); Oshibori'de 1 palet (36 koli) (Fragrance.customPallets). Baskılı: üretim 25 gün, nakliye teklifte. Baskısız: 5 günde hazır.
 * Numune ücretsiz, kargo müşteriye ait. Isıtıcı dolap fiyatsız gösterilir. Kur API'si çağrılmaz. */
(function (root) {
  'use strict';
  const PALLET_CARTONS = 36, CUSTOM_FRAGRANCE_CARTONS = 72, MAX_CARTONS = 2000;
  const WHATSAPP = '905425699869';
  const REGIONS = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PS PT PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW'.split(' ');
  const pure = { PALLET_CARTONS, CUSTOM_FRAGRANCE_CARTONS, MAX_CARTONS, REGIONS,
    // Koli sayısı kuralı; hata yoksa ''. Metinler Türkçe kaynak anahtarlarıdır (HLI18n.t ile çevrilir).
    // Özel koku alt sınırı (koli): ürüne göre palet × 36 (Oshibori 1 palet, diğerleri 2 palet).
    customCartons(productId) { const pallets = root.Fragrance?.customPallets?.(productId) ?? (productId === 'OSHIBORI' ? 1 : 2); return pallets * PALLET_CARTONS; },
    cartonError(cartons, customFragrance, productId) {
      if (!Number.isSafeInteger(cartons) || cartons < 1 || cartons > MAX_CARTONS) return 'Koli sayısını 1 ile 2.000 arasında bir tam sayı olarak yazın.';
      if (customFragrance && cartons < pure.customCartons(productId)) return pure.customCartons(productId) === PALLET_CARTONS ? 'Özel koku için en az 1 palet (36 koli) gerekir.' : 'Özel koku için en az 2 palet (72 koli) gerekir.';
      return '';
    },
    countries(locale) {
      let names; try { names = new Intl.DisplayNames([locale], { type: 'region' }); } catch { names = null; }
      return REGIONS.map(code => ({ code, name: (names && names.of(code)) || code })).sort((a, b) => a.name.localeCompare(b.name, locale));
    },
    defaultCountry(languages) { for (const l of languages || []) { const m = /^[a-z]{2,3}[-_]([A-Z]{2})$/i.exec(String(l)); if (m && REGIONS.includes(m[1].toUpperCase())) return m[1].toUpperCase(); } return ''; }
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
  function deliveryText() { return unprinted() ? t('Baskısız ürün: palet bazında, 5 günde hazır. Nakliye süresi teklifinizde bildirilir.') : t('Üretim süresi 25 gün. Nakliye süresi teklifinizde bildirilir.'); }
  function minimumText() {
    const size = cartonSize();
    return t('En az sipariş 1 palettir (36 koli). Farklı ürünler aynı palette birleştirilebilir.') + (size ? ' ' + t('{product}: koli içi {carton} adet · 1 palet = {pallet} adet.', { product: productLabel(), carton: fmt(size), pallet: fmt(size * PALLET_CARTONS) }) : '');
  }

  // 1) Açılış: tahmini teslim tarihi ve Türkiye minimumları yerine yurt dışı kuralları.
  function welcome() {
    const delivery = $('welcomeDelivery');
    if (delivery && !$('foreignDelivery')) delivery.after(el('p', { id: 'foreignDelivery', className: 'foreignNote' }));
    const minimum = $('personaMinimum');
    if (minimum && !$('foreignMinimum')) minimum.after(el('p', { id: 'foreignMinimum', className: 'foreignNote' }));
    if ($('foreignDelivery')) $('foreignDelivery').textContent = deliveryText();
    if ($('foreignMinimum')) $('foreignMinimum').textContent = minimumText();
  }

  // 2) Fiyat sayfası yerine teklif isteği.
  let panel = null, sent = false, capabilities = null;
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
    const cartons = el('input', { type: 'number', min: '1', max: String(MAX_CARTONS), step: '1', inputMode: 'numeric', value: String(PALLET_CARTONS), required: true });
    const units = el('output', { id: 'fqUnits', className: 'foreignUnits' });
    const cartonsWarn = el('p', { id: 'fqCartonsWarn', className: 'foreignWarn' }); cartonsWarn.setAttribute('aria-live', 'polite');
    const country = el('select', { required: true, autocomplete: 'country' });
    country.append(el('option', { value: '', textContent: t('Ülke seçin') }));
    for (const c of pure.countries(I.locale)) country.append(el('option', { value: c.code, textContent: c.name }));
    country.value = pure.defaultCountry(root.navigator?.languages || [root.navigator?.language]);
    if (country.value === 'TR') country.value = '';
    const company = el('input', { type: 'text', maxLength: 120, autocomplete: 'organization', required: true });
    const name = el('input', { type: 'text', maxLength: 120, autocomplete: 'name', required: true });
    const email = el('input', { type: 'email', maxLength: 254, autocomplete: 'email', required: true });
    const phone = el('input', { type: 'tel', maxLength: 32, autocomplete: 'tel' });
    for (const [mine, theirs] of [[company, 'customerName'], [name, 'contactName']]) if ($(theirs)?.value) mine.value = $(theirs).value;
    const consent = el('input', { type: 'checkbox', id: 'fqConsent' });
    const consentLabel = el('label', { className: 'requestConsent', htmlFor: 'fqConsent' }, consent, el('span', { textContent: t('Yukarıdaki bilgilerle talebimin kaydedilmesine ve talebim için benimle iletişime geçilmesine izin veriyorum.') }));
    const privacy = el('p', { className: 'hint' }, el('a', { href: 'kvkk-' + I.lang + '.html', target: '_blank', rel: 'noopener', textContent: t('KVKK Aydınlatma Metni') }));
    const send = el('button', { type: 'button', id: 'fqSend', className: 'primary full', textContent: t('Teklif isteğimi gönder') });
    const whatsapp = el('a', { id: 'fqWhatsApp', className: 'outline full foreignWhatsApp waButton', target: '_blank', rel: 'noopener', textContent: t('WhatsApp ile sor') });
    const statusLine = el('p', { id: 'fqStatus', role: 'status' });
    const heaterHost = el('div', { id: 'fqHeater' });
    panel = el('section', { id: 'foreignQuote', className: 'foreignQuote' },
      el('h2', { id: 'fqProduct' }),
      el('p', { id: 'fqDelivery', className: 'foreignNote' }),
      field('fqCartons', t('Koli sayısı'), cartons), units,
      cartonsWarn,
      pallet(),
      el('p', { id: 'fqFragrance', className: 'foreignNote' }),
      field('fqCountry', t('Ülke'), country),
      field('fqCompany', t('Firma adı'), company),
      field('fqName', t('Adınız'), name),
      field('fqEmail', t('E-posta'), email),
      field('fqPhone', t('Telefon / WhatsApp (isteğe bağlı)'), phone),
      el('p', { className: 'hint', textContent: t('Fiyat teklifinizi kısa sürede iletiyoruz. Bu form sipariş değildir; ödeme alınmaz.') }),
      // Isıtıcı isteğe bağlı ek üründür; iletişim bilgilerinden sonra, onaydan önce sorulur.
      heaterHost,
      consentLabel, privacy, statusLine, send, whatsapp);
    pricing.querySelector('h1')?.after(panel);
    const controls = { cartons, country, company, name, email, phone, consent, send, whatsapp, statusLine };
    panel.controls = controls;
    const refresh = () => sync();
    for (const c of [cartons, country, company, name, email, phone, consent]) { c.addEventListener('input', refresh); c.addEventListener('change', refresh); }
    send.addEventListener('click', submit);
  }
  function cartonsValue() { const v = Number(panel.controls.cartons.value); return Number.isFinite(v) ? Math.round(v) : NaN; }
  // Teklif kodu (reorder.js) talebe eklenir; panelde bu kodla aranır. Yurt dışında TL fiyat gönderilmez.
  function quoteCodeField() { let code = null; try { code = root.HijyenLabReorder?.code?.(); } catch { code = null; } return typeof code === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(code) ? { quoteCode: code } : {}; }
  function customFragrance() { const f = fragranceInfo(); return f && f.id === 'other' ? String(f.customName || '').trim() : ''; }
  function sync() {
    if (!panel) return;
    const c = panel.controls, size = cartonSize(), n = cartonsValue(), custom = customFragrance();
    const customMin = pure.customCartons(productId());
    if (custom && document.activeElement !== c.cartons && n < customMin) c.cartons.value = String(customMin);
    $('fqProduct').textContent = productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'));
    $('fqDelivery').textContent = deliveryText();
    $('fqMinimum').textContent = minimumText();
    const f = fragranceInfo();
    $('fqFragrance').textContent = custom ? (customMin === PALLET_CARTONS ? t('Özel koku: {name}. Özel koku en az 1 palettir ({cartons} koli).', { name: custom, cartons: fmt(customMin) }) : t('Özel koku: {name}. Özel koku en az {pallets} palettir ({cartons} koli).', { name: custom, pallets: fmt(customMin / PALLET_CARTONS), cartons: fmt(customMin) })) : (f && f.label ? t('Koku:') + ' ' + t(f.label) : '');
    const count = cartonsValue();
    const pallets = Math.round(count / PALLET_CARTONS * 100) / 100;
    $('fqUnits').textContent = size && Number.isSafeInteger(count) && count > 0 ? t(pallets === 1 ? '{cartons} koli × {carton} adet = {units} adet (1 palet)' : '{cartons} koli × {carton} adet = {units} adet ({pallets} palet)', { cartons: fmt(count), carton: fmt(size), units: fmt(count * size), pallets: fmt(pallets) }) : '';
    // Koli sayısı yazılırken anında uyarı: geçersiz/özel koku alt sınırı hatası ya da 1 paletin altı bilgisi.
    const typed = String(c.cartons.value).trim() !== '', cartonProblem = typed ? pure.cartonError(count, !!custom, productId()) : '';
    $('fqCartonsWarn').textContent = cartonProblem ? t(cartonProblem) : typed && count >= 1 && count < PALLET_CARTONS ? t('Bu miktar 1 paletin (36 koli) altında. Farklı ürünlerle aynı palette birleştirebilir ya da koli sayısını artırabilirsiniz.') : '';
    c.whatsapp.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message());
    c.send.disabled = sent || !c.consent.checked;
    // Isıtıcı dolap (BM21 hariç), fiyatsız; özet sayfasındaki blok buraya taşınır.
    const heater = $('heaterOffer');
    if (heater && heater.parentElement !== $('fqHeater')) $('fqHeater').append(heater);
    if (heater) heater.hidden = !root.HijyenLabHeaterOffer?.applies(productId());
  }
  function contact() { const c = panel.controls; return { companyName: c.company.value.trim(), contactName: c.name.value.trim(), phone: c.phone.value.trim(), email: c.email.value.trim(), province: '', district: '' }; }
  function countryName(code) { try { return new Intl.DisplayNames([I.locale], { type: 'region' }).of(code); } catch { return code; } }
  function message() {
    const c = panel ? panel.controls : null, size = cartonSize(), n = c ? cartonsValue() : PALLET_CARTONS, f = fragranceInfo(), custom = customFragrance();
    const heater = root.HijyenLabHeaterOffer?.requestedQuantity(productId()) || 0;
    const lines = [t('Merhaba, fiyat teklifi almak istiyorum.'), t('Ürün:') + ' ' + productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'))];
    if (Number.isSafeInteger(n) && n > 0) lines.push(t('Koli sayısı:') + ' ' + fmt(n) + (size ? ' (' + fmt(n * size) + ' ' + t('adet') + ')' : ''));
    if (custom) lines.push(t('Özel koku:') + ' ' + custom); else if (f?.label) lines.push(t('Koku:') + ' ' + t(f.label));
    if (heater) lines.push(t('Islak havlu ısıtıcısı BM41 (RTD-23A):') + ' ' + fmt(heater) + ' ' + t('adet'));
    if (c?.country.value) lines.push(t('Ülke:') + ' ' + countryName(c.country.value));
    if (c?.company.value.trim()) lines.push(t('Firma:') + ' ' + c.company.value.trim());
    if (c?.name.value.trim()) lines.push(t('Ad:') + ' ' + c.name.value.trim());
    if (c?.email.value.trim()) lines.push(t('E-posta:') + ' ' + c.email.value.trim());
    return lines.join('\n');
  }
  function say(text) { panel.controls.statusLine.textContent = text; }
  async function leadEnabled() {
    if (capabilities) return capabilities.leadEnabled === true;
    try { const r = await root.fetch('/api/lead-capabilities', { credentials: 'same-origin', cache: 'no-store' }); capabilities = r.ok ? await r.json() : {}; } catch { capabilities = {}; }
    return capabilities.leadEnabled === true && capabilities.leadConsentVersion === 'lead-v1';
  }
  async function submit() {
    if (sent) return;
    const c = panel.controls, n = cartonsValue(), custom = customFragrance(), info = contact();
    const problem = pure.cartonError(n, !!custom, productId()) || (!c.country.value ? 'Ülkenizi seçin.' : '') || (!info.companyName ? 'Firma adını yazın.' : '') || (!info.contactName ? 'Adınızı yazın.' : '') || (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email) ? 'Geçerli bir e-posta adresi yazın.' : '') || (info.phone && (!/^\+?[0-9 ()-]+$/.test(info.phone) || info.phone.replace(/\D/g, '').length < 7 || info.phone.replace(/\D/g, '').length > 15) ? 'Geçerli bir telefon numarası yazın.' : '') || (!c.consent.checked ? 'Devam etmek için izin kutusunu işaretleyin.' : '');
    if (problem) { say(t(problem)); return; }
    let base = null; try { base = root.getHijyenLabLeadRequestContext?.('contact_request') || null; } catch { base = null; }
    const size = cartonSize();
    if (!base || !size) { say(t('Talep hazırlanamadı. Lütfen WhatsApp ile bize yazın.')); return; }
    if (!(await leadEnabled())) { say(t('Talep formu şu anda kullanılamıyor. Lütfen WhatsApp ile bize yazın.')); return; }
    const standard = !custom && base.fragrance ? base.fragrance : null;
    const kind = !custom && standard && (base.printMode === 'unprinted' || base.design) ? 'complete' : 'contact_request';
    const payload = { requestId: root.crypto.randomUUID(), kind, printMode: base.printMode, consent: { accepted: true, version: 'lead-v1' }, productId: base.productId, quantity: n * size, fragrance: custom ? null : standard, contact: info, design: base.printMode === 'unprinted' ? null : base.design, heaterQuantity: base.heaterQuantity || null, ...quoteCodeField(), market: { lang: I.lang, country: c.country.value, cartons: n, customFragrance: custom } };
    c.send.disabled = true; say(t('Talebiniz gönderiliyor…'));
    try {
      const response = await root.fetch('/api/leads', { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw Object.assign(Error('http'), { status: response.status });
      sent = true;
      root.HijyenLabAtolyeEvents?.send('hl_atolye_teklif', { hl_adim: 'talep' });
      root.HijyenLabStepHistory?.markSent();
      say(t('Teşekkürler. Talebiniz alındı; fiyat teklifinizi kısa sürede iletiyoruz.'));
    } catch (error) {
      say(error && error.status === 429 ? t('Şu anda çok sayıda talep geliyor; talebiniz kaydedilemedi. Bilgilerinizi WhatsApp ile hemen iletebilirsiniz.') : error && error.status === 422 ? t('Bu ifade içerik kurallarımıza uygun değil. Lütfen metni düzenleyin; diğer seçimleriniz korunur.') : t('Talebiniz gönderilemedi. Lütfen yeniden deneyin veya WhatsApp ile bize yazın.'));
    } finally { sync(); }
  }

  // 3) Ücretsiz numune: kargo ücreti müşteriye aittir.
  function sample() {
    const form = $('sampleName')?.closest('form,section,dialog,div');
    if (form && !$('foreignSampleNote')) { const note = el('p', { id: 'foreignSampleNote', className: 'foreignNote', textContent: t('Numune ücretsizdir; kargo ücreti alıcıya aittir.') }); const first = form.querySelector('p'); if (first) first.after(note); else form.prepend(note); }
  }
  // Gizlilik bildirimi bağlantıları dilin kendi sayfasına gider (Türkçe kvkk.html aynen kalır).
  function links() { for (const a of doc.querySelectorAll('a[href="kvkk.html"]')) a.setAttribute('href', 'kvkk-' + I.lang + '.html'); }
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
  function tick() { try { scrub(); abroadWording(); expectation(); links(); customQuantity(); welcome(); build(); sync(); sample(); } catch (error) { root.console?.warn?.('[foreign-market]', error); } }
  function start() { tick(); for (const id of ['breakdown', 'deliveryNote']) { const e = $(id); if (e && root.MutationObserver) new root.MutationObserver(scrub).observe(e, { childList: true, characterData: true, subtree: true }); } root.setInterval(tick, 700); doc.addEventListener('change', () => setTimeout(tick, 0)); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})(typeof window !== 'undefined' ? window : globalThis);
