(function(root){'use strict';
const OPTIONS=Object.freeze([
 {id:'flambau',label:'Flambeau çiçeği'},
 {id:'green_tea',label:'Yeşil çay'},
 {id:'bodrum_mandarin',label:'Bodrum mandalinası'},
 {id:'lemon',label:'Limon'}
].map(Object.freeze));
const CUSTOM_MINIMUM=20000,CUSTOM_PALLETS=2;
const CUSTOM_BY_PRODUCT=Object.freeze({OSHIBORI:Object.freeze({minimum:10000,pallets:1})});
function customMinimum(productId){return CUSTOM_BY_PRODUCT[productId]?.minimum??CUSTOM_MINIMUM;}
function customPallets(productId){return CUSTOM_BY_PRODUCT[productId]?.pallets??CUSTOM_PALLETS;}
const CHOICES=Object.freeze([...OPTIONS,Object.freeze({id:'other',label:'Diğer'})]);
function customName(value){return typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,60):'';}
function validChoice(id){return id==='other'||validId(id);}
function validId(id){return OPTIONS.some(item=>item.id===id);}
const api={OPTIONS,CHOICES,CUSTOM_MINIMUM,CUSTOM_PALLETS,CUSTOM_BY_PRODUCT,customMinimum,customPallets,customName,validChoice,validId};if(typeof module!=='undefined')module.exports=api;else root.Fragrance=api;
})(typeof globalThis!=='undefined'?globalThis:this);
