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
// İki düz renkli kurgusal logolar (beyaz zemin): kenar tonları ve iki rengin değdiği ara tonlar üçüncü klişe sayılmamalı.
const fixtures=fs.readdirSync('tests/fixtures/flexo-edge').filter(f=>f.startsWith('iki-renk-'));
const read=f=>{const [,w,h]=/-(\d+)x(\d+)\.rgba/.exec(f).map(Number);return {d:new Uint8ClampedArray(zlib.gunzipSync(fs.readFileSync('tests/fixtures/flexo-edge/'+f))),w,h};};
test('iki renkli logo onaydan sonra da iki klişedir',()=>{
 assert.equal(fixtures.length,3);
 for(const f of fixtures){const {d,w,h}=read(f),r=proposePixels(d,w,h);assert(r.applied,f+' '+r.reason);assert.equal(r.metadata.proposedInkCount,2,f+' '+r.metadata.actualProposedPalette);}
});
// 2 piksellik düz gri çerçeve gerçek üçüncü renktir; kenar tonu sanılıp silinmez.
test('siyah şeklin 2 piksellik düz gri çerçevesi ayrı mürekkep kalır',()=>{
 const size=2,w=300,h=160,d=new Uint8ClampedArray(w*h*4).fill(255),box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)d.set([...c,255],(y*w+x)*4);};
 box(40-size,40-size,130+size,120+size,[150,150,150]);box(40,40,130,120,[10,10,10]);box(180,60,250,100,[200,30,40]);
 const r=proposePixels(d,w,h);assert(r.applied,r.reason);assert.equal(r.metadata.proposedInkCount,3,String(r.metadata.actualProposedPalette));
});
