'use strict';
// Yurt dışı teklif ekranı: yazısız tam palet görseli (1 palet = 36 koli), küçük durur, dokununca büyür.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const img=fs.readFileSync(path.join(root,'frontend/assets/palet-36.jpg'));
assert.equal(img[0],0xff);assert.equal(img[1],0xd8,'jpeg');assert(img.length<40*1024,'small asset: '+img.length);
const js=read('frontend/foreign-market.js'),css=read('frontend/foreign-market.css');
assert.match(js,/src: 'assets\/palet-36\.jpg', alt: t\('1 palet = 36 koli · yükseklik yaklaşık 195 cm'\)/);
assert.match(js,/loading: 'lazy'/);assert.match(js,/setAttribute\('aria-expanded', String\(big\)\)/);
assert.match(js,/      pallet\(\),\n/,'pallet row placed where the minimum note was');
assert.match(js,/id: 'fqMinimum'/,'minimum note kept');
assert.match(css,/\.foreignPalletZoom img\{width:64px/);assert.match(css,/\.foreignPallet\.big \.foreignPalletZoom img\{width:min\(100%,260px\)\}/);
const K='1 palet = 36 koli · yükseklik yaklaşık 195 cm';
for(const l of ['en','de','fr','es','ru','ro','ar','el','bg','it']){const d=JSON.parse(read('i18n-src/'+l+'.json'));assert(d[K]&&/36/.test(d[K])&&/195/.test(d[K]),l);assert(read('frontend/i18n/'+l+'.js').includes(JSON.stringify(d[K]).slice(1,-1)),l+' built');}
assert(!read('frontend/app.js').includes('palet-36'),'Türkiye ekranında palet görseli yok');
console.log('PASS foreign pallet image: small text-free JPEG, lazy, toggle with aria-expanded, alt text in 10 languages, not on Turkish flow.');
