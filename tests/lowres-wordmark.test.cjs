/* eslint-disable @typescript-eslint/no-require-imports -- Sentetik düşük çözünürlüklü yazı ret testleri. */
// Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı; yalnız sentetik ret durumları kalır.
const assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas'),M=require('../frontend/lowres-wordmark.js');
function solid(w,h,color){const c=createCanvas(w,h),x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,w,h);return c;}
(async()=>{
 for(const color of ['#231f20','#ffffff','#bfbfbf'])assert.equal(await M.prepare(solid(176,56,color),{createCanvas}),null);
 const gradient=solid(176,56,'#000000'),gx=gradient.getContext('2d'),g=gx.createLinearGradient(0,0,176,0);g.addColorStop(0,'#111111');g.addColorStop(1,'#dddddd');gx.fillStyle=g;gx.fillRect(0,0,176,56);assert.equal(await M.prepare(gradient,{createCanvas}),null,'Gradient is not flat lettering');
 const photo=solid(176,56,'#333333'),xx=photo.getContext('2d'),noise=xx.createImageData(176,56);let seed=9;for(let i=0;i<noise.data.length;i+=4){seed=(seed*1664525+1013904223)>>>0;for(let k=0;k<3;k++)noise.data[i+k]=(seed>>>(k*8))&255;noise.data[i+3]=255;}xx.putImageData(noise,0,0);assert.equal(await M.prepare(photo,{createCanvas}),null,'Photographic/color texture declines');
 console.log('PASS lowres wordmark: düz alan, gradyan ve fotoğrafik doku reddedilir');
})().catch(e=>{console.error(e);process.exitCode=1;});
