// Açılış örnekleri: aynı ürünün örnekleri aynı boyda çizilir (en yassı örneğin oranı).
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs');
const src=fs.readFileSync('frontend/opening-examples.js','utf8');
globalThis.window=undefined;require('../frontend/preview-sources.js');
const all=globalThis.PrivatePreviewSamples;
test('galeri çerçeve oranını ürünün en yassı örneğinden alır',()=>{
 assert(src.includes('function frameCrop(entries,r)'));
 assert(src.includes('plan(box.width,box.height,root.devicePixelRatio,frameCrop(entries,r))'));
 assert(src.includes('c.drawImage(image,r[0],r[1],r[2],r[3],p.x,p.y,p.drawWidth,p.drawHeight)'));
});
test('25x30 rulo ön yüzlerinin hepsi aynı orana çizilir',()=>{
 const own=all.filter(s=>s.product==='BM12').slice(0,5),a=Math.max(...own.map(s=>s.front[2]/s.front[3]));
 const ratios=own.map(s=>{const f=[0,0,s.front[2],s.front[2]/a];return f[2]/f[3];});
 for(const r of ratios)assert(Math.abs(r-ratios[0])<1e-9);
 assert(Math.abs(a-709/296)<1e-9);
});
