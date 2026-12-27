import { PRODUCT_NAMES } from './lead-notify.mjs';
import { quoteTotal } from './lead-service.mjs';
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

// Satış panelinin fiyat listesindeki (fiyatlar.json → kokular) yazım: teklif formunda koku kendiliğinden seçilir.
export const PANEL_FRAGRANCES = { flambau: 'Flambeau', green_tea: 'Yeşil Çay', bodrum_mandarin: 'Bodrum Mandalinası', lemon: 'Limon' };

const tl = kurus => (kurus / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
// Müşteri ekranındaki fiyatın dayanağı: tutar, zemin, baskı rengi sayısı. Yurt dışında tutar yoktur (fiyat gösterilmez).
function quoteNotes(lead) {
  const total = quoteTotal(lead), d = lead.printMode === 'unprinted' ? null : lead.design, ground = d?.source === 'declared' ? d.ground : d?.quoteGround;
  const tone = d?.groundPantone ? ' (Pantone ' + d.groundPantone + ')' : /^#[0-9a-f]{6}$/i.test(d?.background || '') && d.background.toLowerCase() !== '#ffffff' ? ' (' + d.background + ')' : '';
  return [
    total ? 'Müşterinin gördüğü tutar: ' + tl(total.totalKurus) + ' (KDV' + (total.plateIncluded ? '' : ' ve klişe') + ' hariç)' : '',
    ground ? 'Zemin: ' + (ground === 'white' ? 'Beyaz' : 'Renkli' + tone) : '',
    d?.finish ? 'Ambalaj kaplaması: ' + (d.finish === 'gloss' ? 'Parlak selefon' : 'Mat selefon') : '',
    Number.isInteger(d?.inkCount) ? 'Baskı rengi sayısı: ' + d.inkCount + (ground === 'colored' ? ' (renkli zemin dahil)' : '') : '',
  ];
}

// Müşterinin yazdığı alan tek satırda kalır: içindeki satır sonu panel notuna sahte satır ekleyemez.
const oneLine = value => typeof value === 'string' ? value.replace(/[\s\u0085]+/g, ' ').trim() : value;

export function panelLead(lead, id) {
  const c = Object.fromEntries(Object.entries(lead.contact).map(([k, v]) => [k, oneLine(v)]));
  const heaterKurus = quoteTotal(lead)?.heaterKurus, market = lead.market || null, fragrance = oneLine(lead.customFragrance || market?.customFragrance);
  const notes = [
    'Baskı: ' + (lead.printMode === 'unprinted' ? 'Baskısız' : 'Logolu / baskılı'),
    fragrance ? 'Özel koku: ' + fragrance : lead.fragrance ? 'Koku: ' + (PANEL_FRAGRANCES[lead.fragrance] || lead.fragrance) : '',
    ...quoteNotes(lead),
    market ? 'Yurt dışı · dil ' + market.lang : '',
    lead.heaterQuantity ? 'Isıtıcı: ' + lead.heaterQuantity + ' adet' + (heaterKurus ? ' · ' + tl(heaterKurus) + ' (KDV hariç, kargosu dahil; görülen tutara ek)' : '') : '',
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
