/* Gallery uses reviewed visible source crops only; it never changes customer/design/quote state. */
(function(root){'use strict';
const all=root.PrivatePreviewSamples||[];
// Galeri her zaman seçili ürünün örneklerini gösterir (ürün sahibi kararı, 9 Aralık 2026). Yabancı dilde, o üründe uluslararası
// markalı örnek (Hilton, Rixos, Swissôtel · 25×30 rulo) varsa yalnız onlar; yoksa ürünün kendi örnekleri.
const INTERNATIONAL=['example-01','example-03','example-05'];
const international=()=>!!(root.HLI18n&&root.HLI18n.foreign);
let previewCovered=false;
function coverPreview(next){const previous=previewCovered;previewCovered=next;if(previous&&!next&&root.dispatchEvent&&root.Event)root.dispatchEvent(new root.Event('hijyenlab:opening-preview-visible'));}
function eligible(s,visible,unprinted){return !!visible&&!unprinted&&!['logo','photoLayout','sourcePhoto','logoDesign','textDesign','designProcessing','designBlocked','screenSelectionRequired'].some(k=>s[k]);}
function productId(id,catalog){return catalog.items.some(p=>p.id===id)?id:catalog.defaultId;}
// Etiket parça parça çevrilir: ürün adının içinde de " · " vardır, tek cümle olarak çevrilirse bir kısmı Türkçe kalıyordu.
function sampleLabel(n,name,face){const t=x=>typeof root.HLI18n?.t==='function'?root.HLI18n.t(x):x;return t('Tasarım örneği')+' '+n+' · '+t(name)+' · '+t(face==='front'?'ön yüz':'arka yüz');}
function mount(doc){
 if(doc.getElementById('openingExamples'))return;
 const preview=doc.querySelector('#design .preview'),main=doc.querySelector('main'),upload=doc.getElementById('unifiedUpload');if(!preview||!upload)return;
 let index=0,face='front',dismissed=false,timer=null,revision=0,lastId='',image=null,failed=false,active=false,pendingImage=null,frame=null,hovered=false,focused=false,timerGeneration=0,inView=!root.IntersectionObserver;
 const motion=root.matchMedia?.('(prefers-reduced-motion: reduce)'),hoverCapability=root.matchMedia?.('(any-hover: hover)');
 const SAMPLE_DURATION_MS=2500;
 const panel=doc.createElement('section');panel.id='openingExamples';panel.setAttribute('aria-label','Gönderilen tasarım provaları');
 panel.innerHTML='<p class="sampleEyebrow">TASARIM ÖRNEKLERİ</p><p id="sampleProduct"></p><div class="sampleFaces"><button type="button" id="sampleFront" aria-pressed="true">Ön yüz</button><button type="button" id="sampleBack" aria-pressed="false">Arka yüz</button></div><canvas width="1" height="1" role="img"></canvas><div class="sampleControls"><button type="button" id="samplePrevious" aria-label="Önceki örnek">←</button><button type="button" id="sampleNext" aria-label="Sonraki örnek">→</button></div><p id="samplePlaybackStatus" class="sampleVisuallyHidden" role="status" aria-live="polite"></p>';
 const actions=doc.querySelector('.simplePrimary');if(actions)actions.before(preview);preview.before(panel);
 const canvas=panel.querySelector('canvas'),c=canvas.getContext('2d'),playback=doc.getElementById('samplePlaybackStatus');
 function list(){const own=all.filter(s=>s.product===lastId);if(international()){const global=own.filter(s=>INTERNATIONAL.includes(s.id));if(global.length)return global;}return own.slice(0,5);}
 function render(){
  const entries=list(),s=entries[index];
  const missing=!s;canvas.hidden=missing;panel.querySelector('.sampleFaces').hidden=missing;
  for(const f of ['front','back'])doc.getElementById(f==='front'?'sampleFront':'sampleBack').setAttribute('aria-pressed',String(face===f));
  canvas.setAttribute('aria-label',s?sampleLabel(index+1,root.ProductCatalog.get(lastId).label,face):'');
  if(!s||!image){releaseCanvas();return;}const r=s[face],box=canvas.getBoundingClientRect?.()||{width:321,height:321*610/1000},p=root.HijyenLabGalleryRaster?.plan(box.width,box.height,root.devicePixelRatio,frameCrop(entries,r));
  if(!p){releaseCanvas();return;}if(canvas.width!==p.width)canvas.width=p.width;if(canvas.height!==p.height)canvas.height=p.height;
  c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(image,r[0],r[1],r[2],r[3],p.x,p.y,p.drawWidth,p.drawHeight);
 }
 // Aynı ürünün örnekleri aynı boyda görünsün: hepsi o ürünün en yassı örneğinin oranına çizilir.
 function frameCrop(entries,r){const a=Math.max(...entries.map(x=>x[face][2]/x[face][3]));return [0,0,r[2],r[2]/a];}
 function stop(){timerGeneration++;if(timer!==null){root.clearInterval(timer);timer=null;}}
 function releaseCanvas(){if(canvas.width!==1)canvas.width=1;if(canvas.height!==1)canvas.height=1;}
 function cancelPending(){if(pendingImage){pendingImage.onload=null;pendingImage.onerror=null;pendingImage.removeAttribute?.('src');pendingImage=null;}}
 function cancelRender(){if(frame!==null){root.cancelAnimationFrame?.(frame);frame=null;}}
 function requestRender(){if(!active||!image||frame!==null)return;if(!root.requestAnimationFrame){render();return;}frame=root.requestAnimationFrame(()=>{frame=null;if(active&&image)render();});}
 function contains(node){return !!node&&!!panel.contains?.(node);}
 function isHovered(){return hovered&&!!hoverCapability?.matches;}
 // Yalnız klavye odağı bekletir; dokunarak ya da fareyle basılan ok ve yüz düğmesi otomatik gösterimi durdurmaz.
 function keyboardFocus(node){try{return typeof node.matches!=='function'||node.matches(':focus-visible');}catch{return true;}}
 function focusBlocks(){const node=doc.activeElement;return contains(node)?keyboardFocus(node):focused;}
 function canRun(){return active&&inView&&!dismissed&&!doc.hidden&&!motion?.matches&&!isHovered()&&!focusBlocks();}
 function canAdvance(){return !!image&&canRun();}
 function schedule(){stop();const reduced=!!motion?.matches;
  playback.textContent=failed?'Bu görsel yüklenemedi. Oklarla devam edebilirsiniz.':reduced?'Hareket azaltma açık. Örnekler oklarla değiştirilebilir.':'';
  if(failed&&canRun()){if(index>=list().length-1){dismiss(true);return;}index++;face='front';load();return;}
  if(canAdvance()){const generation=timerGeneration;timer=root.setInterval(()=>{if(generation!==timerGeneration)return;if(!canAdvance()){schedule();return;}if(index>=list().length-1){dismiss(true);return;}index++;face='front';load();},SAMPLE_DURATION_MS);}}
 function load(){stop();cancelPending();cancelRender();image=null;failed=false;render();const s=list()[index],ticket=++revision;if(!s){schedule();return;}const img=new root.Image();pendingImage=img;img.decoding='async';img.onload=()=>{if(ticket!==revision||!active||dismissed)return;pendingImage=null;img.onload=null;img.onerror=null;image=img;render();schedule();};const png=s.files[face]+'?v='+s.hashes[face].slice(0,12),web=s.web?.[face]?s.web[face]+'?v='+s.hashes[face].slice(0,12):null;img.onerror=()=>{if(ticket!==revision)return;if(web&&img.src.includes('.webp')){img.src=png;return;}pendingImage=null;img.onload=null;img.onerror=null;image=null;failed=true;if(!active||dismissed)return;schedule();};img.src=web||png;}
 function dismiss(auto){if(!active)return;const moveFocus=contains(doc.activeElement);dismissed=true;revision++;image=null;cancelPending();cancelRender();releaseCanvas();stop();active=false;hovered=false;focused=false;if(!panel.hidden)panel.hidden=true;main.classList.remove('showOpeningExamples');coverPreview(false);if(moveFocus)doc.getElementById('focusUpload')?.focus?.({preventScroll:auto===true});}
 function sync(){const chosen=productId(root.selectedProductId,root.ProductCatalog);if(lastId&&chosen!==lastId)dismissed=false;const s=typeof state==='undefined'?{}:state,next=eligible(s,!doc.getElementById('design').hidden,root.HijyenLabPrintMode?.get()==='unprinted')&&!dismissed&&all.some(sample=>sample.product===chosen);
  if(!next){if(active){active=false;stop();revision++;image=null;cancelPending();cancelRender();releaseCanvas();hovered=false;focused=false;}if(!panel.hidden)panel.hidden=true;main.classList.remove('showOpeningExamples');coverPreview(false);return;}
  if(panel.hidden)panel.hidden=false;main.classList.add('showOpeningExamples');coverPreview(true);if(!active||lastId!==chosen){active=true;lastId=chosen;index=0;face='front';stop();doc.getElementById('sampleProduct').textContent=root.ProductCatalog.get(lastId).label;load();}
 }
 doc.getElementById('samplePrevious').onclick=()=>{const count=list().length;if(!count)return;index=(index+count-1)%count;face='front';load();};doc.getElementById('sampleNext').onclick=()=>{if(index>=list().length-1){dismiss();return;}index++;face='front';load();};
 function chooseFace(next){if(face===next){render();schedule();return;}face=next;load();}
 doc.getElementById('sampleFront').onclick=()=>chooseFace('front');doc.getElementById('sampleBack').onclick=()=>chooseFace('back');
 panel.addEventListener('focusin',()=>{focused=true;schedule();});panel.addEventListener('focusout',e=>{focused=contains(e.relatedTarget);schedule();const settle=()=>{focused=contains(doc.activeElement);schedule();};if(root.queueMicrotask)root.queueMicrotask(settle);else Promise.resolve().then(settle);});
 // Touch boundary/compatibility events and sticky CSS :hover must not stop autoplay.
 function hoverEnter(e){if(!hoverCapability?.matches||(root.PointerEvent&&e.pointerType!=='mouse'&&e.pointerType!=='pen'))return;hovered=true;schedule();}
 function hoverLeave(e){if(root.PointerEvent&&e.pointerType!=='mouse'&&e.pointerType!=='pen')return;hovered=false;schedule();}
 if(root.PointerEvent){panel.addEventListener('pointerenter',hoverEnter);panel.addEventListener('pointerleave',hoverLeave);}else{panel.addEventListener('mouseenter',hoverEnter);panel.addEventListener('mouseleave',hoverLeave);}
 hoverCapability?.addEventListener?.('change',()=>{hovered=false;schedule();});
 if(root.IntersectionObserver)new root.IntersectionObserver(entries=>{let entry;for(const item of entries)if(item.target===canvas)entry=item;if(!entry)return;inView=entry.isIntersecting&&entry.intersectionRatio>=0.5;schedule();},{threshold:[0,0.5]}).observe(canvas);
 if(root.ResizeObserver)new root.ResizeObserver(requestRender).observe(canvas);root.addEventListener?.('resize',requestRender);root.visualViewport?.addEventListener('resize',requestRender);
 let densityMedia=null;function watchDensity(){densityMedia?.removeEventListener?.('change',densityChanged);densityMedia=root.matchMedia?.('(resolution: '+(root.devicePixelRatio||1)+'dppx)');densityMedia?.addEventListener?.('change',densityChanged);}function densityChanged(){requestRender();watchDensity();}watchDensity();
 upload.addEventListener('click',dismiss,true);doc.addEventListener('click',e=>{if(e.target.closest?.('label[for="unifiedUpload"]'))dismiss();},true);doc.addEventListener('visibilitychange',schedule);doc.addEventListener('change',sync);root.addEventListener?.('hijyenlab:print-mode-change',sync);motion?.addEventListener?.('change',schedule);new root.MutationObserver(sync).observe(doc.getElementById('design'),{subtree:true,attributes:true,attributeFilter:['hidden','disabled']});sync();
}
root.HijyenLabOpeningExamples={eligible,productId,sampleLabel,mount,coversPreview:()=>previewCovered};if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',()=>mount(root.document),{once:true});else mount(root.document);
})(window);
