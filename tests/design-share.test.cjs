// Tasarımı indirme ve ekiple paylaşma (10 Aralık 2026 kararı): sunucuya yükleme yok, PDF yerelde üretilir.
'use strict';
const assert=require('assert/strict'),fs=require('fs');
const share=require('../frontend/design-share.js');
const events=require('../frontend/atolye-events.js');
// 1) PDF yapısı: başlık, sonlandırıcı ve xref ofsetleri gerçek nesne konumlarını göstermeli.
const jpeg=Uint8Array.from([0xFF,0xD8,0xFF,0xE0,1,2,3,4,0xFF,0xD9]);
const pdf=share.buildPdf(jpeg,1600,1100),text=Buffer.from(pdf).toString('latin1');
assert.ok(text.startsWith('%PDF-1.4\n'),'PDF başlığı');assert.ok(text.endsWith('%%EOF\n'),'PDF sonu');
const startxref=+/startxref\n(\d+)\n%%EOF\n$/.exec(text)[1];
assert.equal(text.slice(startxref,startxref+4),'xref','startxref xref tablosunu göstermeli');
const rows=text.slice(startxref).split('\n').slice(3,8);
rows.forEach((row,i)=>{const off=+row.slice(0,10);assert.equal(text.slice(off,off+`${i+1} 0 obj`.length),`${i+1} 0 obj`,`nesne ${i+1} ofseti`);});
assert.ok(text.includes('/Filter /DCTDecode /Length 10 >>'),'JPEG uzunluğu');
assert.ok(Buffer.from(pdf).includes(Buffer.from(jpeg)),'JPEG baytları değişmeden gömülür');
const content=/stream\n(q [^\n]+ Q)\nendstream/.exec(text)[1],len=+/<< \/Length (\d+) >>\nstream\nq /.exec(text)[1];
assert.equal(len,content.length,'içerik akışı uzunluğu');
const [,w,,,h,x,y]=content.split(' ').map(Number);
assert.ok(w<=842-56+0.01&&h<=595-56+0.01,'görsel kenar boşluğuna sığar');
assert.ok(Math.abs(x*2+w-842)<0.02&&Math.abs(y*2+h-595)<0.02,'görsel ortalanır');
assert.ok(Math.abs(w/h-1600/1100)<0.001,'en-boy oranı korunur');
// 2) Veri URL'si yalnız yerel PNG/JPEG kabul eder.
const png=share.dataUrlBytes('data:image/png;base64,'+Buffer.from('abc').toString('base64'));
assert.equal(png.type,'image/png');assert.deepEqual([...png.bytes],[97,98,99]);
for(const bad of ['https://x/y.png','data:image/svg+xml;base64,PHN2Zz4=','data:text/html;base64,PGI+','',null])assert.throws(()=>share.dataUrlBytes(bad),/Geçerli yerel görsel/);
// 3) Bağlantılar: mesaj kodlanır, tasarım bağlantıya girmez, ürün kodu doğrulanır.
assert.equal(share.whatsappUrl('a & b?'),'https://wa.me/?text=a%20%26%20b%3F');
assert.equal(share.mailtoUrl('Ş k','x&y'),'mailto:?subject=%C5%9E%20k&body=x%26y');
const target=l=>l==='tr'?'https://www.hijyenlab.com/':`https://www.hijyenlab.com/${l}/`;
assert.equal(share.atelierLink('tr','BM15',target),'https://www.hijyenlab.com/?urun=BM15#hl-atolye-uygulama');
assert.equal(share.atelierLink('de','OSHIBORI',target),'https://www.hijyenlab.com/de/?urun=OSHIBORI#hl-atolye-uygulama');
assert.equal(share.atelierLink('tr','<script>',target),'https://www.hijyenlab.com/?urun=BM12#hl-atolye-uygulama','geçersiz kod varsayılana döner');
assert.equal(share.atelierLink('tr','BM11'),'https://www.hijyenlab.com/?urun=BM11#hl-atolye-uygulama');
// Kurul 51 (24.12.2026): bağlantıda sabit kaynak kodu; dosyaların alt şeridinde logo ve web adresi; mesajda atölye bağlantısı.
assert.equal(share.atelierLink('tr','BM15',target,'whatsapp'),'https://www.hijyenlab.com/?urun=BM15&kaynak=PAYLAS-WA#hl-atolye-uygulama');
assert.equal(share.atelierLink('de','BM15',target,'eposta'),'https://www.hijyenlab.com/de/?urun=BM15&kaynak=PAYLAS-EPOSTA#hl-atolye-uygulama');
assert.equal(share.atelierLink('tr','BM15',target,'<x>'),'https://www.hijyenlab.com/?urun=BM15#hl-atolye-uygulama','bilinmeyen yöntem kod eklemez');
{const s=fs.readFileSync('frontend/design-share.js','utf8');assert.ok(s.includes("loadImage('assets/hijyenlab-logo-ekran.png')")&&s.includes("'www.hijyenlab.com'"));assert.ok(s.includes("designImage('image/png')")&&s.includes("'\\n\\n' + link(method)"));assert.doesNotMatch(s,/downloadLocalImage\(root\.imageData\(\)/);}
// 4) Ölçüm olayı: yöntem zorunlu, liste dışı değer gitmez, görsel/veri taşımaz.
assert.ok(events.EVENTS.includes('hl_atolye_paylas'));
assert.deepEqual(events.SHARE_METHODS,['png','pdf','sistem','whatsapp','eposta','baglanti']);
assert.equal(events.payload('hl_atolye_paylas',{hl_yontem:'faks'},'tr'),null,'liste dışı yöntem gönderilmez');
assert.equal(events.payload('hl_atolye_paylas',{},'tr'),null,'yöntem zorunlu');
const p=events.payload('hl_atolye_paylas',{hl_yontem:'pdf',hl_gorsel:'data:image/png;base64,AAA'},'de').params;
assert.deepEqual(p,{hl_dil:'de',hl_yontem:'pdf',hl_icerik:'tasarim'},'görsel olaya girmez');
assert.equal(events.payload('hl_atolye_paylas',{hl_yontem:'whatsapp',hl_icerik:'teklif'},'tr').params.hl_icerik,'teklif');
// 5) Sayfa bağlantısı ve sunucuya yükleme yokluğu.
const html=fs.readFileSync('frontend/index.html','utf8'),src=fs.readFileSync('frontend/design-share.js','utf8');
assert.match(html,/<script src="design-share\.js\?v=[0-9a-f]+" defer><\/script>/);
assert.match(html,/<link rel="stylesheet" href="design-share\.css\?v=[0-9a-f]+">/);
assert.doesNotMatch(src,/fetch\(|XMLHttpRequest|sendBeacon|\/api\//,'paylaşım sunucuya istek atmaz');
// 6) Arayüz metinleri sözlükte (10 dil).
const extra=JSON.parse(fs.readFileSync('i18n-src/extra.json','utf8')),srcDict=JSON.parse(fs.readFileSync('i18n-src/source.json','utf8'));
const strings=[...src.matchAll(/(?:button\(|\bt\(|textContent = )'([^']+)'/g)].map(m=>m[1]).concat([share.PDF_FOOTER]);
assert.ok(strings.length>=15,'metinler bulundu: '+strings.length);
for(const s of strings)assert.ok(s in extra||s in srcDict,'çevirisi eksik: '+s);
for(const s of strings)if(extra[s])assert.equal(extra[s].length,10,'10 dil: '+s);
console.log('design-share: tamam');
