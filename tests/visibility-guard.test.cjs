/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression test. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),guard=require('../frontend/visibility-guard.js');
function img(w,h,fn){const d=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=fn(x,y),i=(y*w+x)*4;d.set(c||[0,0,0,0],i);}return d;}
const text=(color)=>img(200,60,(x,y)=>x%10<6&&y>10&&y<50?[...color,255]:null);
test('white logo on white ground is invisible and a contrasting ground is suggested',()=>{
 const m=guard.measure(text([255,255,255]),'#ffffff');assert.equal(m.invisible,true);assert.equal(m.empty,false);
 const s=guard.suggestGround(m.mean,'#ffffff');assert.notEqual(s[0],'#ffffff');assert(['#17263b','#242424'].includes(s[0]));
});
test('dark logo on white ground and white logo on navy ground are visible',()=>{
 assert.equal(guard.measure(text([16,47,89]),'#ffffff').invisible,false);
 assert.equal(guard.measure(text([255,255,255]),'#17263b').invisible,false);
});
test('single-ink recolor is measured with the ink, not the source pixels',()=>{
 assert.equal(guard.measure(text([16,47,89]),'#ffffff','#ffffff').invisible,true);
});
test('blank opaque image and fully transparent image count as empty',()=>{
 assert.equal(guard.measure(img(100,50,()=>[255,255,255,255]),'#ffffff').empty,true);
 assert.equal(guard.measure(img(100,50,()=>[255,255,255,255]),'#242424').empty,true);
 assert.equal(guard.measure(img(100,50,()=>null),'#ffffff').empty,true);
});
test('small sources are flagged by longest side',()=>{
 assert.equal(guard.isSmall(90,40),true);assert.equal(guard.isSmall(400,120),false);assert.equal(guard.isSmall(0,0),false);
});
test('guard is loaded after app.js and blocks approval in capture phase',()=>{
 const html=fs.readFileSync('frontend/index.html','utf8');assert(html.indexOf('visibility-guard.js')>html.indexOf('app.js?'));
 const src=fs.readFileSync('frontend/visibility-guard.js','utf8');assert(src.includes("addEventListener('click', guard, true)"));
});
test('thin line art on an opaque white picture is a logo, a few specks are not',()=>{
 const line=img(400,200,(x,y)=>y===100||x===200?[20,20,20,255]:[255,255,255,255]);
 for(const ground of ['#ffffff','#17263b']){const m=guard.measure(line,ground);assert.equal(m.thin,true,ground);assert.equal(m.empty,false);assert.equal(m.invisible,false);}
 const speck=guard.measure(img(400,200,(x,y)=>x<7&&y<7?[20,20,20,255]:[255,255,255,255]),'#ffffff');assert.equal(speck.thin,false);assert.equal(speck.empty,true);
 assert.equal(guard.measure(text([16,47,89]),'#ffffff').thin,false);
 const src=fs.readFileSync('frontend/visibility-guard.js','utf8');assert(src.includes('decode(s.logo, 2400)'));
});
