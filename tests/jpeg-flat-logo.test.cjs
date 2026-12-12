/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness. */
// Düz (fotoğraf olmayan) logoların JPEG olarak gelmesi: aynı logo PNG'de doğru, JPEG'de yanlış yorumlanıyordu.
// Girdiler yapay/kurgusal fikstürlerdir (müşteri görseli değil): otel-logo.jpg kurgusal "NOOR HOTEL" logosudur.
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const B=require('../frontend/background.js'),IS=require('../frontend/illuminated-sign.js'),PR=require('../frontend/photo.js');
const PrintInks=require('../frontend/print-inks.js'),SL=require('../frontend/sign-lettering.js'),{proposePixels}=require('../frontend/flexo-design-proposal.js');
const TF=require('../frontend/technical-frame.js'),FA=require('../frontend/flat-artwork.js');
for(const w of SL.WEIGHTS)GlobalFonts.registerFromPath(path.join(__dirname,`../frontend/assets/fonts/inter-${w}.woff2`),SL.family(w));
const fixture=name=>path.join(__dirname,'fixtures',name);
async function raster(file,maxSide=0){const im=await loadImage(file),s=maxSide?Math.min(1,maxSide/Math.max(im.width,im.height)):1,c=createCanvas(Math.max(2,Math.round(im.width*s)),Math.max(2,Math.round(im.height*s)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c;}
const pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
const make=(w,h)=>createCanvas(w,h);

test('vaka 2: iki renkli yuvarlak logo JPEG\'i tabela fotoğrafı sayılmaz (beyaz zeminli hazır logo dosyası)',async()=>{
 const file=fixture('flat-jpeg-two-ink.jpg'),probe=await raster(file,240);
 // Kapı olmadan tabela yolu logodaki iki renkli bandı iki ayrı "tabela alanı" sayıp görseli kilitliyordu.
 global.document={createElement:()=>createCanvas(1,1)};
 try{assert.equal(IS.prepare(await loadImage(file),make,PR,{})?.ambiguous,true);}finally{delete global.document;}
 assert.equal(B.inspectWhiteFlatFile(pixels(probe),probe.width,probe.height),true);
 const lifecycle=fs.readFileSync(path.join(__dirname,'../frontend/processing-lifecycle.js'),'utf8'),body=lifecycle.slice(lifecycle.indexOf('async function recoverIlluminatedSign('));
 assert.ok(body.indexOf('whiteFlatLogoFile(image)')>0&&body.indexOf('whiteFlatLogoFile(image)')<body.indexOf('IlluminatedSign.prepare('),'tabela denemesinden önce düz logo dosyası kontrol edilir');
});

test('tabela/sahne görselleri bu kapıdan geçmez (renkli zemin, dokulu sahne)',async()=>{
 for(const name of ['scene-285dc3.png','scene-cc3030.png']){const probe=await raster(fixture('adapted-photo/'+name),240);assert.equal(B.inspectWhiteFlatFile(pixels(probe),probe.width,probe.height),false,name);}
 // Beyaz duvar önünde dokulu sahne: beyaz zemin var ama yüzey fotoğraf dokusu taşır.
 const c=createCanvas(240,180),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,240,180);let s=7;const r=()=>((s=(s*1103515245+12345)>>>0)/4294967296);
 for(let i=0;i<900;i++){g.fillStyle=`rgb(${Math.round(r()*255)},${Math.round(r()*255)},${Math.round(r()*255)})`;g.fillRect(20+r()*190,20+r()*130,3+r()*8,3+r()*8);}
 const jpeg=await raster(c.toBuffer('image/jpeg',80));assert.equal(B.inspectWhiteFlatFile(pixels(jpeg),jpeg.width,jpeg.height),false);
});

test('vaka 1: otel logosu JPEG\'inde yazı okunsa da sahne sayılmaz; JPEG gürültüsü renk ailesi üretmez',async()=>{
 const image=await loadImage(fixture('jpeg-flat-logo/otel-logo.jpg')),r=SL.fromImage(image,{createCanvas:make});
 assert.equal(r.ok,true);
 // Eski ölçüt (seyrek renk kutusu sayısı) JPEG gürültüsüyle 25 sınırını aşıyor; belirgin renk aileleri az kalır.
 assert.ok(r.sceneColors>=25,'eski ölçüt JPEG gürültüsünü sahne sanıyordu: '+r.sceneColors);
 assert.ok(r.sceneColorFamilies<7,'renk ailesi: '+r.sceneColorFamilies);
 const ui=fs.readFileSync(path.join(__dirname,'../frontend/sign-lettering-ui.js'),'utf8'),line=ui.split('\n').find(l=>l.startsWith('const looksLikeScene='));
 const looksLikeScene=vm.runInNewContext(line.replace(/^const looksLikeScene=/,'(').replace(/;\s*\/\/.*$/,')').replace(/;$/,')'));
 assert.equal(looksLikeScene(r),false);
 assert.equal(looksLikeScene({coverage:.05,sceneColors:133,sceneColorFamilies:11}),true,'tabela fotoğrafı (ölçülen değerler) sahne kalır');
 assert.equal(looksLikeScene({coverage:.075,sceneColors:38,sceneColorFamilies:9}),true);
 assert.ok(/misread&&result\.ok&&!looksLikeScene\(result\)\)\{states\.set\(file,'failed'\);return;\}/.test(ui),'düz logo için yerel model indirme sorusu/OCR denemesi yapılmaz');
 // Düz çizim olarak tanınan JPEG'ler (panel/çerçeve kesiti, düz renk önerisi) ürün fotoğrafı yoluyla aynı ölçütle "fotoğraf" sayılmaz.
 const fn=ui.slice(ui.indexOf('function photoTakenAsLogo('),ui.indexOf('const looksLikeScene='));
 const taken=(method,extra={})=>vm.runInNewContext(fn+';photoTakenAsLogo({type:"image/jpeg"})',{state:{logo:'x',processingResult:method?{method}:null,...extra}});
 assert.equal(taken('native-logo'),true);assert.equal(taken(null),true);
 for(const m of ['flat-panel-region','thin-frame-region','source-flat-flexo-proposal-v1'])assert.equal(taken(m),false,m);
 assert.equal(taken('native-logo',{technicalSheetDetected:true}),false);
});

test('vaka 3: Ocean Prime JPEG kesitinde zemin gürültüsü ve kenar satırları ambalaj zemini olur (hale ve çizgi kalmaz)',async()=>{
 const source=await raster(fixture('padded-artwork/oceanprime-source.jpeg')),d=pixels(source),match=FA.detect(d,source.width,source.height);assert.ok(match);
 const [l,t,r,b]=match.box,cut=createCanvas(r-l,b-t);cut.getContext('2d').drawImage(source,l,t,r-l,b-t,0,0,r-l,b-t);
 const sourceId='c'.repeat(64),app=fs.readFileSync(path.join(__dirname,'../frontend/app.js'),'utf8');
 const context={logoImg:cut,processedKey:null,processedLogo:null,state:{logo:'ocean',bg:match.background,bgDetection:{kind:'color',color:match.background},groundScope:{sourceIdentity:sourceId,packageGroundProposed:true}},processingSession:{getState:()=>({source:{sha256:sourceId}})},BackgroundAnalysis:B,document:{createElement:()=>createCanvas(1,1)}};
 vm.createContext(context);vm.runInContext(app.slice(app.indexOf('function prepareScopedPackageLayer('),app.indexOf('function prepareLogo(')),context);
 const layer=context.prepareScopedPackageLayer();assert.ok(layer);const out=pixels(layer),ground=[1,3,5].map(i=>parseInt(match.background.slice(i,i+2),16));
 let groundLeft=0,white=0,edgeRows=0;
 for(let p=0;p<layer.width*layer.height;p++){const i=p*4;if(!out[i+3])continue;const c=[out[i],out[i+1],out[i+2]],y=Math.floor(p/layer.width);if(Math.hypot(c[0]-ground[0],c[1]-ground[1],c[2]-ground[2])<=32)groundLeft++;if(Math.min(...c)>200)white++;if(y<2||y>=layer.height-2)edgeRows++;}
 assert.equal(groundLeft,0,'zemine yakın opak piksel (hale) kalmamalı');assert.equal(edgeRows,0,'kesit kenarında çizgi kalmamalı');assert.ok(white>20000,'beyaz yazılar korunur: '+white);
});

test('vaka 4: tek renk siyah çizim (JPEG, düşük çözünürlük) tek baskı rengi; gerçek ikinci gri renk korunur',async()=>{
 const source=await raster(fixture('technical-frame/source.jpeg')),d=pixels(source),frame=TF.detect(d,source.width,source.height);assert.ok(frame?.box);
 const [l,t,r,b]=frame.box,cut=createCanvas(r-l,b-t);cut.getContext('2d').drawImage(source,l,t,r-l,b-t,0,0,r-l,b-t);
 const estimate=PrintInks.estimate(pixels(cut),cut.width,cut.height,{acceptedArtwork:true});
 assert.equal(estimate.count,1);assert.equal(estimate.uncertain,false);assert.equal(estimate.method,'accepted-artwork-neutral-single-ink');
 // Gerçek ikinci gri mürekkep (dolu çekirdekli yama) tek renge indirilmez.
 const two=createCanvas(200,120),g=two.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,200,120);g.fillStyle='#1a1a1a';g.fillRect(10,10,80,40);g.fillStyle='#999999';g.fillRect(110,10,80,40);g.strokeStyle='#1a1a1a';g.lineWidth=1.3;g.beginPath();g.moveTo(10,90);g.lineTo(190,100);g.stroke();
 const jpeg=await raster(two.toBuffer('image/jpeg',85)),both=PrintInks.estimate(pixels(jpeg),jpeg.width,jpeg.height,{acceptedArtwork:true});assert.ok(both.count>=2||both.uncertain,JSON.stringify(both.colors));assert.notEqual(both.method,'accepted-artwork-neutral-single-ink');
 // Renkli çizim bu kurala girmez.
 const colored=createCanvas(200,120),cg=colored.getContext('2d');cg.fillStyle='#fff';cg.fillRect(0,0,200,120);cg.fillStyle='#1a1a1a';cg.fillRect(10,10,80,40);cg.strokeStyle='#d42a2e';cg.lineWidth=1.3;cg.beginPath();cg.moveTo(10,90);cg.lineTo(190,100);cg.stroke();
 assert.notEqual(PrintInks.estimate(pixels(colored),200,120,{acceptedArtwork:true}).method,'accepted-artwork-neutral-single-ink');
});

test('vaka 2: düz renk önerisi JPEG\'teki beyaz harfleri ayrı soluk mürekkep saymaz (PNG ile aynı iki renk)',async()=>{
 const c=await raster(fixture('flat-jpeg-two-ink.jpg')),r=proposePixels(new Uint8ClampedArray(pixels(c)),c.width,c.height);
 assert.equal(r.applied,true,r.reason);assert.equal(r.metadata.proposedInkCount,2,r.metadata.actualProposedPalette.join(','));
 for(const color of r.metadata.actualProposedPalette){const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));assert.ok(Math.min(...rgb)<200,'beyaza yakın mürekkep yok: '+color);}
});
