// Paket fotoğrafından düz renkli tasarım ayırma (11 Aralık 2026 kararı). Müşteri fotoğrafı depoda yok; örnekler burada üretilir.
'use strict';
const assert=require('assert/strict'),fs=require('fs');
const P=require('../frontend/pantone.js');globalThis.PantoneApprox=P;
const PP=require('../frontend/package-photo.js');
// Belirlenimli gürültü.
let seed=7;const rnd=()=>((seed=(seed*1103515245+12345)%2147483648)/2147483648);
// Sentetik "paket fotoğrafı": beyaz zemin, kırmızı bantlar ve blok harfler, ince siyah yazı;
// üstüne soldan sağa ışık düşüşü (%72→%100), yumuşak gölge lekesi ve ±6 gürültü.
function packPhoto(w,h,{ground=[255,255,255],red=[215,26,53],black=[26,26,26],light=true}={}){
  const truth=new Uint8Array(w*h),data=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let t=0;
    if(y>20&&y<34||y>44&&y<58||y>68&&y<82)t=1;                                   // üst üç bant
    if(y>140&&y<230&&((x>60&&x<110)||(x>130&&x<180&&(y<160||y>210||x<145||x>165))||(x>200&&x<250)))t=1; // bloklar
    if(y>250&&y<258&&x>70&&x<240&&(x%14)<9)t=2;                                  // ince siyah yazı
    if(y>300&&y<340)t=1;                                                         // alt bant
    truth[y*w+x]=t;
    const base=t===1?red:t===2?black:ground;
    const shade=light?0.72+0.28*(x/w)-0.12*Math.exp(-(((x-80)/50)**2+((y-120)/60)**2)):1;
    for(let c=0;c<3;c++)data[4*(y*w+x)+c]=base[c]*shade+(rnd()-0.5)*12;
    data[4*(y*w+x)+3]=255;
  }
  return {data,truth};
}
const W=300,H=360;
// 1) Başarılı ayırma: iki mürekkep bulunur, piksel doğruluğu yüksek, zemin şeffaf.
{
  const {data,truth}=packPhoto(W,H),r=PP.extract(data,W,H);
  assert.equal(r.ok,true,'paket fotoğrafı ayrılmalı: '+JSON.stringify(r.quality||r.reason));
  assert.equal(r.inks.length,2,'iki mürekkep: '+r.inks);
  const labs=r.inks.map(h=>P.rgbToLab([1,3,5].map(i=>parseInt(h.slice(i,i+2),16))));
  const redLab=P.rgbToLab([215,26,53]),blackLab=P.rgbToLab([26,26,26]);
  assert.ok(labs.some(l=>P.deltaE2000(l,redLab)<12),'kırmızı bulunmalı: '+r.inks);
  assert.ok(labs.some(l=>P.deltaE2000(l,blackLab)<12),'siyah bulunmalı: '+r.inks);
  let right=0;for(let p=0;p<W*H;p++){const ink=r.data[4*p+3]>0;if(ink===(truth[p]>0))right++;}
  assert.ok(right/(W*H)>0.985,'piksel doğruluğu '+(right/(W*H)).toFixed(4));
  assert.ok(r.box[1]>=15&&r.box[3]<=345,'kutu mürekkebi çevreler: '+r.box);
  assert.ok(r.quality.uncertain<PP.LIMITS.maxUncertain&&r.quality.meanDistance<PP.LIMITS.maxMeanDistance);
}
// 2) Işık düzeltme: gölgeli zemin beyaza yakın çıkar.
{
  const {data}=packPhoto(W,H),flat=PP.flatten(data,W,H),p=4*(120*W+80);
  assert.ok(data[p]<200&&flat[p]>235,'gölgeli zemin '+data[p]+' → '+flat[p]);
}
// 3) Renkli zeminli paket: ayrılamaz, ekibe yönlendirilir.
{const {data}=packPhoto(W,H,{ground:[20,60,160]});const r=PP.extract(data,W,H);assert.equal(r.ok,false);assert.equal(r.reason,'ground');}
// 4) Renk geçişli (fotoğrafik) içerik: ton denetimi geçmez.
{
  const data=new Uint8ClampedArray(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=4*(y*W+x),inside=x>40&&x<260&&y>60&&y<300;
    data[i]=inside?255*x/W:250;data[i+1]=inside?255*y/H:250;data[i+2]=inside?160:250;data[i+3]=255;}
  const r=PP.extract(data,W,H);assert.equal(r.ok,false,'geçişli görsel düz renge zorlanmaz');assert.ok(['tones','ground','no-ink'].includes(r.reason),r.reason);
}
// 5) Boş alan: mürekkep yok.
{const data=new Uint8ClampedArray(W*H*4).fill(245);const r=PP.extract(data,W,H);assert.equal(r.ok,false);assert.equal(r.reason,'no-ink');}
assert.equal(PP.extract(new Uint8ClampedArray(16),2,2).ok,false,'çok küçük alan');
// 6) Kamera fotoğrafı tanıma (EXIF Make etiketi), logo dışa aktarımı değil.
function jpegWithExif(tags,le=true){
  const u16=v=>le?[v&255,v>>8]:[v>>8,v&255],u32=v=>le?[v&255,(v>>8)&255,(v>>16)&255,v>>>24]:[v>>>24,(v>>16)&255,(v>>8)&255,v&255];
  const ifd=[...u16(tags.length),...tags.flatMap(t=>[...u16(t),...u16(2),...u32(1),0,0,0,0]),...u32(0)];
  const tiff=[...(le?[0x49,0x49,42,0]:[0x4D,0x4D,0,42]),...u32(8),...ifd],body=[0x45,0x78,0x69,0x66,0,0,...tiff],len=body.length+2;
  return Uint8Array.from([0xFF,0xD8,0xFF,0xE1,len>>8,len&255,...body,0xFF,0xDA,0,2]);
}
assert.equal(PP.cameraPhoto(jpegWithExif([0x010F])),true,'Make');
assert.equal(PP.cameraPhoto(jpegWithExif([0x0110],false)),true,'Model (büyük-endian)');
assert.equal(PP.cameraPhoto(jpegWithExif([0x0112])),false,'yalnız yön etiketi kamera kanıtı değildir');
// Yön etiketi değeriyle: 2–8 telefon çekimi izidir (üretici/model silinmiş olsa da); 1 (düz) kanıt değildir.
function jpegWithOrientation(value,le=true){const u=jpegWithExif([0x0112],le),at=4+2+6+8+2+8;if(le){u[at]=value&255;u[at+1]=value>>8;}else{u[at]=value>>8;u[at+1]=value&255;}return u;}
for(const v of [2,3,4,5,6,7,8])assert.equal(PP.cameraPhoto(jpegWithOrientation(v)),true,'yön '+v);
assert.equal(PP.cameraPhoto(jpegWithOrientation(6,false)),true,'yön 6 (büyük-endian)');
for(const v of [0,1,9,255])assert.equal(PP.cameraPhoto(jpegWithOrientation(v)),false,'yön '+v);
assert.equal(PP.cameraPhoto(Uint8Array.from([0x89,0x50,0x4E,0x47])),false,'PNG');
assert.equal(PP.cameraPhoto(Uint8Array.from([0xFF,0xD8,0xFF,0xDB,0,2])),false,'EXIF yok');
// 7) Sayfaya bağlı; sunucuya istek yok.
const src=fs.readFileSync('frontend/package-photo.js','utf8'),html=fs.readFileSync('frontend/index.html','utf8');
assert.doesNotMatch(src,/fetch\(|XMLHttpRequest|sendBeacon/);
assert.match(html,/<script src="package-photo\.js\?v=[0-9a-f]+" defer><\/script>/);
assert.ok(html.indexOf('pantone.js?v=')<html.indexOf('package-photo.js?v='),'pantone.js önce yüklenir');
console.log('package-photo: tamam');

// Kamera bilgisi silinmiş fotoğraf görüntüden tanınır; hazır logo dosyası (düz, gürültülü, iki renkli zeminli, saydam) tanınmaz.
{
 const W=400,H=300,paint=f=>{const d=new Uint8ClampedArray(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++)d.set([...f(x,y),255],(y*W+x)*4);return d;};
 let seed=7;const noise=n=>{seed=(seed*1103515245+12345)%2147483648;return (seed/2147483648-.5)*n;};
 const label=(x,y)=>x>120&&x<280&&y>100&&y<200;
 const scene=paint((x,y)=>label(x,y)?[235+noise(12),230+noise(12),220+noise(12)]:y<140?[60+x*.35+noise(14),90+y*.6+noise(14),130+x*.2+noise(14)]:[150-x*.2+noise(14),110+(y-140)*.4+noise(14),70+x*.1+noise(14)]);
 assert.equal(PP.scenePhoto(scene,W,H),true,'sahne fotoğrafı');
 const flat=(ground,n=0)=>paint((x,y)=>(label(x,y)&&(x>>4)%2?[200,30,40]:ground).map(v=>v+noise(n)));
 assert.equal(PP.scenePhoto(flat([255,255,255]),W,H),false,'beyaz zeminli logo');
 assert.equal(PP.scenePhoto(flat([20,60,120],10),W,H),false,'sıkıştırma izli renkli zeminli logo');
 assert.equal(PP.scenePhoto(paint((x,y)=>label(x,y)?[255,255,255]:x<200?[180,20,40]:[20,50,120]),W,H),false,'iki renkli zemin');
 assert.equal(PP.scenePhoto(paint((x,y)=>label(x,y)?[Math.min(255,x),y,120]:[255,255,255]),W,H),false,'renk geçişli logo, beyaz zemin');
 const clear=scene.slice();clear[3]=0;assert.equal(PP.scenePhoto(clear,W,H),false,'saydam dosya fotoğraf değildir');
 const life=require('node:fs').readFileSync(require('node:path').join(__dirname,'../frontend/processing-lifecycle.js'),'utf8');
 assert.ok(life.indexOf('strippedScenePhoto(image,file)&&')>0&&life.indexOf('strippedScenePhoto(image,file)&&')<life.indexOf('IlluminatedSign.prepare(image'),'tabela adımından önce sorulur');
}
