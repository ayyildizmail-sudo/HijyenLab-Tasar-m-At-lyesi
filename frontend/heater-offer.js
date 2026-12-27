/* Optional towel warmer offer shown under every quote except the 7 × 12 wet wipe (BM21).
 * Kullanıcı kararı 27 Aralık 2026: seçilen ısıtıcı güncel TCMB döviz satış kuruyla TL'ye çevrilir, tam liraya yukarı
 * yuvarlanır ve kargosuyla birlikte teklif toplamına girer. Kur alınamazsa dolar fiyatıyla, toplam dışında yazılır. Facts come from the approved sales-assistant price list
 * (ek_urunler.ISITICI_RTD23A) and its product notes; no warranty, UV or sterilisation claims.
 * 11 Aralık 2026 site sahibi kararı: liste 360 $ + KDV; aynı teklifte havluyla %10 indirim → 324 $ + KDV.
 * İndirim yalnız ısıtıcıya; kargo adet başına 350 TL + KDV değişmez. Bu kutu her zaman havlu teklifinin altındadır. */
(function (root) {
  'use strict';
  const OFFER = Object.freeze({
    model: 'RTD-23A',
    // Ad biçimi (site sahibi kararı 11 Aralık 2026): ana kod BM41, model kodu parantez içinde.
    name: 'BM41 (RTD-23A)',
    title: 'İsteğe bağlı: Islak havlu ısıtıcısı BM41 (RTD-23A)',
    image: 'assets/isitici-rtd23a.jpg',
    listUsd: 360,
    towelUsd: 324,
    freightKurus: 35000,
    listPrice: '360 $',
    priceLine: 'Havluyla birlikte 324 $ + KDV (%10 indirim) · Kargo: adet başına 350 TL + KDV',
    foreignNote: 'Havluyla birlikte alırsanız ısıtıcıda %10 indirim',
    excluded: 'Yukarıdaki toplam tutara dahil değildir.',
    included: 'Toplam tutara dahildir.',
    choose: 'İşaretlerseniz teklifinize ve toplam tutara eklenir.',
    specs: Object.freeze([
      '60–70 ambalajlı ıslak havlu alır, yaklaşık 70–80°C’de sıcak tutar',
      '23 litre · 200 W · 220–230 V, 50/60 Hz',
      'Dış ölçü yaklaşık 45,2 × 28,5 × 35 cm (genişlik × derinlik × yükseklik)',
      'Silikon contalı kapak, iki çıkarılabilir paslanmaz tel sepet'
    ]),
    delivery: 'Teslim: havlu siparişinizle birlikte, tamamı aynı sevkiyatta gönderilir.',
    note: 'Görseldeki paketler temsilidir. Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı güncel TCMB döviz satış kuruyla hesaplanır, tam liraya yukarı yuvarlanır.'
  });
  const EXCLUDED_PRODUCTS = Object.freeze(['BM21']);
  const MAX_QUANTITY = 20;
  let requested = 0;
  function setRequested(n) { const v = Number.isSafeInteger(n) ? Math.max(0, Math.min(MAX_QUANTITY, n)) : 0; const changed = v !== requested; requested = v; if (changed && v) loadRate().then(() => { const pricing = root.document?.getElementById('pricing'); if (pricing && !pricing.hidden) root.calculate?.(); }); return changed; }
  function requestedQuantity(productId) { return applies(productId) ? requested : 0; }
  const money = kurus => (kurus / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
  const rateText = rate => rate.toLocaleString('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 6 }) + ' TL';
  // Birim TL: dolar × kur, tam liraya yukarı yuvarlanır (16.701,94 → 16.702). toFixed: 0,1+0,2 türü taşmalar bir lira eklemesin.
  function unitKurus(rate, usd = OFFER.towelUsd) { return Math.ceil(Number((usd * rate).toFixed(6))) * 100; }
  let fx = null, loading = null;
  function currentRate() { const now = root.OshiboriFX?.get?.(); if (now) fx = now; return fx; }
  // Seçilen ısıtıcının TL tutarı; seçim yoksa, yurt dışında ya da kur yoksa null.
  function cost(productId) {
    const quantity = requestedQuantity(productId), snapshot = quantity && root.HLI18n?.abroad !== true ? currentRate() : null;
    if (!snapshot) return null;
    const unit = unitKurus(snapshot.rate), goods = unit * quantity, freight = OFFER.freightKurus * quantity;
    return { quantity, unit, goods, freight, totalKurus: goods + freight, rate: snapshot.rate, rateDate: snapshot.rateDate };
  }
  // Fiyat listesine ve teklif görseline giren satırlar: [ad, açıklama, tutar].
  function rows(productId) {
    const n = requestedQuantity(productId), c = cost(productId);
    if (!n || root.HLI18n?.abroad === true) return [];
    if (!c) return [['Islak havlu ısıtıcısı', n + ' adet · güncel kur alınamadı, toplama dahil değildir', OFFER.towelUsd * n + ' $ + KDV']];
    return [['Islak havlu ısıtıcısı', n + ' × ' + money(c.unit) + ' · %10 indirimli', money(c.goods)], ['Isıtıcı kargosu', n + ' × ' + money(OFFER.freightKurus), money(c.freight)]];
  }
  // Kur yalnız ısıtıcı seçilince istenir.
  function loadRate() {
    if (root.HLI18n?.abroad === true || currentRate() || typeof root.OshiboriFX?.request !== 'function') return Promise.resolve();
    loading ||= root.OshiboriFX.request().then(currentRate, () => null).finally(() => { loading = null; });
    return loading;
  }
  // Line added to the customer's WhatsApp message; empty when nothing was requested.
  function requestLine(productId) { const n = requestedQuantity(productId), c = cost(productId); return c ? '\nEk ürün talebi: Islak havlu ısıtıcısı ' + OFFER.name + ' × ' + n + ' adet: ' + money(c.goods) + ' + kargo ' + money(c.freight) + ' (KDV hariç, %10 indirimli; teklif toplamına dahil; ' + OFFER.towelUsd + ' $ × TCMB döviz satış ' + rateText(c.rate) + ', ' + c.rateDate + '; havlularla aynı sevkiyatta)' : n ? '\nEk ürün talebi: Islak havlu ısıtıcısı ' + OFFER.name + ' × ' + n + ' adet (havluyla birlikte 324 $ + KDV / adet, %10 indirimli; liste fiyatı 360 $ + KDV; kargo adet başına 350 TL + KDV; teklif toplamına dahil değil; TL karşılığı sipariş günü TCMB döviz satış kuruyla; havlularla aynı sevkiyatta)' : ''; }
  function applies(productId) { return typeof productId === 'string' && productId.length > 0 && !EXCLUDED_PRODUCTS.includes(productId); }

  const QUOTE_HEIGHT = 520;
  // Draws the offer box on the quote canvas; returns the height used.
  function drawQuote(c, image, x, y, width, price = null) {
    const h = QUOTE_HEIGHT - 40;
    c.save();
    c.fillStyle = '#f4f8fc'; c.fillRect(x - 10, y, width + 20, h);
    c.strokeStyle = '#c6d9ec'; c.lineWidth = 2; c.strokeRect(x - 10, y, width + 20, h);
    const imgW = 380, imgH = Math.min(h - 40, imgW * image.height / image.width);
    c.drawImage(image, x + 10, y + (h - imgH) / 2, imgW, imgH);
    // %10 indirim etiketi (havlu teklifinde ısıtıcı her zaman indirimli fiyattadır).
    c.save(); c.translate(x + 30, y + (h - imgH) / 2 + 16); c.rotate(-0.07); c.fillStyle = '#e5262b'; c.fillRect(0, 0, 178, 44); c.fillStyle = '#fff'; c.font = 'bold 24px Blinker, Arial, sans-serif'; c.textAlign = 'left'; c.fillText('%10 İNDİRİM', 14, 31); c.restore();
    const tx = x + imgW + 40, tw = width - imgW - 50;
    c.textAlign = 'left'; c.fillStyle = '#071e49'; c.font = 'bold 27px Blinker, Arial, sans-serif'; c.fillText(OFFER.title, tx, y + 50, tw);
    c.fillStyle = '#647796'; c.font = '23px Blinker, Arial, sans-serif'; c.fillText(OFFER.listPrice, tx, y + 92); const lw = c.measureText(OFFER.listPrice).width; c.fillRect(tx, y + 84, lw, 2);
    c.fillStyle = '#075dc9'; c.font = 'bold 23px Blinker, Arial, sans-serif'; c.fillText(OFFER.priceLine, tx + lw + 12, y + 92, tw - lw - 12);
    c.fillStyle = price ? '#127a46' : '#9a3412'; c.font = 'bold 21px Blinker, Arial, sans-serif'; c.fillText(price ? OFFER.included + ' TCMB döviz satış: ' + rateText(price.rate) + ' (' + price.rateDate + ')' : OFFER.excluded, tx, y + 126, tw);
    c.fillStyle = '#334a66'; c.font = '21px Blinker, Arial, sans-serif';
    let ly = y + 172; for (const line of OFFER.specs) { c.fillText('• ' + line, tx, ly, tw); ly += 36; }
    c.fillStyle = '#334a66'; c.fillText('• ' + OFFER.delivery, tx, ly, tw); ly += 36;
    // Not (kur açıklaması dahil) sıkıştırılmadan satırlara bölünür.
    c.fillStyle = '#647796'; c.font = '18px Blinker, Arial, sans-serif';
    let line = '', ny = ly + 4;
    for (const word of OFFER.note.split(' ')) {
      const next = line ? line + ' ' + word : word;
      if (line && c.measureText(next).width > tw) { c.fillText(line, tx, ny, tw); ny += 24; line = word; } else line = next;
    }
    if (line) c.fillText(line, tx, ny, tw);
    if (requested) { c.fillStyle = '#127a46'; c.font = 'bold 22px Blinker, Arial, sans-serif'; c.fillText('✓ Müşteri talebi: ' + requested + ' adet ısıtıcı (toplama ' + (price ? 'dahil' : 'dahil değil') + ')', tx, ny + 38, tw); }
    c.restore();
    return QUOTE_HEIGHT;
  }

  // Tek satır: onay kutusu + "Ayrıntılar". Fotoğraf, fiyat ve özellikler yalnız Ayrıntılar açılınca görünür.
  function buildBlock(doc) {
    const box = doc.createElement('section'); box.id = 'heaterOffer'; box.hidden = true;
    const img = doc.createElement('img'); img.src = OFFER.image; img.alt = 'Islak havlu ısıtıcısı BM41 (RTD-23A), içinde ambalajlı ıslak havlular'; img.loading = 'lazy'; img.width = 900; img.height = 602;
    const badge = doc.createElement('span'); badge.className = 'heaterBadge'; badge.textContent = '%10 İNDİRİM';
    const photo = doc.createElement('div'); photo.className = 'heaterPhoto'; photo.append(img, badge);
    const body = doc.createElement('div');
    const h = doc.createElement('h2'); h.textContent = OFFER.title;
    const price = doc.createElement('p'); price.className = 'heaterPrice'; const was = doc.createElement('s'); was.textContent = OFFER.listPrice; price.append(was, ' ', OFFER.priceLine);
    const foreignNote = doc.createElement('p'); foreignNote.className = 'heaterForeignNote'; foreignNote.textContent = OFFER.foreignNote;
    const ex = doc.createElement('p'); ex.className = 'heaterExcluded'; ex.textContent = root.HLI18n?.abroad === true ? OFFER.excluded : OFFER.choose;
    const ul = doc.createElement('ul'); for (const line of OFFER.specs) { const li = doc.createElement('li'); li.textContent = line; ul.append(li); }
    const deliv = doc.createElement('li'); deliv.textContent = OFFER.delivery; ul.append(deliv);
    const note = doc.createElement('small'); note.textContent = OFFER.note;
    const row = doc.createElement('div'); row.className = 'heaterRow';
    const add = doc.createElement('input'); add.type = 'checkbox'; add.id = 'heaterAdd';
    const addLabel = doc.createElement('label'); addLabel.htmlFor = 'heaterAdd'; addLabel.className = 'heaterCheck';
    const addText = doc.createElement('span'); addText.textContent = 'Islak havlu ısıtıcısı da istiyorum';
    const addTag = doc.createElement('span'); addTag.className = 'heaterTag'; addTag.textContent = '%10 indirimli';
    const addWords = doc.createElement('span'); addWords.className = 'heaterWords'; addWords.append(addText, addTag);
    addLabel.append(add, addWords);
    const more = doc.createElement('details'); more.className = 'heaterMore';
    const moreHead = doc.createElement('summary'); moreHead.textContent = 'Ayrıntılar';
    const moreBody = doc.createElement('div'); moreBody.className = 'heaterMoreBody';
    more.append(moreHead, moreBody);
    row.append(addLabel, more);
    const picked = doc.createElement('div'); picked.className = 'heaterPicked'; picked.hidden = true;
    const label = doc.createElement('label'); label.textContent = 'Adet';
    const qty = doc.createElement('input'); qty.id = 'heaterQty'; qty.type = 'number'; qty.min = '1'; qty.max = String(MAX_QUANTITY); qty.step = '1'; qty.value = '1'; qty.inputMode = 'numeric'; label.append(qty);
    const said = doc.createElement('p'); said.id = 'heaterStatus'; said.setAttribute('role', 'status');
    picked.append(label);
    // Yabancı dilde fiyat satırı ve TL notu sayfaya hiç eklenmez (gizli metin olarak da kalmaz).
    const foreign = root.HLI18n?.abroad === true;
    if (foreign) note.textContent = 'Görseldeki paketler temsilidir.';
    body.append(h, ...(foreign ? [] : [price]), foreignNote, ex, ul, note); moreBody.append(photo, body);
    box.append(row, picked, said);
    let turn = 0;
    const refresh = async changed => {
      const mine = ++turn; add.checked = requested > 0; picked.hidden = requested === 0;
      if (changed && requested && !foreign && !currentRate()) { said.textContent = 'Güncel dolar kuru alınıyor…'; await loadRate(); if (mine !== turn) return; }
      // Yurt dışında toplam ve teklif görseli yok: talep, teklif isteğine eklenir; fiyat teklifte bildirilir.
      const saidKey = foreign ? '{n} adet ısıtıcı talebiniz teklif isteğinize eklendi. Fiyatı teklifte bildirilir.' : cost(root.selectedProductId) ? '{n} adet ısıtıcı teklifinize ve toplam tutara eklendi.' : '{n} adet ısıtıcı teklifinize eklendi. Güncel dolar kuru alınamadığı için toplam tutara dahil değildir.';
      said.textContent = requested ? (root.HLI18n ? root.HLI18n.t(saidKey, { n: Number(requested) }) : saidKey.replace('{n}', requested)) : '';
      if (changed && typeof root.renderQuoteSafely === 'function' && !doc.getElementById('summary')?.hidden) { root.calculate?.(); root.renderQuoteSafely(); }
    };
    add.addEventListener('change', () => {
      if (!add.checked) { refresh(setRequested(0)); return; }
      qty.value = '1'; refresh(setRequested(1));
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_isitici'); } catch { /* ölçüm isteğe bağlı */ }
    });
    qty.addEventListener('change', () => { const n = Math.round(Number(qty.value)); const v = Number.isFinite(n) && n >= 1 ? Math.min(MAX_QUANTITY, n) : 1; qty.value = String(v); refresh(setRequested(v)); });
    box.refreshHeater = () => refresh(false);
    return box;
  }

  function mount(doc) {
    const summary = doc.getElementById('summary');
    if (!summary || doc.getElementById('heaterOffer')) return;
    const box = buildBlock(doc);
    // Seçim WhatsApp mesajına girdiği için kutu gönder düğmesinden önce durur (quote-more.js yerini korur).
    const anchor = doc.getElementById('summaryDiscussion') || doc.getElementById('downloadQuote');
    if (anchor) anchor.before(box); else summary.append(box);
    // Yurt dışında kutu teklif formunun içindedir; orada özet ekranına bağlanmaz (gizlenip geri gelmesi sayfayı kaydırıp ilk dokunuşu boşa düşürüyordu).
    const sync = () => { const show = (!summary.hidden || !!box.closest?.('#foreignQuote')) && applies(root.selectedProductId); if (box.hidden === show) box.hidden = !show; };
    new root.MutationObserver(sync).observe(summary, { attributes: true, attributeFilter: ['hidden'] });
    doc.addEventListener('change', sync);
    sync();
  }

  const api = { OFFER, EXCLUDED_PRODUCTS, QUOTE_HEIGHT, MAX_QUANTITY, applies, drawQuote, mount, setRequested, requestedQuantity, requestLine, unitKurus, cost, rows, currentRate, loadRate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabHeaterOffer = api;
    const start = () => mount(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
