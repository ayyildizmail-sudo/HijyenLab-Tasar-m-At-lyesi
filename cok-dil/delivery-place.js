/* Teslim yeri seçimi (yalnız Türkçe atölye): "Türkiye" fiyatlı akış, "Yurt dışı" fiyatsız palet/koli teklif isteği.
 * Yurt dışı seçimi adrese ?teslim=yurtdisi ekleyip sayfayı yeniden açar (HLI18n.abroad); tasarım başlamadan, açılışta sorulur. */
(function (root) {
  'use strict';
  const PARAM = 'teslim', ABROAD = 'yurtdisi';
  function target(href, abroad) {
    const url = new URL(href);
    if (abroad) url.searchParams.set(PARAM, ABROAD); else url.searchParams.delete(PARAM);
    return url.toString();
  }
  const api = { PARAM, ABROAD, target };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabDeliveryPlace = api;
  const doc = root.document, I = root.HLI18n;
  if (!doc || !I || I.lang !== 'tr') return;
  function button(label, abroad) {
    const b = doc.createElement('button');
    b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', String(I.abroad === abroad));
    if (I.abroad !== abroad) b.addEventListener('click', () => {
      root.location.replace(target(root.location.href, abroad));
    });
    return b;
  }
  function mount() {
    const anchor = doc.getElementById('welcomeDelivery');
    if (!anchor || doc.getElementById('deliveryPlace')) return !!anchor;
    const box = doc.createElement('div'); box.id = 'deliveryPlace'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Teslim yeri');
    const label = doc.createElement('span'); label.textContent = 'Teslim yeri:';
    // Türkiye dışından açılan sayfada seçim yoktur, yalnız açıklama görünür.
    if (!I.marketAbroad) box.append(label, button('Türkiye', false), button('Yurt dışı', true));
    if (I.abroad) { const note = doc.createElement('small'); note.textContent = 'Yurt dışı teslimde fiyat yerine palet bazında teklif isteği alınır.'; box.append(note); }
    anchor.before(box);
    return true;
  }
  let tries = 0;
  const timer = root.setInterval(() => { if (mount() || ++tries > 40) root.clearInterval(timer); }, 250);
})(typeof window !== 'undefined' ? window : globalThis);
