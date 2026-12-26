const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{execFileSync}=require('node:child_process');
// Atölye bağlantısı mesajda paylaşılınca çıkan kart: Türkçe sayfada Türkçe, /yd/ sayfasında İngilizce; iki kartta da fiyat yok.
const card=html=>Object.fromEntries([...html.matchAll(/<meta (?:name|property)="((?:og:|twitter:)[^"]+|description)" content="([^"]*)">/g)].map(m=>[m[1],m[2]]));
const KEYS=['description','og:type','og:site_name','og:locale','og:title','og:description','og:url','og:image','og:image:type','og:image:width','og:image:height','og:image:alt','twitter:card'];
const PRICE=/\d\s*(?:TL|₺|\$|€|USD)/;
const IMAGE='https://atolye.hijyenlab.com/assets/hijyenlab-tasarim-atolyesi-paylasim-v1.jpg';
function jpegSize(b){let i=2;while(i<b.length){const marker=b[i+1];if(marker>=0xC0&&marker<=0xC3)return[b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+b.readUInt16BE(i+2);}throw Error('JPEG ölçüsü okunamadı');}
test('Türkçe kart eksiksiz, robots noindex ve sayfa başlığı yerinde',()=>{
 const html=fs.readFileSync('frontend/index.html','utf8'),c=card(html);
 assert.deepEqual(Object.keys(c),KEYS);for(const k of KEYS)assert.ok(c[k],k);
 assert.equal(c['og:locale'],'tr_TR');assert.equal(c['og:url'],'https://atolye.hijyenlab.com/');assert.equal(c['og:image'],IMAGE);
 assert.match(html,/<meta name="robots" content="noindex">/);assert.match(html,/<title>HijyenLab \| Tasarım Atölyesi<\/title>/);
 assert.doesNotMatch(Object.values(c).join(' '),PRICE);
});
test('kart resmi 1200×630 JPEG ve 300 KB altında',()=>{
 const b=fs.readFileSync('frontend/assets/'+path.basename(IMAGE));
 assert.deepEqual([...b.subarray(0,2)],[0xFF,0xD8]);assert.deepEqual(jpegSize(b),[1200,630]);assert.ok(b.length<300*1024,String(b.length));
});
test('/yd/ kartı İngilizce, Türkçe metin ve fiyat yok',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hl-kart-'));
 try{
  execFileSync(process.execPath,['scripts/build-foreign.mjs',path.join(dir,'yd')],{stdio:'pipe'});
  const c=card(fs.readFileSync(path.join(dir,'yd','index.html'),'utf8'));
  assert.deepEqual(Object.keys(c),KEYS);assert.equal(c['og:locale'],'en_GB');assert.equal(c['og:url'],'https://atolye.hijyenlab.com/yd/');assert.equal(c['og:image'],IMAGE);
  assert.match(c['og:title'],/^Wet Towel &amp; Wet Wipe Design Studio/);
  assert.doesNotMatch(Object.values(c).join(' '),/[ğışĞİŞ]/);assert.doesNotMatch(Object.values(c).join(' '),PRICE);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
