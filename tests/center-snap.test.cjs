// Logo ve yazı sürüklenirken baskı alanının yatay ortasına tutturulur (10 Aralık 2026 kararı).
'use strict';
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const source=fs.readFileSync('frontend/app.js','utf8');
const start=source.indexOf('function centerGuideArea('),end=source.indexOf('\n',source.indexOf('function drawCenterGuide('));
assert.ok(start>0&&end>start,'tutturma işlevleri bulunmalı');
const strokes=[];
const ctx={save(){},restore(){},setLineDash(){},beginPath(){},moveTo(x,y){strokes.push(['move',x,y]);},lineTo(x,y){strokes.push(['line',x,y]);},stroke(){strokes.push(['stroke']);}};
const c={state:{x:0,tx:0},canvas:{clientWidth:800},ctx,currentPrintArea:()=>({left:300,right:1300,top:200,bottom:620})};
vm.createContext(c);vm.runInContext(source.slice(start,end),c);
// 800 px genişlikte tolerans 16 tuval birimi (8 ekran pikseli); merkez 800.
c.state.x=812;assert.equal(c.snapDragToCenter('logo'),true);assert.equal(c.state.x,800);
c.state.x=817;assert.equal(c.snapDragToCenter('logo'),false);assert.equal(c.state.x,817,'uzaktayken konuma dokunulmaz');
c.state.tx=790;assert.equal(c.snapDragToCenter('text'),true);assert.equal(c.state.tx,800);assert.equal(c.state.x,817,'yazı tutturması logoya dokunmaz');
// Küçük ekranda tolerans büyür ama en az 10 birim kalır.
c.canvas.clientWidth=360;c.state.x=830;assert.equal(c.snapDragToCenter('logo'),true);
c.canvas.clientWidth=4000;c.state.x=809;assert.equal(c.snapDragToCenter('logo'),true);c.state.x=811;assert.equal(c.snapDragToCenter('logo'),false);
// Ürün alanı yoksa varsayılan alan (280–1320) kullanılır.
delete c.currentPrintArea;c.canvas.clientWidth=1600;c.state.x=795;assert.equal(c.snapDragToCenter('logo'),true);assert.equal(c.state.x,800);
// Kılavuz baskı alanının ortasında dikey çizilir.
c.currentPrintArea=()=>({left:300,right:1300,top:200,bottom:620});c.drawCenterGuide();
assert.deepEqual(strokes,[['move',800,186],['line',800,634],['stroke']]);
// Kablolama: sürüklemede tutturma ve kılavuz, bırakınca kılavuzu silmek için yeniden çizim.
assert.ok(source.includes('drag.snap=snapDragToCenter(drag.target);invalidateQuote();syncProcessingDesign();draw();if(drag.snap)drawCenterGuide();'));
assert.ok(source.includes('canvas.onpointerup=canvas.onpointercancel=()=>{const guide=drag?.snap;drag=null;if(guide)draw();};'));
console.log('PASS center snap: 8 px tolerans, logo/yazı ayrı, varsayılan alan, kılavuz konumu ve bırakınca temizleme.');
