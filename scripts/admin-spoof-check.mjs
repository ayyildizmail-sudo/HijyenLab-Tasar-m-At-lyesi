// Yönetim paneli başlık taklidi denetimi (yalnız okuma, GET istekleri; hiçbir şey yazmaz).
// Platform, oturum açmamış ziyaretçinin gönderdiği oai-authenticated-* başlıklarını silmelidir.
// Silmiyorsa, uydurma kimlikle gelen istek "giriş gerekli" (401) yerine "yetkisiz kullanıcı" (403)
// alır; bu, başlıkların sunucuya ulaştığını, yani gerçek sahip kimliği bilinirse panelin açılabileceğini gösterir.
// Kullanım: node scripts/admin-spoof-check.mjs https://<canlı-adres>
const base = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[^/]+$|^http:\/\/127\.0\.0\.1:\d+$/.test(base)) { console.error('Kullanım: node scripts/admin-spoof-check.mjs https://<canlı-adres>'); process.exit(2); }
const fake = { 'oai-authenticated-user-id': 'user-spoof-' + Math.random().toString(36).slice(2), 'oai-authenticated-user-email': 'spoof@example.invalid',
  // Kendi Cloudflare hesabı: Access önünde değilse imzasız sahte belirteç de reddedilmelidir.
  'cf-access-jwt-assertion': 'eyJhbGciOiJSUzI1NiIsImtpZCI6InNwb29mIn0.eyJlbWFpbCI6InNwb29mQGV4YW1wbGUuaW52YWxpZCJ9.c3Bvb2Y', 'cf-access-authenticated-user-email': 'spoof@example.invalid' };
const paths = ['/api/admin/leads', '/api/admin/stats?days=30', '/admin'];
let bad = 0;
const ok = (name, pass, detail) => { if (!pass) bad++; console.log((pass ? 'GEÇTİ ' : 'KALDI ') + name + ' — ' + detail); };
const body = async r => (await r.text()).slice(0, 2000);
for (const p of paths) {
  const anon = await fetch(base + p, { redirect: 'manual' });
  const spoof = await fetch(base + p, { redirect: 'manual', headers: fake });
  const anonText = await body(anon), spoofText = await body(spoof);
  const denied = s => s === 401 || (s >= 300 && s < 400);
  ok(p + ' başlıksız', denied(anon.status), 'durum ' + anon.status);
  ok(p + ' sahte kimlikle', denied(spoof.status) && spoof.status === anon.status, 'durum ' + spoof.status + (spoof.status === 403 ? ' (sahte başlık sunucuya ulaştı!)' : ''));
  ok(p + ' veri sızmıyor', !/"items"|"contact"|phone|telefon/i.test(spoofText + anonText), 'yanıtta talep verisi yok');
}
console.log(bad ? 'SONUÇ: SORUN VAR (' + bad + ')' : 'SONUÇ: GEÇTİ');
process.exit(bad ? 1 : 0);
