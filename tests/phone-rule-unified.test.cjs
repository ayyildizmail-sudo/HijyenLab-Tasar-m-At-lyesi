// Madde 16: telefon kuralı ülkeye göre değişmez; her formda ve sunucuda 7–15 hane.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const src = f => fs.readFileSync(path.join(root, f), 'utf8');

test('Türkçe form, yurt dışı formu, numune formu ve sunucu aynı alt sınırı (7 hane) kullanır', () => {
  assert.match(src('frontend/app.js'), /digits\.length<7\|\|digits\.length>15/);
  assert.match(src('frontend/app.js'), /digits\.length>=7&&digits\.length<=15/);
  assert.match(src('frontend/declared-quote.js'), /length<7\)return false/);
  assert.match(src('frontend/sample-request.js'), /digits\.length < 7 \|\| digits\.length > 15/);
  assert.match(src('frontend/foreign-market.js'), /length < 7 \|\| info\.phone\.replace\(\/\\D\/g, ''\)\.length > 15/);
  assert.match(src('server/lead-service.mjs'), /length>=7&&c\.phone\.replace\(\/\\D\/g,''\)\.length<=15/);
  for (const f of ['frontend/app.js', 'frontend/declared-quote.js', 'frontend/sample-request.js', 'frontend/contact-help.js'])
    assert.doesNotMatch(src(f), /digits\.length ?(<|>=) ?10\b|\.replace\(\/\\D\/g,''\)\.length<10|\{10,24\}/, f);
});

test('numune formu: kısa yabancı numara kabul, 6 hane ve 16 hane red', () => {
  const api = require(path.join(root, 'frontend/sample-request.js'));
  const v = phone => api.validate({ name: 'Ayşe Yılmaz', company: 'Deneme Otel', phone, address: 'Örnek Mahallesi 12 Sokak No 3 Kadıköy İstanbul' });
  const bad = r => r && r.field === 'samplePhone';
  assert.ok(!bad(v('+354 5512345')), '10 hane');
  assert.ok(!bad(v('5512345')), '7 hane');
  assert.ok(bad(v('551234')), '6 hane');
  assert.ok(bad(v('1234567890123456')), '16 hane');
});
