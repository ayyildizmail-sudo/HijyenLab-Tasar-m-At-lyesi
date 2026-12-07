/* Çok dil katmanı. Dil: ?lang=xx → navigator.language → tr. Geçersiz ?lang → tr.
 * Türkçe kaynak metin anahtardır: sözlük { "Türkçe metin": "çeviri" }. Türkçede hiçbir şey yapmaz.
 * Yabancı dilde sayfadaki metin düğümleri ve placeholder/title/aria-label/alt öznitelikleri çevrilir;
 * WhatsApp mesajı, çizim (canvas) gibi DOM dışı metinler HLI18n.t(...) ile çevrilir.
 * Eksik anahtar Türkçe kalır ve konsola bir kez uyarı yazılır. */
(function (root) {
  'use strict';
  const LOCALES = Object.freeze({ tr: 'tr-TR', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU', ro: 'ro-RO', ar: 'ar-u-nu-latn', el: 'el-GR', bg: 'bg-BG', it: 'it-IT' });
  const LANGS = Object.freeze(Object.keys(LOCALES));
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const TURKISH = /[çğıöşüÇĞİÖŞÜ]/;

  function pick(search, languages) {
    let param = null;
    try { param = new URLSearchParams(search || '').get('lang'); } catch { param = null; }
    if (param !== null) { const p = String(param).trim().toLowerCase(); return LANGS.includes(p) ? p : 'tr'; }
    for (const value of languages || []) { const p = String(value || '').toLowerCase().split(/[-_]/)[0]; if (LANGS.includes(p)) return p; }
    return 'tr';
  }

  function create(lang) {
    const dict = Object.create(null), patterns = [], missing = new Set(), cache = new Map();
    let fragments = [];
    const foreign = lang !== 'tr';
    function register(code, entries, rules) {
      if (code !== lang) return;
      for (const [k, v] of Object.entries(entries || {})) if (typeof v === 'string' && v) dict[k] = v;
      for (const [re, out] of rules || []) patterns.push([new RegExp('^' + re + '$', 'u'), out]);
      fragments = Object.keys(dict).filter(k => k.length >= 8).sort((a, b) => b.length - a.length);
      cache.clear();
    }
    function fill(s, vars) { return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (Object.hasOwn(vars, k) ? String(vars[k]) : m)) : s; }
    function warn(s) { if (!missing.has(s)) { missing.add(s); if (root.console && root.location?.hostname !== '') root.console.warn('[i18n:' + lang + '] eksik çeviri:', s); } }
    const letter = /[\p{L}\p{N}]/u;
    function core(s) {
      if (Object.hasOwn(dict, s)) return dict[s];
      for (const [re, out] of patterns) { const m = re.exec(s); if (m) return out.replace(/\$(\d)/g, (x, i) => translate(m[+i] || '')); }
      let out = s;
      for (const key of fragments) {
        if (out.length < key.length) continue;
        let i = out.indexOf(key);
        while (i >= 0) {
          const before = out[i - 1], after = out[i + key.length];
          if ((!before || !letter.test(before) || !letter.test(key[0])) && (!after || !letter.test(after) || !letter.test(key[key.length - 1]))) {
            out = out.slice(0, i) + dict[key] + out.slice(i + key.length); i = out.indexOf(key, i + dict[key].length);
          } else i = out.indexOf(key, i + 1);
        }
      }
      return out;
    }
    // Ön/arka boşluk korunur; tamamen eşleşmeyen metin parça parça çevrilir.
    function translate(text) {
      if (!foreign || typeof text !== 'string' || !text.trim()) return text;
      if (cache.has(text)) return cache.get(text);
      const lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0], body = text.trim();
      const out = lead + core(body) + tail;
      if (TURKISH.test(out)) warn(body);
      cache.set(text, out);
      return out;
    }
    // WhatsApp gibi çok satırlı mesajlar: her satır; "Etiket: değer" satırında etiket ayrıca çevrilir.
    function message(text) {
      if (!foreign) return String(text);
      return String(text).split('\n').map(line => {
        const m = /^([^:\n]{2,48}):[ \t](.*)$/.exec(line);
        if (m && Object.hasOwn(dict, m[1] + ':')) return dict[m[1] + ':'] + ' ' + translate(m[2]);
        return translate(line);
      }).join('\n');
    }
    function t(source, vars) { return fill(foreign ? translate(String(source)) : String(source), vars); }
    return { register, translate, t, message, missing, dict };
  }

  const nav = root.navigator ? (root.navigator.languages && root.navigator.languages.length ? root.navigator.languages : [root.navigator.language]) : [];
  const lang = pick(root.location ? root.location.search : '', nav);
  const engine = create(lang);
  const foreign = lang !== 'tr';
  const locale = LOCALES[lang];
  const api = {
    LANGS, LOCALES, pick, create, lang, locale, foreign, dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: engine.t, translate: engine.translate, message: engine.message, register: engine.register, missing: engine.missing,
    number(value, options) { return new Intl.NumberFormat(locale, options).format(value); },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HLI18n = api;
  const doc = root.document;
  if (!doc) return;
  doc.documentElement.lang = lang;
  doc.documentElement.dir = api.dir;
  doc.documentElement.dataset.lang = lang;
  if (!foreign) return;
  doc.documentElement.classList.add('hl-foreign');
  // Sözlük, sayfa gövdesi okunmadan önce yüklenir (aynı kaynak, eşzamanlı).
  const base = (doc.currentScript && doc.currentScript.src) ? doc.currentScript.src.replace(/i18n\.js(\?.*)?$/, '') : 'i18n/';
  const version = (doc.currentScript && /\?v=([\w]+)/.exec(doc.currentScript.src)) ? '?v=' + /\?v=([\w]+)/.exec(doc.currentScript.src)[1] : '';
  if (doc.readyState === 'loading') doc.write('<script src="' + base + lang + '.js' + version + '"><\/script>');
  else { const s = doc.createElement('script'); s.src = base + lang + '.js' + version; doc.head.append(s); }

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
  const done = new WeakMap();
  function skip(el) { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { if (SKIP.has(e.tagName) && !(e.tagName === 'PRE' && e.id === 'requestPreview') && e.tagName !== 'NOSCRIPT') return true; if (e.hasAttribute('data-no-i18n') || e.isContentEditable) return true; } return false; }
  function text(node) {
    const v = node.nodeValue;
    if (!v || !v.trim() || done.get(node) === v || skip(node.parentElement)) return;
    const out = engine.translate(v);
    done.set(node, out);
    if (out !== v) node.nodeValue = out;
  }
  function attrs(el) {
    if (skip(el)) return;
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v && v.trim()) { const out = engine.translate(v); if (out !== v) el.setAttribute(a, out); } }
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && el.value) { const out = engine.translate(el.value); if (out !== el.value) el.value = out; }
  }
  function walk(root0) {
    if (root0.nodeType === 3) { text(root0); return; }
    if (root0.nodeType !== 1 && root0.nodeType !== 9 && root0.nodeType !== 11) return;
    if (root0.nodeType === 1) attrs(root0);
    const w = doc.createTreeWalker(root0, 5 /* element + text */);
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) text(n); else attrs(n); }
  }
  api.walk = walk;
  if (doc.title) doc.title = engine.translate(doc.title);
  const observer = new root.MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') attrs(m.target);
      else for (const n of m.addedNodes) walk(n);
    }
  });
  observer.observe(doc.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(['value']) });
  walk(doc.documentElement);
  doc.addEventListener('DOMContentLoaded', () => { walk(doc.documentElement); if (doc.title) doc.title = engine.translate(doc.title); }, { once: true });
  // Tarayıcı diyalogları da çevrilir.
  for (const name of ['alert', 'confirm', 'prompt']) { const original = root[name]; if (typeof original === 'function') root[name] = function (message, ...rest) { return original.call(root, engine.translate(String(message ?? '')), ...rest); }; }
})(typeof window !== 'undefined' ? window : globalThis);
