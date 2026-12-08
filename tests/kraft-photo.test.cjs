/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node regression module. */
// Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı; yalnız sentetik ret durumları kalır.
const assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas'),K=require('../frontend/kraft-photo.js');
function canvas(w,h,bg){const c=createCanvas(w,h),x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);return c;}
function bytes(c){return c.getContext('2d').getImageData(0,0,c.width,c.height).data;}
(async()=>{
 for(const color of ['#ffffff','#bba580','#191919'])assert.equal(await K.prepare(canvas(500,350,color),{createCanvas}),null,'Unbounded/blank fields must decline');
 // Two equally plausible physical carriers must not silently choose one.
 const two=canvas(800,600,'#202020'),tx=two.getContext('2d');tx.fillStyle='#c8af86';tx.fillRect(40,60,300,150);tx.fillRect(420,350,300,150);assert.equal(await K.prepare(two,{createCanvas}),null);
 // A bounded blank packet is not a logo; neither is sparse isolated noise.
 const blank=canvas(600,400,'#202020'),bx=blank.getContext('2d');bx.fillStyle='#c8af86';bx.fillRect(70,100,460,200);assert.equal(await K.prepare(blank,{createCanvas}),null);bx.fillStyle='#333333';bx.fillRect(250,180,10,10);assert.equal(await K.prepare(blank,{createCanvas}),null);
 // Do not silently extract only black lettering from a multicolor design.
 const mixed=canvas(400,180,'#c8af86'),mx=mixed.getContext('2d');mx.fillStyle='#444444';for(let k=0;k<8;k++)mx.fillRect(60+k*32,60,15,40);mx.fillStyle='#cc1515';mx.fillRect(180,115,25,12);assert.equal(K.extract(bytes(mixed),400,180),null);
 // A source cropped across its carrier boundary cannot establish four corners.
 const clipped=canvas(600,400,'#202020'),cx=clipped.getContext('2d');cx.fillStyle='#c8af86';cx.fillRect(0,100,500,200);assert.equal(await K.prepare(clipped,{createCanvas}),null);
 console.log('PASS kraft photo: sınırsız/boş alan, iki taşıyıcı, boş paket, çok renkli tasarım ve kırpılmış taşıyıcı reddedilir');
})().catch(e=>{console.error(e);process.exitCode=1;});
