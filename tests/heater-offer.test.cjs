'use strict';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),fs=require('node:fs'),H=require('../frontend/heater-offer.js'),C=require('../frontend/product-catalog.js');
for(const item of C.items)assert.equal(H.applies(item.id),item.id!=='BM21',item.id);
assert.equal(H.applies(undefined),false);
assert.equal(H.OFFER.listUsd,360);assert.equal(H.OFFER.towelUsd,324);assert.equal(H.OFFER.listPrice,'360 $');assert.match(H.OFFER.priceLine,/324 \$ \+ KDV \(%10 indirim\)/);assert.match(H.OFFER.priceLine,/350 TL \+ KDV/);assert.match(H.OFFER.foreignNote,/%10 indirim/);assert.match(H.OFFER.excluded,/dahil değildir/);
const text=JSON.stringify(H.OFFER);assert(!/garanti|(?<!\p{L})UV(?!\p{L})|steril|mikrop/iu.test(text),'no unapproved claims');
assert(fs.existsSync('frontend/'+H.OFFER.image));
const app=fs.readFileSync('frontend/app.js','utf8');
assert(app.includes('if(heaterImage)y+=heaterOffer.drawQuote('),'quote canvas draws the offer after the notes');
assert(app.indexOf('if(heaterImage)y+=heaterOffer.drawQuote(')>app.indexOf('money(quoted.subtotal)'),'offer drawn after the total');
// Havlunun kendi hesabı ısıtıcıyı bilmez; ısıtıcı yalnız gösterilen toplama eklenir.
assert(!/heater/i.test(app.slice(app.indexOf('function pricing('),app.indexOf('function pricing(')+3000)),'pricing never includes the heater');
const calls=[];const ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:(...a)=>calls.push([k,...a]),set:(t,k,v)=>{t[k]=v;return true;}});
assert.equal(H.drawQuote(ctx,{width:900,height:602},70,100,1260),H.QUOTE_HEIGHT);assert(calls.some(c=>c[0]==='drawImage'));
assert.match(H.OFFER.delivery,/aynı sevkiyat/);
assert.equal(H.requestLine('BM12'),'');H.setRequested(2);assert.equal(H.requestedQuantity('BM12'),2);assert.equal(H.requestedQuantity('BM21'),0);assert.equal(H.requestLine('BM21'),'');
assert.match(H.requestLine('OSHIBORI'),/Islak havlu ısıtıcısı BM41 \(RTD-23A\) × 2 adet/);assert.match(H.requestLine('OSHIBORI'),/toplamına dahil değil/);
H.setRequested(999);assert.equal(H.requestedQuantity('BM12'),H.MAX_QUANTITY);H.setRequested(-3);assert.equal(H.requestedQuantity('BM12'),0);H.setRequested(1.5);assert.equal(H.requestedQuantity('BM12'),0);
const help=fs.readFileSync('frontend/contact-help.js','utf8');assert((help.match(/heaterLine\(\)/g)||[]).length>=3,'both WhatsApp messages carry the heater request');
// Madde 5: tek satır onay kutusu; JPG'ye yalnız işaretlenince girer; yurt dışında iletişim bilgilerinden sonra sorulur.
const offerSrc=fs.readFileSync('frontend/heater-offer.js','utf8');
assert.match(offerSrc,/add\.type = 'checkbox'; add\.id = 'heaterAdd'/,'heater is a single checkbox');
assert.match(offerSrc,/moreHead\.textContent = 'Ayrıntılar'/,'details live behind Ayrıntılar');
assert(app.includes('heaterImage=heaterOffer?.requestedQuantity(quoteSnapshot.product)?await'),'quote image draws the heater only when requested');
assert(!app.includes('heaterImage=heaterOffer?.applies('),'no heater box on the quote image without a request');
const fm=fs.readFileSync('frontend/foreign-market.js','utf8');
assert(fm.indexOf('heaterHost,\n')>fm.indexOf("field('fqPhone'"),'abroad: heater question comes after the contact form');
assert(fm.indexOf('heaterHost,\n')<fm.indexOf('consentLabel, errorLine('),'abroad: heater question comes before consent and send');
// 27 Aralık 2026: güncel TCMB kuru, tam liraya yukarı yuvarlama, kargosuyla toplama dahil.
assert.equal(H.unitKurus(51.5492),1670200,'324 × 51,5492 = 16.701,94 → 16.702 TL');assert.equal(H.unitKurus(50),1620000,'tam sayı yukarı kaymaz');assert.equal(H.unitKurus(50.0001),1620100);
for(let i=1;i<=20000;i++){const rate=40+i/1000,exact=324*(40000+i);assert.equal(H.unitKurus(rate),Math.ceil(exact/1000)*100,String(rate));}
const FX={rate:51.5492,rateDate:'2026-12-25'};let live=FX;globalThis.OshiboriFX={get:()=>live,request:async()=>{throw Error('kapalı');}};
H.setRequested(2);assert.deepEqual(H.cost('BM12'),{quantity:2,unit:1670200,goods:3340400,freight:70000,totalKurus:3410400,rate:51.5492,rateDate:'2026-12-25'});
assert.deepEqual(H.rows('BM12'),[['Islak havlu ısıtıcısı','2 × 16.702,00 TL · %10 indirimli','33.404,00 TL'],['Isıtıcı kargosu','2 × 350,00 TL','700,00 TL']]);
assert.match(H.requestLine('BM12'),/2 adet: 33\.404,00 TL \+ kargo 700,00 TL \(KDV hariç, %10 indirimli; teklif toplamına dahil; 324 \$ × TCMB döviz satış 51,5492 TL, 2026-12-25/);
assert.equal(H.cost('BM21'),null);assert.deepEqual(H.rows('BM21'),[]);
live=null;assert.equal(H.cost('BM12').totalKurus,3410400,'ekrandaki teklif gece yarısı kur düşünce değişmez');
globalThis.HLI18n={abroad:true};assert.equal(H.cost('BM12'),null);assert.deepEqual(H.rows('BM12'),[],'yurt dışında fiyat yok');delete globalThis.HLI18n;
H.setRequested(0);assert.equal(H.cost('BM12'),null);assert.deepEqual(H.rows('BM12'),[]);delete globalThis.OshiboriFX;
{// Kur hiç alınamadıysa: dolar fiyatı, toplam dışında.
 delete require.cache[require.resolve('../frontend/heater-offer.js')];const N=require('../frontend/heater-offer.js');N.setRequested(1);
 assert.equal(N.cost('BM12'),null);assert.deepEqual(N.rows('BM12'),[['Islak havlu ısıtıcısı','1 adet · güncel kur alınamadı, toplama dahil değildir','324 $ + KDV']]);assert.match(N.requestLine('BM12'),/toplamına dahil değil/);
}
for(const use of ["[quoteTotalLabel(latest),typeof quoteGrandTotal==='function'?quoteGrandTotal(latest)","money(quoted.subtotal+(heaterPrice?.totalKurus||0))","quoteTotalLabel(latest)+': '+money(typeof quoteGrandTotal"])assert(app.includes(use),'ekran, görsel ve mesaj aynı toplamı gösterir: '+use);
console.log('PASS heater offer: every product except BM21, approved price/specs; current TCMB rate rounded up to whole lira, freight and total agree on screen, image and message; dollar price outside the total without a rate; nothing abroad.');
