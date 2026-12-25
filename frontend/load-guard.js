/* Sayfa eksik yüklenirse (bir betik ya da stil dosyası gelmezse, tarayıcı betiği okuyamazsa) üstte tek bir uyarı gösterir.
   Hiçbir dosyaya bağlı değildir: metinleri ve görünüşü kendi içindedir, sayfadaki ilk betiktir ve paketlere girmez.
   Eski tarayıcılarda da çalışsın diye eski yazımla yazılmıştır. */
(function (root) {
  'use strict';
  var TEXT = {
    tr: ['Sayfa tam yüklenemedi. İnternet bağlantınızı kontrol edip yeniden yükleyin.', 'Yeniden yükle'],
    en: ['The page did not load completely. Check your internet connection and reload.', 'Reload'],
    de: ['Die Seite wurde nicht vollständig geladen. Prüfen Sie Ihre Internetverbindung und laden Sie die Seite neu.', 'Neu laden'],
    fr: ['La page ne s’est pas chargée complètement. Vérifiez votre connexion Internet et rechargez la page.', 'Recharger'],
    es: ['La página no se ha cargado por completo. Compruebe su conexión a Internet y vuelva a cargarla.', 'Volver a cargar'],
    it: ['La pagina non è stata caricata completamente. Controllate la connessione a Internet e ricaricatela.', 'Ricarica'],
    ro: ['Pagina nu s-a încărcat complet. Verificați conexiunea la internet și reîncărcați pagina.', 'Reîncărcați'],
    ru: ['Страница загрузилась не полностью. Проверьте подключение к интернету и обновите страницу.', 'Обновить'],
    bg: ['Страницата не се зареди напълно. Проверете интернет връзката си и я презаредете.', 'Презареждане'],
    el: ['Η σελίδα δεν φορτώθηκε πλήρως. Ελέγξτε τη σύνδεσή σας στο διαδίκτυο και φορτώστε την ξανά.', 'Επαναφόρτωση'],
    ar: ['لم تُحمَّل الصفحة بالكامل. تحققوا من اتصالكم بالإنترنت ثم أعيدوا تحميلها.', 'إعادة التحميل']
  };
  // Dil kuralı i18n.js ile aynıdır: ?lang → tarayıcı dili → en; geçersiz ?lang → en.
  function pick(search, languages) {
    var m = /[?&]lang=([^&#]*)/.exec(search || ''), i, code;
    if (m) { code = m[1].toLowerCase(); return Object.prototype.hasOwnProperty.call(TEXT, code) ? code : 'en'; }
    for (i = 0; i < (languages || []).length; i++) { code = String(languages[i] || '').toLowerCase().split(/[-_]/)[0]; if (Object.prototype.hasOwnProperty.call(TEXT, code)) return code; }
    return 'en';
  }
  // Yalnız bizim betik ve stil dosyalarımız sayılır; görsel, yazı tipi ve tarayıcı eklentileri sayılmaz.
  function broken(event, origin) {
    var t = event && event.target, url;
    if (t && t.tagName === 'SCRIPT') url = t.src;
    else if (t && t.tagName === 'LINK' && /stylesheet/i.test(t.rel || '')) url = t.href;
    else if (event && /SyntaxError|is not a function|is not defined|not supported/i.test(event.message || '')) url = event.filename;
    return !!url && String(url).indexOf(origin + '/') === 0;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { TEXT: TEXT, pick: pick, broken: broken }; return; }

  var doc = root.document, done = false, failed = false;
  function show() {
    if (doc.getElementById('loadGuard') || !doc.body) return;
    var lang = pick(root.location.search, root.navigator.languages || [root.navigator.language]), box = doc.createElement('div'), text = doc.createElement('p'), button = doc.createElement('button');
    box.id = 'loadGuard'; box.setAttribute('role', 'alert'); box.setAttribute('data-no-i18n', ''); box.lang = lang; box.dir = lang === 'ar' ? 'rtl' : 'ltr';
    box.style.cssText = 'position:relative;z-index:50;margin:12px;padding:14px 16px;border:2px solid #c2410c;border-radius:12px;background:#fff4ec;color:#7c2d12;font:16px/1.45 Blinker,Arial,sans-serif;text-align:start';
    text.style.cssText = 'margin:0 0 10px;color:inherit;font:inherit';
    button.type = 'button'; button.id = 'loadGuardReload';
    button.style.cssText = 'min-height:44px;padding:0 20px;border:0;border-radius:10px;background:#0b2286;color:#fff;font:600 16px Blinker,Arial,sans-serif;cursor:pointer';
    text.appendChild(doc.createTextNode(TEXT[lang][0])); button.appendChild(doc.createTextNode(TEXT[lang][1]));
    button.onclick = function () { root.location.reload(); };
    box.appendChild(text); box.appendChild(button); doc.body.insertBefore(box, doc.body.firstChild);
    // "Atölye hazırlanıyor…" yazısı beklemesin; gelen bölümler ve iletişim bilgileri görünsün.
    doc.documentElement.className = doc.documentElement.className.replace(/\bhlBoot\b/, '');
  }
  root.addEventListener('error', function (event) {
    if (done || !broken(event, root.location.protocol + '//' + root.location.host)) return;
    failed = true;
    if (doc.readyState !== 'loading') show();
  }, true);
  doc.addEventListener('DOMContentLoaded', function () { if (failed) show(); });
  // Açılış bittikten sonraki hatalar bu uyarının konusu değildir.
  root.addEventListener('load', function () { done = true; });
})(typeof window !== 'undefined' ? window : globalThis);
