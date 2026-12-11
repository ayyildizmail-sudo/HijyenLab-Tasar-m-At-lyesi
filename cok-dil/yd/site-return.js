/* Atölye tam ekranda (iframe dışında) açıldığında üstte "← HijyenLab'a dön" şeridi gösterir.
   Sitenin içine gömülüyken (iframe) görünmez; o durumda <html> 'hl-embedded' sınıfı alır ve şirket başlığı gizlenir. Bağlantı seçili dile gider:
   tr → https://www.hijyenlab.com/ , diğer diller → https://www.hijyenlab.com/<dil>/ */
(function(root){
  var SITE = 'https://www.hijyenlab.com/';
  var LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
  function target(lang){
    var code = String(lang || '').toLowerCase();
    return LANGS.indexOf(code) > -1 ? SITE + code + '/' : SITE;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { target: target, SITE: SITE, LANGS: LANGS }; return; }
  root.HijyenLabSiteReturn = { target: target };
  // Sitenin içine gömülüyken (iframe) atölyenin kendi şirket başlığı gizlenir; site zaten kendi başlığını gösterir.
  if (root.top !== root) { if (root.document && root.document.documentElement) root.document.documentElement.classList.add('hl-embedded'); return; }
  var doc = root.document;
  function kur(){
    if (doc.querySelector('.hlDonus')) return;
    var st = doc.createElement('style');
    st.textContent = '.hlDonus{display:flex;align-items:center;justify-content:center;background:#0b2286;padding:0 12px}' +
      '.hlDonus a{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:#fff;font:700 15px Blinker,Arial,sans-serif;text-decoration:none}' +
      '.hlDonus a:hover{text-decoration:underline}.hlDonus a:focus-visible{outline:3px solid #9fe2ff;outline-offset:2px}';
    doc.head.appendChild(st);
    var d = doc.createElement('div'); d.className = 'hlDonus';
    var a = doc.createElement('a'); a.href = target(root.HLI18n && root.HLI18n.lang); a.textContent = '← HijyenLab’a dön';
    d.appendChild(a); doc.body.insertBefore(d, doc.body.firstChild);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', kur); else kur();
})(typeof window !== 'undefined' ? window : globalThis);
