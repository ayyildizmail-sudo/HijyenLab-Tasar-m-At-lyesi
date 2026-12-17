'use strict';
// Madde 6: tasarım ekranında tek dolu ana düğme. İndir/paylaş kapalı menüde; "Görsel yükle" yalnız aynı işi yapan "Görseli değiştir" varken gizli.
const assert = require('node:assert/strict'), fs = require('node:fs');
const read = f => fs.readFileSync('frontend/' + f, 'utf8');
const share = read('design-share.js');
assert.match(share, /const box = doc\.createElement\('details'\); box\.id = 'designShare'/, 'paylaş kutusu açılır menü');
assert.match(share, /h\.textContent = 'Paylaş \/ indir'/);
assert.match(share, /button\('Ekibime gönder', 'outline'/, 'Ekibime gönder ikincil düğme');
assert(!/'Ekibime gönder', 'primary'/.test(share));
const css = read('design-simplify.css');
assert.match(css, /#simpleChange:not\(\[hidden\]\)\)[^{]*#focusUpload:not\(\.focusPrimary\) \{ display: none !important; \}/, 'yükleme ana eylemken gizlenmez');
assert.match(css, /:not\(\.welcomeEmpty\)/, 'açılış ekranındaki yükleme düğmesine dokunulmaz');
assert.match(css, /> #next \{ grid-column: 1 \/ -1; white-space: nowrap;/, 'ana düğme tam genişlik, tek satır');
const app = read('app.js');
assert(app.includes("$('simpleChange').onclick=()=>$('unifiedUpload').click();"), 'Görseli değiştir aynı dosya seçiciyi açar');
assert(read('index.html').includes('design-simplify.css'));
console.log('PASS design-simplify: tek ana düğme, Paylaş / indir menüsü, Görsel yükle yalnız tekrarken gizli');
