'use strict';
// Madde 10: açılışta tek "Logom yok" girişi; basınca üç mevcut yol açılır (davranışları değişmez).
const assert = require('node:assert/strict'), fs = require('node:fs');
const read = f => fs.readFileSync('frontend/' + f, 'utf8');
const menu = require('../frontend/no-logo-menu.js');
function el(tag, id) {
  const e = { tagName: tag.toUpperCase(), id, children: [], parentNode: null, attrs: {}, textContent: '', listeners: {},
    classList: { s: new Set(), contains(c) { return this.s.has(c); }, toggle(c, on) { on ? this.s.add(c) : this.s.delete(c); } },
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(t, f) { this.listeners[t] = f; },
    get firstElementChild() { return this.children[0] || null; },
    get nextElementSibling() { const c = this.parentNode.children; return c[c.indexOf(this) + 1] || null; },
    after(n) { if (n.parentNode) n.parentNode.children.splice(n.parentNode.children.indexOf(n), 1); const c = this.parentNode.children; c.splice(c.indexOf(this) + 1, 0, n); n.parentNode = this.parentNode; },
    append(n) { this.children.push(n); n.parentNode = this; } };
  return e;
}
const main = el('main'), primary = el('div'), label = el('label', 'focusUpload'), text = el('button', 'textDesignStart'), logo = el('button', 'logoDesignStart');
primary.append(label); primary.append(text); primary.append(logo); main.append(primary);
const persona = el('details', 'personaNoLogo'); persona.open = false;
const all = { main, focusUpload: label, textDesignStart: text, logoDesignStart: logo, personaNoLogo: persona };
const doc = { createElement: t => el(t), getElementById: id => all[id] || null,
  querySelector: s => s === 'main' ? main : s === '.simplePrimary' ? primary : null };
primary.querySelector = s => s === ':scope > label' ? label : null;
const toggle = menu.ensure(doc); all.noLogoToggle = toggle;
assert.equal(toggle.textContent, 'Logom yok');
assert.equal(primary.children[1], toggle, 'yükleme düğmesinin hemen altında');
assert.equal(toggle.attrs['aria-expanded'], 'false');
menu.ensure(doc); assert.equal(primary.children.filter(c => c === toggle).length, 1, 'tekrar eklenmez');
toggle.listeners.click(); assert(main.classList.contains('noLogoOpen')); assert.equal(toggle.attrs['aria-expanded'], 'true');
toggle.listeners.click(); assert(!main.classList.contains('noLogoOpen'));
persona.open = true; menu.ensure(doc); assert(main.classList.contains('noLogoOpen'), 'görselsiz fiyat başka yerden açılırsa menü açık');
const css = read('no-logo-menu.css');
assert.match(css, /welcomeEmpty:not\(\.noLogoOpen\) :is\(#textDesignStart, #logoDesignStart, #welcomeUploadHint\) \{ display: none !important; \}/);
assert.match(css, /#personaNoLogo:not\(\[open\]\)/, 'açık görselsiz panel asla gizlenmez');
assert.match(css, /^#noLogoToggle \{ display: none; \}/m, 'açılış dışında görünmez');
assert(read('text-design-ui.js').includes("'textDesignStart','Adımı yazıyla tasarla'"));
assert(read('logo-design-ui.js').includes("'logoDesignStart','Logo fikirleri göster'"));
const html = read('index.html'); assert(html.includes('no-logo-menu.js') && html.includes('no-logo-menu.css'));
for (const l of ['en','de','fr','es','ru','ro','ar','el','bg','it']) { const d = JSON.parse(fs.readFileSync(`i18n-src/${l}.json`, 'utf8')); for (const k of ['Logom yok','Adımı yazıyla tasarla','Logo fikirleri göster']) assert(d[k], `${l}: ${k}`); }
console.log('PASS no-logo-menu: tek Logom yok girişi, üç seçenek, çeviriler');
