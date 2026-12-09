'use strict';
// Y9: TEXTAREA placeholder'ları seçili dile çevrilir; WhatsApp taslağı seçili dilde gösterilir ve gönderimde ikinci kez çevrilmez.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const source = fs.readFileSync('frontend/contact-help.js', 'utf8');
function harness() {
  const nodes = new Map();
  const element = tag => ({ tagName: tag.toUpperCase(), children: [], attrs: {}, listeners: {}, style: { setProperty() {} },
    addEventListener(n, f) { this.listeners[n] = f; }, removeAttribute(n) { delete this[n]; delete this.attrs[n]; }, focus() { doc.activeElement = this; },
    showModal() { this.open = true; }, close() { this.open = false; this.listeners.close?.(); }, setAttribute(k, v) { this.attrs[k] = v; },
    classList: { add() {}, toggle() {} }, before(i) { if (i.id) nodes.set(i.id, i); }, append(...items) { this.children.push(...items); for (const i of items) if (i.id) nodes.set(i.id, i); }, getBoundingClientRect: () => ({ height: 100 }) });
  const doc = { readyState: 'complete', activeElement: null, body: element('body'), documentElement: element('html'), createElement: element, createElementNS: (ns, t) => element(t), getElementById: id => nodes.get(id), addEventListener() {}, querySelector: () => null };
  // Sahte çevirici: her çağrıda satırın başına [en] ekler; iki kez çevrilirse [en][en] görünür.
  let calls = 0;
  const HLI18n = { message: text => { calls++; return String(text).split('\n').map(l => '[en]' + l).join('\n'); } };
  const win = { document: doc, innerHeight: 800, visualViewport: { height: 800, addEventListener() {} }, addEventListener() {}, setTimeout: f => f(), HLI18n };
  vm.runInNewContext(source, { window: win, globalThis: win });
  return { api: win.HijyenLabContactHelp, nodes, calls: () => calls };
}
test('draft is shown translated once and the WhatsApp link carries exactly that text', () => {
  const h = harness();
  assert.equal(h.api.openDifferentProductDraft('Merhaba dünya'), true);
  const draft = h.nodes.get('contactMessage'), proceed = h.nodes.get('contactProceed');
  assert.equal(draft.value, '[en]Merhaba, önerilen ürünlerden farklı bir ürün arıyorum. İstediğim ürün: Merhaba dünya');
  assert.equal(new URL(proceed.href).searchParams.get('text'), draft.value, 'gönderilen metin = gösterilen metin');
  assert(!/\[en\]\[en\]/.test(proceed.href));
  draft.value = '[en]Edited by customer'; draft.listeners.input(); proceed.onclick({ preventDefault() {} });
  assert.equal(new URL(proceed.href).searchParams.get('text'), '[en]Edited by customer', 'müşterinin düzenlediği metin olduğu gibi gider');
});
test('messageLink still translates untranslated sources; translated:true leaves text untouched', () => {
  const h = harness();
  assert.equal(new URL(h.api.messageLink('Selam')).searchParams.get('text'), '[en]Selam');
  assert.equal(new URL(h.api.messageLink('[en]Hi', { translated: true })).searchParams.get('text'), '[en]Hi');
});
test('DOM translator keeps TEXTAREA content untouched but translates its attributes (placeholder)', () => {
  const i18n = fs.readFileSync('frontend/i18n/i18n.js', 'utf8');
  assert(i18n.includes("const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA'"), 'içerik yine atlanır');
  assert.match(i18n, /function skipAttrs\(el\) \{ return el\.tagName === 'TEXTAREA' \? el\.hasAttribute\('data-no-i18n'\) \|\| skip\(el\.parentElement\) : skip\(el\); \}/);
  assert.match(i18n, /function attrs\(el\) \{\s+if \(skipAttrs\(el\)\) return;/);
  const advisor = fs.readFileSync('frontend/product-advisor.js', 'utf8');
  const placeholder = /request\.placeholder = '([^']+)'/.exec(advisor)[1];
  for (const lang of ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']) assert(JSON.parse(fs.readFileSync('i18n-src/' + lang + '.json', 'utf8'))[placeholder], lang + ' placeholder çevirisi');
});
