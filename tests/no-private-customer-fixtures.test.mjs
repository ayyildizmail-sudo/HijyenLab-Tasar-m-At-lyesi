// Ürün sahibi kararı (8 Aralık 2026): eski 12 gerçek müşteri görseli silindi ve hiçbir yerde kullanılmaz.
// Bu test, repoya bu görselleri arayan bir ortam değişkeni, gizli fikstür çözücüsü ya da müşteri adı
// geri girerse başarısız olur. Adlar bu dosyada açık yazılmaz (base64 ile saklanır), böylece arama
// yaparken bu dosya da eşleşme üretmez.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const self = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(self), '..');
// node_modules, dist, public, .next, .git ve yerel çalışma durumu (.wrangler) taranmaz.
const SKIP = new Set(['node_modules', 'dist', 'public', '.next', '.git', '.wrangler']);
const MAX_BYTES = 32 * 1024 * 1024;

const decode = s => Buffer.from(s, 'base64').toString('utf8');
// Gizli görsel ortam değişkenleri ve eski fikstür çözücüsü.
const TOKENS = [
  ['SElKWUVOTEFCX1BSSVZBVEVf', 'eski gizli görsel ortam değişkeni'],
  ['X1BSSVZBVEVfUk9PVA==', 'eski gizli görsel kök değişkeni'],
  ['cHJpdmF0ZS1waG90by1maXh0dXJlcw==', 'eski gizli fikstür çözücüsü'],
].map(([b64, label]) => ({ text: decode(b64), label }));
// Müşteri adları (büyük/küçük harf, Türkçe karakterli/karaktersiz); metin küçük harfe çevrilip aranır.
const NAMES = new RegExp(decode('c2V0dGFyfGdpcml0bGl8c2F5Z1vEsWldbnxiaXJ0YXR8W8O8dV1sZmV0'), 'u');
// 'İ'.toLowerCase() → 'i' + U+0307 birleşik nokta; nokta atılır ki GİRİTLİ gibi yazımlar da yakalansın.
const lower = s => s.toLowerCase().replace(/\u0307/g, '');

function* files(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = path.join(dir, name);
    let info;
    try { info = statSync(full); } catch { continue; }
    if (info.isDirectory()) yield* files(full);
    else if (info.isFile() && full !== self && info.size <= MAX_BYTES) yield full;
  }
}

test('repoda gerçek müşteri görseli kullanım yolu ve müşteri adı yok', () => {
  const hits = [];
  for (const file of files(root)) {
    const rel = path.relative(root, file);
    if (NAMES.test(lower(rel))) hits.push(rel + ': dosya adında müşteri adı');
    const bytes = readFileSync(file);
    if (bytes.subarray(0, 8192).includes(0)) continue; // ikili dosya
    const text = bytes.toString('utf8');
    for (const token of TOKENS) if (text.includes(token.text)) hits.push(rel + ': ' + token.label);
    const folded = lower(text);
    const match = folded.match(NAMES);
    if (match) hits.push(rel + ': müşteri adı (' + folded.slice(0, match.index).split('\n').length + '. satır)');
  }
  assert.deepEqual(hits, []);
});

test('silinen gizli fikstür dosyaları geri gelmedi', () => {
  for (const rel of ['tests/' + decode('cHJpdmF0ZS1waG90by1maXh0dXJlcw==') + '.cjs', 'tests/private-fixture-tests.json']) {
    assert.throws(() => statSync(path.join(root, rel)), undefined, rel + ' olmamalı');
  }
});
