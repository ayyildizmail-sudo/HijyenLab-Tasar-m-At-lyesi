/* Atölye tam ekranda (iframe dışında) açıldığında üstte "← HijyenLab'a dön" şeridi gösterir.
   Sitenin içine gömülüyken (iframe) görünmez. */
(function(){
  if (window.top !== window) return;
  var hedef = 'https://www.hijyenlab.com/#tasarim-atolyesi';
  try {
    var r = document.referrer ? new URL(document.referrer) : null;
    if (r && (/(^|\.)hijyenlab\.com$/.test(r.hostname) || (r.hostname === location.hostname && r.pathname.indexOf('/ana-sayfa/') > -1))) hedef = r.href.split('#')[0] + '#tasarim-atolyesi';
  } catch (e) {}
  function kur(){
    if (document.querySelector('.hlDonus')) return;
    var st = document.createElement('style');
    st.textContent = '.hlDonus{display:flex;align-items:center;justify-content:center;background:#0b2286;padding:0 12px}' +
      '.hlDonus a{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:#fff;font:700 15px Blinker,Helvetica,Arial,sans-serif;text-decoration:none}' +
      '.hlDonus a:hover{text-decoration:underline}.hlDonus a:focus-visible{outline:3px solid #9fe2ff;outline-offset:2px}';
    document.head.appendChild(st);
    var d = document.createElement('div'); d.className = 'hlDonus';
    var a = document.createElement('a'); a.href = hedef; a.textContent = '← HijyenLab’a dön';
    d.appendChild(a); document.body.insertBefore(d, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
