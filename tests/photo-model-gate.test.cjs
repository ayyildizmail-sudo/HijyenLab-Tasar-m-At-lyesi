'use strict';
// Y8: ~25 MB yerel model indirmeden önce sorulur; hücresel/kayıtlı veri bağlantısında varsayılan "Atla".
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const gate=require('../frontend/photo-model-gate.js');
test('cellular or save-data connections default to skip; others (or unknown) default to download',()=>{
 assert.equal(gate.defaultChoice({connection:{type:'cellular'}}),'skip');
 assert.equal(gate.defaultChoice({connection:{saveData:true,type:'wifi'}}),'skip');
 assert.equal(gate.defaultChoice({webkitConnection:{saveData:true}}),'skip');
 for(const nav of [{connection:{type:'wifi',saveData:false}},{connection:{effectiveType:'4g'}},{},null,undefined])assert.equal(gate.defaultChoice(nav),'download');
});
test('copy states size, local processing and the single failure message with both exits',()=>{
 assert.equal(gate.MODEL_MB,25);assert.match(gate.COPY.body,/25 MB/);assert.match(gate.COPY.body,/hiçbir yere gönderilmez/);
 assert.equal(gate.COPY.failQuote,'Görsel yüklemeden fiyat al');assert.match(gate.COPY.failWhatsApp,/WhatsApp/);
 assert(!/\{|\}/.test(gate.COPY.whatsappMessage),'kişisel veri ya da dosya adı yer tutucusu yok');
});
test('runtime asks before any model/runtime download; no worker; failure uses contact-help link and Y4 entry',()=>{
 const ui=fs.readFileSync('frontend/product-photo-ui.js','utf8'),src=fs.readFileSync('frontend/photo-model-gate.js','utf8');
 const rt=ui.slice(ui.indexOf('function runtime(){'));
 assert(rt.indexOf('gate.consent()')>0&&rt.indexOf('gate.consent()')<rt.indexOf('loadScript('),'izin, ort betiği yüklenmeden önce');
 assert(ui.includes('HijyenLabModelGate?.showFailure(file)'));
 assert(!/new\s+(Shared)?Worker\s*\(/.test(src+ui),'web worker eklenmez');
 assert(src.includes('help.messageLink(COPY.whatsappMessage)'));assert(src.includes("getElementById('personaNoLogo')"));
 assert(!/fetch\(|XMLHttpRequest|localStorage|\.value\b/.test(src),'ağ isteği, kalıcı depolama veya form alanı okuma yok');
 const html=fs.readFileSync('frontend/index.html','utf8');assert(html.indexOf('photo-model-gate.js')>0&&html.indexOf('photo-model-gate.js')<html.indexOf('product-photo-ui.js'));
});
