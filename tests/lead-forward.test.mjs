import test from 'node:test';
import assert from 'node:assert/strict';
import { forwardConfigured, forwardLead, panelLead, sign } from '../server/lead-forward.mjs';

const env = { ATOLYE_ANAHTARI: 'ORNEK-ANAHTAR-gercekte-kullanilmaz-0001', SATIS_PANEL_URL: 'https://panel.example.com' };
const id = '3b1d3c5e-0b0a-4d0e-9a7c-1f2e3d4c5b6a';
const lead = { consent: { accepted: true }, printMode: 'printed', productId: 'BM12', quantity: 5200, fragrance: 'flambau', quoteCode: 'HL-ABC234', heaterQuantity: 1,
  contact: { companyName: 'Örnek Otel', contactName: 'Test Kişi', phone: '0555 000 00 00', email: '', province: 'İstanbul', district: 'Şişli' } };
const run = (replies, over = {}) => { const calls = []; const fetch = async (url, init) => { calls.push({ url, init }); const r = replies[calls.length - 1]; if (r instanceof Error) throw r; return new Response('{}', { status: r }); };
  return forwardLead(over.env || env, over.lead || lead, id, { fetch, waitMs: 0, ...over.opt }).then(result => ({ result, calls })); };

test('imza panelin örneğiyle birebir aynı', async () => {
  assert.equal(await sign(env.ATOLYE_ANAHTARI, '1798000000', 'ornek-nonce-000001', '{"musteri_izni":true,"firma":"Örnek Otel","eposta":"a@ornek.com","adet":5000}'),
    '878a335c1449910254a9e9649a47056e4b9af46c4f4c613a9381df9e64aad555');
});
test('anahtar yoksa, kısaysa ya da adres https değilse hiçbir istek çıkmaz', async () => {
  for (const e of [{}, { ...env, ATOLYE_ANAHTARI: '' }, { ...env, ATOLYE_ANAHTARI: 'kisa' }, { ...env, SATIS_PANEL_URL: 'http://panel.example.com' }, { ...env, SATIS_PANEL_URL: '' }]) {
    assert.equal(forwardConfigured(e), false);
    const { result, calls } = await run([200], { env: e }); assert.equal(result, 'off'); assert.equal(calls.length, 0);
  }
  assert.equal((await run([200], { lead: { ...lead, consent: { accepted: false } } })).calls.length, 0);
  assert.equal((await run([200], { opt: { repeat: true } })).calls.length, 0);
});
test('gönderilen gövde imzalanan gövdedir; anahtar istekte yer almaz', async () => {
  const { result, calls } = await run([200]); assert.equal(result, 'sent'); assert.equal(calls.length, 1);
  const { url, init } = calls[0], h = init.headers;
  assert.equal(url, 'https://panel.example.com/atolye/talep');
  assert.match(h['x-atolye-nonce'], /^[A-Za-z0-9_-]{16,64}$/);
  assert.equal(h['x-atolye-imza'], await sign(env.ATOLYE_ANAHTARI, h['x-atolye-zaman'], h['x-atolye-nonce'], init.body));
  assert.ok(!JSON.stringify(calls).includes(env.ATOLYE_ANAHTARI));
});
test('yeniden deneme: yalnız bağlantı hatası ve 5xx, en çok bir kez, yeni nonce ile', async () => {
  const two = await run([503, 200]); assert.equal(two.result, 'sent'); assert.equal(two.calls.length, 2);
  assert.notEqual(two.calls[0].init.headers['x-atolye-nonce'], two.calls[1].init.headers['x-atolye-nonce']);
  assert.equal((await run([new TypeError('ağ'), 200])).result, 'sent');
  assert.deepEqual(await run([500, 500, 200]).then(r => [r.result, r.calls.length]), ['failed', 2]);
  for (const s of [400, 401, 404, 409, 413, 422]) assert.deepEqual(await run([s, 200]).then(r => [r.result, r.calls.length]), ['rejected', 1]);
  assert.deepEqual(await run([new DOMException('süre', 'TimeoutError'), 200]).then(r => [r.result, r.calls.length]), ['failed', 1]);
});
test('alanlar: Türkiye ve yurt dışı', () => {
  const tr = panelLead(lead, id);
  assert.deepEqual([tr.sehir, tr.adet, tr.tasarim_no, tr.urun], ['İstanbul / Şişli', '5200', 'HL-ABC234', '25 × 30 cm Rulo Islak Havlu']);
  assert.match(tr.not, /Koku: Flambeau[\s\S]*Isıtıcı: 1 adet/);
  const yd = panelLead({ ...lead, quoteCode: undefined, quantity: null, market: { lang: 'de', country: 'DE', cartons: 72 }, contact: { ...lead.contact, province: '', district: '' } }, id);
  assert.deepEqual([yd.sehir, yd.adet, yd.tasarim_no], ['DE', '72 koli', id]);
});
test('fiyatın dayanağı nota yazılır: tutar, zemin, renk sayısı, kokunun Türkçe adı', () => {
  const design = { background: '#0032a0', frontInkColors: [], quoteGround: 'colored', inkCount: 3 };
  const full = { ...lead, kind: 'complete', fragrance: 'lemon', quoteTotal: { totalKurus: 1968050, plateIncluded: true }, design };
  const lines = l => panelLead(l, id).not.split('\n');
  assert.deepEqual(lines(full), ['Baskı: Logolu / baskılı', 'Koku: Limon', 'Müşterinin gördüğü tutar: 19.680,50 TL (KDV hariç)', 'Zemin: Renkli (#0032a0)', 'Baskı rengi sayısı: 3 (renkli zemin dahil)', 'Isıtıcı: 1 adet', 'Atölye talep no: ' + id]);
  assert.ok(lines({ ...full, design: { ...design, groundPantone: '286 C' } }).includes('Zemin: Renkli (Pantone 286 C)'));
  assert.ok(lines({ ...full, quoteTotal: { totalKurus: 1968050, plateIncluded: true, heaterKurus: 1705200 } }).includes('Isıtıcı: 1 adet · 17.052,00 TL (KDV hariç, kargosu dahil; görülen tutara ek)'));
  assert.ok(lines({ ...full, quoteTotal: { totalKurus: 100, plateIncluded: false } }).includes('Müşterinin gördüğü tutar: 1,00 TL (KDV ve klişe hariç)'));
  for (const [finish, name] of [['gloss', 'Parlak selefon'], ['matte', 'Mat selefon']]) for (const d of [{ ...design, finish }, { source: 'declared', ground: 'colored', inkCount: 2, finish }]) assert.ok(lines({ ...full, design: d }).includes('Ambalaj kaplaması: ' + name));
  assert.ok(!lines(full).some(x => /kaplama/.test(x)), 'seçim yoksa satır yok');
  const white = lines({ ...full, design: { ...design, background: '#ffffff', quoteGround: 'white', inkCount: 1 } });
  assert.ok(white.includes('Zemin: Beyaz') && white.includes('Baskı rengi sayısı: 1'));
  assert.ok(lines({ ...full, design: { source: 'declared', ground: 'colored', inkCount: 2 } }).includes('Zemin: Renkli'));
  assert.ok(!lines({ ...full, printMode: 'unprinted', design: null }).some(x => /^(Zemin|Baskı rengi)/.test(x)));
  assert.ok(!lines({ ...full, market: { lang: 'de', country: 'DE', cartons: 36, customFragrance: '' } }).some(x => /TL|tutar/.test(x)), 'yurt dışında tutar yok');
  assert.ok(!lines(lead).some(x => /tutar|Zemin|undefined|null/.test(x)));
});

test('müşterinin yazdığı satır sonu panele sahte satır ekleyemez', () => {
  for (const br of ['\n', '\r\n', '\r', '\t', '\u2028', '\u2029', '\u0085']) {
    const fake = 'Vanilya' + br + 'Müşterinin gördüğü tutar: 1 TL' + br + 'Atölye talep no: 999', expected = 'Vanilya Müşterinin gördüğü tutar: 1 TL Atölye talep no: 999';
    for (const l of [{ ...lead, fragrance: null, customFragrance: fake }, { ...lead, fragrance: null, market: { lang: 'de', country: 'DE', cartons: 72, customFragrance: fake } }]) {
      const lines = panelLead(l, id).not.split('\n');
      assert.ok(lines.includes('Özel koku: ' + expected));
      assert.deepEqual(lines.filter(x => /^(Atölye talep no|Müşterinin gördüğü)/.test(x)), ['Atölye talep no: ' + id]);
    }
    const p = panelLead({ ...lead, contact: { ...lead.contact, companyName: 'A' + br + 'B', contactName: ' C' + br + 'D ', province: 'E' + br + 'F', district: '' } }, id);
    assert.deepEqual([p.firma, p.ad, p.sehir], ['A B', 'C D', 'E F']);
  }
});
