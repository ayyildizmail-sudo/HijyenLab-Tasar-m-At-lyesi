/* Reorder without an account: the quote summary gets an order code and a link. Opening the link shows the
 * same product, scent and last quantity; the customer changes the quantity and sends a WhatsApp message.
 * The link carries no image and no personal data. The design image is kept on this device only when the
 * customer already turned on draft saving. */
(function (root) {
  'use strict';
  const PRODUCTS = ['BM12', 'BM11', 'BM13', 'BM15', 'BM545', 'BM21', 'OSHIBORI'];
  const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const CODE = /^HL-[A-HJ-NP-Z2-9]{6}$/;
  const PHONE = '905425699869';
  const REORDER_DAYS = 20;
  const DB = 'hijyenlab-reorder', STORE = 'designs';
  const clean = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

  function newCode(random = n => root.crypto.getRandomValues(new Uint8Array(n))) {
    return 'HL-' + [...random(6)].map(b => ALPHABET[b % ALPHABET.length]).join('');
  }
  // Bağlantı her dilde Türkçe adları taşır (listed() onları tanır); çeviri yalnız ekranda ve mesajda yapılır.
  function b64(text) { return root.btoa(unescape(encodeURIComponent(text))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(text) { return decodeURIComponent(escape(root.atob(text.replace(/-/g, '+').replace(/_/g, '/')))); }

  function normalize(o) {
    if (!o || o.v !== 1 || !CODE.test(o.c) || !PRODUCTS.includes(o.p) || !Number.isSafeInteger(o.q) || o.q < 1 || o.q > 1000000 || !['printed', 'unprinted'].includes(o.m)) return null;
    const label = clean(o.l, 140), fragrance = clean(o.f, 140);
    if (!label) return null;
    return { v: 1, c: o.c, p: o.p, l: label, f: fragrance, q: o.q, m: o.m };
  }
  // Bağlantıdaki ad ekrana ve mesaja yazılmaz: ürün adı kodundan, koku yalnız kendi listemizden gelir
  // ("Flambeau": baskısız havluların sabit kokusunun kısa adı, fragrance-ui.js).
  // Böylece değiştirilmiş bir bağlantı sayfamızda başka bir yazı gösteremez.
  function listed(order) {
    if (!order) return null;
    /* eslint-disable @typescript-eslint/no-require-imports */
    const node = typeof module !== 'undefined' && module.exports;
    const catalog = node ? require('./product-catalog.js') : root.ProductCatalog, scents = node ? require('./fragrance.js') : root.Fragrance;
    /* eslint-enable @typescript-eslint/no-require-imports */
    const label = clean(catalog?.get?.(order.p)?.label, 140) || order.p, known = [...(scents?.CHOICES || []), { label: 'Flambeau' }].find(c => order.f === c.label || (c.id === 'other' && order.f.startsWith(c.label + ':')));
    return { ...order, l: label, f: known ? known.label : '' };
  }
  function encode(order) { const n = normalize(order); return n ? b64(JSON.stringify(n)) : null; }
  function decode(token) { try { return normalize(JSON.parse(unb64(String(token)))); } catch { return null; } }
  function linkFor(order, base) { const t = encode(order); return t ? base.split('#')[0] + '#tekrar=' + t : null; }
  function fromHash(hash) { const m = /^#tekrar=([A-Za-z0-9_-]{10,800})$/.exec(hash || ''); return m ? listed(decode(m[1])) : null; }

  // cartons: yurt dışında miktar koli olarak sorulur.
  function message(order, quantity, cartons) {
    const I = root.HLI18n, num = n => I?.foreign ? I.number(n) : n.toLocaleString('tr-TR'), unit = I?.foreign ? I.t('adet') : 'adet';
    return ['Merhaba, tekrar sipariş vermek istiyorum.', 'Teklif kodu: ' + order.c, 'Ürün: ' + (order.m === 'unprinted' ? 'Baskısız · ' : '') + order.l,
      'Koku: ' + (order.f || 'Belirtilmedi'), cartons ? 'Koli sayısı: ' + num(cartons) + ' (' + num(quantity) + ' ' + unit + ')' : 'Adet: ' + num(quantity), 'Önceki adet: ' + num(order.q)].join('\n');
  }

  function withStore(mode, fn) {
    return new Promise((resolve, reject) => {
      if (!root.indexedDB) return reject(Error('no idb'));
      const req = root.indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'code' });
      req.onerror = () => reject(req.error);
      req.onsuccess = () => { const db = req.result, tx = db.transaction(STORE, mode), r = fn(tx.objectStore(STORE)); tx.oncomplete = () => { db.close(); resolve(r && r.result); }; tx.onerror = () => { db.close(); reject(tx.error); }; };
    });
  }
  const saveImage = (code, image) => withStore('readwrite', s => s.put({ code, image, at: Date.now() }));
  const loadImage = code => withStore('readonly', s => s.get(code));
  // Madde 18a: görsel bu cihazda taslaklar gibi en çok 7 gün kalır; süresi geçen (veya cihaz saati geri alınmış) kayıt silinir.
  const IMAGE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  const fresh = (rec, now) => !!rec && Number.isFinite(rec.at) && rec.at <= now && now - rec.at < IMAGE_TTL_MS;
  const pruneImages = (now = Date.now()) => withStore('readwrite', s => {
    const all = s.getAll(); all.onsuccess = () => { for (const rec of all.result || []) if (!fresh(rec, now)) s.delete(rec.code); }; return all;
  });

  let current = null, currentKey = '', currentTotal = null;
  function code() { return current ? current.c : null; }
  // Ekrandaki tasarımın kimliği: ön yüz, ek logolar, arka yüz. Koda ve bağlantıya yazılmaz, yalnız "değişti mi" diye bakılır.
  function designKey(printed) {
    if (!printed) return '';
    let front = '', rear = null;
    try { front = root.designFingerprint?.() || ''; } catch { front = ''; }
    try { rear = root.rearQuoteSnapshot?.() || null; } catch { rear = null; }
    return [front, rear && { ...rear, revision: 0 }];
  }
  // Aynı teklif bilgisi için aynı kodu verir; ürün, adet, koku, tasarım ya da fiyat (o.t) değişince yeni kod üretir. Teklif görseli, mesaj ve tekrar sipariş aynı kodu kullanır.
  function ensure(o) {
    if (!o || !PRODUCTS.includes(o.p)) return null;
    // Toplamı yalnız teklif görseli bildirir; bildirmeyen çağrı (özet paneli, mesaj) son toplamı değiştirmez.
    const total = o.t === undefined ? currentTotal : o.t;
    const key = JSON.stringify([o.p, o.l, o.f, o.q, o.m, total, designKey(o.m !== 'unprinted')]);
    if (key !== currentKey || !current) {
      const next = normalize({ v: 1, c: newCode(), p: o.p, l: o.l, f: o.f, q: o.q, m: o.m || 'printed' });
      if (!next) return null;
      current = next; currentKey = key; currentTotal = total;
    }
    return current.c;
  }
  function fileName() { const c = code(); const base = root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t('HijyenLab-On-Teklif') : 'HijyenLab-On-Teklif'; return base + (c ? '-' + c : '') + '.jpg'; }

  function mount(doc) {
    pruneImages().catch(() => {});
    const summary = doc.getElementById('summary');
    if (summary && !doc.getElementById('reorderPanel')) {
      const panel = doc.createElement('section'); panel.id = 'reorderPanel'; panel.hidden = true;
      const h = doc.createElement('h2'); h.textContent = 'Teklif kodunuz';
      const codeEl = doc.createElement('p'); codeEl.id = 'reorderCode';
      const p = doc.createElement('p'); p.className = 'hint'; p.textContent = 'Bu bağlantıyı saklayın. Aynı ürünü tekrar istediğinizde bağlantıyı açın, sadece adedi yazın.';
      const row = doc.createElement('div'); row.className = 'reorderRow';
      const input = doc.createElement('input'); input.id = 'reorderLink'; input.readOnly = true; input.setAttribute('aria-label', 'Tekrar sipariş bağlantısı');
      const copy = doc.createElement('button'); copy.type = 'button'; copy.className = 'outline'; copy.textContent = 'Bağlantıyı kopyala';
      const done = doc.createElement('small'); done.id = 'reorderCopied'; done.setAttribute('role', 'status');
      copy.addEventListener('click', async () => {
        try { await root.navigator.clipboard.writeText(input.value); done.textContent = 'Kopyalandı.'; }
        catch { input.select(); done.textContent = 'Bağlantıyı seçtik; uzun basıp kopyalayabilirsiniz.'; }
      });
      row.append(input, copy); panel.append(h, codeEl, p, row, done);
      (doc.getElementById('summaryDiscussion') || doc.getElementById('finalDetails') || summary.firstChild).after(panel);
      const sync = () => {
        let ctx = null; try { ctx = root.getHijyenLabSummaryHelpContext?.(); } catch { ctx = null; }
        const pid = root.selectedProductId;
        // Madde 14: özet gizliyken kod silinmez; teklif görseli çizilirken ensure() ile oluşan kod burada da aynı kalır.
        if (!ctx || !PRODUCTS.includes(pid)) { if (!panel.hidden) panel.hidden = true; return; }
        if (!ensure({ p: pid, l: ctx.product, f: ctx.fragrance, q: ctx.quantity, m: ctx.printMode })) { panel.hidden = true; return; }
        if (codeEl.textContent !== current.c) {
          codeEl.textContent = current.c; input.value = linkFor(current, root.location.href); done.textContent = '';
          const img = doc.getElementById('finalImage')?.src;
          if (doc.getElementById('draftConsent')?.checked && img && img.startsWith('data:image/')) saveImage(current.c, img).catch(() => {});
        }
        if (panel.hidden) panel.hidden = false;
      };
      new root.MutationObserver(sync).observe(summary, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'src'] });
      sync();
    }
    const order = fromHash(root.location.hash);
    if (order && !doc.getElementById('reorderIncoming')) showIncoming(doc, order);
  }

  function minimumFor(order) {
    let rules = null; try { rules = root.ProductCatalog && order.p ? root.ProductCatalog.rules(order.p) : null; } catch { rules = null; }
    const m = rules ? (order.m === 'unprinted' ? rules.unitsPerBox : rules.minimum && rules.minimum.white) : null;
    return Number.isSafeInteger(m) && m > 0 ? m : 1;
  }

  // Tekrar siparişte teslim: baskılı yaklaşık 20 gün (klişe hazır), baskısız 5 gün (özel kokuda siparişte teyit); Oshibori'de Türkiye içinde sipariş aşamasında teyit edilir.
  function deliveryLine(order, now, abroad) {
    if (order.m === 'unprinted' && order.f === 'Diğer') return 'Teslim tarihi sipariş aşamasında teyit edilir.';
    if (order.m === 'unprinted') return abroad ? 'Baskısız ürün: palet bazında, 5 günde hazır. Nakliye süresi teklifinizde bildirilir.' : 'Tahmini teslim: yaklaşık 5 gün.';
    if (abroad) return 'Tekrar sipariş: 20 gün üretim + nakliye.';
    if (order.p === 'OSHIBORI') return 'Teslim tarihi sipariş aşamasında teyit edilir.';
    const date = root.HijyenLabWelcome?.deliveryDate?.(now, REORDER_DAYS);
    return 'Tahmini teslim: yaklaşık ' + REORDER_DAYS + ' gün' + (date ? ' (bugün onaylarsanız ' + date + ').' : '.');
  }

  function showIncoming(doc, order) {
    const main = doc.querySelector('main'); if (!main) return;
    const box = doc.createElement('section'); box.id = 'reorderIncoming';
    const h = doc.createElement('h2'); h.textContent = 'Tekrar sipariş · ' + order.c;
    const figure = doc.createElement('img'); figure.id = 'reorderImage'; figure.alt = 'Önceki tasarımınız'; figure.hidden = true;
    // Yurt dışında koli sorulur: en az 1 palet (36 koli), özel kokuda ürünün özel koku alt sınırı. Metin dilin sözlüğünden kurulur.
    const I = root.HLI18n, market = root.HijyenLabForeignMarket, t = s => I ? I.t(s) : s, num = n => I ? I.number(n) : n.toLocaleString('tr-TR');
    let size = null; try { size = I?.abroad && market ? root.ProductCatalog.rules(order.p).unitsPerBox : null; } catch { size = null; }
    const facts = doc.createElement('p'); facts.setAttribute('data-no-i18n', '');
    facts.textContent = (order.m === 'unprinted' ? t('Baskısız') + ' · ' : '') + t(order.l) + (order.f ? ' · ' + t('Koku:') + ' ' + t(order.f) : '') + ' · ' + t('Önceki adet:') + ' ' + num(order.q);
    const delivery = doc.createElement('p'); delivery.id = 'reorderDelivery'; delivery.textContent = deliveryLine(order, new Date(), !!I?.abroad);
    const label = doc.createElement('label'); label.textContent = size ? 'Koli sayısı' : 'Yeni adet';
    const qty = doc.createElement('input'); qty.id = 'reorderQty'; qty.type = 'number'; qty.min = '1'; qty.max = '1000000'; qty.step = '1'; qty.value = String(order.q); qty.inputMode = 'numeric';
    // Ürünün en düşük adedi: baskılıda beyaz zemin minimumu, baskısızda bir koli. Renkli zemin minimumu ekip teyidinde.
    const minimum = size ? (/^Diğer/.test(order.f) ? market.customCartons(order.p) : market.PALLET_CARTONS) : minimumFor(order); qty.min = String(minimum);
    if (size) { qty.max = String(market.MAX_CARTONS); qty.value = String(Math.min(market.MAX_CARTONS, Math.max(minimum, Math.ceil(order.q / size)))); }
    label.append(qty);
    const error = doc.createElement('p'); error.id = 'reorderError'; error.setAttribute('role', 'alert'); error.hidden = true;
    const send = doc.createElement('button'); send.type = 'button'; send.className = 'primary waButton'; send.textContent = 'WhatsApp ile tekrar sipariş ver';
    const note = doc.createElement('small'); note.textContent = 'Ekibimiz teklif kodunu önceki tasarımınızla eşleştirir. Fiyat ve minimum adet güncel listeye göre teyit edilir.';
    send.addEventListener('click', () => {
      const n = Number(qty.value);
      if (size) {
        const problem = market.cartonError(n, /^Diğer/.test(order.f), order.p) || (n < minimum ? 'En az 1 palet (36 koli) gerekir.' : '');
        if (problem) { error.textContent = t(problem); error.hidden = false; qty.focus(); return; }
      } else {
      if (!Number.isSafeInteger(n) || n < 1 || n > 1000000) { error.textContent = 'Geçerli bir adet yazın.'; error.hidden = false; qty.focus(); return; }
      if (n < minimum) { error.textContent = 'En az ' + minimum.toLocaleString('tr-TR') + ' adet sipariş verilebilir.'; error.hidden = false; qty.focus(); return; }
      }
      error.hidden = true;
      root.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(size ? message(order, n * size, n) : message(order, n))), '_blank', 'noopener');
    });
    const other = doc.createElement('button'); other.type = 'button'; other.className = 'linkButton'; other.textContent = 'Yeni tasarım yapmak istiyorum';
    other.addEventListener('click', () => { box.remove(); try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch {} });
    box.append(h, figure, facts, delivery, label, error, send, note, other);
    const nav = main.querySelector('nav'); if (nav) nav.before(box); else main.prepend(box);
    loadImage(order.c).then(rec => { if (fresh(rec, Date.now()) && typeof rec.image === 'string' && rec.image.startsWith('data:image/')) { figure.src = rec.image; figure.hidden = false; } }).catch(() => {});
  }

  const api = { newCode, encode, decode, linkFor, fromHash, message, normalize, minimumFor, deliveryLine, code, ensure, fileName, mount, pruneImages, IMAGE_TTL_MS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabReorder = api;
    const start = () => mount(root.document);
    // Yurt dışında koli kuralları foreign-market.js'ten gelir; o dosya sonra yüklenir.
    if (root.document.readyState === 'loading' || (root.HLI18n?.abroad && !root.HijyenLabForeignMarket)) root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
