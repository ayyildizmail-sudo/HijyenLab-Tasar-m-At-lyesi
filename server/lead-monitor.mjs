// Canlı izleme e-postası (ürün sahibi kararı, 12 Aralık 2026).
// (a) Günlük kontrol (Cloudflare Cron Trigger → worker `scheduled`): son 24 saatte hiç teklif talebi
//     yoksa ya da veritabanına ulaşılamıyorsa ürün sahibine kısa bir e-posta gider.
// (b) Hata anında: /api/leads talebi sunucu hatasıyla (5xx) kaydedilemezse e-posta gider; en çok saatte bir.
// Gönderim mevcut NOTIFY_EMAIL (send_email) bağlamasıyla yapılır; dış servis, yapay zekâ yok.
// E-postalarda kişisel veri YOK: yalnız durum, sayı, saat ve panel bağlantısı.
// Bildirim yapılandırılmamışsa sessizce atlanır; hiçbir hata talebi ya da worker'ı bozmaz.
import { notifyConfigured, b64, wrap } from './lead-notify.mjs';
import { capabilities } from './lead-service.mjs';

export const DAY_MS = 24 * 60 * 60 * 1000, HOUR_MS = 60 * 60 * 1000;
// Günlük kontrol saati: Türkiye 18:07 = UTC 15:07 (Türkiye'de yaz saati uygulaması yok, UTC+3 sabit).
export const DAILY_CRON = '7 15 * * *';
const FAILURE_PATH = '/__izleme/talep-hatasi';

const istanbul = now => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(now));

export function buildMonitorRaw({ from, to, subject, lines, panelUrl, tag, now }) {
  const body = [...lines, '', 'Yönetim paneli:', panelUrl || '(panel adresi)', '', 'Bu e-posta otomatik gönderilmiştir (canlı izleme). Kişisel veri içermez.'].join('\n');
  const domain = from.split('@')[1];
  return [
    'From: =?UTF-8?B?' + b64('HijyenLab Atölye İzleme') + '?= <' + from + '>',
    'To: <' + to + '>',
    'Subject: =?UTF-8?B?' + b64(subject) + '?=',
    'Message-ID: <izleme-' + tag + '.' + now + '@' + domain + '>',
    'Date: ' + new Date(now).toUTCString().replace('GMT', '+0000'),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap(b64(body)),
  ].join('\r\n');
}

async function send(env, EmailMessage, { subject, lines, tag, now }, timeoutMs) {
  const raw = buildMonitorRaw({ from: env.NOTIFY_FROM, to: env.NOTIFY_TO, subject, lines, panelUrl: env.PANEL_URL || '', tag, now });
  let timer;
  try {
    await Promise.race([
      env.NOTIFY_EMAIL.send(new EmailMessage(env.NOTIFY_FROM, env.NOTIFY_TO, raw)),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), timeoutMs); }),
    ]);
    return 'sent';
  } catch {
    return 'failed';
  } finally {
    clearTimeout(timer);
  }
}

export function noLeadsMail(now, lastLeadAt) {
  return {
    tag: 'gunluk', now,
    subject: 'Atölye izleme · Bugün hiç teklif talebi gelmedi',
    lines: [
      'Bugün hiç teklif talebi gelmedi — site ve form çalışıyor mu kontrol edin.',
      '',
      'Kontrol saati: ' + istanbul(now),
      'Son 24 saatteki teklif talebi: 0',
      'Son talep: ' + (Number.isFinite(lastLeadAt) && lastLeadAt > 0 ? istanbul(lastLeadAt) : 'kayıtlı talep yok'),
      'Veritabanı: erişilebilir',
      '',
      'Öneri: siteyi açıp tasarım ve teklif formunun açıldığını kontrol edin. Sorun yoksa bu e-postayı yok sayabilirsiniz.',
    ],
  };
}

export function dbDownMail(now) {
  return {
    tag: 'veritabani', now,
    subject: 'Atölye izleme · Veritabanına ulaşılamadı',
    lines: [
      'Günlük kontrol sırasında veritabanına ulaşılamadı. Yeni teklif talepleri şu anda kaydedilemiyor olabilir.',
      '',
      'Kontrol saati: ' + istanbul(now),
      '',
      'Öneri: yönetim panelini açın; talepler listelenmiyorsa web yöneticisine haber verin (Cloudflare → D1 ve Worker günlükleri).',
    ],
  };
}

export function leadFailureMail(now, status, code) {
  const safeCode = /^[a-z_]{1,40}$/.test(code || '') ? code : 'bilinmiyor';
  return {
    tag: 'talep-hatasi', now,
    subject: 'Atölye izleme · Teklif talebi kaydedilemedi',
    lines: [
      'Bir teklif talebi sunucu hatası nedeniyle kaydedilemedi.',
      '',
      'Saat: ' + istanbul(now),
      'Hata: HTTP ' + Number(status) + ' (' + safeCode + ')',
      'Müşteri formda hata mesajı gördü; bu talep panele düşmedi.',
      '',
      'Bu uyarı en çok saatte bir gönderilir; aynı saat içindeki diğer hatalar için ayrıca e-posta gelmez.',
      'Öneri: yönetim panelini açın; sorun sürüyorsa web yöneticisine haber verin.',
    ],
  };
}

// (a) Günlük kontrol. Dönüş: { state: 'off'|'disabled'|'ok'|'no_leads'|'db_unreachable', mail?: 'sent'|'failed' }.
/** @param {any} env @param {number} [now] @param {{ EmailMessage?: any, db?: any, timeoutMs?: number }} [options] */
export async function dailyLeadCheck(env, now = Date.now(), { EmailMessage, db = env?.DB, timeoutMs = 8000 } = {}) {
  try {
    if (!notifyConfigured(env) || typeof EmailMessage !== 'function') return { state: 'off' };
    if (!capabilities(env).leadEnabled) return { state: 'disabled' };
    let row;
    try {
      if (!db || typeof db.prepare !== 'function') throw new Error('no_db');
      const result = await db.prepare('SELECT (SELECT COUNT(*) FROM leads WHERE created_at>=?) AS count,(SELECT MAX(created_at) FROM leads) AS last_at').bind(now - DAY_MS).all();
      if (!result || result.success === false) throw new Error('db');
      row = result.results?.[0];
      if (!row || !Number.isFinite(Number(row.count))) throw new Error('db');
    } catch {
      return { state: 'db_unreachable', mail: await send(env, EmailMessage, dbDownMail(now), timeoutMs) };
    }
    if (Number(row.count) > 0) return { state: 'ok', count: Number(row.count) };
    return { state: 'no_leads', mail: await send(env, EmailMessage, noLeadsMail(now, row.last_at === null ? null : Number(row.last_at)), timeoutMs) };
  } catch {
    return { state: 'error' };
  }
}

// (b) Saatte en çok bir hata e-postası. Önce bu worker örneğinin belleğine, sonra Cache API'ye (caches.default)
// 1 saat ömürlü bir işaret bakılır. Yeni D1 tablosu/göçü gerekmez. Sınırlama: Cache API veri merkezi başına
// yereldir ve erken silinebilir; workers.dev adresinde çalışmayabilir. Bu yüzden saatlik sınır "en iyi çaba"dır:
// farklı veri merkezlerinden aynı saatte birkaç e-posta gelebilir.
let lastFailureAlertAt = 0;
export function resetFailureAlertMemory() { lastFailureAlertAt = 0; }

export async function claimFailureSlot(now, cache, keyUrl) {
  if (lastFailureAlertAt && now - lastFailureAlertAt < HOUR_MS) return false;
  if (cache && keyUrl) {
    try { if (await cache.match(keyUrl)) return false; } catch { /* önbellek yoksa bellek sınırı yeter */ }
  }
  lastFailureAlertAt = now;
  if (cache && keyUrl) {
    try {
      await cache.put(keyUrl, new Response(String(now), { headers: { 'Cache-Control': 'public, max-age=3600', 'Content-Type': 'text/plain' } }));
    } catch { /* yok sayılır */ }
  }
  return true;
}

// 5xx ise ve talep toplama kapalı değilse (collection_disabled bilinçli bir ayardır) hata sayılır.
// 4xx (doğrulama, 429 hız sınırı, çakışma) hiçbir zaman e-posta göndermez.
/** @param {Request} request @param {Response | null} response @param {any} env @param {number} [now] @param {{ EmailMessage?: any, cache?: any, timeoutMs?: number }} [options] */
export async function watchLeadResponse(request, response, env, now = Date.now(), { EmailMessage, cache, timeoutMs = 8000 } = {}) {
  try {
    if (!request || request.method !== 'POST') return 'ignored';
    const status = response ? response.status : 500;
    if (status < 500) return 'ignored';
    let code = response ? '' : 'exception';
    if (response) { try { code = String((await response.clone().json())?.error || ''); } catch { code = ''; } }
    if (code === 'collection_disabled') return 'ignored';
    if (!notifyConfigured(env) || typeof EmailMessage !== 'function') return 'off';
    let keyUrl = null;
    try { keyUrl = new URL(FAILURE_PATH, request.url).toString(); } catch { keyUrl = null; }
    if (!(await claimFailureSlot(now, cache, keyUrl))) return 'throttled';
    return await send(env, EmailMessage, leadFailureMail(now, status, code), timeoutMs);
  } catch {
    return 'failed';
  }
}
