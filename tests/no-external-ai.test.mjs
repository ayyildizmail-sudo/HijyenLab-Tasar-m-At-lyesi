// Ürün sahibi kararı (7 Aralık 2026): yayındaki site hiçbir işi yapay zekâ servisine yaptırmaz.
// Tüm görsel işleme kendi kodumuzla tarayıcıda yapılır. Bu test, uygulama koduna bir yapay zekâ
// ya da görüntü tanıma servisinin adresi/anahtarı girerse başarısız olur.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['app', 'server', 'lib', 'worker', 'frontend', 'db'];
const SKIP = new Set(['vendor', 'licenses', 'node_modules', 'i18n']);
const FORBIDDEN = /api\.openai\.com|api\.anthropic\.com|from .openai.|openai\.chat|generativelanguage\.googleapis|vision\.googleapis|aiplatform\.googleapis|api\.mistral|api\.cohere|replicate\.com|huggingface|api\.groq|deepseek|LOGO_VISION|workers-ai|env\.AI\b|@cf\/[a-z-]+\//i;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* files(full);
    else if (/\.(m?js|cjs|ts|tsx|html)$/.test(name)) yield full;
  }
}

test('uygulama kodunda yapay zekâ servisi çağrısı yok', () => {
  const hits = [];
  for (const d of DIRS) {
    let exists = true;
    try { statSync(path.join(root, d)); } catch { exists = false; }
    if (!exists) continue;
    for (const f of files(path.join(root, d))) {
      const m = readFileSync(f, 'utf8').match(FORBIDDEN);
      if (m) hits.push(path.relative(root, f) + ': ' + m[0]);
    }
  }
  assert.deepEqual(hits, []);
});

test('logo arama uç noktası (Google Vision) kaldırıldı', () => {
  assert.throws(() => statSync(path.join(root, 'app/api/logo-source-search/route.ts')));
  assert.throws(() => statSync(path.join(root, 'server/logo-source-search.mjs')));
});

// Denetim maddesi 2: kaldırılan logo arama/onarma istemcisi geri gelmesin; atölye yükleme sırasında görseli hiçbir uca göndermez.
test('frontend has no logo search/restoration client or promise to search for a logo', () => {
  const dir = path.join(root, 'frontend');
  const files = readdirSync(dir).filter(f => f.endsWith('.js') || f.endsWith('.html'));
  for (const name of ['logo-restoration.js', 'logo-source-discovery.js']) assert.ok(!files.includes(name), name);
  for (const f of files) {
    const text = readFileSync(path.join(dir, f), 'utf8');
    assert.doesNotMatch(text, /\/api\/logo-/, f);
    assert.doesNotMatch(text, /logo kaynağı aran/, f);
  }
});

