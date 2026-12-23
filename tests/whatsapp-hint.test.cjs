'use strict';
// Kurul 23: telefonda dosya paylaşımı varsa görsel + mesaj birlikte gider, yoksa sohbet mesaj ve kodla açılır; açıklama hangisiyse onu söyler.
const assert = require('node:assert/strict'), fs = require('node:fs');
const persona = fs.readFileSync('frontend/persona-ux.js', 'utf8');
const hints = ['Teklif görseli ve mesaj birlikte gider: açılan listeden WhatsApp’ı, sonra HijyenLab’ı seçin. HijyenLab kayıtlı değilse alttaki WhatsApp düğmesine basın.', 'WhatsApp’ta HijyenLab sohbeti açılır; mesaj ve teklif kodu hazır gelir.'];
for (const hint of hints) assert(persona.includes("'" + hint + "'"));
assert(!persona.includes('Teklif görseli ve mesaj hazır gelir'), 'yanlış vaat kalmadı');
const exp = fs.readFileSync('frontend/experience-ui.js', 'utf8');
assert(exp.includes("summaryDirectLink"), 'telefonda ana düğme doğrudan sohbet açar');
assert(!exp.includes('Teklif görselini paylaş'), 'aynı işi yapan ikinci düğme kalmadı');
for (const l of ['en','de','fr','es','ru','ro','ar','el','bg','it']) for (const hint of hints) assert(JSON.parse(fs.readFileSync(`i18n-src/${l}.json`, 'utf8'))[hint], l);
console.log('PASS whatsapp-hint: açıklama doğru, 10 dilde çevrili');
