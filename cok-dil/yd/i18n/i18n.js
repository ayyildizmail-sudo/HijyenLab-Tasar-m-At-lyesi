/* Çok dil katmanı. Dil: ?lang=xx → navigator.language → en. Geçersiz/boş ?lang → en (Türkiye fiyatı yalnız açıkça tr'de).
 * Türkçe kaynak metin anahtardır: sözlük { "Türkçe metin": "çeviri" }. Türkçede hiçbir şey yapmaz.
 * Yabancı dilde sayfadaki metin düğümleri ve placeholder/title/aria-label/alt öznitelikleri çevrilir;
 * WhatsApp mesajı, çizim (canvas) gibi DOM dışı metinler HLI18n.t(...) ile çevrilir.
 * Eksik anahtar Türkçe kalır ve konsola bir kez uyarı yazılır. */
(function (root) {
  'use strict';
  const LOCALES = Object.freeze({ tr: 'tr-TR', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU', ro: 'ro-RO', ar: 'ar-u-nu-latn', el: 'el-GR', bg: 'bg-BG', it: 'it-IT' });
  const LANGS = Object.freeze(Object.keys(LOCALES));
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  // Türkçeye özgü harfler; Almancada ö/ü, Fransızcada ç doğal harftir.
  function turkishLetters(lang) { return lang === 'de' ? /[çğışÇĞİŞ]/ : lang === 'fr' ? /[ğıöşüĞİÖŞÜ]/ : /[çğıöşüÇĞİÖŞÜ]/; }

  function pick(search, languages) {
    let param = null;
    try { param = new URLSearchParams(search || '').get('lang'); } catch { param = null; }
    if (param !== null) { const p = String(param).trim().toLowerCase(); return LANGS.includes(p) ? p : 'en'; }
    for (const value of languages || []) { const p = String(value || '').toLowerCase().split(/[-_]/)[0]; if (LANGS.includes(p)) return p; }
    return 'en';
  }

  function create(lang) {
    const dict = Object.create(null), patterns = [], missing = new Set(), cache = new Map();
    let fragments = [];
    const foreign = lang !== 'tr', TURKISH = turkishLetters(lang), PROPER = /Türkiye|Muğla|Çeşme/g; // özel adlar çevrilmez
    function register(code, entries, rules) {
      if (code !== lang) return;
      for (const [k, v] of Object.entries(entries || {})) if (typeof v === 'string' && v) dict[k] = v;
      for (const [re, out] of rules || []) patterns.push([new RegExp('^' + re + '$', 'u'), out]);
      fragments = Object.keys(dict).filter(k => k.length >= 8).sort((a, b) => b.length - a.length);
      cache.clear();
    }
    // Türkçe biçimli sayı (5.200 / 3,5) hedef dilin biçimine çevrilir; tarih/kod gibi belirsizler aynen kalır.
    // Gruplama dilin kendi kuralıyla (HLI18n.number ile aynı biçim): ör. en 5,200 · de 5.200 · es 5200 / 20.000 · ar 14,400.
    function localNumber(m) {
      if (!/^\d{1,3}(\.\d{3})+(,\d+)?$|^\d+(,\d+)?$/.test(m)) return m;
      const n = Number(m.replace(/\./g, '').replace(',', '.'));
      if (!Number.isFinite(n)) return m;
      const decimals = (m.split(',')[1] || '').length;
      try { return new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: decimals, maximumFractionDigits: decimals, ...(n >= 10000 || /\./.test(m) ? {} : { useGrouping: false }) }).format(n); } catch { return m; }
    }
    // {ad} → değer (sayı ise dilin biçimiyle). {ad|one:palette|other:palettes} → sayıya göre sözcük (Intl.PluralRules);
    // sözcükteki # sayının kendisidir (Arapçada 1 ve 2 sayısız yazılır).
    function plural(value, forms) {
      const list = Object.fromEntries(forms.split('|').map(f => { const i = f.indexOf(':'); return [f.slice(0, i), f.slice(i + 1)]; }));
      let rule = 'other';
      try { rule = new Intl.PluralRules(LOCALES[lang]).select(Number(value)); } catch { /* genel biçim */ }
      return (list[rule] ?? list.other ?? '').replace('#', shown(value));
    }
    function shown(value) { return typeof value === 'number' ? new Intl.NumberFormat(LOCALES[lang]).format(value) : String(value); }
    function fill(s, vars) { return vars ? s.replace(/\{(\w+)(?:\|([^{}]+))?\}/g, (m, k, forms) => (Object.hasOwn(vars, k) ? (forms ? plural(vars[k], forms) : shown(vars[k])) : m)) : s; }
    function warn(s) { if (!missing.has(s)) { missing.add(s); if (root.console && root.location?.hostname !== '') root.console.warn('[i18n:' + lang + '] eksik çeviri:', s); } }
    const letter = /[\p{L}\p{N}]/u;
    // Tam eşleşme ya da sayı şablonu ("Otomatik tahmin: {#} klişe."; sayı dile göre biçimlenir); yoksa null.
    function exact(s) {
      if (Object.hasOwn(dict, s)) return dict[s];
      if (/\d/.test(s)) {
        const nums = [];
        const tpl = s.replace(/\d+(?:[.,]\d+)*/g, m => { nums.push(m); return '{#}'; });
        if (Object.hasOwn(dict, tpl)) { let i = 0; return dict[tpl].replace(/\{#(?:\|([^{}]+))?\}/g, (m, forms) => (forms ? plural(Number(String((forms.includes('#') ? nums[i++] : nums[i - 1]) ?? '').replace(/\./g, '').replace(',', '.')), forms) : localNumber(nums[i++] ?? ''))); }
      }
      return null;
    }
    function core(s) {
      const direct = exact(s);
      if (direct !== null) return direct;
      for (const [re, out] of patterns) { const m = re.exec(s); if (m) return out.replace(/\$(\d)/g, (x, i) => translate(m[+i] || '')); }
      // "A · B" metninin her parçası sözlükte (ya da sayı şablonunda) varsa parça parça çevrilir.
      if (s.includes(' · ')) { const parts = s.split(' · ').map(exact); if (parts.every(x => x !== null)) return parts.join(' · '); }
      // "Etiket: değer" (ör. "Koku: Diğer: Vanilla"): etiket sözlükteyse ayrı, değer ayrıca çevrilir.
      const label = /^([^:\n]{2,48}):[ \t](.+)$/su.exec(s);
      if (label && Object.hasOwn(dict, label[1] + ':')) return dict[label[1] + ':'] + ' ' + translate(label[2]);
      const whole = fragmentsOf(s);
      if (!TURKISH.test(whole) || !s.includes(' · ')) return whole;
      // "A · B · C" gibi birleştirilmiş metinde her parça ayrıca (kısa olsa da) çevrilir; daha az Türkçe kalan seçilir.
      const parts = s.split(' · ').map(part => {
        if (!part.trim()) return part;
        if (Object.hasOwn(dict, part + ' ·')) return dict[part + ' ·'].replace(/\s*·\s*$/, '');
        return core(part);
      }).join(' · ');
      const count = x => (x.match(new RegExp(TURKISH.source, 'g')) || []).length;
      return count(parts) < count(whole) ? parts : whole;
    }
    function fragmentsOf(s) {
      let out = s;
      for (const key of fragments) {
        if (out.length < key.length) continue;
        let i = out.indexOf(key);
        const inside = dict[key].indexOf(key); // "Oshibori" → "أوشيبوري (Oshibori)" gibi çeviride ad yine geçer
        while (i >= 0) {
          // Zaten çevrilmiş metin sayfada ikinci kez çevrilmez.
          if (inside >= 0 && i >= inside && out.startsWith(dict[key], i - inside)) { i = out.indexOf(key, i - inside + dict[key].length); continue; }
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
      const done = core(body);
      // Çeviri yalnız noktalama ise ("okuyabilirsiniz." → ".") öndeki boşluk atılır.
      const out = (/^[.,;:!?。]$/.test(done) ? '' : lead) + done + tail;
      if (TURKISH.test(out.replace(PROPER, ''))) warn(body);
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
  // Fiyatsız yurt dışı sürümü (/yd/, scripts/build-foreign.mjs): <meta name="hl-build" content="yd"> varsa Türkçe hiç seçilmez (?lang=tr → en).
  const ydBuild = !!(root.document && root.document.querySelector && root.document.querySelector('meta[name="hl-build"][content="yd"]'));
  const picked = pick(root.location ? root.location.search : '', nav);
  const lang = ydBuild && picked === 'tr' ? 'en' : picked;
  // Türkiye dışından açılan sayfa: sunucu <meta name="hl-market" content="abroad"> ekler (server/market-page.mjs); Türkçede de fiyat gösterilmez.
  // Sunucu ülkeyi bilmiyorsa (sunucu/acik/giris.php) content="saat-dilimi" yazar: tarayıcının saat dilimine bakılır. Saat dilimi okunamazsa ya da UTC ise fiyat görünür.
  const marketTag = root.document && root.document.querySelector ? root.document.querySelector('meta[name="hl-market"]') : null;
  function zoneAbroad(zone) { return typeof zone === 'string' && /^[A-Z][A-Za-z]+\//.test(zone) && !/^(Etc\/|(Europe|Asia)\/Istanbul$)/.test(zone); }
  function browserZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return ''; } }
  const market = marketTag ? marketTag.content : '';
  const marketAbroad = market === 'abroad' || (market === 'saat-dilimi' && zoneAbroad(browserZone()));
  // Yurt dışı teslim: yabancı dil ya da Türkçede ?teslim=yurtdisi. Fiyat yerine palet/koli teklif isteği (fiyatsız) gösterilir.
  function abroadOf(search, code) { if (code !== 'tr') return true; try { return new URLSearchParams(search || '').get('teslim') === 'yurtdisi'; } catch { return false; } }
  const engine = create(lang);
  const foreign = lang !== 'tr';
  const abroad = marketAbroad || abroadOf(root.location ? root.location.search : '', lang);
  const locale = LOCALES[lang];
  const api = {
    LANGS, LOCALES, pick, abroadOf, zoneAbroad, create, turkishLetters, lang, locale, foreign, abroad, marketAbroad, dir: lang === 'ar' ? 'rtl' : 'ltr',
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
  if (abroad) doc.documentElement.classList.add('hl-foreign');
  if (!foreign) return;
  // Sözlük, sayfa gövdesi okunmadan önce yüklenir (aynı kaynak, eşzamanlı).
  const base = (doc.currentScript && doc.currentScript.src) ? doc.currentScript.src.replace(/i18n\.js(\?.*)?$/, '') : 'i18n/';
  const version = (doc.currentScript && /\?v=([\w]+)/.exec(doc.currentScript.src)) ? '?v=' + /\?v=([\w]+)/.exec(doc.currentScript.src)[1] : '';
  if (doc.readyState === 'loading') doc.write('<script src="' + base + lang + '.js' + version + '"><\/script>');
  else { const s = doc.createElement('script'); s.src = base + lang + '.js' + version; doc.head.append(s); }

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
  const done = new WeakMap();
  function skip(el) { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { if (SKIP.has(e.tagName) && !(e.tagName === 'PRE' && e.id === 'requestPreview') && e.tagName !== 'NOSCRIPT') return true; if (e.hasAttribute('data-no-i18n') || e.isContentEditable) return true; } return false; }
  // Uygulama kodu "metin X değilse X yaz" kontrolü yapar. textContent okunurken çevrilmiş düğümün Türkçe
  // aslı döndürülür; böylece uygulama ile çevirici birbirini sonsuz düzeltmez.
  const source = new WeakMap();
  const desc = Object.getOwnPropertyDescriptor(root.Node.prototype, 'textContent');
  function original(node) { const s = source.get(node), v = node.nodeValue; return s && s.out === v ? s.orig : v; }
  if (desc && desc.get && desc.set) {
    Object.defineProperty(root.Node.prototype, 'textContent', {
      configurable: true, enumerable: desc.enumerable, set: desc.set,
      get() {
        if (this.nodeType === 3) return original(this);
        if (this.nodeType !== 1 && this.nodeType !== 11) return desc.get.call(this);
        let out = '';
        const w = doc.createTreeWalker(this, 4);
        for (let n = w.nextNode(); n; n = w.nextNode()) out += original(n);
        return out;
      },
    });
  }
  // Sigorta: bir düğüm kısa sürede çok kez yeniden yazılırsa çeviri o düğümde bırakılır (sayfa donmaz).
  const churn = new WeakMap();
  function tooBusy(node) {
    const now = Date.now(), c = churn.get(node) || { t: now, n: 0 };
    if (now - c.t > 2000) { c.t = now; c.n = 0; }
    c.n++; churn.set(node, c);
    return c.n > 40;
  }
  function text(node) {
    const v = node.nodeValue;
    if (!v || !v.trim() || done.get(node) === v || skip(node.parentElement)) return;
    if (tooBusy(node)) return;
    const out = engine.translate(v);
    done.set(node, out);
    if (out !== v) { source.set(node, { out, orig: v }); node.nodeValue = out; }
  }
  // TEXTAREA içeriği (müşteri metni, WhatsApp taslağı) çevrilmez; yalnız placeholder/title/aria-label öznitelikleri çevrilir.
  function skipAttrs(el) { return el.tagName === 'TEXTAREA' ? el.hasAttribute('data-no-i18n') || skip(el.parentElement) : skip(el); }
  function attrs(el) {
    if (skipAttrs(el)) return;
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v && v.trim()) { const out = engine.translate(v); if (out !== v && !tooBusy(el)) el.setAttribute(a, out); } }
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
