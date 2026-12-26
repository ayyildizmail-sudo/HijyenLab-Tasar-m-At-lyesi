'use strict';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const assert=require('node:assert/strict'),R=require('../frontend/reorder.js');
const code=R.newCode(n=>Uint8Array.from({length:n},(_,i)=>i*37));
assert.match(code,/^HL-[A-HJ-NP-Z2-9]{6}$/);assert(!/[IO01]/.test(code.slice(3)));
const order={v:1,c:code,p:'BM21',l:'7 × 12 cm Islak Mendil',f:'Yeşil çay',q:10000,m:'printed'};
const link=R.linkFor(order,'https://x.example/app/?a=1#old');
assert(link.startsWith('https://x.example/app/?a=1#tekrar='));
assert.deepEqual(R.fromHash(link.slice(link.indexOf('#'))),order,'round trip with Turkish chars');
for(const bad of [{...order,c:'HL-1234'},{...order,p:'BM99'},{...order,q:0},{...order,q:1.5},{...order,m:'x'},{...order,l:''},{...order,v:2}])assert.equal(R.encode(bad),null);
assert.equal(R.fromHash('#tekrar=bozuk!!'),null);assert.equal(R.fromHash('#tekrar=QUJDREVGR0hJSktM'),null);assert.equal(R.fromHash(''),null);
const tampered=R.encode({...order,l:'A\n\u0007B'});assert.equal(R.decode(tampered).l,'A B');
{ // Değiştirilmiş bağlantı: ürün ve koku yazısı yalnız kendi listemizden gelir.
 const hash=o=>{const l=R.linkFor({...order,...o},'https://x/');return R.fromHash(l.slice(l.indexOf('#')));};
 const fake=hash({l:'KAMPANYA: hediye! Kaporayı yatırın',f:'Şu numarayı arayın'});assert.equal(fake.l,'7 × 12 cm Islak Mendil');assert.equal(fake.f,'');
 assert(!/KAMPANYA|numara/.test(R.message(fake,15000)));
 for(const id of ['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI'])assert(hash({p:id,l:'x'}).l.length>5,id);
 for(const f of ['Limon','Flambeau','Flambeau çiçeği','Bodrum mandalinası','Diğer'])assert.equal(hash({f}).f,f);
 assert.equal(hash({f:'Diğer: sahte yazı'}).f,'Diğer');
}
// Koku bütün dillerde bağlantıyla aynen geri gelir.
{
  // Yabancı dilde metin çeviricisi açıkken de bağlantı Türkçe adı taşımalı; yoksa listed() kokuyu tanımaz ve siler.
  const scents = [...require('../frontend/fragrance.js').CHOICES.map(c => c.label), 'Flambeau'];
  const once = globalThis.HLI18n;
  try {
    for (const lang of ['en', 'de', 'fr', 'es', 'it', 'ru', 'ro', 'ar', 'el', 'bg']) {
      const words = Object.entries(require('../i18n-src/' + lang + '.json')).filter(([k, v]) => scents.includes(k) && v !== k);
      assert(words.length, lang + ' sözlüğünde koku adı var');
      globalThis.HLI18n = { message: s => words.reduce((t, [k, v]) => t.split(k).join(v), s) };
      for (const f of scents) {
        const token = R.encode({ v: 1, c: 'HL-ABCDEF', p: 'BM12', l: 'Rulo', f, q: 3000, m: 'printed' });
        assert.equal(R.fromHash('#tekrar=' + token).f, f, lang + ' · ' + f);
      }
    }
  } finally { if (once === undefined) delete globalThis.HLI18n; else globalThis.HLI18n = once; }
}
const m=R.message(order,15000);
assert.match(m,/Teklif kodu: HL-/);assert.match(m,/Adet: 15\.000/);assert.match(m,/Önceki adet: 10\.000/);assert.match(m,/Koku: Yeşil çay/);
assert(!/data:|image/i.test(link),'link carries no image');
console.log('PASS reorder: code alphabet, link round trip, strict validation, message with code and quantities, no image in link.');
