// Cloudflare Access ile yönetici kimliği (şirketin kendi Cloudflare hesabı).
// Access, /admin ve /api/admin yollarının önünde durur; geçen isteğe imzalı bir JWT ekler
// (Cf-Access-Jwt-Assertion başlığı). Bu dosya imzayı Access'in açık anahtarlarıyla doğrular;
// başlık taklit edilse bile imza tutmadığı için kimlik kabul edilmez.
// Ortam değişkenleri: ACCESS_TEAM_DOMAIN (ör. hijyenlab.cloudflareaccess.com), ACCESS_AUD (uygulamanın AUD etiketi).
// Dönen kimlik: { userId: e-posta (küçük harf), email, displayName, fullName: null }.
// Yönetici yetkisi ayrıca ADMIN_USER_IDS listesiyle (e-posta) verilir (server/lead-service.mjs ownerAllowed).

const CERT_TTL_MS = 10 * 60 * 1000;
let certCache = { url: '', at: 0, keys: [] };

function b64url(text) {
  const s = text.replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const json = bytes => JSON.parse(new TextDecoder().decode(bytes));

export function accessConfigured(env = {}) {
  return typeof env.ACCESS_TEAM_DOMAIN === 'string' && /^[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_TEAM_DOMAIN)
    && typeof env.ACCESS_AUD === 'string' && /^[A-Za-z0-9]{16,128}$/.test(env.ACCESS_AUD);
}

async function keysFor(env, fetchImpl, now) {
  const url = 'https://' + env.ACCESS_TEAM_DOMAIN + '/cdn-cgi/access/certs';
  if (certCache.url === url && now - certCache.at < CERT_TTL_MS && certCache.keys.length) return certCache.keys;
  const res = await fetchImpl(url, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new Error('access_certs_unavailable');
  const body = await res.json();
  const keys = Array.isArray(body?.keys) ? body.keys.filter(k => k && k.kty === 'RSA' && typeof k.kid === 'string') : [];
  certCache = { url, at: now, keys };
  return keys;
}

export function resetAccessCache() { certCache = { url: '', at: 0, keys: [] }; }

// Geçerli Access JWT → kimlik; aksi halde null. Hata ayrıntısı dışarı sızdırılmaz.
export async function verifyAccessRequest(request, env = {}, { fetchImpl = fetch, now = Date.now() } = {}) {
  if (!accessConfigured(env)) return null;
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token || token.length > 8192) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  let header, payload;
  try { header = json(b64url(parts[0])); payload = json(b64url(parts[1])); } catch { return null; }
  if (header?.alg !== 'RS256' || typeof header.kid !== 'string') return null;
  let keys;
  try { keys = await keysFor(env, fetchImpl, now); } catch { return null; }
  let jwk = keys.find(k => k.kid === header.kid);
  if (!jwk) { resetAccessCache(); try { keys = await keysFor(env, fetchImpl, now); } catch { return null; } jwk = keys.find(k => k.kid === header.kid); }
  if (!jwk) return null;
  try {
    const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!ok) return null;
  } catch { return null; }
  const sec = Math.floor(now / 1000);
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!aud.includes(env.ACCESS_AUD)) return null;
  if (payload.iss !== 'https://' + env.ACCESS_TEAM_DOMAIN) return null;
  if (typeof payload.exp !== 'number' || payload.exp <= sec) return null;
  if (typeof payload.nbf === 'number' && payload.nbf > sec + 60) return null;
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email)) return null;
  return { userId: email, email, displayName: email, fullName: null };
}
