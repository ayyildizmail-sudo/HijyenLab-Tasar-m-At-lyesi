'use strict';
// Madde 12: telefonda ana WhatsApp düğmesi yalnız mesaj + teklif kodu açar; açıklama görselin otomatik gittiğini söylemez.
const assert = require('node:assert/strict'), fs = require('node:fs');
const persona = fs.readFileSync('frontend/persona-ux.js', 'utf8');
const hint = 'WhatsApp’ta HijyenLab sohbeti açılır; mesaj ve teklif kodu hazır gelir. Görseli de göndermek için “Teklif görselini paylaş”a basın.';
assert(persona.includes(hint));
assert(!persona.includes('Teklif görseli ve mesaj hazır gelir'), 'yanlış vaat kalmadı');
const exp = fs.readFileSync('frontend/experience-ui.js', 'utf8');
assert(exp.includes("summaryDirectLink"), 'telefonda ana düğme doğrudan sohbet açar');
assert(exp.includes("'Teklif görselini paylaş'"), 'görsel ayrı düğmeyle paylaşılır');
for (const l of ['en','de','fr','es','ru','ro','ar','el','bg','it']) assert(JSON.parse(fs.readFileSync(`i18n-src/${l}.json`, 'utf8'))[hint], l);
console.log('PASS whatsapp-hint: açıklama doğru, 10 dilde çevrili');
