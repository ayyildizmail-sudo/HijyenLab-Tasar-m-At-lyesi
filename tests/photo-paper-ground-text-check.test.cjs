// Denetim F19-1: fotoğraftaki krem/kırık beyaz kâğıt "renkli zemin" sayılıp fiyatı ikiye katlıyordu;
// bulanık kartvizitte ikinci renkteki alt yazı sessizce kayboluyordu.
// Sahneler kurgusaldır (müşteri görseli değil): DejaVu Sans Bold ile çizilmiş yapay kartvizit fotoğrafları.
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const IS=require('../frontend/illuminated-sign.js'),PR=require('../frontend/photo.js');
assert.ok(GlobalFonts.registerFromPath(path.join(__dirname,'fixtures/fonts/dejavu-sans-bold-subset.ttf'),'TestCard'));
const make=(w,h)=>createCanvas(w,h);
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

// Masa üstünde hafif eğik duran kartvizit; isteğe bağlı ikinci renkte alt yazı ve bulanıklık.
async function cardPhoto({card='#f7efe3',ink='#2b2b2b',sub='#c2185b',subText='GÜZELLİK',blur=0,w=800,h=600}={}){
 const c=createCanvas(w,h),g=c.getContext('2d'),grad=g.createLinearGradient(0,0,w,h);
 grad.addColorStop(0,'#6f675f');grad.addColorStop(1,'#8d857c');g.fillStyle=grad;g.fillRect(0,0,w,h);
 g.save();g.translate(w/2,h/2);g.rotate(-6*Math.PI/180);
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-w*.3+8,-h*.2+10,w*.6,h*.4);g.fillStyle=card;g.fillRect(-w*.3,-h*.2,w*.6,h*.4);
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.font=`bold ${Math.round(h*.1)}px "TestCard"`;g.fillText('SALON',0,-h*.04);
 if(subText){g.fillStyle=sub;g.font=`bold ${Math.round(h*.035)}px "TestCard"`;g.fillText(subText,0,h*.07);}
 g.restore();
 let out=c;if(blur){out=createCanvas(w,h);const b=out.getContext('2d');b.filter=`blur(${blur}px)`;b.drawImage(c,0,0);}
 return loadImage(out.toBuffer('image/jpeg',85));
}
async function sign(options){
 global.document={createElement:()=>createCanvas(1,1)};
 try{const result=IS.prepare(await cardPhoto(options),make,PR,{});assert.ok(result&&!result.ambiguous&&result.canvas,'kartvizit tabela yolundan geçer');return result;}
 finally{delete global.document;}
}

test('kâğıt/krem/kırık beyaz yüzey beyaz sayılır; belirgin açık renkler renkli kalır (dar eşik)',()=>{
 for(const hex of ['#f8f0e5','#f6efe5','#faf0e6','#fdf5e6','#fffff0','#f5f7fa','#e6e6e6','#ffffff'])assert.equal(IS.paperWhite(hexRgb(hex)),true,hex);
 for(const hex of ['#d8e8f8','#e3f2fd','#eaf2fb','#fbf0b8','#fff3b0','#fff8dc','#fde8ec','#eaf5e4','#ffe5d0','#c8a27a','#ece4d6','#d2d2d2'])assert.equal(IS.paperWhite(hexRgb(hex)),false,hex);
});

test('fotoğraftaki krem kartvizit beyaz ambalaj zemini önerir; açık mavi ve açık sarı kart renkli kalır',async()=>{
 const cream=await sign({sub:'#2b2b2b'});
 assert.equal(cream.paperWhite,true,'krem kart: '+cream.ground);
 assert.equal((await sign({card:'#ffffff',sub:'#2b2b2b'})).paperWhite,true);
 for(const card of ['#d8e8f8','#fbf0b8']){const colored=await sign({card,sub:'#2b2b2b'});assert.equal(colored.paperWhite,false,card+' → '+colored.ground);}
 const lifecycle=fs.readFileSync(path.join(__dirname,'../frontend/processing-lifecycle.js'),'utf8'),body=lifecycle.slice(lifecycle.indexOf('async function recoverIlluminatedSign('));
 assert.match(body,/const packageGround=sign\.paperWhite\?'#ffffff':sign\.ground;/);
 assert.match(body,/state\.bg=packageGround;/,'fiyat effectiveBackground() üzerinden state.bg ile hesaplanır: beyaz zemin fiyatı');
});

test('net, tek renkli kartvizitte yazı uyarısı çıkmaz (yanlış alarm yok)',async()=>{
 for(const options of [{sub:'#2b2b2b'},{subText:''},{card:'#ffffff',sub:'#2b2b2b'},{card:'#d8e8f8',sub:'#2b2b2b'}]){
  const result=await sign(options);
  assert.equal(result.evidence.textCheck,false,JSON.stringify(options)+' '+JSON.stringify(result.evidence));
  assert.ok(result.evidence.edgeWidth<2.5,'net kenar: '+result.evidence.edgeWidth);
 }
});

test('ikinci renkteki alt yazı sonuçta yoksa satır olarak bulunur; bulanık fotoğraf işaretlenir',async()=>{
 const crisp=await sign({});
 assert.equal(crisp.evidence.blurry,false);
 assert.ok(crisp.evidence.lostLine,'net fotoğrafta bile tek mürekkep katmanına alınamayan alt yazı');
 const [, top,, bottom]=crisp.evidence.lostLine.box,h=crisp.canvas.height;
 assert.ok(top>h*.5&&bottom<h*.85,'kaybolan satır alt yazı hizasında: '+crisp.evidence.lostLine.box+' / '+h);
 assert.equal(crisp.evidence.textCheck,true);
 for(const options of [{blur:3},{sub:'#2b2b2b',blur:3},{subText:'',blur:3}]){
  const blurred=await sign(options);
  assert.equal(blurred.evidence.blurry,true,JSON.stringify(options)+' '+JSON.stringify(blurred.evidence));
  assert.equal(blurred.evidence.textCheck,true);
 }
});

test('uyarı mevcut WhatsApp yolunu kullanır ve her yeni yüklemede sıfırlanır',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../frontend/app.js'),'utf8'),lifecycle=fs.readFileSync(path.join(__dirname,'../frontend/processing-lifecycle.js'),'utf8');
 assert.ok(app.includes("'Yazıların tamamı görünüyor mu? Eksik varsa net dosyayı WhatsApp’tan gönderin.'"));
 assert.match(app,/photoTextCheckSend\.onclick=\(\)=>document\.getElementById\('contactWhatsApp'\)\?\.click\(\);/);
 assert.match(app,/photoTextCheck\.hidden=!textCheck;/);
 assert.match(lifecycle,/state\.photoTextCheck=sign\.evidence\?\.textCheck\?/);
 const route=lifecycle.slice(lifecycle.indexOf('async function routeUploadedFile('));
 assert.ok(route.indexOf('state.photoTextCheck=null;')>0&&route.indexOf('state.photoTextCheck=null;')<route.indexOf('processingSession.begin('),'yeni yüklemede eski uyarı kalmaz');
 for(const lang of ['en','de','fr','es','ru','ro','ar','el','bg','it']){
  const dict=fs.readFileSync(path.join(__dirname,`../frontend/i18n/${lang}.js`),'utf8');
  for(const key of ['Yazıların tamamı görünüyor mu? Eksik varsa net dosyayı WhatsApp’tan gönderin.','Net dosyayı WhatsApp’tan gönder','Fotoğraftaki kâğıt rengi beyaz ambalaj olarak alındı. İsterseniz rengini değiştirebilirsiniz.'])assert.ok(dict.includes(JSON.stringify(key).slice(1,-1))||dict.includes(key),lang+': '+key);
 }
});

// Ton geçişli tabelada (bir yanı koyu, bir yanı açık) zemin bulucu tabelanın yalnız bir bölümünü alır; harfler kesilir ya da kaybolur.
test('ton geçişli tabelada kesilen ya da kaybolan harf işaretlenir; düz tabelada işaretlenmez',async()=>{
 const run=async(ground,tone,angle)=>{
  const c=createCanvas(1200,900),g=c.getContext('2d');g.fillStyle='#a08f7c';g.fillRect(0,0,1200,900);g.translate(600,430);g.rotate(angle*Math.PI/180);
  g.fillStyle=ground;g.fillRect(-380,-120,760,240);const l=g.createLinearGradient(-380,0,380,0);l.addColorStop(0,`rgba(0,0,0,${tone})`);l.addColorStop(1,`rgba(255,255,255,${tone*.3})`);g.fillStyle=l;g.fillRect(-380,-120,760,240);
  g.fillStyle='#ffffff';g.font='bold 104px "TestCard"';g.textAlign='center';g.textBaseline='middle';g.fillText('SALON',0,0);
  global.document={createElement:()=>createCanvas(1,1)};try{return IS.prepare(await loadImage(c.toBuffer('image/jpeg',88)),make,PR,{});}finally{delete global.document;}
 };
 for(const angle of [0,-8,6])for(const ground of ['#8a1522','#17624a']){const flat=await run(ground,0,angle);assert.ok(flat?.canvas);assert.equal(flat.cutLetters,false,ground+' düz '+angle);}
 // [zemin, ton, eğim, beklenen]: hafif geçişte harfler tam çıkabilir; ince çizgi eksiği de, kaybolan harf de işaretlenir.
 for(const [ground,tone,angle,cut] of [['#8a1522',.25,0,false],['#8a1522',.25,-8,true],['#8a1522',.35,0,true],['#8a1522',.35,-8,true],['#17624a',.35,0,true],['#17624a',.35,6,true]]){
  const toned=await run(ground,tone,angle);assert.ok(toned?.canvas);assert.equal(toned.cutLetters,cut,[ground,tone,angle].join(' '));
 }
 // Koyu gölgeli açık kartvizitte gölge "kayıp harf" sanılmaz.
 for(const options of [{},{card:'#ffffff'},{card:'#d8e8f8',ink:'#1a1a1a',sub:'#1a1a1a'},{ink:'#1a1a1a',sub:'#1a1a1a'}])assert.equal((await sign(options)).cutLetters,false,JSON.stringify(options));
 // İşaretlenen sonuç ambalaja konmaz: logo dosyası oluşturulmadan önce çerçeve ekranına geçilir.
 const life=fs.readFileSync(path.join(__dirname,'../frontend/processing-lifecycle.js'),'utf8'),body=life.slice(life.indexOf('async function recoverIlluminatedSign('));
 const claim=body.indexOf('if(sign?.cutLetters&&globalThis.PackagePhotoUI?.claimPhoto?.(file))return true;');assert.ok(claim>0&&claim<body.indexOf("'tabela-baski-katmani.png'"));
});
