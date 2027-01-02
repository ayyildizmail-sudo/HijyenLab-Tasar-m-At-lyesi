const assert = require('node:assert'), fs = require('node:fs');
const { choose, FILE_FAILURE, MAX_BYTES, upload } = require('../frontend/logo-file.js'), { uploadFailure } = require('../frontend/experience-ui.js');
const f = (size, name) => ({ size, name });
// Aynı dosya iki kez, boş ya da çok büyük dosya gönderilmez; en çok 5 dosya ve 40 MB.
{ const a = f(10, 'a.ai'), big = f(18 * 1024 * 1024, 'b.psd'); assert.deepEqual(choose([a, a, f(0, 'bos'), f(MAX_BYTES + 1, 'dev')]), [a]); assert.equal(choose([1, 2, 3, 4, 5, 6].map(i => f(i, 'x' + i))).length, 5); assert.equal(choose([big, { ...big }, { ...big }]).length, 2); }
// Dosyanın türünden ya da boyutundan doğan her uyarı müşteriyi durdurmaz; şifreli PDF'i ekip de açamaz, yeniden istenir.
for (const raw of ['Dosya en fazla 8 MB olmalı.', 'Bu cihazda HEIC/HEIF ve TIFF dosyaları açılamıyor. PNG, JPG veya PDF olarak dışa aktarın.', 'Bu dosyanın görsel içeriği tanınamadı. PNG, JPG, PDF veya SVG olarak dışa aktarın.', 'Bu dosya çözülemedi. PNG, JPG veya PDF olarak dışa aktarın.', 'SVG belge tanımları desteklenmiyor.']) { assert(FILE_FAILURE.test(raw), raw); assert(uploadFailure(raw), raw); }
assert(!FILE_FAILURE.test('Bu PDF şifreli. Şifresiz bir kopyasını yükleyin.'));
// Kopan parça yeniden denenir; sunucunun reddi yeniden denenmez.
(async () => {
  const file = new File([new Uint8Array(1024 * 1024 + 5)], 'logo.eps'), crypto = globalThis.crypto, wait = async () => {}; let calls = [];
  const run = replies => { calls = []; return upload('id', file, 0, { crypto, wait, fetcher: async (p, o) => { calls.push([o.body.get('bas'), o.body.get('parca').size]); const s = replies.shift(); if (!s) throw Error('ağ'); return { status: s, ok: s < 300, json: async () => ({ accepted: s === 201 }) }; } }); };
  assert.equal(await run([200, 0, 503, 201]), true); assert.deepEqual(calls, [['0', 1048576], ['1048576', 5], ['1048576', 5], ['1048576', 5]]);
  assert.equal(await run([415]), false); assert.equal(calls.length, 1); assert.equal(await run([0, 0, 0]), false); assert.equal(calls.length, 3);
  const html = fs.readFileSync('frontend/index.html', 'utf8'); assert(html.indexOf('logo-file.js') < html.indexOf('visitor-requests.js'));
  console.log('logo-file PASS');
})().catch(e => { console.error(e); process.exit(1); });
