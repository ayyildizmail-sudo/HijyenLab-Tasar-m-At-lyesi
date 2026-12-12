import { COMMERCIAL_RULES } from './commercial-rules.generated.mjs';
// Yeni teklif talebi bildirimi (ürün sahibi kararı, 7 Aralık 2026): her yeni talepte e-posta.
// Gönderim Cloudflare'in kendi e-posta bağlamasıyla (send_email) yapılır; dış servis, yapay zekâ yok.
// E-postada kişisel veri YOK: ad, telefon, e-posta, adres ve müşteri görseli eklenmez.
// Yalnız talep özeti ve panel bağlantısı gider; ayrıntı panelde görülür.
// Ortam: NOTIFY_EMAIL (send_email bağlaması), NOTIFY_FROM, NOTIFY_TO, PANEL_URL (isteğe bağlı).

// Özel koku alt sınırı ürüne göre (Oshibori 10.000 adet / 1 palet, diğerleri 20.000 adet / 2 palet).
const customMinimum = id => COMMERCIAL_RULES.customFragranceMinimum[id] ?? COMMERCIAL_RULES.customFragranceMinimum.BM12;
const customPallets = id => COMMERCIAL_RULES.customFragrancePallets[id] ?? COMMERCIAL_RULES.customFragrancePallets.BM12;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i;
// Ürün adları frontend/product-catalog.js ile aynı olmalı (tests/lead-notify.test.mjs denetler).
export const PRODUCT_NAMES = {
  BM12: '25 × 30 cm Rulo Islak Havlu', BM11: '30 × 30 cm Rulo Islak Havlu', BM13: '30 × 35 cm Rulo Islak Havlu',
  BM15: '25 × 25 cm Rulo Islak Havlu', BM21: '7 × 12 cm Islak Mendil', BM545: '20 × 25 cm Katlı Islak Havlu',
  OSHIBORI: 'Oshibori · 22,5 × 24,5 cm Pamuk Havlu',
};

export function notifyConfigured(env = {}) {
  return !!env.NOTIFY_EMAIL && typeof env.NOTIFY_EMAIL.send === 'function'
    && EMAIL.test(env.NOTIFY_FROM || '') && EMAIL.test(env.NOTIFY_TO || '');
}

export function b64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}
export const wrap = s => s.replace(/.{1,76}/g, '$&\r\n');
const istanbul = now => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(now));
const n = v => new Intl.NumberFormat('tr-TR').format(v);

// Özet satırları: yalnız ürün/adet/pazar bilgisi. Kişisel alanlar bilinçli olarak okunmaz.
export function summarize(lead, id, now) {
  const product = PRODUCT_NAMES[lead.productId] || String(lead.productId || '');
  const market = lead.market || null;
  const lines = [
    'Atölyeden yeni bir teklif talebi geldi.',
    '',
    'Talep no: ' + String(id).slice(0, 8).toUpperCase(),
    'Tarih: ' + istanbul(now),
    'Ürün: ' + product + (lead.productId ? ' (' + lead.productId + ')' : ''),
    'Baskı: ' + (lead.printMode === 'unprinted' ? 'Baskısız' : 'Logolu / baskılı'),
  ];
  // Teklif kodu kişisel veri değildir; panelde bu kodla aranır. Yalnız sıkı biçime uyan kod yazılır.
  if (typeof lead.quoteCode === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(lead.quoteCode)) lines.push('Teklif kodu: ' + lead.quoteCode);
  // Görselsiz fiyat akışı: yalnız beyan türü, zemin ve renk sayısı (kişisel veri değil).
  const d = lead.design;
  if (d && d.source === 'declared') lines.push('Tasarım: Görsel yok · müşteri renk beyanı (' + (d.ground === 'colored' ? 'renkli' : 'beyaz') + ' zemin, ' + Number(d.inkCount) + ' renk)');
  if (market) {
    lines.push('Pazar: Yurt dışı · dil ' + String(market.lang || '').toUpperCase() + (market.country ? ' · ülke ' + market.country : ''));
    if (Number.isFinite(market.cartons)) lines.push('Koli: ' + n(market.cartons));
    if (market.customFragrance && String(market.customFragrance).trim()) { const pallets = customPallets(lead.productId); lines.push('Özel koku istendi (en az ' + pallets + ' palet = ' + n(pallets * 36) + ' koli)'); }
  } else if (Number.isFinite(lead.quantity)) {
    lines.push('Adet: ' + n(lead.quantity));
  }
  // Türkiye özel koku: koku adı müşterinin yazdığı serbest metindir, e-postaya yazılmaz (yurt dışıyla aynı).
  if (!market && typeof lead.customFragrance === 'string' && lead.customFragrance.trim()) lines.push('Özel koku istendi (en az ' + n(customMinimum(lead.productId)) + ' adet)');
  if (Number.isFinite(lead.heaterQuantity) && lead.heaterQuantity > 0) lines.push('Isıtıcı dolap: ' + n(lead.heaterQuantity) + ' adet');
  const subject = 'Yeni teklif talebi · ' + (lead.productId || 'ürün') + (market && Number.isFinite(market.cartons) ? ' · ' + n(market.cartons) + ' koli' : Number.isFinite(lead.quantity) ? ' · ' + n(lead.quantity) + ' adet' : '');
  return { subject, lines };
}

export function buildRaw({ from, to, subject, lines, panelUrl, id, now }) {
  const body = [...lines, '', 'Müşteri bilgileri ve tasarım yalnız yönetim panelinde görülür:', panelUrl || '(panel adresi)', '', 'Bu e-posta otomatik gönderilmiştir.'].join('\n');
  const domain = from.split('@')[1];
  return [
    'From: =?UTF-8?B?' + b64('HijyenLab Atölye') + '?= <' + from + '>',
    'To: <' + to + '>',
    'Subject: =?UTF-8?B?' + b64(subject) + '?=',
    'Message-ID: <' + id + '.' + now + '@' + domain + '>',
    'Date: ' + new Date(now).toUTCString().replace('GMT', '+0000'),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap(b64(body)),
  ].join('\r\n');
}

// Talep kaydını hiçbir koşulda bozmaz: hata ya da yavaşlık yutulur, en fazla timeoutMs beklenir.
// repeat: aynı telefon/e-postadan 24 saatte 3'ten fazla gelen "tekrar" talep; spam'i önlemek için e-posta gitmez.
export async function notifyNewLead(env, lead, id, now, { EmailMessage, timeoutMs = 4000, repeat = false } = {}) {
  if (repeat === true) return 'repeat';
  if (!notifyConfigured(env) || typeof EmailMessage !== 'function') return 'off';
  try {
    const { subject, lines } = summarize(lead, id, now);
    const raw = buildRaw({ from: env.NOTIFY_FROM, to: env.NOTIFY_TO, subject, lines, panelUrl: env.PANEL_URL || '', id, now });
    const message = new EmailMessage(env.NOTIFY_FROM, env.NOTIFY_TO, raw);
    let timer;
    await Promise.race([
      env.NOTIFY_EMAIL.send(message),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), timeoutMs); }),
    ]).finally(() => clearTimeout(timer));
    return 'sent';
  } catch {
    return 'failed';
  }
}
