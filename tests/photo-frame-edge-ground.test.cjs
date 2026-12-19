'use strict';
// Kurul 17.12.2026 madde 11 (fotoğraf çerçevesi): sıkı çerçevede kenara giren kraft yüzey şeridi açık etikete göre
// koyu görünür; mürekkep sayılırsa logo siyah kutu içinde çıkar. Zemin renk kümesine yakın renksiz piksel zemindir.
// Ayrıca onaylanan kesit 'logo' kipinde işlenir; ışıklı tabela kurtarmasına gönderilip yazısı silinmemelidir.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {createCanvas}=require('@napi-rs/canvas');
const SEP=require('../frontend/photo-ink-separation.js');

function scene(){
 const w=672,h=288,c=createCanvas(w,h),g=c.getContext('2d');
 g.fillStyle='rgb(195,170,130)';g.fillRect(0,0,w,h);
 g.save();g.translate(w/2,h/2);g.rotate(-4*Math.PI/180);g.fillStyle='#fff';g.fillRect(-300,-115,600,230);
 g.fillStyle='rgb(30,70,140)';g.font='bold 90px sans-serif';g.fillText('ACME',-250,40);
 g.fillStyle='rgb(230,20,30)';g.beginPath();g.arc(190,0,55,0,7);g.fill();g.restore();
 // Kamera gürültüsü: kraftın bir kısmı renk eşiğinin altına düşer.
 const d=g.getImageData(0,0,w,h);let s=11;const r=()=>((s=(s*1103515245+12345)>>>0)/4294967296);
 for(let p=0;p<w*h;p++){const n=(r()-.5)*40,k=(r()-.5)*30;for(let i=0;i<3;i++)d.data[4*p+i]=Math.max(0,Math.min(255,d.data[4*p+i]+n+(i===2?k:-k/2)));}
 return {data:d.data,w,h};
}

test('sıkı çerçevede kenardaki kraft şerit koyu mürekkep sayılmaz (siyah kutu çıkmaz)',()=>{
 const {data,w,h}=scene(),res=SEP.separate(data,w,h);
 assert.equal(res.ok,true);
 assert.ok(!res.inks.includes('#191919'),'koyu mürekkep yok: '+res.inks.join(','));
 assert.equal(res.inks.length,2,res.inks.join(','));
});

test('onaylanan kesit (logo kipi) ışıklı tabela kurtarmasına gönderilmez',()=>{
 const src=fs.readFileSync(path.join(__dirname,'../frontend/processing-lifecycle.js'),'utf8');
 const call=src.indexOf('recovered=await recoverIlluminatedSign(');assert.ok(call>0);
 const guard=src.slice(src.lastIndexOf('if(',call),call);
 assert.match(guard,/\['auto','photo'\]\.includes\(mode\)/);assert.doesNotMatch(guard,/'logo'/);
});
