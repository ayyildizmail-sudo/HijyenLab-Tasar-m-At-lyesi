/* Free sample request: customer fills name, business, phone, address and products. In Turkey the message opens in
 * WhatsApp; abroad (e-mail and country also required) it opens as an e-mail, WhatsApp is the second way. The customer sends it. Nothing is stored or sent automatically; no quantity is promised. */
(function (root) {
  'use strict';
  const PRODUCTS = Object.freeze([
    ['BM12', '25 × 30 cm Rulo Islak Havlu'], ['BM11', '30 × 30 cm Rulo Islak Havlu'], ['BM13', '30 × 35 cm Rulo Islak Havlu'],
    ['BM15', '25 × 25 cm Rulo Islak Havlu'], ['BM545', '20 × 25 cm Katlı Islak Havlu'], ['BM21', '7 × 12 cm Islak Mendil'],
    ['OSHIBORI', 'Oshibori Pamuk Havlu']
  ].map(Object.freeze));
  const PHONE = '905425699869';
  const clean = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

  function validate(input, abroad) {
    const name = clean(input.name, 80), phone = clean(input.phone, 25), address = clean(input.address, 300);
    // Yurt dışında ad tek parça olabilir (Japonca ve Çincede ad soyad bitişik yazılır); en az bir harf yeter.
    if (abroad ? !/\p{L}/u.test(name) : name.length < 3 || !/\s/.test(name)) return { field: 'sampleName', message: abroad ? 'Adınızı yazın.' : 'Adınızı ve soyadınızı yazın.' };
    if (!abroad && clean(input.company, 120).length < 2) return { field: 'sampleCompany', message: 'İşletme adını yazın.' };
    const digits = phone.replace(/\D/g, '');
    if (!/^\+?[0-9 ()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) return { field: 'samplePhone', message: 'Geçerli bir telefon numarası yazın.' };
    if (abroad && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(input.email, 254))) return { field: 'sampleEmail', message: 'Geçerli bir e-posta adresi yazın.' };
    if (abroad && !clean(input.country, 80)) return { field: 'sampleCountry', message: 'Ülkenizi seçin.' };
    if (address.length < 10) return { field: 'sampleAddress', message: 'Numunenin gönderileceği açık adresi yazın.' };
    const products = (input.products || []).filter(id => PRODUCTS.some(p => p[0] === id));
    if (!products.length) return { field: 'sampleProducts', message: 'İlgilendiğiniz en az bir ürünü işaretleyin.' };
    return null;
  }

  function message(input) {
    const products = PRODUCTS.filter(p => (input.products || []).includes(p[0])).map(p => p[1]);
    const company = clean(input.company, 120), email = clean(input.email, 254), country = clean(input.country, 80);
    return ['Merhaba, ücretsiz numune talep etmek istiyorum.',
      'Ad soyad: ' + clean(input.name, 80),
      ...(company ? ['İşletme adı: ' + company] : []),
      'Telefon: ' + clean(input.phone, 25),
      ...(email ? ['E-posta: ' + email] : []),
      ...(country ? ['Ülke: ' + country] : []),
      'Adres: ' + clean(input.address, 300),
      'İlgilendiğim ürünler: ' + products.join(', ')].join('\n');
  }

  function link(input) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(message(input))); }

  function mailLink(input) { return root.HijyenLabContactHelp?.emailLink?.('Ücretsiz numune talebi', (root.HLI18n ? root.HLI18n.message : String)(message(input))) || 'mailto:info@hijyenlab.com'; }

  function mount(doc) {
    if (doc.getElementById('sampleRequest')) return;
    const main = doc.querySelector('main'); if (!main) return;
    const box = doc.createElement('details'); box.id = 'sampleRequest';
    const abroad = root.HLI18n?.abroad === true;
    const summary = doc.createElement('summary'); summary.textContent = 'Ücretsiz numune isteyin';
    const intro = doc.createElement('p'); intro.className = 'sampleIntro';
    intro.textContent = 'Ürünlerimizi önce elinizde görmek isterseniz bilgilerinizi bırakın.';
    // Yurt dışında kargo alıcıya aittir; o notu foreign-market.js ekler.
    const free = doc.createElement('p'); free.className = 'sampleFree'; free.textContent = 'Ücretsiz · kargo bizden';
    const form = doc.createElement('form'); form.id = 'sampleForm'; form.noValidate = true;
    const field = (id, label, tag, attrs) => {
      const wrap = doc.createElement('label'); wrap.textContent = label;
      const el = doc.createElement(tag); el.id = id; for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      wrap.append(el); form.append(wrap); return el;
    };
    field('sampleName', 'Ad soyad', 'input', { type: 'text', autocomplete: 'name', maxlength: '80' });
    field('sampleCompany', abroad ? 'Firma adı (isteğe bağlı)' : 'İşletme adı', 'input', { type: 'text', autocomplete: 'organization', maxlength: '120' });
    field('samplePhone', 'Telefon', 'input', { type: 'tel', autocomplete: 'tel', inputmode: 'tel', maxlength: '25' });
    if (abroad) {
      field('sampleEmail', 'E-posta', 'input', { type: 'email', autocomplete: 'email', maxlength: '254' });
      const country = field('sampleCountry', 'Ülke', 'select', { autocomplete: 'country' });
      const option = (value, text) => { const o = doc.createElement('option'); o.value = value; o.textContent = text; country.append(o); return o; };
      option('', 'Ülke seçin');
      for (const c of root.HijyenLabForeignMarket?.countries(root.HLI18n.locale) || []) option(c.name, c.name).setAttribute('data-no-i18n', ''); // ad zaten sayfanın dilinde (ör. Curaçao)
    }
    field('sampleAddress', 'Adres', 'textarea', { autocomplete: 'street-address', rows: '3', maxlength: '300' });
    const group = (id, legend, items, name) => {
      const set = doc.createElement('fieldset'); set.id = id;
      const lg = doc.createElement('legend'); lg.textContent = legend; set.append(lg);
      for (const [value, text] of items) {
        const l = doc.createElement('label'), c = doc.createElement('input');
        c.type = 'checkbox'; c.name = name; c.value = value; l.append(c, doc.createTextNode(' ' + text)); set.append(l);
      }
      form.append(set);
    };
    group('sampleProducts', 'İlgilendiğiniz ürünler', PRODUCTS, 'sampleProduct');
    const error = doc.createElement('p'); error.id = 'sampleError'; error.setAttribute('role', 'alert'); error.hidden = true;
    const send = doc.createElement('button'); send.type = 'submit'; send.className = abroad ? 'primary sampleMail' : 'primary waButton'; send.textContent = abroad ? 'E-posta ile gönder' : 'WhatsApp ile gönder';
    const second = doc.createElement('button'); second.type = 'button'; second.id = 'sampleWhatsApp'; second.className = 'linkButton'; second.textContent = 'WhatsApp ile gönder'; second.hidden = !abroad;
    const note = doc.createElement('small'); note.textContent = abroad ? 'Bilgileriniz kaydedilmez; e-posta uygulamanız açılır, siz gönderirsiniz.' : 'Bilgileriniz kaydedilmez; mesaj WhatsApp\'ta açılır, siz gönderirsiniz.';
    form.append(error, send, second, note);
    box.append(summary, ...(abroad ? [] : [free]), intro, form);
    const contact = doc.getElementById('contactHelp');
    if (contact && contact.parentElement === main) contact.before(box); else main.append(box);

    const read = () => ({
      name: doc.getElementById('sampleName').value, company: doc.getElementById('sampleCompany').value, email: doc.getElementById('sampleEmail')?.value || '', country: doc.getElementById('sampleCountry')?.value || '', phone: doc.getElementById('samplePhone').value, address: doc.getElementById('sampleAddress').value,
      products: [...form.querySelectorAll('input[name=sampleProduct]:checked')].map(c => c.value)
    });
    const submit = byMail => {
      const input = read(), problem = validate(input, abroad);
      if (problem) {
        error.textContent = problem.message; error.hidden = false;
        const target = doc.getElementById(problem.field); (target.querySelector?.('input') || target).focus();
        return;
      }
      error.hidden = true;
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_numune'); } catch { /* ölçüm isteğe bağlı */ }
      if (byMail) root.location.href = mailLink(input); else root.open(link(input), '_blank', 'noopener');
    };
    form.addEventListener('submit', event => { event.preventDefault(); submit(abroad); });
    second.addEventListener('click', () => submit(false));
    const opener = doc.createElement('button'); opener.type = 'button'; opener.id = 'sampleOpener'; opener.className = 'linkButton';
    opener.textContent = 'Önce ürünü görmek ister misiniz? Ücretsiz numune isteyin';
    opener.addEventListener('click', () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); doc.getElementById('sampleName').focus({ preventScroll: true }); });
    // Ana siteden komutla açma (atolye-events.js, {type:'hl_site', komut:'numune'}): tasarım korunur, yalnız form açılıp gösterilir.
    openForm = () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); return true; };
    doc.getElementById('welcomeDelivery')?.after(opener);
    // Ana siteden doğrudan numune formu: ?numune=1 (ya da #numune) ile form açık gelir ve görünür alana kaydırılır.
    if (wantsSample(root.location)) {
      box.open = true;
      // ?urun=KOD de geldiyse o ürünün kutusu işaretli gelir; numune listesinde olmayan kod (ör. BM41) yok sayılır.
      const pre = sampleProduct(root.location);
      if (pre) for (const c of form.querySelectorAll('input[name=sampleProduct]')) if (c.value === pre) c.checked = true;
      const show = () => box.scrollIntoView({ block: 'start' });
      if (doc.readyState === 'complete') root.setTimeout(show, 0); else root.addEventListener('load', show, { once: true });
    }
  }
  let openForm = null;
  function open() { return openForm ? openForm() : false; }
  function wantsSample(loc) {
    try { return !!loc && (new URLSearchParams(loc.search || '').get('numune') === '1' || loc.hash === '#numune'); } catch { return false; }
  }

  // Numune adresindeki ürün kodu: yalnız numune isteniyorsa ve kod PRODUCTS listesindeyse döner, yoksa ''.
  function sampleProduct(loc) {
    if (!wantsSample(loc)) return '';
    try { const id = String(new URLSearchParams(loc.search || '').get('urun') || '').trim().toUpperCase(); return PRODUCTS.some(p => p[0] === id) ? id : ''; } catch { return ''; }
  }

  const api = { PRODUCTS, validate, message, link, mount, wantsSample, sampleProduct, open };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabSampleRequest = api;
    const start = () => mount(root.document);
    // Yurt dışında ülke listesi foreign-market.js'ten gelir; o dosya sonra yüklenir.
    if (root.document.readyState === 'loading' || (root.HLI18n?.abroad && !root.HijyenLabForeignMarket)) root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
