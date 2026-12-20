// Yayın iş akışı: testler test kapısıyla aynı ortamda koşar; Cloudflare anahtarı yalnız göç ve yayın adımında görünür.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const yml = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
const steps = yml.split(/\n      - /).slice(1);
const step = name => steps.find(s => s.startsWith('name: ' + name));

test('yayın yalnız elle ve YAYINLA onayıyla başlar', () => {
  assert.match(yml, /on:\n  workflow_dispatch:/);
  assert.ok(!/\n  push:/.test(yml));
  assert.match(yml, /if: \$\{\{ github\.ref == 'refs\/heads\/main' && inputs\.onay == 'YAYINLA' \}\}/);
});

test('testlerden önce Playwright, yazı tipleri ve Python görsel kütüphanesi kurulur', () => {
  const order = ['Yazı tipleri', 'Bağımlılıklar', 'Tarayıcı', 'Testler'].map(n => yml.indexOf('name: ' + n));
  assert.ok(order.every(i => i > 0), 'adımlar var');
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'sıra doğru');
  assert.match(step('Tarayıcı'), /playwright install --with-deps chromium/);
  assert.match(step('Yazı tipleri'), /python3-pil/);
});

test('Cloudflare anahtarı yalnız göç ve yayın adımlarında', () => {
  const head = yml.slice(0, yml.indexOf('    steps:'));
  assert.ok(!head.includes('secrets.CLOUDFLARE'), 'iş düzeyinde anahtar yok');
  for (const s of steps) {
    const uses = /secrets\.CLOUDFLARE_API_TOKEN \}\}/.test(s) && /CLOUDFLARE_API_TOKEN:/.test(s);
    const allowed = s.startsWith('name: Veritabanı göçleri') || s.startsWith('name: Yayın');
    if (uses) assert.ok(allowed, 'anahtar başka adımda: ' + s.split('\n')[0]);
  }
  assert.ok(step('Veritabanı göçleri').includes('CLOUDFLARE_API_TOKEN:'));
  assert.ok(step('Yayın').includes('CLOUDFLARE_API_TOKEN:'));
});

test('hazır eylemler commit kimliğine sabit', () => {
  for (const f of ['deploy.yml', 'test.yml']) {
    const text = readFileSync(new URL('../.github/workflows/' + f, import.meta.url), 'utf8');
    for (const m of text.matchAll(/uses: ([^\s]+)/g)) assert.match(m[1], /@[0-9a-f]{40}$/, f + ': ' + m[1]);
  }
});

test('yerel duman testi ve güvenlik taraması derlemeden sonra, göç ve yayından önce koşar', () => {
  const order = ['Derleme', 'Yerel duman testi', 'Canlı bağımlılık güvenlik taraması', 'Veritabanı göçleri', 'Yayın'].map(n => yml.indexOf('name: ' + n));
  assert.ok(order.every(i => i > 0), 'adımlar var');
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'sıra doğru');
  assert.match(step('Yerel duman testi'), /run: node scripts\/smoke-local\.mjs/);
  assert.match(step('Canlı bağımlılık güvenlik taraması'), /run: npm audit --omit=dev --audit-level=high/);
  assert.ok(!step('Yerel duman testi').includes('CLOUDFLARE'), 'duman testi anahtar görmez');
});

test('yayın adımı hata gizlemez (pipefail)', () => {
  assert.match(step('Yayın'), /set -o pipefail; npx wrangler deploy/);
});
