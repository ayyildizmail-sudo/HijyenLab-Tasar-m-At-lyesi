'use strict';
// Madde 19b: uzun işletme adı teklif görselinde harfleri sıkıştırılmadan sığar (22→20→18 px, sonra iki satır).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),fs=require('node:fs');
const app=fs.readFileSync(require.resolve('../frontend/app.js'),'utf8');
const src=(/function quoteNameLines\(c,text,width\)\{.*?return\{size:18,lines:best\?best\.lines:\[text\]\};\}/.exec(app)||[])[0];assert(src,'quoteNameLines exists');
const quoteNameLines=new Function(src+';return quoteNameLines;')();
// Yaklaşık genişlik: karakter başına 0,5 em.
const ctx={font:'',measureText(t){return{width:String(t).length*parseInt(this.font,10)*0.5};}};
const W=650;
let r=quoteNameLines(ctx,'Kısa Kafe',W);assert.deepEqual(r,{size:22,lines:['Kısa Kafe']});
r=quoteNameLines(ctx,'x'.repeat(62),W);assert.equal(r.size,20);assert.equal(r.lines.length,1);
r=quoteNameLines(ctx,'x'.repeat(70),W);assert.equal(r.size,18);assert.equal(r.lines.length,1);
const long='Bodrum Yalıkavak Turizm İnşaat Gıda Sanayi ve Ticaret Limited Şirketi Otel ve Restoran İşletmeleri Şubesi';
r=quoteNameLines(ctx,long,W);assert.equal(r.size,18);assert.equal(r.lines.length,2);assert.equal(r.lines.join(' '),long,'no word lost');
for(const line of r.lines){ctx.font='18px x';assert(ctx.measureText(line).width<=W,'each line fits without squeezing');}
const max=('Çokuzunbirkelime '.repeat(8)).trim().slice(0,120);r=quoteNameLines(ctx,max,W);assert.equal(r.lines.length,2);for(const line of r.lines){ctx.font='18px x';assert(ctx.measureText(line).width<=W);}
// Çizim: iki satırda yetkili satırı aşağı kayar ve ürün bandının (y=250) üstünde kalır.
assert(app.includes("c.fillText(nameFit.lines[0],1330,nameY-8,650);c.fillText(nameFit.lines[1],1330,nameY+14,650);"));
assert(app.includes("nameFit.lines.length===1?(quoteCode?236:225):nameY+40"));assert(204+40<250);
assert(!app.includes('c.fillText(quoteFields.customer,'),'name no longer drawn squeezed in one call');
console.log('PASS quote name fit: short unchanged, 20/18 px shrink, two-line split without squeezing, contact line stays above band.');
