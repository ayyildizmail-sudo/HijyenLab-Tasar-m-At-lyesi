/* Teklif ekranı sadeleştirme: tek ana eylem WhatsApp'tan gönder kalır.
 * JPG indir, JPG önizlemesi, ekibe gönder ve tekrar sipariş bağlantısı tek "Paylaş / indir" menüsünde toplanır.
 * Öğeler başka modüllerce sonradan eklenebildiği için #summary değiştikçe yerleri yeniden denetlenir.
 * Hiçbir öğe silinmez, davranışları değişmez; yalnız yerleri değişir. */
(function (root) {
  'use strict';
  const ORDER = ['downloadQuote', 'journeyQuoteJpeg', 'quoteShare', 'reorderPanel'];
  function ensure(doc) {
    const summary = doc.getElementById('summary');
    if (!summary) return null;
    let menu = doc.getElementById('quoteMore');
    if (!menu) {
      menu = doc.createElement('details'); menu.id = 'quoteMore'; menu.className = 'quoteMore';
      const head = doc.createElement('summary'); head.textContent = 'Paylaş / indir';
      const body = doc.createElement('div'); body.className = 'quoteMoreBody';
      menu.append(head, body);
    }
    const anchor = doc.getElementById('summaryDiscussion');
    if (anchor && anchor.parentNode && anchor.nextSibling !== menu) anchor.after(menu);
    else if (!anchor && !menu.parentNode) { const card = summary.querySelector('article') || summary; card.append(menu); }
    // Isıtıcı seçimi WhatsApp mesajına girer; bu yüzden kutu gönder düğmesinin hemen önünde durur.
    const heater = doc.getElementById('heaterOffer');
    if (heater && anchor && anchor.parentNode && summary.contains(heater) && anchor.previousElementSibling !== heater) anchor.before(heater);
    const body = menu.querySelector('.quoteMoreBody');
    // Yalnız sıra ya da yer bozulduysa taşınır; böylece gözlemci döngüye girmez.
    const want = ORDER.map(id => doc.getElementById(id)).filter(Boolean);
    if (want.some((n, i) => body.children[i] !== n)) body.append(...want);
    return menu;
  }
  function install() {
    const doc = root.document, summary = doc.getElementById('summary');
    if (!summary) return;
    let busy = false;
    const run = () => { if (busy) return; busy = true; try { ensure(doc); } finally { busy = false; } };
    run();
    new root.MutationObserver(run).observe(summary, { childList: true, subtree: true });
  }
  const api = { ORDER, ensure };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabQuoteMore = api;
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
