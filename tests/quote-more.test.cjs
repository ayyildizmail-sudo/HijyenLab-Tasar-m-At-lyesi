// Teklif ekranındaki "Paylaş / indir" menüsü: ikincil eylemler menüye doğru sırada taşınır, hiçbiri silinmez.
const assert = require('assert');
const { ORDER, ensure } = require('../frontend/quote-more.js');
function el(doc, tag, id) {
  const n = { tag, id: id || '', className: '', textContent: '', children: [], parentNode: null, ownerDocument: doc,
    get nextSibling() { const p = this.parentNode; if (!p) return null; const i = p.children.indexOf(this); return p.children[i + 1] || null; },
    get previousElementSibling() { const p = this.parentNode; if (!p) return null; const i = p.children.indexOf(this); return p.children[i - 1] || null; },
    contains(x) { for (let a = x; a; a = a.parentNode) if (a === this) return true; return false; },
    before(x) { x.remove(); const c = this.parentNode.children; c.splice(c.indexOf(this), 0, x); x.parentNode = this.parentNode; },
    remove() { if (this.parentNode) { const c = this.parentNode.children; c.splice(c.indexOf(this), 1); this.parentNode = null; } },
    append(...xs) { for (const x of xs) { x.remove(); x.parentNode = this; this.children.push(x); } },
    after(x) { x.remove(); const c = this.parentNode.children; c.splice(c.indexOf(this) + 1, 0, x); x.parentNode = this.parentNode; },
    querySelector(sel) { const all = []; (function walk(m) { for (const k of m.children) { all.push(k); walk(k); } })(this);
      return all.find(k => sel.startsWith('.') ? k.className === sel.slice(1) : k.tag === sel) || null; } };
  return n;
}
function makeDoc() {
  const doc = { nodes: [] };
  doc.createElement = t => el(doc, t);
  doc.getElementById = id => { let f = null; (function walk(m) { for (const k of m.children) { if (k.id === id) f = f || k; walk(k); } })(doc.root); return f; };
  doc.root = el(doc, 'root');
  const summary = el(doc, 'section', 'summary'), card = el(doc, 'article');
  doc.root.append(summary); summary.append(card);
  // Bilerek karışık sıra: tekrar sipariş önce, indir sonra.
  for (const id of ['summaryDiscussion', 'reorderPanel', 'whatsapp', 'quoteShare', 'downloadQuote', 'journeyQuoteJpeg']) card.append(el(doc, 'div', id));
  return { doc, card };
}
const { doc, card } = makeDoc();
const menu = ensure(doc);
assert.strictEqual(menu.id, 'quoteMore');
assert.strictEqual(menu.children[0].textContent, 'Paylaş / indir');
assert.strictEqual(card.children[card.children.indexOf(doc.getElementById('summaryDiscussion')) + 1], menu, 'menü görüşme notunun hemen ardından gelir');
const body = menu.querySelector('.quoteMoreBody');
assert.deepStrictEqual(body.children.map(n => n.id), ORDER, 'ikincil eylemler sabit sırada');
assert.ok(card.children.some(n => n.id === 'whatsapp'), 'ana WhatsApp düğmesi menü dışında kalır');
for (const id of ORDER) assert.ok(doc.getElementById(id), id + ' silinmedi');
// İkinci çağrı bir şey taşımaz (gözlemci döngüye girmez) ve tek menü kalır.
const before = body.children.slice();
ensure(doc);
assert.deepStrictEqual(body.children, before);
assert.strictEqual(card.children.filter(n => n.id === 'quoteMore').length, 1);
// Sonradan eklenen öğe de menüye alınır.
const late = makeDoc(); late.doc.getElementById('reorderPanel').remove(); ensure(late.doc);
late.card.append(el(late.doc, 'div', 'reorderPanel')); ensure(late.doc);
assert.deepStrictEqual(late.doc.getElementById('quoteMore').querySelector('.quoteMoreBody').children.map(n => n.id), ORDER);
// Isıtıcı kutusu gönder düğmesinin (summaryDiscussion) hemen önüne alınır; seçim mesaja girer.
const h = makeDoc(); h.card.append(el(h.doc, 'section', 'heaterOffer')); ensure(h.doc);
const ids = h.card.children.map(n => n.id);
assert.strictEqual(ids.indexOf('heaterOffer') + 1, ids.indexOf('summaryDiscussion'), 'ısıtıcı gönder düğmesinden önce');
console.log('quote-more: ok');
