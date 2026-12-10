'use strict';
// Denetim Y5: tarayıcı ambalaj ve galeri görsellerini WebP olarak yükler (PNG asıl kaynak ve yedek olarak kalır).
// WebP aynı boyutta, saydamlık kayıpsız, renk farkı küçük ve dosya 200 KB'ın altında olmalı; maske/piksel hesapları bozulmasın.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{loadImage,createCanvas}=require('@napi-rs/canvas'),C=require('../frontend/product-catalog.js');
async function pixels(file){const img=await loadImage(file),c=createCanvas(img.width,img.height),x=c.getContext('2d');x.drawImage(img,0,0);return {w:img.width,h:img.height,d:x.getImageData(0,0,img.width,img.height).data};}
async function compare(png,webp,maxKb){
 assert(fs.existsSync(webp),webp);const kb=fs.statSync(webp).size/1024;assert(kb<maxKb,webp+' '+kb.toFixed(0)+' KB');assert(kb<fs.statSync(png).size/1024/4,'en az 4 kat küçük');
 const a=await pixels(png),b=await pixels(webp);assert.equal(b.w,a.w);assert.equal(b.h,a.h);
 let alpha=0,sum=0,n=0;for(let i=0;i<a.d.length;i+=4){alpha=Math.max(alpha,Math.abs(a.d[i+3]-b.d[i+3]));if(a.d[i+3]>=128){sum+=Math.abs(a.d[i]-b.d[i])+Math.abs(a.d[i+1]-b.d[i+1])+Math.abs(a.d[i+2]-b.d[i+2]);n+=3;}}
 assert.equal(alpha,0,'saydamlık (maske) kayıpsız: '+webp);assert(sum/n<2.5,'ortalama renk farkı '+(sum/n).toFixed(2)+': '+webp);
}
test('ürün görselleri: her ürünün ön/arka WebP kopyası var ve PNG ile aynı maskeyi verir',async()=>{
 const used=new Set(C.items.flatMap(p=>[p.frontAsset,p.backAsset]));
 for(const png of used){const web=C.webAsset(png);assert.match(web,/\.webp$/,png);await compare('frontend/'+png,'frontend/'+web,200);}
 assert.equal(C.webAsset('assets/yok.png'),'assets/yok.png','eşlemesi olmayan yol aynen döner');
});
test('galeri: her örneğin ön/arka WebP kopyası var',async()=>{
 const scope={};vm.runInNewContext(fs.readFileSync('frontend/preview-sources.js','utf8'),scope);
 for(const s of scope.PrivatePreviewSamples)for(const face of ['front','back']){assert.equal(s.web[face],s.files[face].replace(/\.png$/,'.webp'));await compare('frontend/'+s.files[face],'frontend/'+s.web[face],80);}
});
test('yükleyiciler WebP kullanır, açılamazsa PNG’ye döner',()=>{
 const app=fs.readFileSync('frontend/app.js','utf8'),ui=fs.readFileSync('frontend/product-ui.js','utf8'),rear=fs.readFileSync('frontend/rear-preview.js','utf8'),gallery=fs.readFileSync('frontend/opening-examples.js','utf8');
 assert(app.includes("ProductCatalog.webAsset('assets/bm12-blank.png')")&&app.includes("baseImage.src='assets/bm12-blank.png'"));
 assert(ui.includes('loadImage(web).catch(')&&ui.includes('return loadImage(p.frontAsset);'));
 assert(rear.includes('ProductCatalog.webAsset(backAsset)')&&rear.includes('source.src=backAsset;'));
 assert(gallery.includes("img.src=web||png;")&&gallery.includes("img.src=png;return;"));
});
