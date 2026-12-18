// Pantone önerisi CIEDE2000 ile sıralanır (10 Aralık 2026 kararı). Değerler Sharma, Wu ve Dalal (2005) test verisinden.
'use strict';
const assert=require('assert/strict'),fs=require('fs');
const P=require('../frontend/pantone.js');
const pairs=[
  [[50,2.6772,-79.7751],[50,0,-82.7485],2.0425],[[50,3.1571,-77.2803],[50,0,-82.7485],2.8615],[[50,2.8361,-74.02],[50,0,-82.7485],3.4412],
  [[50,-1.3802,-84.2814],[50,0,-82.7485],1.0],[[50,0,0],[50,-1,2],2.3669],[[50,2.49,-0.001],[50,-2.49,0.0009],7.1792],
  [[50,2.5,0],[73,25,-18],27.1492],[[50,2.5,0],[50,3.1736,0.5854],1.0],[[60.2574,-34.0099,36.2677],[60.4626,-34.1751,39.4387],1.2644],
  [[63.0109,-31.0961,-5.8663],[62.8187,-29.7946,-4.0864],1.263],[[35.0831,-44.1164,3.7933],[35.0232,-40.0716,1.5901],1.8645],
  [[22.7233,20.0904,-46.694],[23.0331,14.973,-42.5619],2.0373],[[90.9257,-0.5406,-0.9208],[88.6381,-0.8985,-0.7239],1.5381],
  [[2.0776,0.0795,-1.135],[0.9033,-0.0636,-0.5514],0.9082]];
for(const [a,b,expected] of pairs){
  assert.ok(Math.abs(P.deltaE2000(a,b)-expected)<1e-4,`ΔE2000 ${JSON.stringify(a)} ${JSON.stringify(b)} → ${P.deltaE2000(a,b)} (beklenen ${expected})`);
  assert.ok(Math.abs(P.deltaE2000(b,a)-expected)<1e-4,'simetrik olmalı');
}
assert.equal(P.deltaE2000([40,10,-20],[40,10,-20]),0);
// Öneri sıralaması yeni ölçüyü kullanır; ΔE76 başka bir aday seçse bile ΔE2000'e göre en yakın gelir.
const catalog=[{code:'A',rgb:[25,25,150]},{code:'B',rgb:[40,0,160]},{code:'C',rgb:[0,60,190]}],target=[60,20,140];
const best=P.suggest(target,catalog,3),lab=P.rgbToLab(target);
const by2000=[...catalog].sort((x,y)=>P.deltaE2000(lab,P.rgbToLab(x.rgb))-P.deltaE2000(lab,P.rgbToLab(y.rgb)));
assert.deepEqual(best.map(c=>c.code),by2000.map(c=>c.code));
assert.equal(best[0].code,'B','ΔE2000 B seçer');assert.ok(P.deltaE76(lab,P.rgbToLab([25,25,150]))<P.deltaE76(lab,P.rgbToLab([40,0,160])),'eski ΔE76 A seçerdi');
assert.ok(Math.abs(best[0].distance-P.deltaE2000(lab,P.rgbToLab(best[0].rgb)))<1e-9);
// "Yakınlık zayıf" eşiği yeni ölçeğe göre.
const app=fs.readFileSync('frontend/app.js','utf8'),html=fs.readFileSync('frontend/index.html','utf8');
assert.ok(app.includes("if(matches[0].distance>6)desc.textContent+=' — yakınlık zayıf"));
// Madde 9 (18.12.2026): hesap ΔE2000 kalır ama müşteriye teknik sayı ve ΔE yazısı gösterilmez.
assert.ok(!html.includes('ΔE')&&html.includes('Ekrandaki renge en yakın Pantone adaylarıdır'));assert.ok(!app.includes("' (ΔE '"),'aday satırında ΔE sayısı yok');
console.log('PASS CIEDE2000: Sharma çiftleri ve simetri; öneri sıralaması ΔE2000; zayıf eşik 6; arayüz ΔE sayısı göstermez.');
