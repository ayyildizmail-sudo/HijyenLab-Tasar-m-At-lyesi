'use strict';
// Uygulamada yapay zekâ/model yoktur (19.12.2026): model dosyası, ONNX çalışma ortamı, yazı tanıma ve indirme izni kaldırıldı.
// Fotoğraftan tasarım hazırlanamazsa tek, tutarlı mesaj kalır: "Görsel yüklemeden fiyat al" + WhatsApp.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const gate=require('../frontend/photo-model-gate.js');
const FE=path.join(__dirname,'../frontend');
test('failure copy keeps both exits and no personal-data placeholder',()=>{
 assert.equal(gate.COPY.failQuote,'Görsel yüklemeden fiyat al');assert.match(gate.COPY.failWhatsApp,/WhatsApp/);
 assert(!/\{|\}/.test(gate.COPY.whatsappMessage),'kişisel veri ya da dosya adı yer tutucusu yok');
 assert.equal(gate.COPY.download,undefined);assert.equal(gate.MODEL_MB,undefined);
});
test('no model, ONNX runtime, text recognition or model download remains in the app',()=>{
 assert(!fs.existsSync(path.join(FE,'models')),'models/ klasörü yok');
 assert(!fs.readdirSync(path.join(FE,'vendor')).some(f=>/onnx/i.test(f)),'ONNX çalışma ortamı yok');
 assert(!fs.existsSync(path.join(FE,'text-redraw.js')));
 const files=fs.readdirSync(FE).filter(f=>f.endsWith('.js')||f.endsWith('.html'));
 for(const f of files){const src=fs.readFileSync(path.join(FE,f),'utf8');
  assert(!/\.onnx\b|InferenceSession|onnxruntime|ppocr|tesseract|tensorflow|\btfjs\b/i.test(src),f+': model/çalışma ortamı izi yok');}
 const ui=fs.readFileSync(path.join(FE,'product-photo-ui.js'),'utf8'),src=fs.readFileSync(path.join(FE,'photo-model-gate.js'),'utf8');
 assert(ui.includes('HijyenLabModelGate?.showFailure(file)'));
 assert(!/new\s+(Shared)?Worker\s*\(/.test(src+ui),'web worker eklenmez');
 assert(src.includes('help.messageLink(COPY.whatsappMessage)'));assert(src.includes("getElementById('personaNoLogo')"));
 assert(!/fetch\(|XMLHttpRequest|localStorage|\.value\b/.test(src),'ağ isteği, kalıcı depolama veya form alanı okuma yok');
 const html=fs.readFileSync(path.join(FE,'index.html'),'utf8');assert(html.indexOf('photo-model-gate.js')>0&&html.indexOf('photo-model-gate.js')<html.indexOf('product-photo-ui.js'));
});
