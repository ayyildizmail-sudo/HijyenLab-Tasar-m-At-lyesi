'use strict';
// Madde 18a: tekrar sipariş görseli cihazda en çok 7 gün kalır; eski ve geleceğe tarihli kayıtlar silinir.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict');
const rows=new Map();
const later=f=>setTimeout(f,0);
function request(run){const r={};later(()=>{r.result=run();r.onsuccess&&r.onsuccess();});return r;}
globalThis.indexedDB={open(){const req={};later(()=>{req.result={createObjectStore(){},close(){},transaction(){let pending=0;const tx={};const track=run=>{pending++;return request(()=>{const v=run();pending--;later(()=>{if(!pending&&tx.oncomplete)tx.oncomplete();});return v;});};
  tx.objectStore=()=>({put:rec=>track(()=>rows.set(rec.code,rec)),get:k=>track(()=>rows.get(k)),getAll:()=>track(()=>[...rows.values()]),delete:k=>track(()=>rows.delete(k))});return tx;}};req.onsuccess();});return req;}};
const R=require('../frontend/reorder.js');
(async()=>{
  const now=Date.UTC(2026,11,20),day=86400000;
  assert.equal(R.IMAGE_TTL_MS,7*day);
  for(const [code,at] of [['HL-AAAAAA',now-day],['HL-BBBBBB',now-7*day+1000],['HL-CCCCCC',now-7*day],['HL-DDDDDD',now-30*day],['HL-EEEEEE',now+day],['HL-FFFFFF',undefined]])rows.set(code,{code,image:'data:image/jpeg;base64,AA',at});
  await R.pruneImages(now);
  assert.deepEqual([...rows.keys()].sort(),['HL-AAAAAA','HL-BBBBBB'],'only images younger than 7 days stay');
  const src=require('node:fs').readFileSync(require.resolve('../frontend/reorder.js'),'utf8');
  assert.match(src,/function mount\(doc\) \{\n\s*pruneImages\(\)/,'mount prunes on every page open');
  assert.match(src,/loadImage\(order\.c\)\.then\(rec => \{ if \(fresh\(rec, Date\.now\(\)\)/,'stale image is never shown');
  console.log('PASS reorder image expiry: 7-day limit, future/invalid timestamps removed, pruned on open, stale not shown.');
})().catch(e=>{console.error(e);process.exit(1);});
