// Fotoğrafta logonun çerçevelenmesi (11 Aralık 2026; 14 Aralık 2026'da yenilendi):
// fotoğrafta logonun yeri tahmin edilmez, müşteri çerçeveyi kendisi koyar; ayrılan logo onaylanınca temiz logo yolundan gider.
'use strict';
const assert = require('assert/strict'), fs = require('fs');
const read = f => fs.readFileSync(f, 'utf8');
const ui = read('frontend/package-photo-ui.js'), app = read('frontend/app.js'), html = read('frontend/index.html'), css = read('frontend/package-photo.css');
const sep = read('frontend/photo-ink-separation.js'), frame = read('frontend/photo-frame.js');
const region = read('frontend/brand-region-ui.js'), product = read('frontend/product-photo-ui.js'), sign = read('frontend/sign-lettering-ui.js');

// Tasarım adımındaki tek giriş ve "yerleştirilemedi" ekranındaki giriş korunur; teknik köşe düzenleyicisi kapalı kalır.
assert.match(app, /b\.id='framePackagePhoto'.*Fotoğrafta logonun yerini seçin.*PackagePhotoUI\?\.open\(\)/);
assert.match(region, /function technicalRegionEnabled\(\)\{return false;/);
assert.match(ui, /id = 'recoveryFrame'/);

// Ekran: başlık, yönerge, 4 köşe tutamacı (erişilebilir ad + klavye), karartılmış dış alan, döndür, devam, tasarımcı bağlantısı.
assert.match(ui, /<h1>Logonuz bu çerçevenin içinde mi\?<\/h1>/);
assert.match(ui, /Köşeleri sürükleyerek çerçeveyi yalnız logonuzun etrafına getirin\. Adres, telefon gibi yazıları dışarıda bırakın\./);
for (const c of ['nw', 'ne', 'sw', 'se']) assert.match(ui, new RegExp("\\['" + c + "', '[^']+'\\]"));
assert.match(ui, /class="photoFrameHandle" data-corner="/);
assert.match(ui, /el\.addEventListener\('keydown'/);
assert.match(ui, /box\.addEventListener\('keydown'/);
assert.match(ui, /addEventListener\('pointerdown'/);          // fare + dokunma (Pointer Events)
assert.match(css, /\.photoFrameHandle\{[^}]*width:44px;height:44px/); // dokunma hedefi en az 44 px
// Dokunmada yalnız köşeler çerçeveyi değiştirir; fotoğrafın kalanı sayfayı kaydırır (fare davranışı aynı).
assert.match(css, /\.photoFrameHandle\{[^}]*touch-action:none/);
for (const el of ['\\.photoFrameStage', '#photoFrameCanvas', '\\.photoFrameBox']) assert.match(css, new RegExp(el + '\\{[^}]*touch-action:pan-x pan-y pinch-zoom'));
assert.match(ui, /const swipe = e => e\.pointerType !== 'mouse';/);
assert.match(ui, /box\.addEventListener\('pointerdown', e => \{ if \([^)]*swipe\(e\)\) return;/); assert.match(ui, /canvas\.addEventListener\('pointerdown', e => \{ if \([^)]*swipe\(e\)\) return;/);
assert.match(ui, /rgba\(8,16,48,\.55\)/);                       // çerçeve dışı karartılır
assert.match(ui, /id="photoFrameRotate"[^>]*>↻ Döndür</);
assert.match(ui, /id="photoFrameContinue"[^>]*>Evet, devam et</);
assert.match(ui, />Fotoğraf net değil — tasarımcımız hazırlasın</);
assert.match(ui, /help\.messageLink\(t\(TEAM_MESSAGE\)\)/);
// Başlangıç çerçevesi: bulunan paketteki logonun çevresi, paket bulunamazsa ortada %60; müşteri her zaman onaylar.
assert.match(ui, /rect = \{ \.\.\.\(options\.rect \|\| pack\?\.rect \|\| DEFAULT_RECT\) \}/);

// Ayırma: yalnız renk ayrımı (PhotoInkSeparation); yazı tanıma/yeniden çizim ve eski tahmin yolu kullanılmaz.
assert.match(ui, /root\.PhotoInkSeparation\.separate\(image\.data/); assert.match(ui, /new root\.Worker\('photo-ink-worker\.js'\)/); assert.match(ui, /SEPARATE_LIMIT_MS = 5000/);
const code = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
assert.ok(!/PP\.extract\(|TextRedraw|ProductPhoto\.extract|recogni[sz]e|\bocr\b/i.test(code(ui)), 'arayüz yazı tanıma/eski tahmin kullanmamalı');
assert.ok(!/TextRedraw|recogni[sz]e|\bocr\b|onnx|tesseract|ort\./i.test(code(sep) + code(frame)), 'ayırma çekirdeği model/OCR kullanmamalı');
// Güvenilmez sonuç: fiyat yok, tasarımcıya yönlendirme; güvenilir sonuç önce "Logonuz böyle mi görünüyor?" ile onaylanır.
assert.match(ui, /if \(!r\.ok \|\| !r\.reliable\) \{[^}]*view\('team'\)/);
assert.match(ui, /<h1>Logonuz böyle mi görünüyor\?<\/h1>/);
assert.match(ui, /id="photoFrameApply"[^>]*>Evet</);
assert.match(ui, /id="photoFrameAdjust"[^>]*>Çerçeveyi düzelt</);
// Yan çıkan logo aynı ekranda çevrilir; logo yeniden ayrılmaz.
assert.match(ui, /id="photoFrameTurn"[^>]*>↻ Döndür</);
{ const turn = ui.slice(ui.indexOf("$('photoFrameTurn').addEventListener"), ui.indexOf('// Ayırma, eğik')); assert.match(turn, /turned\(result\.cut\)/); assert.match(turn, /source = turned\(source\)/); assert.doesNotMatch(turn, /separate\(/); }
// Onaylanan logo temiz logo dosyası gibi olağan yoldan gider (baskı rengi sayımı, ambalaj, fiyat).
assert.match(ui, /await routeUploadedFile\(chosen\.file, 'logo'\)/);

// Fotoğraf ayrımı: kamera EXIF'i olan JPEG doğrudan; diğerleri uygulamanın kendi fotoğraf kararıyla (routeImageCandidate).
assert.match(ui, /PP\.cameraPhoto\(/);
// Çekim tarihi taşıyan beyaz zeminli hazır logo çerçeveye gitmez; küçük kesit ayrılmadan önce büyütülür.
assert.match(ui, /if \(camera\) camera = !\(await savedLogoFile\(file\)\);/);
assert.match(ui, /side > 1200 \? 1200 \/ side : Math\.min\(4, Math\.max\(1, 900 \/ side\)\)/);
assert.match(app, /const ingressMode=mode;/);
assert.match(app, /if\(mode==='photo'&&!textureOnlyProposal\)\{photoSourceFiles\.add\(file\);[\s\S]{0,200}if\(ingressMode==='auto'&&globalThis\.PackagePhotoUI\?\.claimPhoto\?\.\(file\)\)return;\}/);
// Çerçeveye alınan fotoğrafta eski tahmin/yazı okuma yolları çalışmaz.
for (const src of [product, sign]) assert.match(src, /return root\.PackagePhotoUI\?\.owns\?\.\(f\)\?null:f;/);

// Açıkken eski hata kartı ekranı örtmez.
assert.match(css, /body\.photoFrameOpen #photoFailure/);
// Görsel bu cihazda kalır.
for (const src of [ui, sep, frame]) assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|importScripts/.test(src), 'ağ çağrısı olmamalı');

// Yükleme sırası: çekirdekler → arayüz (rota sarmalayıcıları sonra yüklenir).
const at = s => html.indexOf(s);
assert.ok(at('package-photo.js?v=') > 0 && at('photo-frame.js?v=') > 0 && at('photo-ink-separation.js?v=') > 0);
assert.ok(at('package-photo-ui.js?v=') > at('photo-frame.js?v=') && at('package-photo-ui.js?v=') > at('photo-ink-separation.js?v='));
assert.ok(at('package-photo-ui.js?v=') > at('processing-lifecycle.js?v=') && at('package-photo-ui.js?v=') > at('reference-recovery.js?v=') && at('package-photo-ui.js?v=') > at('logo-design-ui.js?v='));

// Metinler sözlükte (10 dil).
const extra = JSON.parse(read('i18n-src/extra.json')), src = JSON.parse(read('i18n-src/source.json'));
const strings = new Set();
for (const m of ui.matchAll(/\bt\('([^']{3,})'\)/g)) strings.add(m[1]);
const markup = ui.slice(ui.indexOf('panel.innerHTML'), ui.indexOf('const design ='));
for (const m of markup.matchAll(/>([^<>{}']{4,})</g)) strings.add(m[1]);
for (const m of markup.matchAll(/(?:alt|aria-label)="([^"]+)"/g)) if (!m[1].includes("' + ")) strings.add(m[1]);
for (const m of ui.matchAll(/\['(?:nw|ne|sw|se)', '([^']+)'\]/g)) strings.add(m[1]);
strings.add('Fotoğrafta logonun yerini seçin'); strings.add('Logo doğru görünmüyor mu?');
strings.add(/TEAM_MESSAGE = '([^']+)'/.exec(ui)[1]);
assert.ok(strings.size >= 20, 'metin sayısı ' + strings.size);
for (const s of strings) {
  assert.ok(s in extra || s in src, 'çevirisi eksik: ' + s);
  if (s in extra) assert.equal(extra[s].length, 10, 'dil sayısı: ' + s);
}
console.log('package-photo-ui: tamam (' + strings.size + ' metin)');
// Çerçevenin kaynağı yalnız müşterinin yüklemesi: uygulamanın 'logo' kipinde yeniden yönlendirdiği ara görseller onun yerine geçmez.
assert.match(ui, /if \(mode === 'auto' \|\| mode === 'photo'\) photoFile = raster\(file\) \? file : null;/);
assert.doesNotMatch(ui, /\n\s*photoFile = raster\(file\) \? file : null;/);
