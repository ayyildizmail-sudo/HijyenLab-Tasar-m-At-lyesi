/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness. */
// Tek renkli açık logo: harf kenarındaki tek tük yumuşatma pikselleri ikinci mürekkep (ek klişe) sayılmamalı.
// Fikstür: beyaz zeminde tek renk #ffe94a "SUNNY" yazısı; tarayıcının çözdüğü RGBA pikselleri (800×300, gzip).
const fs=require('node:fs'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict'),test=require('node:test');
const file=process.env.FLEXO_SRC||'frontend/flexo-design-proposal.js';
const scope={Uint8ClampedArray};vm.createContext(scope);vm.runInContext(fs.readFileSync(file,'utf8'),scope);
const {proposePixels}=scope.FlexoDesignProposal;
const W=800,H=300;
const source=()=>new Uint8ClampedArray(zlib.gunzipSync(fs.readFileSync('tests/fixtures/flexo-edge/acik-sari-yazi-800x300.rgba.gz')));
test('tek açık sarı yazı tek mürekkep (tek klişe) önerilir',()=>{
 const d=source();assert.equal(d.length,W*H*4);
 const r=proposePixels(d,W,H);
 assert(r.applied,r.reason);assert.equal(r.metadata.proposedInkCount,1);assert.deepEqual([...r.metadata.actualProposedPalette],['#ffe94a']);
});
test('yeterli alanı olan gerçek ikinci düz renk ayrı mürekkep kalır',()=>{
 const d=source();for(let y=20;y<60;y++)for(let x=600;x<700;x++)d.set([30,45,110,255],(y*W+x)*4);
 const r=proposePixels(d,W,H);
 assert(r.applied,r.reason);assert.equal(r.metadata.proposedInkCount,2);assert([...r.metadata.actualProposedPalette].includes('#1e2d6e'));
});
