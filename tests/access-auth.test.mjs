// Cloudflare Access JWT doğrulaması: geçerli imza kabul, taklit/eksik/süresi dolmuş her durum ret.
import test from 'node:test';
import assert from 'node:assert/strict';
import { accessConfigured, verifyAccessRequest, resetAccessCache } from '../server/access-auth.mjs';

const TEAM = 'hijyenlab.cloudflareaccess.com';
const AUD = 'a'.repeat(32) + '0123456789abcdef';
const env = { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD };
const NOW = Date.UTC(2026, 11, 7, 12);
const SEC = Math.floor(NOW / 1000);

const b64 = data => Buffer.from(data).toString('base64url');
async function keypair(kid) {
  const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
  return { kid, privateKey: pair.privateKey, jwk: { kty: 'RSA', kid, n: jwk.n, e: jwk.e, alg: 'RS256' } };
}
async function sign(key, payload, header = {}) {
  const head = b64(JSON.stringify({ alg: 'RS256', kid: key.kid, typ: 'JWT', ...header }));
  const body = b64(JSON.stringify(payload));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key.privateKey, new TextEncoder().encode(head + '.' + body));
  return head + '.' + body + '.' + b64(new Uint8Array(sig));
}
const claims = (extra = {}) => ({ aud: [AUD], iss: 'https://' + TEAM, email: 'Sahip@Example.com', exp: SEC + 600, iat: SEC, nbf: SEC - 5, ...extra });
const req = token => new Request('https://atolye.example/admin', { headers: token ? { 'cf-access-jwt-assertion': token } : {} });

const good = await keypair('k1');
const other = await keypair('k2');
let certCalls = 0;
const certs = keys => async url => { certCalls++; assert.equal(url, `https://${TEAM}/cdn-cgi/access/certs`); return new Response(JSON.stringify({ keys })); };
const fetchImpl = certs([good.jwk]);
const verify = (token, opts = {}) => verifyAccessRequest(req(token), opts.env || env, { fetchImpl: opts.fetchImpl || fetchImpl, now: opts.now || NOW });

test('yapılandırma denetimi', () => {
  assert.equal(accessConfigured(env), true);
  assert.equal(accessConfigured({}), false);
  assert.equal(accessConfigured({ ACCESS_TEAM_DOMAIN: 'evil.com', ACCESS_AUD: AUD }), false);
  assert.equal(accessConfigured({ ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: 'kisa' }), false);
});

test('geçerli Access belirteci kimlik döndürür (e-posta küçük harf)', async () => {
  resetAccessCache();
  const user = await verify(await sign(good, claims()));
  assert.deepEqual(user, { userId: 'sahip@example.com', email: 'sahip@example.com', displayName: 'sahip@example.com', fullName: null });
  const aud = await verify(await sign(good, claims({ aud: AUD })));
  assert.equal(aud?.email, 'sahip@example.com');
});

test('anahtarlar önbelleğe alınır; bilinmeyen kid bir kez yeniden çekilir', async () => {
  resetAccessCache(); certCalls = 0;
  const t = await sign(good, claims());
  await verify(t); await verify(t);
  assert.equal(certCalls, 1);
  assert.equal(await verify(await sign(other, claims())), null);
  assert.equal(certCalls, 2);
});

test('başlık yok, bozuk ya da yapılandırma eksikse ret', async () => {
  resetAccessCache();
  assert.equal(await verify(null), null);
  assert.equal(await verify('abc'), null);
  assert.equal(await verify('a.b.c'), null);
  assert.equal(await verify(await sign(good, claims()), { env: {} }), null);
});

test('taklit imza, yanlış anahtar, alg değişimi ret', async () => {
  resetAccessCache();
  const t = await sign(good, claims());
  const [h, , s] = t.split('.');
  const forgedBody = b64(JSON.stringify(claims({ email: 'saldirgan@example.com' })));
  assert.equal(await verify(h + '.' + forgedBody + '.' + s), null);
  assert.equal(await verify(await sign(other, claims(), { kid: 'k1' })), null);
  assert.equal(await verify(await sign(good, claims(), { alg: 'none' })), null);
  assert.equal(await verify(await sign(good, claims(), { alg: 'HS256' })), null);
});

test('yanlış aud/iss, süresi dolmuş, henüz geçerli olmayan, e-postasız ret', async () => {
  resetAccessCache();
  assert.equal(await verify(await sign(good, claims({ aud: ['baska' + AUD] }))), null);
  assert.equal(await verify(await sign(good, claims({ iss: 'https://evil.cloudflareaccess.com' }))), null);
  assert.equal(await verify(await sign(good, claims({ exp: SEC - 1 }))), null);
  assert.equal(await verify(await sign(good, claims({ exp: undefined }))), null);
  assert.equal(await verify(await sign(good, claims({ nbf: SEC + 3600 }))), null);
  assert.equal(await verify(await sign(good, claims({ email: '' }))), null);
  assert.equal(await verify(await sign(good, claims({ email: 'gecersiz' }))), null);
});

test('anahtar sunucusu erişilemezse ret (hata dışarı sızmaz)', async () => {
  resetAccessCache();
  const down = async () => new Response('x', { status: 503 });
  assert.equal(await verify(await sign(good, claims()), { fetchImpl: down }), null);
  const boom = async () => { throw new Error('ağ'); };
  assert.equal(await verify(await sign(good, claims()), { fetchImpl: boom }), null);
});
