// Test gate: runs every tests/*.test.cjs and tests/*.test.mjs file and prints one summary.
//   PASS     test passed
//   FAIL     anything else, including any skipped subtest / missing fixture -> exit code 1
// Gerçek müşteri görseli bekleyen test kategorisi ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı.
// Also runs the commercial-rules sync check and the asset version check.
//   node scripts/run-tests.mjs            (all)
//   node scripts/run-tests.mjs name ...   (only files whose name contains one of the words)
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const filter = process.argv.slice(2);
const files = readdirSync(path.join(root, 'tests')).filter(f => (f.endsWith('.test.cjs')||f.endsWith('.test.mjs')) && (!filter.length || filter.some(w => f.includes(w)))).sort();
const result = { pass: [], fail: [] };
for (const file of files) {
  const name = file.replace(/\.test\.[cm]js$/, '');
  const run = spawnSync(process.execPath, [path.join('tests', file)], { cwd: root, encoding: 'utf8', timeout: 180000, maxBuffer: 64 * 1024 * 1024 });
  const output = (run.stdout || '') + (run.stderr || '');
  const skipped = output.match(/^# skipped ([1-9]\d*)/m);
  if (run.status === 0 && skipped) result.fail.push({ name, reason: 'atlanan alt test: ' + skipped[1] + ' (eksik fikstür kabul edilmez)' });
  else if (run.status === 0) result.pass.push(name);
  else { if (process.env.CI) console.log('----- ' + name + ' çıktısı (son 60 satır) -----\n' + output.split('\n').filter(l => !/^\s+at /.test(l)).slice(-60).join('\n')); result.fail.push({ name, reason: (output.match(/(AssertionError[^\n]*|Error[^\n]*|not ok[^\n]*)/) || [run.error?.message || 'exit ' + run.status])[0].slice(0, 200) }); }
}
const checks = [['commercial rules', ['scripts/sync-commercial-rules.mjs', '--check']], ['asset versions', ['scripts/check-version-assets.mjs']]];
const checkFails = [];
if (!filter.length) for (const [label, args] of checks) { const r = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' }); if (r.status !== 0) checkFails.push(label + ': ' + (r.stdout + r.stderr).trim().split('\n').pop()); }
console.log(`\nTEST KAPISI: ${files.length} dosya | geçti ${result.pass.length} | başarısız ${result.fail.length}`);
for (const f of result.fail) console.log('BAŞARISIZ ' + f.name + ' — ' + f.reason);
for (const c of checkFails) console.log('KONTROL BAŞARISIZ ' + c);
process.exit(result.fail.length || checkFails.length ? 1 : 0);
