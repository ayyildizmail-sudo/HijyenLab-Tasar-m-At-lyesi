// Canonical frontend is source-controlled outside the generated build directory.
import { cp, mkdir, rm } from 'node:fs/promises';
// Release builds fail before touching assets if a regression or required fixture is missing.
// Dev previews prepare assets quickly; every build/publication still runs this gate.
const previewOnly = process.argv.slice(2).join(' ') === '--preview-only';
if (!previewOnly) await import('./check-logo-regressions.mjs');
// Dil denetimi: eksik çeviri ya da yanlış yazım varsa hiçbir dosyaya dokunmadan durur.
const { spawnSync } = await import('node:child_process');
if (spawnSync(process.execPath, ['scripts/check-languages.mjs'], { stdio: 'inherit' }).status !== 0) throw new Error('Dil denetimi başarısız.');
await rm('public', {recursive:true, force:true});
await mkdir('public', {recursive:true});
await cp('frontend', 'public', {recursive:true, filter: path => !path.endsWith('/package.json')});
// Fiyatsız yurt dışı sürümü: public/yd (WordPress'teki yabancı dil sayfaları /yd/?lang=xx adresini gömer).
const yd = spawnSync(process.execPath, ['scripts/build-foreign.mjs', 'public/yd'], { stdio: 'inherit' });
if (yd.status !== 0) throw new Error('Yurt dışı sürümü (public/yd) derlenemedi.');
// Açılış dosya sayısını azalt (~160 → 8): betikler sırası korunarak paketlenir, CSS sayfaya gömülür (scripts/bundle-frontend.mjs).
for (const dir of ['public', 'public/yd']) {
  const b = spawnSync(process.execPath, ['scripts/bundle-frontend.mjs', dir], { stdio: 'inherit' });
  if (b.status !== 0) throw new Error(dir + ' paketlenemedi.');
}
