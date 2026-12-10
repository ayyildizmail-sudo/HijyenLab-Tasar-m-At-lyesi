/* Fragrance preferences: seed is declared business input, never a fabricated visitor count. */
(function(root){'use strict';
const OPTIONS=Object.freeze([
 {id:'flambau',label:'Flambeau çiçeği',seed:315},
 {id:'green_tea',label:'Yeşil çay',seed:95},
 {id:'bodrum_mandarin',label:'Bodrum mandalinası',seed:55},
 {id:'lemon',label:'Limon',seed:35}
].map(Object.freeze));
// Özel koku ("Diğer") alt sınırı ürüne göre (iş kuralı): Türkiye'de adet, yurt dışında palet (1 palet = 36 koli).
// Oshibori: 10.000 adet / 1 palet; diğer ürünler: 20.000 adet / 2 palet. Sunucu kopyası scripts/sync-commercial-rules.mjs ile üretilir.
const CUSTOM_MINIMUM=20000,CUSTOM_PALLETS=2;
const CUSTOM_BY_PRODUCT=Object.freeze({OSHIBORI:Object.freeze({minimum:10000,pallets:1})});
function customMinimum(productId){return CUSTOM_BY_PRODUCT[productId]?.minimum??CUSTOM_MINIMUM;}
function customPallets(productId){return CUSTOM_BY_PRODUCT[productId]?.pallets??CUSTOM_PALLETS;}
const CHOICES=Object.freeze([...OPTIONS,Object.freeze({id:'other',label:'Diğer'})]);
// Özel koku adı en çok 60 karakter (sunucu talep doğrulamasıyla aynı sınır).
function customName(value){return typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,60):'';}
function validChoice(id){return id==='other'||validId(id);}
function validId(id){return OPTIONS.some(item=>item.id===id);}
function seedStats(){return {productFamily:'towels',seedVersion:'500-v1',source:'seed',percentages:Object.fromEntries(OPTIONS.map(item=>[item.id,item.seed/5]))};}
function normalizeStats(payload){
 if(!payload||payload.productFamily!=='towels'||payload.seedVersion!=='500-v1'||payload.source!=='shared'||!payload.percentages||typeof payload.percentages!=='object')throw Error('Güncel tercih istatistiği doğrulanamadı.');
 const p=payload.percentages,keys=Object.keys(p);
 if(keys.length!==4||keys.some(key=>!validId(key))||OPTIONS.some(item=>!Number.isInteger(p[item.id])||p[item.id]<0||p[item.id]>100)||Object.values(p).reduce((a,b)=>a+b,0)!==100)throw Error('Tercih yüzdeleri tutarlı değil.');
 return {productFamily:'towels',seedVersion:'500-v1',source:'shared',percentages:Object.fromEntries(OPTIONS.map(item=>[item.id,p[item.id]]))};
}
const api={OPTIONS,CHOICES,CUSTOM_MINIMUM,CUSTOM_PALLETS,CUSTOM_BY_PRODUCT,customMinimum,customPallets,customName,validChoice,validId,seedStats,normalizeStats};if(typeof module!=='undefined')module.exports=api;else root.Fragrance=api;
})(typeof globalThis!=='undefined'?globalThis:this);
