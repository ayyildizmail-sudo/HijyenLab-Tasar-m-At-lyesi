/* Görsel/fotoğraf işlenirken ekranın üstündeki ilerleme şeridi (F13-1).
   İşleme hâlâ ana iş parçacığında çalışır (Worker yok); ağır adımlar arasında yield() ile tarayıcıya
   boyama ve dokunma fırsatı verilir, şeritte gerçek adım ("adım x/y") ve o anki iş yazılır.
   İki aşama: "Görsel işleniyor" (her yükleme: hazırlama, kenar, ayırma, renk sayımı) ve
   "Fotoğraf işleniyor" (fotoğraftan baskı/yazı ayırma; on()/off() ile, eski sayaçla uyumlu).
   Fotoğraf aşaması sürerken içindeki yeniden yükleme (üretilen logo) kendi adımlarını göstermez.
   Metinler Türkçe kaynaktır; yabancı dilde i18n katmanı metin düğümlerini çevirir. */
(function(root){'use strict';
if(typeof document==='undefined'||root.HijyenLabPhotoBusy)return;
// Anahtar biçimi i18n sayı şablonuyla aynı ({#}); yabancı dilde sayı dile göre yazılır.
const TITLES=Object.freeze({image:'Görsel işleniyor… adım {#}/{#}',photo:'Fotoğraf işleniyor… adım {#}/{#}'});
const PHOTO_STEPS=5;
let count=0,imageDepth=0,shown={image:null,photo:null};
const bar=document.createElement('div');bar.id='photoBusyBanner';bar.setAttribute('role','status');bar.setAttribute('aria-live','polite');bar.hidden=true;
bar.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:1001;width:min(92vw,420px);box-sizing:border-box;padding:10px 16px 12px;border-radius:18px;background:#12324f;color:#fff;font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);text-align:center';
const title=document.createElement('span');title.id='photoBusyTitle';title.style.display='block';
const detail=document.createElement('span');detail.id='photoBusyStep';detail.style.cssText='display:block;font-weight:400;font-size:14px;opacity:.92;margin-top:2px';
const track=document.createElement('span');track.setAttribute('aria-hidden','true');track.style.cssText='display:block;height:4px;margin-top:8px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden';
const fill=document.createElement('span');fill.id='photoBusyFill';fill.style.cssText='display:block;height:100%;width:0;background:#7fd1ff;border-radius:2px;transition:width .25s ease-out';
track.append(fill);bar.append(title,detail,track);
(document.body||document.documentElement).append(bar);
// işlem sürerken uygulamanın "yerleştirilemedi / oluşturulamadı" uyarıları gizlenir (fotoğraf ve "Görseli değiştir" kalır); iş bitince sonuç ne ise o görünür
const st=document.createElement('style');st.textContent='body.photoBusy #referenceRecovery>h2,body.photoBusy #referenceRecovery>p{display:none!important}body.photoBusy #status{visibility:hidden}';document.head.append(st);
function render(){
 const s=count>0?(shown.photo||{x:1,y:PHOTO_STEPS,label:'Logo ve yazı aranıyor.'}):imageDepth>0?shown.image:null;
 const kind=count>0?'photo':'image';
 if(!s){bar.hidden=true;return;}
 const text=TITLES[kind].replace('{#}',s.x).replace('{#}',s.y);
 if(title.textContent!==text)title.textContent=text;if(detail.textContent!==s.label)detail.textContent=s.label;
 fill.style.width=Math.round(Math.max(.04,(s.x-.5)/s.y)*100)+'%';bar.hidden=false;
}
// Ana iş parçacığını bir kare bırakır: şerit boyanır, dokunma/kaydırma işlenir. Arka planda (rAF durmuşsa) zaman aşımıyla devam eder.
function yieldFrame(){return new Promise(resolve=>{let done=false;const go=()=>{if(!done){done=true;resolve();}};
 try{if(typeof requestAnimationFrame==='function'&&document.visibilityState!=='hidden')requestAnimationFrame(()=>setTimeout(go,0));}catch{/* yalnız zaman aşımı */}
 setTimeout(go,50);});}
root.HijyenLabPhotoBusy=Object.freeze({
 // Fotoğraf aşaması (product-photo-ui / sign-lettering-ui); eski sayaç davranışı korunur
 on(){if(!count++)shown.photo=null;document.body.classList.add('photoBusy');render();},
 off(){count=Math.max(0,count-1);if(!count){shown.photo=null;document.body.classList.remove('photoBusy');}render();},
 active:()=>count>0,
 // Görsel aşaması: her yükleme için begin/end (iç içe çağrılar sayılır)
 begin(){imageDepth++;},
 end(){imageDepth=Math.max(0,imageDepth-1);if(!imageDepth)shown.image=null;render();},
 // kind: 'image' | 'photo'. Fotoğraf aşaması sürerken görsel adımları gösterilmez.
 step(kind,x,y,label){if(kind==='photo'){if(!count)return;shown.photo={x,y:y||PHOTO_STEPS,label};}else{if(!imageDepth)return;shown.image={x,y,label};}render();},
 yield:yieldFrame,
 PHOTO_STEPS
});
})(globalThis);
