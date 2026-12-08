/* eslint-disable @typescript-eslint/no-require-imports -- Sentetik yerel amblem ret testleri. */
// Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı; yalnız sentetik ret durumları kalır.
const assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas'),M=require('../frontend/local-emblem.js');
function flat(w,h,color){const c=createCanvas(w,h),x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,w,h);return c;}
(async()=>{
 for(const color of ['#ffffff','#a95b50','#262626'])assert.equal(await M.prepare(flat(600,450,color),{createCanvas}),null);
 const blank=flat(600,450,'#a95b50'),bx=blank.getContext('2d');bx.fillStyle='#dedede';bx.beginPath();bx.arc(300,220,100,0,Math.PI*2);bx.fill();assert.equal(await M.prepare(blank,{createCanvas}),null,'Blank circular material is not a multi-line emblem');bx.fillStyle='#444444';bx.fillRect(260,180,80,80);assert.equal(await M.prepare(blank,{createCanvas}),null,'Single pictogram is not guessed as lettering');
 console.log('PASS local emblem: düz alanlar, boş dairesel malzeme ve tek piktogram reddedilir');
})().catch(e=>{console.error(e);process.exitCode=1;});
