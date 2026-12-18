'use strict';
// Madde 11: koku ekranında ana düğme önce gelir (telefonda üstte, klavyede ilk); geniş ekranda geri solda kalır; düğmeler 48 px.
const assert = require('node:assert/strict'), fs = require('node:fs');
const ui = fs.readFileSync('frontend/fragrance-ui.js', 'utf8'), css = fs.readFileSync('frontend/style.css', 'utf8');
const box = ui.match(/<div class="rearActions fragranceActions">(.*?)<\/div>/);
assert(box, 'koku düğme kutusu');
assert(box[1].indexOf('id="fragranceContinue"') < box[1].indexOf('id="fragranceBack"'), 'ana düğme geri düğmesinden önce');
assert(css.includes('.fragranceActions{flex-direction:row-reverse}.fragranceActions button{min-height:48px}'));
assert(css.includes('@media(max-width:760px){.fragranceActions{flex-direction:column}}'));
console.log('PASS fragrance-actions: ana düğme üstte, geri altta, 48 px');
