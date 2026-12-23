/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression test. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('frontend/index.html','utf8'),headers=fs.readFileSync('frontend/_headers','utf8');
const meta=/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
test('page CSP header repeats the meta CSP and only lets hijyenlab.com embed the workshop',()=>{
 const lines=headers.split('\n').filter(l=>l.trim().startsWith('Content-Security-Policy:')).map(l=>l.trim().slice('Content-Security-Policy:'.length).trim());
 assert.equal(lines.length,4); // /, /index.html, /yd/, /yd/index.html (fiyatsız yurt dışı sürümü)
 for(const csp of lines){assert.equal(csp,meta+"; frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com");}
 assert(headers.includes('/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable'));
 for(const p of ['/hl-*','/yd/hl-*','/app.js','/yd/app.js','/i18n/*','/yd/i18n/*'])assert(headers.includes('\n'+p+'\n  Cache-Control: public, max-age=31536000, immutable'),p);
 assert(!/^\/(?:yd\/)?(?:photo-ink|vendor|index)[^\n]*\n {2}Cache-Control/m.test(headers),'sürümsüz dosyalar uzun önbelleğe girmez');
 assert(/\/\*\n {2}X-Content-Type-Options: nosniff/.test(headers));
});
test('no copied Cloudflare challenge script remains in the page',()=>{assert(!html.includes('__CF$cv$params'));assert(!html.includes('/cdn-cgi/'));});
