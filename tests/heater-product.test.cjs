// Isıtıcı dolap BM41 ayrı ürün (11 Aralık 2026 kararı): logo gerekmez, TR fiyatlı, yurt dışı fiyatsız, sunucuya gönderim yok.
'use strict';
const assert=require('assert/strict'),fs=require('fs');
const H=require('../frontend/heater-product.js'),E=require('../frontend/atolye-events.js'),O=require('../frontend/heater-offer.js');
const js=fs.readFileSync('frontend/heater-product.js','utf8'),html=fs.readFileSync('frontend/index.html','utf8'),css=fs.readFileSync('frontend/heater-product.css','utf8');
// Site sahibi kararı (11 Aralık 2026): 360 $ + KDV; havluyla %10 indirim 324 $; kargo adet başına 350 TL + KDV (indirimsiz); en çok 20.
assert.equal(H.UNIT_USD,360);assert.equal(H.TOWEL_USD,324);assert.equal(H.UNIT_USD,O.OFFER.listUsd);assert.equal(H.TOWEL_USD,O.OFFER.towelUsd);assert.equal(Math.round(H.UNIT_USD*.9),H.TOWEL_USD);assert.equal(H.FREIGHT_TL,350);assert.equal(H.MAX_QUANTITY,O.MAX_QUANTITY);assert.match(O.OFFER.priceLine,/324 \$ \+ KDV.*350 TL \+ KDV/);assert.match(O.requestLine('BM12'),/^$/);
assert.deepEqual([...H.SPECS],[...O.OFFER.specs]);assert.equal(H.MODEL,O.OFFER.model);
assert.deepEqual(H.totals(3),{quantity:3,usd:1080,freightTl:1050});
for(const [i,o] of [[0,1],[-4,1],[21,20],['7',7],['x',1],[2.6,3]])assert.equal(H.clampQuantity(i),o);
// ?urun=BM41 büyük/küçük harf duyarsız; başka ürün açmaz.
assert.ok(H.idFromQuery('?urun=bm41'));assert.ok(H.idFromQuery('?lang=en&urun=BM41'));assert.ok(!H.idFromQuery('?urun=BM12'));assert.ok(!H.idFromQuery(''));
// Mesajlar: TR fiyatlı, yurt dışı fiyatsız; boş alan eklenmez, satır kırma temizlenir.
const tr=H.turkishMessage(2,{company:'A\nB',name:'',phone:'0555'});
assert.match(tr,/Adet: 2/);assert.match(tr,/720 \$ \+ KDV/);assert.match(tr,/324 \$ \+ KDV \(%10 indirim\)/);assert.match(tr,/Kargo: 700 TL \+ KDV/);assert.match(tr,/İşletme: A B/);assert.doesNotMatch(tr,/İlgili kişi/);
const fr=H.foreignMessage(4,{company:'Co',country:'',email:'a@b.c'});
assert.doesNotMatch(fr,/USD|\$|TL|KDV/);assert.match(fr,/Adet: 4/);assert.match(fr,/E-posta: a@b.c/);assert.doesNotMatch(fr,/Ülke/);
// 27 Aralık 2026: havlu teklifiyle aynı kural; güncel kur, tam liraya yukarı yuvarlama, kargolu TL toplam.
const fx={rate:51.5492,rateDate:'2026-12-25',unitKurus:O.unitKurus},p=H.priceTexts(2,fx);
assert.deepEqual([p.unit,p.towel,p.goods,p.freight,p.total],['18.558 TL','16.702 TL','37.116 TL + KDV','700 TL + KDV','37.816 TL + KDV']);assert.match(p.note,/360 \$ × TCMB döviz satış 51,5492 TL \(2026-12-25\)/);
const live=H.turkishMessage(2,{},fx);assert.match(live,/Ön fiyat: 37\.116 TL \+ KDV \(2 × 18\.558 TL\)/);assert.match(live,/Toplam: 37\.816 TL \+ KDV/);
assert.equal(H.priceTexts(1).total,'360 $ + 350 TL + KDV');assert.match(H.priceTexts(1).note,/güncel kur alınamadı/);assert.doesNotMatch(js,/sipariş günü TCMB/);
// Ana site: BM41 komutu geçerli, ısıtıcı ekranını açar; ürün olayı BM41 taşıyabilir.
assert.equal(E.siteCommand({type:'hl_site',komut:'urun',urun:'bm41'}),'BM41');
assert.equal(E.payload('hl_atolye_urun',{hl_urun:'BM41'},'tr').params.hl_urun,'BM41');
assert.match(fs.readFileSync('frontend/atolye-events.js','utf8'),/if \(id === 'BM41'\) \{ if \(!root\.HijyenLabHeaterProduct\) throw Error\('hazır değil'\); return root\.HijyenLabHeaterProduct\.open\(\); \}/);
// Sunucuya istek yok, depolama yok; yurt dışında fiyat öğesi oluşturulmaz.
assert.doesNotMatch(js,/fetch\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/);
assert.match(js,/foreign \? null : unitOut/);assert.match(js,/if \(foreign \|\| rate\(\)/,'yurt dışında kur istenmez');
assert.match(js,/foreign \? el\('strong', \{\}, 'Havluyla birlikte alırsanız ısıtıcıda %10 indirim'\) : el\('span', \{ class: 'heaterDealText' \}, el\('small', \{\}, 'Havluyla birlikte'\), towelOut\)/);
// İndirim etiketi; "Logo gerekmez" yazısı kaldırıldı (11 Aralık 2026 kullanıcı isteği).
assert.match(js,/el\('span', \{ class: 'heaterBadge' \}, '%10 İNDİRİM'\)/);assert.doesNotMatch(js,/'Logo gerekmez'|logo gerekmez'/);
assert.match(js,/if \(!foreign\) \{\s*parts\.push\(el\('article', \{ class: 'heaterPriceCard' \}/);
// Başka ürün seçilince ekran kapanır; havlu tasarımına geçerken ısıtıcı adedi havlu teklifine taşınır.
assert.match(js,/root\.selectProduct = function \(id\) \{ if \(id === ID\) return open\(\); close\(\);/);
assert.match(js,/HijyenLabHeaterOffer\?\.setRequested\(quantity\)/);
// Yükleme sırası: ürün listesi, ısıtıcı teklifi ve iletişim yardımcısından sonra.
const at=n=>html.indexOf(n);for(const before of ['product-ui.js','heater-offer.js','contact-help.js','foreign-market.js'])assert.ok(at(before)>0&&at(before)<at('heater-product.js'),before);
assert.ok(at('heater-product.css')>0);assert.match(css,/body\.heaterProductOpen main > :not\(header\):not\(#heaterProduct\)/);
// Uzun çeviriler (ör. Rusça) dar telefonda düğmenin dışına taşmaz: yazı ikinci satıra geçer.
assert.match(css,/#heaterProductWhatsapp \{ white-space: normal; \}/);
// Yurt dışında görünen metinlerin 10 dilde çevirisi var.
const langs=['en','de','fr','es','ru','ro','ar','el','bg','it'];
for(const key of ['← Islak havlu ve mendil ürünleri','%10 İNDİRİM','Havluyla birlikte','Islak havlu ısıtıcısı BM41','Islak havlu ısıtıcısı BM41 (RTD-23A)','60–70 ambalajlı ıslak havlu alır, yaklaşık 70–80°C’de sıcak tutar','Islak havlu ısıtıcısı BM41 (RTD-23A):','Görseldeki paketler temsilidir.','Kaç adet?','En çok 20 adet','Isıtıcı adedi','Azalt','Artır','Firma','Ülke','E-posta','Bilgileriniz','Fiyat ve kargo ülkenize göre ekibimizce bildirilir.','E-posta ile teklif iste','WhatsApp ile teklif iste','Isıtıcı teklif talebi','Havluyla birlikte alırsanız ısıtıcıda %10 indirim','Havluyla birlikte 324 $ + KDV (%10 indirim) · Kargo: adet başına 350 TL + KDV','Merhaba, ıslak havlu ısıtıcısı için teklif almak istiyorum.','Ürün:','Adet:','Firma:','Ülke:','E-posta:'])
 for(const l of langs){const d=JSON.parse(fs.readFileSync('i18n-src/'+l+'.json','utf8'));assert.ok(typeof d[key]==='string'&&d[key].trim(),l+': '+key);}
console.log('heater-product: ok');
// Ad ve sıcaklık (site sahibi kararı 11 Aralık 2026): "BM41 (RTD-23A)" ve "yaklaşık 70–80°C"; eski ifadeler kalmaz.
assert.equal(H.NAME,'Islak havlu ısıtıcısı BM41 (RTD-23A)');assert.equal(O.OFFER.name,'BM41 (RTD-23A)');
assert.match(H.turkishMessage(1),/Ürün: Islak havlu ısıtıcısı BM41 \(RTD-23A\)/);
for(const f of ['heater-product.js','heater-offer.js','foreign-market.js','admin-panel.js']){const t=fs.readFileSync('frontend/'+f,'utf8');assert.doesNotMatch(t,/sürekli yaklaşık 80°C|dolap RTD-23A|adet RTD-23A/,f);}
