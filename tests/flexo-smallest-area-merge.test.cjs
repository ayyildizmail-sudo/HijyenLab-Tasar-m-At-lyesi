/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness. */
// Madde 10 (kurul 17.12.2026): 4 düz renk 3 mürekkebe inerken farklı renk aileleri birleşmek
// zorundaysa, en az yer kaplayan renk değişir; daha büyük alanlar (ör. marka adı) kendi rengini korur.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const scope={Uint8ClampedArray};vm.createContext(scope);vm.runInContext(fs.readFileSync('frontend/flexo-design-proposal.js','utf8'),scope);
const propose=scope.FlexoDesignProposal.proposePixels;
function strip(boxes){const w=420,h=90,d=new Uint8ClampedArray(w*h*4).fill(255),pos=[];let x0=10;
 for(const [c,bw] of boxes){for(let y=15;y<75;y++)for(let x=x0;x<x0+bw;x++)d.set([...c,255],(y*w+x)*4);pos.push(x0+(bw>>1));x0+=bw+14;}return {d,w,h,pos};}
const at=(r,s,k)=>[...r.data.slice((45*s.w+s.pos[k])*4,(45*s.w+s.pos[k])*4+3)];
test('farklı aileler birleşirken yalnız en küçük alanın rengi değişir',()=>{
 const boxes=[[[20,60,170],60],[[250,200,0],85],[[200,20,30],53],[[120,40,160],89]],s=strip(boxes),r=propose(s.d,s.w,s.h);
 assert(r.applied,r.reason);assert.equal(r.metadata.proposedInkCount,3);
 assert.deepEqual(at(r,s,0),[20,60,170]);assert.deepEqual(at(r,s,1),[250,200,0]);assert.deepEqual(at(r,s,3),[120,40,160]);
 assert.notDeepEqual(at(r,s,2),[200,20,30]);
});
test('aynı aileden ton farkı varsa önce o birleşir; farklı aileler korunur',()=>{
 const boxes=[[[200,20,30],90],[[150,15,25],40],[[250,200,0],90],[[20,60,170],90]],s=strip(boxes),r=propose(s.d,s.w,s.h);
 assert(r.applied,r.reason);assert.deepEqual(at(r,s,0),at(r,s,1));
 assert.deepEqual(at(r,s,2),[250,200,0]);assert.deepEqual(at(r,s,3),[20,60,170]);
});
