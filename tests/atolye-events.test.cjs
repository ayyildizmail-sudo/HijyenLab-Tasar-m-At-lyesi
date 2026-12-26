'use strict';
// GA olayları üst sayfaya postMessage ile: yalnız iframe içinde, yalnız hijyenlab.com origin'ine, kişisel veri olmadan.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const ev = require('../frontend/atolye-events.js');
test('target origin: only www.hijyenlab.com or hijyenlab.com; ancestorOrigins[0] wins over referrer', () => {
  assert.equal(ev.targetOrigin('https://www.hijyenlab.com/en/urunler/?x=1#a', null), 'https://www.hijyenlab.com');
  assert.equal(ev.targetOrigin('https://hijyenlab.com/', []), 'https://hijyenlab.com');
  assert.equal(ev.targetOrigin('', ['https://www.hijyenlab.com']), 'https://www.hijyenlab.com');
  assert.equal(ev.targetOrigin('https://www.hijyenlab.com/', ['https://evil.example']), null, 'gerçek üst çerçeve farklıysa gönderilmez');
  for (const ref of ['http://www.hijyenlab.com/', 'https://atolye.hijyenlab.com/', 'https://www.hijyenlab.com.evil.example/', 'https://evilhijyenlab.com/', '', 'not a url', null]) assert.equal(ev.targetOrigin(ref, null), null, String(ref));
});
test('payload is an allowlist: hl_dil always; hl_urun only for known products; PII and unknown events dropped', () => {
  assert.deepEqual(ev.payload('hl_atolye_logo', { name: 'Ayşe', phone: '0500', file: 'logo.png' }, 'de'), { type: 'hl_atolye', event: 'hl_atolye_logo', params: { hl_dil: 'de' } });
  assert.deepEqual(ev.payload('hl_atolye_urun', { hl_urun: 'bm21', email: 'a@b.c' }, 'tr'), { type: 'hl_atolye', event: 'hl_atolye_urun', params: { hl_dil: 'tr', hl_urun: 'BM21' } });
  assert.equal(ev.payload('hl_atolye_urun', { hl_urun: 'XX' }, 'tr'), null);
  assert.deepEqual(ev.payload('hl_atolye_teklif', { hl_adim: 'talep', contact: 'x' }, 'zz'), { type: 'hl_atolye', event: 'hl_atolye_teklif', params: { hl_dil: 'tr', hl_adim: 'talep' } });
  assert.deepEqual(ev.payload('hl_atolye_teklif', { hl_adim: '05001234567' }, 'en').params, { hl_dil: 'en' });
  assert.equal(ev.payload('page_view', {}, 'tr'), null);
  assert.deepEqual([...ev.EVENTS], ['hl_atolye_logo', 'hl_atolye_urun', 'hl_atolye_teklif', 'hl_atolye_paylas', 'hl_atolye_isitici', 'hl_atolye_numune', 'hl_atolye_whatsapp']);
  // Site isteği: ısıtıcı ekleme, numune talebi, WhatsApp'a geçiş. Yalnız izin listesindeki değerler; kişisel veri düşer.
  assert.deepEqual(ev.payload('hl_atolye_isitici', { adet: 3, phone: '0500' }, 'it'), { type: 'hl_atolye', event: 'hl_atolye_isitici', params: { hl_dil: 'it' } });
  assert.deepEqual(ev.payload('hl_atolye_numune', { name: 'Ayşe', address: 'x' }, 'tr'), { type: 'hl_atolye', event: 'hl_atolye_numune', params: { hl_dil: 'tr' } });
  assert.deepEqual(ev.payload('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: 'sistem', text: 'Merhaba' }, 'tr'), { type: 'hl_atolye', event: 'hl_atolye_whatsapp', params: { hl_dil: 'tr', hl_icerik: 'teklif', hl_yontem: 'sistem' } });
  assert.deepEqual(ev.payload('hl_atolye_whatsapp', { hl_icerik: 'Lezzet Kebap', hl_yontem: 'x' }, 'tr'), { type: 'hl_atolye', event: 'hl_atolye_whatsapp', params: { hl_dil: 'tr', hl_icerik: 'yardim', hl_yontem: 'mesaj' } });
});
function win({ framed = true, referrer = 'https://www.hijyenlab.com/de/', ancestors, lang = 'de' } = {}) {
  const sent = [], w = { document: { referrer }, location: { ancestorOrigins: ancestors }, HLI18n: { lang } };
  w.parent = framed ? { postMessage: (m, o) => sent.push([m, o]) } : w;
  return { w, sent };
}
test('send posts exactly {type,event,params} to the matched origin, only when framed', () => {
  let h = win(); assert.equal(ev.create(h.w).send('hl_atolye_urun', { hl_urun: 'OSHIBORI' }), true);
  assert.deepEqual(h.sent, [[{ type: 'hl_atolye', event: 'hl_atolye_urun', params: { hl_dil: 'de', hl_urun: 'OSHIBORI' } }, 'https://www.hijyenlab.com']]);
  h = win({ framed: false }); assert.equal(ev.create(h.w).send('hl_atolye_logo'), false); assert.equal(h.sent.length, 0);
  h = win({ referrer: 'https://example.com/' }); assert.equal(ev.create(h.w).send('hl_atolye_logo'), false); assert.equal(h.sent.length, 0);
  h = win({ referrer: '', ancestors: ['https://hijyenlab.com'], lang: 'ar' }); ev.create(h.w).send('hl_atolye_teklif', { hl_adim: 'teklif_gorseli' });
  assert.deepEqual(h.sent, [[{ type: 'hl_atolye', event: 'hl_atolye_teklif', params: { hl_dil: 'ar', hl_adim: 'teklif_gorseli' } }, 'https://hijyenlab.com']]);
  h = win(); h.w.parent.postMessage = () => { throw Error('x'); }; assert.equal(ev.create(h.w).send('hl_atolye_logo'), false, 'hata akışı bozmaz');
});
test('wiring: logo/product/quote hooks exist; no GA/gtag or third-party script; CSP unchanged', () => {
  const src = fs.readFileSync('frontend/atolye-events.js', 'utf8');
  assert(!/['"]\*['"]/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'joker hedef origin yok');
  assert(!/files\[0\]|\.name\b|\.value\b|fetch\(|localStorage|cookie/.test(src), 'dosya adı/form/depolama okunmaz');
  assert(fs.readFileSync('frontend/product-ui.js', 'utf8').includes("HijyenLabAtolyeEvents?.send('hl_atolye_urun',{hl_urun:id})"));
  assert(fs.readFileSync('frontend/app.js', 'utf8').includes("HijyenLabAtolyeEvents?.send('hl_atolye_teklif',{hl_adim:'teklif_gorseli'})"));
  assert(fs.readFileSync('frontend/visitor-requests.js', 'utf8').includes("HijyenLabAtolyeEvents?.send('hl_atolye_teklif',{hl_adim:'talep'})"));
  assert(fs.readFileSync('frontend/foreign-market.js', 'utf8').includes("HijyenLabAtolyeEvents?.send('hl_atolye_teklif', { hl_adim: 'talep' })"));
  // Isıtıcı düğmesi yalnız WhatsApp'ı ya da e-postayı açar: "talep" değil, geçiş olarak sayılır.
  const heater = fs.readFileSync('frontend/heater-product.js', 'utf8');
  assert(!heater.includes("hl_adim: 'talep'"));
  assert(heater.includes("send('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: link.href.startsWith('mailto:') ? 'eposta' : 'mesaj' })"));
  assert.equal(ev.payload('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: 'eposta' }, 'de').params.hl_yontem, 'eposta');
  for (const f of fs.readdirSync('frontend').filter(f => /\.(js|html)$/.test(f))) assert(!/googletagmanager|google-analytics|gtag\(|dataLayer/.test(fs.readFileSync('frontend/' + f, 'utf8')), f);
  const html = fs.readFileSync('frontend/index.html', 'utf8'), headers = fs.readFileSync('frontend/_headers', 'utf8');
  assert(html.includes("connect-src 'self'")); assert(headers.includes("frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com"));
  assert(html.indexOf('atolye-events.js') > 0 && html.indexOf('atolye-events.js') < html.indexOf('product-ui.js'));
});
test('site → atölye: product command accepted only from parent frame and hijyenlab.com (preview origin only on preview); reply to sender', async () => {
  assert.equal(ev.siteCommand({ type: 'hl_site', komut: 'urun', urun: ' bm545 ' }), 'BM545');
  assert.equal(ev.siteCommand({ type: 'hl_site', komut: 'urun', urun: 'XX' }), '');
  assert.equal(ev.siteCommand({ type: 'hl_site', komut: 'sil' }), null);
  assert.equal(ev.siteCommand('hl_site'), null);
  assert.deepEqual(ev.commandOrigins('https://atolye.hijyenlab.com'), ['https://www.hijyenlab.com', 'https://hijyenlab.com']);
  assert(ev.commandOrigins(ev.PREVIEW_ORIGIN).includes(ev.PREVIEW_ORIGIN));
  function setup(selfOrigin = 'https://atolye.hijyenlab.com') {
    const replies = [], selected = [], parent = { postMessage: (m, o) => replies.push([m, o]) };
    let handler; const w = { parent, location: { origin: selfOrigin }, HLI18n: { lang: 'en' }, addEventListener: (n, f) => { handler = f; } };
    ev.listen(w, id => { selected.push(id); });
    return { replies, selected, parent, fire: e => handler(e) };
  }
  const flush = () => new Promise(r => setTimeout(r, 0));
  let s = setup(); s.fire({ source: s.parent, origin: 'https://www.hijyenlab.com', data: { type: 'hl_site', komut: 'urun', urun: 'BM545' } }); await flush();
  assert.deepEqual(s.selected, ['BM545']);
  assert.deepEqual(s.replies, [[{ type: 'hl_atolye', event: 'hl_atolye_urun_alindi', params: { hl_dil: 'en', hl_urun: 'BM545' } }, 'https://www.hijyenlab.com'], [{ type: 'hl_atolye', event: 'hl_atolye_urun_hazir', params: { hl_dil: 'en', hl_urun: 'BM545', hl_sonuc: 'tamam' } }, 'https://www.hijyenlab.com']]);
  s = setup(); s.fire({ source: s.parent, origin: 'https://hijyenlab.com', data: { type: 'hl_site', komut: 'urun', urun: 'NOPE' } }); await flush();
  assert.deepEqual(s.selected, []); assert.equal(s.replies[0][0].params.hl_sonuc, 'gecersiz');
  for (const bad of [{ origin: 'https://evil.example' }, { origin: ev.PREVIEW_ORIGIN }, { origin: 'https://www.hijyenlab.com', source: {} }]) {
    s = setup(); s.fire({ source: bad.source || s.parent, origin: bad.origin, data: { type: 'hl_site', komut: 'urun', urun: 'BM21' } }); await flush();
    assert.deepEqual([s.selected, s.replies], [[], []], JSON.stringify(bad.origin));
  }
  s = setup(ev.PREVIEW_ORIGIN); s.fire({ source: s.parent, origin: ev.PREVIEW_ORIGIN, data: { type: 'hl_site', komut: 'urun', urun: 'oshibori' } }); await flush();
  assert.deepEqual(s.selected, ['OSHIBORI']); assert.equal(s.replies[0][1], ev.PREVIEW_ORIGIN);
  // Seçim başarısız olursa (atölye hazır değil) 'gecersiz' denmez; yanıt verilmez ki ana site yeniden yüklemeye dönsün.
  { const replies = [], parent = { postMessage: (m, o) => replies.push([m, o]) }; let handler;
    ev.listen({ parent, location: { origin: 'https://atolye.hijyenlab.com' }, HLI18n: { lang: 'tr' }, addEventListener: (n, f) => { handler = f; } }, () => Promise.reject(Error('hazır değil')));
    handler({ source: parent, origin: 'https://www.hijyenlab.com', data: { type: 'hl_site', komut: 'urun', urun: 'BM21' } }); await flush(); await flush();
    assert.deepEqual(replies.map(r => r[0].event), ['hl_atolye_urun_alindi'], 'alındı bildirilir, hazır bildirilmez'); }
});
test('height: hl_atolye_yukseklik (not a GA event) goes to parent origin; ≥8 px change, at most ~5/s, last value delivered', () => {
  assert.deepEqual(ev.heightMessage(812.2), { type: 'hl_atolye', event: 'hl_atolye_yukseklik', params: { yukseklik: 813 } });
  assert.equal(ev.heightMessage(0), null); assert.equal(ev.heightMessage('x'), null);
  assert(!ev.EVENTS.includes('hl_atolye_yukseklik'), 'GA olay listesinde değil');
  assert.equal(ev.parentOrigin('https://www.hijyenlab.com/de/', null, 'https://atolye.hijyenlab.com'), 'https://www.hijyenlab.com');
  assert.equal(ev.parentOrigin('', [ev.PREVIEW_ORIGIN], 'https://atolye.hijyenlab.com'), null, 'önizleme origin yalnız atölye önizlemedeyken');
  assert.equal(ev.parentOrigin('', [ev.PREVIEW_ORIGIN], ev.PREVIEW_ORIGIN), ev.PREVIEW_ORIGIN);
  assert.equal(ev.parentOrigin('https://www.hijyenlab.com/', ['https://evil.example'], ev.PREVIEW_ORIGIN), null);
  let t = 0; const posted = [], timers = [];
  const r = ev.heightReporter({ post: v => posted.push([v, t]), now: () => t, schedule: (fn, ms) => timers.push([fn, t + ms]) });
  const tick = to => { t = to; for (const item of timers.splice(0).sort((a, b) => a[1] - b[1])) { if (item[1] <= t) item[0](); else timers.push(item); } };
  r.report(900); assert.deepEqual(posted, [[900, 0]], 'ilk değer hemen');
  tick(300); r.report(905); assert.equal(posted.length, 1, '8 px altı değişim gönderilmez');
  r.report(1000); assert.deepEqual(posted.at(-1), [1000, 300]);
  tick(350); r.report(1100); tick(380); r.report(1200); assert.equal(posted.length, 2, 'aralık dolmadan ikinci gönderim yok');
  tick(500); assert.deepEqual(posted.at(-1), [1200, 500], 'bekleyen son değer süre dolunca');
  for (let i = 1; i <= 50; i++) { tick(500 + i * 20); r.report(1200 + i * 10); }
  tick(2000); const window = posted.filter(p => p[1] > 500 && p[1] <= 1500);
  assert(window.length <= 5, 'saniyede en çok 5: ' + window.length); assert.equal(r.last(), 1700);
});
test('height wiring: ResizeObserver in the browser part, posts only via parentOrigin', () => {
  const src = fs.readFileSync('frontend/atolye-events.js', 'utf8');
  assert(/new root\.ResizeObserver\(measure\)/.test(src)); assert(src.includes('postToParent(heightMessage(px))'));
  assert(!/hl_atolye_yukseklik[^\n]*gtag/.test(src));
});
test('site → atölye: hl_atolye_urun_alindi is sent immediately, before selection resolves; not for invalid products', async () => {
  const replies = [], parent = { postMessage: (m, o) => replies.push([m, o]) }; let handler, resolveSelect;
  ev.listen({ parent, location: { origin: 'https://atolye.hijyenlab.com' }, HLI18n: { lang: 'de' }, addEventListener: (n, f) => { handler = f; } }, () => new Promise(r => { resolveSelect = r; }));
  handler({ source: parent, origin: 'https://hijyenlab.com', data: { type: 'hl_site', komut: 'urun', urun: 'oshibori' } });
  assert.deepEqual(replies, [[{ type: 'hl_atolye', event: 'hl_atolye_urun_alindi', params: { hl_dil: 'de', hl_urun: 'OSHIBORI' } }, 'https://hijyenlab.com']], 'eşzamanlı, seçimden önce');
  await new Promise(r => setTimeout(r, 0)); resolveSelect(); await new Promise(r => setTimeout(r, 0));
  assert.deepEqual(replies.map(r => r[0].event), ['hl_atolye_urun_alindi', 'hl_atolye_urun_hazir']);
  replies.length = 0; handler({ source: parent, origin: 'https://hijyenlab.com', data: { type: 'hl_site', komut: 'urun', urun: 'XX' } });
  assert.deepEqual(replies.map(r => r[0].event), ['hl_atolye_urun_hazir']); assert.equal(replies[0][0].params.hl_sonuc, 'gecersiz');
});
test('design flag: hl_atolye_tasarim {hl_var} only on change, initial false not sent; not a GA event; wired to hasCustomerDesign', () => {
  const posted = [], w = ev.designWatcher(m => posted.push(m));
  assert.equal(w.check(false), false); assert.equal(posted.length, 0);
  w.check(true); w.check(true); w.check(false); w.check(false); w.check(true);
  assert.deepEqual(posted, [true, false, true].map(v => ({ type: 'hl_atolye', event: 'hl_atolye_tasarim', params: { hl_var: v } })));
  assert(!ev.EVENTS.includes('hl_atolye_tasarim') && !ev.EVENTS.includes('hl_atolye_urun_alindi'));
  const src = fs.readFileSync('frontend/atolye-events.js', 'utf8');
  assert(src.includes('designWatcher(postToParent)') && src.includes('root.hasCustomerDesign()'));
});
test('site → atölye numune komutu: form açılır, hl_atolye_numune_acildi döner; yabancı origin/kaynak yok sayılır; GA olayı değil', async () => {
  const replies = [], parent = { postMessage: (m, o) => replies.push([m, o]) }; let handler, opened = 0, works = true;
  ev.listen({ parent, location: { origin: 'https://atolye.hijyenlab.com' }, HLI18n: { lang: 'it' }, addEventListener: (n, f) => { handler = f; } }, () => { throw Error('ürün seçilmemeli'); }, () => { opened++; return works; });
  const tick = () => new Promise(r => setTimeout(r, 0));
  handler({ source: parent, origin: 'https://www.hijyenlab.com', data: { type: 'hl_site', komut: 'numune' } }); await tick();
  assert.equal(opened, 1);
  assert.deepEqual(replies, [[{ type: 'hl_atolye', event: 'hl_atolye_numune_acildi', params: { hl_dil: 'it', hl_sonuc: 'tamam' } }, 'https://www.hijyenlab.com']]);
  replies.length = 0;
  handler({ source: parent, origin: 'https://evil.example', data: { type: 'hl_site', komut: 'numune' } });
  handler({ source: {}, origin: 'https://hijyenlab.com', data: { type: 'hl_site', komut: 'numune' } }); await tick();
  assert.equal(opened, 1); assert.equal(replies.length, 0);
  works = false; handler({ source: parent, origin: 'https://hijyenlab.com', data: { type: 'hl_site', komut: 'numune' } }); await tick();
  assert.equal(replies[0][0].params.hl_sonuc, 'gecersiz');
  assert.equal(ev.isSampleCommand({ type: 'hl_site', komut: 'numune' }), true); assert.equal(ev.isSampleCommand({ type: 'hl_site', komut: 'urun' }), false);
  assert(!ev.EVENTS.includes('hl_atolye_numune_acildi'));
  const src = fs.readFileSync('frontend/atolye-events.js', 'utf8');
  assert(src.includes('root.HijyenLabSampleRequest.open()'));
});
test('açılış: hl_atolye_hazir mesajı (GA olayı değil); odak görünen ilk başlığa, yalnız odak boştayken', () => {
  assert.deepEqual(ev.readyMessage('de'), { type: 'hl_atolye', event: 'hl_atolye_hazir', params: { hl_dil: 'de' } });
  assert.deepEqual(ev.readyMessage('zz').params, { hl_dil: 'tr' });
  assert(!ev.EVENTS.includes('hl_atolye_hazir'));
  function el(id, visible) {
    const attrs = {};
    return { id, getClientRects: () => (visible ? [1] : []), hasAttribute: n => n in attrs, setAttribute: (n, v) => { attrs[n] = v; }, attrs, focus() { doc.activeElement = this; } };
  }
  let doc;
  function makeDoc(welcome, heads) {
    doc = { body: {}, documentElement: {}, getElementById: id => (id === 'welcomeTitle' ? welcome : null), querySelectorAll: () => heads };
    doc.activeElement = doc.body; return doc;
  }
  const w = el('welcomeTitle', true), d1 = el('designH1', true);
  makeDoc(w, [d1]);
  assert.equal(ev.openingTarget(doc), w);
  assert.equal(ev.focusOpening(doc), true); assert.equal(doc.activeElement, w); assert.equal(w.attrs.tabindex, '-1');
  // Karşılama gizliyse (tasarım ekranı) görünen ilk h1.
  const hidden = el('welcomeTitle', false), pdf = el('pdf', false), design = el('design', true);
  makeDoc(hidden, [pdf, design]);
  assert.equal(ev.openingTarget(doc), design);
  // Kullanıcı zaten bir öğedeyse (ör. Tab ile düğmeye geldi) odak çalınmaz.
  makeDoc(w, []); const button = {}; doc.activeElement = button;
  assert.equal(ev.focusOpening(doc), false); assert.equal(doc.activeElement, button);
  makeDoc(null, []); assert.equal(ev.openingTarget(doc), null); assert.equal(ev.focusOpening(doc), false);
  const src = fs.readFileSync('frontend/atolye-events.js', 'utf8');
  assert(src.includes("'hl:ready'") && src.includes("aria-live") && src.includes("t('Tasarım Atölyesi açıldı')") && src.includes("'pointerdown'"));
  for (const lang of ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) {
    const dict = JSON.parse(fs.readFileSync('i18n-src/' + lang + '.json', 'utf8'));
    assert(dict['Tasarım Atölyesi açıldı'] && dict['Tasarım Atölyesi açıldı'] !== 'Tasarım Atölyesi açıldı', lang);
  }
});
