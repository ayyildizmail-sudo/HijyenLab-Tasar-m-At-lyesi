// Madde 12: uzak göçten önce zorunlu yedek. Yedek alınamazsa göç komutu hiç çalışmamalı.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { safeMigrate, parseBookmark, noPending } from '../scripts/d1-guvenli-goc.mjs';

const BM = '00000085-0000024c-00004c6d-8e61117bf38d7adb71b934ebbf891683';
function fake(responses) {
  const calls = [];
  const run = args => { calls.push(args.join(' ')); const key = args.slice(0, 2).join(' '); return responses[key] ?? { code: 0, out: '' }; };
  return { run, calls };
}
const quiet = () => {};

test('bekleyen göç yoksa yedek de göç de çalışmaz', () => {
  const f = fake({ 'd1 migrations': { code: 0, out: '✅ No migrations to apply!' } });
  const r = safeMigrate({ db: 'x', run: f.run, log: quiet });
  assert.equal(r.applied, false); assert.equal(f.calls.length, 1);
});

test('yedek noktası alınamazsa göç UYGULANMAZ', () => {
  const f = fake({ 'd1 migrations': { code: 0, out: '0009_x.sql' }, 'd1 time-travel': { code: 1, out: 'Authentication error' } });
  assert.throws(() => safeMigrate({ db: 'x', run: f.run, log: quiet }), /YEDEK ALINAMADI/);
  assert(!f.calls.some(c => c.startsWith('d1 migrations apply')));
});

test('dışa aktarma istenip dosya boşsa göç UYGULANMAZ', () => {
  const f = fake({ 'd1 migrations': { code: 0, out: '0009_x.sql' }, 'd1 time-travel': { code: 0, out: JSON.stringify({ bookmark: BM }) } });
  assert.throws(() => safeMigrate({ db: 'x', exportPath: 'y.sql', run: f.run, fileSize: () => 0, log: quiet }), /YEDEK ALINAMADI/);
  assert(!f.calls.some(c => c.startsWith('d1 migrations apply')));
});

test('yedek alınınca göç uygulanır; sıra: liste → yedek → dışa aktarma → göç', () => {
  const f = fake({ 'd1 migrations': { code: 0, out: '0009_x.sql' }, 'd1 time-travel': { code: 0, out: JSON.stringify({ bookmark: BM }) } });
  const r = safeMigrate({ db: 'x', config: 'c.json', exportPath: 'y.sql', run: f.run, fileSize: () => 100, log: quiet });
  assert.equal(r.applied, true); assert.equal(r.bookmark, BM);
  assert.deepEqual(f.calls.map(c => c.split(' ').slice(0, 3).join(' ')), ['d1 migrations list', 'd1 time-travel info', 'd1 export x', 'd1 migrations apply']);
  assert(f.calls.every(c => c.includes('--config c.json')));
});

test('göç hata verirse geri dönüş komutu hatada yazar', () => {
  let n = 0;
  const run = args => { n++; if (args[2] === 'list') return { code: 0, out: '0009' }; if (args[1] === 'time-travel') return { code: 0, out: 'bookmark: ' + BM }; return { code: 1, out: 'SQLITE_ERROR' }; };
  assert.throws(() => safeMigrate({ db: 'x', run, log: quiet }), new RegExp('time-travel restore x --bookmark ' + BM));
  assert.equal(n, 3);
});

test('yardımcılar ve yayın akışı', () => {
  assert.equal(parseBookmark(JSON.stringify({ bookmark: BM })), BM);
  assert.equal(parseBookmark('nothing'), null);
  assert.equal(noPending('No migrations to apply!'), true);
  const deploy = readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.match(deploy, /node scripts\/d1-guvenli-goc\.mjs/);
  assert.doesNotMatch(deploy, /npx wrangler d1 migrations apply/, 'yayın akışı göçü yedeksiz doğrudan uygulamamalı');
});
