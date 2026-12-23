'use strict';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),fs=require('node:fs'),H=require('../frontend/heater-offer.js'),C=require('../frontend/product-catalog.js');
for(const item of C.items)assert.equal(H.applies(item.id),item.id!=='BM21',item.id);
assert.equal(H.applies(undefined),false);
assert.equal(H.OFFER.listUsd,360);assert.equal(H.OFFER.towelUsd,324);assert.equal(H.OFFER.listPrice,'360 $');assert.match(H.OFFER.priceLine,/324 \$ \+ KDV \(%10 indirim\)/);assert.match(H.OFFER.priceLine,/350 TL \+ KDV/);assert.match(H.OFFER.foreignNote,/%10 indirim/);assert.match(H.OFFER.excluded,/dahil değildir/);
const text=JSON.stringify(H.OFFER);assert(!/garanti|UV|steril|mikrop/i.test(text),'no unapproved claims');
assert(fs.existsSync('frontend/'+H.OFFER.image));
const app=fs.readFileSync('frontend/app.js','utf8');
assert(app.includes('if(heaterImage)y+=heaterOffer.drawQuote('),'quote canvas draws the offer after the notes');
assert(app.indexOf('if(heaterImage)y+=heaterOffer.drawQuote(')>app.indexOf('money(quoted.subtotal)'),'offer drawn after the total');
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
console.log('PASS heater offer: every product except BM21, approved price/specs, outside total, drawn after the total; request button adds quantity to WhatsApp and quote image, never to the total; delivered with the towels.');
