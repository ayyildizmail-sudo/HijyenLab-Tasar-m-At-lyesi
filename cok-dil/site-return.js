/* Atölye tam ekranda (iframe dışında) açıldığında üstte "← HijyenLab'a dön" şeridi gösterir.
   Sitenin içine gömülüyken (iframe) görünmez; o durumda <html> 'hl-embedded' sınıfı alır ve şirket başlığı gizlenir. Bağlantı seçili dile gider:
   tr → https://www.hijyenlab.com/ , diğer diller → https://www.hijyenlab.com/<dil>/
   Site telefonda atölyeyi tam ekran açarken ?geri=<sayfa adresi> verebilir; adres HijyenLab'a aitse şerit "← Geri dön" olur
   ve müşteriyi geldiği sayfaya götürür. Başka alan adları, http, kullanıcı adı/şifre veya port içeren adresler yok sayılır. */
(function(root){
  var SITE = 'https://www.hijyenlab.com/';
  var LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
  function target(lang){
    var code = String(lang || '').toLowerCase();
    return LANGS.indexOf(code) > -1 ? SITE + code + '/' : SITE;
  }
  // Yalnız HijyenLab sayfaları (ve GitHub önizleme kopyası) kabul edilir; açık yönlendirme olmasın.
  var PREVIEW_HOST = 'ayyildizmail-sudo.github.io', PREVIEW_PATH = '/HijyenLab-Tasar-m-At-lyesi/';
  function backTarget(search, URLCtor){
    try {
      var U = URLCtor || (typeof URL !== 'undefined' ? URL : null);
      if (!U || typeof search !== 'string' || search.length > 2048) return null;
      var raw = new root.URLSearchParams(search).get('geri');
      if (!raw || raw.length > 500) return null;
      var u = new U(raw);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
      var host = u.hostname.toLowerCase();
      var ok = host === 'www.hijyenlab.com' || host === 'hijyenlab.com' || (host === PREVIEW_HOST && u.pathname.indexOf(PREVIEW_PATH) === 0);
      return ok ? u.href : null;
    } catch (e) { return null; }
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { target: target, backTarget: backTarget, SITE: SITE, LANGS: LANGS }; return; }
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
    var d = doc.createElement('nav'); d.className = 'hlDonus'; d.setAttribute('aria-label', 'HijyenLab');
    var back = backTarget(root.location && root.location.search);
    var a = doc.createElement('a'); a.href = back || target(root.HLI18n && root.HLI18n.lang); a.textContent = back ? '← Geri dön' : '← HijyenLab’a dön';
    d.appendChild(a); doc.body.insertBefore(d, doc.body.firstChild);
    // Şirket başlığındaki "www.hijyenlab.com" yazısı da seçili dilin sayfasını açar.
    var site = doc.querySelector('.companyInformation a[href^="https://www.hijyenlab.com"]');
    if (site) site.href = target(root.HLI18n && root.HLI18n.lang);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', kur); else kur();
})(typeof window !== 'undefined' ? window : globalThis);
