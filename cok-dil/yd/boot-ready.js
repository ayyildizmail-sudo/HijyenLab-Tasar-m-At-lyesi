/* İlk açılışta yerleşim kaymasını önler (denetim Y4).
   Ön yüz onlarca ertelenmiş (defer) betikle kurulur: karşılama düzeni, ürün seçici, galeri ve yükleme düğmeleri
   DOMContentLoaded'a kadar adım adım yer değiştirir. <html class="hlBoot"> iken ana bölüm görünmez (visibility:hidden,
   yer kaplar ama boyanmaz; kayma sayılmaz). Bu betik en son yüklenir: bütün betikler ve DOMContentLoaded
   işleyicileri çalıştıktan, yazı tipleri hazır olduktan (en çok 2,5 sn) ve iki kare çizildikten sonra sınıfı kaldırır.
   Betik yüklenemezse style.css'teki yedek animasyon ana bölümü 12 sn sonra yine gösterir. */
(function (root) {
  'use strict';
  const doc = root.document;
  if (!doc || !doc.documentElement) return;
  const wait = ms => new Promise(resolve => root.setTimeout(resolve, ms));
  let shown = false;
  function reveal() {
    if (shown) return;
    shown = true;
    doc.documentElement.classList.remove('hlBoot');
    try { doc.dispatchEvent(new root.CustomEvent('hl:ready')); } catch { /* eski tarayıcı */ }
  }
  function frames() { return new Promise(resolve => { if (typeof root.requestAnimationFrame !== 'function') { resolve(); return; } root.requestAnimationFrame(() => root.requestAnimationFrame(resolve)); }); }
  function settle() {
    const fonts = doc.fonts && doc.fonts.ready ? Promise.race([doc.fonts.ready, wait(2500)]) : Promise.resolve();
    // Arka plan sekmesinde kare çizilmez; kısa süre sınırı yine de gösterir.
    fonts.then(() => Promise.race([frames(), wait(250)])).then(reveal, reveal);
  }
  root.HijyenLabBoot = Object.freeze({ reveal, get ready() { return shown; } });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', settle, { once: true });
  else settle();
})(typeof window !== 'undefined' ? window : globalThis);
