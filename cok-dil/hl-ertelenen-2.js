/* HijyenLab atölye paketi: visibility-guard.js, brand-region.js, brand-region-ui.js, print-inks-ui.js, photo-flat-proposal.js, white-carrier-ui.js, flexo-vector.js, reviewed-artwork-registry.js, frame-trim.js, photo-progress.js */
;
/* Printed-design safety net: a logo that cannot be seen on the chosen package ground (white on white,
 * an empty image) or a source that is too small to print sharply must never pass as a ready design.
 * Pure measurement on the already prepared logo; it never changes brand pixels. */
(function (root) {
  'use strict';
  const MIN_VISIBLE_PIXELS = 60;      // opaque logo pixels that differ clearly from the ground
  const MIN_VISIBLE_SHARE = 0.03;     // share of opaque pixels that must differ from the ground
  const DIFF = 60;                    // RGB distance treated as "clearly different"
  const SMALL_SIDE = 160;             // longest side of the uploaded source, in pixels
  const CANDIDATES = [['#17263b', 'Lacivert'], ['#242424', 'Koyu gri'], ['#ffffff', 'Beyaz'], ['#f3eee3', 'Açık krem']];

  function hexRgb(hex) { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  function lum(rgb) { return rgb.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); }
  function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  // data: RGBA bytes of the prepared logo. recolor: optional single ink that replaces every pixel colour.
  function measure(data, ground, recolor) {
    const g = hexRgb(ground) || [255, 255, 255], ink = hexRgb(recolor);
    let opaque = 0, visible = 0, sum = [0, 0, 0];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      opaque++;
      const c = ink || [data[i], data[i + 1], data[i + 2]];
      if (dist(c, g) > DIFF) { visible++; sum[0] += c[0]; sum[1] += c[1]; sum[2] += c[2]; }
    }
    const share = opaque ? visible / opaque : 0;
    const invisible = visible < MIN_VISIBLE_PIXELS || share < MIN_VISIBLE_SHARE;
    let mean = null;
    if (opaque) { let all = [0, 0, 0], n = 0; for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 128) { const c = ink || [data[i], data[i + 1], data[i + 2]]; all[0] += c[0]; all[1] += c[1]; all[2] += c[2]; n++; } mean = all.map(v => Math.round(v / n)); }
    // A flat, fully opaque block (for example a blank white image) has no logo in it at all.
    let flat = false;
    if (mean && opaque > 0.9 * (data.length / 4)) { let varied = 0; for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 128 && dist([data[i], data[i + 1], data[i + 2]], mean) > DIFF) varied++; flat = varied / opaque < MIN_VISIBLE_SHARE; }
    return { opaque, visible, share, invisible: invisible || flat, empty: opaque < MIN_VISIBLE_PIXELS || flat, mean };
  }
  // Best contrasting shared package ground for the logo's average colour.
  function suggestGround(mean, current) {
    const cur = hexRgb(current);
    const options = CANDIDATES.filter(([hex]) => !cur || dist(hexRgb(hex), cur) > 30);
    if (!mean) return options[0];
    return options.map(o => [o, ratio(mean, hexRgb(o[0]))]).sort((a, b) => b[1] - a[1])[0][0];
  }
  function isSmall(width, height) { return Number.isFinite(width) && Number.isFinite(height) && width > 0 && Math.max(width, height) < SMALL_SIDE; }

  const api = { measure, suggestGround, isSmall, MIN_VISIBLE_PIXELS, MIN_VISIBLE_SHARE, SMALL_SIDE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabVisibilityGuard = api;

  const doc = root.document;
  let lastKey = '', verdict = null, banner = null, running = 0;
  function printedLogo() {
    const s = typeof state !== 'undefined' ? state : root.state; // eslint-disable-line no-undef
    if (!s || typeof s.logo !== 'string' || !s.logo.startsWith('data:image')) return null;
    if (root.selectedPrintMode === 'unprinted') return null;
    return s;
  }
  function decode(url) {
    return new Promise((resolve) => {
      const img = new root.Image();
      img.onload = () => {
        const scale = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = doc.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, c.width, c.height);
        resolve({ data: x.getImageData(0, 0, c.width, c.height).data });
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  function sourceSize() {
    return new Promise((resolve) => {
      const f = typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : root.lastUploadedFile; // eslint-disable-line no-undef
      if (!f || !/^image\/(png|jpeg|webp|gif|bmp)$/.test(f.type || '') || typeof root.createImageBitmap !== 'function') return resolve(null);
      root.createImageBitmap(f).then(b => { const r = { w: b.width, h: b.height }; b.close?.(); resolve(r); }).catch(() => resolve(null));
    });
  }
  function ensureBanner() {
    if (banner) return banner;
    banner = doc.createElement('div'); banner.id = 'visibilityWarning'; banner.setAttribute('role', 'alert'); banner.hidden = true;
    const actions = doc.querySelector('.simplePrimary') || doc.getElementById('next');
    if (actions?.parentNode) actions.parentNode.insertBefore(banner, actions); else doc.body.append(banner);
    return banner;
  }
  function setGround(hex) {
    const input = doc.getElementById('bgCustom');
    if (!input) return;
    input.value = hex;
    input.dispatchEvent(new root.Event('input', { bubbles: true }));
    input.dispatchEvent(new root.Event('change', { bubbles: true }));
  }
  // Logo bulunamadıysa onay düğmesi gizlenir (basınca hiçbir şey olmayan çıkmaz yol olmasın); yerine iki net eylem çıkar.
  function markNoLogo(on) {
    const body = doc.body; if (!body) return;
    if (body.classList.contains('hlNoLogo') !== on) body.classList.toggle('hlNoLogo', on);
    const line = doc.getElementById('status');
    if (on && line && ['Logo yüklendi.', root.HLI18n?.t?.('Logo yüklendi.')].includes(line.textContent.trim())) line.textContent = 'Logo bulunamadı.';
  }
  function show(v) {
    const b = ensureBanner();
    b.replaceChildren();
    markNoLogo(!!(v && v.invisible && v.empty));
    if (!v || (!v.invisible && !v.small)) { b.hidden = true; b.className = ''; return; }
    const p = doc.createElement('p');
    if (v.invisible) {
      b.className = 'visibilityBlock';
      p.textContent = v.empty
        ? 'Görselde basılacak bir logo bulunamadı. Lütfen logonuzun olduğu başka bir görsel yükleyin ya da WhatsApp’tan bize gönderin.'
        : 'Logonuz seçili ambalaj zemin rengiyle aynı renkte olduğu için ambalajda görünmüyor. Devam etmeden önce zemin rengini ya da logo rengini değiştirin.';
      b.append(p);
      if (v.empty) {
        const row = doc.createElement('div'); row.className = 'visibilityActions';
        const again = doc.createElement('button'); again.type = 'button'; again.id = 'noLogoUpload'; again.className = 'primary'; again.textContent = 'Başka görsel yükle';
        again.addEventListener('click', () => doc.getElementById('unifiedUpload')?.click());
        const send = doc.createElement('button'); send.type = 'button'; send.id = 'noLogoWhatsApp'; send.className = 'outline'; send.textContent = 'WhatsApp’tan gönderin, ekibimiz hazırlasın';
        send.addEventListener('click', () => doc.getElementById('contactWhatsApp')?.click());
        row.append(again, send); b.append(row);
      }
      if (!v.empty && v.suggest) {
        const fix = doc.createElement('button'); fix.type = 'button'; fix.className = 'primary'; fix.textContent = 'Zemini ' + v.suggest[1].toLocaleLowerCase('tr') + ' yap';
        fix.addEventListener('click', () => setGround(v.suggest[0]));
        b.append(fix);
      }
    } else {
      b.className = 'visibilityNote';
      p.textContent = 'Yüklediğiniz görsel çok küçük (' + v.small.w + ' × ' + v.small.h + ' piksel). Baskıda bulanık çıkabilir; mümkünse logonuzun daha büyük bir dosyasını yükleyin. Devam ederseniz tasarımı ekibimiz kontrol eder.';
      b.append(p);
    }
    b.hidden = false;
  }
  async function check() {
    const s = printedLogo();
    if (!s) { verdict = null; lastKey = ''; show(null); return; }
    if (doc.getElementById('design')?.hidden) markNoLogo(false);
    const key = s.logo.length + ':' + s.logo.slice(-64) + '|' + s.bg + '|' + (s.recolorApplied ? s.color : '');
    if (key === lastKey) return;
    lastKey = key;
    const run = ++running;
    const [px, size] = await Promise.all([decode(s.logo), sourceSize()]);
    if (run !== running) return;
    if (!px) { verdict = null; show(null); return; }
    const m = measure(px.data, s.bg, s.recolorApplied ? s.color : null);
    verdict = { ...m, small: size && isSmall(size.w, size.h) ? size : null, suggest: m.invisible ? suggestGround(m.mean, s.bg) : null };
    show(verdict);
  }
  // Approval is refused while the logo cannot be seen; the warning explains why and how to fix it.
  function guard(event) {
    const t = event.target?.closest?.('#next,#approveInk');
    if (!t || !printedLogo() || !verdict?.invisible) return;
    if (doc.getElementById('design')?.hidden) return;
    event.preventDefault(); event.stopImmediatePropagation();
    show(verdict); banner?.querySelector('button')?.focus(); if (!banner?.querySelector('button')) { banner.tabIndex = -1; banner.focus(); }
  }
  // Some processing paths finish without refreshing the status line, which then keeps saying
  // "Görsel hazırlanıyor…" (also to screen readers) although the design is ready.
  const PREPARING = 'Görsel hazırlanıyor…';
  function refreshStaleStatus() {
    const s = typeof state !== 'undefined' ? state : root.state; // eslint-disable-line no-undef
    const line = doc.getElementById('status');
    if (!s || !line || line.textContent.trim() !== PREPARING || s.designProcessing) return;
    const session = typeof processingSession !== 'undefined' ? processingSession : root.processingSession; // eslint-disable-line no-undef
    if (session?.getState?.().status !== 'ready') return;
    const message = s.extractionApprovalRequired ? 'Ön yüzü kontrol edip onaylayın.' : 'Logo yüklendi.';
    line.textContent = message;
    const err = doc.getElementById('designError');
    if (err && err.textContent.trim() === PREPARING) { err.textContent = ''; err.hidden = true; }
  }
  function start() {
    doc.addEventListener('click', guard, true);
    root.setInterval(() => { check(); refreshStaleStatus(); }, 600);
    check();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Region preparation only. No OCR, semantic claim, generated pixels or customer templates. */
(function(root){'use strict';
const median=a=>{const b=Array.from(a).sort((x,y)=>x-y);return b[Math.floor(b.length/2)];};
function separate(data,w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<16||h<16||data.length!==w*h*4)return{ok:false,reason:'Alan çok küçük. Logonun çevresinde biraz boşluk bırakın.'};
 const edge=[],band=Math.max(1,Math.round(Math.min(w,h)*.02));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(x<band||y<band||x>=w-band||y>=h-band){const j=(y*w+x)*4;if(data[j+3]>240)edge.push([data[j],data[j+1],data[j+2]]);}
 if(edge.length<20)return{ok:false,reason:'Seçim kenarlarında yeterli zemin bulunamadı.'};
 const bg=[0,1,2].map(k=>median(edge.map(p=>p[k]))),distance=p=>Math.hypot(...p.map((v,k)=>v-bg[k])),errors=edge.map(distance).sort((a,b)=>a-b),noise=errors[Math.floor(errors.length*.9)];
 if(noise>30||errors.filter(v=>v<24).length/edge.length<.88)return{ok:false,reason:'Seçimin çevresi tek renk değil. Yalnız logo ve marka yazılarını, çevresinde boşluk kalacak şekilde seçin.'};
 const low=Math.max(8,noise+3),high=low+14,out=new Uint8ClampedArray(data.length);let retained=0,cut=0,soft=0,minX=w,minY=h,maxX=-1,maxY=-1;
 for(let i=0;i<w*h;i++){
  const j=i*4,d=Math.hypot(data[j]-bg[0],data[j+1]-bg[1],data[j+2]-bg[2]);
  const a=Math.max(0,Math.min(1,(d-low)/(high-low)))*data[j+3]/255;
  if(a<=0)continue;
  out[j]=data[j];out[j+1]=data[j+1];out[j+2]=data[j+2];out[j+3]=Math.round(a*255);
  const x=i%w,y=Math.floor(i/w);if(a>.25){retained++;if(x<band||y<band||x>=w-band||y>=h-band)cut++;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}if(a>0&&a<.9)soft++;
 }
 if(retained<12||retained/(w*h)<.002)return{ok:false,reason:'Bu alanda yeterince belirgin logo bulunamadı. Daha net bir kaynak gerekir.'};
 if(retained/(w*h)>.55)return{ok:false,reason:'Alan hâlâ fotoğraf veya dolu yüzey gibi görünüyor. Daha sade bir marka alanı seçin.'};
 if(cut>Math.max(2,retained*.005))return{ok:false,reason:'Baskı seçim kenarına taşıyor. Harfleri kesmemek için alanı biraz genişletin.'};
 // High-contrast chromatic alpha sanity check only; it cannot detect missing, faint or glare-obscured details.
 let chromatic=0,lost=0;for(let i=0;i<w*h;i++){const j=i*4,c=Math.max(data[j],data[j+1],data[j+2])-Math.min(data[j],data[j+1],data[j+2]);if(c>24&&Math.hypot(data[j]-bg[0],data[j+1]-bg[1],data[j+2]-bg[2])>high+5){chromatic++;if(out[j+3]<128)lost++;}}
 if(chromatic&&lost/chromatic>.05)return{ok:false,reason:'Renkli ayrıntı kaybı var; bu çıktı kullanılamaz.'};
 return{ok:true,data:out,background:bg,box:[minX,minY,maxX+1,maxY+1],coverage:retained/(w*h),softFraction:soft/Math.max(1,retained),noise};
}
function suggestBackground(rgb,isPhoto){const hi=Math.max(...rgb),lo=Math.min(...rgb),estimatedWhite=!!isPhoto&&lo>185&&hi-lo<32;return{rgb:estimatedWhite?[255,255,255]:rgb.slice(),estimatedWhite};}
const api={separate,suggestBackground};if(typeof module!=='undefined')module.exports=api;else root.BrandRegion=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Internal technical region tool only; never a required customer recovery step. */
function technicalRegionEnabled(){return false; /* Enable only in a separately reviewed internal debug build. */}
let regionOperation=0,regionSource=null,regionSourceData=null,regionQuad=null,regionResult=null,regionSelected=false,regionDrag=null,regionBusy=false;
const regionButton=document.createElement('button');regionButton.id='selectBrandRegion';regionButton.className='outline full';regionButton.textContent='Teknik alan düzenleyici';regionButton.hidden=true;document.querySelector('.simplePrimary').before(regionButton);
const regionPanel=document.createElement('section');regionPanel.id='brandRegionPanel';regionPanel.hidden=true;
regionPanel.innerHTML='<h1>Yalnız markanızı seçin</h1><p class="subtitle">Logo ve marka yazılarının çevresine bir kutu çizin. Kişi adı, telefon, menü ve ambalaj kenarları dışarıda kalsın.</p><canvas id="brandRegionCanvas" width="900" height="600" aria-label="Logo alanını seçmek için sürükleyin"></canvas><p class="hint">Köşeleri sürükleyerek eğik yüzeyi düzeltebilirsiniz. Logonun çevresinde biraz düz zemin bırakın.</p><p id="brandRegionMessage" class="actionHelp" role="status"></p><button id="previewBrandRegion" class="primary full" disabled>Seçtiğim logoyu göster</button><div id="brandRegionResult" hidden><div class="brandRegionCompare"><div><h2>Seçtiğiniz kaynak</h2><img id="brandRegionOriginal" alt="Seçilen kaynak alanı"></div><div><h2>Ayrılan logo</h2><div class="transparentGrid"><img id="brandRegionExtracted" alt="Zemini ayrılan marka önizlemesi"></div></div></div><p class="notice light">Tüm harfler, semboller ve renkli ayrıntılar duruyor mu? Eksik parçalar tamamlanmaz. Seçilen alanın kendi renkli zemini logo içinde korunur; masa, kumaş veya görsel zemini tüm ambalaja yayılmaz. Ambalaj varsayılan olarak beyazdır. Bu raster önizlemedir, vektör veya baskı dosyası değildir.</p><button id="applyBrandRegion" class="primary full">Bu logoyu ambalajda göster</button></div><button id="cancelBrandRegion" class="back">← Tasarıma dön</button>';
$('design').before(regionPanel);
const regionCanvas=$('brandRegionCanvas'),regionCtx=regionCanvas.getContext('2d');
function invalidateRegionResult(){regionOperation++;regionResult=null;$('brandRegionResult').hidden=true;$('applyBrandRegion').disabled=true;$('previewBrandRegion').disabled=!regionSelected||regionBusy;}
function regionPlacement(){const scale=Math.min((regionCanvas.width-20)/regionSource.width,(regionCanvas.height-20)/regionSource.height);return{scale,x:(regionCanvas.width-regionSource.width*scale)/2,y:(regionCanvas.height-regionSource.height*scale)/2};}
function paintBrandRegion(){if(!regionSource)return;const t=regionPlacement();regionCtx.clearRect(0,0,regionCanvas.width,regionCanvas.height);regionCtx.drawImage(regionSource,t.x,t.y,regionSource.width*t.scale,regionSource.height*t.scale);if(!regionQuad)return;const p=regionQuad.map(q=>({x:t.x+q.x*regionSource.width*t.scale,y:t.y+q.y*regionSource.height*t.scale}));regionCtx.beginPath();p.forEach((q,i)=>i?regionCtx.lineTo(q.x,q.y):regionCtx.moveTo(q.x,q.y));regionCtx.closePath();regionCtx.strokeStyle='#0875f2';regionCtx.lineWidth=3;regionCtx.stroke();for(const q of p){regionCtx.beginPath();regionCtx.arc(q.x,q.y,13,0,Math.PI*2);regionCtx.fillStyle='#fff';regionCtx.fill();regionCtx.stroke();}}
function brandRegionPoint(e){const r=regionCanvas.getBoundingClientRect(),t=regionPlacement();return{x:Math.max(0,Math.min(1,((e.clientX-r.left)*regionCanvas.width/r.width-t.x)/(regionSource.width*t.scale))),y:Math.max(0,Math.min(1,((e.clientY-r.top)*regionCanvas.height/r.height-t.y)/(regionSource.height*t.scale)))};}
regionCanvas.onpointerdown=e=>{if(!regionSource||regionBusy)return;const p=brandRegionPoint(e),r=regionCanvas.getBoundingClientRect(),t=regionPlacement(),near=regionQuad?.findIndex(q=>Math.hypot((q.x-p.x)*regionSource.width*t.scale,(q.y-p.y)*regionSource.height*t.scale)<30*900/r.width)??-1;regionDrag={index:near,start:p};regionCanvas.setPointerCapture(e.pointerId);};
regionCanvas.onpointermove=e=>{if(!regionDrag)return;const p=brandRegionPoint(e);if(regionDrag.index>=0)regionQuad[regionDrag.index]=p;else{const a=regionDrag.start;regionQuad=[{x:Math.min(a.x,p.x),y:Math.min(a.y,p.y)},{x:Math.max(a.x,p.x),y:Math.min(a.y,p.y)},{x:Math.max(a.x,p.x),y:Math.max(a.y,p.y)},{x:Math.min(a.x,p.x),y:Math.max(a.y,p.y)}];}regionSelected=true;invalidateRegionResult();$('brandRegionMessage').textContent='Seçim değişti. Önizlemeyi yeniden kontrol edin.';paintBrandRegion();};
regionCanvas.onpointerup=regionCanvas.onpointercancel=()=>{regionDrag=null;};
regionButton.onclick=async()=>{
 if(!technicalRegionEnabled())return;
 if(state.designProcessing){showDesignIssue();return;}
 const operation=++regionOperation,ticket=++loading;invalidateQuote();
 try{
  if(state.extractionSourceLimited)throw Error('Bu fotoğraftaki marka ayrıntılarının tamamı güvenle ayrılamadı. Alan seçerek bu belirsizliği atlayamayız; daha net kaynak yükleyin.');const source=selectedPdfLogoFile||lastUploadedFile;if(!source)throw Error('Önce bir görsel yükleyin.');
  let data;if(/\.svg$/i.test(source.name)){data=svgSafe(await source.text()).data;}else if(/\.pdf$/i.test(source.name)){throw Error('Önce PDF içinden bir sayfa seçin.');}else data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(source);});
  const img=await loadImage(data);if(operation!==regionOperation||ticket!==loading)return;
  status('');regionSource=img;regionCanvas.width=900;regionCanvas.height=Math.max(400,Math.min(1800,Math.round(900*img.height/img.width)));regionSourceData=data;regionQuad=null;regionSelected=false;regionBusy=false;invalidateRegionResult();
  for(const id of ['uploadStart','design','pricing','summary','pdfPicker','photoEditor'])$(id).hidden=true;
  regionPanel.hidden=false;$('brandRegionMessage').textContent='Logoyu çevreleyen alanı parmağınızla veya fareyle çizin.';paintBrandRegion();window.scrollTo({top:0,behavior:'smooth'});
 }catch(e){status(e.message);}
};
$('previewBrandRegion').onclick=async()=>{
 if(!regionSelected||regionBusy)return;invalidateRegionResult();const operation=regionOperation,ticket=loading;regionBusy=true;$('previewBrandRegion').disabled=true;$('brandRegionMessage').textContent='Seçtiğiniz alandaki zemin ayrılıyor…';
 try{
  await new Promise(resolve=>requestAnimationFrame(resolve));
  const rectified=PhotoReference.rectify(regionSource,regionQuad),cx=rectified.getContext('2d',{willReadFrequently:true}),pixels=cx.getImageData(0,0,rectified.width,rectified.height),result=BrandRegion.separate(pixels.data,pixels.width,pixels.height);
  if(operation!==regionOperation||ticket!==loading)return;
  if(!result.ok)throw Error(result.reason);
  const layer=document.createElement('canvas');layer.width=pixels.width;layer.height=pixels.height;layer.getContext('2d').putImageData(new ImageData(result.data,pixels.width,pixels.height),0,0);
  const sourceHex=BackgroundAnalysis.hex(result.background),ground=BrandRegion.suggestBackground(result.background,photoSourceFiles.has(lastUploadedFile));
  // Explicitly selected, uniform-edge brand ROI only. Preserve original pixels of
  // its colored local field instead of erasing inverse letters/holes or inventing
  // a flat field from a table/fabric sample. Never widen back to the source photo.
  const localPanelPreserved=!ground.estimatedWhite&&sourceHex!=='#ffffff';
  const cut=document.createElement('canvas'),b=result.box;
  if(localPanelPreserved){cut.width=rectified.width;cut.height=rectified.height;cut.getContext('2d').drawImage(rectified,0,0);}
  else{cut.width=b[2]-b[0]+12;cut.height=b[3]-b[1]+12;cut.getContext('2d').drawImage(layer,b[0],b[1],b[2]-b[0],b[3]-b[1],6,6,b[2]-b[0],b[3]-b[1]);}
  const blob=await new Promise(resolve=>cut.toBlob(resolve,'image/png'));if(operation!==regionOperation||ticket!==loading)return;if(!blob)throw Error('Önizleme oluşturulamadı.');
  regionResult={file:new File([blob],'secilen-marka.png',{type:'image/png'}),background:result.background,quad:regionQuad.map(p=>({...p})),source:regionSourceData,isPhoto:photoSourceFiles.has(lastUploadedFile),localPanelPreserved};
  $('brandRegionOriginal').src=rectified.toDataURL('image/png');$('brandRegionExtracted').src=cut.toDataURL('image/png');$('brandRegionResult').hidden=false;$('applyBrandRegion').disabled=false;
  $('brandRegionMessage').textContent='Alanı siz seçtiniz; uygulama yalnız zemin ayrımını yaptı. Sonucu kaynakla karşılaştırın.';
 }catch(e){if(operation===regionOperation)$('brandRegionMessage').textContent=e.message;}
 finally{if(operation===regionOperation){regionBusy=false;$('previewBrandRegion').disabled=!regionSelected;}}
};
$('applyBrandRegion').onclick=async()=>{
 if(!regionResult||regionBusy)return;const result=regionResult,operation=regionOperation,expected=loading+1;regionBusy=true;$('applyBrandRegion').disabled=true;
 try{await logoFileHandler({target:{files:[result.file],value:''}});if(operation!==regionOperation||loading!==expected)return;
  applySourceGroundScope('selected-brand-region');state.regionBgSuggestedWhite=false;state.extractionApproximate=true;state.extractionSourceLimited=false;state.extractionApprovalRequired=true;state.designBlocked=false;state.logoName='Seçilen marka alanı (önizleme)';state.screenCropApplied=false;state.screenSelectionRequired=false;state.technicalFrameProposed=false;recordManualRegionResult(result);state.regionSource=result.source;state.regionQuad=result.quad;regionPanel.hidden=true;invalidateQuote();refresh();go(1);status('Seçtiğiniz logo ambalajda. Tüm marka ayrıntılarını kontrol edin; seçilen alanın zemini tüm ambalaja yayılmadı.');
 }finally{if(operation===regionOperation){regionBusy=false;$('applyBrandRegion').disabled=!regionResult;}}
};
$('cancelBrandRegion').onclick=()=>{cancelRegionEditing();regionOperation++;regionBusy=false;regionPanel.hidden=true;go(1);};
const beforeRegionGo=go;go=function(n){if(n!==0)regionPanel.hidden=true;return beforeRegionGo(n);};
function resetRegionEditor(){regionOperation++;regionBusy=false;regionPanel.hidden=true;regionSource=null;regionResult=null;}
const beforeRegionSync=syncSimpleUI;syncSimpleUI=function(){beforeRegionSync();regionButton.hidden=!technicalRegionEnabled()||!lastUploadedFile||step!==1;if(!technicalRegionEnabled())regionPanel.hidden=true;if(state.whiteCarrierWhiteOnly){extractionNotice.textContent='Beyaz ambalaj üzerinde marka alanı önerildi. Tüm harfleri, simgeleri ve yönünü kontrol edin. Renkli zemine geçiş bu fotoğraf için desteklenmiyor; özgün logo gerekir.';}else if(state.technicalFrameProposed){extractionNotice.textContent='Dış çizgi hariç marka alanı önerildi. Orijinal görselle karşılaştırın: dış çizgi markanızın bir parçasıysa ve eksikse onaylamayın. Çerçeve, logo ve tüm marka yazıları korunmuşsa tasarımı onaylayın.';}else if(state.screenCropApplied){extractionNotice.textContent='Telefon ekranı kontrolleri ayrılarak marka alanı önerildi. Logo, çerçeve ve tüm marka yazıları korunmuş mu kontrol edin. Kesilmiş veya eksik parçalar tamamlanmaz; eksikse tasarımı onaylamayın.';}else if(state.regionBgSuggestedWhite){extractionNotice.textContent='Fotoğraftaki açık nötr yüzey için beyaz zemin önerildi. Işık etkisiyle gerçek beyaz / krem ayrımı kesin değildir; zemin rengini değiştirebilirsiniz. İnce çizgileri ve yazıları kontrol edin.';}else extractionNotice.textContent='Fotoğraftan ayrılan önizleme: ince çizgileri ve tüm yazıları kontrol edin. Renkler yaklaşık; vektörel veya baskıya hazır dosya değildir.';extractionNotice.textContent+=' Bu yalnız önizlemedir. Baskıya hazırlık çalışması sipariş onayınızdan sonra ayrıca yapılır.';};
// Any content/layout change invalidates the old visual approval and quote. Contact edits retain their own guard.
function designFingerprint(){return JSON.stringify([globalThis.selectedProductId||'BM12',state.quoteSource,state.logoDesign,state.logoDesignEditing,state.textDesign,state.textDesignEditing,state.sourcePhoto,state.logo,state.photoLayout,state.bg,state.filmFinish||'',state.bgPantone,state.color,state.recolorApplied,state.removeWhite,state.size,state.rotation,state.x,state.y,state.text,state.textColor,state.textPantone,state.font,state.textSize,state.tx,state.ty,state.removed]);}
let approvedDesignFingerprint=null;
const beforeRegionRefresh=refresh;refresh=function(){syncProcessingDesign();return beforeRegionRefresh();};
approveInk.onclick=()=>{if(!canReviewExtractedArtwork())return;if(state.designProcessing||state.designBlocked||state.extractionSourceLimited){showDesignIssue();return;}if(!approveCurrentDesign())return;state.extractionApprovalRequired=false;refresh();go(2);};
// Release label is owned by app.js and the single app-release meta.

const technicalCompare=document.createElement('div');technicalCompare.id='technicalCompare';technicalCompare.className='brandRegionCompare';technicalCompare.hidden=true;
for(const [id,label]of [['technicalOriginal','Yüklediğiniz orijinal'],['technicalProposed','Önerilen marka alanı']]){const box=document.createElement('div'),title=document.createElement('h2'),img=document.createElement('img');title.textContent=label;img.id=id;img.alt=label;box.append(title,img);technicalCompare.append(box);}
extractionNotice.after(technicalCompare);
const syncBeforeTechnicalCompare=syncSimpleUI;syncSimpleUI=function(){syncBeforeTechnicalCompare();technicalCompare.hidden=!(state.technicalFrameProposed||state.whiteCarrierWhiteOnly)||step!==1;if(!technicalCompare.hidden){$('technicalOriginal').src=state.sourcePhoto;$('technicalProposed').src=state.logo;}};
;
// Estimate printing separations from artwork pixels, never the shaded mockup.
let printInkKey=null,printInkEstimate=null,printInkManual=false,frontInkStatus="unknown",frontMonochrome=false,frontArtworkInkEstimate=null;
// A sampled source field and its matching proposed package ground are one ink
// role, even when JPEG/core sampling differs by one RGB channel. Manual colors
// and unrelated artwork retain their separate identities.
function canonicalSourceGroundPalette(estimate,pixels,width,height){const ground=state.groundScope,source=globalThis.processingSession?.getState?.().source?.sha256;if(!source||ground?.sourceIdentity!==source||ground.customerChosen||!(ground.packageGroundProposed||ground.sourceGroundVerified)||state.recolorApplied||state.photoLayout)return estimate;return globalThis.SourcePackageGround?.canonicalGroundPalette?.(pixels,width,height,estimate,state.bg)||estimate;}
function printInkFingerprint(){const live=typeof processingSession!=='undefined'&&typeof processingSession.getState==='function'?processingSession.getState():null;return JSON.stringify([live&&[live.status,live.operationId,live.designRevision,live.result?.extractionRevision,live.source?.sha256,live.fingerprint,live.approval?.designRevision],state.processingResult?.source?.sha256,state.processingResult?.flatPrintProposal?.actualProposedPalette,state.processingResult?.flatPrintProposal?.proposedInkCount,state.quoteSource,state.sourcePhoto,state.photoQuoteBg,state.logo,state.photoLayout,state.screenCropApplied,state.technicalFrameProposed,state.extractionApproximate,state.extractionApprovalRequired,state.processingResult?.method,state.processingResult?.flatPrintProposal?.outputPixelSHA256,state.removed,state.removeWhite,state.bg,state.bgPantone,state.recolorApplied,state.color,state.textPending?'':state.text,state.textColor,state.textPantone,typeof rearQuoteSnapshot==='function'?rearQuoteSnapshot():null,globalThis.MultiLogo?.fingerprint('front')||null]);}
let frontInkNoteText='';
// Klişe sayımındaki zemin: Pantone zemin talebi varsa onun yaklaşık rengi, eşleme yoksa null
// (CombinedInks bunu "zemin bilinmiyor" sayar; klişe belirlenecek, fiyat klişesiz ara toplam olur).
function inkGroundColor(){const ground=typeof pantoneGroundInk==='function'?pantoneGroundInk():null;return ground?ground.color:state.bg;}
function pantoneGroundNote(){const ground=typeof pantoneGroundInk==='function'?pantoneGroundInk():null;if(!ground)return '';return ground.color?'Zemin Pantone rengi klişe hesabına dahil edildi. ':'Zemin Pantone kodu yaklaşık renk listesinde eşleşmedi; zemin klişesi belirlenecek ve fiyata henüz dahil değil. ';}
function cleanNeutralArtwork(data,w,h){if(!data)return false;let n=0,dark=0,colored=0;for(let i=0;i<data.length;i+=4){if(data[i+3]<220)continue;const r=data[i],g=data[i+1],b=data[i+2];if(Math.min(r,g,b)>238)continue;n++;if(Math.max(r,g,b)-Math.min(r,g,b)>18)colored++;if(Math.max(r,g,b)<120)dark++;}return n>=20&&dark>=10&&colored===0;}
function neutralArtworkInk(data){const bins=new Map();for(let i=0;i<data.length;i+=4){const rgb=[data[i],data[i+1],data[i+2]];if(data[i+3]<220||Math.max(...rgb)>=120||Math.max(...rgb)-Math.min(...rgb)>18)continue;const color='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');bins.set(color,(bins.get(color)||0)+1);}return [...bins.entries()].sort((a,b)=>b[1]-a[1])[0]?.[0]||null;}
// Near-white overshoot is not substrate: only tiny components beside verified
// light-gray solid cores may be JPEG ringing. Lines/patches remain unresolved.
function paleCoreEdgeRemnants(data,w,h,estimate){
 if(estimate?.uncertain||estimate?.method!=='accepted-artwork-core-palette')return false;
 const anchors=(estimate.colors||[]).map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))).filter(c=>Math.min(...c)>210&&Math.max(...c)<238&&Math.max(...c)-Math.min(...c)<18);
 if(!anchors.length)return false;
 const pale=p=>data[p*4+3]>=220&&Math.min(data[p*4],data[p*4+1],data[p*4+2])>=238&&Math.max(data[p*4],data[p*4+1],data[p*4+2])<255;
 const seen=new Uint8Array(w*h);
 for(let p=0;p<w*h;p++){
  if(seen[p]||!pale(p))continue;
  const component=[p];seen[p]=1;
  for(let n=0;n<component.length;n++){const q=component[n],x=q%w,y=Math.floor(q/w);
   for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){const xx=x+dx,yy=y+dy,j=yy*w+xx;if(xx<0||yy<0||xx>=w||yy>=h||seen[j]||!pale(j))continue;seen[j]=1;component.push(j);}
   if(component.length>3)return false;
  }
  for(const q of component){const x=q%w,y=Math.floor(q/w);let near=false;
   for(let dy=-6;dy<=6&&!near;dy++)for(let dx=-6;dx<=6&&!near;dx++){const xx=x+dx,yy=y+dy;if(xx<1||yy<1||xx>=w-1||yy>=h-1)continue;const j=(yy*w+xx)*4,c=[data[j],data[j+1],data[j+2]];
    if(data[j+3]<220||!anchors.some(a=>Math.hypot(...a.map((v,k)=>v-c[k]))<=12))continue;
    near=true;
   }
   if(!near)return false;
  }
 }
 return true;
}
function stablePaleRun(data,w,h,confirmedWhiteCarrier=false){
 const pale=p=>data[p*4+3]>=220&&Math.min(data[p*4],data[p*4+1],data[p*4+2])>=238&&Math.max(data[p*4],data[p*4+1],data[p*4+2])<255;
 for(let p=0;p<w*h;p++){if(!pale(p))continue;const px=p%w,py=Math.floor(p/w);
  for(const [dx,dy] of [[1,0],[0,1],[1,1],[-1,1]]){
   const points=[0,1,2,3].map(n=>[px+dx*n,py+dy*n]);
   if(!points.every(([xx,yy])=>xx>=0&&xx<w&&yy<h&&pale(yy*w+xx)&&[0,1,2].every(k=>Math.abs(data[(yy*w+xx)*4+k]-data[p*4+k])<=1)))continue;
   // A confirmed white-matte edge has both transparent carrier and actual
   // darker ink immediately beside it. Embedded or detached pale lines do not.
   const matteEdge=confirmedWhiteCarrier&&points.every(([x,y])=>{let transparent=false,ink=false;
    for(let sy=-2;sy<=2;sy++)for(let sx=-2;sx<=2;sx++){const xx=x+sx,yy=y+sy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const j=(yy*w+xx)*4;if(data[j+3]===0||(data[j]===255&&data[j+1]===255&&data[j+2]===255))transparent=true;if(data[j+3]>=220&&Math.min(data[j],data[j+1],data[j+2])<238)ink=true;}
    return transparent&&ink;
   });
   if(!matteEdge)return true;
  }
 }return false;
}
function paleForegroundUnresolved(data,w,h,confirmedWhiteCarrier=false,nativeEstimate=null){
 if(!data)return false;let transparent=false,pale=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]===0)transparent=true;if(data[i+3]>=220&&Math.min(data[i],data[i+1],data[i+2])>=238&&Math.max(data[i],data[i+1],data[i+2])<255)pale++;}
 if(!transparent)return false;
 if(stablePaleRun(data,w,h,confirmedWhiteCarrier))return true;
 if(pale<=8)return false;
 // Native-alpha pale artwork remains unresolved unless verified gray cores
 // spatially explain tiny ringing. Confirmed white carrier permits matte remnants.
 // A stable pale patch is still potential ink, not free white substrate.
 if(!confirmedWhiteCarrier||!w||!h)return !paleCoreEdgeRemnants(data,w,h,nativeEstimate);
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const i=(y*w+x)*4;if(data[i+3]<220||Math.min(data[i],data[i+1],data[i+2])<238||Math.max(data[i],data[i+1],data[i+2])>=255)continue;
  let stable=true;for(let dy=-2;dy<=2&&stable;dy++)for(let dx=-2;dx<=2&&stable;dx++){const j=((y+dy)*w+x+dx)*4;if(data[j+3]<220)stable=false;for(let k=0;k<3;k++)if(data[j+k]===255||Math.abs(data[j+k]-data[i+k])>1)stable=false;}
  if(stable)return true;
 }
 return false;
}
const rearAnalyzedInkCache=new WeakMap();
function acceptedRearInkPalette(prepared){
 if(!prepared?.data||!prepared.width||!prepared.height)return undefined;
 const proposal=prepared.flatPrintProposal;
 if(proposal?.method==='rear-canonical-flat-proposal-v1'){
  const fail=()=>({count:null,colors:[],uncertain:true,method:'unverified-rendered-rear-proposal'}),colors=proposal.actualProposedPalette;
  if(proposal.renderedPixelsVerified!==true||proposal.alphaUnchanged!==true||proposal.whiteIsSubstrate!==true||typeof rearContent==='undefined'||proposal.sourceSHA256!==rearContent.sponsorHash||!['sourceSHA256','sourcePixelSHA256','outputPixelSHA256'].every(k=>/^[a-f0-9]{64}$/i.test(proposal[k]||'')))return fail();
  if(!Array.isArray(colors)||!colors.length||colors.length>3||proposal.proposedInkCount!==colors.length||Array.from(colors).some(c=>!/^#[a-f0-9]{6}$/i.test(c)||c.toLowerCase()==='#ffffff')||new Set(colors.map(c=>c.toLowerCase())).size!==colors.length)return fail();
  const {width,height,canvas,data}=prepared;if(!canvas||canvas.width!==width||canvas.height!==height||width*height>4000000||data.length!==width*height*4)return fail();
  const actual=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,width,height).data,rgb=colors.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),seen=new Set();
  for(let i=0;i<actual.length;i+=4){if([0,1,2,3].some(k=>actual[i+k]!==data[i+k]))return fail();if(actual[i+3]!==255||[0,1,2].every(k=>actual[i+k]===255))continue;const index=rgb.findIndex(c=>c.every((v,k)=>v===actual[i+k]));if(index<0)return fail();seen.add(index);}
  if(seen.size!==colors.length)return fail();
  return {count:colors.length,colors:colors.map(c=>c.toLowerCase()),uncertain:false,inkIdentity:'verified-rendered-flat-palette',method:'approved-rendered-rear-proposal'};
 }
 if(!rearAnalyzedInkCache.has(prepared)){
  const estimate=PrintInks.estimate(prepared.data,prepared.width,prepared.height,{acceptedArtwork:true});
  // Only source-verified white background from the ready-graphic path may
  // explain pale JPEG edge remnants. Native alpha and stable pale ink remain
  // unresolved; a method name alone is not white-carrier evidence.
  const confirmedWhiteCarrier=prepared.method==='ready-flat-graphic-source-pixels'&&Array.isArray(prepared.background)&&prepared.background.length===3&&prepared.background.every(v=>Number.isFinite(v)&&v>=245&&v<=255)&&Math.max(...prepared.background)-Math.min(...prepared.background)<=12;
  if(paleForegroundUnresolved(prepared.data,prepared.width,prepared.height,confirmedWhiteCarrier,estimate))estimate.uncertain=true;
  rearAnalyzedInkCache.set(prepared,estimate);
 }
 return rearAnalyzedInkCache.get(prepared);
}
function rearInkBaseInput(){
 const prepared=typeof rearSponsorPrepared!=='undefined'?rearSponsorPrepared:null;
 const sponsor=prepared?{status:'estimated',inkSamples:prepared.inkSamples||[],method:prepared.method,recolor:rearSponsorRecolor||null,palette:acceptedRearInkPalette(prepared)}:{status:'none'};
 if(typeof rearSponsorFailure!=='undefined'&&(rearSponsorFailure||rearSponsorReview||rearSponsorPending))sponsor.status='unknown';
 return {front:{status:frontInkStatus,colors:frontArtworkInkEstimate?.colors||[],monochrome:false,inkIdentity:frontArtworkInkEstimate?.inkIdentity},frontTextColor:state.text&&!state.textPending?state.textColor:null,background:inkGroundColor(),additional:globalThis.MultiLogo?.palettes()||[],rear:{textColor:null,qr:false,sponsor}};
}
function baseRearInkEstimate(){return typeof CombinedInks==='undefined'?{status:'unknown',count:null}:CombinedInks.estimate(rearInkBaseInput());}
function allowedTextPalette(side='rear'){
 const input=rearInkBaseInput();
 if(side==='front'&&typeof rearContent!=='undefined'&&['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim())&&rearContent.inkColor)input.rear.textColor=rearContent.inkColor;
 if(side==='front')input.frontTextColor=null;
 const base=CombinedInks.estimate(input);
 return {status:base.status,colors:base.actualInkColors||base.colors||[],count:base.count};
}
function textColorAllowed(color,side='rear'){
 if(typeof PrintPolicy==='undefined')return true;
 const palette=allowedTextPalette(side);
 return PrintPolicy.permitsTextColor(palette.colors,color);
}
function currentFlexoProductionPolicy(){
 if(typeof FlexoPolicy==='undefined'||!state.logo||state.removed||state.photoLayout||state.designProcessing||state.designBlocked||state.extractionSourceLimited)return null;
 // Lighting on a photographic extraction is not evidence of an artwork gradient.
 const nativeArtwork=!state.extractionApproximate;
 const content=nativeArtwork?frontArtworkInkEstimate?.contentEvidence?.content||'unknown':'unknown';
 const policy=FlexoPolicy.evaluate({substrate:'white-opp',sourceRole:'original-artwork',inkEvidence:'rgb-estimate',artwork:{content}});
 const adaptationRequired=content==='continuous-gradient';
 return {...policy,content,adaptationRequired,visualPreviewOnly:adaptationRequired,notice:adaptationRequired?'Bu görselin baskı önizlemesi için renk uyarlaması gerekiyor. Sürekli degrade bu üretimde desteklenmiyor; tram yalnız üreticinin bu işe özel doğruladığı sınırlı uygulamalarda değerlendirilebilir.':''};
}
// Visual acceptance and unknown press separation are independent. A partial
// quote is permitted only for the current accepted pixels/source, never stale
// extraction output or a guessed manual count.
function referenceInkDeclarationKey(){return JSON.stringify([processingSession.getState().source?.sha256,designFingerprint(),state.photoQuoteBg,typeof rearQuoteSnapshot==='function'?rearQuoteSnapshot():null]);}
function referenceDeclaredInkCount(){const d=state.referenceInkDeclaration;return d&&d.key===referenceInkDeclarationKey()&&Number.isInteger(d.count)&&d.count>=1&&d.count<=3?d.count:null;}
function currentReferenceInkReady(){
 if(typeof isReferencePreview!=='function'||!isReferencePreview()||!state.sourcePhoto||state.designProcessing||state.designBlocked||state.productAssetPending||state.productAssetFailure||state.productReviewRequired)return false;
 if(typeof processingSession==='undefined'||typeof designFingerprint!=='function'||!globalThis.ReferenceRecovery?.current())return false;
 const live=processingSession.getState(),record=state.processingResult,fingerprint=designFingerprint();
 return live.status==='ready'&&!live.error&&record?.method==='source-reference'&&!!live.result&&live.fingerprint===fingerprint&&live.result.designRevision===live.designRevision&&record.operation?.operationId===live.operationId&&record.extractionRevision===live.result.extractionRevision&&/^[a-f0-9]{64}$/i.test(live.source?.sha256||'')&&record.source?.sha256===live.source.sha256&&live.result.source?.sha256===live.source.sha256;
}
function knownExtraInkLimit(estimate){
 if(frontArtworkInkEstimate?.uncertain===false&&Number.isInteger(frontArtworkInkEstimate.count)&&frontArtworkInkEstimate.count>PrintPolicy.MAX_PRINT_INKS)return frontArtworkInkEstimate.count;
 if(estimate?.status==='estimated'&&Number.isInteger(estimate.count)&&estimate.count>PrintPolicy.MAX_PRINT_INKS)return estimate.count;
 // For an unknown photo/reference, its RGB clusters are not known inks. Only
 // separately established rear/additional/text/background inks can cap it.
 const input=rearInkBaseInput();if(frontInkStatus!=='estimated')input.front={status:'estimated',colors:[],monochrome:false};
 if(typeof rearContent!=='undefined'&&['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim())&&rearContent.inkColor)input.rear.textColor=rearContent.inkColor;
 const known=CombinedInks.estimate(input);
 return (known.colors?.length||0)>PrintPolicy.MAX_PRINT_INKS?known.colors.length:null;
}
function currentPrintPolicy(){
 if(typeof isDeclaredQuote==='function'&&isDeclaredQuote())return {blocked:false}; // The independent declaration gate is not an artwork policy bypass.
 if(typeof PrintPolicy==='undefined'||(typeof isUnprinted==='function'&&isUnprinted()))return {blocked:false};
 const textContrast=globalThis.AdaptedPhotoUI?.contrastIssue()||globalThis.HijyenLabLogoDesignUI?.contrastIssue()||globalThis.HijyenLabTextDesignUI?.contrastIssue();if(textContrast)return {blocked:true,count:null,status:'unreadable-text',reason:textContrast};
 const originalKnown=state.processingResult?.referenceKnownActualInkCount??state.processingResult?.flatPrintProposal?.originalKnownActualInkCount;
 if(Number.isInteger(originalKnown)&&originalKnown>PrintPolicy.MAX_PRINT_INKS&&!(state.processingResult?.flatPrintProposal?.method==='source-flat-flexo-proposal-v1'&&approvedFlatPhotoPalette(null,0,0,true)))return PrintPolicy.evaluate({count:originalKnown,status:'estimated'});
 const input=rearInkBaseInput();
 if(typeof rearContent!=='undefined'&&['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim())&&rearContent.inkColor)input.rear.textColor=rearContent.inkColor;
 const estimate=CombinedInks.estimate(input);
 const hasArtwork=!!((state.logo&&!state.removed)||state.photoLayout||(typeof isReferencePreview==='function'&&isReferencePreview()));
 let result=PrintPolicy.evaluate({...estimate,hasArtwork,detectedCount:frontArtworkInkEstimate?.count??null,count:estimate.count??(estimate.colors?.length>PrintPolicy.MAX_PRINT_INKS?estimate.colors.length:null)});
 const production=currentFlexoProductionPolicy();
 if(production?.adaptationRequired&&!(Number.isInteger(result.count)&&result.count>PrintPolicy.MAX_PRINT_INKS))return {...result,blocked:true,count:null,status:'contact-required',reason:production.notice,production};
 const selected=$('inks').value===''?null:Number($('inks').value);
 const selectedResult=PrintPolicy.evaluate({count:selected,status:selected===null?'unknown':'estimated'});
 const knownOverLimit=knownExtraInkLimit(estimate);
 if(knownOverLimit!==null)return PrintPolicy.evaluate({count:knownOverLimit,status:'estimated'});
 if(selectedResult.blocked)return selectedResult;
 const reference=typeof isReferencePreview==='function'&&isReferencePreview();
 if(reference&&currentReferenceInkReady()&&referenceDeclaredInkCount()===selected&&selected!==null)return {blocked:false,count:selected,status:'customer-declared',reason:'Müşteri renk beyanına göre ön fiyat; otomatik renk ölçümü veya baskı onayı değildir.'};
 const unknown=reference||frontInkStatus==='unknown'||estimate.status==='unknown';
 if(unknown&&selected===null&&(reference?currentReferenceInkReady():currentVisualArtworkReady()))result={blocked:false,count:null,status:'partial-excludes-plate',reason:'Baskı renkleri teknik incelemede; yalnız ürün ve kargo ara toplamı. Klişe ve KDV hariç; kesin teklif değildir.'};
 return result;
}
function printPolicyError(){const policy=currentPrintPolicy();return policy.blocked?policy.reason:'';}
// A current, accepted idea preview is not approval of separations or pricing.
// Use the processing authority, never a source-kind label alone, to reject stale
// outputs left on screen during replacement, failure, cancellation or selection.
function currentVisualArtworkReady(previewOnly=false){
 if(!state.logo||state.removed||state.photoLayout||typeof logoImg==='undefined'||!logoImg||!(logoImg.width>0&&logoImg.height>0))return false;
 if(state.designProcessing||state.designBlocked||state.extractionSourceLimited||(!previewOnly&&state.extractionApprovalRequired)||state.screenSelectionRequired||state.bgDecisionPending||state.productAssetPending||state.productAssetFailure||state.productReviewRequired||(state.textPending&&state.text?.trim()))return false;
 if(['unsupported','candidate','photo-region','photo','screen'].includes(state.sourceKind))return false;
 if(typeof designIssue!=='function'||designIssue(previewOnly)||typeof designFingerprint!=='function'||typeof processingSession==='undefined')return false;
 const live=processingSession.getState(),record=state.processingResult,result=live.result,fingerprint=designFingerprint();
 if(live.status!=='ready'||live.error||!record||!result||live.fingerprint!==fingerprint||result.designRevision!==live.designRevision)return false;
 if(result.operation?.operationId!==live.operationId||record.operation?.operationId!==live.operationId||record.extractionRevision!==result.extractionRevision)return false;
 if(!/^[a-f0-9]{64}$/i.test(result.source?.sha256||'')||record.source?.sha256!==result.source.sha256||live.source?.sha256!==result.source.sha256)return false;
 if(result.status==='needs-selection'||!result.method||!result.frame?.width||!result.frame?.height)return false;
 return previewOnly||!state.extractionApproximate||processingSession.isApproved(fingerprint);
}
function visualPreviewPolicyError(){
 const policy=currentPrintPolicy();if(!policy.blocked)return '';
 const front=typeof frontArtworkInkEstimate==='undefined'?null:frontArtworkInkEstimate,combined=typeof printInkEstimate==='undefined'?null:printInkEstimate;
 // A provisional photo/shadow cluster count is not confirmed extra ink. Keep
 // its financial block, but do not turn it into a visual-completeness verdict.
 const knownOverLimit=(Number.isInteger(policy.count)&&policy.count>3)||(front?.uncertain===false&&Number.isInteger(front.count)&&front.count>3)||(combined?.uncertain===false&&((Number.isInteger(combined.count)&&combined.count>3)||(combined.colors?.length||0)>3));
 if(!knownOverLimit&&frontInkStatus==='unknown'&&policy.count===null&&currentVisualArtworkReady())return '';
 return policy.reason;
}
function pendingFlatPhotoNotice(){
 if(state.extractionApprovalRequired!==true)return '';
 const palette=approvedFlatPhotoPalette(null,0,0,true);
 const count=palette?CombinedInks.estimate({front:{status:'estimated',colors:palette.colors,inkIdentity:palette.inkIdentity},background:typeof inkGroundColor==='function'?inkGroundColor():state.bg}).count:null;
 return Number.isInteger(count)?`Logo önizlemesi ${count} baskı rengiyle hazır; tasarımınızı onaylayarak devam edin.`:'';
}
function deferUncertainPrintNotice(policy){return policy?.blocked===true&&policy.count===null&&state.extractionApprovalRequired===true&&!!state.logo&&!state.removed&&!state.designBlocked&&!state.designProcessing&&!state.extractionSourceLimited;}
function syncPrintPolicyNotice(){
 if(typeof document==='undefined'||typeof document.querySelector!=='function'||typeof PrintPolicy==='undefined')return;
 const policy=currentPrintPolicy(),previewNotice=policy.count===null?pendingFlatPhotoNotice():'';let panel=document.querySelector('#printPolicyNotice');
 if(!panel&&policy.blocked){
  panel=document.createElement('section');panel.id='printPolicyNotice';panel.className='notice';panel.setAttribute('role','status');
  const message=document.createElement('p');message.dataset.policyMessage='';
  const whatsapp=document.createElement('button');whatsapp.type='button';whatsapp.id='printInksWhatsApp';whatsapp.className='primary';whatsapp.textContent='WhatsApp’tan görüşelim';whatsapp.onclick=()=>document.querySelector('#contactWhatsApp')?.click();
  const telephone=document.createElement('button');telephone.type='button';telephone.className='outline';telephone.textContent='Telefonla ara';telephone.onclick=()=>document.querySelector('#contactTelephone')?.click();
  panel.append(message,whatsapp,telephone);document.querySelector('#status')?.before(panel);
 }
 if(panel){panel.hidden=!policy.blocked||deferUncertainPrintNotice(policy);if(policy.blocked){panel.querySelector('[data-policy-message]').textContent=previewNotice||policy.reason;for(const button of panel.querySelectorAll('button'))button.hidden=!!previewNotice;
  const candidates=[document.querySelector('#rearToPrice'),document.querySelector('#review'),document.querySelector('.simplePrimary'),document.querySelector('#next')];
  const target=candidates.find(node=>node&&!node.hidden&&!node.closest('[hidden]')&&node.getClientRects?.().length);
  if(target)target.before(panel);
 }}
 if(policy.blocked){if(typeof latest!=='undefined')latest=null;invalidateQuote();if($('review'))$('review').disabled=true;}
}
// Aynı mürekkep: RGB farkı ≤24 ya da ikisi de koyu nötr (siyah ailesi, en parlak kanal ≤64). Zemin rengi sayılmaz.
function sameInkAs(color,base){
 if(!base||base.status!=='estimated')return null;
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),c=rgb(color),dark=v=>Math.max(...v)-Math.min(...v)<18&&Math.max(...v)<=64;
 const ground=String(state.bg||'').toLowerCase();
 return (base.actualInkColors||base.colors||[]).filter(x=>/^#[0-9a-f]{6}$/i.test(x)&&x.toLowerCase()!==ground).find(x=>{const p=rgb(x);return Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])<=24||(dark(p)&&dark(c));})||null;
}
function rearTextInkDecision(){
 const chosen=typeof rearContent!=='undefined'?rearContent.inkColor:'';
 if(/^#[0-9a-f]{6}$/i.test(chosen||'')){
  if(!textColorAllowed(chosen))return {ok:false,color:null,reason:PrintPolicy.CONTACT_MESSAGE};
  // Seçilen arka yazı rengi, ön yüzde zaten basılan bir renkle aynı mürekkepse (ör. "Siyah" #111111 ve logo siyahı
  // #000000) yeni klişe sayılmaz; o mevcut renk kullanılır. Gerçekten farklı renk ayrı klişe olarak kalır.
  const same=sameInkAs(chosen,baseRearInkEstimate());
  return same?{...CombinedInks.checkTextContrast(same,state.bg),source:'existing-palette'}:{...CombinedInks.checkTextContrast(chosen,state.bg),source:'explicit-rear'};
 }
 if(state.recolor&&state.recolorApplied&&/^#[0-9a-f]{6}$/i.test(state.color||''))return {...CombinedInks.checkTextContrast(state.color,state.bg),source:'explicit-front'};
 const base=baseRearInkEstimate();
 if(base.status!=='estimated')return {ok:false,color:null,reason:'Mevcut baskı renkleri henüz net değil. Arka yazı için bir renk seçin; yeni renk klişe tahminini değiştirebilir.'};
 return {...CombinedInks.selectTextInk(base.actualInkColors||base.colors,state.bg),source:'existing-palette'};
}
function combinedRearInkEstimate(){
 if(typeof CombinedInks==='undefined')return {status:'unknown',count:null};
 const rear=typeof rearHasContent==='function'&&rearHasContent(),input=rearInkBaseInput();
 const hasText=rear&&['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim());
 const decision=hasText?rearTextInkDecision():null;
 input.rear.textColor=decision?.ok?decision.color:null;input.rear.textColorFromExisting=['existing-palette','explicit-front'].includes(decision?.source);input.rear.qr=!!(rear&&rearContent.qrEnabled);
 const estimate=CombinedInks.estimate(input);
 return decision&&!decision.ok?{...estimate,status:'unknown',count:null,qrColor:null,reason:decision.reason}:estimate;
}
// Exact ink identity belongs to the whole rendered union, not only the front.
// A verified rear proposal remains authoritative after the front is replaced.
function currentCanonicalInkEstimate(estimate){
 if((typeof isReferencePreview==='function'&&isReferencePreview())||(typeof isDeclaredQuote==='function'&&isDeclaredQuote())||(typeof isUnprinted==='function'&&isUnprinted()))return null;
 const combined=estimate||combinedRearInkEstimate();
 return combined.inkIdentity==='verified-rendered-flat-palette'?combined:null;
}
function syncRearInkNote(){
 if(typeof isReferencePreview==='function'&&isReferencePreview()){syncPrintInks();return;}
 const note=$('inkEstimateNote'),rear=typeof rearHasContent==='function'&&rearHasContent();
 if(note.textContent&&!note.textContent.startsWith('Ön ve arka yüz'))frontInkNoteText=note.textContent;
 const combined=combinedRearInkEstimate();$('inks').disabled=!!currentCanonicalInkEstimate(combined);
 if($('inks').disabled)printInkManual=false;
 if((rear||globalThis.MultiLogo?.has('front')||$('inks').disabled)&&!printInkManual){if($('inks').disabled)printInkEstimate={...frontArtworkInkEstimate,...combined,uncertain:combined.status!=='estimated'};$('inks').value=combined.status==='estimated'?String(combined.count):'';state.inkSelection={status:combined.status==='estimated'?'estimated':'unknown',estimatedCount:combined.count,selectedCount:combined.count,colors:combined.colors||[],reason:combined.reason,designKey:printInkFingerprint()};note.textContent=combined.status==='estimated'?`Ön ve arka yüz birlikte: ${combined.count} tahmini klişe. Aynı renk ve zemin bir kez; beyaz hariç. Kesin baskı ayrımı sipariş öncesinde onaylanır.`:typeof pantoneGroundPending==='function'&&pantoneGroundPending()?'Ön ve arka yüz: zemin Pantone kodu eşleşmediği için zemin klişesi belirlenecek; klişe bedeli henüz toplama dahil değil.':'Ön ve arka yüz: bu kaynaktaki baskı renkleri güvenle ayrılmadı; klişe bedeli henüz toplama dahil değil. Bilinmeyen renk sıfır sayılmaz.';}
 else if(!rear&&frontInkNoteText)note.textContent=frontInkNoteText;
 syncPrintPolicyNotice();
 if($('rearPriceNote'))$('rearPriceNote').textContent=$('inks').value===''&&typeof pantoneGroundPending==='function'&&pantoneGroundPending()?'Zemin Pantone kodu eşleşmedi; zemin klişesi belirlenecek. Gösterilen ara toplam klişe bedelini içermez.':$('inks').value===''?'Arka yüz dahil renk ayrımı belirsiz. Gösterilen ara toplam klişe bedelini içermez.':`Ön ve arka yüz için ${$('inks').value} tahmini klişe fiyat hesabına dahil edilir. Aynı renk bir kez, beyaz hariç.`;
}
function approvedFlatPhotoPalette(data,w,h,previewOnly=false){
 if(state.processingResult?.flatPrintProposal?.whiteKnockout)return globalThis.AdaptedPhotoUI?.paletteEstimate(previewOnly)||null;
 const proposal=state.processingResult?.flatPrintProposal;
 if(!proposal||!['audited-photo-glyph-flat-proposal-v1','source-flat-flexo-proposal-v1'].includes(proposal.method)||proposal.renderedPixelsVerified!==true||(proposal.originalKnownActualInkCount>3&&proposal.method!=='source-flat-flexo-proposal-v1')||!proposal.alphaUnchanged||!proposal.whiteIsSubstrate||state.recolorApplied||(!previewOnly&&state.extractionApprovalRequired)||!currentVisualArtworkReady(previewOnly)||(!previewOnly&&!processingSession.isApproved(designFingerprint())))return null;
 if(proposal.sourceSHA256!==state.processingResult?.source?.sha256||!['sourcePixelSHA256','outputPixelSHA256'].every(k=>/^[a-f0-9]{64}$/i.test(proposal[k]||'')))return null;
 // A reprocessed emblem revision must not inherit the previous white-field palette or approval.
 if(proposal.adaptationMethod?.startsWith('source-independent-emblem-proposal-')&&(proposal.adaptationMethod!=='source-independent-emblem-proposal-v2'||state.processingResult?.method!==proposal.adaptationMethod))return null;
 const colors=proposal.actualProposedPalette;
 if(!Array.isArray(colors)||colors.length<1||colors.length>3||proposal.proposedInkCount!==colors.length||Array.from(colors).some(c=>!/^#[a-f0-9]{6}$/i.test(c)||c.toLowerCase()==='#ffffff')||new Set(colors.map(c=>c.toLowerCase())).size!==colors.length)return null;
 if(!logoImg||logoImg.width!==proposal.width||logoImg.height!==proposal.height||proposal.width*proposal.height>(proposal.method==='source-flat-flexo-proposal-v1'?4000000:2500000))return null;
 const layer=document.createElement('canvas');layer.width=w=logoImg.width;layer.height=h=logoImg.height;const context=layer.getContext('2d',{willReadFrequently:true});context.drawImage(logoImg,0,0);data=context.getImageData(0,0,w,h).data;
 const rgb=colors.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),seen=new Set();
 // Verify the actually drawn prepared artwork, not the old photo estimate.
 // Verify exact opaque ink identity, never an RGB-near match that could swallow
 // a second rendered ink. PNG premultiplication may perturb translucent AA only;
 // each declared ink must have an opaque core in this verified proposal.
 if(!data||data.length!==w*h*4)return null;
 for(let i=0;i<data.length;i+=4){if(data[i+3]!==255||[0,1,2].every(k=>data[i+k]===255))continue;const index=rgb.findIndex(c=>c.every((v,k)=>v===data[i+k]));if(index<0)return null;seen.add(index);}
 if(seen.size!==colors.length)return null;
 const approved=processingSession.isApproved(designFingerprint());
 return {count:colors.length,colors:colors.map(c=>c.toLowerCase()),inkIdentity:'verified-rendered-flat-palette',uncertain:false,method:proposal.method==='source-flat-flexo-proposal-v1'?(approved?'approved-rendered-flat-flexo-proposal':'pending-rendered-flat-flexo-proposal'):'approved-rendered-flat-photo-proposal',contentEvidence:{content:'flat-colors',basis:approved?'customer-approved-rendered-proposal':'rendered-proposal-pending-approval',physicalInksConfirmed:false},reason:approved?'Onaylanan düz renkli fikir tasarımındaki baskı renkleri; beyaz ambalaj rengi hariç.':'Onayınızı bekleyen yeni düz renkli tasarım önerisi; özgün görselin baskı ayrımı değildir.'};
}
function photographicInkSource(){
 if(state.photoLayout)return true;
 if(!state.extractionApproximate)return false;
 // Screenshot artwork is not necessarily a photo. Only actual photographic
 // extraction routes get this uncertainty; native/screen four-ink cores stay four.
 return ['white-carrier-proposal','screen-product-preview'].includes(state.sourceKind)||[
  'white-carrier-chromatic-and-dark-components','photo-ink-extraction',
  'screen-product-shell-whole-group-matte','screen-product-white-carrier',
  'bounded-colored-carrier-source-pixels'
 ].includes(state.processingResult?.method);
}
function syncPrintInks(){
 if(typeof isReferencePreview==='function'&&isReferencePreview()){
  printInkKey=printInkFingerprint();printInkManual=false;frontInkStatus='unknown';frontMonochrome=false;
  frontArtworkInkEstimate={count:null,colors:[],uncertain:true,physicalInkCount:null,method:'source-reference-not-separated'};
  printInkEstimate={...frontArtworkInkEstimate,status:'unknown'};
  const declared=referenceDeclaredInkCount();if(declared===null)state.referenceInkDeclaration=null;
  $('inks').value=declared===null?'':String(declared);$('inks').disabled=false;
  state.inkSelection={status:declared===null?'unknown':'customer-declared',selectedCount:declared,estimatedCount:null,reason:'Customer statement only; source reference does not establish printing separations.',designKey:referenceInkDeclarationKey()};
  $('inkEstimateNote').textContent=declared===null?'İsterseniz toplam 1–3 baskı rengini seçin; beyaz hariç, renkli zemin ve iki yüz dahil. Seçmezseniz klişe hariç ara toplam gösterilir.':'Seçiminize göre ön fiyat: '+declared+' renk · Müşteri renk beyanı; otomatik ölçüm veya baskı onayı değildir. Beyaz hariç, renkli zemin ve iki yüz dahil.';
  frontInkNoteText=$('inkEstimateNote').textContent;syncPrintPolicyNotice();return;
 }
 if(typeof isDeclaredQuote==='function'&&isDeclaredQuote()){
  const d=state.declaration;$('inks').value=DeclaredQuote.valid(d)?String(d.count):'';$('inks').disabled=true;
  state.inkSelection={status:'customer-declared',selectedCount:DeclaredQuote.valid(d)?d.count:null,estimatedCount:null};
  $('inkEstimateNote').textContent='Müşteri renk beyanı; görsel kontrolü yapılmamıştır. Sayıyı değiştirmek için tasarım adımına dönün.';return;
 }
 $('inks').disabled=false;

 const key=printInkFingerprint();if(key===printInkKey){syncRearInkNote();return;}
 printInkKey=key;printInkManual=false;invalidateQuote();
 let pixels=null,w=0,h=0;
 const image=!state.removed&&logoImg?(globalThis.MultiLogo?MultiLogo.primaryFront():prepareLogo()):state.photoLayout?photoImg:null;
 if(image){const canvas=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(image.width,image.height));canvas.width=w=Math.max(1,Math.round(image.width*scale));canvas.height=h=Math.max(1,Math.round(image.height*scale));const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(image,0,0,w,h);pixels=c.getImageData(0,0,w,h).data;}
 const photoDerived=photographicInkSource();
 const nativeEstimate=PrintInks.estimate(pixels,w,h,{acceptedArtwork:!!image&&!state.photoLayout,photoDerived});
 const nativeMonochromeSafe=!nativeEstimate.uncertain&&nativeEstimate.count<=1;
 frontMonochrome=nativeMonochromeSafe&&!!image&&!state.photoLayout&&(!state.extractionApproximate||state.technicalFrameProposed||state.screenCropApplied)&&cleanNeutralArtwork(pixels,w,h)&&!(state.recolor&&state.recolorApplied);
 frontArtworkInkEstimate=!(state.recolor&&state.recolorApplied)&&!frontMonochrome?nativeEstimate:PrintInks.estimate(pixels,w,h,{acceptedArtwork:!!image&&!state.photoLayout,photoDerived,recolor:state.recolor&&state.recolorApplied?state.color:frontMonochrome?neutralArtworkInk(pixels):null});
 if(!(state.recolor&&state.recolorApplied)&&paleForegroundUnresolved(pixels,w,h,state.removeWhite&&state.bgDetection?.kind==='white',!state.extractionApproximate&&!state.photoLayout?nativeEstimate:null))frontArtworkInkEstimate.uncertain=true;
 const approvedProposal=globalThis.HijyenLabLogoDesignUI?.paletteEstimate()||globalThis.HijyenLabTextDesignUI?.paletteEstimate()||approvedFlatPhotoPalette(pixels,w,h);if(approvedProposal)frontArtworkInkEstimate=approvedProposal;else if(!frontMonochrome)frontArtworkInkEstimate=canonicalSourceGroundPalette(frontArtworkInkEstimate,pixels,w,h);
 if(!approvedProposal&&typeof PrintInks.tramTints==='function')frontArtworkInkEstimate=PrintInks.tramTints(frontArtworkInkEstimate,inkGroundColor());
 printInkEstimate={...frontArtworkInkEstimate};
 const neutralFrameTones=!approvedProposal&&!frontMonochrome&&state.technicalFrameProposed&&printInkEstimate.colors.length>1&&printInkEstimate.colors.every(c=>{const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...rgb)-Math.min(...rgb)<20;});
 const neutralToneCount=printInkEstimate.colors.filter(c=>{const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...rgb)-Math.min(...rgb)<24;}).length;
 const sourceInkUnverified=!approvedProposal&&!frontMonochrome&&(!!state.extractionApproximate||!!state.photoLayout)&&neutralToneCount>1;
 frontInkStatus=!sourceInkUnverified&&!neutralFrameTones&&!frontArtworkInkEstimate.uncertain?'estimated':'unknown';
 const frontCombined=CombinedInks.estimate({front:{status:frontInkStatus,colors:frontArtworkInkEstimate.colors,inkIdentity:frontArtworkInkEstimate.inkIdentity},background:inkGroundColor(),frontTextColor:state.text&&!state.textPending?state.textColor:null});
 printInkEstimate={...frontArtworkInkEstimate,...frontCombined,uncertain:frontCombined.status!=='estimated'};
 $('inks').value=frontCombined.status==='estimated'?String(frontCombined.count):'';
 state.inkSelection={status:$('inks').value===''?'unknown':'estimated',estimatedCount:printInkEstimate.count??frontArtworkInkEstimate.count,selectedCount:$('inks').value===''?null:Number($('inks').value),reason:$('inks').value===''?'Photo tones or separation uncertainty; not missing color names.':'Distinct nonwhite palette estimate; not physical press separation.',designKey:key};
 const uncertain=printInkEstimate.uncertain||(!approvedProposal&&(state.extractionApproximate||!!state.photoLayout))||!!state.textPantone,groundNote=pantoneGroundNote();
 $('inkEstimateNote').textContent=($('inks').value===''?(sourceInkUnverified?'Fotoğraf veya ayrıştırılmış önizlemedeki tonların gerçek baskı rengi sayısı henüz doğrulanmadı; klişe bedeli teknik incelemede kesinleşir. ':(state.screenCropApplied||neutralFrameTones)?'Gri tonların ayrı baskı rengi olup olmadığı net değil; klişe bedeli teknik incelemede kesinleşir. ':'Bu görselin klişe sayısı teknik inceleme gerektiriyor. '):approvedProposal?`Onayladığınız öneri: ${printInkEstimate.count} baskı rengi / tahmini klişe. `:`Otomatik tahmin: ${printInkEstimate.count} klişe. `)+(uncertain?'Fotoğraf ve ton geçişleri baskı rengi sayısını belirsiz bırakabilir; teknik incelemede doğrulanır. ':approvedProposal?'Gösterilen düz renkli tasarımdan otomatik hesaplandı. ':'Görselden yaklaşık hesaplandı; gerekirse düzeltebilirsiniz. ')+groundNote+'Renkli zemin dahil, aynı renk bir kez; beyaz hariç. Kesin baskı ayrımı teknik onay gerektirir.';
 // Zemin Pantone kodu eşleşmediyse logo renkleri bilinse bile toplam klişe kesin gösterilmez.
 if($('inks').value===''&&frontInkStatus==='estimated'&&typeof pantoneGroundPending==='function'&&pantoneGroundPending()){const artwork=CombinedInks.estimate({front:{status:frontInkStatus,colors:frontArtworkInkEstimate.colors,inkIdentity:frontArtworkInkEstimate.inkIdentity},background:'#ffffff',frontTextColor:state.text&&!state.textPending?state.textColor:null});$('inkEstimateNote').textContent=(artwork.status==='estimated'?`Logo ve yazı: ${artwork.count} renk. `:'')+'Zemin Pantone kodu yaklaşık renk listesinde eşleşmedi; zemin klişesi belirlenecek ve fiyata henüz dahil değil. Klişe sayısını biliyorsanız seçebilirsiniz.';}
 state.productionCompatibility=currentFlexoProductionPolicy();
 if(state.productionCompatibility?.adaptationRequired)$('inkEstimateNote').textContent=state.productionCompatibility.notice+' '+$('inkEstimateNote').textContent;
 syncRearInkNote();
 const pendingNotice=pendingFlatPhotoNotice();if(pendingNotice){$('inkEstimateNote').textContent=pendingNotice;frontInkNoteText=pendingNotice;}
}
const calculateBeforePrintInks=calculateRaw;calculateRaw=function(){syncPrintInks();invalidateQuote();return calculateBeforePrintInks();};
const refreshBeforePrintInks=refresh;refresh=function(){const result=refreshBeforePrintInks();syncPrintInks();return result;};
$('inks').oninput=()=>{if(currentCanonicalInkEstimate()){printInkKey=null;printInkManual=false;syncPrintInks();invalidateQuote();calculate();return;}if(typeof isReferencePreview==='function'&&isReferencePreview()){const value=$('inks').value,count=value===''?null:Number(value);state.referenceInkDeclaration=Number.isInteger(count)&&count>=1&&count<=3?{count,key:referenceInkDeclarationKey()}:null;invalidateQuote();calculate();return;}printInkManual=true;state.inkSelection={status:$('inks').value===''?'unknown':'user-selected',estimatedCount:printInkEstimate?.count??null,selectedCount:$('inks').value===''?null:Number($('inks').value),reason:'User correction, not technical press confirmation.',designKey:printInkFingerprint()};invalidateQuote();$('inkEstimateNote').textContent='Klişe sayısını siz düzelttiniz. Renkli zemin dahil, aynı renk bir kez; beyaz hariç. Kesin baskı ayrımı teknik onay gerektirir.';calculate();};
syncPrintInks();
;
/* Bounded photographic glyph recoloring proposal. Never modifies source pixels. */
(function(root){'use strict';
const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function hue(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;if(!d)return null;return ((hi===r?(g-b)/d:hi===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360;}
const gap=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
function proposePixels(data,w,h,options={}){
 const decline=reason=>({applied:false,reason});const audit=options.rowRefinement;
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||!(data instanceof Uint8ClampedArray)||data.length!==w*h*4||w*h>2500000||!audit?.passed||audit.basis!=='independent-header-subtitle-component-regions'||!audit.componentRetention?.length||!audit.neutralRetention?.length||[...audit.componentRetention,...audit.neutralRetention].some(p=>!p.pixels||p.retained/p.pixels<.9))return decline('verified-complete-glyph-rows-required');
 if(Number.isInteger(options.knownActualInkCount)&&options.knownActualInkCount>3)return decline('known-original-over-limit');
 const samples=[];const componentCores=[];const n=w*h,seen=new Uint8Array(n),families=[],neutrals=[];let visible=0;
 for(let p=0;p<n;p++){const i=p*4;if(data[i+3]<180)continue;const c=[data[i],data[i+1],data[i+2]],chroma=Math.max(...c)-Math.min(...c);if(c.every(v=>v===255))continue;visible++;if(chroma<=40){neutrals.push(c);continue;}samples.push(c);}
 const histogram=new Map();for(const c of samples){const key=Math.round(hue(...c)/5)*5;histogram.set(key,(histogram.get(key)||0)+1);}samples.sort((a,b)=>(histogram.get(Math.round(hue(...b)/5)*5)||0)-(histogram.get(Math.round(hue(...a)/5)*5)||0));for(const c of samples){const angle=hue(...c);let family=families.find(f=>gap(f.hue,angle)<=28);if(!family){family={hue:angle,samples:[]};families.push(family);}family.samples.push(c);}
 if(!visible||!families.length||!neutrals.length)return decline('chromatic-and-dark-glyphs-required');
 // Browser interpolation may split a tiny semitransparent fringe at the
 // alpha=100 component boundary. Require its existing alpha path to a real
 // dark core; proximity alone never explains a separate gray mark.
 let explainedEdgeIslands=0;
 const edgeIsland=points=>points.length<=4&&points.every(p=>data[p*4+3]<180)&&points.every(p=>{
  const queue=[[p,0]],visited=new Set();
  for(let head=0;head<queue.length;head++){const [q,steps]=queue[head];if(visited.has(q)||steps>6||!data[q*4+3])continue;visited.add(q);const i=q*4;if(data[i+3]>=180&&Math.max(data[i],data[i+1],data[i+2])<85)return true;
   const x=q%w,y=Math.floor(q/w);for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h)queue.push([yy*w+xx,steps+1]);}
  }return false;
 });
 // Do not treat a separate stable gray patch/letter as photographic black.
 // Every substantial alpha-connected neutral mark needs its own dark core.
 for(let p=0;p<n;p++){if(seen[p]||data[p*4+3]<100||[0,1,2].every(k=>data[p*4+k]===255))continue;const stack=[p];seen[p]=1;let size=0,dark=0,colored=0;const core=[],points=[];while(stack.length){const q=stack.pop(),i=q*4,c=[data[i],data[i+1],data[i+2]],chroma=Math.max(...c)-Math.min(...c);size++;points.push(q);if(chroma>40){colored++;if(data[i+3]>=220)core.push(c);}else if(Math.max(...c)<85)dark++;const x=q%w,y=Math.floor(q/w);for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]]){const xx=x+dx,yy=y+dy,r=yy*w+xx;if(xx>=0&&xx<w&&yy>=0&&yy<h&&!seen[r]&&data[r*4+3]>=100&&![0,1,2].every(k=>data[r*4+k]===255)){seen[r]=1;stack.push(r);}}}if(size>=4&&colored/size<.1&&!dark){if(!edgeIsland(points))return decline('independent-neutral-ink-unresolved');explainedEdgeIslands++;}if(core.length>=16){const mean=[0,1,2].map(k=>core.reduce((v,c)=>v+c[k],0)/core.length),spread=Math.max(...[0,1,2].map(k=>core.reduce((v,c)=>Math.max(v,c[k]),0)-core.reduce((v,c)=>Math.min(v,c[k]),255)));const light=core.map(c=>Math.max(...c)).sort((a,b)=>a-b);componentCores.push({mean,spread,low:light[Math.floor(light.length*.1)],high:light[Math.floor(light.length*.9)]});}}
 // Separate narrow, stable glyph colors are not a single shaded ink merely
 // because their hues agree (e.g. blue/navy or orange/brown). Decline rather
 // than erase a genuine family; native artwork never enters this adapter.
 for(let a=0;a<componentCores.length;a++)for(let b=a+1;b<componentCores.length;b++){const x=componentCores[a],y=componentCores[b];if(((x.spread<=18&&y.spread<=18)||x.low>y.high+8||y.low>x.high+8)&&gap(hue(...x.mean),hue(...y.mean))<=28&&Math.hypot(...x.mean.map((v,k)=>v-y.mean[k]))>35)return decline('independent-same-hue-inks-unresolved');}
 // Hue families are never discarded as minor colors or clamped to fit the press.
 if(families.length+1>3)return decline('distinct-families-over-limit');
 if(families.some(f=>f.samples.length<8))return decline('minor-chromatic-family-unresolved');
 const median=values=>values.sort((a,b)=>a-b)[Math.floor(values.length/2)];
 const colors=families.map(f=>[0,1,2].map(k=>median(f.samples.map(c=>c[k]))));
 const dark=neutrals.filter(c=>Math.max(...c)<85);if(dark.length<8)return decline('dark-core-required');const neutral=[0,1,2].map(k=>median(dark.map(c=>c[k])));colors.push(neutral);
 const output=new Uint8ClampedArray(data),used=new Set();let changedPixels=0;
 for(let p=0;p<n;p++){const i=p*4;if(!data[i+3])continue;const c=[data[i],data[i+1],data[i+2]];if(c.every(v=>v===255))continue;let index=colors.length-1;if(Math.max(...c)-Math.min(...c)>40){const angle=hue(...c);index=families.reduce((best,f,k)=>gap(f.hue,angle)<gap(families[best].hue,angle)?k:best,0);if(gap(families[index].hue,angle)>32){if(data[i+3]>=180)return decline('edge-hue-unresolved');index=colors.reduce((best,target,k)=>target.reduce((s,v,j)=>s+(v-c[j])**2,0)<colors[best].reduce((s,v,j)=>s+(v-c[j])**2,0)?k:best,0);}}const target=colors[index];if(target.some((v,k)=>v!==c[k]))changedPixels++;output.set(target,i);used.add(hex(target));}
 const palette=[...used];if(palette.length!==colors.length)return decline('family-loss');
 return {applied:true,data:output,originalData:new Uint8ClampedArray(data),metadata:{method:'audited-photo-glyph-flat-proposal-v1',actualProposedPalette:palette,proposedInkCount:palette.length,whiteIsSubstrate:true,alphaUnchanged:true,sourceOriginalPreserved:true,customerApprovalRequired:true,commercialPermission:false,originalKnownActualInkCount:options.knownActualInkCount??null,changedPixels,explainedEdgeIslands,limitations:['Explicit flat-color idea proposal, not original photographic RGB','No geometry, text, alpha or white-hole changes','Ordinary approval must bind the currently rendered proposal revision']}};
}
async function digest(bytes){const result=await root.crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(result),v=>v.toString(16).padStart(2,'0')).join('');}
async function propose(data,w,h,options={}){
 if(!/^[a-f0-9]{64}$/i.test(options.sourceSHA256||''))return {applied:false,reason:'source-hash-required'};
 const result=proposePixels(data,w,h,options);if(!result.applied)return result;
 const sourceSHA256=options.sourceSHA256;
 const sourcePixelSHA256=await digest(result.originalData),outputPixelSHA256=await digest(result.data);
 result.metadata=Object.freeze({...result.metadata,sourceSHA256,sourcePixelSHA256,outputPixelSHA256,width:w,height:h,actualProposedPalette:Object.freeze(result.metadata.actualProposedPalette)});
 return result;
}
const api={propose};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PhotoFlatProposal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Candidate review is separate from committed design. No personal/text classification is claimed. */
let pendingWhiteCarrier=null;
const whiteCarrierPanel=document.createElement('section');whiteCarrierPanel.id='whiteCarrierPanel';whiteCarrierPanel.hidden=true;
whiteCarrierPanel.innerHTML='<h1>Kullanılacak logo bu mu?</h1><p class="subtitle">Fotoğraftan önerilen alanı orijinaliyle karşılaştırın.</p><div class="brandRegionCompare"><div><h2>Yüklediğiniz fotoğraf</h2><img id="whiteCarrierOriginal" alt="Yüklenen kaynak fotoğraf"></div><div><h2>Önerilen logo</h2><img id="whiteCarrierProposed" alt="Beyaz zeminde marka alanı önerisi"></div></div><p class="notice light">Yalnız marka ve gerekli yazılar kalmalı. İsim, telefon, ilgisiz yazı veya istemediğiniz başka bir marka varsa bu öneriyi kullanmayın. Tüm harfleri, simgeleri ve yönünü kontrol edin. Bu yöntem beyaz ambalaj önizlemesi içindir; baskı dosyası değildir.</p><button id="acceptWhiteCarrier" class="primary full">Evet, bu logoyu ambalajda göster</button><button id="rejectWhiteCarrier" class="back">Bu alan doğru değil · başka görsel yükle</button>';
$('design').before(whiteCarrierPanel);
function clearWhiteCarrierProposal(){pendingWhiteCarrier=null;whiteCarrierPanel.hidden=true;}
function showWhiteCarrierProposal(extracted,sourceData){
 const token=processingContext?.token;if(!token||!processingSession.isCurrent(token))return;
 const proposal={extracted,sourceData,token,previewReady:false,originalReady:false};pendingWhiteCarrier=proposal;
 // Never put this unconfirmed candidate or the raw packaging onto the mockup.
 state.logo=null;state.photoLayout=null;state.processingResult=null;state.removed=true;state.sourcePhoto=sourceData;state.sourceKind='candidate';state.designBlocked=false;state.extractionApproximate=false;state.extractionApprovalRequired=true;state.whiteCarrierWhiteOnly=false;logoImg=null;photoImg=null;
 invalidateQuote();refresh();['design','pricing','summary','photoEditor','pdfPicker'].forEach(id=>$(id).hidden=true);whiteCarrierPanel.hidden=false;globalThis.HijyenLabResponsiveJourney?.enter('whiteCarrierPanel');
 const original=$('whiteCarrierOriginal'),preview=$('whiteCarrierProposed'),accept=$('acceptWhiteCarrier');accept.disabled=true;original.removeAttribute('src');preview.removeAttribute('src');const current=()=>pendingWhiteCarrier===proposal&&processingSession.isCurrent(token);const enable=()=>{if(current())accept.disabled=!(proposal.previewReady&&proposal.originalReady);};const fail=()=>{if(current()){proposal.previewReady=false;proposal.originalReady=false;accept.disabled=true;status('Logo önerisi açılamadı; başka bir görsel yükleyin.');}};original.onload=()=>{if(current()&&original.naturalWidth>0){proposal.originalReady=true;enable();}};original.onerror=fail;original.src=sourceData;const reader=new FileReader();reader.onload=()=>{if(!current())return;preview.onload=()=>{if(current()&&preview.naturalWidth>0){proposal.previewReady=true;enable();}};preview.onerror=fail;preview.src=reader.result;};reader.onerror=fail;reader.readAsDataURL(extracted.file);status('Logo alanı önerildi; görüntüler açıldıktan sonra karşılaştırın. Henüz ambalaja uygulanmadı.');
}
function automaticWhiteCarrierEligible(extracted){
 const p=extracted?.processing,o=p?.orientation;
 return !!(extracted?.whiteCarrier&&!extracted.sourceLimited&&!extracted.needsRegionSelection&&p?.carrierDomainEvidence?.basis==='independent-bounded-neutral-substrate'&&p.sourceCompleteness?.applicable===true&&p.sourceCompleteness.complete===true&&p.retention?.basis==='independent-uneroded-carrier-support'&&p.retention.passed===true&&p.rowRefinement?.basis==='independent-header-subtitle-component-regions'&&p.rowRefinement.passed===true&&p.rowRefinement.sourceRGBUnchanged===true&&o?.method==='chromatic-header-neutral-subtitle-layout'&&o.chromaticGlyphs>=4&&o.subtitleGlyphs>=4&&p.orientationAmbiguous180===false);
}
// Derived PNGs retain their source candidate without replacing the original upload.
const whiteCarrierFlatSources=new WeakMap();
function verifyFlatProposalRoundtrip(expected,actual){
 if(expected.length!==actual.length)return false;
 for(let i=0;i<expected.length;i+=4){const a=expected[i+3];if(a!==actual[i+3])return false;if(!a)continue;const white=expected[i]===255&&expected[i+1]===255&&expected[i+2]===255,tolerance=a===255||white?0:Math.ceil(255/a);for(let k=0;k<3;k++)if(Math.abs(expected[i+k]-actual[i+k])>tolerance)return false;}return true;
}
// Local QA readout only: reason codes, never source pixels, names or arbitrary errors.
let flatProposalDiagnosticURL=null;
function flatProposalDiagnostic(code,artifacts=null){
 if(!['localhost','127.0.0.1','[::1]'].includes(globalThis.location?.hostname))return;
 let node=document.getElementById('flatProposalDiagnostic');if(!node){node=document.createElement('p');node.id='flatProposalDiagnostic';node.setAttribute('role','status');$('design').append(node);}node.textContent='Yerel test · flat-proposal: '+code;if(flatProposalDiagnosticURL){URL.revokeObjectURL(flatProposalDiagnosticURL);flatProposalDiagnosticURL=null;}if(artifacts){const png=document.createElement('a');png.textContent=' Tanı PNG indir';png.download='flat-proposal-input.png';png.href=artifacts.dataURL;node.append(png);const audit=document.createElement('a');audit.textContent=' Tanı verisini indir';audit.download='flat-proposal-audit.json';flatProposalDiagnosticURL=URL.createObjectURL(new Blob([JSON.stringify(artifacts.audit)],{type:'application/json'}));audit.href=flatProposalDiagnosticURL;node.append(audit);}
}
async function prepareWhiteCarrierFlatProposal(extracted,sourceSHA,current){
 if(!globalThis.PhotoFlatProposal?.propose){flatProposalDiagnostic('module-missing');return extracted;}
 let diagnosticStep='read-source';flatProposalDiagnostic(diagnosticStep);
 const read=file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Önizleme okunamadı.'));r.readAsDataURL(file);});
 try{
  const dataURL=await read(extracted.file);if(!current())return null;
  diagnosticStep='decode-source';const img=await loadImage(dataURL);if(!current())return null;
  const canvas=document.createElement('canvas');canvas.width=img.naturalWidth||img.width;canvas.height=img.naturalHeight||img.height;
  const cx=canvas.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);const pixels=cx.getImageData(0,0,canvas.width,canvas.height);
  diagnosticStep='propose';const flat=await PhotoFlatProposal.propose(pixels.data,canvas.width,canvas.height,{rowRefinement:extracted.processing.rowRefinement,knownActualInkCount:extracted.processing.originalKnownActualInkCount,sourceSHA256:sourceSHA});if(!current())return null;if(!flat.applied){flatProposalDiagnostic('declined:'+String(flat.reason||'unknown').replace(/[^a-z0-9-]/gi,'').slice(0,80),(['localhost','127.0.0.1','[::1]'].includes(globalThis.location?.hostname)?{dataURL,audit:{width:canvas.width,height:canvas.height,sourceSHA256:sourceSHA,rowRefinement:extracted.processing.rowRefinement,knownActualInkCount:extracted.processing.originalKnownActualInkCount,rgba:Array.from(pixels.data)}}:null));return extracted;}
  diagnosticStep='write-proposal';cx.putImageData(new ImageData(flat.data,canvas.width,canvas.height),0,0);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!current())return null;if(!blob){flatProposalDiagnostic('encode-empty');return extracted;}
  const file=new File([blob],'marka-duz-renk-onizleme.png',{type:'image/png'}),encoded=await read(file);if(!current())return null;
  diagnosticStep='decode-proposal';const decoded=await loadImage(encoded);if(!current())return null;if((decoded.naturalWidth||decoded.width)!==canvas.width||(decoded.naturalHeight||decoded.height)!==canvas.height){flatProposalDiagnostic('decoded-size-mismatch');return extracted;}cx.clearRect(0,0,canvas.width,canvas.height);cx.drawImage(decoded,0,0);
  const actual=cx.getImageData(0,0,canvas.width,canvas.height).data;
  diagnosticStep='digest-rendered';const digest=await crypto.subtle.digest('SHA-256',actual);if(!current())return null;
  const actualHash=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
  if(flat.metadata.sourceSHA256!==sourceSHA){flatProposalDiagnostic('source-hash-mismatch');return extracted;}if(!verifyFlatProposalRoundtrip(flat.data,actual)){flatProposalDiagnostic('roundtrip-mismatch');return extracted;}flatProposalDiagnostic('applied:'+flat.metadata.proposedInkCount);
  whiteCarrierFlatSources.set(file,{file:extracted.file,dataURL,sourceSHA256:sourceSHA});
  return {...extracted,file,processing:{...extracted.processing,flatPrintProposal:Object.freeze({...flat.metadata,proposalPixelSHA256:flat.metadata.outputPixelSHA256,outputPixelSHA256:actualHash,renderedPixelsVerified:true}),transformOrder:[...extracted.processing.transformOrder,'bounded audited flat-color idea proposal; source retained; PNG pixels verified']}};
 }catch(error){if(!current())return null;flatProposalDiagnostic('exception:'+diagnosticStep);return extracted;}
}
async function commitWhiteCarrier(proposal,automatic=false){
 const token=proposal?.token,sourceSHA=processingSession.getState?.().source?.sha256||null;
 const current=()=>processingContext?.token===token&&processingSession.isCurrent(token)&&(processingSession.getState?.().source?.sha256||null)===sourceSHA;
 if(!proposal||!current()||automatic&&(!sourceSHA||!automaticWhiteCarrierEligible(proposal.extracted)))return false;
 // White-carrier alpha has no proof for a colored substrate. Never overwrite an explicit customer choice.
 if(state.bgSource==='manual'&&(state.bg?.toLowerCase()!=='#ffffff'||state.bgPantone))return false;
 if(!automatic&&(!proposal.previewReady||!proposal.originalReady||pendingWhiteCarrier!==proposal))return false;
 const manualWhite=state.bgSource==='manual',beforePreparation=loading;
 const prepared=automatic?await prepareWhiteCarrierFlatProposal(proposal.extracted,sourceSHA,()=>current()&&loading===beforePreparation):proposal.extracted;
 if(!prepared||!current()||loading!==beforePreparation)return false;
 state.logo=null;logoImg=null;state.designBlocked=true;state.extractionApprovalRequired=true;invalidateQuote();
 const expected=loading+1;await logoFileHandler({target:{files:[prepared.file],value:''}});
 if(!current()||loading!==expected||!automatic&&pendingWhiteCarrier!==proposal)return false;
 if(!state.logo||state.designBlocked){if(automatic){blockScreenshotSelection(proposal.sourceData);state.sourceKind='photo-region';globalThis.ReferenceRecovery?.sync();}return false;}
 const result=prepared.processing;
 stageProcessingResult(result.method,result.methodVersion,result.box,{maskBasis:result.maskBasis,transforms:result.transformOrder,limitations:result.limitations,extra:{...result,status:'ready',automaticPreviewApplied:automatic}});
 state.whiteCarrierWhiteOnly=true;state.sourcePhoto=proposal.sourceData;state.sourceKind='white-carrier-proposal';state.bg='#ffffff';state.bgPantone='';state.bgSource=manualWhite?'manual':'white-carrier-estimate';state.bgDecisionPending=false;state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255]};state.removeWhite=false;state.extractionApproximate=true;state.extractionApprovalRequired=true;state.logoName='Fotoğraftan ayrılan marka önizlemesi';
 finalizeProcessingResult();clearWhiteCarrierProposal();refresh();go(1);status('Marka ambalaja yerleştirildi. Harfleri ve yönünü kontrol edip tasarımı onaylayın.');return true;
}
async function applyAutomaticWhiteCarrier(extracted,sourceData){
 if(!automaticWhiteCarrierEligible(extracted))return false;
 return commitWhiteCarrier({extracted,sourceData,token:processingContext?.token},true);
}
$('acceptWhiteCarrier').onclick=async()=>{
 const proposal=pendingWhiteCarrier;if(!proposal)return;$('acceptWhiteCarrier').disabled=true;
 const applied=await commitWhiteCarrier(proposal);if(!applied&&pendingWhiteCarrier===proposal)$('acceptWhiteCarrier').disabled=false;
};
$('rejectWhiteCarrier').onclick=()=>{clearWhiteCarrierProposal();resetDesign();go(1);status('Başka bir logo veya daha uygun fotoğraf yükleyebilirsiniz.');};
;
/* Exact flat-ink paths. No raster embedding, invented curves or palette reduction. */
(function(root){'use strict';
function trace(data,width,height,{maxPixels=1000000,maxRuns=120000,maxInks=3}={}){
 if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>maxPixels||data?.length!==width*height*4)return {ok:false,reason:'pixel-limit-or-invalid-frame'};
 const inks=new Set(),groups=new Map();let runs=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;){
  let i=(y*width+x)*4,a=data[i+3];if(!a){x++;continue;}
  const rgb=Array.from(data.subarray(i,i+3)),color='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
  if(color!=='#ffffff')inks.add(color);
  if(inks.size>maxInks)return {ok:false,reason:'non-flat-or-more-than-three-inks'};
  const key=color+':'+a;let right=x+1;
  while(right<width){i=(y*width+right)*4;if(data[i]!==rgb[0]||data[i+1]!==rgb[1]||data[i+2]!==rgb[2]||data[i+3]!==a)break;right++;}
  if(++runs>maxRuns)return {ok:false,reason:'path-complexity-limit'};
  if(!groups.has(key))groups.set(key,{color,alpha:a,paths:[],active:new Map()});
  const group=groups.get(key),span=x+':'+right,previous=group.active.get(span);
  if(previous&&previous.y+previous.height===y)previous.height++;
  else{const rect={x,y,width:right-x,height:1};group.paths.push(rect);group.active.set(span,rect);}
  x=right;
 }
 if(!groups.size)return {ok:false,reason:'empty-artwork'};
 const paths=[...groups.values()].map(g=>'<path fill="'+g.color+'" fill-opacity="'+(g.alpha/255)+'" d="'+g.paths.map(r=>'M'+r.x+' '+r.y+'h'+r.width+'v'+r.height+'h-'+r.width+'Z').join('')+'"/>').join('');
 return {ok:true,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" width="'+width+'" height="'+height+'">'+paths+'</svg>',inkCount:inks.size,pathGroups:groups.size,pixelRuns:runs,basis:'exact-flat-source-pixel-boundaries',productionApproved:false};
}
const api={trace};if(typeof module!=='undefined')module.exports=api;else root.FlexoVector=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Exact reviewed source bytes only. Entries whose prepared artwork is not shipped were removed
 * (their files never existed in the public package and they carried customer instructions). */
globalThis.ReviewedArtworkRegistry=Object.freeze({});
;
/* Dış kenar şeridi ve ince çerçeve kırpma.
   Ekran görüntüsü/tarama kenarında kalan ince açık şerit (ör. düz renkli logoda sağ-üst beyaz çizgi) veya
   görselin kenarına paralel ince çerçeve çizgisi, logonun parçası değildir; ambalajda iz bırakır ve
   zeminin "tam kaplayan" olarak tanınmasını engeller.
   Yalnız şu durumda kırpar: kenarda, tüm kenar boyunca tek renkte uzanan, ince (≤3 px veya ≤%1,5) bir şerit/çizgi
   ve onun hemen içinde yine tek renkte, kenarın ötesiyle aynı zemin. Logo içeriğine dokunmaz. Saf fonksiyon.
   Çizgi logonun kendi kapalı çerçevesinin (dört kenarlı halka) parçasıysa kırpmaz; bkz. closedFrame. */
(function(root){'use strict';
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
// Madde 12: medyan sıralama yerine kanal sayacı ile (aynı sonuç); satırlar yalnız gerektiğinde hesaplanır.
// Önce iç zemin satırlarına bakılır: zemin düz değilse (fotoğraf) dış satırlar hiç taranmaz. Sonuç eskisiyle aynıdır.
function lineStats(data,w,h,side,k){
 const vertical=side==='left'||side==='right',n=vertical?h:w,from=Math.floor(n*.05),to=Math.ceil(n*.95),count=to-from,hist=[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)],idx=new Int32Array(count);
 for(let t=from;t<to;t++){const x=side==='left'?k:side==='right'?w-1-k:t,y=side==='top'?k:side==='bottom'?h-1-k:t,i=(y*w+x)*4;if(data[i+3]<250)return null;idx[t-from]=i;hist[0][data[i]]++;hist[1][data[i+1]]++;hist[2][data[i+2]]++;}
 const med=hist.map(hc=>{let seen=0;for(let v=0;v<256;v++){seen+=hc[v];if(seen>(count>>1))return v;}return 255;});
 let ok=0;for(let j=0;j<count;j++){const i=idx[j];if(Math.max(Math.abs(data[i]-med[0]),Math.abs(data[i+1]-med[1]),Math.abs(data[i+2]-med[2]))<=28)ok++;}
 return {color:med,uniform:ok/count};
}
function sideTrim(data,w,h,side){
 const dim=side==='left'||side==='right'?w:h,depth=Math.max(4,Math.ceil(dim*.045)),maxStroke=Math.max(3,Math.round(dim*.015));
 const stats=[],at=k=>stats[k]!==undefined?stats[k]:(stats[k]=lineStats(data,w,h,side,k));
 const ground=at(depth+2),inner=at(depth+3);if(!ground||!inner)return 0;
 if(ground.uniform<.9||inner.uniform<.9||dist(inner.color,ground.color)>30)return 0;
 for(let k=0;k<=depth+1;k++)if(!at(k))return 0;
 let last=-1,strokes=0;
 for(let k=0;k<=depth;k++){const s=stats[k],far=dist(s.color,ground.color)>40;if(far){if(s.uniform<.9)return 0;last=k;strokes++;}else if(s.uniform<.85)return 0;}
 // Yalnız en dış tek piksel satırı farklıysa bu, yeniden örnekleme/sıkıştırma artığıdır; çerçeve sayılmaz.
 if(last<1||strokes>maxStroke)return 0;
 for(let k=last+1;k<=depth+2;k++)if(dist(stats[k].color,ground.color)>40||stats[k].uniform<.85)return 0;
 return {trim:last+2,line:last,color:stats[last].color}; // çizginin bir piksel içinden kes (kenar yumuşatma artığı kalmasın)
}
// Kenarda bulunan çizgi, logonun kendi kapalı çerçevesinin bir kenarı mı? Çizgiden başlayıp aynı renkteki bağlı
// pikselleri izler; bu bileşen dört kenarı da olan bir halka ise (dikdörtgen, yuvarlak köşeli, kenara dayalı ya da
// kenardan boşluklu çerçeve) çerçeve logonundur. Tarama/ekran şeridi ve kenara paralel kesik çizgiler (bir-iki kenar)
// halka oluşturmaz; ayrı renkte/ayrık bir iç çerçeve de dıştaki şeridi korumaz.
function closedFrame(data,w,h,side,k,color){
 const match=p=>{const i=p*4;return data[i+3]>=250&&Math.hypot(data[i]-color[0],data[i+1]-color[1],data[i+2]-color[2])<=48;};
 const vertical=side==='left'||side==='right',n=vertical?h:w,at=t=>{const x=side==='left'?k:side==='right'?w-1-k:t,y=side==='top'?k:side==='bottom'?h-1-k:t;return y*w+x;};
 let seed=-1;for(let d=0;d<n/2&&seed<0;d++)for(const t of [(n>>1)+d,(n>>1)-d])if(t>=0&&t<n&&match(at(t))){seed=at(t);break;}
 if(seed<0)return false;
 const mask=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0,x0=w,y0=h,x1=-1,y1=-1;
 const push=p=>{if(mask[p]||!match(p))return;mask[p]=1;queue[tail++]=p;};push(seed);
 while(head<tail){const p=queue[head++],x=p%w,y=(p/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(x>0)push(p-1);if(x<w-1)push(p+1);if(y>0)push(p-w);if(y<h-1)push(p+w);}
 const bw=x1-x0+1,bh=y1-y0+1;if(bw<w*.5||bh<h*.5)return false;
 // Halkanın her kenarında, kutu kenarına yakın bantta, kenar boyunun en az yarısı kadar kesintisiz bir çizgi olmalı.
 const edge=(len,band,cell)=>{for(let q=0;q<band;q++){let run=0;for(let t=0;t<len;t++){if(mask[cell(q,t)]){if(++run>=len*.5)return true;}else run=0;}}return false;};
 const bx=Math.max(1,Math.ceil(bw*.25)),by=Math.max(1,Math.ceil(bh*.25));
 return edge(bh,bx,(q,t)=>(y0+t)*w+x0+q)&&edge(bh,bx,(q,t)=>(y0+t)*w+x1-q)&&edge(bw,by,(q,t)=>(y0+q)*w+x0+t)&&edge(bw,by,(q,t)=>(y1-q)*w+x0+t);
}
function detect(data,w,h){
 if(!data||data.length!==w*h*4||w<64||h<64)return null;
 const sides=['left','top','right','bottom'],found={},t={};
 for(const side of sides){const r=sideTrim(data,w,h,side);found[side]=r||null;t[side]=r?r.trim:0;}
 // Çizgi, logonun kendi kapalı çerçevesine aitse (ör. kırmızı dikdörtgen içinde yazı) kırpılmaz: müşterinin logosu
 // haber verilmeden değişmez. Geniş/dik görsellerde kenar eşikleri boyuta göre değiştiğinden yalnız iki kenar kırpılıp
 // çerçeve "üst-alt çizgi"ye dönüşüyordu.
 for(const side of sides)if(found[side]&&closedFrame(data,w,h,side,found[side].line,found[side].color))t[side]=0;
 if(!t.left&&!t.top&&!t.right&&!t.bottom)return null;
 const cw=w-t.left-t.right,ch=h-t.top-t.bottom;if(cw<w*.85||ch<h*.85)return null;
 return {...t,width:cw,height:ch,method:'outer-frame-trim-v1'};
}
// Rozet dışı zemin: kare/dikdörtgen düz renkli (beyaz dışı) zeminin ortasında yaklaşık daire biçimli bir rozet varsa,
// kenara bağlı zemin rozetin parçası değildir (ör. siyah kare içinde yuvarlak logo). Bu zemin şeffaf yapılabilir.
// Döndürür: {mask (1=zemin), color} veya null. Yazı logoları, tam kaplayan zemin üstündeki yazılar vb. için null.
function badgeGround(data,w,h){
 if(!data||data.length!==w*h*4||w<64||h<64||w*h>4e6)return null;
 const at=(x,y)=>{const i=(y*w+x)*4;return [data[i],data[i+1],data[i+2],data[i+3]];};
 const corners=[at(1,1),at(w-2,1),at(1,h-2),at(w-2,h-2)];if(corners.some(c=>c[3]<250))return null;
 const ref=corners[0];if(corners.some(c=>dist(c,ref)>30))return null;
 if(Math.min(ref[0],ref[1],ref[2])>225)return null; // beyaz zemin uygulamanın mevcut yolunda ele alınıyor
 const mask=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
 const push=p=>{if(mask[p])return;const i=p*4;if(data[i+3]<250||Math.hypot(data[i]-ref[0],data[i+1]-ref[1],data[i+2]-ref[2])>34)return;mask[p]=1;queue[tail++]=p;};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
 while(head<tail){const p=queue[head++],x=p%w,y=(p/w)|0;if(x>0)push(p-1);if(x<w-1)push(p+1);if(y>0)push(p-w);if(y<h-1)push(p+w);}
 const ground=tail/(w*h);if(ground<.08||ground>.7)return null;
 let x0=w,y0=h,x1=-1,y1=-1,inner=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!mask[y*w+x]){inner++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 const bw=x1-x0+1,bh=y1-y0+1;if(bw<w*.4||bh<h*.4||Math.abs(bw/bh-1)>.12)return null;
 const fill=inner/(bw*bh);if(Math.abs(fill-Math.PI/4)>.06)return null; // daire: kutunun ~%78,5'i
 // Kenarda zemin dışı parça kalmamalı (zemin rozeti tamamen çevrelemeli)
 if(x0<1||y0<1||x1>w-2||y1>h-2)return null;
 return {mask,color:'#'+ref.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''),box:[x0,y0,x1+1,y1+1],method:'badge-exterior-ground-v1'};
}
const api=Object.freeze({detect,badgeGround});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FrameTrim=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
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
;
