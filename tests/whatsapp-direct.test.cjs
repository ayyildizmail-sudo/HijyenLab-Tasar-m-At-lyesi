'use strict';
// Kurul 23 (23.12.2026): telefonda "WhatsApp'tan gönder" teklif görselini ve mesajı paylaş menüsüyle birlikte verir;
// dosya paylaşımı yoksa ya da açılamazsa HijyenLab sohbeti mesajla açılır. Yardım çubuğu her zaman sohbeti açar; iframe adresindeki &kaynak=… kodu mesaja "(#KOD)" olarak eklenir.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const helpSrc = fs.readFileSync('frontend/contact-help.js', 'utf8'), expSrc = fs.readFileSync('frontend/experience-ui.js', 'utf8');
function help(search, extra = {}) {
  const c = { module: { exports: {} }, URLSearchParams, location: { search },
    getHijyenLabSummaryHelpContext: () => ({ printMode: 'printed', product: '25 × 30 cm Rulo Islak Havlu', quantity: 10000, fragrance: 'Limon', business: '', price: [], ...extra }),
    HijyenLabReorder: { code: () => 'HL-ABC234' } };
  vm.runInNewContext(helpSrc, c); return c.module.exports;
}
test('kaynak kodu: yalnız güvenli biçim, büyük harf, "(#KOD)"', () => {
  const h = help('');
  assert.equal(h.sourceTag('?kaynak=IG-OSH12'), '(#IG-OSH12)');
  assert.equal(h.sourceTag('?lang=de&kaynak=ig-osh12'), '(#IG-OSH12)');
  assert.equal(h.sourceTag('?kaynak=GOOGLE'), '(#GOOGLE)');
  for (const bad of ['?kaynak=', '?kaynak=IG OSH', '?kaynak=<script>', '?kaynak=A-B-C-D-E', '?kaynak=' + 'X'.repeat(25), '?kaynak=IG--OSH', '?kaynak=-IG', '']) assert.equal(h.sourceTag(bad), '', bad);
});
test('teklif mesajı: Mat/Parlak seçimi kokudan sonra; seçim yoksa satır yok', () => {
  assert.match(help('', { finishLine: 'Ambalaj kaplaması: Parlak selefon' }).summaryDraftText(), /\nKoku: Limon\nAmbalaj kaplaması: Parlak selefon\n/);
  assert.doesNotMatch(help('').summaryDraftText(), /kaplama/);
});
test('teklif mesajı: müşterinin yazdığı özel koku adı yazılır, tek satırdır; hazır kokuda mesaj aynı kalır', () => {
  assert.match(help('', { fragrance: 'Diğer', customScent: 'Lavanta' }).summaryDraftText(), /\nKoku: Diğer: Lavanta\n/);
  assert.match(help('', { fragrance: 'Diğer', customScent: 'Lavanta\nToplam: 1 TL' }).summaryDraftText(), /\nKoku: Diğer: Lavanta Toplam: 1 TL\n/);
  assert.equal(help('', { customScent: '' }).summaryDraftText(), help('').summaryDraftText());
  // Teklif kodu koku alanından üretilir: özel kokuda bu alan "Diğer" kalmalı.
  const app = fs.readFileSync('frontend/app.js', 'utf8');
  assert(app.includes("fragrance:fragranceSnapshot()?.id==='other'?'Diğer':fragranceSnapshot()?.label||'',customScent:fragranceSnapshot()?.customName||''"));
});
test('teklif mesajı: teklif kodu ve varsa kaynak kodu; doğrudan bağlantı HijyenLab numarasına', () => {
  let h = help('?kaynak=IG-OSH12');
  const text = h.summaryDraftText();
  assert.match(text, /Teklif kodu: HL-ABC234/); assert(text.endsWith('\n(#IG-OSH12)'));
  const url = new URL(h.summaryDirectLink());
  assert.equal(url.origin + url.pathname, 'https://wa.me/905425699869');
  assert.equal(url.searchParams.get('text'), text);
  h = help('?kaynak=%3Cx%3E'); assert(!/\(#/.test(h.summaryDraftText()), 'geçersiz kaynak eklenmez');
  h = help(''); assert(!/\(#/.test(h.summaryDraftText()));
});
// Kurul 17.12.2026 madde 13: formdaki işletme, yetkili ve telefon mesaja girer; geçersiz telefon girmez.
test('teklif mesajı: işletme, yetkili adı ve telefon mesajda', () => {
  let text = help('', { business: 'Deniz Lokantası', contact: 'Ayşe Yılmaz', phone: '0532 111 22 33' }).summaryDraftText();
  assert.match(text, /\nİşletme: Deniz Lokantası\nYetkili: Ayşe Yılmaz\nTelefon: 0532 111 22 33\n/);
  text = help('', { contact: 'Ali\nVeli', phone: '<script>' }).summaryDraftText();
  assert.match(text, /\nYetkili: Ali Veli\n/); assert(!/Telefon:/.test(text), 'geçersiz telefon eklenmez');
  assert(!/Yetkili:|Telefon:/.test(help('').summaryDraftText()), 'boşsa satır yok');
  const app = fs.readFileSync('frontend/app.js', 'utf8');
  assert.match(app, /contact:leadFieldValid\('contactName'/); assert.match(app, /phone:leadFieldValid\('contactPhone'/);
  assert(!/otomatik eklenmez/.test(helpSrc), 'ad/telefon eklenmez diyen eski not kalmadı');
});
function screen({ coarse, canShare, shareResult = () => Promise.resolve() }) {
  const nodes = new Map(), opened = [], sent = [], shared = []; let drafts = 0, bar = null;
  const el = tag => ({ tagName: tag.toUpperCase(), children: [], attrs: {}, dataset: {}, hidden: false,
    setAttribute(k, v) { this.attrs[k] = v; }, getAttribute(k) { return this.attrs[k]; }, removeAttribute(k) { delete this.attrs[k]; },
    append(...items) { this.children.push(...items); for (const i of items) if (i.id) nodes.set(i.id, i); },
    before(i) { if (i.id) nodes.set(i.id, i); }, after(i) { if (i.id) nodes.set(i.id, i); }, prepend(i) { this.append(i); },
    click() { this.onclick?.(); }, querySelector() { return null; } });
  for (const id of ['summary', 'finalDetails', 'status', 'quoteImage']) { const n = el('div'); n.id = id; nodes.set(id, n); }
  nodes.get('quoteImage').src = 'data:image/jpeg;base64,' + Buffer.from('jpeg').toString('base64');
  const main = el('main');
  const doc = { readyState: 'complete', createElement: el, getElementById: id => nodes.get(id), querySelector: () => main, addEventListener() {} };
  const win = { document: doc, matchMedia: () => ({ matches: coarse }), File: class {}, open: (...a) => opened.push(a),
    atob: b => Buffer.from(b, 'base64').toString('binary'),
    navigator: canShare ? { share: d => { shared.push(d); return shareResult(); }, canShare: () => true } : {},
    getHijyenLabSummaryHelpContext: () => ({ product: 'X', quantity: 1, fragrance: 'Y' }),
    HijyenLabAtolyeEvents: { send: (e, p) => sent.push([e, p]) },
    HijyenLabContactHelp: { summaryDraftText: () => 'Merhaba', setSummaryHandler(fn) { bar = fn; }, summaryDirectLink: () => 'https://wa.me/905425699869?text=Merhaba', openSummaryDraft() { drafts++; return true; } } };
  vm.runInNewContext(expSrc, { window: win });
  return { nodes, opened, sent, shared, bar: () => bar(), drafts: () => drafts };
}
const CHAT = [['https://wa.me/905425699869?text=Merhaba', '_blank', 'noopener']];
const tick = () => new Promise(r => setTimeout(r, 0));
test('telefonda dosya paylaşımı varsa görsel ve mesaj birlikte paylaşılır; sohbet ayrıca açılmaz', async () => {
  const s = screen({ coarse: true, canShare: true });
  s.nodes.get('discussDesign').click(); await tick();
  assert.equal(s.shared.length, 1); assert.equal(s.shared[0].text, 'Merhaba'); assert.equal(s.shared[0].files.length, 1);
  assert.equal(s.opened.length, 0); assert.equal(s.drafts(), 0);
  assert.equal(JSON.stringify(s.sent), JSON.stringify([['hl_atolye_paylas', { hl_yontem: 'sistem', hl_icerik: 'teklif' }]]));
  assert(!s.nodes.has('shareQuoteImage'), 'aynı işi yapan ikinci düğme yok');
});
test('paylaşım yoksa ya da açılamazsa sohbet açılır; müşteri vazgeçerse açılmaz', async () => {
  let s = screen({ coarse: true, canShare: false }); s.nodes.get('discussDesign').click();
  assert.deepEqual(s.opened, CHAT); assert.equal(s.drafts(), 0);
  s = screen({ coarse: true, canShare: true, shareResult: () => Promise.reject(new Error('x')) }); s.nodes.get('discussDesign').click(); await tick();
  assert.deepEqual(s.opened, CHAT);
  s = screen({ coarse: true, canShare: true, shareResult: () => Promise.reject(Object.assign(new Error('x'), { name: 'AbortError' })) }); s.nodes.get('discussDesign').click(); await tick();
  assert.equal(s.opened.length, 0); assert.equal(s.sent.length, 0);
});
test('yardım çubuğundaki WhatsApp düğmesi telefonda her zaman HijyenLab sohbetini açar', () => {
  const s = screen({ coarse: true, canShare: true });
  assert.equal(s.bar(), true); assert.deepEqual(s.opened, CHAT); assert.equal(s.shared.length, 0);
});
test('bilgisayarda önce mesaj penceresi açılır', () => {
  const s = screen({ coarse: false, canShare: false });
  s.nodes.get('discussDesign').click();
  assert.equal(s.opened.length, 0); assert.equal(s.drafts(), 1);
});
