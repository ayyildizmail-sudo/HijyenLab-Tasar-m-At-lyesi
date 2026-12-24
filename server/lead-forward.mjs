import { PRODUCT_NAMES } from './lead-notify.mjs';
// Kaydedilen talebi HijyenLab satış paneline aktarır. Yalnız sunucudan, HMAC-SHA256 imzasıyla gönderilir.
// ATOLYE_ANAHTARI (Worker secret) boşsa ya da 32 karakterden kısaysa KAPALIDIR: hiçbir istek çıkmaz.
// Talebin asıl kaydı atölyenin veritabanındadır; buradaki hata ne kaydı ne müşterinin ekranını etkiler.

export function forwardConfigured(env = {}) {
  return typeof env.ATOLYE_ANAHTARI === 'string' && env.ATOLYE_ANAHTARI.length >= 32
    && /^https:\/\/[a-z0-9.-]+$/i.test(env.SATIS_PANEL_URL || '');
}

export async function sign(key, time, nonce, body) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', k, enc.encode(time + '.' + nonce + '.' + body));
  return [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function panelLead(lead, id) {
  const c = lead.contact, market = lead.market || null, fragrance = lead.customFragrance || market?.customFragrance;
  const notes = [
    'Baskı: ' + (lead.printMode === 'unprinted' ? 'Baskısız' : 'Logolu / baskılı'),
    fragrance ? 'Özel koku: ' + fragrance : lead.fragrance ? 'Koku: ' + lead.fragrance : '',
    market ? 'Yurt dışı · dil ' + market.lang : '',
    lead.heaterQuantity ? 'Isıtıcı: ' + lead.heaterQuantity + ' adet' : '',
    'Atölye talep no: ' + id,
  ];
  return {
    musteri_izni: lead.consent?.accepted === true,
    firma: c.companyName, ad: c.contactName, eposta: c.email, telefon: c.phone,
    sehir: market ? String(market.country || '') : [c.province, c.district].filter(Boolean).join(' / '),
    urun: PRODUCT_NAMES[lead.productId] || String(lead.productId || ''),
    adet: market?.cartons ? market.cartons + ' koli' : lead.quantity ? String(lead.quantity) : '',
    not: notes.filter(Boolean).join('\n'),
    tasarim_no: lead.quoteCode || id,
  };
}

// Panel aynı talebi ikinci kez ayıklamaz: yalnız bağlantı kurulamazsa ya da panel 5xx verirse bir kez daha denenir.
// repeat: aynı telefon/e-postadan sık gelen "tekrar" talep; bildirim e-postası gibi aktarılmaz.
export async function forwardLead(env, lead, id, { fetch: send = fetch, now = Date.now, repeat = false, timeoutMs = 8000, waitMs = 2000 } = {}) {
  if (repeat === true) return 'repeat';
  if (!forwardConfigured(env)) return 'off';
  const data = panelLead(lead, id);
  if (!data.musteri_izni) return 'off';
  const body = JSON.stringify(data);
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise(r => setTimeout(r, waitMs));
    try {
      const time = String(Math.floor(now() / 1000)), nonce = crypto.randomUUID();
      const r = await send(env.SATIS_PANEL_URL + '/atolye/talep', {
        method: 'POST', body, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs),
        headers: { 'content-type': 'application/json; charset=utf-8', 'x-atolye-zaman': time, 'x-atolye-nonce': nonce, 'x-atolye-imza': await sign(env.ATOLYE_ANAHTARI, time, nonce, body) },
      });
      if (r.ok) return 'sent';
      if (r.status < 500) return 'rejected';
    } catch (error) {
      if (error?.name === 'TimeoutError') return 'failed'; // panel almış olabilir; ikinci kayıt oluşmasın
    }
  }
  return 'failed';
}
