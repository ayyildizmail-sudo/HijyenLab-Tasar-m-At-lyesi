// Fotoğrafta logonun yerini seçme ekranı (11 Aralık 2026 kararı): tek giriş, ekibe yönlendirme, köşeli teknik düzenleyici kapalı.
'use strict';
const assert=require('assert/strict'),fs=require('fs');
const ui=fs.readFileSync('frontend/package-photo-ui.js','utf8'),app=fs.readFileSync('frontend/app.js','utf8'),html=fs.readFileSync('frontend/index.html','utf8');
const region=fs.readFileSync('frontend/brand-region-ui.js','utf8');
// "Logo mu / ürün fotoğrafı mı" ayrımı müşteriye sorulmaz; yerine tek düğme.
assert.doesNotMatch(app,/\['Bu bir logo','logo'\],\['Bu bir ürün fotoğrafı','photo'\]/);
assert.match(app,/b\.id='framePackagePhoto'.*Fotoğrafta logonun yerini seçin.*PackagePhotoUI\?\.open\(\)/);
// Teknik köşe düzenleyicisi müşteriye kapalı kalır.
assert.match(region,/function technicalRegionEnabled\(\)\{return false;/);
// Yerleştirilemedi ekranında aynı giriş; temiz ayrılamazsa WhatsApp ile ekibe.
assert.match(ui,/id = 'recoveryFrame'/);
assert.match(ui,/if \(!r\.ok\) \{ showTeam\(\); return; \}/);
assert.match(ui,/help\.messageLink\(TEAM_MESSAGE\)/);
// Sonuç onay ister ve işlem kaydına kullanıcı seçimi olarak yazılır.
assert.match(ui,/extractionApprovalRequired: true/);
assert.match(ui,/stageProcessingResult\('package-photo-frame'/);
// Kamera fotoğrafında kendiliğinden açılır; özel işlenmiş sonuçlarda (tabela vb.) açılmaz.
assert.match(ui,/PP\.cameraPhoto\(/);
assert.match(ui,/return !!state\.logo && !state\.photoLayout && method === 'native-logo';/);
// Açıkken model izni ve eski hata kartı ekranı örtmez.
assert.match(fs.readFileSync('frontend/package-photo.css','utf8'),/body\.photoFrameOpen #modelConsent/);
// Görsel bu cihazda kalır.
assert.doesNotMatch(ui,/fetch\(|XMLHttpRequest|sendBeacon/);
// Yükleme sırası: ayırma çekirdeği → arayüz (rota sarmalayıcıları sonra yüklenir).
const at=s=>html.indexOf(s);
assert.ok(at('package-photo.js?v=')>0&&at('package-photo-ui.js?v=')>at('processing-lifecycle.js?v=')&&at('package-photo-ui.js?v=')>at('reference-recovery.js?v=')&&at('package-photo-ui.js?v=')>at('logo-design-ui.js?v='));
// Metinler sözlükte.
const extra=JSON.parse(fs.readFileSync('i18n-src/extra.json','utf8')),src=JSON.parse(fs.readFileSync('i18n-src/source.json','utf8'));
const strings=new Set();
for(const m of ui.matchAll(/\bt\('([^']+)'\)/g))strings.add(m[1]);
for(const m of ui.matchAll(/t\(rect \? '([^']+)' : '([^']+)'\)|t\(options\.auto \? '([^']+)' : '([^']+)'\)/g))for(const s of m.slice(1))if(s)strings.add(s);
const markup=ui.slice(ui.indexOf('panel.innerHTML'),ui.indexOf('const design ='));
for(const m of markup.matchAll(/>([^<>{}']{4,})</g))strings.add(m[1]);
for(const m of markup.matchAll(/(?:alt|aria-label)="([^"]+)"/g))strings.add(m[1]);
strings.add('Fotoğrafta logonun yerini seçin');strings.add('Logo doğru görünmüyor mu?');
strings.add(/TEAM_MESSAGE = '([^']+)'/.exec(ui)[1]);
assert.ok(strings.size>=20,'metin sayısı '+strings.size);
for(const s of strings)assert.ok(s in extra||s in src,'çevirisi eksik: '+s);
console.log('package-photo-ui: tamam');
