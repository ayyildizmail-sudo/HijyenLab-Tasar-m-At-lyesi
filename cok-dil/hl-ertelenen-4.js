/* HijyenLab atölye paketi: qr-preview.js, rear-layout.js, rear-logo.js, rear-photo.js, rear-contrast.js, rear-preview.js, print-policy-ui.js, fragrance.js, fragrance-ui.js, product-advisor-config.js, product-advisor.js, product-ui.js, oshibori-fx-ui.js, unprinted-ui.js, contact-help.js, logo-row.js, multi-logo-model.js, multi-logo-ui.js, text-design-ui.js, logo-design-ui.js, draft-store.js, draft-ui.js, experience-ui.js, visitor-requests.js, customer-focus.js, welcome-layout.js, sample-request.js, reorder.js, heater-offer.js, persona-ux.js, reference-recovery.js, vector-trace.js, product-photo.js, text-redraw.js, photo-model-gate.js, product-photo-ui.js, sign-lettering.js, sign-lettering-ui.js, experimental-colored-packet.js, experimental-packet-grouping.js, adapted-photo-proposal.js, adapted-photo-ui.js, local-emblem.js, independent-emblem-ui.js, lowres-wordmark.js, lowres-wordmark-ui.js, ink-adaptation.js, flexo-design-ui.js, customer-theme.js, responsive-journey.js, focus-guidance.js, preview-sources.js, gallery-raster.js, opening-examples.js, first-viewport.js, foreign-market.js, delivery-place.js, step-history.js, package-photo-ui.js, heater-product.js, design-share.js, no-logo-menu.js, quote-more.js, boot-ready.js */
;
/* Local-only URL QR encoding. No API request, tracking redirect, or decorative QR pattern. */
(function(root){'use strict';
const MAX_URL_LENGTH=512,QUIET_ZONE=4;
function normalizeUrl(value){
 if(typeof value!=='string')throw Error('QR bağlantısını yazın.');const input=value.trim();
 if(!input||input.length>MAX_URL_LENGTH||/[\u0000-\u0020\u007f]/.test(input))throw Error('QR için boşluksuz, en fazla 512 karakterlik bir bağlantı yazın.');
 const explicitScheme=/^[a-z][a-z0-9+.-]*:/i.test(input);let url;try{url=new URL(explicitScheme?input:'https://'+input);}catch(error){throw Error('Geçerli bir QR bağlantısı yazın; örnek: https://site.com/menu');}
 if(!['https:','http:'].includes(url.protocol)||!url.hostname||url.username||url.password)throw Error('QR için yalnız http veya https bağlantısı kullanın; kullanıcı adı/şifre eklemeyin.');
 const normalized=url.href;if(normalized.length>MAX_URL_LENGTH)throw Error('QR bağlantısı çok uzun. Daha kısa bir bağlantı kullanın.');return normalized;
}
function encodeUrl(value){
 const url=normalizeUrl(value),lib=root.qrcodegen;if(!lib?.QrCode||!lib?.QrSegment)throw Error('QR oluşturucu yüklenemedi. Sayfayı yenileyin.');
 const qr=lib.QrCode.encodeText(url,lib.QrCode.Ecc.MEDIUM),modules=Array.from({length:qr.size},(_,y)=>Array.from({length:qr.size},(_,x)=>qr.getModule(x,y)));
 return {url,size:qr.size,modules,quietZone:QUIET_ZONE,errorCorrection:qr.errorCorrectionLevel.ordinal,version:qr.version};
}
function validateQrColor(color){if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color))throw Error('QR renk belirlenemedi. Mevcut baskı renklerinden koyu bir renk seçin.');const linear=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4),l=.2126*linear[0]+.7152*linear[1]+.0722*linear[2];if(1.05/(l+.05)<4.5)throw Error('QR rengi beyaz üzerinde yeterince okunaklı değil. Mevcut koyu baskı rengini seçin.');return color;}
function draw(context,qr,x,y,maxSize,color){
 const qrColor=validateQrColor(color);
 if(!qr||!Number.isInteger(qr.size)||qr.size<21||qr.size>177||qr.quietZone!==QUIET_ZONE||!Array.isArray(qr.modules)||qr.modules.length!==qr.size||qr.modules.some(row=>!Array.isArray(row)||row.length!==qr.size)||![x,y,maxSize].every(Number.isFinite))throw Error('QR önizleme verisi geçersiz.');
 const count=qr.size+2*QUIET_ZONE,modulePixels=Math.floor(maxSize/count);if(modulePixels<2)throw Error('QR bu alana okunabilir büyüklükte sığmıyor. Bağlantıyı kısaltın.');
 const renderedSize=count*modulePixels,left=Math.round(x+(maxSize-renderedSize)/2),top=Math.round(y+(maxSize-renderedSize)/2);
 context.save();context.globalAlpha=1;context.globalCompositeOperation='source-over';context.imageSmoothingEnabled=false;context.fillStyle='#ffffff';context.fillRect(left,top,renderedSize,renderedSize);context.fillStyle=qrColor;
 for(let row=0;row<qr.size;row++)for(let col=0;col<qr.size;col++)if(qr.modules[row][col])context.fillRect(left+(col+QUIET_ZONE)*modulePixels,top+(row+QUIET_ZONE)*modulePixels,modulePixels,modulePixels);
 context.restore();return {x:left,y:top,width:renderedSize,height:renderedSize,modulePixels,quietZonePixels:QUIET_ZONE*modulePixels};
}
const api={normalizeUrl,encodeUrl,draw,validateQrColor,MAX_URL_LENGTH,QUIET_ZONE};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.QRPreview=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Rear preview layout only. These source-pixel safe strips are not certified physical print dimensions. */
(function(root){'use strict';
const SOURCE=Object.freeze({width:1857,height:847});
const SAFE=Object.freeze({upper:Object.freeze({x:260,y:165,width:1340,height:200}),lower:Object.freeze({x:260,y:615,width:1340,height:105}),seam:Object.freeze({x:0,y:392,width:1857,height:198})});
function textColor(background){if(!/^#[0-9a-f]{6}$/i.test(background||''))throw Error('Ambalaj zemin rengi geçerli değil.');const rgb=[1,3,5].map(i=>parseInt(background.slice(i,i+2),16)/255),linear=rgb.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4),lum=.2126*linear[0]+.7152*linear[1]+.0722*linear[2];return lum>.179?'#111111':'#ffffff';}
function wrap(ctx,text,width){const lines=[];for(const paragraph of text.split(/\r?\n/)){let line='';for(const word of paragraph.split(/\s+/).filter(Boolean)){const trial=line?line+' '+word:word;if(ctx.measureText(trial).width<=width){line=trial;continue;}if(line){lines.push(line);line='';}if(ctx.measureText(word).width<=width){line=word;continue;}for(const char of Array.from(word)){if(line&&ctx.measureText(line+char).width>width){lines.push(line);line='';}if(ctx.measureText(char).width>width)throw Error('Yazı bu alana sığmıyor. Daha kısa bir bilgi girin.');line+=char;}}if(line)lines.push(line);}return lines;}
function validateQrColor(color){if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color))throw Error('QR renk belirlenemedi. Mevcut baskı renklerinden koyu bir renk seçin.');const linear=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4),l=.2126*linear[0]+.7152*linear[1]+.0722*linear[2];if(1.05/(l+.05)<4.5)throw Error('QR rengi beyaz üzerinde yeterince okunaklı değil. Mevcut koyu baskı rengini seçin.');return color;}
function qrPlan(matrix,maxSize=180){if(!Array.isArray(matrix)||matrix.length<21||matrix.length>177||(matrix.length-21)%4!==0||matrix.some(row=>!Array.isArray(row)||row.length!==matrix.length||row.some(v=>v!==true&&v!==false&&v!==0&&v!==1)))throw Error('QR kod verisi geçerli değil. Bağlantıyı yeniden kontrol edin.');const modules=matrix.length+8,moduleSize=Math.floor(maxSize/modules);if(moduleSize<2)throw Error('QR bağlantısı bu önizleme alanı için çok uzun. Daha kısa bir bağlantı kullanın.');return {matrix,modules,moduleSize,size:modules*moduleSize,quietModules:4};}
function validateProfile(profile){
 if(!profile)return {source:SOURCE,safe:SAFE};const source=profile.source,safe=profile.safe;
 if(!source||![source.width,source.height].every(v=>Number.isFinite(v)&&v>0)||!safe)throw Error('Arka yüz ambalaj profili geçerli değil.');
 for(const key of (profile.seamless?['upper']:['upper','seam'])){const r=safe[key];if(!r||![r.x,r.y,r.width,r.height].every(Number.isFinite)||r.x<0||r.y<0||r.width<=0||r.height<=0||r.x+r.width>source.width||r.y+r.height>source.height)throw Error('Arka yüz güvenli alanı geçerli değil.');}
 if(!profile.seamless&&safe.upper.y+safe.upper.height>safe.seam.y)throw Error('Arka yüz baskı alanı birleşim yerini aşıyor.');return {source,safe};
}
function render(ctx,width,height,fields={},options={}){
 if(!ctx||typeof ctx.measureText!=='function'||![width,height].every(v=>Number.isFinite(v)&&v>0))throw Error('Arka yüz çizim alanı geçerli değil.');
 const defaultColor=textColor(options.background||'#ffffff');if(options.inkColor!=null&&!/^#[0-9a-f]{6}$/i.test(options.inkColor))throw Error('Baskı rengi geçerli değil.');
 const {source,safe}=validateProfile(options.profile),upper=safe.upper,unit=upper.height/200;
 const color=options.inkColor||defaultColor,qr=options.qrMatrix?qrPlan(options.qrMatrix,Math.floor(Math.min(upper.height*.9,upper.width))):null,sponsor=options.sponsorImage||null;
 const values={};for(const key of ['extra','instagram','website','phone','address']){if(fields[key]!=null&&typeof fields[key]!=='string')throw Error('Arka yüz bilgilerini metin olarak girin.');values[key]=(fields[key]||'').trim();if(values[key].length>1000)throw Error('Arka yüz bilgisi çok uzun. Lütfen kısaltın.');}
 const qrColor=qr?validateQrColor(options.qrColor):null;
 const rows=['extra','address','phone','instagram','website'].filter(key=>values[key]).map(key=>({key,text:values[key]})),plans=[],hasOther=!!(rows.length||sponsor),right=upper.x+upper.width-(qr&&hasOther?qr.size+34:0),available=right-upper.x;let textLeft=upper.x,textWidth=available,textTop=upper.y,textHeight=upper.height,sp=null;
 if(qr)plans.push({type:'qr',x:Math.round(hasOther?upper.x+upper.width-qr.size:upper.x+(upper.width-qr.size)/2),y:Math.round(upper.y+(upper.height-qr.size)/2),width:qr.size,height:qr.size,qr});
 if(sponsor){const iw=sponsor.naturalWidth||sponsor.width,ih=sponsor.naturalHeight||sponsor.height;if(![iw,ih].every(v=>Number.isFinite(v)&&v>0))throw Error('Sponsor logosu yüklenemedi.');const fit=.9*Math.min(available/iw,160*unit/ih);sp={type:'sponsor',x:upper.x+(available-iw*fit)/2,y:upper.y+(upper.height-ih*fit)/2,width:iw*fit,height:ih*fit,image:sponsor,sourceWidth:iw,sourceHeight:ih};plans.push(sp);}
 ctx.save();try{
 if(rows.length){let fitted=null;const candidates=sp?[115,90].flatMap(logoReserve=>[30,28,26,24,22].map(font=>({font:font*unit,logoReserve:logoReserve*unit}))):[56,52,48,44,40,36,32,30,28,26,24,22].map(font=>({font:font*unit,logoReserve:0}));for(const {font,logoReserve} of candidates){ctx.font=font+'px Arial, sans-serif';const iconWidth=font*1.1;let lines=[];
 const iconKeys=['instagram','phone','website','address'];
 const contactKeys=['phone','instagram','website'];let compact=[];
 function pushRow(row){const iw=iconKeys.includes(row.key)?iconWidth:0;const chunks=wrap(ctx,row.text,textWidth-iw);for(let i=0;i<chunks.length;i++)lines.push({items:[{key:i===0?row.key:'continuation',text:chunks[i],width:ctx.measureText(chunks[i]).width+(i===0?iw:0)}]});}
 for(const row of rows){if(!contactKeys.includes(row.key)){pushRow(row);continue;}const item={...row,width:ctx.measureText(row.text).width+iconWidth};const used=compact.reduce((n,r)=>n+r.width,0)+compact.length*32;
 if(item.width>textWidth){if(compact.length){lines.push({items:compact});compact=[];}pushRow(row);}else{if(compact.length&&used+item.width>textWidth){lines.push({items:compact});compact=[];}compact.push(item);}}
 if(compact.length)lines.push({items:compact});
 const lineHeight=font*1.3,required=lines.length*lineHeight;
 if(required<=(sp?upper.height-logoReserve-18*unit:textHeight-4*unit)){fitted={font,lineHeight,lines};break;}}
 if(!fitted)throw Error('Arka yüz bilgileri üst baskı alanına sığmıyor. Bilgileri kısaltın.');
 if(sp){const contentHeight=fitted.lines.length*fitted.lineHeight,logoMax=Math.min(130*unit,upper.height-contentHeight-18*unit),fit=.9*Math.min(available/sp.sourceWidth,logoMax/sp.sourceHeight);sp.width=sp.sourceWidth*fit;sp.height=sp.sourceHeight*fit;sp.x=upper.x+(available-sp.width)/2;const total=sp.height+10*unit+contentHeight;sp.y=upper.y+(upper.height-total)/2;textTop=sp.y+sp.height+10*unit;textHeight=contentHeight;}
 plans.push({type:'contact',x:textLeft,y:textTop+(textHeight-fitted.lines.length*fitted.lineHeight)/2,width:textWidth,height:fitted.lines.length*fitted.lineHeight,...fitted});}
 ctx.scale(width/source.width,height/source.height);ctx.textAlign='left';ctx.textBaseline='middle';
 function icon(key,x,y,size){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=Math.max(1.5,size*.075);ctx.translate(x,y-size*.38);if(key==='instagram'){const a=size*.76;ctx.beginPath();const r=a*.23;ctx.moveTo(r,0);ctx.lineTo(a-r,0);ctx.quadraticCurveTo(a,0,a,r);ctx.lineTo(a,a-r);ctx.quadraticCurveTo(a,a,a-r,a);ctx.lineTo(r,a);ctx.quadraticCurveTo(0,a,0,a-r);ctx.lineTo(0,r);ctx.quadraticCurveTo(0,0,r,0);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(a/2,a/2,a*.23,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(a*.77,a*.23,a*.035,0,Math.PI*2);ctx.stroke();}else if(key==='website'){const a=size*.76;ctx.beginPath();ctx.arc(a/2,a/2,a/2,0,Math.PI*2);ctx.moveTo(0,a/2);ctx.lineTo(a,a/2);ctx.moveTo(a/2,0);ctx.bezierCurveTo(a*.12,a*.25,a*.12,a*.75,a/2,a);ctx.bezierCurveTo(a*.88,a*.75,a*.88,a*.25,a/2,0);ctx.stroke();}else if(key==='address'){const a=size*.76;ctx.beginPath();ctx.moveTo(a/2,a);ctx.bezierCurveTo(-a*.4,a*.1,a*.1,-a*.25,a/2,0);ctx.bezierCurveTo(a*.9,-a*.25,a*1.4,a*.1,a/2,a);ctx.stroke();ctx.beginPath();ctx.arc(a/2,a*.3,a*.14,0,Math.PI*2);ctx.stroke();}else{ctx.beginPath();ctx.moveTo(size*.12,0);ctx.lineTo(size*.28,0);ctx.lineTo(size*.39,size*.22);ctx.lineTo(size*.27,size*.34);ctx.quadraticCurveTo(size*.4,size*.57,size*.61,size*.64);ctx.lineTo(size*.74,size*.51);ctx.lineTo(size*.93,size*.65);ctx.lineTo(size*.89,size*.82);ctx.quadraticCurveTo(size*.3,size*.96,size*.02,size*.18);ctx.closePath();ctx.stroke();}ctx.restore();}
 for(const p of plans){if(p.type==='sponsor'){ctx.drawImage(p.image,p.x,p.y,p.width,p.height);continue;}if(p.type==='qr'){ctx.fillStyle='#ffffff';ctx.fillRect(p.x,p.y,p.width,p.height);ctx.fillStyle=qrColor;for(let y=0;y<p.qr.matrix.length;y++)for(let x=0;x<p.qr.matrix.length;x++)if(p.qr.matrix[y][x])ctx.fillRect(p.x+(x+4)*p.qr.moduleSize,p.y+(y+4)*p.qr.moduleSize,p.qr.moduleSize,p.qr.moduleSize);continue;}
 ctx.fillStyle=color;ctx.font=p.font+'px Arial, sans-serif';for(let i=0;i<p.lines.length;i++){const items=p.lines[i].items,total=items.reduce((n,r)=>n+r.width,0)+(items.length-1)*32;let x=p.x+(p.width-total)/2;const y=p.y+(i+.5)*p.lineHeight;for(const item of items){const withIcon=['instagram','phone','website','address'].includes(item.key);if(withIcon)icon(item.key,x,y,p.font);ctx.fillText(item.text,x+(withIcon?p.font*1.1:0),y);x+=item.width+32;}}}
 }finally{ctx.restore();}
 return {boxes:plans.map(p=>({type:p.type,x:p.x*width/source.width,y:p.y*height/source.height,width:p.width*width/source.width,height:p.height*height/source.height,...(p.lines?{lines:p.lines.map(l=>l.items.map(i=>i.text).join(' · ')),fontSize:p.font*height/source.height,contentWidths:p.lines.map(l=>(l.items.reduce((n,i)=>n+i.width,0)+(l.items.length-1)*32)*width/source.width)}:{}),...(p.qr?{quietModules:4,moduleSize:p.qr.moduleSize*width/source.width}:{} )})),textColor:color,previewOnly:true,coordinateBasis:'output-canvas-pixels',limitations:['Preview placement only; physical print margins, minimum text/QR size and rear ink plates require technical confirmation.']};
}
const api={render,textColor,validateQrColor,resolveProfile:validateProfile,SOURCE,SAFE};if(typeof module!=='undefined')module.exports=api;else root.RearLayout=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Rear sponsor artwork only. Source pixels, no front-state access or generated lettering. */
(function(root){'use strict';
const B=typeof module!=='undefined'?require('./background.js'):root.BackgroundAnalysis;
const MAX_PIXELS=4000000,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const fail=reason=>({ok:false,reason,reviewRequired:true});
// Ready dense graphics bypass the physical-carrier matte. Preserve enclosed
// white letters/rings; only the edge-connected blank outside is transparent.
function readyGraphic(raw,w,h,b){
 if(b.kind!=='white'||!(b.connected<.4)||w<160||h<160)return null;
 const scale=Math.min(1,240/Math.max(w,h)),sw=Math.round(w*scale),sh=Math.round(h*scale),small=new Uint8ClampedArray(sw*sh*4);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const j=(Math.min(h-1,Math.floor((y+.5)/scale))*w+Math.min(w-1,Math.floor((x+.5)/scale)))*4;small.set(raw.subarray(j,j+4),(y*sw+x)*4);}
 if(!B.inspectFlatGraphic(small,sw,sh).flatGraphic)return null;
 // A closed outside border may touch the image at a few tangent points. Broad
 // edge-crossing ink is still clipped/ambiguous, not permission to invent it.
 const mask=B.edgeMask(raw,w,h,b.rgb,32).mask;let boundary=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((!x||!y||x===w-1||y===h-1)&&!mask[y*w+x])boundary++;
 if(boundary/(2*w+2*h-4)>.12)return null;
 const data=new Uint8ClampedArray(raw),colors=new Map();for(let i=0;i<w*h;i++){const j=i*4;if(mask[i])data[j+3]=0;else if(data[j+3]>240){const key=Array.from(data.subarray(j,j+3)).map(v=>Math.min(255,Math.round(v/16)*16)).join(',');colors.set(key,(colors.get(key)||0)+1);}}
 return {ok:true,data,width:w,height:h,sourceBounds:[0,0,w,h],sourceWidth:w,sourceHeight:h,method:'ready-flat-graphic-source-pixels',background:b.rgb,reviewRequired:true,limitations:['Hazır grafik oranı ve iç beyaz ayrıntıları korunur; yalnız dışa bağlı beyaz alan kaldırılır.'],inkSamples:[...colors].sort((a,b)=>b[1]-a[1]).slice(0,16).map(([key,count])=>({rgb:key.split(',').map(Number),count}))};
}
function extractRGBA(raw,w,h){
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<2||h<2||w*h>MAX_PIXELS||!raw||raw.length!==w*h*4)return fail('Görsel boyutu veya piksel sınırı uygun değil.');
 const n=w*h;let transparent=0,edge=0,edgeTransparent=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=raw[(y*w+x)*4+3];if(a<16)transparent++;if(x===0||y===0||x===w-1||y===h-1){edge++;if(a<16)edgeTransparent++;}}
 const native=transparent/n>.01,out=new Uint8ClampedArray(raw);let method='native-alpha-trim',background=null,limitations=[];
 if(!native){
  const b=B.analyze(raw,w,h),ready=readyGraphic(raw,w,h,b);if(ready)return ready;if(!['white','color'].includes(b.kind)||b.confidence<.98||b.connected<.4||Math.min(...b.rgb)<210||Math.max(...b.rgb)-Math.min(...b.rgb)>35)return fail('Bu görselden sponsor logosu güvenle ayrılamadı. Şeffaf logo veya düz açık zeminli görsel kullanın.');
  background=b.rgb;method='uniform-light-carrier-source-pixels';
  // Strong ink palette is evidence of flat art, not a semantic brand classifier.
  const bins=new Map();let strong=0;
  for(let i=0;i<n;i++){const j=i*4,p=Array.from(raw.subarray(j,j+3));if(raw[j+3]<240)return fail('Karışık saydamlık ve zemin birlikte çözümlenemedi.');if(dist(p,background)>65){strong++;const key=p.map(v=>Math.floor(v/32)).join(',');const v=bins.get(key)||{n:0,sum:[0,0,0]};v.n++;p.forEach((c,k)=>v.sum[k]+=c);bins.set(key,v);}}
  const ranked=[...bins.values()].sort((a,b)=>b.n-a.n),dominant=ranked.slice(0,16),concentration=dominant.reduce((s,v)=>s+v.n,0)/Math.max(1,strong);
  if(strong<12||strong/n>.6||concentration<.97)return fail('Fotoğraf dokusu veya belirsiz baskı ayrıştırmayı engelliyor.');
  // Estimate ink only from locally stable interiors, never the pale antialias ring.
  const interior=new Uint8Array(n),coreBins=new Map();
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,j=i*4,p=Array.from(raw.subarray(j,j+3));if(dist(p,background)<=18)continue;
   let stable=true;for(let yy=Math.max(0,y-2);yy<=Math.min(h-1,y+2)&&stable;yy++)for(let xx=Math.max(0,x-2);xx<=Math.min(w-1,x+2);xx++)if(dist(p,raw.subarray((yy*w+xx)*4,(yy*w+xx)*4+3))>12){stable=false;break;}if(!stable)continue;
   interior[i]=1;const key=p.map(v=>Math.floor(v/24)).join(',');const q=coreBins.get(key)||{n:0,sum:[0,0,0]};q.n++;p.forEach((v,k)=>q.sum[k]+=v);coreBins.set(key,q);
  }
  const palette=[...coreBins.values()].filter(v=>v.n>=4).sort((a,b)=>b.n-a.n).slice(0,32).map(v=>v.sum.map(c=>c/v.n));
  if(!palette.length)return fail('Logo için güvenilir iç baskı rengi bulunamadı.');
  let uncertain=0;
  for(let i=0;i<n;i++){const j=i*4,p=Array.from(raw.subarray(j,j+3)),d=dist(p,background);if(d<=12){out[j+3]=0;continue;}
   if(interior[i])continue; // Actual opaque ink remains byte-for-byte unchanged.
   let best=null;for(const ink of palette){const v=ink.map((c,k)=>c-background[k]),den=v.reduce((s,c)=>s+c*c,0),a=Math.max(0,Math.min(1,v.reduce((s,c,k)=>s+c*(p[k]-background[k]),0)/den)),r=dist(p,background.map((c,k)=>c+a*v[k]));if(!best||r<best.r)best={a,r,ink};}
   let localSupport=false;
   if(best&&best.r<=65){const x=i%w,y=Math.floor(i/w);for(let yy=Math.max(1,y-6);yy<Math.min(h-1,y+7)&&!localSupport;yy++)for(let xx=Math.max(1,x-6);xx<Math.min(w-1,x+7);xx++){const q=yy*w+xx;if(dist(raw.subarray(q*4,q*4+3),background)>65&&dist(raw.subarray(q*4,q*4+3),best.ink)<=50){localSupport=true;break;}}}
   if(best&&best.a>=.97&&localSupport&&best.r<=65){out[j+3]=255;continue;}
   if(!best||best.r>35||(!localSupport&&(best.a>.1||best.r>14))){uncertain++;continue;}
   const a=best.a;if(a>=.97&&best.r<=14){out[j+3]=255;continue;}if(a<.04){out[j+3]=0;continue;}
   // Only boundary pixels receive an estimated foreground/coverage pair.
   // Using supported interior ink avoids retaining JPEG carrier contamination.
   out[j+3]=Math.round(255*a);for(let k=0;k<3;k++)out[j+k]=Math.round(best.ink[k]);
  }
  // No unexplained opaque pixel is silently passed through as a successful matte.
  if(uncertain)return fail('Bazı kenar veya soluk baskı ayrıntıları güvenle ayrılamadı; daha net logo gerekir.');
  limitations=['Açık ve tekdüze taşıyıcı tahmini; marka anlamı otomatik doğrulanmaz.','Kenar saydamlığı ve kenar rengi fotoğraftan tahmin edilir; kaynakta kaybolmuş ayrıntı geri üretilmez.','Beyaz logo ayrıntıları açık taşıyıcıdan kesin ayırt edilemez; önizlemeyi kaynakla karşılaştırın.'];
 }
 let x0=w,y0=h,x1=0,y1=0,count=0,boundary=0;const colors=new Map();
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4;if(out[j+3]>(native?0:16)){count++;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);if(!x||!y||x===w-1||y===h-1)boundary++;if(out[j+3]>240){const key=Array.from(out.subarray(j,j+3)).map(c=>Math.round(c/16)*16).join(',');colors.set(key,(colors.get(key)||0)+1);}}}
 if(count<12||(!native&&boundary>0))return fail('Logo boş veya kaynak kenarında kesilmiş görünüyor.');
 const pad=2; x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(w,x1+pad);y1=Math.min(h,y1+pad);
 const width=x1-x0,height=y1-y0,data=new Uint8ClampedArray(width*height*4);for(let y=0;y<height;y++)data.set(out.subarray(((y+y0)*w+x0)*4,((y+y0)*w+x1)*4),y*width*4);
 return {ok:true,data,width,height,sourceBounds:[x0,y0,x1,y1],sourceWidth:w,sourceHeight:h,method,background,reviewRequired:true,limitations,inkSamples:[...colors.entries()].sort((a,b)=>b[1]-a[1]).slice(0,16).map(([key,count])=>({rgb:key.split(',').map(v=>Math.min(255,+v)),count}))};
}
function contrastWarning(result,background){
 const rgb=typeof background==='string'&&/^#[0-9a-f]{6}$/i.test(background)?[1,3,5].map(i=>parseInt(background.slice(i,i+2),16)):background;
 if(!Array.isArray(rgb)||rgb.length!==3)return null;
 const lum=p=>p.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),b=lum(rgb);let low=0,total=0;
 for(const s of result.inkSamples||[]){const l=lum(s.rgb),ratio=(Math.max(l,b)+.05)/(Math.min(l,b)+.05);total+=s.count;if(ratio<2)low+=s.count;}
 return total&&low/total>.2?'Logo rengi seçilen zeminde zor görünebilir. Logo rengi değiştirilmedi.':null;
}
async function prepare(img,options={}){
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;if(!w||!h||w*h>MAX_PIXELS)throw Error('Görsel en fazla 4 milyon piksel olmalı.');
 const context=typeof module!=='undefined'?require('./source-context.js'):root.SourceContext;if(!context)throw Error('Kaynak alanı kontrol aracı yüklenemedi.');context.assertRegion(img,options);
 const make=options.createCanvas||((w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;}),source=make(w,h),ctx=source.getContext('2d');ctx.drawImage(img,0,0,w,h);
 const r=extractRGBA(ctx.getImageData(0,0,w,h).data,w,h);if(!r.ok)throw Error(r.reason);
 const canvas=make(r.width,r.height),target=canvas.getContext('2d'),pixels=target.createImageData(r.width,r.height);pixels.data.set(r.data);target.putImageData(pixels,0,0);return {...r,canvas,contrastWarning:contrastWarning(r,options.background)};
}
const api={MAX_PIXELS,extractRGBA,prepare,contrastWarning};if(typeof module!=='undefined')module.exports=api;else root.RearLogo=api;
})(typeof window!=='undefined'?window:globalThis);
;
/* Bounded, review-only rear photo extraction. No front workflow state or raw-photo fallback. */
(function(root){'use strict';
const node=typeof module!=='undefined',W=node?require('./white-carrier.js'):root.WhiteCarrier,L=node?require('./light-surface.js'):root.LightSurface,O=node?require('./mark-orientation.js'):root.MarkOrientation;
const Shared=node?require('./standard-photo.js'):root.StandardPhoto;
const MAX_ROI_PIXELS=4000000,SCAN_SIZE=600;
function validResult(r){return r&&r.ok&&Number.isSafeInteger(r.width)&&Number.isSafeInteger(r.height)&&r.width>0&&r.height>0&&r.width*r.height<=MAX_ROI_PIXELS&&r.data&&r.data.length===r.width*r.height*4;}
async function prepare(img,options={}){
 const w=img&&(img.naturalWidth||img.width),h=img&&(img.naturalHeight||img.height);
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<2||h<2)throw Error('Fotoğraf boyutu geçerli değil.');
 const context=typeof module!=='undefined'?require('./source-context.js'):root.SourceContext;if(!context)throw Error('Kaynak alanı kontrol aracı yüklenemedi.');context.assertRegion(img,options);
 const make=options.createCanvas||((width,height)=>{const c=root.document.createElement('canvas');c.width=width;c.height=height;return c;}),scale=Math.min(1,SCAN_SIZE/Math.max(w,h)),small=make(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
 try{
 const sc=small.getContext('2d',{willReadFrequently:true});sc.drawImage(img,0,0,small.width,small.height);const pixels=sc.getImageData(0,0,small.width,small.height).data;
 // Use the same source-resolution group extraction as the front, before localized fallbacks.
 if(Shared&&typeof Shared.prepare==='function'){
  const shared=await Shared.prepare(img,{createCanvas:make});
  if(shared){
   if(shared.whiteCarrier){const candidates=W&&typeof W.propose==='function'?W.propose(pixels,small.width,small.height,w,h):[];if(candidates.length>1)throw Error('Fotoğrafta birden fazla ambalaj alanı var. Kullanacağınız ambalajı seçin.');}
   let result={data:shared.canvas.getContext('2d').getImageData(0,0,shared.canvas.width,shared.canvas.height).data,width:shared.canvas.width,height:shared.canvas.height,metadata:shared.processing};
   if(shared.whiteCarrier)result=O.correctPhotoFrame(result);
   if(result.width*result.height>MAX_ROI_PIXELS)throw Error('Seçilen fotoğraf bölgesi çok büyük.');
   const canvas=make(result.width,result.height),cx=canvas.getContext('2d'),out=cx.createImageData(result.width,result.height);out.data.set(result.data);cx.putImageData(out,0,0);
   return {canvas,method:'rear-shared-standard-photo',reviewRequired:true,processing:result.metadata,sourceBounds:shared.processing.box.slice(),limitations:shared.processing.limitations||[],contrastWarning:'Fotoğraf ayrıştırmasında ince veya soluk ayrıntılar etkilenebilir. Seçtiğiniz zeminde logonun tamamını kontrol edin.'};
  }
 }
 const whiteCandidates=W&&typeof W.propose==='function'?W.propose(pixels,small.width,small.height,w,h):[];
 if(whiteCandidates.length>1)throw Error('Fotoğrafta birden fazla ambalaj alanı var. Kullanacağınız ambalajı seçin.');
 const routes=[{name:'rear-white-carrier-photo',engine:W,correct:(r,c)=>W.deskew(r,c.carrierAngleRadians)},{name:'rear-light-surface-photo',engine:L,correct:r=>{if(!O||typeof O.correct!=='function')throw Error('Fotoğraf açı düzeltme aracı yüklenemedi.');return O.correct(r);}}];
 for(const route of routes){if(!route.engine||typeof route.engine.propose!=='function'||typeof route.engine.extractCrop!=='function')continue;
 const candidates=route.engine===W?whiteCandidates:route.engine.propose(pixels,small.width,small.height,w,h);
 if(!Array.isArray(candidates))throw Error('Fotoğraf analizi geçerli bir sonuç vermedi.');
 if(candidates.length>1)throw Error('Fotoğrafta hangi bölgenin logoya ait olduğu net seçilemedi. Logoyu daha yakından gösteren bir görsel yükleyin.');
 if(candidates.length!==1)continue;
 const candidate=candidates[0],b=candidate.box;
 if(!Array.isArray(b)||b.length!==4||!b.every(Number.isSafeInteger)||b[0]<0||b[1]<0||b[2]>w||b[3]>h||b[2]<=b[0]||b[3]<=b[1])throw Error('Fotoğraftaki marka bölgesi geçerli değil.');
 const cw=b[2]-b[0],ch=b[3]-b[1];if(cw*ch>MAX_ROI_PIXELS)throw Error('Seçilen fotoğraf bölgesi çok büyük. Daha yakın veya daha küçük bir görsel yükleyin.');
 const source=make(cw,ch);let result;
 try{const cx=source.getContext('2d',{willReadFrequently:true});cx.drawImage(img,b[0],b[1],cw,ch,0,0,cw,ch);result=route.engine.extractCrop(cx.getImageData(0,0,cw,ch).data,cw,ch,candidate);}finally{source.width=source.height=1;}
 if(!validResult(result))continue;
 if(route.engine===W&&typeof W.deskew!=='function')throw Error('Fotoğraf açı düzeltme aracı yüklenemedi.');
 result=route.correct(result,candidate);if(!validResult(result))continue;
 if(!O||typeof O.correctPhotoFrame!=='function')throw Error('Fotoğraf açı düzeltme aracı yüklenemedi.');result=O.correctPhotoFrame(result);if(!validResult(result))continue;
 let ink=0;for(let i=3;i<result.data.length;i+=4)if(result.data[i]>16)ink++;if(ink<12)continue;
 const canvas=make(result.width,result.height),target=canvas.getContext('2d'),out=target.createImageData(result.width,result.height);out.data.set(result.data);target.putImageData(out,0,0);
 return {canvas,method:route.name,reviewRequired:true,processing:result.metadata||{},sourceBounds:b.slice(),limitations:['Fotoğraftan çıkarılmış marka önerisidir; yazı ve simgeleri kaynakla karşılaştırarak onaylayın.','Açı düzeltmesi tam perspektif veya baskıya hazır vektör garantisi değildir.',...(result.metadata?.limitations||[])],contrastWarning:'Fotoğraf ayrıştırmasında ince veya soluk ayrıntılar etkilenebilir. Seçtiğiniz zeminde logonun tamamını kontrol edin.'};
 }
 throw Error('Fotoğraftan tek ve yeterince belirgin bir logo ayrılamadı. Daha yakın bir marka görseli veya şeffaf logo yükleyin.');
 }catch(error){if(error&&/[çğıöşüÇĞİÖŞÜ]/.test(error.message||''))throw error;throw Error('Fotoğraf işlenemedi. Daha küçük ve net bir logo görseli yükleyin.');}finally{small.width=small.height=1;}
}
// Preserve small, locally contrasted source components missed by the strong-ink
// seed threshold. Only add ORIGINAL RGB pixels, within the established ink group,
// with neighboring component support; never expand out to page/packet decorations.
function retainSelectedFineDetails(raw,result,w,h,E){
 const n=w*h,lum=Float32Array.from({length:n},(_,i)=>(raw[i*4]+raw[i*4+1]+raw[i*4+2])/3),radius=Math.max(5,Math.round(Math.min(w,h)*.045)),bg=E.filter(E.filter(lum,w,h,radius),w,h,radius,false),mask=Uint8Array.from(lum,(v,i)=>bg[i]-v>12&&v<215?1:0);
 let x0=w,y0=h,x1=0,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(result.data[(y*w+x)*4+3]>100){x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1);}
 const pad=Math.max(3,Math.round(Math.min(w,h)*.012)),parts=E.components(mask,w,h).filter(p=>{const b=p.box,bw=b[2]-b[0],bh=b[3]-b[1];return b[0]>=x0-pad&&b[2]<=x1+pad&&b[1]>=y0-pad&&b[3]<=y1+pad*2.5&&p.pts.length>=2&&bh>=3&&bw/bh<4&&bw*bh<n*.003&&Math.max(bw,bh)<Math.min(w,h)*.12&&p.pts.filter(i=>result.data[i*4+3]<100).length/p.pts.length>.7;});
 let restoredPixels=0,restoredComponents=0;
 for(const p of parts){const a=p.box,ah=a[3]-a[1],neighbors=parts.some(q=>{if(q===p)return false;const b=q.box,bh=b[3]-b[1],gap=Math.max(b[0]-a[2],a[0]-b[2],0);return gap<3*Math.max(ah,bh)&&Math.abs(a[3]-b[3])<Math.max(ah,bh)*.65;});if(!neighbors)continue;
  restoredComponents++;for(const i of p.pts){result.data.set(raw.subarray(i*4,i*4+3),i*4);result.data[i*4+3]=255;restoredPixels++;}
 }
 return {restoredPixels,restoredComponents,method:'bounded-source-pixel-fine-detail-retention',limitations:['Small neutral details are preserved only with local contrast and neighboring component evidence; this is not text recognition or a completeness certificate.']};
}
// Explicit user selection is authoritative: never run a localized detector that can
// silently replace a two-brand selection with just one brand. Matte the WHOLE ROI.
async function prepareSelected(img,options={}){
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<16||h<16||w*h>MAX_ROI_PIXELS)throw Error('Seçilen alanın boyutu uygun değil; en fazla 4 milyon piksel olmalı.');
 const context=node?require('./source-context.js'):root.SourceContext;if(!context)throw Error('Kaynak alanı kontrol aracı yüklenemedi.');context.assertRegion(img,options);
 const F=node?require('./photo-fidelity.js'):root.PhotoFidelity,E=node?require('./ink-extraction.js'):root.LocalInkExtraction;
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;}),canvas=make(w,h),cx=canvas.getContext('2d');cx.drawImage(img,0,0,w,h);
 const raw=cx.getImageData(0,0,w,h).data,result=F.matte(raw,w,h),fineDetails=retainSelectedFineDetails(raw,result,w,h,E);let ink=0,boundary=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(result.data[(y*w+x)*4+3]>100){ink++;if(x<2||y<2||x>=w-2||y>=h-2)boundary++;}
 if(!E.preservesChromaticInk(raw,result.data,w,h)||ink<30||ink>w*h*.5||boundary>Math.max(3,ink*.002))throw Error('Seçilen alanın tüm baskısı güvenle ayrılamadı. Harfleri kesmeden, çevresinde boşluk kalacak şekilde alanı düzeltin.');
 const pixels=cx.createImageData(w,h);pixels.data.set(result.data);cx.putImageData(pixels,0,0);
 return {canvas,method:'rear-user-selected-whole-group-photo',sourceBounds:[0,0,w,h],reviewRequired:true,processing:{method:'user-selected-whole-group-matte',fineDetails,box:[0,0,w,h],preservedRegions:[{box:[0,0,w,h],reason:'Entire explicit selection; no automatic brand subset selection.'}],limitations:result.limitations||[]},limitations:result.limitations||[],contrastWarning:fineDetails.restoredPixels?'Küçük veya soluk yazılar bulundu; kaynak pikselleri korunarak öneriye eklendi. Özellikle alt yazıları büyüterek karşılaştırın; okunamayan harfler yeniden üretilmez.':'Seçtiğiniz alanın tamamı işlendi. Küçük yazılar ve ince çizgiler dahil tüm baskıyı kaynakla karşılaştırın.'};
}
const api={prepare,prepareSelected,retainSelectedFineDetails,MAX_ROI_PIXELS,SCAN_SIZE};if(node)module.exports=api;else root.RearPhoto=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Suggest shared package backgrounds; never recolor brand pixels or assign Pantone codes. */
(function(root){'use strict';
const candidates=[['#ffffff','Beyaz'],['#f3eee3','Açık krem'],['#e6ebef','Açık gri'],['#17263b','Lacivert'],['#242424','Koyu gri']];
function luminance(rgb){return rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}
function score(samples,hex){if(!/^#[0-9a-f]{6}$/i.test(hex||''))return null;const bg=luminance([1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));let total=0,low=0,sum=0,weak=0;for(const sample of samples||[]){if(!Array.isArray(sample.rgb)||sample.rgb.length!==3||!sample.rgb.every(v=>Number.isFinite(v)&&v>=0&&v<=255)||!Number.isFinite(sample.count)||sample.count<=0)continue;const fg=luminance(sample.rgb),ratio=(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05);total+=sample.count;sum+=ratio*sample.count;if(ratio<2)low+=sample.count;if(ratio<3)weak+=sample.count;}return total?{average:sum/total,lowFraction:low/total,weakFraction:weak/total}:null;}
function suggest(samples,current){const now=score(samples,current);if(!now||now.lowFraction<=.2)return [];return candidates.map(([color,label])=>({color,label,score:score(samples,color)})).filter(c=>c.color.toLowerCase()!==current.toLowerCase()&&c.score&&c.score.lowFraction<=.2&&c.score.average>now.average+1).sort((a,b)=>b.score.average-a.score.average).slice(0,3).map(({color,label})=>({color,label}));}
function singleInk(samples){const useful=(samples||[]).filter(s=>s.count>0&&Array.isArray(s.rgb));const total=useful.reduce((n,s)=>n+s.count,0);if(!total)return false;let reference=null;for(const sample of useful){if(sample.count/total<.02)continue;const [r,g,b]=sample.rgb,max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min,saturation=delta/Math.max(1,max);let hue=delta<1?0:max===r?((g-b)/delta)%6:max===g?(b-r)/delta+2:(r-g)/delta+4;hue=(hue*60+360)%360;const tone={neutral:saturation<.18,hue};if(!reference)reference=tone;else if(tone.neutral!==reference.neutral||(!tone.neutral&&Math.min(Math.abs(tone.hue-reference.hue),360-Math.abs(tone.hue-reference.hue))>18))return false;}return !!reference;}
const api={score,suggest,singleInk};if(typeof module!=='undefined')module.exports=api;else root.RearContrast=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Local optional rear design preview; shared front background, no order mutation. */
function tintRearPixels(data,background){
 if(!/^#[0-9a-f]{6}$/i.test(background))throw Error('Geçerli ambalaj rengi bulunamadı.');
 if(background.toLowerCase()==='#ffffff')return data;
 const rgb=background.match(/[0-9a-f]{2}/gi).map(v=>parseInt(v,16));
 for(let i=0;i<data.length;i+=4){if(!data[i+3])continue;const lum=(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/255,color=materialColor(rgb,lum);data[i]=color[0];data[i+1]=color[1];data[i+2]=color[2];}return data;
}
function rearPackageClip(context,w,h){if(typeof ProductGeometry!=='undefined'&&!ProductGeometry.isStandardRulo(globalThis.selectedProductId||'BM12')){ProductGeometry.clip(context,globalThis.selectedProductId,'back',w,h);return;}const points=[[3.2,7.4],[9.1,13.5],[12.3,15.2],[21,15.4],[33,16],[46,14.8],[57,14.8],[69,14.5],[83,14.3],[88.7,15.9],[91,12.2],[97,7.4],[97,93.5],[91,90],[89.5,88.9],[88.6,89.9],[86.7,88.4],[83,88.3],[70,87.5],[56,87],[45,86.8],[33,88.3],[20,88.4],[11.5,88.1],[9.1,90.4],[3.2,93.5]];context.beginPath();points.forEach((p,i)=>i?context.lineTo(p[0]*w/100,p[1]*h/100):context.moveTo(p[0]*w/100,p[1]*h/100));context.closePath();context.clip();}
function resolvedRearQrInk(){if(!rearContent.qrEnabled)return null;const result=typeof combinedRearInkEstimate==='function'?combinedRearInkEstimate():null;if(result?.status!=='estimated'||!result.qrColor)throw Error(result?.reason||'QR için mevcut baskı renklerinden okunabilir bir renk belirlenemedi. Tasarım rengini kontrol edin veya QR seçimini kaldırın.');return result.qrColor;}
function rearMaterialDataURL(source,background){const safetyError=typeof contentSafetyError==='function'?contentSafetyError('rear'):'';if(safetyError)throw Error(safetyError);const policyError=typeof visualPreviewPolicyError==='function'?visualPreviewPolicyError():typeof printPolicyError==='function'?printPolicyError():'';if(policyError)throw Error(policyError);const textError=rearTextInkError();if(textError)throw Error(textError);const c=document.createElement('canvas');const crop=typeof ProductGeometry!=='undefined'?ProductGeometry.get(globalThis.selectedProductId||'BM12').sourceRect:null,shape=crop?ProductGeometry.get(globalThis.selectedProductId).source:null;c.width=shape?shape.width:source.naturalWidth;c.height=shape?shape.height:source.naturalHeight;const context=c.getContext('2d',{willReadFrequently:true});context.save();rearPackageClip(context,c.width,c.height);if(crop)context.drawImage(source,crop.x,crop.y,crop.width,crop.height,0,0,c.width,c.height);else context.drawImage(source,0,0);context.restore();if(background.toLowerCase()!=='#ffffff'){const pixels=context.getImageData(0,0,c.width,c.height);tintRearPixels(pixels.data,background);context.putImageData(pixels,0,0);}if(rearHasContent()){const qr=rearContent.qrEnabled?QRPreview.encodeUrl(rearContent.qrUrl):null;RearLayout.render(context,c.width,c.height,rearContent,{sponsorImage:globalThis.MultiLogo?MultiLogo.rearImage():rearSponsorImage,qrMatrix:qr?.modules||null,qrColor:qr?resolvedRearQrInk():null,background,inkColor:effectiveRearInkColor(),profile:typeof ProductGeometry!=='undefined'?ProductGeometry.get(globalThis.selectedProductId||'BM12').rear:undefined});}const url=c.toDataURL('image/png');c.width=c.height=1;if(!url.startsWith('data:image/png'))throw Error('Arka yüz önizlemesi hazırlanamadı.');return url;}
const rearContent={instagram:'',website:'',phone:'',address:'',extra:'',inkColor:'',qrEnabled:false,qrUrl:'',sponsorName:'',sponsorHash:''};
const rearTextFieldIds=['rearInstagram','rearWebsite','rearPhone','rearAddress','rearExtra','rearQrUrl'];
const rearComposingFields=new Set();
let rearInputPending=false;
function rearTextEditing(){return rearComposingFields.size>0||rearTextFieldIds.includes(document.activeElement?.id);}
function scheduleRearRefresh(delay=180){clearTimeout(rearRenderTimer);rearRenderTimer=setTimeout(()=>{rearRenderTimer=null;if(!rearPreview.hidden&&!rearTextEditing())renderRearPreview(false);},delay);}
let rearRevision=0,rearSponsorImage=null,rearSponsorOriginalImage=null,rearSponsorRecolor='',rearSponsorOperation=0,rearSponsorPending=false,rearSponsorReview=null,rearSponsorPrepared=null,rearSponsorWarning='',rearSponsorFailure='',rearSponsorSource=null,rearSponsorDiagnostics=[],rearSponsorRegion=null,rearSuggestedPrevious=null,rearRenderTimer=null,rearRenderedRevision=-1,rearRenderedData=null;
function effectiveRearInkColor(){if(typeof rearTextInkDecision==='function')return rearTextInkDecision().color;if(/^#[0-9a-f]{6}$/i.test(rearContent.inkColor))return rearContent.inkColor;if(state.recolor&&state.recolorApplied&&/^#[0-9a-f]{6}$/i.test(state.color))return state.color;return null;}
function rearTextInkError(){if(typeof rearTextInkDecision!=='function'||!['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim()))return '';const decision=rearTextInkDecision();return decision.ok?'':decision.reason;}
function rearHasContent(){if(typeof isUnprinted==='function'&&isUnprinted()||typeof isReferencePreview==='function'&&isReferencePreview())return false;return !!(rearContent.instagram.trim()||rearContent.website.trim()||rearContent.phone.trim()||rearContent.address.trim()||rearContent.extra.trim()||rearContent.sponsorHash||rearContent.qrEnabled);}
function rearEmptyForSkip(){return !rearHasContent()&&!rearSponsorSource&&!rearSponsorPending&&!rearSponsorReview&&!rearSponsorFailure;}
function rearContinueLabel(empty=false){const next=typeof fragranceReady==='function'&&!fragranceReady()?'koku seçimine geç':'fiyatı gör';return (empty?'Boş bırak ve ':'Onayla ve ')+next+' →';}
function syncRearSkip(){const empty=rearEmptyForSkip();$('skipEmptyRear').textContent=rearContinueLabel(true);$('rearToPrice').textContent=rearInputPending?'Yazdıklarımı önizle':rearContinueLabel();$('skipEmptyRear').hidden=!empty;$('skipEmptyRear').disabled=!empty;$('rearToPrice').hidden=empty;if(!empty)$('rearEditor').open=true;}
function rearQuoteSnapshot(){if(typeof isUnprinted==='function'&&isUnprinted()||typeof isReferencePreview==='function'&&isReferencePreview())return null;return {revision:rearRevision,instagram:rearContent.instagram.trim(),website:rearContent.website.trim(),phone:rearContent.phone.trim(),address:rearContent.address.trim(),extra:rearContent.extra.trim(),inkColor:effectiveRearInkColor(),sponsorHash:rearContent.sponsorHash||null,sponsorRecolor:rearSponsorRecolor||null,qr:rearContent.qrEnabled?{enabled:true,url:rearContent.qrUrl.trim(),inkRule:'darkest-existing-design-ink'}:null};}
function rearQuoteReady(){if(typeof isReferencePreview==='function'&&isReferencePreview())return !!globalThis.ReferenceRecovery?.current();if(typeof isUnprinted==='function'&&isUnprinted())return true;return !rearSponsorPending&&!rearSponsorReview&&!rearSponsorFailure&&(!rearHasContent()||(rearPreviewReady&&rearRenderedRevision===rearRevision&&!!rearRenderedData&&rearPreviewFingerprint===designFingerprint()&&!rearTextInkError()));}
function rearQuoteImage(){if(typeof isUnprinted==='function'&&isUnprinted())return null;return rearHasContent()&&rearQuoteReady()?rearRenderedData:null;}
function rearValidationError(){const safetyError=typeof contentSafetyError==='function'?contentSafetyError('rear'):'';if(safetyError)return safetyError;const policyError=typeof visualPreviewPolicyError==='function'?visualPreviewPolicyError():typeof printPolicyError==='function'?printPolicyError():'';if(policyError)return policyError;if(rearSponsorFailure)return rearSponsorFailure;if(rearSponsorPending)return 'Sponsor logosu ayrıştırılıyor; lütfen bekleyin.';if(rearSponsorReview)return 'Ayrıştırılan sponsor logosunu kontrol edip kullanmayı onaylayın.';const textError=rearTextInkError();if(textError)return textError;if(rearContent.qrEnabled){if(!rearContent.qrUrl.trim())return 'QR kod için menü veya bağlantı adresini yazın.';try{QRPreview.encodeUrl(rearContent.qrUrl);resolvedRearQrInk();}catch(e){return e.message;}}return '';}
function clearRearContent(){rearPreviewIssue='';const active=document.activeElement;if(rearTextFieldIds.includes(active?.id))active.blur?.();rearInputPending=false;rearComposingFields.clear();rearSponsorOperation++;rearSponsorPending=false;rearSponsorReview=null;rearSponsorPrepared=null;rearSponsorWarning='';rearSponsorFailure='';rearSponsorSource=null;rearSponsorRegion=null;rearSponsorDiagnostics=[];rearSuggestedPrevious=null;rearSponsorImage=null;rearSponsorOriginalImage=null;rearSponsorRecolor='';Object.assign(rearContent,{instagram:'',website:'',phone:'',address:'',extra:'',inkColor:'',qrEnabled:false,qrUrl:'',sponsorName:'',sponsorHash:''});rearRevision++;if(typeof syncPrintInks==='function')syncPrintInks();rearRenderedData=null;rearRenderedRevision=-1;clearTimeout(rearRenderTimer);if($('rearInstagram')){for(const id of rearTextFieldIds)$(id).value='';syncRearFields();}}
function rearChanged(textInput=false){
 // Commit the literal field value and revoke stale output immediately. Pixel
 // analysis/policy checks and PNG encoding wait until the user leaves editing.
 rearRevision++;rearPreviewGeneration++;rearRenderedData=null;rearRenderedRevision=-1;rearPreviewReady=false;rearInputPending=true;
 invalidateQuote();latest=null;syncRearPreviewStatus();syncRearSkip();
 if(!textInput&&!rearTextEditing()){if(typeof syncPrintInks==='function')syncPrintInks();rearInputPending=false;}
 $('rearToPrice').disabled=!rearInputPending;$('rearToPrice').textContent=rearInputPending?'Yazdıklarımı önizle':rearContinueLabel();scheduleRearRefresh();
}
let rearPreviewGeneration=0,rearPreviewFingerprint=null,rearPreviewReady=false,rearPreviewIssue='';
const rearPreview=document.createElement('section');rearPreview.id='rearPreview';rearPreview.hidden=true;
rearPreview.innerHTML='<h1 id="rearTitle" tabindex="-1">Arka yüz</h1><p class="subtitle">Arka yüze ekleme yapmak isteğe bağlıdır.</p><div class="rearFlipScene"><div id="rearPreviewStatus" class="rearPreviewStatus" role="status" hidden></div><div id="rearFlipCard" class="rearFlipCard"><div class="rearFlipFace rearFlipFront" aria-hidden="true"><img id="rearFrontImage" alt=""></div><div class="rearFlipFace rearFlipBack"><img id="rearBlankImage" alt="Boş arka ambalaj; ortadaki yapıştırma dikişi görünür"></div></div></div><p id="rearAssetError" role="alert" hidden>Arka yüz görseli yüklenemedi. <button id="retryRearAsset" class="outline" type="button">Yeniden dene</button></p><button id="skipEmptyRear" class="primary full" type="button">Boş bırak ve koku seçimine geç →</button><details id="rearEditor" class="rearEditor"><summary>Arka yüze bilgi veya logo ekle</summary><h2>Arka yüze ne ekleyelim?</h2><p class="hint">Hepsi isteğe bağlı. İstemediğiniz alanı boş bırakın.</p><div class="rearFieldGrid"><label>Instagram<input id="rearInstagram" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" type="text" maxlength="80" placeholder="@isletmeniz"></label><label>Web sitesi<input id="rearWebsite" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" inputmode="url" type="text" maxlength="140" placeholder="www.ornek.com"></label><label>Telefon<input id="rearPhone" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" type="tel" maxlength="50" placeholder="+90 …"></label><label>Adres<input id="rearAddress" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" type="text" maxlength="220" placeholder="İsteğe bağlı adres"></label></div><details class="rearOptional"><summary>Ek yazı ve yazı rengi</summary><label>Ek yazı / slogan<input id="rearExtra" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" type="text" maxlength="140" placeholder="İsteğe bağlı işletme adı veya kısa slogan"></label><label>Arka yüz yazı rengi<select id="rearInkColor"><option value="">Ön yüzle uyumlu / otomatik</option><option value="#111111">Siyah</option><option value="#ffffff">Beyaz</option><option value="#102f59">Lacivert</option><option value="#800d2e">Bordo</option><option value="#245b47">Yeşil</option><option value="#b58a43">Altın tonu</option><option value="#edb9a1">Şeftali tonu</option></select></label><p class="hint">Bu ekran rengi önizlemesidir; Pantone veya baskı renk garantisi değildir.</p></details><details class="rearOptional"><summary>Sponsor logosu ekle</summary><p class="hint">Logo ya da uygun bir ürün fotoğrafı ekleyin. Ayrıştırılan logoyu kontrol ederek kullanın; karmaşık fotoğraflar işlenemeyebilir.</p><label class="rearSponsorPicker"><span id="rearSponsorPickerText">Sponsor görseli seç</span><input id="rearSponsorUpload" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml"></label><p id="rearSponsorName"></p><figure id="rearSponsorSourcePanel" hidden><figcaption>Yüklediğiniz özgün görsel · bu sayfada korunur</figcaption><img id="rearSponsorSourceImage" alt="Seçtiğiniz sponsor görseli"></figure><section id="rearSponsorRegionPanel" hidden><h3>Aynı görselden marka alanını seçin</h3><p class="hint">Ambalajın veya logonun tüm marka yazılarını içine alan bir kutu çizin. Ekran düğmeleri ve açıklamalar dışarıda kalsın. Yeni dosya gerekmez.</p><canvas id="rearSponsorRegionCanvas" aria-label="Tam marka alanını seçmek için sürükleyin"></canvas><details class="rearRegionFine"><summary>Alanı sayısal olarak ayarla (isteğe bağlı)</summary><div class="rearRegionCoordinates"><label>Sol (%)<input id="rearRegionLeft" type="number" min="0" max="100"></label><label>Üst (%)<input id="rearRegionTop" type="number" min="0" max="100"></label><label>Sağ (%)<input id="rearRegionRight" type="number" min="0" max="100"></label><label>Alt (%)<input id="rearRegionBottom" type="number" min="0" max="100"></label></div></details><p id="rearRegionMessage" role="status"></p><button id="previewRearRegion" class="primary" type="button" disabled>Seçtiğim alanı ayrıştır</button><button id="cancelRearRegion" class="outline" type="button">Seçimi iptal et</button></section><button id="retryRearSponsor" class="outline" type="button" hidden>Aynı görselle yeniden dene</button><details id="rearSponsorDiagnostics" hidden><summary>İşlem ayrıntıları</summary><pre id="rearSponsorDiagnosticText"></pre><p class="hint">Bu bilgiler yalnız cihazınızda gösterilir; otomatik gönderilmez.</p></details><div id="rearSponsorReview" hidden><p id="rearSponsorPaletteNote" class="notice light" hidden></p><p class="hint">Logo ve tüm marka yazıları kaldı mı? Fotoğrafın kendisi ambalaja yerleştirilmez.</p><div class="rearSponsorCompare"><figure><figcaption>Yüklediğiniz görsel</figcaption><img id="rearSponsorOriginal" alt="Özgün sponsor görseli"></figure><figure><figcaption>Ayrıştırılan logo</figcaption><img id="rearSponsorExtracted" alt="Sponsor logo önerisi"></figure></div><button id="acceptRearSponsor" class="primary" type="button">Bu logoyu kullan</button><button id="rejectRearSponsor" class="outline" type="button">Bu doğru değil · kaldır</button></div><p id="rearSponsorWarning" class="notice light" hidden></p><div id="rearContrastOptions" class="rearContrastOptions" hidden><p class="hint">Önce yalnız arka logo rengini değiştirmeyi deneyebilirsiniz. Zemin önerileri yalnız arka logo için hesaplanır; ön yüzdeki baskıyla uyumu ayrıca kontrol edin. Zemin seçimi iki yüzü değiştirir ve ön yüz yeniden onaylanır.</p><div id="rearContrastChoices" class="rearContrastChoices"></div><button id="rearContrastUndo" class="outline" type="button" hidden>Önceki zemin rengine dön</button></div><button id="removeRearSponsor" class="outline" type="button" hidden>Logoyu kaldır</button></details><label class="rearQrToggle"><input id="rearQrEnabled" type="checkbox"> QR kod ekle <small>(isteğe bağlı)</small></label><div id="rearQrFields" hidden><label>QR bağlantısı<input id="rearQrUrl" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" inputmode="url" type="url" maxlength="512" placeholder="https://… menü, site veya sosyal medya bağlantısı"></label><div class="rearQuickLinks"><button id="rearQrWebsite" class="textButton" type="button">Web sitesini kullan</button><button id="rearQrInstagram" class="textButton" type="button">Instagram adresini kullan</button></div><p class="hint">QR, tasarımdaki mevcut renklerin en koyusuyla oluşturulur; ayrı siyah renk eklenmez. Baskıdan önce boyut ve telefonla okunurluk kontrol edilir.</p></div><p id="rearEditorError" class="actionHelp" role="alert" hidden></p><p id="rearPriceNote" class="notice light" hidden>Arka yüz içeriği eklendi. Ön ve arka yüzün toplam baskı renkleri/klişesi teknik incelemede netleşir; gösterilen ara toplam klişe bedelini içermez.</p></details><div class="rearActions"><button id="backToFront" class="outline" type="button">← Ön yüze dön</button><button id="rearToPrice" class="primary" type="button">Onayla ve koku seçimine geç →</button></div>';
$('design').after(rearPreview);
function resetRearPreview(){clearRearContent();rearPreviewGeneration++;rearPreviewFingerprint=null;rearPreviewReady=false;rearPreview.hidden=true;$('rearFlipCard').classList.remove('is-flipped');$('rearFrontImage').removeAttribute('src');if(step===4){step=1;$('design').hidden=false;}}
function hideRearPreview(){globalThis.HijyenLabJourneyMotion?.cancelAll();rearPreviewGeneration++;rearPreview.hidden=true;}
function showRearPreview(){
 globalThis.HijyenLabJourneyMotion?.cancelAll();
 if(typeof isUnprinted==='function'&&isUnprinted()){hideRearPreview();go(2);return;}
 if(designIssue()||!appliedFrontApproved()){showDesignIssue();return false;}
 rearPreviewFingerprint=designFingerprint();const front=typeof visualPreviewImageData==='function'?visualPreviewImageData():imageData();
 ['design','pricing','summary','photoEditor','pdfPicker','whiteCarrierPanel'].forEach(id=>{if($(id))$(id).hidden=true;});step=4;rearPreview.hidden=false;globalThis.HijyenLabJourneyMotion?.front();$('simpleTools').hidden=true;$('simpleDetails').hidden=true;
 $('rearFlipCard').classList.remove('is-flipped');$('rearFrontImage').src=front;$('rearEditor').open=!rearEmptyForSkip();syncRearFields();renderRearPreview(true);
 status('');globalThis.HijyenLabResponsiveJourney?.enter('rearPreview');return true;
}
function renderRearPreview(flip){
 if(rearTextEditing())return;
 clearTimeout(rearRenderTimer);rearRenderTimer=null;
 if(rearInputPending){if(typeof syncPrintInks==='function')syncPrintInks();rearInputPending=false;}
 $('rearToPrice').textContent=rearContinueLabel();
 const generation=++rearPreviewGeneration,revision=rearRevision,background=state.bg;if(rearSponsorPrepared&&typeof RearLogo!=='undefined'){rearSponsorWarning=[rearSponsorPrepared.paletteProposalNote,rearSponsorPrepared.method?.includes('photo')?rearSponsorPrepared.contrastWarning:'',RearLogo.contrastWarning(activeRearSponsor(),background)].filter(Boolean).join(' ');$('rearSponsorWarning').textContent=rearSponsorWarning;$('rearSponsorWarning').hidden=!rearSponsorWarning;}rearPreviewReady=false;syncRearSkip();$('rearToPrice').disabled=true;$('rearAssetError').hidden=true;$('rearEditorError').hidden=true;$('rearPriceNote').hidden=!rearHasContent();
 syncRearContrast();syncRearPreviewStatus();const error=rearValidationError();if(error){rearPreviewIssue=error;rearRenderedData=null;rearRenderedRevision=-1;syncRearPreviewStatus();$('rearEditorError').textContent=error;$('rearEditorError').hidden=false;if(rearTextInkError()){const colorPanel=$('rearInkColor').closest('details');if(colorPanel)colorPanel.open=true;const choose=document.createElement('button');choose.type='button';choose.className='outline';choose.textContent='Yazı rengini seç';choose.onclick=()=>{$('rearInkColor').scrollIntoView({block:'center',behavior:'smooth'});$('rearInkColor').focus();};$('rearEditorError').append(choose);}return;}
 $('rearBlankImage').alt=globalThis.selectedProductId==='BM21'?'7 × 12 cm arka yüz yaklaşık önizlemesi; onaylı boş görsel kullanılır':'Boş arka ambalaj; ortadaki yapıştırma dikişi görünür';let renderedURL=null;const rear=$('rearBlankImage'),current=()=>generation===rearPreviewGeneration&&revision===rearRevision&&!rearPreview.hidden&&!rearTextEditing()&&rearPreviewFingerprint===designFingerprint();
 rear.onload=()=>{if(!current()||!renderedURL||rear.src!==renderedURL)return;if(!rear.naturalWidth){rear.onerror();return;}rearPreviewIssue='';rearPreviewReady=true;syncRearSkip();syncRearPreviewStatus(true);rearRenderedRevision=revision;rearRenderedData=rear.src;$('rearToPrice').disabled=false;if(!flip)globalThis.HijyenLabJourneyMotion?.rear();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(current())$('rearFlipCard').classList.add('is-flipped');}));};
 rear.onerror=()=>{if(!current())return;rearPreviewIssue='Arka yüz görseli yüklenemedi.';rearPreviewReady=false;syncRearPreviewStatus();syncRearSkip();$('rearToPrice').disabled=true;$('rearAssetError').hidden=false;};
 const source=new Image();source.onload=()=>{if(!current())return;try{renderedURL=rearMaterialDataURL(source,background);rear.src=renderedURL;}catch(error){rearPreviewIssue=error.message||'Arka yüz hazırlanamadı.';rearPreviewReady=false;syncRearPreviewStatus();syncRearSkip();$('rearToPrice').disabled=true;$('rearEditorError').textContent=rearPreviewIssue;$('rearEditorError').hidden=false;}};const backAsset=typeof currentProduct==='function'?currentProduct().backAsset:'assets/bm12-back-blank.png',webBack=typeof ProductCatalog!=='undefined'&&ProductCatalog.webAsset?ProductCatalog.webAsset(backAsset):backAsset;source.onerror=()=>{if(source.src&&webBack!==backAsset&&!source.dataset?.pngFallback){if(source.dataset)source.dataset.pngFallback='1';source.src=backAsset;return;}if(current())rear.onerror();};source.src=webBack;
}
function syncRearFields(){syncRearSkip();for(const [id,key]of [['rearInstagram','instagram'],['rearWebsite','website'],['rearPhone','phone'],['rearAddress','address'],['rearExtra','extra'],['rearInkColor','inkColor'],['rearQrUrl','qrUrl']]){const input=$(id);if(input!==document.activeElement&&!rearComposingFields.has(id)&&input.value!==rearContent[key])input.value=rearContent[key];}$('rearQrEnabled').checked=rearContent.qrEnabled;$('rearQrFields').hidden=!rearContent.qrEnabled;$('rearSponsorName').textContent=rearSponsorSource?.file.name||rearContent.sponsorName;syncRearSource();$('removeRearSponsor').hidden=!(rearContent.sponsorHash||rearSponsorReview||rearSponsorFailure||rearSponsorSource);$('rearSponsorReview').hidden=!rearSponsorReview;$('rearSponsorPaletteNote').textContent=rearSponsorReview?.prepared?.paletteProposalNote||'';$('rearSponsorPaletteNote').hidden=!rearSponsorReview?.prepared?.paletteProposalNote;$('rearSponsorWarning').hidden=!rearSponsorWarning;$('rearSponsorWarning').textContent=rearSponsorWarning;syncRearContrast();}
for(const [id,key]of [['rearInstagram','instagram'],['rearWebsite','website'],['rearPhone','phone'],['rearAddress','address'],['rearExtra','extra'],['rearInkColor','inkColor'],['rearQrUrl','qrUrl']])$(id).oninput=()=>{if(key==='inkColor'&&$(id).value&&typeof textColorAllowed==='function'&&!textColorAllowed($(id).value)){$(id).value=rearContent[key];status(PrintPolicy.CONTACT_MESSAGE);return;}rearContent[key]=$(id).value;rearChanged(key!=='inkColor');};
$('rearQrEnabled').onchange=()=>{rearContent.qrEnabled=$('rearQrEnabled').checked;if(!rearContent.qrEnabled){rearContent.qrUrl='';$('rearQrUrl').value='';}syncRearFields();rearChanged();};
$('rearQrWebsite').onclick=()=>{const value=rearContent.website.trim();if(!value){$('rearEditorError').textContent='Önce web sitesi alanını doldurun.';$('rearEditorError').hidden=false;return;}rearContent.qrUrl=/^https?:\/\//i.test(value)?value:'https://'+value;$('rearQrUrl').value=rearContent.qrUrl;syncRearFields();rearChanged();};
$('rearQrInstagram').onclick=()=>{const value=rearContent.instagram.trim();if(!value){$('rearEditorError').textContent='Önce Instagram adresini yazın.';$('rearEditorError').hidden=false;return;}rearContent.qrUrl=/^https?:\/\//i.test(value)?value:'https://www.instagram.com/'+value.replace(/^@/,'')+'/';$('rearQrUrl').value=rearContent.qrUrl;syncRearFields();rearChanged();};
function activeRearSponsor(){if(!rearSponsorPrepared)return null;if(!rearSponsorRecolor)return rearSponsorPrepared;return {...rearSponsorPrepared,inkSamples:[{rgb:[1,3,5].map(i=>parseInt(rearSponsorRecolor.slice(i,i+2),16)),count:1}]};}
function coloredRearLogo(color){const source=rearSponsorOriginalImage,c=document.createElement('canvas');c.width=source.width;c.height=source.height;const cx=c.getContext('2d');cx.drawImage(source,0,0);cx.globalCompositeOperation='source-in';cx.fillStyle=color;cx.fillRect(0,0,c.width,c.height);return c;}
function syncRearContrast(){if(typeof RearContrast==='undefined')return;const choices=$('rearContrastChoices'),active=activeRearSponsor(),suggestions=active?RearContrast.suggest(active.inkSamples,state.bg):[],canRecolor=rearSponsorPrepared&&RearContrast.singleInk(rearSponsorPrepared.inkSamples),poor=active&&RearContrast.score(active.inkSamples,state.bg)?.lowFraction>.2;choices.replaceChildren();$('rearContrastOptions').hidden=!suggestions.length&&!rearSuggestedPrevious&&!(canRecolor&&poor)&&!rearSponsorRecolor;$('rearContrastUndo').hidden=!rearSuggestedPrevious;if(!rearSponsorImage)return;
 const add=(image,color,text,action)=>{const button=document.createElement('button'),preview=document.createElement('img'),label=document.createElement('span');button.type='button';button.className='rearContrastChoice';preview.src=image.toDataURL('image/png');preview.alt=text;preview.style.backgroundColor=color;label.textContent=text;button.append(preview,label);button.onclick=action;choices.append(button);};
 if(canRecolor&&poor)for(const [color,name]of [['#ffffff','beyaz'],['#111111','siyah']]){const candidate=RearContrast.score([{rgb:[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),count:1}],state.bg);if(candidate.lowFraction>.2)continue;const preview=coloredRearLogo(color);add(preview,state.bg,'Yalnız arka logoyu '+name+' yap',()=>{rearSponsorImage=preview;rearSponsorRecolor=color;syncRearFields();rearChanged();});}
 if(rearSponsorRecolor)add(rearSponsorOriginalImage,state.bg,rearSponsorPrepared?.flatPrintProposal?.method==='rear-canonical-flat-proposal-v1'?'Onaylanan renk önerisine dön':'Özgün logo rengine dön',()=>{rearSponsorImage=rearSponsorOriginalImage;rearSponsorRecolor='';syncRearFields();rearChanged();});
 for(const suggestion of suggestions){if(state.whiteCarrierWhiteOnly&&suggestion.color!=='#ffffff')continue;add(rearSponsorImage,suggestion.color,'İki yüzü '+suggestion.label.toLocaleLowerCase('tr-TR')+' yap',()=>{rearSuggestedPrevious={bg:state.bg,bgSource:state.bgSource,bgPantone:state.bgPantone,bgDecisionPending:state.bgDecisionPending};chooseBackground(suggestion.color);rearChanged();go(1);status('İki yüzün zemini değişti; logo rengi korunuyor. Ön yüzü kontrol edip yeniden onaylayın.');});}}
$('rearContrastUndo').onclick=()=>{if(!rearSuggestedPrevious)return;const prior=rearSuggestedPrevious;rearSuggestedPrevious=null;chooseBackground(prior.bg);Object.assign(state,prior);refresh();rearChanged();go(1);status('Önceki zemin geri geldi. Ön yüzü kontrol edip yeniden onaylayın.');};
$('removeRearSponsor').onclick=()=>{rearSponsorSource=null;rearSponsorRegion=null;rearSponsorDiagnostics=[];rearSponsorOperation++;rearSponsorPending=false;rearSponsorReview=null;rearSponsorPrepared=null;rearSponsorWarning='';rearSponsorFailure='';rearSponsorImage=null;rearSponsorOriginalImage=null;rearSponsorRecolor='';rearContent.sponsorHash='';rearContent.sponsorName='';syncRearFields();rearChanged();};
function sponsorErrorText(error){return typeof error?.message==='string'?error.message.slice(0,500):'İşlem tamamlanamadı.';}
function syncRearSource(){
 syncRearRegion();const source=rearSponsorSource;$('rearSponsorPickerText').textContent=source?'Görseli değiştir':'Sponsor görseli seç';$('rearSponsorSourcePanel').hidden=!source?.data;
 if(source?.data)$('rearSponsorSourceImage').src=source.data;else $('rearSponsorSourceImage').removeAttribute('src');
 $('retryRearSponsor').hidden=!source||!rearSponsorFailure;$('retryRearSponsor').disabled=rearSponsorPending;
 $('rearSponsorDiagnostics').hidden=!rearSponsorDiagnostics.length;
 $('rearSponsorDiagnosticText').textContent=['Uygulama: V37',...rearSponsorDiagnostics.map(item=>item.stage+': '+item.message)].join('\n');
}
function syncRearPreviewStatus(ready=false){
 const blocked=!!(rearSponsorPending||rearSponsorReview||rearSponsorFailure||rearPreviewIssue),node=$('rearPreviewStatus');
 node.hidden=!blocked;
 node.textContent=rearSponsorPending?'Logo işleniyor. Önceki arka yüz önizlemesi gizlendi.':rearSponsorReview?'Aşağıdaki logo önerisini kontrol edip “Bu logoyu kullan” düğmesine dokunun.':rearSponsorFailure?'Logo yerleştirilemedi. Önceki arka yüz geçerli değildir. Aşağıdan yeniden deneyin veya logoyu kaldırın.':rearPreviewIssue?'Arka yüz henüz hazır değil. Aşağıdaki uyarıyı kontrol edin; önceki önizleme geçerli değildir.':'';
 // Hide both faces: an old front/back snapshot must not masquerade as the new rear.
 $('rearFlipCard').hidden=blocked;
}
function rearRegionError(error){return ['SOURCE_REGION_REQUIRED','SCREEN_REGION_REQUIRED'].includes(error?.code);}
function rearRegionBox(box,w,h){return Array.isArray(box)&&box.length===4&&box.every(Number.isSafeInteger)&&box[0]>=0&&box[1]>=0&&box[2]<=w&&box[3]<=h&&box[2]-box[0]>=16&&box[3]-box[1]>=16&&(box[2]-box[0])*(box[3]-box[1])<=4000000;}
function syncRearRegion(){
 const region=rearSponsorRegion,panel=$('rearSponsorRegionPanel');panel.hidden=!region;
 if(!region)return;
 const canvas=$('rearSponsorRegionCanvas'),image=region.source.image,w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
 canvas.width=Math.min(900,w);canvas.height=Math.max(1,Math.round(h*canvas.width/w));
 const cx=canvas.getContext('2d');cx.drawImage(image,0,0,canvas.width,canvas.height);
 if(region.box){const b=region.box;cx.strokeStyle='#0875f2';cx.lineWidth=3;cx.strokeRect(b[0]*canvas.width/w,b[1]*canvas.height/h,(b[2]-b[0])*canvas.width/w,(b[3]-b[1])*canvas.height/h);}
 $('previewRearRegion').disabled=rearSponsorPending||!rearRegionBox(region.box,w,h);
 for(const [i,id]of ['rearRegionLeft','rearRegionTop','rearRegionRight','rearRegionBottom'].entries())$(id).value=region.box?+(region.box[i]*100/(i%2?h:w)).toFixed(2):'';
}
function setRearRegionBox(box){
 if(!rearSponsorRegion||rearSponsorPending)return;
 rearSponsorOperation++;rearSponsorReview=null;rearSponsorPrepared=null;rearSponsorImage=null;rearSponsorOriginalImage=null;rearContent.sponsorHash='';rearContent.sponsorName='';
 rearSponsorRegion.box=box;rearSponsorFailure='Seçtiğiniz alanı ayrıştırıp tüm marka ayrıntılarını kontrol edin.';
 $('rearRegionMessage').textContent=rearSponsorFailure;syncRearFields();rearChanged();
}
const rearRegionCanvas=$('rearSponsorRegionCanvas');
function rearRegionPoint(event){const r=rearRegionCanvas.getBoundingClientRect(),img=rearSponsorRegion.source.image,w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;return [Math.round(Math.max(0,Math.min(1,(event.clientX-r.left)/r.width))*w),Math.round(Math.max(0,Math.min(1,(event.clientY-r.top)/r.height))*h)];}
rearRegionCanvas.onpointerdown=event=>{if(!rearSponsorRegion||rearSponsorPending)return;rearSponsorRegion.drag=rearRegionPoint(event);rearRegionCanvas.setPointerCapture(event.pointerId);setRearRegionBox(null);};
rearRegionCanvas.onpointermove=event=>{if(!rearSponsorRegion?.drag||rearSponsorPending)return;const a=rearSponsorRegion.drag,b=rearRegionPoint(event);setRearRegionBox([Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]);};
rearRegionCanvas.onpointerup=()=>{if(rearSponsorRegion)rearSponsorRegion.drag=null;};
rearRegionCanvas.onpointercancel=()=>{if(rearSponsorRegion){rearSponsorRegion.drag=null;setRearRegionBox(null);}};
for(const id of ['rearRegionLeft','rearRegionTop','rearRegionRight','rearRegionBottom'])$(id).onchange=()=>{if(!rearSponsorRegion||rearSponsorPending)return;const img=rearSponsorRegion.source.image,w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,values=['rearRegionLeft','rearRegionTop','rearRegionRight','rearRegionBottom'].map(id=>$(id).value);if(values.some(v=>v===''))return;setRearRegionBox(values.map((v,i)=>Math.round(Number(v)*(i%2?h:w)/100)));};
$('previewRearRegion').onclick=()=>{const region=rearSponsorRegion;if(!region||rearSponsorPending||region.source!==rearSponsorSource)return;const img=region.source.image;if(!rearRegionBox(region.box,img.naturalWidth||img.width,img.naturalHeight||img.height))return;return processRearSponsor(region.source.file,{source:region.source,box:region.box.slice()});};
$('cancelRearRegion').onclick=()=>{rearSponsorOperation++;rearSponsorRegion=null;rearSponsorPending=false;rearSponsorReview=null;rearSponsorFailure='Alan seçimi iptal edildi. Aynı görselle yeniden deneyebilir veya logoyu kaldırabilirsiniz.';syncRearFields();rearChanged();};
// Canonical palette work runs only for a newly decoded sponsor, never from an
// input/refresh handler or on an already approved sponsor. Approval remains the
// existing original-versus-proposal review, with a current front binding.
function rearCanonicalPaletteContext(){
 if(typeof approvedFlatPhotoPalette!=='function')return null;
 const front=approvedFlatPhotoPalette(null,0,0);if(front?.inkIdentity!=='verified-rendered-flat-palette')return null;
 const input={front:{...front,status:'estimated'},background:typeof inkGroundColor==='function'?inkGroundColor():state.bg,frontTextColor:state.text&&!state.textPending?state.textColor:null,additional:globalThis.MultiLogo?.palettes()||[],rear:{sponsor:{status:'none'},textColor:['instagram','website','phone','address','extra'].some(k=>rearContent[k].trim())?rearContent.inkColor||null:null}};
 const combined=typeof CombinedInks!=='undefined'?CombinedInks.estimate(input):{status:'unknown'};
 if(combined.status!=='estimated'||combined.count<1||combined.count>3)return {ok:false,reason:'existing-palette-over-limit-or-unverified'};
 const colors=combined.colors.map(c=>c.toLowerCase());
 return {ok:true,colors,background:state.bg.toLowerCase(),frontDesignFingerprint:designFingerprint(),binding:JSON.stringify([designFingerprint(),state.processingResult?.flatPrintProposal?.outputPixelSHA256||null,state.bg.toLowerCase(),colors])};
}
function rearCanonicalGap(reason){
 const reasons={
  'existing-palette-over-limit-or-unverified':'Ön yüz, zemin ve ek yazıların ortak renkleri üç renk içinde doğrulanamadı.',
  'missing-prepared-pixels':'Ayrıştırılan sponsorun gerçek pikselleri doğrulanamadı.',
  'unverified-source-identity':'Sponsorun kaynak kimliği doğrulanamadı.',
  'proposal-engine-unavailable':'Düz renk öneri aracı bu sayfada yüklenemedi.',
  'canonical-contrast-or-roles':'Mevcut renklerle sponsorun ayrı renk alanları, küçük yazıları ve zemin karşıtlığı birlikte korunamadı.',
  'source-detail-would-disappear':'Bazı açık renkli sponsor ayrıntıları kaybolabileceği için otomatik uyarlama yapılmadı.',
  'rendered-pixels-mismatch':'Gösterilecek sponsor görüntüsü ile hesaplanan renkler doğrulanamadı.',
  'front-palette-changed':'Ön yüzün renkleri değişti; sponsor önerisini aynı görselle yeniden hazırlayın.',
  'interior-opacity-ramp-needs-review':'Sponsorun iç saydamlık geçişleri güvenle düz renge çevrilemedi.',
  'photographic-or-noisy-source-needs-review':'Sponsorun fotoğraf dokusu veya bulanıklığı küçük ayrıntıları koruyan renk önerisini engelliyor.',
  'photographic-color-complexity-needs-review':'Sponsorun renk dokusu düz logo renklerinden güvenle ayrılamadı.',
  'rectangular-source-needs-review':'Sponsorun dolu dikdörtgen alanı logo ile fotoğraf/taşıyıcı olarak güvenle ayrılamadı.',
  'contrasting-adjacencies-need-more-than-three-inks':'Birbirine değen sponsor renklerinin ayrımı mevcut üç renkle korunamadı.'
 };
 return (reasons[reason]||'Sponsorun tüm marka ayrıntıları mevcut renklerle güvenle korunamadı.')+' Özgün görsel korunuyor; bu denemede ortak palete uyarlanmış bir öneri sunulmadı.';
}
function rearCanonicalPixels(data,width,height,context){
 const decline=reason=>({applied:false,reason}),hex=c=>'#'+Array.from(c,v=>v.toString(16).padStart(2,'0')).join(''),rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 if(!data||data.length!==width*height*4||!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||width*height>4000000)return decline('missing-prepared-pixels');
 const white=(d,i)=>d[i]===255&&d[i+1]===255&&d[i+2]===255,dist=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
 // Already flat native graphics need no geometric classifier. All opaque color
 // roles, including one-pixel/small disconnected details, participate equally.
 const exact=new Set();for(let i=0;i<data.length;i+=4)if(data[i+3]===255&&!white(data,i)){exact.add(hex(data.subarray(i,i+3)));if(exact.size>3)break;}
 let flat=new Uint8ClampedArray(data),sourceColors=[...exact],simple=sourceColors.length>0&&sourceColors.length<=3;
 if(simple){const colors=sourceColors.map(rgb);for(let i=0;i<data.length;i+=4){if(!data[i+3]||white(data,i))continue;const color=Array.from(data.subarray(i,i+3)),nearest=colors.reduce((a,b)=>dist(color,a)<=dist(color,b)?a:b);if(dist(color,nearest)>(data[i+3]===255?0:Math.ceil(255/data[i+3])+2)){simple=false;break;}flat.set(nearest,i);}}
 if(!simple){
  if(typeof FlexoDesignProposal==='undefined')return decline('proposal-engine-unavailable');
  const result=FlexoDesignProposal.proposePixels(new Uint8ClampedArray(data),width,height);if(!result.applied)return result;
  flat=result.data;sourceColors=result.metadata.actualProposedPalette;
 }
 const source=sourceColors.map(rgb),target=context.colors.map(rgb),ground=rgb(context.background),labels=new Int8Array(width*height).fill(-1),counts=source.map(()=>0),exposed=new Set(),edges=new Set();
 for(let p=0;p<labels.length;p++){const i=p*4;if(!data[i+3])continue;if(white(flat,i)){if(!white(data,i))return decline('source-detail-would-disappear');continue;}const label=source.findIndex(c=>c.every((v,k)=>flat[i+k]===v));if(label<0)return decline('rendered-pixels-mismatch');labels[p]=label;counts[label]++;}
 for(let p=0;p<labels.length;p++){const a=labels[p];if(a<0)continue;const x=p%width,y=Math.floor(p/width);for(const q of [x>0?p-1:-1,x<width-1?p+1:-1,y>0?p-width:-1,y<height-1?p+width:-1]){const b=q<0?-1:labels[q];if(b<0)exposed.add(a);else if(b!==a)edges.add([Math.min(a,b),Math.max(a,b)].join(':'));}}
 const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,k)=>n+v*[.2126,.7152,.0722][k],0),ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 let best=null,bestCost=Infinity;const assignment=[],total=counts.reduce((a,b)=>a+b,0);
 function choose(index){
  if(index<source.length){for(let t=0;t<target.length;t++){assignment[index]=t;choose(index+1);}return;}
  for(let a=0;a<source.length;a++){
   if(exposed.has(a)&&ratio(target[assignment[a]],ground)<(counts[a]<total*.03?3:2))return;
   for(let b=a+1;b<source.length;b++){
    const boundary=edges.has(a+':'+b),same=assignment[a]===assignment[b];
    // Never collapse foreground/background, or independently colored roles when
    // a full distinct mapping exists. Near tonal siblings may share one ink.
    if(same&&(boundary||target.length>=source.length||dist(source[a],source[b])>65))return;
    if(boundary&&ratio(target[assignment[a]],target[assignment[b]])<Math.min(3,Math.max(1.3,ratio(source[a],source[b])*.65)))return;
   }
  }
  const cost=source.reduce((sum,c,i)=>sum+dist(c,target[assignment[i]])*Math.sqrt(counts[i]),0);
  if(cost<bestCost){bestCost=cost;best=assignment.slice();}
 }
 choose(0);if(!best)return decline('canonical-contrast-or-roles');
 const output=new Uint8ClampedArray(flat),used=new Set();let changedPixels=0;
 for(let p=0;p<labels.length;p++){if(labels[p]<0)continue;const i=p*4,color=target[best[labels[p]]];if(color.some((v,k)=>v!==data[i+k]))changedPixels++;output.set(color,i);used.add(hex(color));}
 return {applied:true,data:output,colors:[...used],changedPixels};
}
async function prepareRearCanonicalProposal(prepared,identity,current){
 const context=rearCanonicalPaletteContext();if(!context)return prepared;
 const decline=reason=>({...prepared,paletteProposalNote:rearCanonicalGap(reason),paletteProposalFailure:reason});
 if(!context.ok)return decline(context.reason);
 if(!/^[a-f0-9]{64}$/i.test(identity||''))return decline('unverified-source-identity');
 const source=prepared.data,width=prepared.width,height=prepared.height;
 const result=rearCanonicalPixels(source,width,height,context);if(!result.applied)return decline(result.reason);
 const make=()=>{const c=document.createElement('canvas');c.width=width;c.height=height;return c;},canvas=make(),cx=canvas.getContext('2d',{willReadFrequently:true}),pixels=cx.createImageData(width,height);pixels.data.set(result.data);cx.putImageData(pixels,0,0);
 const decoded=await loadImage(canvas.toDataURL('image/png'));if(!current())return prepared;
 cx.clearRect(0,0,width,height);cx.drawImage(decoded,0,0);const actual=cx.getImageData(0,0,width,height).data,seen=new Set(),samples=new Map();
 for(let i=0;i<actual.length;i+=4){if(actual[i+3]!==source[i+3])return decline('rendered-pixels-mismatch');if(!actual[i+3])continue;if(actual[i+3]===255){const color='#'+Array.from(actual.subarray(i,i+3),v=>v.toString(16).padStart(2,'0')).join('');if(color!=='#ffffff'&&!result.colors.includes(color))return decline('rendered-pixels-mismatch');if(color!=='#ffffff')seen.add(color);samples.set(color,(samples.get(color)||0)+1);}else for(let k=0;k<3;k++)if(Math.abs(actual[i+k]-result.data[i+k])>Math.ceil(255/actual[i+3])+1)return decline('rendered-pixels-mismatch');}
 if(seen.size!==result.colors.length)return decline('rendered-pixels-mismatch');
 const digest=async bytes=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
 const sourcePixelSHA256=await digest(source),outputPixelSHA256=await digest(actual);if(!current())return prepared;
 if(rearCanonicalPaletteContext()?.binding!==context.binding)return decline('front-palette-changed');
 const metadata={method:'rear-canonical-flat-proposal-v1',sourceSHA256:identity,sourcePixelSHA256,outputPixelSHA256,width,height,actualProposedPalette:result.colors,proposedInkCount:result.colors.length,canonicalPalette:context.colors,frontDesignFingerprint:context.frontDesignFingerprint,frontPaletteBinding:context.binding,alphaUnchanged:true,whiteIsSubstrate:true,renderedPixelsVerified:true,sourceOriginalPreserved:true,customerApprovalRequired:true,physicalInkCountConfirmed:false,changedPixels:result.changedPixels};
 const next={...prepared,data:new Uint8ClampedArray(actual),canvas,canonicalSourceCanvas:prepared.canvas,flatPrintProposal:metadata,inkSamples:[...samples].map(([color,count])=>({rgb:[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),count})),paletteProposalNote:'Sponsor için ön yüz, yazılar ve zeminle ortak en fazla üç renkten oluşan bir fikir önerisi hazırlandı. Özgün görsel değişmedi. Küçük yazıları ve tüm marka ayrıntılarını karşılaştırıp onaylayın.'};
 next.contrastWarning=typeof RearLogo!=='undefined'?RearLogo.contrastWarning(next,state.bg):null;return next;
}
async function processRearSponsor(file,selection=null){
 if(selection&&selection.source!==rearSponsorSource)return;
 const operation=++rearSponsorOperation;
 rearSponsorSource={file,data:selection?.source.data||''};rearSponsorRegion=null;rearSponsorDiagnostics=[];rearSponsorImage=null;rearSponsorOriginalImage=null;rearSponsorRecolor='';rearSponsorReview=null;rearSponsorPrepared=null;rearSponsorWarning='';rearSponsorFailure='';rearContent.sponsorHash='';rearContent.sponsorName='';rearSponsorPending=true;syncRearFields();rearChanged();
 let stage='Dosya okuma';
 try{
  if(file.size>UploadFormat.MAX_BYTES)throw Error('Logo en fazla 8 MB olmalı.');
  const bytes=await file.arrayBuffer();if(operation!==rearSponsorOperation)return;
  const info=UploadFormat.inspect(new Uint8Array(bytes));
  if(!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(info.mime))throw Error('Sponsor logosunu PNG, JPG, WebP veya SVG olarak yükleyin.');
  let data;if(info.mime==='image/svg+xml')data=svgSafe(await file.text()).data;else data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Logo okunamadı.'));reader.readAsDataURL(file);});
  if(operation!==rearSponsorOperation)return;rearSponsorSource.data=data;syncRearSource();
  stage='Görseli açma';const image=await loadImage(data);if(operation!==rearSponsorOperation)return;
  rearSponsorSource.image=image;let input=image;
  if(selection){const w=image.naturalWidth||image.width,h=image.naturalHeight||image.height,b=selection.box;if(!rearRegionBox(b,w,h))throw Error('Seçilen alan geçerli değil veya 4 milyon piksel sınırını aşıyor.');input=document.createElement('canvas');input.width=b[2]-b[0];input.height=b[3]-b[1];input.getContext('2d').drawImage(image,b[0],b[1],input.width,input.height,0,0,input.width,input.height);rearSponsorRegion={source:rearSponsorSource,box:b.slice()};}
  let prepared;stage='Seçilen tam marka grubunu ayrıştırma';
  if(selection){prepared=await RearPhoto.prepareSelected(input,{background:state.bg});}
  else{stage='Düz logo ayrıştırma';
  try{prepared=await RearLogo.prepare(input,{background:state.bg});}
  catch(flatError){
   if(operation!==rearSponsorOperation)return;
   if(rearRegionError(flatError))throw flatError;
   rearSponsorDiagnostics.push({stage,message:sponsorErrorText(flatError)});stage='Fotoğrafta logo bölgesi arama';
   prepared=await RearPhoto.prepare(input,{background:state.bg});
  }}
  if(operation!==rearSponsorOperation)return;stage='Kaynak kimliğini doğrulama';
  const identity=await sourceIdentity(file,bytes);if(operation!==rearSponsorOperation)return;
  if(selection)prepared={...prepared,processing:{...prepared.processing,selectedRegion:selection.box.slice(),sourceDimensions:[image.naturalWidth||image.width,image.naturalHeight||image.height]}};
  stage='Ortak renkli sponsor önerisini doğrulama';prepared=await prepareRearCanonicalProposal(prepared,identity.sha256,()=>operation===rearSponsorOperation);if(operation!==rearSponsorOperation)return;
  rearSponsorRegion=null;rearSponsorPending=false;rearSponsorReview={operation,canvas:prepared.canvas,identity:identity.sha256,name:file.name,prepared};
  $('rearSponsorOriginal').src=data;$('rearSponsorExtracted').src=prepared.canvas.toDataURL('image/png');syncRearFields();rearChanged();
 }catch(error){
  if(operation!==rearSponsorOperation)return;
  rearSponsorPending=false;rearSponsorDiagnostics.push({stage,message:sponsorErrorText(error)});
  rearSponsorFailure='Bu denemede logo güvenle ayrıştırılamadı. Dosyanız aşağıda duruyor. Aynı görselle yeniden deneyebilir veya farklı bir görsel seçebilirsiniz.';
  if(rearRegionError(error)&&rearSponsorSource?.image){rearSponsorRegion={source:rearSponsorSource,box:selection?.box||null};rearSponsorFailure='Ekran öğeleri ile marka alanı karışabilir. Aşağıdaki özgün görselden tam marka alanını seçin.';}
  if(rearSponsorRegion)$('rearRegionMessage').textContent=rearRegionError(error)?rearSponsorFailure:sponsorErrorText(error);
  syncRearFields();rearChanged();$('rearEditorError').textContent=rearSponsorFailure;$('rearEditorError').hidden=false;rearPreviewReady=false;syncRearSkip();$('rearToPrice').disabled=true;
 }
}
$('rearSponsorUpload').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{await processRearSponsor(file);}finally{e.target.value='';}};
$('retryRearSponsor').onclick=()=>{if(rearSponsorPending||!rearSponsorSource)return;return processRearSponsor(rearSponsorSource.file);};
$('acceptRearSponsor').onclick=()=>{const proposal=rearSponsorReview;if(!proposal||proposal.operation!==rearSponsorOperation)return;const canonical=proposal.prepared.flatPrintProposal;if(canonical?.method==='rear-canonical-flat-proposal-v1'&&rearCanonicalPaletteContext()?.binding!==canonical.frontPaletteBinding){rearSponsorFailure=rearCanonicalGap('front-palette-changed');syncRearFields();rearChanged();return;}rearSponsorImage=proposal.canvas;rearSponsorOriginalImage=proposal.canvas;rearSponsorRecolor='';rearContent.sponsorHash=proposal.identity;rearContent.sponsorName=proposal.name;rearSponsorPrepared=proposal.prepared;rearSponsorFailure='';rearSponsorWarning=[proposal.prepared.paletteProposalNote,proposal.prepared.contrastWarning].filter(Boolean).join(' ');rearSponsorReview=null;syncRearFields();rearChanged();};
$('rejectRearSponsor').onclick=()=>$('removeRearSponsor').onclick();
$('backToFront').onclick=()=>go(1);
$('retryRearAsset').onclick=()=>showRearPreview();
$('rearToPrice').onclick=()=>{
 // Previewing newly typed text is not approval of an older rendered image.
 // A truly empty rear has no pixels to approve, including immediately after clearing text.
 if(rearInputPending){const active=document.activeElement;if(rearTextFieldIds.includes(active?.id))active.blur();if(!rearEmptyForSkip()){scheduleRearRefresh(0);return;}}
 if(rearValidationError()){ $('rearEditorError').textContent=rearValidationError();$('rearEditorError').hidden=false;globalThis.HijyenLabResponsiveJourney?.reveal('rearEditorError');return;}if(!rearQuoteReady()||(!rearEmptyForSkip()&&!rearPreviewReady)||rearPreviewFingerprint!==designFingerprint()||!processingSession.isApproved(designFingerprint())||designIssue()){go(1);status('Ön yüz değişti. Yeniden kontrol edip onaylayın.');return;}
 go(2);
};

$('skipEmptyRear').onclick=()=>{if(!rearEmptyForSkip())return;$('rearToPrice').onclick();};

// One response after a completed rear edit, never while entering text.
for(const id of rearTextFieldIds){
 const input=$(id);
 input.addEventListener?.('focus',()=>{globalThis.HijyenLabJourneyMotion?.cancelAll();clearTimeout(rearRenderTimer);if(!rearPreviewReady)rearPreviewGeneration++;});
 input.addEventListener?.('compositionstart',()=>{rearComposingFields.add(id);clearTimeout(rearRenderTimer);});
 input.addEventListener?.('compositionend',()=>{rearComposingFields.delete(id);input.oninput();});
 input.addEventListener?.('blur',()=>{
  // Let the next focus/input/composition event settle first. Switching directly
  // between rear fields must not block the next keyboard event with a redraw.
  if(rearInputPending||!rearPreviewReady)scheduleRearRefresh(0);
  else if(!rearPreview.hidden&&rearRenderedRevision===rearRevision)globalThis.HijyenLabJourneyMotion?.rear();
 });
}
;
/* Picker-only policy UI. Artwork, original logo colors and plate counts are never edited here. */
(function(){
 'use strict';
 const byId=id=>document.getElementById(id),hex=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value)?value.toLowerCase():null;
 let explicitFront=!!state.text?.trim()||!!state.textPantone||(typeof initial!=='undefined'&&state.textColor!==initial.textColor);
 const style=document.createElement('style');
 style.textContent='.printPolicyPalette{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.printPolicyPalette button{min-width:44px;min-height:44px;display:flex;align-items:center;gap:6px;padding:8px;border:1px solid #687588;border-radius:8px;background:#fff;color:#17243b}.printPolicyPalette button[aria-pressed="true"]{outline:2px solid #173c68;outline-offset:1px}.printPolicyPalette i{display:inline-block;width:20px;height:20px;border:1px solid #687588;border-radius:50%}#rearInkColor,#textCustom,#textPantone{min-height:44px}#textColors button{min-width:44px;min-height:44px}.printPolicyNotice{font-size:14px;line-height:1.5;margin:8px 0}';
 document.head.appendChild(style);
 function palette(side){const result=allowedTextPalette(side),colors=[...new Set((result.colors||[]).map(hex).filter(c=>c&&c!=='#ffffff'))];return {...result,colors,capped:colors.length>=PrintPolicy.MAX_PRINT_INKS};}
 function makePanel(anchor,side){
  if(!anchor)return null;
  const box=document.createElement('div');box.id=side+'PrintPolicy';
  const note=document.createElement('p');note.id=side+'PrintPolicyNote';note.className='printPolicyNotice';note.setAttribute('role','status');note.setAttribute('aria-live','polite');
  const choices=document.createElement('div');choices.className='printPolicyPalette';choices.setAttribute('role','group');choices.setAttribute('aria-label','Mevcut baskı renkleri');
  box.append(note,choices);anchor.insertAdjacentElement('afterend',box);return {box,note,choices,key:''};
 }
 const front=makePanel(byId('textColors'),'front'),rear=makePanel(byId('rearInkColor')?.closest('label')||byId('rearInkColor'),'rear');
 function readable(side,color){return side!=='rear'||CombinedInks.checkTextContrast(color,state.bg).ok;}
 function choose(side,color){
  if(!textColorAllowed(color,side)||!readable(side,color))return;
  if(side==='front'){explicitFront=true;remember();state.textColor=color;state.textPantone='';refresh();}
  else{const select=byId('rearInkColor');select.value=color;select.dispatchEvent(new Event('input',{bubbles:true}));}
  sync();
 }
 function renderPanel(panel,side,p,current,hasText){
  if(!panel)return;
  const invalid=hasText&&!!current&&!textColorAllowed(current,side),contrast=side==='rear'&&hasText&&!!current?CombinedInks.checkTextContrast(current,state.bg):null;
  panel.note.textContent=p.colors.length>PrintPolicy.MAX_PRINT_INKS?PrintPolicy.CONTACT_MESSAGE:invalid?'Bu yazı rengi dördüncü baskı rengini ekliyor. Mevcut renklerden birini seçin; seçiminiz kendiliğinden değiştirilmedi.':p.capped?'En fazla 3 baskı rengi. Yazı için mevcut renklerden birini seçin. Beyaz yeni mürekkep eklemez.':p.colors.length?'Yazıda mevcut baskı renklerini kullanabilirsiniz. Beyaz yeni mürekkep eklemez.':'';
  if(!invalid&&contrast&&!contrast.ok)panel.note.textContent=contrast.reason;
  else if(side==='rear'&&p.colors.length)panel.note.textContent+=' Bu zeminde okunmayan renkler kapalıdır.';
  const colors=p.colors.length?[...p.colors,'#ffffff']:[],key=JSON.stringify(colors);
  if(panel.key!==key){panel.key=key;panel.choices.replaceChildren();for(const [index,color] of colors.entries()){const button=document.createElement('button');button.type='button';button.dataset.ink=color;button.setAttribute('aria-label',color==='#ffffff'?'Beyaz · mürekkepsiz alan':'Mevcut baskı rengi '+color.toUpperCase());const dot=document.createElement('i');dot.style.backgroundColor=color;dot.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=color==='#ffffff'?'Beyaz':'Renk '+(index+1);button.title=color.toUpperCase();button.append(dot,label);button.onclick=()=>choose(side,color);panel.choices.appendChild(button);}}
  for(const button of panel.choices.children){button.setAttribute('aria-pressed',String(hex(current)===button.dataset.ink));button.disabled=!textColorAllowed(button.dataset.ink,side)||!readable(side,button.dataset.ink);button.title=readable(side,button.dataset.ink)?button.dataset.ink.toUpperCase():'Bu renk seçili zeminde yeterince okunaklı değil.';}
  panel.box.hidden=!panel.note.textContent&&!colors.length;
 }
 function sync(){
  const f=palette('front'),r=palette('rear');
  renderPanel(front,'front',f,state.textColor,!!state.text?.trim());
  if(byId('textColors'))byId('textColors').hidden=f.capped;
  // CustomerFocus may wrap Pantone controls after this module initializes.
  if(byId('textPantoneOptions'))byId('textPantoneOptions').hidden=f.capped;
  for(const button of byId('textColors')?.querySelectorAll('[data-color]')||[]){const prohibited=!textColorAllowed(button.dataset.color,'front');button.disabled=prohibited;button.hidden=prohibited;}
  for(const id of ['textCustom','textPantone']){const input=byId(id);if(input){input.disabled=f.capped;const label=input.closest('label');if(label)label.hidden=f.capped;}}
  if(byId('textPantoneResult'))byId('textPantoneResult').hidden=f.capped;
  const select=byId('rearInkColor');
  if(select){const current=rearContent.inkColor||'';for(const option of [...select.options])if(option.dataset.policyOption)option.remove();
   for(const color of [...r.colors,...(current?[current]:[])])if(![...select.options].some(o=>hex(o.value)===hex(color))){const option=document.createElement('option');option.value=color;option.textContent=color.toLowerCase()==='#ffffff'?'Beyaz':r.colors.includes(color)?'Renk '+(r.colors.indexOf(color)+1):'Seçili renk';option.title=color.toUpperCase();option.dataset.policyOption='true';select.appendChild(option);}
   for(const option of select.options){const prohibited=!!option.value&&!textColorAllowed(option.value,'rear'),lowContrast=!!option.value&&!readable('rear',option.value);option.disabled=prohibited||lowContrast;option.hidden=prohibited&&option.value!==current;option.title=lowContrast?'Bu renk seçili zeminde yeterince okunaklı değil.':option.value;}
   select.value=current;select.setAttribute('aria-describedby','rearPrintPolicyNote');renderPanel(rear,'rear',r,current,['instagram','website','phone','address','extra'].some(k=>rearContent[k]?.trim()));
  }
 }
 // Only a new, untouched front text gets a palette default. Restored or explicit
 // fourth inks remain intact, visibly invalid, until the customer chooses a repair.
 byId('text')?.addEventListener('input',()=>{if(state.text?.trim()||explicitFront)return;const p=palette('front');if(p.status!=='estimated')return;const choice=CombinedInks.selectTextInk(p.colors,state.bg);if(choice.ok)state.textColor=choice.color;},true);
 byId('textColors')?.addEventListener('click',event=>{if(event.target.closest('[data-color]'))explicitFront=true;},true);
 for(const id of ['textCustom','textPantone'])byId(id)?.addEventListener('input',()=>{explicitFront=true;},true);
 const beforeSync=syncPrintInks;syncPrintInks=function(){const result=beforeSync.apply(this,arguments);sync();return result;};
 const beforeRefresh=refresh;refresh=function(){const result=beforeRefresh.apply(this,arguments);sync();return result;};
 globalThis.PrintPolicyUI=Object.freeze({sync});sync();
})();
;
/* Fragrance preferences: seed is declared business input, never a fabricated visitor count. */
(function(root){'use strict';
const OPTIONS=Object.freeze([
 {id:'flambau',label:'Flambeau çiçeği',seed:315},
 {id:'green_tea',label:'Yeşil çay',seed:95},
 {id:'bodrum_mandarin',label:'Bodrum mandalinası',seed:55},
 {id:'lemon',label:'Limon',seed:35}
].map(Object.freeze));
// Özel koku ("Diğer") alt sınırı ürüne göre (iş kuralı): Türkiye'de adet, yurt dışında palet (1 palet = 36 koli).
// Oshibori: 10.000 adet / 1 palet; diğer ürünler: 20.000 adet / 2 palet. Sunucu kopyası scripts/sync-commercial-rules.mjs ile üretilir.
const CUSTOM_MINIMUM=20000,CUSTOM_PALLETS=2;
const CUSTOM_BY_PRODUCT=Object.freeze({OSHIBORI:Object.freeze({minimum:10000,pallets:1})});
function customMinimum(productId){return CUSTOM_BY_PRODUCT[productId]?.minimum??CUSTOM_MINIMUM;}
function customPallets(productId){return CUSTOM_BY_PRODUCT[productId]?.pallets??CUSTOM_PALLETS;}
const CHOICES=Object.freeze([...OPTIONS,Object.freeze({id:'other',label:'Diğer'})]);
// Özel koku adı en çok 60 karakter (sunucu talep doğrulamasıyla aynı sınır).
function customName(value){return typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,60):'';}
function validChoice(id){return id==='other'||validId(id);}
function validId(id){return OPTIONS.some(item=>item.id===id);}
function seedStats(){return {productFamily:'towels',seedVersion:'500-v1',source:'seed',percentages:Object.fromEntries(OPTIONS.map(item=>[item.id,item.seed/5]))};}
function normalizeStats(payload){
 if(!payload||payload.productFamily!=='towels'||payload.seedVersion!=='500-v1'||payload.source!=='shared'||!payload.percentages||typeof payload.percentages!=='object')throw Error('Güncel tercih istatistiği doğrulanamadı.');
 const p=payload.percentages,keys=Object.keys(p);
 if(keys.length!==4||keys.some(key=>!validId(key))||OPTIONS.some(item=>!Number.isInteger(p[item.id])||p[item.id]<0||p[item.id]>100)||Object.values(p).reduce((a,b)=>a+b,0)!==100)throw Error('Tercih yüzdeleri tutarlı değil.');
 return {productFamily:'towels',seedVersion:'500-v1',source:'shared',percentages:Object.fromEntries(OPTIONS.map(item=>[item.id,p[item.id]]))};
}
const api={OPTIONS,CHOICES,CUSTOM_MINIMUM,CUSTOM_PALLETS,CUSTOM_BY_PRODUCT,customMinimum,customPallets,customName,validChoice,validId,seedStats,normalizeStats};if(typeof module!=='undefined')module.exports=api;else root.Fragrance=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Local quote choice + opt-in anonymous shared preference upsert. No customer/contact data sent. */
function isWetWipe(){return globalThis.selectedProductId==='BM21';}
function isOshibori(){return globalThis.selectedProductId==='OSHIBORI';}
function hasFixedProductFragrance(){return typeof isUnprinted==='function'&&isUnprinted()&&!isOshibori();}
function fragranceProductFamily(){return isOshibori()?'oshibori':isWetWipe()?'wet_wipes':'towels';}
function recommendedFragranceId(){return isOshibori()?'green_tea':'flambau';}
function localOnlyFragrance(){return isWetWipe()||isOshibori();}
function fixedProductFragrance(){return isWetWipe()?{productFamily:'wet_wipes',id:'green_tea',label:'Yeşil çay',fixed:true}:{productFamily:'towels',id:'flambau',label:'Flambeau',fixed:true};}
let fragranceCustomName='',fragranceChoice='',fragranceConfirmed='',fragranceStats=Fragrance.seedStats(),fragranceSyncMessage='',fragranceRequest=0,fragranceStatsRequest=0,fragranceSending=false;
const fragrancePanel=document.createElement('section');fragrancePanel.id='fragrancePanel';fragrancePanel.hidden=true;
fragrancePanel.innerHTML='<h1 id="fragranceTitle" tabindex="-1">Hangi kokuyu tercih edersiniz?</h1><p class="subtitle">Kokunuzu seçin, teklif bilgilerine geçin.</p><div id="fragranceCards" class="fragranceCards" role="radiogroup" aria-label="Koku tercihi"></div><div id="customFragranceFields" hidden><label for="customFragranceName">İstediğiniz kokunun adı</label><input id="customFragranceName" type="text" maxlength="60" autocomplete="off" aria-describedby="customFragranceNotice customFragranceError"><p id="customFragranceNotice" class="notice light">Farklı koku en az 20.000 adet üretilebilir. Koku adını yazın ve devam etmeden önce adedi kontrol edin.</p><p id="customFragranceError" class="hint" role="status"></p><button id="customFragranceQuantity" class="outline" type="button">Adedi 20.000 yap</button></div><p id="fragrancePrivacyNote" class="hint">Onaylanan koku tercihi anonim tarayıcı kimliğiyle kaydedilir. İsim, telefon ve görsel gönderilmez.</p><p id="fragranceSyncStatus" class="notice light" role="status" hidden></p><div class="rearActions fragranceActions"><button id="fragranceContinue" class="primary" type="button" aria-describedby="fragrancePrivacyNote" disabled>Tercihimi onayla ve fiyatı gör</button><button id="fragranceBack" class="outline" type="button">← Arka yüze dön</button></div>';
$('pricing').before(fragrancePanel);
const fragranceButtons=new Map();
for(const item of Fragrance.CHOICES){const label=document.createElement('label');label.className='fragranceCard'+(item.id==='flambau'?' fragranceRecommended':'');const radio=document.createElement('input');radio.type='radio';radio.name='fragrance';radio.value=item.id;const copy=document.createElement('span');copy.className='fragranceCardCopy';const title=document.createElement('strong');const icon=document.createElement('span');icon.className='fragranceIcon';icon.ariaHidden='true';icon.textContent=({flambau:'🌸',green_tea:'🍵',bodrum_mandarin:'🍊',lemon:'🍋'}[item.id]||'');const name=document.createElement('span');name.textContent=item.label;title.append(...(icon.textContent?[icon]:[]),name);copy.append(title);const badge=document.createElement('span');badge.className='fragranceRecommendation';badge.textContent='HijyenLab önerisi';badge.hidden=item.id!==recommendedFragranceId();copy.append(badge);label.append(radio,copy);$('fragranceCards').append(label);fragranceButtons.set(item.id,{radio,label,badge});radio.onchange=()=>{if(hasFixedProductFragrance()||!radio.checked)return;fragranceRequest++;fragranceStatsRequest++;fragranceSending=false;fragranceChoice=item.id;fragranceConfirmed='';fragranceSyncMessage='';invalidateQuote();latest=null;syncFragrance();globalThis.HijyenLabJourneyMotion?.fragrance(label);};}
// Özel koku alt sınırı ürüne göre (Fragrance.customMinimum / customPallets). Türkiye: adet (Oshibori 10.000, diğerleri 20.000).
// Yurt dışı (?lang≠tr): palet (Oshibori 1 palet, diğerleri 2 palet; 1 palet = 36 koli) → gizli adet alanında koli × koli içi adet.
const FRAGRANCE_PALLET_CARTONS=36;
function fragranceForeign(){return !!globalThis.HLI18n?.abroad;}
function fragranceProductId(){return globalThis.selectedProductId||'BM12';}
function fragranceBox(){const rules=typeof productRules==='function'?productRules():null;return Number(rules?.unitsPerBox)||1;}
function customFragranceCartons(){return Fragrance.customPallets(fragranceProductId())*FRAGRANCE_PALLET_CARTONS;}
function customFragranceUnits(){return fragranceForeign()?customFragranceCartons()*fragranceBox():Fragrance.customMinimum(fragranceProductId());}
function fragranceMinimumQuantity(){return !hasFixedProductFragrance()&&fragranceChoice==='other'?customFragranceUnits():0;}
function fragranceT(text,vars){const I=globalThis.HLI18n;return I&&typeof I.t==='function'?I.t(text,vars):text.replace(/\{(\w+)\}/g,(m,k)=>vars&&k in vars?vars[k]:m);}
function fragranceNumber(value){const I=globalThis.HLI18n;return I&&I.foreign&&typeof I.number==='function'?I.number(value):Number(value).toLocaleString('tr-TR');}
// Müşteriye gösterilen özel koku kuralı metinleri (dile göre: Türkiye adet, yurt dışı koli/palet; 1 palet tekil yazılır).
function customFragranceText(kind){
 if(fragranceForeign()){const pallets=Fragrance.customPallets(fragranceProductId()),vars={pallets:fragranceNumber(pallets),cartons:fragranceNumber(customFragranceCartons()),units:fragranceNumber(customFragranceCartons()*fragranceBox())},one=pallets===1;
  if(kind==='notice')return fragranceT(one?'Özel koku için en az 1 palet ({cartons} koli = {units} adet) gerekir. Koku adını yazın; koli sayısını teklif isteğinizde seçersiniz.':'Özel koku için en az {pallets} palet ({cartons} koli = {units} adet) gerekir. Koku adını yazın; koli sayısını teklif isteğinizde seçersiniz.',vars);
  if(kind==='button')return fragranceT(one?'Koli sayısını {cartons} yap (1 palet)':'Koli sayısını {cartons} yap ({pallets} palet)',vars);
  if(kind==='error')return fragranceT(one?'Özel koku için en az {cartons} koli (1 palet) seçin.':'Özel koku için en az {cartons} koli ({pallets} palet) seçin.',vars);
  return fragranceT(one?'Özel koku: en az 1 palet ({cartons} koli)':'Özel koku: en az {pallets} palet ({cartons} koli)',vars);}
 const order=fragranceOrderMinimum(),box=fragranceBox(),min=Fragrance.customMinimum(fragranceProductId()).toLocaleString('tr-TR');
 if(kind==='notice')return 'Farklı koku en az '+min+' adet üretilebilir. Koku adını yazın ve devam etmeden önce adedi kontrol edin.';
 if(kind==='button')return 'Adedi '+order.toLocaleString('tr-TR')+' yap'+(box>1?' ('+(order/box).toLocaleString('tr-TR')+' koli)':'');
 if(kind==='error')return 'Farklı koku için en az '+order.toLocaleString('tr-TR')+' adet seçmelisiniz.';
 return 'Özel koku için en az '+min+' adet';
}
function fragranceOrderMinimum(){const rules=typeof productRules==='function'?productRules():null,box=Number(rules?.unitsPerBox)||1;const blank=typeof isUnprinted==='function'&&isUnprinted(),ground=typeof effectiveBackground==='function'?effectiveBackground():'#ffffff';const productMinimum=blank?box:Number(rules?.minimum?.[ground==='#ffffff'?'white':'colored'])||Number($('qty')?.min)||0;return Math.ceil(Math.max(customFragranceUnits(),productMinimum)/box)*box;}
function fragranceError(){if(!fragranceMinimumQuantity())return '';if(!Fragrance.customName(fragranceCustomName))return 'Lütfen istediğiniz kokunun adını yazın.';if(!Number.isFinite(Number($('qty')?.value))||Number($('qty')?.value)<fragranceOrderMinimum())return customFragranceText('error');return '';}
function fragranceSnapshot(){if(hasFixedProductFragrance())return fixedProductFragrance();if(fragranceChoice==='other'){const customName=Fragrance.customName(fragranceCustomName);return customName?{productFamily:fragranceProductFamily(),id:'other',label:'Diğer: '+customName,customName,minimumQuantity:Fragrance.customMinimum(fragranceProductId())}:null;}if(!Fragrance.validId(fragranceChoice))return null;return {productFamily:fragranceProductFamily(),id:fragranceChoice,label:Fragrance.OPTIONS.find(item=>item.id===fragranceChoice).label};}
function fragranceReady(){if(hasFixedProductFragrance())return true;if(fragranceChoice==='other')return !fragranceError()&&fragranceConfirmed==='other';if(isOshibori()&&typeof isUnprinted==='function'&&isUnprinted())return Fragrance.validId(fragranceChoice);return Fragrance.validId(fragranceChoice)&&fragranceConfirmed===fragranceChoice;}
function restoreFragrance(snapshot,confirmed=false){resetFragrance();const id=typeof snapshot==='string'?snapshot:snapshot?.id;if(!Fragrance.validChoice(id)||hasFixedProductFragrance())return;fragranceChoice=id;fragranceCustomName=id==='other'?Fragrance.customName(snapshot?.customName):'';fragranceConfirmed=confirmed&&!fragranceError()?id:'';syncFragrance();}
function resetFragrance(){fragranceRequest++;fragranceStatsRequest++;fragranceCustomName='';fragranceChoice=isOshibori()?'green_tea':'';fragranceConfirmed='';fragranceSending=false;fragranceSyncMessage='';hideFragrance();syncFragrance();}
function hideFragrance(){fragrancePanel.hidden=true;}
function sortFragranceCards(){for(const item of [...Fragrance.CHOICES].sort((a,b)=>Number(b.id===recommendedFragranceId())-Number(a.id===recommendedFragranceId())))$('fragranceCards').append(fragranceButtons.get(item.id).label);}
function syncFragrance(){const backLabel=typeof isUnprinted==='function'&&isUnprinted()?'← Baskısız ürüne dön':typeof isDeclaredQuote==='function'&&isDeclaredQuote()?'← Renk seçimine dön':typeof isReferencePreview==='function'&&isReferencePreview()?'← Görsele dön':'← Arka yüze dön';if($('fragranceBack').textContent!==backLabel)$('fragranceBack').textContent=backLabel;const fixed=hasFixedProductFragrance();if($('changeFragrance'))$('changeFragrance').hidden=fixed;for(const item of Fragrance.CHOICES){const {radio,label,badge}=fragranceButtons.get(item.id);const recommended=item.id===recommendedFragranceId();label.className='fragranceCard'+(recommended?' fragranceRecommended':'');badge.hidden=!recommended;radio.checked=fragranceChoice===item.id;radio.disabled=fixed;label.hidden=fixed&&item.id==='other';} if(fragrancePanel.hidden)sortFragranceCards();const custom=!fixed&&fragranceChoice==='other';$('customFragranceFields').hidden=!custom;$('customFragranceName').required=custom;if($('customFragranceName').value!==fragranceCustomName)$('customFragranceName').value=fragranceCustomName;$('customFragranceError').textContent=custom?fragranceError():'';const orderMinimum=fragranceOrderMinimum(),noticeText=customFragranceText('notice'),buttonText=customFragranceText('button');if($('customFragranceNotice').textContent!==noticeText)$('customFragranceNotice').textContent=noticeText;if($('customFragranceQuantity').textContent!==buttonText)$('customFragranceQuantity').textContent=buttonText;$('customFragranceQuantity').hidden=!custom||Number($('qty')?.value)>=orderMinimum;$('fragranceContinue').disabled=fragranceSending||!Fragrance.validChoice(fragranceChoice)||!!fragranceError();$('fragranceContinue').textContent=fragranceSending?'Tercihiniz kaydediliyor…':'Tercihimi onayla ve fiyatı gör';$('fragrancePrivacyNote').hidden=localOnlyFragrance()||custom;$('fragranceSyncStatus').textContent=fragranceSyncMessage;$('fragranceSyncStatus').hidden=!fragranceSyncMessage;const scent=fragranceSnapshot(),scentId=scent?.id||'';fragrancePanel.setAttribute?.('data-fragrance',scentId);$('fragrancePriceSummary')?.setAttribute?.('data-fragrance',scentId);const label=scent?.label||'Henüz seçilmedi';if($('fragrancePriceValue'))$('fragrancePriceValue').textContent='Koku: '+label+(fixed?' · Baskısız üründe sabit':'');if($('fragrancePriceSync')){$('fragrancePriceSync').textContent=fragranceSyncMessage;$('fragrancePriceSync').hidden=fixed||!fragranceSyncMessage;}}
function showFragrance(){globalThis.HijyenLabJourneyMotion?.cancelAll();if(hasFixedProductFragrance()){hideFragrance();go(2);return true;}const blank=typeof isUnprinted==='function'&&isUnprinted();if(!blank&&designIssue()){showDesignIssue();return false;}if(!blank&&typeof rearQuoteReady==='function'&&!rearQuoteReady()){showRearPreview();return false;}['design','pricing','summary','photoEditor','pdfPicker','whiteCarrierPanel','uploadStart'].forEach(id=>{if($(id))$(id).hidden=true;});if(typeof hideRearPreview==='function')hideRearPreview();$('simpleTools').hidden=true;$('simpleDetails').hidden=true;if(fragrancePanel.hidden)sortFragranceCards();fragrancePanel.hidden=false;step=5;if(!fragranceChoice)fragranceChoice=recommendedFragranceId();syncFragrance();globalThis.HijyenLabResponsiveJourney?.enter('fragrancePanel');refreshFragranceStats();return true;}
async function fragranceFetch(options){if(options.method==='POST'&&!Fragrance.validId(JSON.parse(options.body||'{}').fragrance))throw Error('Özel koku anonim tercih istatistiğine gönderilmez.');if(localOnlyFragrance())throw Error('Bu ürünün tercihi havlu istatistiğine gönderilmez.');if(options.method==='POST'&&typeof isUnprinted==='function'&&isUnprinted())throw Error('Sabit ürün kokusu tercih istatistiğine kaydedilmez.');const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);try{const response=await fetch('/api/fragrance-preferences'+(options.method==='GET'?'?productFamily=towels':''),{...options,signal:controller.signal,cache:'no-store',credentials:'same-origin'});if(!response.ok)throw Error('Tercih servisine ulaşılamadı.');const payload=await response.json();if(options.method==='POST'&&(payload.accepted!==true||payload.revision!==JSON.parse(options.body).revision))throw Error('Tercih güncel kayıt olarak onaylanmadı.');return Fragrance.normalizeStats(payload);}finally{clearTimeout(timer);}}
async function refreshFragranceStats(){if(localOnlyFragrance()||fragranceChoice==='other')return;if(typeof isUnprinted==='function'&&isUnprinted())return;const ticket=++fragranceStatsRequest,writeTicket=fragranceRequest;try{const result=await fragranceFetch({method:'GET'});if(ticket!==fragranceStatsRequest||writeTicket!==fragranceRequest)return;fragranceStats=result;syncFragrance();}catch(e){if(ticket!==fragranceStatsRequest||writeTicket!==fragranceRequest)return;fragranceStats=Fragrance.seedStats();syncFragrance();}}
function fragranceAnonymousId(){const key='hijyenlab-fragrance-anonymous-v1';let value;try{value=localStorage.getItem(key);}catch(e){throw Error('Anonim tercih kimliği bu tarayıcıda saklanamıyor.');}if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value||'')){value=crypto.randomUUID();localStorage.setItem(key,value);}return value;}
function fragranceSubmission(choice){if(!Fragrance.validId(choice))throw Error('Özel koku anonim tercih istatistiğine gönderilmez.');if(localOnlyFragrance())throw Error('Bu ürünün tercihi havlu istatistiğine gönderilmez.');
 if(typeof isUnprinted==='function'&&isUnprinted())throw Error('Sabit ürün kokusu tercih istatistiğine kaydedilmez.');
 const anonymousId=fragranceAnonymousId(),key='hijyenlab-fragrance-revision-v1';
 let previous=null;try{previous=JSON.parse(localStorage.getItem(key)||'null');}catch(e){}
 const valid=previous&&previous.anonymousId===anonymousId&&Number.isSafeInteger(previous.revision)&&previous.revision>0;
 const revision=valid?(previous.fragrance===choice?previous.revision:previous.revision+1):1;
 if(!Number.isSafeInteger(revision))throw Error('Tercih kayıt sürümü oluşturulamadı.');
 const submission={productFamily:'towels',anonymousId,fragrance:choice,revision};
 localStorage.setItem(key,JSON.stringify(submission));return submission;
}
$('fragranceContinue').onclick=async()=>{
 if(hasFixedProductFragrance()||fragranceSending||!Fragrance.validChoice(fragranceChoice)||fragranceError())return;
 const chosen=fragranceChoice,ticket=++fragranceRequest;fragranceStatsRequest++;
 fragranceConfirmed=chosen;if(localOnlyFragrance()||chosen==='other'){fragranceSending=false;fragranceSyncMessage='';syncFragrance();go(2);return;}fragranceSending=true;
 fragranceSyncMessage='';
 syncFragrance();go(2);
 try{
  const submission=fragranceSubmission(chosen);
  const result=await fragranceFetch({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(submission)});
  if(ticket!==fragranceRequest||fragranceChoice!==chosen||fragranceConfirmed!==chosen)return;
  fragranceStatsRequest++;fragranceStats=result;fragranceSyncMessage='Koku tercihiniz anonim olarak kaydedildi.';
 }catch(e){
  if(ticket!==fragranceRequest||fragranceChoice!==chosen||fragranceConfirmed!==chosen)return;
  // İstatistik kaydı alınamadıysa müşteriye iç ayrıntı gösterilmez; seçim zaten korunur.
  fragranceSyncMessage='';
 }
 if(ticket!==fragranceRequest)return;
 fragranceSending=false;syncFragrance();
};
$('customFragranceName').oninput=()=>{fragranceCustomName=$('customFragranceName').value.slice(0,80);fragranceConfirmed='';fragranceRequest++;fragranceStatsRequest++;fragranceSending=false;fragranceSyncMessage='';invalidateQuote();latest=null;syncFragrance();};
$('customFragranceQuantity').onclick=()=>{if(!fragranceMinimumQuantity())return;const qty=$('qty');if(!qty)return;const box=typeof productRules==='function'?Number(productRules().unitsPerBox)||1:1;qty.value=String(Math.ceil(Math.max(fragranceOrderMinimum(),Number(qty.value)||0)/box)*box);invalidateQuote();latest=null;fragranceConfirmed='';if(typeof Event==='function'&&qty.dispatchEvent){qty.dispatchEvent(new Event('input',{bubbles:true}));qty.dispatchEvent(new Event('change',{bubbles:true}));}syncFragrance();};
if($('qty')?.addEventListener)for(const event of ['input','change'])$('qty').addEventListener(event,()=>{if(fragranceMinimumQuantity()){if(fragranceError())fragranceConfirmed='';syncFragrance();}});
$('fragranceBack').onclick=()=>{hideFragrance();if((typeof isUnprinted==='function'&&isUnprinted())||isDeclaredQuote()||(typeof isReferencePreview==='function'&&isReferencePreview()))go(1);else showRearPreview();};
const fragrancePrice=document.createElement('div');fragrancePrice.id='fragrancePriceSummary';fragrancePrice.className='fragrancePriceSummary';fragrancePrice.innerHTML='<strong id="fragrancePriceValue"></strong> <button id="changeFragrance" class="textButton" type="button">Kokuyu değiştir</button><p id="fragrancePriceSync" class="hint" hidden></p>';$('pricing').querySelector('article').before(fragrancePrice);$('changeFragrance').onclick=()=>showFragrance();syncFragrance();
;
/* Public category labels approved by Hakan Bey, 30 October 2026.
 * Only explicitly approved groups below have mappings. All others remain null.
 * Add categories here as needed; never include private customer names, counts or examples.
 */
(function (root) {
  'use strict';
  const sharedApprovedMapping = Object.freeze({
    approved: true,
    primary: Object.freeze({ productId: 'BM12', reason: 'Rulo biçiminde sunulur; açılmış havlu ölçüsü 25 × 30 cm, koli içeriği 400 adettir.' }),
    alternatives: Object.freeze([
      Object.freeze({ productId: 'BM545', condition: 'Katlı havlu isterseniz', reason: 'Rulo yerine katlı biçimde sunulur; koli içeriği 625 adettir.' }),
      Object.freeze({ productId: 'BM21', condition: 'Islak mendil isterseniz', reason: 'Islak mendil tercihinde 7 × 12 cm seçeneği.' })
    ])
  });
  const mapped = new Set(['restaurant-cafe-patisserie', 'hotel-accommodation', 'school-education', 'hospital-dental-health', 'shop-jeweler-retail']);
  const healthApprovedMapping = Object.freeze({ ...sharedApprovedMapping,
    primary: Object.freeze({ productId: 'BM12', reason: 'Tıbbi işlem dışında müşteriye sunulan rulo havlu; koli içeriği 400 adettir.' })
  });
  const additionalLargeApprovedMapping = Object.freeze({ ...sharedApprovedMapping,
    alternatives: Object.freeze([...sharedApprovedMapping.alternatives,
      Object.freeze({ productId: 'BM11', condition: 'Ek seçenek', reason: 'Bu grup için ek 30 × 30 cm seçeneği.' })
    ])
  });
  const expandedLargeApprovedMapping = Object.freeze({ ...sharedApprovedMapping,
    alternatives: Object.freeze([...additionalLargeApprovedMapping.alternatives,
      Object.freeze({ productId: 'BM13', condition: 'Ek seçenek', reason: 'Bu grup için ek 30 × 35 cm seçeneği.' })
    ])
  });
  const personalApprovedMapping = Object.freeze({
    approved: true,
    choices: Object.freeze([
      Object.freeze({ productId: 'BM15', reason: 'Rulo biçiminde sunulur; koli içeriği 500 adettir.' }),
      Object.freeze({ productId: 'BM12', reason: 'Rulo biçiminde sunulur; koli içeriği 400 adettir.' }),
      Object.freeze({ productId: 'BM11', condition: 'Seçenek', reason: '30 × 30 cm rulo seçeneği.' }),
      Object.freeze({ productId: 'BM13', condition: 'Seçenek', reason: '30 × 35 cm rulo seçeneği.' }),
      Object.freeze({ productId: 'BM545', reason: 'Rulo yerine katlı biçimde sunulur; koli içeriği 625 adettir.' }),
      Object.freeze({ productId: 'BM21', condition: 'Seçenek', reason: '7 × 12 cm ıslak mendil seçeneği.' })
    ])
  });
  const categories = [
    ['restaurant-cafe-patisserie', 'Restoran / kafe / pastane'],
    ['hotel-accommodation', 'Otel / konaklama'],
    ['school-education', 'Okul / eğitim'],
    ['hospital-dental-health', 'Hastane / diş kliniği / sağlık'],
    ['automotive-dealer-service', 'Otomotiv / galeri / servis'],
    ['shop-jeweler-retail', 'Mağaza / kuyumcu / perakende'],
    ['company-office-corporate', 'Şirket / ofis / kurumsal'],
    ['spa-care-center', 'SPA / bakım merkezi'],
    ['tourism-transport', 'Turizm / ulaşım'],
    ['personal-private-event', 'Kişisel kullanım / özel etkinlik']
  ].map(([id, label]) => Object.freeze({ id, label, mapping: id === 'personal-private-event' ? personalApprovedMapping : ['spa-care-center', 'tourism-transport'].includes(id) ? expandedLargeApprovedMapping : ['automotive-dealer-service', 'company-office-corporate'].includes(id) ? additionalLargeApprovedMapping : id === 'hospital-dental-health' ? healthApprovedMapping : mapped.has(id) ? sharedApprovedMapping : null }));
  // “Diğer / Emin değilim” is appended by the view, not duplicated in the category data.
  const config = Object.freeze({ categories: Object.freeze(categories) });
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else root.HijyenLabProductAdvisorConfig = config;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Optional advisor. Empty by default: no sector mapping is an approved recommendation.
 * Activate only with the owner's approved public category/product/reason configuration.
 * Never put customer examples, statistics, prices or private research in this configuration.
 */
(function (root) {
  'use strict';
  const DEFAULT_CONFIG = Object.freeze({ categories: Object.freeze([]) });
  const UNKNOWN_ID = 'other-or-unsure';
  function publicText(value, limit) {
    return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, limit) : '';
  }
  function model(config, productIds) {
    const allowedProducts = new Set(productIds || []);
    const seen = new Set();
    const categories = [], errors = [];
    for (const category of Array.isArray(config?.categories) ? config.categories : []) {
      const id = publicText(category?.id, 60), label = publicText(category?.label, 100);
      if (!/^[a-z0-9][a-z0-9-]*$/.test(id) || id === UNKNOWN_ID || !label || seen.has(id)) { if (category?.mapping?.approved === true) errors.push('Invalid or duplicate approved category'); continue; }
      seen.add(id);
      const recommendation = (choice, allowInquiry = false) => {
        const reason = publicText(choice?.reason, 240), condition = publicText(choice?.condition, 100);
        if (allowedProducts.has(choice?.productId) && reason) return Object.freeze({ productId: choice.productId, reason, condition });
        const label = publicText(choice?.label, 140);
        if (allowInquiry && choice?.catalogPending === true && !choice.productId && label && reason && condition) return Object.freeze({ catalogPending: true, label, reason, condition });
        return null;
      };
      let primary = null, alternatives = [];
      if (category.mapping?.approved === true) {
        primary = recommendation(category.mapping.primary);
        const neutral = Array.isArray(category.mapping.choices);
        if (!neutral && !primary) errors.push(id + ': invalid approved primary');
        const source = neutral ? category.mapping.choices : Array.isArray(category.mapping.alternatives) ? category.mapping.alternatives : [category.mapping.alternative];
        const products = new Set(primary ? [primary.productId] : []);
        if (primary || neutral) for (const item of source) {
          const choice = recommendation(item, true);
          if (!choice) { if (item || neutral || Array.isArray(category.mapping.alternatives)) errors.push(id + ': invalid approved choice'); continue; }
          if (choice.productId && products.has(choice.productId)) continue;
          if (choice.productId) products.add(choice.productId);
          alternatives.push(choice);
        }
      }
      alternatives = Object.freeze(alternatives);
      categories.push(Object.freeze({ id, label, primary, alternatives, alternative: alternatives.find(choice => choice.productId) || null }));
    }
    const frozen = Object.freeze(categories);
    return Object.freeze({
      categories: frozen,
      errors: Object.freeze(errors),
      enabled: frozen.some(category => category.primary || category.alternatives.length),
      result(id) { return frozen.find(category => category.id === id) || null; },
      canSelect(id, productId) {
        const category = frozen.find(item => item.id === id);
        return !!category && !!productId && (category.primary?.productId === productId || category.alternatives.some(choice => !!choice.productId && choice.productId === productId));
      }
    });
  }
  function mount(config = DEFAULT_CONFIG, adapters = {}) {
    const doc = adapters.document || root.document;
    const catalog = adapters.catalog || root.ProductCatalog;
    const host = doc?.querySelector('.productPicker');
    if (!host || !catalog || doc.getElementById('productAdvisorButton')) return false;
    const data = model(config, catalog.items.map(product => product.id));
    // Do not expose an advisor whose every path is a dead end.
    if (!data.enabled || data.errors.length) return false;
    const select = adapters.selectProduct || (id => root.selectProduct(id));
    const button = doc.createElement('button');
    button.id = 'productAdvisorButton';
    button.type = 'button';
    button.className = 'outline';
    button.textContent = 'Hangi ürün bana uygun?';
    button.setAttribute('aria-haspopup', 'dialog');
    const dialog = doc.createElement('dialog');
    dialog.id = 'productAdvisorDialog';
    dialog.setAttribute('aria-labelledby', 'productAdvisorTitle');
    const title = doc.createElement('h2');
    title.id = 'productAdvisorTitle';
    title.textContent = 'İşletmenize uygun ürünü birlikte seçelim';
    title.tabIndex = -1;
    const intro = doc.createElement('p');
    intro.textContent = 'İsteğe bağlıdır. Öneriyi inceleyebilir veya mevcut ürününüzle devam edebilirsiniz.';
    const field = doc.createElement('label');
    field.htmlFor = 'productAdvisorCategory';
    field.textContent = 'Hangi alanda kullanacaksınız?';
    const categories = doc.createElement('select');
    categories.id = 'productAdvisorCategory';
    const option = (label, value) => {
      const item = doc.createElement('option'); item.textContent = label; item.value = value; return item;
    };
    categories.append(option('Seçin', ''));
    for (const category of data.categories) categories.append(option(category.label, category.id));
    categories.append(option('Diğer / Emin değilim', UNKNOWN_ID));
    const result = doc.createElement('div');
    result.id = 'productAdvisorResult';
    result.setAttribute('aria-live', 'polite');
    const cancel = doc.createElement('button');
    cancel.id = 'productAdvisorCancel';
    cancel.type = 'button';
    cancel.textContent = 'Mevcut ürünümle devam et';
    const close = () => dialog.close();
    cancel.onclick = close;
    dialog.addEventListener('close', () => button.focus({ preventScroll: true }));
    function showResult() {
      result.replaceChildren();
      if (!categories.value) return;
      const category = data.result(categories.value);
      if (!category || (!category.primary && !category.alternatives.length)) {
        const message = doc.createElement('p');
        message.textContent = 'Bu alan için ürün önerisi henüz hazır değil. İsterseniz birlikte seçelim.';
        const help = doc.createElement('button');
        help.type = 'button'; help.className = 'outline'; help.id = 'productAdvisorHelp';
        help.textContent = 'WhatsApp’tan sor';
        help.onclick = () => {
          close();
          // Existing local editable draft opens, not WhatsApp itself. No category is sent.
          const trigger = doc.getElementById('contactWhatsApp');
          if (trigger) trigger.click();
        };
        help.disabled = !doc.getElementById('contactWhatsApp');
        result.append(message, help);
        return;
      }
      for (const [label, choice] of [['Önerilen ürün', category.primary], ...category.alternatives.map(choice => [choice.condition || (category.primary ? 'Alternatif' : 'Seçenek'), choice])]) {
        if (!choice) continue;
        const product = choice.catalogPending ? null : catalog.get(choice.productId);
        const card = doc.createElement('article');
        const heading = doc.createElement('h3'); heading.textContent = label + ': ' + (product?.label || choice.label);
        const reason = doc.createElement('p'); reason.textContent = choice.reason;
        const choose = doc.createElement('button');
        choose.type = 'button'; choose.className = 'primary';
        if (choice.catalogPending) {
          choose.textContent = 'Tasarım seçeneği hazırlanıyor';
          choose.dataset.advisorPending = 'true';
          choose.disabled = true;
          const pending = doc.createElement('p');
          pending.textContent = 'Bu ürünün tasarım seçeneği hazırlanıyor. Henüz bu ekranda tasarlanamaz veya fiyatlandırılamaz.';
          card.append(heading, reason, pending, choose); result.append(card);
          continue;
        }
        choose.textContent = 'Bu ürünü seç'; choose.dataset.advisorProduct = product.id;
        choose.onclick = () => {
          if (!data.canSelect(categories.value, product.id)) return;
          // Only this explicit action changes the product; reuse all existing safety gates.
          close(); select(product.id);
        };
        card.append(heading, reason, choose); result.append(card);
      }
    }
    const different = doc.createElement('button');
    different.id = 'productAdvisorDifferent'; different.type = 'button'; different.className = 'outline';
    different.textContent = 'Aradığım ürün bunlardan farklı';
    different.setAttribute('aria-expanded', 'false'); different.setAttribute('aria-controls', 'productAdvisorDifferentFields');
    const differentFields = doc.createElement('div'); differentFields.id = 'productAdvisorDifferentFields'; differentFields.hidden = true;
    const requestLabel = doc.createElement('label'); requestLabel.htmlFor = 'productAdvisorRequest'; requestLabel.textContent = 'Nasıl bir ürün arıyorsunuz? (İsteğe bağlı)';
    const request = doc.createElement('textarea'); request.id = 'productAdvisorRequest'; request.maxLength = 300; request.rows = 3;
    request.placeholder = 'Örneğin: farklı ölçü veya ambalaj biçimi';
    const requestNote = doc.createElement('p'); requestNote.textContent = 'Ürünü kısaca anlatabilirsiniz. Mesajı önce görüp düzenlersiniz; WhatsApp’ta Gönder’e siz basarsınız.';
    const prepare = doc.createElement('button'); prepare.id = 'productAdvisorPrepareMessage'; prepare.type = 'button'; prepare.className = 'outline'; prepare.textContent = 'Mesajı hazırla';
    const requestError = doc.createElement('p'); requestError.setAttribute('role', 'alert'); requestError.hidden = true;
    different.onclick = () => { differentFields.hidden = !differentFields.hidden; different.setAttribute('aria-expanded', String(!differentFields.hidden)); if (!differentFields.hidden) request.focus(); };
    prepare.onclick = () => {
      requestError.hidden = true;
      const open = root.HijyenLabContactHelp?.openDifferentProductDraft;
      if (typeof open !== 'function') { requestError.textContent = 'Mesaj taslağı şu anda açılamıyor. Lütfen yeniden deneyin.'; requestError.hidden = false; return; }
      close();
      let opened = false;
      try { opened = open(request.value) === true; } catch (_) { /* No automatic or generic fallback. */ }
      if (!opened) { dialog.showModal(); requestError.textContent = 'Mesaj taslağı açılamadı. Lütfen yeniden deneyin.'; requestError.hidden = false; }
    };
    differentFields.append(requestLabel, request, requestNote, prepare, requestError);
    categories.addEventListener('change', showResult);
    button.onclick = () => { categories.value = ''; result.replaceChildren(); dialog.showModal(); title.focus({ preventScroll: true }); };
    dialog.append(title, intro, field, categories, result, different, differentFields, cancel);
    host.append(button); doc.body.append(dialog);
    return true;
  }
  const api = Object.freeze({ DEFAULT_CONFIG, UNKNOWN_ID, model, mount });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HijyenLabProductAdvisor = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Product selection preserves source artwork; each package has its own preview geometry and rules. */
globalThis.selectedProductId='BM12';let productAssetOperation=0;
function currentProduct(){return ProductCatalog.get(globalThis.selectedProductId||'BM12');}
function currentPrintArea(){return ProductGeometry.area(globalThis.selectedProductId||'BM12');}
function renderAlternateProductMaterial(context,image){const id=globalThis.selectedProductId,f=ProductGeometry.frame(id);context.save();ProductGeometry.clip(context,id,'front',f.width,f.height,f.x,f.y);const crop=ProductGeometry.get(id).sourceRect;if(crop)context.drawImage(image,crop.x,crop.y,crop.width,crop.height,f.x,f.y,f.width,f.height);else context.drawImage(image,f.x,f.y,f.width,f.height);context.restore();}
function drawAlternateProductArtwork(context,image){const material=document.createElement('canvas');material.width=1600;material.height=850;const c=material.getContext('2d');renderAlternateProductMaterial(c,packageImage);if(state.bg.toLowerCase()!=='#ffffff'){const pixels=c.getImageData(0,0,1600,850);tintRearPixels(pixels.data,state.bg);c.putImageData(pixels,0,0);}context.drawImage(material,0,0);const a=currentPrintArea(),fit=Math.min((a.right-a.left)/image.width,(a.bottom-a.top)/image.height);context.drawImage(image,800-image.width*fit/2,(a.top+a.bottom)/2-image.height*fit/2,image.width*fit,image.height*fit);}
function syncProductLabels(){const p=currentProduct();$('productSelect').value=p.id;for(const n of document.querySelectorAll('[data-product-label]'))n.textContent=p.label;for(const n of document.querySelectorAll('[data-product-dimensions]'))n.textContent=p.type==='mendil'?'7 × 12 cm ambalaj ölçüsüdür. Onaylı boş görsel iki yüzde yaklaşık önizleme olarak kullanılır; baskı payları teknik onay gerektirir.':p.towelDimensions.join(' × ')+' cm havlu ölçüsüdür.'+(p.id==='OSHIBORI'?' %100 pamuk · Havlu başına 15 g · Denizli üretimi.':'')+' Ekran ve baskı renkleri farklı görünebilir.';const r=productRules();for(const n of document.querySelectorAll('[data-commercial-prices]'))n.textContent=r.product==='OSHIBORI'?'Birim fiyat: 1 USD + KDV; TCMB döviz satış kuru ile TL hesaplanır.':'Birim fiyatlar: beyaz '+money(r.whiteUnitKurus)+'/adet; renkli '+money(r.coloredUnitKurus)+'/adet.';for(const n of document.querySelectorAll('[data-commercial-quantities]'))n.textContent='Beyaz için en az '+r.minimum.white.toLocaleString('tr-TR')+', renkli için en az '+r.minimum.colored.toLocaleString('tr-TR')+' adet. '+cartonContentLabel(r)+'. Yeni klişe renk başına '+money(r.platePerInkKurus)+'.';}
// Preserve only choices that are valid under the new product's existing rules.
// This is local carryover, never a new fragrance submission or pricing override.
function productChoiceCarryover(nextProduct){
 const previous=currentProduct(),rules=nextProduct.priceRules,unprinted=typeof isUnprinted==='function'&&isUnprinted(),q=state.requestedQuantity;
 const ground=typeof effectiveBackground==='function'?effectiveBackground():state.bg?.toLowerCase(),unknownGround=!unprinted&&(state.photoLayout||state.quoteSource==='source-reference')&&state.photoQuoteBg==='unknown',minimum=unprinted?rules.unitsPerBox:unknownGround?Math.min(rules.minimum.white,rules.minimum.colored):ground==='#ffffff'?rules.minimum.white:rules.minimum.colored;
 const validQuantity=Number.isSafeInteger(q)&&q>=minimum&&q<=rules.maxQuantity&&(!unprinted||q%rules.unitsPerBox===0),notes=[];
 if(q!==null&&q!==undefined){if(unknownGround)notes.push(validQuantity?'Adet isteğiniz korundu; zemin ve minimum koşulları henüz doğrulanmadı.':'Önceki adet yeni ürüne uygun değil; zemin seçilince geçerli minimum gösterilecek.');else if(validQuantity)notes.push('Seçtiğiniz '+q.toLocaleString('tr-TR')+' adet korundu.');else notes.push('Önceki adet yeni ürünün koşullarına uymuyor; '+minimum.toLocaleString('tr-TR')+' adet'+(unprinted?' (1 tam koli)':' (ürün minimumu)')+' gösteriliyor.');}
 const choice=typeof fragranceChoice==='string'?fragranceChoice:'',confirmed=typeof fragranceConfirmed==='string'?fragranceConfirmed:'';
 const validFragrance=typeof Fragrance!=='undefined'&&Fragrance.validId(choice),compatibleFamily=previous.id===nextProduct.id||(previous.type!=='mendil'&&nextProduct.type!=='mendil'&&previous.id!=='OSHIBORI'&&nextProduct.id!=='OSHIBORI');
 const fragrance=!unprinted&&validFragrance&&compatibleFamily?{choice,confirmed:confirmed===choice?choice:''}:null;
 if(fragrance)notes.push('Koku tercihiniz korundu.');else if(!unprinted&&validFragrance)notes.push('Ürün grubu değişti; bu ürün için kokuyu yeniden seçin.');
 return {requestedQuantity:validQuantity?q:null,fragrance,notes};
}
async function selectProduct(id){if(id===globalThis.selectedProductId&&!state.productAssetFailure)return;globalThis.HijyenLabJourneyMotion?.reset();const p=ProductCatalog.get(id),carry=productChoiceCarryover(p),operation=++productAssetOperation;globalThis.selectedProductId=id;globalThis.HijyenLabAtolyeEvents?.send('hl_atolye_urun',{hl_urun:id});state.productAssetPending=true;state.productAssetFailure=false;invalidateQuote();latest=null;history=[];if(typeof future!=='undefined')future=[];if(typeof syncRedoButton==='function')syncRedoButton();state.requestedQuantity=carry.requestedQuantity;if(state.sourceKind!=='reviewed-ai-logo-restoration')state.size=100;state.rotation=0;const area=currentPrintArea();state.x=800;state.y=(area.top+area.bottom)/2;state.tx=800;state.ty=area.bottom-35;state.textPending=!!state.text;state.textPlaced=false;state.productReviewRequired=!!(state.logo||state.photoLayout);if(typeof processingSession!=='undefined')processingSession.touchDesign(designFingerprint());if(typeof hideRearPreview==='function'){rearPreviewGeneration++;rearPreviewReady=false;rearRenderedData=null;rearRenderedRevision=-1;hideRearPreview();}if(typeof resetFragrance==='function'){resetFragrance();if(carry.fragrance){fragranceChoice=carry.fragrance.choice;fragranceConfirmed=carry.fragrance.confirmed;if(typeof syncFragrance==='function')syncFragrance();}}else if(typeof hideFragrance==='function')hideFragrance();tintedMaterialCache=null;packageImage=null;go(1);syncProductLabels();syncProductReview();refresh();status((typeof isDeclaredQuote==='function'&&isDeclaredQuote()?'Ürün değişti. Renk beyanınız korunuyor; koku ve teklif koşullarını yeniden kontrol edin.':typeof isUnprinted==='function'&&isUnprinted()?'Baskısız ürün seçildi. Beyaz ambalaj ve '+(p.id==='OSHIBORI'?'Yeşil çay önerilir; kokuyu değiştirebilirsiniz.':(p.id==='BM21'?'Yeşil çay':'Flambeau')+' koku sabittir.'):state.quoteSource==='source-reference'?'Ürün değişti. Özgün görsel referansı korundu; fiyat koşullarını yeniden kontrol edin.':'Ürün değişti. Görseliniz korunuyor; yeni ambalajdaki yerleşimi kontrol edin.')+(carry.notes.length?' '+carry.notes.join(' '):''));try{const web=ProductCatalog.webAsset?ProductCatalog.webAsset(p.frontAsset):p.frontAsset,image=await loadImage(web).catch(error=>{if(web===p.frontAsset)throw error;return loadImage(p.frontAsset);});if(operation!==productAssetOperation)return;packageImage=image;state.productAssetPending=false;state.productAssetFailure=false;containLogoPlacement();refresh();syncProductReview();globalThis.HijyenLabJourneyMotion?.product();}catch(error){if(operation!==productAssetOperation)return;state.productAssetPending=false;state.productAssetFailure=true;syncProductReview();status('Seçilen ürünün ambalaj görseli yüklenemedi. Ürünü yeniden seçip deneyin.');}}
const productPicker=document.createElement('section');productPicker.className='productPicker';productPicker.innerHTML='<label for="productSelect">Hangi ürünü tasarlayalım?</label><select id="productSelect" aria-label="Ürün seçimi"></select><p class="hint">Önce ürününüzü seçin, sonra logonuzu yükleyin.</p>';$('uploadStart').before(productPicker);for(const p of ProductCatalog.items){const option=document.createElement('option');option.value=p.id;option.textContent=p.label;$('productSelect').append(option);}$('productSelect').onchange=()=>selectProduct($('productSelect').value);syncProductLabels();

const productReview=document.createElement('div');productReview.id='productReview';productReview.className='notice light';productReview.hidden=true;productReview.innerHTML='<p>Ürün değişti. Korunan görselinizin yeni ambalajdaki boyut ve yerleşimini kontrol edin.</p><button id="approveProductLayout" class="primary" type="button">Bu yerleşimi onayla ve devam et</button><button id="retryProductAsset" class="outline" type="button" hidden>Ürün görselini yeniden yükle</button>';$('design').prepend(productReview);
function syncProductReview(){productReview.hidden=!(state.productReviewRequired||state.productAssetFailure||state.productAssetPending);$('approveProductLayout').disabled=!!(state.productAssetPending||state.productAssetFailure);$('approveProductLayout').hidden=!(state.logo||state.photoLayout);$('retryProductAsset').hidden=!state.productAssetFailure;}
$('approveProductLayout').onclick=()=>{if(state.productAssetPending||state.productAssetFailure)return;state.productReviewRequired=false;if(approveCurrentDesign()){state.extractionApprovalRequired=false;syncProductReview();refresh();status('Yeni ürün yerleşimi onaylandı.');go(2);}else{state.productReviewRequired=true;syncProductReview();}};
$('retryProductAsset').onclick=()=>selectProduct(globalThis.selectedProductId);

// ?urun=BM21 gibi bağlantıdan gelen geçerli ürün önceden seçilir (büyük/küçük harf duyarsız); geçersizse yok sayılır.
{const wanted=ProductCatalog.idFromQuery(globalThis.location?.search);if(wanted&&wanted!==globalThis.selectedProductId)selectProduct(wanted);}

// Optional public advisor: only explicitly approved category mappings, no automatic selection.
if (globalThis.HijyenLabProductAdvisor && globalThis.HijyenLabProductAdvisorConfig) {
  globalThis.HijyenLabProductAdvisor.mount(globalThis.HijyenLabProductAdvisorConfig, { selectProduct });
}
;
/* Fetch only on explicit entry to pricing/retry; never on contact-field edits. */
const oshiboriRatePanel=document.createElement('div');
oshiboriRatePanel.id='oshiboriRatePanel';oshiboriRatePanel.className='fragrancePriceSummary oshiboriRateSummary';oshiboriRatePanel.hidden=true;
const oshiboriRateText=document.createElement('p'),oshiboriRateRetry=document.createElement('button');
oshiboriRateText.setAttribute('role','status');oshiboriRateRetry.type='button';oshiboriRateRetry.className='outline';oshiboriRateRetry.textContent='TCMB kurunu yeniden dene';
oshiboriRatePanel.append(oshiboriRateText,oshiboriRateRetry);$('pricing').prepend(oshiboriRatePanel);
let oshiboriRateLoading=false;
function syncOshiboriRate(){const active=globalThis.selectedProductId==='OSHIBORI';oshiboriRatePanel.hidden=!active;if(!active)return;const rate=OshiboriFX.get();oshiboriRateText.textContent=rate?OshiboriFX.note(rate)+' · Ürün satırı toplamı kuruşa yuvarlanır.':oshiboriRateLoading?'TCMB döviz satış kuru alınıyor…':'Güncel TCMB kuru alınmadan fiyat hesaplanmaz.';oshiboriRateRetry.hidden=!!rate;oshiboriRateRetry.disabled=oshiboriRateLoading;}
async function ensureOshiboriRate(){if(globalThis.selectedProductId!=='OSHIBORI'||oshiboriRateLoading)return;syncOshiboriRate();if(OshiboriFX.get())return;oshiboriRateLoading=true;syncOshiboriRate();try{await OshiboriFX.request();if(globalThis.selectedProductId==='OSHIBORI'){invalidateQuote();latest=null;syncCommercialLabels();calculate();}}catch(error){if(globalThis.selectedProductId==='OSHIBORI'){latest=null;invalidateQuote();$('breakdown').textContent=error.message;}}finally{oshiboriRateLoading=false;syncOshiboriRate();}}
oshiboriRateRetry.onclick=()=>ensureOshiboriRate();
syncOshiboriRate();
;
/* Explicit mode switch. Printed source/design stays in memory only while browsing blank products. */
let printedModeMemory=null;
const printedDesignHeading=document.querySelector('#design h1').textContent;
const printedQuoteNote=document.querySelector('.simpleQuoteNote').textContent;
const printedProductReview=document.querySelector('#productReview p').textContent;
globalThis.selectedPrintMode='printed';
const modePicker=document.createElement('fieldset');modePicker.className='printModePicker';modePicker.innerHTML='<legend>Nasıl istersiniz?</legend><label><input type="radio" name="printMode" value="printed" checked> Logolu / Baskılı</label><label><input type="radio" name="printMode" value="unprinted"> Baskısız</label><p id="unprintedInfo" class="hint" hidden>Beyaz, baskısız ambalaj · Flambeau kokulu · Klişe bedeli yok. En az 1 koli.</p>';
document.querySelector('.productPicker').append(modePicker);
const cartonLabel=document.createElement('label');cartonLabel.id='cartonQtyField';cartonLabel.hidden=true;cartonLabel.append('Koli sayısı');const cartonInput=document.createElement('input');cartonInput.id='cartonQty';cartonInput.type='number';cartonInput.min='1';cartonInput.step='1';cartonInput.value='1';cartonLabel.append(cartonInput);$('qty').closest('label').before(cartonLabel);
const cartonNote=document.createElement('p');cartonNote.id='cartonQtyNote';cartonNote.className='hint';cartonNote.setAttribute('aria-live','polite');cartonLabel.after(cartonNote);
const maxCartons=()=>Math.floor(productRules().maxQuantity/productRules().unitsPerBox);
/* Kutudaki sayı ile fiyatlanan adet hep aynı olmalı: geçersiz değer fiyata yansımaz, kutudan çıkınca geçerli koliye düzeltilir. */
cartonInput.oninput=()=>{const raw=cartonInput.value,n=raw===''?NaN:Number(raw),max=maxCartons();
 if(Number.isInteger(n)&&n>=1&&n<=max){cartonNote.textContent='';state.requestedQuantity=n*productRules().unitsPerBox;invalidateQuote();calculate();return;}
 cartonNote.textContent=Number.isFinite(n)&&n>max?'En fazla '+max.toLocaleString('tr-TR')+' koli seçilebilir.':'Koli sayısı 1 veya daha büyük bir tam sayı olmalıdır.';};
function fixCartons(){const raw=cartonInput.value,n=raw===''?NaN:Number(raw),max=maxCartons();if(Number.isInteger(n)&&n>=1&&n<=max)return;
 const fixed=!Number.isFinite(n)||n<1?1:n>max?max:Math.ceil(n);cartonInput.value=String(fixed);
 cartonNote.textContent=(raw===''?'Koli sayısı boş bırakılamaz':raw.replace('.',',')+' koli geçerli değil')+'; '+fixed.toLocaleString('tr-TR')+' koli olarak düzeltildi.';
 state.requestedQuantity=fixed*productRules().unitsPerBox;invalidateQuote();calculate();}
cartonInput.addEventListener('change',fixCartons);cartonInput.addEventListener('blur',fixCartons);
function syncUnprintedUI(){
 const blank=isUnprinted(),rules=productRules(),oshibori=globalThis.selectedProductId==='OSHIBORI',fixedLabel=oshibori?(fragranceSnapshot()?.label||'Yeşil çay'):globalThis.selectedProductId==='BM21'?'Yeşil çay':'Flambeau';const customScent=oshibori&&fragranceSnapshot()?.id==='other'?fragranceSnapshot().customName:'';$('unprintedInfo').textContent='Beyaz, baskısız ambalaj · '+(customScent?'Özel koku: '+customScent:fixedLabel+' kokulu')+(oshibori?' · Dört kokudan birini seçebilirsiniz':'')+' · Klişe bedeli yok. En az 1 koli.';document.querySelector('#design h1').textContent=blank?'Baskısız ürününüz':printedDesignHeading;document.querySelector('.simpleQuoteNote').textContent=blank?'Baskısız üründe klişe bedeli yoktur.':printedQuoteNote;document.body.dataset.printMode=blank?'unprinted':'printed';document.body.classList.toggle('unprintedMode',blank);
 document.querySelector('#productReview p').textContent=blank?'Ürün görseli yüklenemedi. Yeniden yükleyin.':printedProductReview;
 modePicker.querySelectorAll('input').forEach(input=>{input.checked=input.value===(blank?'unprinted':'printed');});$('unprintedInfo').hidden=!blank;cartonLabel.hidden=!blank;{const note=document.getElementById&&document.getElementById('cartonQtyNote');if(note)note.hidden=!blank;}$('qty').closest('label').hidden=blank;
 $('next').textContent=blank?'Fiyatı gör →':typeof isReferencePreview==='function'&&isReferencePreview()?'Koku seçimine geç →':'Onayla ve arka yüze geç →';
 if(!blank){if(typeof isDeclaredQuote==='function'&&isDeclaredQuote()){$('next').textContent='Koku seçimine geç →';$('previewCaption').textContent='Boş ambalaj referansı · Logo ve zemin tonu uygulanmamıştır';document.querySelector('.simpleQuoteNote').textContent='Müşteri renk beyanına göre ön teklif; görsel kontrolü yapılmamıştır.';}return;}
 cartonInput.max=String(Math.floor(rules.maxQuantity/rules.unitsPerBox));const q=state.requestedQuantity===null?rules.unitsPerBox:state.requestedQuantity;if(document.activeElement!==cartonInput)cartonInput.value=Number.isFinite(q)?String(q/rules.unitsPerBox):'';
 $('previewCaption').textContent='Baskısız · Beyaz ambalaj · '+fixedLabel+' kokulu';$('minimumNote').textContent='En az 1 koli · '+rules.unitsPerBox.toLocaleString('tr-TR')+' adet / koli · '+fixedLabel+' kokulu';
 for(const el of document.querySelectorAll('[data-commercial-prices]'))el.textContent=oshibori?'Baskısız beyaz ürün: 1 USD + KDV/adet; TCMB döviz satış kuru ile TL hesaplanır.':'Baskısız beyaz ürün: '+money(rules.whiteUnitKurus)+'/adet.';
 for(const el of document.querySelectorAll('[data-commercial-quantities]'))el.textContent='En az 1 koli ve tam koli katları · '+cartonContentLabel(rules)+'. Klişe bedeli yok. Bodrum teslimatı ücretsiz; diğer adreslerde koli başına '+money(rules.freightPerBoxKurus)+' kargo.';
 $('inks').value='0';$('fragrancePriceValue').textContent='Koku: '+fixedLabel+(oshibori?'':' · Baskısız ürünlerde sabit');
}
async function setPrintMode(mode){
 if(!['printed','unprinted'].includes(mode))throw Error('Geçersiz baskı seçimi.');if(mode===globalThis.selectedPrintMode){syncUnprintedUI();return;}
 if(typeof isDeclaredQuote==='function'&&isDeclaredQuote())clearDeclaration();
 if(mode==='unprinted')printedModeMemory={state:{...state},history:[...history],logoImg,photoImg,lastUploadedFile,productId:globalThis.selectedProductId};
 cancelCurrentProcessing('print-mode-change');rearPreviewGeneration++;hideRearPreview();hideFragrance();resetRegionEditor();
 globalThis.selectedPrintMode=mode;resetFragrance();latest=null;approvedDesignFingerprint=null;history=[];if(typeof future!=='undefined')future=[];if(typeof syncRedoButton==='function')syncRedoButton();
 if(mode==='unprinted'){state={...initial,requestedQuantity:productRules().unitsPerBox,productAssetPending:state.productAssetPending,productAssetFailure:state.productAssetFailure};logoImg=null;photoImg=null;lastUploadedFile=null;}
 else if(printedModeMemory){const saved=printedModeMemory,pending=state.productAssetPending,failure=state.productAssetFailure;state={...saved.state,productAssetPending:pending,productAssetFailure:failure};history=saved.history;logoImg=saved.logoImg;photoImg=saved.photoImg;lastUploadedFile=saved.lastUploadedFile;state.designProcessing=false;state.extractionApprovalRequired=!!(state.logo||state.photoLayout);state.productReviewRequired=saved.productId!==globalThis.selectedProductId&&!!(state.logo||state.photoLayout);if(state.processingResult)restoreProcessingResult(state.processingResult);state.extractionApprovalRequired=!!(state.logo||state.photoLayout);printedModeMemory=null;}
 else{state={...initial};logoImg=null;photoImg=null;}
 processedLogo=null;processedKey=null;tintedMaterialCache=null;invalidateQuote();refresh();syncProductLabels();syncCommercialLabels();syncUnprintedUI();go(1);window.dispatchEvent(new CustomEvent('hijyenlab:print-mode-change',{detail:{printMode:mode}}));
}
globalThis.HijyenLabPrintMode=Object.freeze({get:()=>globalThis.selectedPrintMode,set:setPrintMode});
modePicker.addEventListener('change',event=>{if(event.target.name==='printMode')setPrintMode(event.target.value);});
const refreshBeforeUnprinted=refresh;refresh=function(){const result=refreshBeforeUnprinted();syncUnprintedUI();return result;};
const calculateBeforeUnprinted=calculate;calculate=function(){const result=calculateBeforeUnprinted();syncUnprintedUI();return result;};
syncUnprintedUI();
;
/* Direct contact only: no widget, analytics, or automatic send. The only form value used is the business name the customer typed (summary context).
 * Format: https://faq.whatsapp.com/5913398998672934
 * Small-viewport unfixing: https://www.w3.org/WAI/WCAG21/Techniques/css/C34
 */
(function (root) {
  'use strict';
  let showDifferentProductDraft = null, activeDraftGuard = null, showAttachNote = null, draftKind = 'yardim', summaryHandler = null;
  // experience-ui.js teklif ekranındaki ana düğmenin işleyicisini buraya bağlar (köşedeki simge aynı yolu kullanır).
  function setSummaryHandler(fn) { summaryHandler = typeof fn === 'function' ? fn : null; }
  function summaryContext() {
    let context;
    try { context = root.getHijyenLabSummaryHelpContext?.(); } catch { return null; }
    if (!context || typeof context.product !== 'string' || !context.product.trim() || typeof context.fragrance !== 'string' || !context.fragrance.trim() || !Number.isSafeInteger(context.quantity) || context.quantity <= 0 || context.quantity > 1000000) return null;
    const line = v => typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120) : '';
    return { printMode: ['printed', 'unprinted'].includes(context.printMode) ? context.printMode : null, product: context.product.trim().slice(0, 140), quantity: context.quantity, fragrance: context.fragrance.trim().slice(0, 140), business: line(context.business).slice(0, 80), price: [line(context.plateLine), line(context.shippingLine), line(context.totalLine)].filter(Boolean) };
  }
  function reorderLine() {
    let code = null; try { code = root.HijyenLabReorder?.code?.(); } catch { code = null; }
    return typeof code === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(code) ? '\nTeklif kodu: ' + code : '';
  }
  function heaterLine() {
    try { const h = root.HijyenLabHeaterOffer; return h ? h.requestLine(root.selectedProductId) : ''; } catch { return ''; }
  }
  // Reklam kaynağı kodu: ana site iframe adresine &kaynak=IG-OSH12 ekler; teklif mesajının sonuna "(#IG-OSH12)" yazılır.
  // Yalnız harf/rakam ve en çok 3 tire, en çok 24 karakter; büyük harfe çevrilir. Uymayan değer yok sayılır.
  function sourceTag(search) {
    let raw = '';
    try { raw = new URLSearchParams(search == null ? (root.location && root.location.search) || '' : String(search)).get('kaynak') || ''; } catch { return ''; }
    const code = raw.trim().toUpperCase();
    return code.length <= 24 && /^[A-Z0-9]{1,12}(?:-[A-Z0-9]{1,12}){0,3}$/.test(code) ? '(#' + code + ')' : '';
  }
  function sourceLine() { const tag = sourceTag(); return tag ? '\n' + tag : ''; }
  // Teklif ekranı mesajı (WhatsApp taslağı ve telefondaki doğrudan bağlantı aynı metni kullanır).
  function summaryDraftText() {
    const context = summaryContext();
    if (!context) return null;
    return (context.printMode === 'unprinted' ? 'Merhaba, baskısız ürün teklifini görüşmek istiyorum.\nBaskısız; klişe uygulanmaz.' : 'Merhaba, bu tasarımı görüşmek istiyorum.') + (context.business ? '\nİşletme: ' + context.business : '') + '\nÜrün: ' + context.product + '\nAdet: ' + (Number.isFinite(Number(context.quantity)) ? Number(context.quantity).toLocaleString('tr-TR') : context.quantity) + '\nKoku: ' + context.fragrance + (context.price.length ? '\n' + context.price.join('\n') + '\nBu ön teklif 15 gün geçerlidir.' : '') + reorderLine() + heaterLine() + sourceLine();
  }
  // Telefonda doğrudan HijyenLab sohbeti: wa.me/905425699869?text=… (teklif kodu ve varsa kaynak kodu mesajda).
  function summaryDirectLink() { const text = summaryDraftText(); return text ? messageLink(text) : null; }
  // options.attachNote: bilgisayarda teklif JPG'si indirildi; WhatsApp'ta elle eklenmesi pencerede açıkça anlatılır.
  function openSummaryDraft(options) {
    const context = summaryContext(), text = summaryDraftText();
    if (!context || !text || !showDifferentProductDraft) return false;
    const key = JSON.stringify(context);
    if (!showDifferentProductDraft(text)) return false;
    draftKind = 'teklif';
    if (options && options.attachNote && showAttachNote) showAttachNote();
    activeDraftGuard = () => { const fresh = summaryContext(); return !!fresh && JSON.stringify(fresh) === key; };
    return true;
  }
  function differentProductMessage(description) {
    const text = typeof description === 'string' ? description.trim().slice(0, 300) : '';
    return text ? 'Merhaba, önerilen ürünlerden farklı bir ürün arıyorum. İstediğim ürün: ' + text : 'Merhaba, ürün seçimi konusunda yardım almak istiyorum.';
  }
  function openDifferentProductDraft(description) {
    if (!showDifferentProductDraft) return false;
    return showDifferentProductDraft(differentProductMessage(description));
  }
  function openDeclaredQuoteDraft(context={}) {
    if(!showDifferentProductDraft||!['white','colored'].includes(context.ground)||![1,2,3,'4+','unknown'].includes(context.count))return false;
    const product=typeof context.product==='string'?context.product.replace(/[\r\n\t]+/g,' ').slice(0,140):'';
    return showDifferentProductDraft('Merhaba, görsel yüklemeden fiyat için yardım istiyorum.\nÜrün: '+product+'\nAmbalaj zemini: '+(context.ground==='white'?'Beyaz':'Renkli')+'\nToplam baskı rengi (beyanım): '+(context.count==='unknown'?'Emin değilim':context.count)+'.\nLogo ve grafik kontrolü henüz yapılmadı.');
  }
  function openInstitutionDraft() {
    if (!showDifferentProductDraft) return false;
    return showDifferentProductDraft('Merhaba, kamu kurumu veya resmî kuruluş adına talebimizi görüşmek istiyorum.');
  }
  const CONTACT = Object.freeze({
    international: '+905425699869',
    display: '0 (542) 569 98 69',
    message: 'Merhaba, HijyenLab Tasarım Atölyesi uygulamasında yardım almak istiyorum.'
  });
  const links = Object.freeze({
    whatsapp: 'https://wa.me/' + CONTACT.international.slice(1) + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(CONTACT.message)),
    telephone: 'tel:' + CONTACT.international
  });
  function translateMessage(message) { return (globalThis.HLI18n ? globalThis.HLI18n.message : String)(message); }
  // translated:true → metin zaten seçili dilde (ör. müşteriye gösterilen taslak); ikinci kez çevrilmez.
  function messageLink(message, options) {
    const text = options && options.translated === true ? String(message) : translateMessage(message);
    return 'https://wa.me/' + CONTACT.international.slice(1) + '?text=' + encodeURIComponent(text);
  }
  function buildMessage(context = {}) {
    // Allowlist only; never serialize the provider object or read customer fields.
    const clean = value => typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 140) : '';
    const lines = [CONTACT.message];
    if (context.printMode === 'unprinted') lines.push('Baskı seçimi: Baskısız; klişe uygulanmaz');
    else if (context.printMode === 'printed') lines.push('Baskı seçimi: Baskılı');
    for (const [label, value] of [['Ürün', context.product], ['Bulunduğum aşama', context.stage], ['Seçtiğim koku', context.fragrance]]) {
      const text = clean(value);
      if (text) lines.push(label + ': ' + text);
    }
    if (Number.isSafeInteger(context.quantity) && context.quantity > 0 && context.quantity <= 1000000) lines.push('Seçtiğim adet: ' + context.quantity);
    if(Number.isSafeInteger(context.printInkCount)&&context.printInkCount>0&&context.printInkCount<=12)lines.push('Tasarımım '+context.printInkCount+' baskı rengi içeriyor. Uygun baskı seçeneklerini görüşmek istiyorum.');
    else if(context.printInkUncertain===true)lines.push('Tasarımımın baskı renkleri üç renk sınırı içinde doğrulanamadı. Uygun baskı seçeneklerini görüşmek istiyorum.');
    const heater = heaterLine().trim(); if (heater) lines.push(heater);
    return lines.join('\n');
  }
  // Local SVG artwork; control labels stay on the button/link, not the decorative icon.
  function contactIcon(doc, kind) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '26'); svg.setAttribute('height', '26');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', kind === 'whatsapp'
      ? 'M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z M8.1 7.2l1.6-.2 1.1 2.6-1.2 1.1a9.1 9.1 0 0 0 3.7 3.7l1.1-1.2 2.6 1.1-.2 1.6c-.1.9-1 1.4-1.9 1.2-4.3-.9-7.6-4.2-8.5-8.5-.2-.9.3-1.8 1.2-1.9Z'
      : 'M7.1 3.5H4.8c-.8 0-1.4.7-1.3 1.5 1 8.2 7.5 14.7 15.7 15.5.8.1 1.3-.5 1.3-1.3v-2.3c0-.6-.4-1.1-.9-1.3l-3.1-1.1c-.5-.2-1.1 0-1.4.4l-1.4 1.5a15 15 0 0 1-6.1-6.1l1.5-1.4c.4-.3.6-.9.4-1.4L8.4 4.4c-.2-.5-.7-.9-1.3-.9Z');
    svg.append(path);
    return svg;
  }
  function mount(doc) {
    if (doc.getElementById('contactHelp')) return;
    const bar = doc.createElement('aside');
    bar.id = 'contactHelp';
    bar.setAttribute('aria-label', 'HijyenLab ile iletişim');
    const inner = doc.createElement('div');
    inner.className = 'contactHelpInner';
    const prompt = doc.createElement('strong');
    prompt.textContent = 'Yardım ister misiniz?';
    const actions = doc.createElement('div');
    actions.className = 'contactHelpActions';
    const wa = doc.createElement('button');
    wa.id = 'contactWhatsApp';
    wa.type = 'button';
    wa.setAttribute('aria-haspopup', 'dialog');
    wa.append(contactIcon(doc, 'whatsapp'));
    wa.title = 'WhatsApp’tan sor';
    wa.setAttribute('aria-label', 'WhatsApp yardım mesajını hazırla');
    const phone = doc.createElement('a');
    phone.id = 'contactTelephone';
    phone.href = links.telephone;
    phone.append(contactIcon(doc, 'telephone'));
    phone.title = 'Telefonla ara';
    phone.setAttribute('aria-label', 'HijyenLab’ı telefonla ara: ' + CONTACT.display);
    actions.append(wa, phone);
    const note = doc.createElement('p');
    note.id = 'contactHelpNote';
    note.textContent = 'Mesajı önce görüp düzenlersiniz. Adınız, telefonunuz ve görseliniz otomatik eklenmez.';
    wa.setAttribute('aria-describedby', note.id);
    inner.append(prompt, actions, note);
    bar.append(inner);
    doc.body.append(bar);
    const dialog = doc.createElement('dialog');
    dialog.id = 'contactHelpDialog';
    dialog.setAttribute('aria-labelledby', 'contactHelpTitle');
    dialog.setAttribute('aria-describedby', 'contactDraftNote');
    const heading = doc.createElement('h2');
    heading.id = 'contactHelpTitle';
    heading.textContent = 'WhatsApp mesajınız';
    heading.tabIndex = -1;
    const draftNote = doc.createElement('p');
    draftNote.id = 'contactDraftNote';
    draftNote.textContent = 'İsterseniz mesajı değiştirin. Adınız, telefonunuz ve görseliniz otomatik eklenmez. WhatsApp açıldığında Gönder’e siz basarsınız. Bu, otomatik bir işletme yanıtı değildir.';
    const label = doc.createElement('label');
    label.htmlFor = 'contactMessage';
    label.textContent = 'Göndermek istediğiniz mesaj';
    const draft = doc.createElement('textarea');
    draft.id = 'contactMessage';
    draft.rows = 6;
    draft.maxLength = 2000;
    const buttons = doc.createElement('div');
    buttons.className = 'contactDraftActions';
    const cancel = doc.createElement('button');
    cancel.id = 'contactCancel';
    cancel.type = 'button';
    cancel.textContent = 'Vazgeç';
    const proceed = doc.createElement('a');
    proceed.id = 'contactProceed';
    proceed.target = '_blank';
    proceed.rel = 'noopener noreferrer';
    proceed.textContent = 'WhatsApp’a geç ↗';
    proceed.setAttribute('aria-label', 'WhatsApp’a geç (yeni sekme veya uygulama)');
    const returnNote = doc.createElement('p');
    returnNote.textContent = 'Uygulamaya dönmek için bu sekmeyi açık tutun. Sayfa yenilenirse taslağınız kaybolabilir.';
    buttons.append(cancel, proceed);
    const attachNote = doc.createElement('p'); attachNote.id = 'contactAttachNote'; attachNote.className = 'notice'; attachNote.hidden = true;
    attachNote.textContent = 'Teklif görseli bilgisayarınıza indirildi (HijyenLab-On-Teklif-HL-….jpg). WhatsApp açılınca ataç (📎) simgesine basıp bu dosyayı ekleyin, sonra Gönder’e basın.';
    showAttachNote = () => { attachNote.hidden = false; };
    dialog.append(heading, attachNote, draftNote, label, draft, buttons, returnNote);
    doc.body.append(dialog);
    const syncDraft = () => {
      const text = draft.value.trim();
      if (text) proceed.href = messageLink(text, { translated: true });
      else proceed.removeAttribute('href');
      proceed.setAttribute('aria-disabled', String(!text));
    };
    const freshnessError = doc.createElement('p'); freshnessError.id = 'contactFreshnessError'; freshnessError.setAttribute('role', 'alert'); freshnessError.hidden = true; buttons.before(freshnessError);
    const closeDraft = () => dialog.close();
    cancel.onclick = closeDraft;
    let returnFocus = wa;
    dialog.addEventListener('close', () => returnFocus.focus({ preventScroll: true }));
    draft.addEventListener('input', syncDraft);
    proceed.onclick = event => {
      if (activeDraftGuard && !activeDraftGuard()) {
        event.preventDefault(); proceed.removeAttribute('href'); proceed.setAttribute('aria-disabled', 'true');
        freshnessError.textContent = 'Ürün veya tasarım bilgileri değişti. Bu pencereyi kapatıp ilgili mesajı yeniden açın.'; freshnessError.hidden = false;
        return;
      }
      syncDraft();
      if (!draft.value.trim()) { event.preventDefault(); draft.focus(); return; }
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_whatsapp', { hl_icerik: draftKind, hl_yontem: 'mesaj' }); } catch { /* ölçüm isteğe bağlı */ }
      closeDraft();
    };
    showDifferentProductDraft = message => {
      // Never stack dialogs or overwrite an in-progress draft on repeated activation.
      if (dialog.open || doc.querySelector?.('dialog[open]')) return false;
      returnFocus = doc.activeElement?.focus ? doc.activeElement : wa;
      activeDraftGuard = null; freshnessError.hidden = true; attachNote.hidden = true; draftKind = 'yardim';
      // Taslak seçili dilde gösterilir (TEXTAREA içeriğine DOM çevirici dokunmaz); gönderimde yeniden çevrilmez.
      draft.value = translateMessage(message);
      syncDraft();
      dialog.showModal();
      // Read the summary first; do not immediately summon the phone keyboard.
      heading.focus({ preventScroll: true });
      return true;
    };
    const helpContext = () => {
      let context = {};
      try { context = root.getHijyenLabHelpContext?.() || {}; } catch { /* Generic help remains available. */ }
      let policy=null;try{policy=root.currentPrintPolicy?.();}catch{/* No unverified policy claim. */}
      return {...context,printInkCount:policy?.blocked&&Number.isSafeInteger(policy.count)&&policy.count>0&&policy.count<=12?policy.count:null,printInkUncertain:policy?.blocked===true&&policy.count===null};
    };
    wa.onclick = () => {
      // Teklif ekranında köşedeki WhatsApp simgesi de teklifli mesajı açar (ana düğmeyle aynı yol: telefonda paylaş, bilgisayarda JPG + taslak).
      const summary = doc.getElementById('summary');
      if (summaryHandler && summary && !summary.hidden && summaryContext() && summaryHandler() !== false) return;
      const message=buildMessage(helpContext());
      if(showDifferentProductDraft(message))activeDraftGuard=()=>buildMessage(helpContext())===message;
    };
    const pricing = doc.getElementById('pricing');
    if (pricing) {
      const section = doc.createElement('p'); section.id = 'institutionContactHelp';
      const ask = doc.createElement('button'); ask.type = 'button'; ask.id = 'institutionContactDraft';
      ask.textContent = 'Kamu kurumları ve resmî kuruluşların talepleri için bizimle iletişime geçebilirsiniz.';
      ask.setAttribute('aria-haspopup', 'dialog');
      ask.onclick = () => openInstitutionDraft();
      section.append(ask);
      const review = doc.getElementById('review');
      if (review) review.before(section); else pricing.append(section);
    }
    doc.body.classList.add('hasContactHelp');
    const measure = () => doc.documentElement.style.setProperty('--contact-help-height', Math.ceil(bar.getBoundingClientRect().height) + 'px');
    const updateEditing = () => {
      const active = doc.activeElement;
      // Unfix while using a field: never float above the mobile keyboard.
      const editing = !!active && (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable);
      doc.body.classList.toggle('contactHelpEditing', editing);
      measure();
    };
    doc.addEventListener('focusin', updateEditing);
    doc.addEventListener('focusout', () => root.setTimeout(updateEditing, 0));
    const updateViewport = () => {
      // visualViewport also catches browser chrome, zoom and software-keyboard height changes.
      const height = root.visualViewport?.height || root.innerHeight;
      doc.body.classList.toggle('contactHelpShortViewport', Number.isFinite(height) && height <= 600);
      measure();
    };
    root.addEventListener('resize', updateViewport);
    root.visualViewport?.addEventListener('resize', updateViewport);
    if (root.ResizeObserver) new root.ResizeObserver(measure).observe(bar);
    updateViewport();
  }
  const api = Object.freeze({ CONTACT, links, messageLink, buildMessage, differentProductMessage, openDifferentProductDraft, summaryDraftText, summaryDirectLink, sourceTag, openSummaryDraft, setSummaryHandler, openInstitutionDraft, openDeclaredQuoteDraft, mount });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabContactHelp = api;
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true });
    else mount(root.document);
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
(function(root){'use strict';
// Geometry only: inputs are visible artwork bounds, not original padded files.
// A composite image is ONE asset; this module never discovers/splits brands.
function layoutLogoRow(assets, area, options = {}) {
  if (!Array.isArray(assets) || assets.length < 1 || assets.length > 4) throw new Error('Expected 1–4 assets');
  if (!area || !['x', 'y', 'width', 'height'].every(k => Number.isFinite(area[k])) || area.width <= 0 || area.height <= 0) throw new Error('Invalid safe rectangle');
  const gap = options.gap ?? 16;
  const widthCapRatio = options.widthCapRatio ?? (assets.length === 1 ? 1 : .6);
  if (!Number.isFinite(gap) || gap < 0 || !Number.isFinite(widthCapRatio) || widthCapRatio <= 0 || widthCapRatio > 1) throw new Error('Invalid layout options');
  const ids = new Set();
  const available = area.width - gap * (assets.length - 1);
  if (available <= 0) throw new Error('Gaps exceed safe width');
  const cap = available * widthCapRatio;
  const items = assets.map(asset => {
    if (!asset || typeof asset.id !== 'string' || !asset.id || ids.has(asset.id)) throw new Error('Unique asset IDs required');
    ids.add(asset.id);
    const { width, height } = asset;
    const opticalScale = asset.opticalScale ?? 1;
    if (![width, height, opticalScale].every(Number.isFinite) || width <= 0 || height <= 0 || opticalScale < .75 || opticalScale > 1.25) throw new Error('Invalid artwork dimensions or optical scale');
    const ratio = width / height;
    // Common nominal height with bounded optical adjustment. Width caps avoid
    // a panoramic wordmark consuming the complete row. Never stretch pixels.
    const h = Math.min(area.height * opticalScale, cap / ratio);
    return { id: asset.id, width: h * ratio, height: h, sourceWidth: width, sourceHeight: height, opticalScale };
  });
  const rawWidth = items.reduce((n, p) => n + p.width, 0);
  const rawHeight = Math.max(...items.map(p => p.height));
  const scale = Math.min(1, available / rawWidth, area.height / rawHeight);
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error('Unrepresentable artwork dimensions');
  const groupWidth = rawWidth * scale + gap * (items.length - 1);
  let x = area.x + (area.width - groupWidth) / 2;
  const boxes = items.map(p => {
    const width = p.width * scale, height = p.height * scale;
    if (![width, height].every(v => Number.isFinite(v) && v > 0)) throw new Error('Unrepresentable artwork dimensions');
    const box = { ...p, x, y: area.y + (area.height - height) / 2, width, height };
    x += width + gap;
    return box;
  });
  return { boxes, gap, scale, bounds: { x: area.x + (area.width - groupWidth) / 2, y: area.y + (area.height - rawHeight * scale) / 2, width: groupWidth, height: rawHeight * scale }, previewOnly: true };
}
const api={layoutLogoRow};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LogoRow=api;
})(globalThis);
;
/* Supplemental source state only. Primary/composite artwork remains one asset. */
(function(root){'use strict';
function create(){
 const sides={front:[],rear:[]},epochs={front:0,rear:0};let sequence=0,revision=0;
 function side(key){if(!Object.hasOwn(sides,key))throw Error('Geçersiz yüz.');return sides[key];}
 function begin(key,file,options={}){const items=side(key);let id=options.id;if(!id){do{id=`logo-${++sequence}`;}while(['front','rear'].some(s=>sides[s].some(p=>p.id===id)));}const index=items.findIndex(p=>p.id===id),scale=options.opticalScale??1;
  if(typeof id!=='string'||!id||id.length>128||!Number.isFinite(scale)||scale<.75||scale>1.25)throw Error('Logo bilgileri geçersiz.');
  if(index<0&&items.length>=3)throw Error('Bir yüzde en fazla dört logo olabilir.');
  const item=Object.freeze({id,file,name:file.name,opticalScale:scale,version:++revision,status:'pending'}),token={side:key,id,version:item.version,epoch:epochs[key]};
  sides[key]=index<0?[...items,item]:items.map((p,i)=>i===index?item:p);return token;
 }
 function current(token){return !!token&&epochs[token.side]===token.epoch&&side(token.side).some(p=>p.id===token.id&&p.version===token.version);}
 function finish(token,values){if(!current(token))return false;sides[token.side]=side(token.side).map(p=>p.id===token.id?Object.freeze({...p,...values,id:p.id,file:p.file,name:p.name,opticalScale:p.opticalScale,version:++revision}):p);return true;}
 function remove(key,id){const items=side(key);sides[key]=items.filter(p=>p.id!==id);revision++;}
 function move(key,id,delta){const items=side(key).slice(),i=items.findIndex(p=>p.id===id),j=i+delta;if(i<0||j<0||j>=items.length)return false;[items[i],items[j]]=[items[j],items[i]];sides[key]=items;revision++;return true;}
 function scale(key,id,value){if(!Number.isFinite(value)||value<.75||value>1.25)throw Error('Logo boyutu geçersiz.');sides[key]=side(key).map(p=>p.id===id?Object.freeze({...p,opticalScale:value}):p);revision++;}
 function reset(key){side(key);epochs[key]++;sides[key]=[];revision++;}
 function cancelPending(key){side(key);epochs[key]++;sides[key]=side(key).map(p=>p.status==='pending'?Object.freeze({...p,version:++revision,status:'failed',error:'Yükleme durduruldu; dosyanızı yeniden seçebilirsiniz.'}):p);}
 function restore(key,items){if(!Array.isArray(items)||items.length>3)throw Error('Logo geçmişi geçersiz.');reset(key);sides[key]=items.map(p=>Object.freeze({...p,version:++revision,...(p.status==='pending'?{status:'failed',error:'Bu yükleme tamamlanmadı; dosyayı yeniden seçin.'}:{})}));}
 function list(key){return side(key).slice();}
 function fingerprint(key){return side(key).map(p=>[p.id,p.version,p.identity||null,p.status,p.opticalScale]);}
 return {begin,current,finish,remove,move,scale,reset,cancelPending,restore,list,fingerprint};
}
const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MultiLogoModel=api;
})(globalThis);
;
/* Optional extra clean logos. Existing primary photo/source selection stays authoritative. */
(function(root){'use strict';
const model=MultiLogoModel.create(),panels={},cache={front:null,rear:null};
const preparePrimary=prepareLogo;
function list(side){return model.list(side);}
function has(side){return list(side).length>0;}
function pending(){return ['front','rear'].some(s=>list(s).some(a=>a.status==='pending'));}
function fingerprint(side){return model.fingerprint(side);}
function issue(side){if(isUnprinted())return '';const items=list(side);if(items.length&&(side==='front'?(!state.logo||state.removed||!!state.photoLayout):!rearSponsorImage))return 'Ek logolarınız korunuyor. Bu yüzdeki ana logoyu hazırlayın veya ek logoları kaldırın.';if(items.some(a=>a.status==='pending'))return 'Ek logo işleniyor; lütfen bekleyin.';if(items.some(a=>a.status!=='ready'))return 'Ek logo yerleştirilemedi. İlgili logoyu değiştirin veya kaldırın.';if(state.bg.toLowerCase()!=='#ffffff'&&items.some(a=>a.whiteOnly))return 'Açık zeminli ek logo yalnız beyaz ambalajda kullanılabilir. Renkli zemin için şeffaf özgün logo ekleyin.';return '';}
function eligible(side){return !isUnprinted()&&(side==='front'?!!(state.logo&&!state.removed&&!state.photoLayout&&!state.designProcessing&&!state.designBlocked):!!(rearSponsorImage&&!rearSponsorPending&&!rearSponsorReview&&!rearSponsorFailure));}
function sync(){for(const side of ['front','rear']){const p=panels[side];if(!p)continue;p.panel.hidden=isUnprinted()||(!eligible(side)&&!has(side));p.add.disabled=!eligible(side)||list(side).length>=3;p.hint.hidden=!has(side);p.error.textContent=issue(side);p.error.hidden=!p.error.textContent;const key=JSON.stringify([fingerprint(side),state.bg]);if(p.key===key)continue;p.key=key;p.rows.replaceChildren();for(const [i,item] of list(side).entries()){
 const row=document.createElement('div');row.className='multiLogoItem';row.dataset.logoId=item.id;
 if(item.preview){const img=document.createElement('img');img.src=item.preview;img.alt=item.name+' ek logo önizlemesi';row.append(img);}
 const name=document.createElement('span');name.textContent=item.name+(item.status==='pending'?' · İşleniyor':item.status==='failed'?' · '+item.error:(RearLogo.contrastWarning(item.prepared,state.bg)?' · Seçili zeminde zor görünebilir':''));row.append(name);
 function button(text,label,handler,disabled=false){const b=document.createElement('button');b.type='button';b.className='outline';b.textContent=text;b.setAttribute('aria-label',label);b.disabled=disabled;b.onclick=handler;row.append(b);}
 button('←',item.name+' önceki sıraya',()=>{remember();model.move(side,item.id,-1);changed(side);},i===0);
 button('→',item.name+' sonraki sıraya',()=>{remember();model.move(side,item.id,1);changed(side);},i===list(side).length-1);
 button('Değiştir',item.name+' değiştir',()=>{p.replace=item.id;p.input.click();});
 button('×',item.name+' kaldır',()=>{remember();model.remove(side,item.id);changed(side);});
 if(item.status==='ready'){const label=document.createElement('label');label.textContent='Denge ';const range=document.createElement('input');range.type='range';range.min='75';range.max='125';range.step='5';range.value=String(Math.round(item.opticalScale*100));range.setAttribute('aria-label',item.name+' görsel boyutu');range.onchange=()=>{remember();model.scale(side,item.id,Number(range.value)/100);changed(side);};label.append(range);row.append(label);}
 p.rows.append(row);
}}}
function changed(side){cache[side]=null;invalidateQuote();latest=null;if(typeof printInkKey!=='undefined')printInkKey=null;
 if(side==='front'){approvedDesignFingerprint=null;syncProcessingDesign();refresh();if(typeof rearChanged==='function')rearChanged();}
 else{rearChanged();sync();}
}
async function add(side,file,options={}){
 if(!options.restore&&!eligible(side))throw Error('Önce bu yüzdeki ana logoyu hazırlayın.');
 if(!options.restore)remember();const token=model.begin(side,file,options);changed(side);
 try{
  if(file.size<=0||file.size>UploadFormat.MAX_BYTES)throw Error('Ek logo en fazla 8 MB olmalı.');
  const bytes=await file.arrayBuffer();if(!model.current(token))return false;
  const info=UploadFormat.inspect(new Uint8Array(bytes));if(!['png','jpeg','webp','svg'].includes(info.type))throw Error('Ek logoyu şeffaf PNG, SVG veya düz açık zeminli JPG/WebP olarak ekleyin.');
  let data;if(info.type==='svg')data=svgSafe(await file.text()).data;else data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Dosya okunamadı.'));r.readAsDataURL(file);});
  if(!model.current(token))return false;
  const image=await loadImage(data);if(!model.current(token))return false;
  // Never fall back to photographic masking or bypass source-context guards.
  const prepared=await RearLogo.prepare(image,{background:state.bg});if(!model.current(token))return false;
  const identity=await sourceIdentity(file,bytes);if(!model.current(token))return false;
  const estimate=PrintInks.estimate(prepared.data,prepared.width,prepared.height,{acceptedArtwork:true});
  const uncertain=estimate.uncertain||paleForegroundUnresolved(prepared.data,prepared.width,prepared.height,false);
  model.finish(token,{status:'ready',identity:identity.sha256,canvas:prepared.canvas,preview:prepared.canvas.toDataURL('image/png'),prepared,whiteOnly:prepared.method==='uniform-light-carrier-source-pixels',palette:{status:uncertain?'unknown':'estimated',colors:estimate.colors,uncertain}});
  changed(side);return true;
 }catch(error){if(!model.current(token))return false;model.finish(token,{status:'failed',error:((error.message||'Logo açılamadı.')+' Ek dosyalarda ürün fotoğrafı yerine temiz logo kullanın.').slice(0,450)});changed(side);return false;}
}
function reset(side){model.reset(side);cache[side]=null;}
function palettes(){return ['front','rear'].flatMap(s=>list(s).map(a=>a.status==='ready'?a.palette:{status:'unknown',colors:[]}));}
function snapshot(side){return list(side).map(a=>({id:a.id,file:a.file,name:a.name,opticalScale:a.opticalScale}));}
function compose(side,primary){const assets=list(side).filter(a=>a.status==='ready');if(!primary||!assets.length)return primary;
 const profile=side==='front'?currentPrintArea():RearLayout.resolveProfile(ProductGeometry.get(root.selectedProductId||'BM12').rear).safe.upper;
 const width=side==='front'?profile.right-profile.left:profile.width,height=side==='front'?profile.bottom-profile.top:profile.height*.8;
 const key=JSON.stringify([fingerprint(side),width,height,side==='front'?[state.logo,state.removeWhite,state.bgDetection?.kind,state.recolorApplied,state.color]:[rearContent.sponsorHash,rearSponsorRecolor]]);
 if(cache[side]?.key===key&&cache[side].primary===primary)return cache[side].canvas;
 const images=[{id:'primary',canvas:primary,opticalScale:1},...assets],plan=LogoRow.layoutLogoRow(images.map(a=>({id:a.id,width:a.canvas.naturalWidth||a.canvas.width,height:a.canvas.naturalHeight||a.canvas.height,opticalScale:a.opticalScale})),{x:0,y:0,width,height},{gap:Math.min(20,width*.025)});
 const c=document.createElement('canvas');c.width=Math.ceil(plan.bounds.width);c.height=Math.ceil(plan.bounds.height);const cx=c.getContext('2d');cx.translate(-plan.bounds.x,-plan.bounds.y);
 plan.boxes.forEach((b,i)=>{let source=images[i].canvas;if(side==='front'&&i===0&&state.recolor&&state.recolorApplied){const tinted=document.createElement('canvas');tinted.width=source.width;tinted.height=source.height;const tc=tinted.getContext('2d');tc.drawImage(source,0,0);tc.globalCompositeOperation='source-in';tc.fillStyle=state.color;tc.fillRect(0,0,tinted.width,tinted.height);source=tinted;}cx.drawImage(source,b.x,b.y,b.width,b.height);});
 cache[side]={key,primary,canvas:c,plan};return c;
}
function mount(side,anchor){const panel=document.createElement('section');panel.className='multiLogoPanel';panel.id=side+'MultiLogos';panel.hidden=true;
 const addButton=document.createElement('button');addButton.type='button';addButton.className='outline';addButton.textContent='+ Logo dosyası ekle';
 const input=document.createElement('input');input.type='file';input.accept='image/png,image/jpeg,image/webp,image/svg+xml';input.hidden=true;
 const hint=document.createElement('p');hint.className='hint';hint.hidden=true;hint.textContent='Ana logo solda kalır. Ek logolar yan yana dengelenir; bir yüzde en fazla 4. Şeffaf veya düz açık zeminli logo kullanın. Birleşik görsel tek logo grubu sayılır.';
 const error=document.createElement('p');error.className='multiLogoError';error.setAttribute('role','status');error.hidden=true;
 const rows=document.createElement('div');rows.className='multiLogoList';panel.append(addButton,input,hint,error,rows);anchor.after(panel);
 const p=panels[side]={panel,add:addButton,input,hint,error,rows,key:null,replace:null};addButton.onclick=()=>{p.replace=null;input.click();};input.onchange=async()=>{const file=input.files[0],id=p.replace;input.value='';p.replace=null;if(file)try{await add(side,file,id?{id,opticalScale:list(side).find(a=>a.id===id)?.opticalScale||1}:{});}catch(e){error.textContent=e.message;error.hidden=false;}};
}
root.MultiLogo={list,has,pending,fingerprint,issue,add,reset:side=>{reset(side);changed(side);},cancelPending:()=>{for(const side of ['front','rear'])model.cancelPending(side);changed('front');},palettes,snapshot,primaryFront:preparePrimary,frontComposite:()=>list('front').some(a=>a.status==='ready'),rearImage:()=>compose('rear',rearSponsorImage),sync};
mount('front',$('simpleTools'));mount('rear',$('removeRearSponsor'));
prepareLogo=function(){return compose('front',preparePrimary());};
const oldRefresh=refresh;refresh=function(){const result=oldRefresh();sync();return result;};
const oldSyncRearFields=syncRearFields;syncRearFields=function(){const result=oldSyncRearFields();sync();return result;};
const oldFingerprint=designFingerprint;designFingerprint=function(){const base=oldFingerprint();return has('front')?JSON.stringify([base,fingerprint('front')]):base;};
const oldRearSnapshot=rearQuoteSnapshot;rearQuoteSnapshot=function(){const base=oldRearSnapshot();return base&&has('rear')?{...base,extraLogos:fingerprint('rear')}:base;};
// Preserve the core preview-only approval contract; extra-logo failures still block.
const oldIssue=designIssue;designIssue=function(...args){return oldIssue.apply(this,args)||(!isUnprinted()&&!!issue('front'));};
const oldShowIssue=showDesignIssue;showDesignIssue=function(){if(issue('front')){status(issue('front'));panels.front.panel.scrollIntoView({block:'nearest'});return;}return oldShowIssue();};
const oldRearValidation=rearValidationError;rearValidationError=function(){return oldRearValidation()||issue('rear');};
const oldRearReady=rearQuoteReady;rearQuoteReady=function(){return !issue('rear')&&oldRearReady();};
const oldClearRear=clearRearContent;clearRearContent=function(){reset('rear');return oldClearRear();};
const oldReset=resetDesign;resetDesign=function(){const saved={front:list('front'),rear:list('rear'),rearPrimary:rearContent.sponsorHash};reset('front');reset('rear');const result=oldReset();if(history.length)history[history.length-1].multiLogoHistory=saved;return result;};$('reset').onclick=resetDesign;
for(const [id,side] of [['remove','front'],['removeRearSponsor','rear']]){const old=$(id).onclick;$(id).onclick=function(...args){const result=old.apply(this,args);changed(side);return result;};}
// History retains immutable source references, not mutable live array aliases.
function markMultiLogoHistory(){state.multiLogoHistory={front:list('front'),rear:list('rear'),rearPrimary:rearContent.sponsorHash};}
const oldRemember=remember;remember=function(){markMultiLogoHistory();return oldRemember();};
if(typeof snapshotState==='function'){const oldSnapshot=snapshotState;snapshotState=function(){markMultiLogoHistory();return oldSnapshot();};}
// Geri al ve Yinele aynı sarmalayıcıyı kullanır; ek logoların o anki listesi sıfırlamadan önce alınır ki yinelenebilsin.
function wrapHistoryButton(id,stack){const old=$(id).onclick;$(id).onclick=async function(event){const list=stack();if(!list.length)return;const target=list[list.length-1],saved=target.multiLogoHistory,current=typeof snapshotState==='function'?snapshotState():(markMultiLogoHistory(),{...state});reset('front');reset('rear');const result=await old.call(this,event,current);if(state===target&&saved){model.restore('front',saved.front);if(saved.rearPrimary===rearContent.sponsorHash)model.restore('rear',saved.rear);changed('front');}sync();return result;};}
wrapHistoryButton('undo',()=>history);if($('redo'))wrapHistoryButton('redo',()=>future);
sync();
})(globalThis);
;
/* Customer-created front text is a real, source-bound printed artwork, not an upload or AI logo service. */
(function(root){'use strict';
let generation=0,timer=null,materialCache=null,renderKey='',busy=false;
const verified=new Map();
const measureCanvas=document.createElement('canvas'),measureContext=measureCanvas.getContext('2d');
const measure=(value,font)=>{measureContext.font=font;return measureContext.measureText(value).width;};
const getDescriptor=()=>state.textDesign||null;
const active=()=>!isUnprinted()&&!!getDescriptor();
const contrastError=()=>CombinedInks.selectTextInk([TextDesign.INK],state.bg).ok?'':'Yazının okunması için beyaz veya açık bir ambalaj rengi seçin.';
const contrastIssue=()=>active()?contrastError():'';
const safety=value=>{const result=root.HijyenContentSafety?.assess({fields:{frontText:value}});return result?.state==='blocked'?root.HijyenContentSafety.message(result,'preview'):'';};
const currentPlan=d=>TextDesign.layout(d,ProductGeometry.area(d.productId),measure);
const make=(tag,id,text)=>{const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;return n;};
const start=make('button','textDesignStart','Adımı yazıyla tasarla');start.type='button';start.className='outline';document.querySelector('.simplePrimary').append(start);
const edit=make('button','textDesignEdit','Yazıyı veya görünümü değiştir');edit.type='button';edit.className='outline';edit.hidden=true;$('simpleTools').prepend(edit);
const panel=make('section','textDesignPanel');panel.hidden=true;panel.setAttribute('aria-labelledby','textDesignTitle');
const title=make('h2','textDesignTitle','Sadece yazı yaz'),group=make('div','textDesignInputGroup'),label=make('label','','Ürünün üzerine ne yazalım?');label.htmlFor='textDesignInput';
const input=make('input','textDesignInput');input.type='text';input.maxLength=TextDesign.MAX_TEXT;input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-describedby','textDesignMessage');
const message=make('p','textDesignMessage');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
const choices=make('div','textDesignChoices');choices.setAttribute('aria-label','Yazınızla üç ürün görünümü');
const cards=TextDesign.STYLES.map(style=>{const card=make('article');card.className='textDesignCard';const h=make('h3','',style.label),c=make('canvas');c.width=640;c.height=340;c.setAttribute('aria-label',style.label+' ürün önizlemesi');const hint=make('p'),button=make('button','textDesignChoose-'+style.id,'Bu görünümle devam et');button.type='button';button.className='primary';button.onclick=()=>choose(style.id);card.append(h,c,hint,button);choices.append(card);return{style,card,canvas:c,hint,button};});
const cancel=make('button','textDesignCancel','Vazgeç');cancel.type='button';cancel.className='textButton';group.append(label,input);panel.append(title,group,message,choices,cancel);$('design').querySelector('.workspace').before(panel);
const contrastNotice=make('section','textDesignContrast');contrastNotice.className='notice light';contrastNotice.hidden=true;contrastNotice.setAttribute('role','alert');const contrastMessage=make('p','','Yazının okunması için beyaz veya açık bir ambalaj rengi seçin.'),whiteBackground=make('button','textDesignWhiteBackground','Beyaz zemin kullan');whiteBackground.type='button';whiteBackground.className='outline';whiteBackground.onclick=()=>{chooseBackground('#ffffff');renderKey='';sync();render();};contrastNotice.append(contrastMessage,whiteBackground);panel.before(contrastNotice);
function say(text){if(message.textContent!==text)message.textContent=text;}
function cancelPending(){generation++;clearTimeout(timer);timer=null;busy=false;}
function blankMaterial(){
 if(!packageImage||state.productAssetPending||state.productAssetFailure)return null;
 const key=[root.selectedProductId,state.bg,packageImage.src].join('|');if(materialCache?.key===key)return materialCache.canvas;
 const c=document.createElement('canvas');c.width=640;c.height=340;const x=c.getContext('2d');x.scale(.4,.4);const id=root.selectedProductId||'BM12',f=ProductGeometry.frame(id);
 if(ProductGeometry.isStandardRulo(id)){
  const px=100,py=107,pw=1400,ph=636;x.save();x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+65,py+20,px+140,py+62);x.bezierCurveTo(px+290,py+53,px+550,py+70,px+700,py+68);x.bezierCurveTo(px+900,py+78,px+1120,py+59,px+1260,py+62);x.quadraticCurveTo(px+1330,py+20,px+pw,py);x.lineTo(px+pw,py+ph);x.quadraticCurveTo(px+1330,py+ph-20,px+1260,py+ph-52);x.bezierCurveTo(px+1100,py+ph-45,px+900,py+ph-53,px+700,py+ph-48);x.bezierCurveTo(px+500,py+ph-55,px+280,py+ph-42,px+140,py+ph-52);x.quadraticCurveTo(px+70,py+ph-18,px,py+ph);x.closePath();x.clip();x.drawImage(packageImage,68,88,1720,684,px,py,pw,ph);x.restore();
 }else{x.save();ProductGeometry.clip(x,id,'front',f.width,f.height,f.x,f.y);const crop=ProductGeometry.get(id).sourceRect;if(crop)x.drawImage(packageImage,crop.x,crop.y,crop.width,crop.height,f.x,f.y,f.width,f.height);else x.drawImage(packageImage,f.x,f.y,f.width,f.height);x.restore();}
 // Product material is cached, including optional tint; never per-key pixel work.
 if(state.bg.toLowerCase()!=='#ffffff'){const pixels=x.getImageData(0,0,640,340),rgb=[1,3,5].map(i=>parseInt(state.bg.slice(i,i+2),16));for(let i=0;i<pixels.data.length;i+=4){if(!pixels.data[i+3])continue;const lum=(pixels.data[i]+pixels.data[i+1]+pixels.data[i+2])/765,c=materialColor(rgb,lum);pixels.data[i]=c[0];pixels.data[i+1]=c[1];pixels.data[i+2]=c[2];}x.putImageData(pixels,0,0);}
 materialCache={key,canvas:c};return c;
}
function render(){
 clearTimeout(timer);timer=null;if(!active()||!state.textDesignEditing||panel.hidden)return;
 const d=getDescriptor(),material=blankMaterial(),key=JSON.stringify([d,materialCache?.key,!!material,busy]);if(key===renderKey)return;renderKey=key;
 const blocked=safety(d.text)||contrastIssue();let any=false;
 for(const card of cards){const value={...d,style:card.style.id},plan=currentPlan(value),c=card.canvas.getContext('2d');c.clearRect(0,0,640,340);if(material)c.drawImage(material,0,0);if(plan.ok&&material&&!blocked){c.save();c.scale(.4,.4);TextDesign.paint(c,plan);c.restore();any=true;}
  card.button.disabled=busy||!material||!plan.ok||!!blocked;const text=blocked?'Yazıyı kontrol edin.':!plan.ok?plan.error:currentProduct().label;if(card.hint.textContent!==text)card.hint.textContent=text;
 }
 say(blocked||(!d.text.trim()?'Yazıyı girin.':!any&&material?'Yazıyı biraz kısaltın.':!material?'Ürün görseli hazırlanıyor…':'Size uygun görünümü seçin.'));
}
function schedule(){clearTimeout(timer);timer=setTimeout(render,250);}
function sync(){
 const text=active(),editing=text&&state.textDesignEditing===true,visible=editing&&step===1&&!$('design').hidden;
 document.body.classList.toggle('textDesignEditing',editing);document.body.classList.toggle('textDesignSource',text);
 if(panel.hidden===visible)panel.hidden=!visible;
 const badContrast=!!contrastIssue()&&step===1&&!$('design').hidden;if(contrastNotice.hidden===badContrast)contrastNotice.hidden=!badContrast;
 const canStart=!isUnprinted()&&!state.logo&&!state.photoLayout&&!state.sourcePhoto&&!state.designProcessing&&!state.designBlocked&&!text&&!isDeclaredQuote();if(start.hidden===canStart)start.hidden=!canStart;
 if(edit.hidden!==!text)edit.hidden=!text;
 if(text&&!editing&&canReviewExtractedArtwork())approvalQuestion.textContent='Yazı ve görünüm doğru mu?';
 if(text&&!editing){$('previewCaption').textContent='Yazınızla hazırlanan ön yüz · Görsel önizleme';$('filename').textContent='Yazı tasarımı';$('simpleText').hidden=true;}
 if(visible){if(document.activeElement!==input&&input.value!==state.textDesign.text)input.value=state.textDesign.text;schedule();}
}
function clearArtworkForEdit(){
 cancelCurrentProcessing('text-edit');state.logoDesign=null;state.logoDesignEditing=false;state.processingResult=null;state.logo=null;state.photoLayout=null;state.sourcePhoto=null;state.sourceKind='text-created';state.removed=true;logoImg=null;photoImg=null;processedLogo=null;processedKey=null;lastUploadedFile=null;state.text='';state.textPending=false;state.textPlaced=false;state.recolorApplied=false;state.extractionApproximate=false;state.extractionSourceLimited=false;state.nativeContentReviewRequired=false;state.designProcessing=false;state.designBlocked=false;state.productReviewRequired=false;state.extractionApprovalRequired=false;state.quoteSource=TextDesign.METHOD;approvedDesignFingerprint=null;latest=null;printInkKey=null;
}
function begin(){
 if(isUnprinted())return false;const d=getDescriptor();if(!d&&(state.logo||state.photoLayout||state.designProcessing||state.designBlocked))return false;
 remember();clearArtworkForEdit();state.textDesign=d?TextDesign.descriptor(d.text,d.style,root.selectedProductId):TextDesign.descriptor('','simple',root.selectedProductId);state.textDesignEditing=true;
 go(1);refresh();sync();input.focus({preventScroll:true});root.HijyenLabResponsiveJourney?.reveal(panel);render();return true;
}
async function hash(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');}
async function commit(value,{quiet=false}={}){
 const d=TextDesign.validate(value),plan=currentPlan(d),blocked=safety(d.text)||contrastError();
 if(blocked||!plan.ok){state.textDesign=d;state.textDesignEditing=true;sync();render();say(blocked||plan.error);return true;}
 if(isUnprinted()||d.productId!==root.selectedProductId||state.productAssetPending||state.productAssetFailure||!packageImage)return false;
 clearArtworkForEdit();const ticket=++generation;state.textDesign=d;state.textDesignEditing=true;state.designProcessing=true;busy=true;renderKey='';render();
 const token=processingSession.begin({name:'Yazı tasarımı',provenance:'customer-entered-text',textDesign:d});processingContext={token,pending:null,produced:false};
 const current=()=>ticket===generation&&processingSession.isCurrent(token)&&!isUnprinted()&&root.selectedProductId===d.productId&&JSON.stringify(state.textDesign)===JSON.stringify(d);
 try{
  const layer=document.createElement('canvas');layer.width=Math.ceil(plan.width+plan.size);layer.height=Math.ceil(plan.height+plan.size);const c=layer.getContext('2d');TextDesign.paint(c,plan,layer.width/2,layer.height/2);
  const encoded=layer.toDataURL('image/png'),img=await loadImage(encoded);if(!current())return false;
  const verify=document.createElement('canvas');verify.width=img.width;verify.height=img.height;const vc=verify.getContext('2d',{willReadFrequently:true});vc.drawImage(img,0,0);const pixels=vc.getImageData(0,0,img.width,img.height).data,palette=TextDesign.palette(pixels,img.width,img.height);if(!palette)throw Error('Yazı görünümü doğrulanamadı. Yeniden deneyin.');
  const outputPixelSHA256=await hash(pixels);if(!current())return false;
  const sourceBytes=new TextEncoder().encode(JSON.stringify(d)+'\n'+encoded),sha256=await hash(sourceBytes);if(!current())return false;
  const source={name:'Yazı tasarımı',mime:'image/png',byteLength:sourceBytes.byteLength,sha256,provenance:'customer-entered-text',identityBasis:'locally-created-text-and-raster-bytes',textDesign:d};processingSession.setSource(token,source);processingSession.decoded(token,{width:img.width,height:img.height,coordinateFrame:'browser-decoded'});
  const box=[0,0,img.width,img.height],textArtwork={descriptor:d,outputPixelSHA256,palette,width:img.width,height:img.height,renderedPixelsVerified:true};
  const record=processingSession.commit(token,{method:TextDesign.METHOD,methodVersion:TextDesign.VERSION,box,sourceCoordinates:'browser-decoded',coordinateStatus:'recorded',candidates:[],preservedRegions:[{box,reason:'Complete customer-entered text raster, locally created without uploaded source.'}],excludedRegions:[],maskBasis:'Locally drawn text alpha; no extraction or source reconstruction.',transformOrder:['exact-customer-text','system-font-layout','local-transparent-raster','verified-PNG-decode','readable-print-area-fit'],limitations:['System fonts can vary by device; current rendered preview is the approval basis.','Visual preview only, not a print-ready master or physical separation approval.'],textArtwork});
  if(!record||!current())return false;
  state.logo=encoded;logoImg=img;state.removed=false;state.logoName='Yazı tasarımı';state.sourceKind='text-created';state.quoteSource=TextDesign.METHOD;state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255],maskAllowed:false};state.removeWhite=false;state.recolor=false;state.recolorApplied=false;state.extractionApproximate=false;state.extractionSourceLimited=false;state.screenSelectionRequired=false;state.nativeContentReviewRequired=false;state.textDesignEditing=false;state.textDesign=d;state.processingResult=record;state.extractionApprovalRequired=true;state.designProcessing=false;state.designBlocked=false;state.productReviewRequired=false;state.rotation=0;state.size=100;state.text='';state.textPending=false;state.textPlaced=false;processedLogo=null;processedKey=null;
  const prepared=prepareLogo(),measurement=visibleLogoMeasurement(prepared).measured,base=VisibleArtwork.plan(measurement,currentPrintArea());if(!base)throw Error('Yazı görünümü boş.');state.size=100/base.scale;
  // Preserve the exact layout used by the cards, including real glyph ascenders/descenders.
  const original=VisibleArtwork.measure(pixels,img.width,img.height).bounds;state.x=plan.x+(original.left+original.right)/2-img.width/2;state.y=plan.y+(original.top+original.bottom)/2-img.height/2;
  verified.set(sha256,{encoded,sha256,outputPixelSHA256,palette,descriptor:JSON.stringify(d),width:img.width,height:img.height});if(verified.size>35)verified.delete(verified.keys().next().value);
  processingContext.produced=true;processingContext.pending=null;syncProcessingDesign();latest=null;printInkKey=null;invalidateQuote();busy=false;renderKey='';refresh();syncProductReview();sync();if(!quiet){go(1);status('Yazınızı ön yüzde kontrol edin; onayınızdan sonra arka yüze geçebilirsiniz.');}return true;
 }catch(error){if(current()){processingSession.fail(token,error.message);state.processingResult=null;state.designProcessing=false;state.textDesignEditing=true;state.logo=null;logoImg=null;state.removed=true;status(error.message||'Yazı görünümü hazırlanamadı.');say(error.message||'Yazı görünümü hazırlanamadı.');}return false;}
 finally{if(ticket===generation){busy=false;state.designProcessing=false;sync();}}
}
async function choose(style){if(!active()||busy)return;const d=TextDesign.descriptor(input.value,style,root.selectedProductId);state.textDesign=d;await commit(d);}
async function restore(value){const d=TextDesign.validate(value);cancelPending();clearArtworkForEdit();state.textDesign=d;state.textDesignEditing=true;go(1);sync();return commit(d,{quiet:true});}
function paletteEstimate(previewOnly=false){
 if(!active()||state.textDesignEditing||state.recolorApplied||!logoImg||!currentVisualArtworkReady(previewOnly)||(!previewOnly&&(state.extractionApprovalRequired||!processingSession.isApproved(designFingerprint()))))return null;
 const record=state.processingResult,bound=verified.get(record?.source?.sha256),live=processingSession.getState(),art=record?.textArtwork;
 if(!bound||bound.encoded!==state.logo||logoImg.src!==state.logo||record?.method!==TextDesign.METHOD||live.result?.method!==TextDesign.METHOD||record.source?.provenance!=='customer-entered-text'||record.source?.identityBasis!=='locally-created-text-and-raster-bytes'||bound.sha256!==record.source?.sha256||bound.sha256!==live.source?.sha256||bound.outputPixelSHA256!==art?.outputPixelSHA256||bound.descriptor!==JSON.stringify(state.textDesign)||bound.descriptor!==JSON.stringify(art?.descriptor)||bound.descriptor!==JSON.stringify(record.source.textDesign)||bound.descriptor!==JSON.stringify(live.source?.textDesign)||state.textDesign.productId!==root.selectedProductId||art.width!==logoImg.width||art.height!==logoImg.height)return null;
 return {count:bound.palette.length,colors:[...bound.palette],inkIdentity:'verified-rendered-flat-palette',uncertain:false,method:'verified-customer-text-artwork',contentEvidence:{content:'flat-colors',basis:'locally-created-and-rendered-text',physicalInksConfirmed:false},reason:'Ön yüzde yazınızdan oluşturulan doğrulanmış düz renkli önizleme; fiziksel baskı ayrımı değildir.'};
}
const beforeCancel=cancelCurrentProcessing;cancelCurrentProcessing=function(...args){cancelPending();return beforeCancel.apply(this,args);};
const beforeRoute=routeUploadedFile;routeUploadedFile=async function(file,...args){if(file&&!isUnprinted()){cancelPending();state.textDesign=null;state.textDesignEditing=false;sync();}return beforeRoute.call(this,file,...args);};
const beforeProduct=selectProduct;selectProduct=async function(id){const d=getDescriptor(),wasEditing=state.textDesignEditing===true;if(d)cancelPending();const ticket=generation;await beforeProduct(id);if(!d||ticket!==generation||isUnprinted()||id!==root.selectedProductId||state.productAssetPending||state.productAssetFailure||getDescriptor()!==d)return;state.textDesign=TextDesign.descriptor(d.text,d.style,id);state.textDesignEditing=true;if(wasEditing){clearArtworkForEdit();sync();renderKey='';render();}else await commit(state.textDesign,{quiet:true});};
const beforeOpenPanel=openSimplePanel;openSimplePanel=function(index){if(active()&&(index===0||index===2))return begin();return beforeOpenPanel(index);};
const beforeIssue=designIssue;designIssue=function(...args){return beforeIssue.apply(this,args)||(active()&&(state.textDesignEditing||state.textDesign.productId!==root.selectedProductId||!!contrastIssue()));};
const beforeShowIssue=showDesignIssue;showDesignIssue=function(){if(contrastIssue()){invalidateQuote();status(contrastIssue());sync();root.HijyenLabResponsiveJourney?.reveal(contrastNotice);return;}if(active()&&state.textDesignEditing){sync();render();input.focus({preventScroll:true});root.HijyenLabResponsiveJourney?.reveal(panel);return;}return beforeShowIssue();};
const beforeSync=syncSimpleUI;syncSimpleUI=function(){const r=beforeSync.apply(this,arguments);sync();return r;};
start.onclick=begin;edit.onclick=begin;cancel.onclick=()=>{resetDesign();go(1);sync();};
input.addEventListener('input',()=>{if(!active())return;if(state.designProcessing)cancelCurrentProcessing('text-edit');else cancelPending();state.textDesign=TextDesign.descriptor(input.value,state.textDesign.style,root.selectedProductId);state.textDesignEditing=true;approvedDesignFingerprint=null;latest=null;invalidateQuote();renderKey='';schedule();});
input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();render();cards.find(card=>!card.button.disabled)?.button.focus();}});
root.addEventListener('hijyenlab:print-mode-change',async()=>{cancelPending();const d=getDescriptor();if(!isUnprinted()&&d&&d.productId!==root.selectedProductId){state.textDesign=TextDesign.descriptor(d.text,d.style,root.selectedProductId);state.textDesignEditing=true;await commit(state.textDesign,{quiet:true});}sync();});
baseImage.addEventListener?.('load',()=>{materialCache=null;renderKey='';if(active())schedule();});
root.HijyenLabTextDesignUI=Object.freeze({begin,restore,cancelPending,paletteEstimate,contrastIssue,sync,commit});
new MutationObserver(()=>{sync();}).observe($('design'),{attributes:true,attributeFilter:['hidden']});
sync();
})(globalThis);
;
/* Local shape-based logo ideas: source-bound previews, not an AI service or unique-brand guarantee. */
(function(root){'use strict';
let generation=0,timer=null,materialCache=null,renderKey='',busy=false,showIdeas=false,parked=null,selectedBackup=null,resumeParked=false,formError='';
const batchHistory=[];
const verified=new Map(),layers=new Map();
const measureCanvas=document.createElement('canvas'),measureContext=measureCanvas.getContext('2d');
const measure=(value,font)=>{measureContext.font=font;return measureContext.measureText(value).width;};
const getDescriptor=()=>state.logoDesign||null;
const active=()=>!isUnprinted()&&!!getDescriptor();
const contrastError=(d=getDescriptor())=>!d||LogoDesign.colorsFor(d).every(color=>CombinedInks.selectTextInk([color],state.bg).ok)?'':'Bu renkler zeminde yeterince okunmuyor. Rengi veya ambalaj zeminini değiştirebilirsiniz.';
const contrastIssue=()=>active()?contrastError():'';
const safety=value=>{const result=root.HijyenContentSafety?.assess({fields:{frontText:typeof value==='string'?value:value.name,designWish:typeof value==='string'?'':value.wish}});return result?.state==='blocked'?root.HijyenContentSafety.message(result,'preview'):'';};
const currentPlan=d=>LogoDesign.layout(d,ProductGeometry.area(d.productId),measure);
const make=(tag,id,text)=>{const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;return n;};
const start=make('button','logoDesignStart','Logo fikirleri göster');start.type='button';start.className='outline';document.querySelector('.simplePrimary').append(start);
const edit=make('button','logoDesignEdit','İsmi veya görünümü değiştir');edit.type='button';edit.className='outline';edit.hidden=true;$('simpleTools').prepend(edit);
const panel=make('section','logoDesignPanel');panel.hidden=true;panel.setAttribute('aria-labelledby','logoDesignTitle');
const title=make('h2','logoDesignTitle','İsminizle başlayalım');title.tabIndex=-1;
const group=make('div','logoDesignInputGroup'),label=make('label','','Ambalaja hangi isim yazılsın?');label.htmlFor='logoDesignInput';
const input=make('input','logoDesignInput');input.type='text';input.maxLength=LogoDesign.MAX_TEXT;input.autocomplete='off';input.spellcheck=false;input.placeholder='İşletme adı, adınız veya birkaç harf';input.setAttribute('aria-describedby','logoDesignMessage');
const optional=make('details','logoDesignOptional'),optionalTitle=make('summary','','İsterseniz yön verin');optional.append(optionalTitle);
const sectorLabel=make('label','','Ne iş yapıyorsunuz?'),sector=make('select','logoDesignSector');sectorLabel.htmlFor=sector.id;
for(const item of LogoDesign.SECTORS){const option=make('option','',item.label);option.value=item.id;sector.append(option);}optional.append(sectorLabel,sector);
const colorGroup=make('fieldset','logoDesignColors'),colorTitle=make('legend','','Renk tercihiniz var mı?');colorGroup.append(colorTitle);
const autoColor=make('button','logoDesignAutoColor','Siz önerin');autoColor.type='button';autoColor.className='outline';autoColor.setAttribute('aria-pressed','true');colorGroup.append(autoColor);
const colorButtons=LogoDesign.COLORS.map(item=>{const button=make('button','','');button.type='button';button.className='logoColorChoice';button.setAttribute('aria-pressed','false');const swatch=make('span');swatch.className='logoColorSwatch';swatch.style.backgroundColor=item.value;swatch.setAttribute('aria-hidden','true');button.append(swatch,make('span','',item.label));colorGroup.append(button);return{button,value:item.value};});
const colorHelp=make('p','','Bir veya iki renk seçebilirsiniz.');colorHelp.className='hint';colorGroup.append(colorHelp);optional.append(colorGroup);
const wishLabel=make('label','','Kısaca istediğiniz bir şey var mı?'),wish=make('input','logoDesignWish');wishLabel.htmlFor=wish.id;wish.type='text';wish.maxLength=LogoDesign.MAX_WISH;wish.placeholder='Örneğin: dondurma, çiçek veya sade';
const wishNote=make('p','','Hazır şekiller arasından öneririz; her isteğe özel çizim yapılmaz.');wishNote.className='hint';optional.append(wishLabel,wish,wishNote);
const show=make('button','logoDesignShow','Önerileri göster');show.type='button';show.className='primary';
const message=make('p','logoDesignMessage');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
const choices=make('div','logoDesignChoices');choices.hidden=true;choices.setAttribute('aria-label','Ambalajınız için üç görünüm');
const cards=LogoDesign.STYLES.map((style,index)=>{const card=make('article');card.className='logoDesignCard';const h=make('h3','',String(index+1)+'. görünüm'),c=make('canvas');c.width=640;c.height=340;c.setAttribute('role','img');c.setAttribute('aria-label',style.label+' ambalaj önizlemesi');const hint=make('p'),button=make('button','logoDesignChoose-'+style.id,'Bunu beğendim');button.type='button';button.className='primary';button.onclick=()=>choose(style.id);card.append(h,c,hint,button);choices.append(card);return{style,card,canvas:c,hint,button};});
const actions=make('div','logoDesignActions'),previous=make('button','logoDesignPrevious','Önceki fikirler'),more=make('button','logoDesignMore','Başka fikirler göster');for(const b of [previous,more]){b.type='button';b.className='outline';actions.append(b);}actions.hidden=true;
const disclaimer=make('p','logoDesignDisclaimer','Hazır şekillerle hazırlanan fikirlerdir; baskıya hazır veya size özel tescilli logo değildir.');disclaimer.className='hint';
const cancel=make('button','logoDesignCancel','Başa dön · bilgilerim kalsın');cancel.type='button';cancel.className='textButton';group.append(label,input);panel.append(title,group,optional,show,message,choices,actions,disclaimer,cancel);$('design').querySelector('.workspace').before(panel);
const contrastNotice=make('section','logoDesignContrast');contrastNotice.className='notice light';contrastNotice.hidden=true;contrastNotice.setAttribute('role','alert');const contrastMessage=make('p','','Seçili renkler bu zeminde yeterince okunmuyor.'),whiteBackground=make('button','logoDesignWhiteBackground','Beyaz zemin kullan');whiteBackground.type='button';whiteBackground.className='outline';whiteBackground.onclick=()=>{chooseBackground('#ffffff');renderKey='';sync();render();};contrastNotice.append(contrastMessage,whiteBackground);panel.before(contrastNotice);
function updateFields(d){wishNote.textContent=LogoDesign.wishHint(d).message||'Hazır şekiller arasından öneririz; her isteğe özel çizim yapılmaz.';if(document.activeElement!==input)input.value=d.name;if(document.activeElement!==wish)wish.value=d.wish;sector.value=d.sector;autoColor.setAttribute('aria-pressed',String(!d.colors.length));for(const item of colorButtons)item.button.setAttribute('aria-pressed',String(d.colors.includes(item.value)));}
function fromFields(patch={}){return LogoDesign.descriptor({...getDescriptor(),name:input.value,sector:sector.value,wish:wish.value,productId:root.selectedProductId,...patch});}
function change(patch={}){if(!active())return;let next;try{next=fromFields(patch);formError='';}catch{formError='İsmi ve kısa isteğinizi düz metinle yazın.';cancelPending();state.logoDesignEditing=true;approvedDesignFingerprint=null;invalidateQuote();renderKey='';render();return false;}if(state.designProcessing)cancelCurrentProcessing('logo-edit');else cancelPending();state.logoDesign=next;state.logoDesignEditing=true;approvedDesignFingerprint=null;latest=null;invalidateQuote();renderKey='';updateFields(state.logoDesign);schedule();}
function rasterFor(d,plan){const key=JSON.stringify([d,plan.width,plan.height,plan.font]);if(layers.has(key))return layers.get(key);const layer=LogoDesign.raster(plan,(width,height)=>{const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;return canvas;});layers.set(key,layer);if(layers.size>12){const oldest=layers.keys().next().value;const old=layers.get(oldest);layers.delete(oldest);old.width=old.height=1;}return layer;}
function say(text){if(message.textContent!==text)message.textContent=text;}
function cancelPending(){generation++;clearTimeout(timer);timer=null;busy=false;}
function blankMaterial(){
 if(!packageImage||state.productAssetPending||state.productAssetFailure)return null;
 const key=[root.selectedProductId,state.bg,packageImage.src].join('|');if(materialCache?.key===key)return materialCache.canvas;
 const c=document.createElement('canvas');c.width=640;c.height=340;const x=c.getContext('2d');x.scale(.4,.4);const id=root.selectedProductId||'BM12',f=ProductGeometry.frame(id);
 if(ProductGeometry.isStandardRulo(id)){
  const px=100,py=107,pw=1400,ph=636;x.save();x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+65,py+20,px+140,py+62);x.bezierCurveTo(px+290,py+53,px+550,py+70,px+700,py+68);x.bezierCurveTo(px+900,py+78,px+1120,py+59,px+1260,py+62);x.quadraticCurveTo(px+1330,py+20,px+pw,py);x.lineTo(px+pw,py+ph);x.quadraticCurveTo(px+1330,py+ph-20,px+1260,py+ph-52);x.bezierCurveTo(px+1100,py+ph-45,px+900,py+ph-53,px+700,py+ph-48);x.bezierCurveTo(px+500,py+ph-55,px+280,py+ph-42,px+140,py+ph-52);x.quadraticCurveTo(px+70,py+ph-18,px,py+ph);x.closePath();x.clip();x.drawImage(packageImage,68,88,1720,684,px,py,pw,ph);x.restore();
 }else{x.save();ProductGeometry.clip(x,id,'front',f.width,f.height,f.x,f.y);const crop=ProductGeometry.get(id).sourceRect;if(crop)x.drawImage(packageImage,crop.x,crop.y,crop.width,crop.height,f.x,f.y,f.width,f.height);else x.drawImage(packageImage,f.x,f.y,f.width,f.height);x.restore();}
 // Product material is cached, including optional tint; never per-key pixel work.
 if(state.bg.toLowerCase()!=='#ffffff'){const pixels=x.getImageData(0,0,640,340),rgb=[1,3,5].map(i=>parseInt(state.bg.slice(i,i+2),16));for(let i=0;i<pixels.data.length;i+=4){if(!pixels.data[i+3])continue;const lum=(pixels.data[i]+pixels.data[i+1]+pixels.data[i+2])/765,c=materialColor(rgb,lum);pixels.data[i]=c[0];pixels.data[i+1]=c[1];pixels.data[i+2]=c[2];}x.putImageData(pixels,0,0);}
 materialCache={key,canvas:c};return c;
}
function render(){
 clearTimeout(timer);timer=null;if(!active()||!state.logoDesignEditing||panel.hidden)return;
 const d=getDescriptor(),material=blankMaterial(),key=JSON.stringify([d,materialCache?.key,!!material,busy]);if(key===renderKey)return;renderKey=key;
 const blocked=formError||safety(d)||contrastIssue();let any=false,renderFailure='';choices.hidden=!showIdeas;actions.hidden=!showIdeas;previous.disabled=!batchHistory.length||busy;more.disabled=busy||d.variation>=2;more.textContent=d.variation>=2?'Tüm fikirleri gördünüz':'Başka fikirler göster';show.disabled=busy||!d.name.trim();show.hidden=showIdeas;input.setAttribute('aria-invalid',String(!!blocked));
 for(const card of cards){const value={...d,style:card.style.id},plan=currentPlan(value),c=card.canvas.getContext('2d');c.clearRect(0,0,640,340);if(material)c.drawImage(material,0,0);let rendered=false;if(plan.ok&&material&&!blocked){try{const layer=rasterFor(value,plan);c.save();c.scale(.4,.4);c.drawImage(layer,plan.x-layer.width/2,plan.y-layer.height/2);c.restore();any=true;rendered=true;}catch{renderFailure='Görünüm hazırlanamadı. Başka bir seçenek deneyin.';}}
  card.button.disabled=busy||!material||!plan.ok||!!blocked||!rendered;const text=blocked?'Renkleri ve ismi kontrol edin.':!plan.ok?plan.error:!rendered&&material?renderFailure:currentProduct().label+' · '+card.style.label;if(card.hint.textContent!==text)card.hint.textContent=text;
 }
 say(blocked||(!any&&renderFailure)||(!d.name.trim()?'Yalnız isminizi yazmanız yeterli.':!any&&material?'Bu isim alana sığmıyor. Biraz kısaltabilir misiniz?':!material?'Ürün görseli hazırlanıyor…':showIdeas?'Hangisini beğendiniz?':'Hazırsanız önerileri görelim.'));
}
function schedule(){clearTimeout(timer);timer=setTimeout(render,250);}
function sync(){
 const text=active(),editing=text&&state.logoDesignEditing===true,visible=editing&&step===1&&!$('design').hidden;
 document.body.classList.toggle('logoDesignEditing',editing);document.body.classList.toggle('logoDesignSource',text);
 if(panel.hidden===visible)panel.hidden=!visible;
 const badContrast=!!contrastIssue()&&step===1&&!$('design').hidden;if(contrastNotice.hidden===badContrast)contrastNotice.hidden=!badContrast;
 const canStart=!isUnprinted()&&!state.logo&&!state.photoLayout&&!state.sourcePhoto&&!state.designProcessing&&!state.designBlocked&&!text&&!state.textDesign&&!isDeclaredQuote();if(start.hidden===canStart)start.hidden=!canStart;
 if(edit.hidden!==!text)edit.hidden=!text;
 if(text&&!editing&&canReviewExtractedArtwork())approvalQuestion.textContent='İsim doğru mu, bu görünümü beğendiniz mi?';
 if(text&&!editing){$('previewCaption').textContent='Hazır şekillerle hazırlanan ön yüz · Görsel önizleme';$('filename').textContent='Logo önerisi';$('simpleText').hidden=true;}
 if(visible){updateFields(state.logoDesign);schedule();}
}
function clearArtworkForEdit(){
 cancelCurrentProcessing('logo-edit');state.textDesign=null;state.textDesignEditing=false;state.processingResult=null;state.logo=null;state.photoLayout=null;state.sourcePhoto=null;state.sourceKind='logo-created';state.removed=true;logoImg=null;photoImg=null;processedLogo=null;processedKey=null;lastUploadedFile=null;state.text='';state.textPending=false;state.textPlaced=false;state.recolorApplied=false;state.extractionApproximate=false;state.extractionSourceLimited=false;state.nativeContentReviewRequired=false;state.designProcessing=false;state.designBlocked=false;state.productReviewRequired=false;state.extractionApprovalRequired=false;state.quoteSource=LogoDesign.METHOD;approvedDesignFingerprint=null;latest=null;printInkKey=null;
}
function begin(){
 if(isUnprinted())return false;const d=getDescriptor();if(!d&&(state.logo||state.photoLayout||state.designProcessing||state.designBlocked||state.textDesign))return false;
 formError='';if(d&&!state.logoDesignEditing&&state.logo)selectedBackup=d;remember();clearArtworkForEdit();state.logoDesign=LogoDesign.descriptor({...((resumeParked&&parked)||d||parked||{name:''}),productId:root.selectedProductId});resumeParked=false;state.logoDesignEditing=true;showIdeas=!!state.logoDesign.name.trim();updateFields(state.logoDesign);
 go(1);refresh();sync();input.focus({preventScroll:true});root.HijyenLabResponsiveJourney?.reveal(panel);render();return true;
}
async function hash(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');}
async function commit(value,{quiet=false}={}){
 formError='';const d=LogoDesign.validate(value),plan=currentPlan(d),blocked=safety(d)||contrastError(d);
 if(blocked||!plan.ok){state.logoDesign=d;state.logoDesignEditing=true;sync();render();say(blocked||plan.error);return true;}
 if(isUnprinted()||d.productId!==root.selectedProductId||state.productAssetPending||state.productAssetFailure||!packageImage)return false;
 clearArtworkForEdit();const ticket=++generation;state.logoDesign=d;state.logoDesignEditing=true;state.designProcessing=true;busy=true;renderKey='';render();
 const token=processingSession.begin({name:'Logo önerisi',provenance:'customer-created-logo',logoDesign:d});processingContext={token,pending:null,produced:false};
 const current=()=>ticket===generation&&processingSession.isCurrent(token)&&!isUnprinted()&&root.selectedProductId===d.productId&&JSON.stringify(state.logoDesign)===JSON.stringify(d);
 try{
  const layer=rasterFor(d,plan);
  const encoded=layer.toDataURL('image/png'),img=await loadImage(encoded);if(!current())return false;
  const verify=document.createElement('canvas');verify.width=img.width;verify.height=img.height;const vc=verify.getContext('2d',{willReadFrequently:true});vc.drawImage(img,0,0);const pixels=vc.getImageData(0,0,img.width,img.height).data,palette=LogoDesign.palette(pixels,img.width,img.height,LogoDesign.colorsFor(d));if(!palette)throw Error('Logo görünümü doğrulanamadı. Yeniden deneyin.');
  const outputPixelSHA256=await hash(pixels);if(!current())return false;
  const sourceBytes=new TextEncoder().encode(JSON.stringify(d)+'\n'+encoded),sha256=await hash(sourceBytes);if(!current())return false;
  const source={name:'Logo önerisi',mime:'image/png',byteLength:sourceBytes.byteLength,sha256,provenance:'customer-created-logo',identityBasis:'locally-created-logo-and-raster-bytes',logoDesign:d};processingSession.setSource(token,source);processingSession.decoded(token,{width:img.width,height:img.height,coordinateFrame:'browser-decoded'});
  const box=[0,0,img.width,img.height],logoArtwork={descriptor:d,outputPixelSHA256,palette,width:img.width,height:img.height,renderedPixelsVerified:true};
  const record=processingSession.commit(token,{method:LogoDesign.METHOD,methodVersion:LogoDesign.VERSION,box,sourceCoordinates:'browser-decoded',coordinateStatus:'recorded',candidates:[],preservedRegions:[{box,reason:'Complete locally composed name and original geometric symbol raster; not uploaded or AI generated.'}],excludedRegions:[],maskBasis:'Locally drawn name and shape alpha; no extraction or source reconstruction.',transformOrder:['exact-customer-name','local-shape-composition','one-or-two-flat-colors','separate-ink-alpha-masks','exact-ink-raster-materialization','local-transparent-raster','verified-PNG-decode','readable-print-area-fit'],limitations:['System fonts can vary by device; current rendered preview is the approval basis.','Visual preview only, not a print-ready master or physical separation approval.'],logoArtwork});
  if(!record||!current())return false;
  state.logo=encoded;logoImg=img;state.removed=false;state.logoName='Logo önerisi';state.sourceKind='logo-created';state.quoteSource=LogoDesign.METHOD;state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255],maskAllowed:false};state.removeWhite=false;state.recolor=false;state.recolorApplied=false;state.extractionApproximate=false;state.extractionSourceLimited=false;state.screenSelectionRequired=false;state.nativeContentReviewRequired=false;state.logoDesignEditing=false;state.logoDesign=d;selectedBackup=d;parked=d;state.processingResult=record;state.extractionApprovalRequired=true;state.designProcessing=false;state.designBlocked=false;state.productReviewRequired=false;state.rotation=0;state.size=100;state.text='';state.textPending=false;state.textPlaced=false;processedLogo=null;processedKey=null;
  const prepared=prepareLogo(),measurement=visibleLogoMeasurement(prepared).measured,base=VisibleArtwork.plan(measurement,currentPrintArea());if(!base)throw Error('Logo görünümü boş.');state.size=100/base.scale;
  // Preserve the exact layout used by the cards, including real glyph ascenders/descenders.
  const original=VisibleArtwork.measure(pixels,img.width,img.height).bounds;state.x=plan.x+(original.left+original.right)/2-img.width/2;state.y=plan.y+(original.top+original.bottom)/2-img.height/2;
  verified.set(sha256,{encoded,sha256,outputPixelSHA256,palette,descriptor:JSON.stringify(d),width:img.width,height:img.height});if(verified.size>35)verified.delete(verified.keys().next().value);
  processingContext.produced=true;processingContext.pending=null;syncProcessingDesign();latest=null;printInkKey=null;invalidateQuote();busy=false;renderKey='';refresh();syncProductReview();sync();if(!quiet&&current()&&step===1&&!$('design').hidden){go(1);status('İsmi ve görünümü ön yüzde kontrol edin; onayınızdan sonra arka yüze geçebilirsiniz.');root.HijyenLabResponsiveJourney?.reveal($('package'));}return true;
 }catch(error){if(current()){processingSession.fail(token,error.message);state.processingResult=null;state.designProcessing=false;state.logoDesignEditing=true;state.logo=null;logoImg=null;state.removed=true;status(error.message||'Logo görünümü hazırlanamadı.');say(error.message||'Logo görünümü hazırlanamadı.');}return false;}
 finally{if(ticket===generation){busy=false;state.designProcessing=false;sync();}}
}
async function choose(style){if(!active()||busy||formError)return;let d;try{d=fromFields({style});}catch{say('İsmi ve kısa isteğinizi kontrol edin.');return;}state.logoDesign=d;await commit(d);}
async function restore(value){const d=LogoDesign.validate(value);cancelPending();clearArtworkForEdit();state.logoDesign=d;state.logoDesignEditing=true;showIdeas=!!d.name.trim();updateFields(d);go(1);sync();return commit(d,{quiet:true});}
function paletteEstimate(previewOnly=false){
 if(!active()||state.logoDesignEditing||state.recolorApplied||!logoImg||!currentVisualArtworkReady(previewOnly)||(!previewOnly&&(state.extractionApprovalRequired||!processingSession.isApproved(designFingerprint()))))return null;
 const record=state.processingResult,bound=verified.get(record?.source?.sha256),live=processingSession.getState(),art=record?.logoArtwork;
 if(!bound||bound.encoded!==state.logo||logoImg.src!==state.logo||record?.method!==LogoDesign.METHOD||live.result?.method!==LogoDesign.METHOD||record.source?.provenance!=='customer-created-logo'||record.source?.identityBasis!=='locally-created-logo-and-raster-bytes'||bound.sha256!==record.source?.sha256||bound.sha256!==live.source?.sha256||bound.outputPixelSHA256!==art?.outputPixelSHA256||bound.descriptor!==JSON.stringify(state.logoDesign)||bound.descriptor!==JSON.stringify(art?.descriptor)||bound.descriptor!==JSON.stringify(record.source.logoDesign)||bound.descriptor!==JSON.stringify(live.source?.logoDesign)||state.logoDesign.productId!==root.selectedProductId||art.width!==logoImg.width||art.height!==logoImg.height)return null;
 return {count:bound.palette.length,colors:[...bound.palette],inkIdentity:'verified-rendered-flat-palette',uncertain:false,method:'verified-customer-logo-artwork',contentEvidence:{content:'flat-colors',basis:'locally-created-and-rendered-logo',physicalInksConfirmed:false},reason:'Ön yüzde adınız ve hazır şekillerden oluşturulan doğrulanmış düz renkli önizleme; fiziksel baskı ayrımı değildir.'};
}
const beforeCancel=cancelCurrentProcessing;cancelCurrentProcessing=function(...args){cancelPending();return beforeCancel.apply(this,args);};
const beforeRoute=routeUploadedFile;routeUploadedFile=async function(file,...args){if(file&&!isUnprinted()){cancelPending();selectedBackup=null;parked=null;resumeParked=false;batchHistory.length=0;state.logoDesign=null;state.logoDesignEditing=false;sync();}return beforeRoute.call(this,file,...args);};
const beforeReset=resetDesign;resetDesign=function(...args){selectedBackup=null;parked=null;resumeParked=false;batchHistory.length=0;showIdeas=false;return beforeReset.apply(this,args);};$('reset').onclick=resetDesign;
const beforeProduct=selectProduct;selectProduct=async function(id){const d=getDescriptor(),wasEditing=state.logoDesignEditing===true;if(d)cancelPending();const ticket=generation;await beforeProduct(id);if(!d||ticket!==generation||isUnprinted()||id!==root.selectedProductId||state.productAssetPending||state.productAssetFailure||getDescriptor()!==d)return;state.logoDesign=LogoDesign.descriptor({...d,productId:id});state.logoDesignEditing=true;if(wasEditing){clearArtworkForEdit();sync();renderKey='';render();}else await commit(state.logoDesign,{quiet:true});};
const beforeOpenPanel=openSimplePanel;openSimplePanel=function(index){if(active()&&(index===0||index===2))return begin();return beforeOpenPanel(index);};
const beforeIssue=designIssue;designIssue=function(...args){return beforeIssue.apply(this,args)||(active()&&(state.logoDesignEditing||state.logoDesign.productId!==root.selectedProductId||!!contrastIssue()));};
const beforeShowIssue=showDesignIssue;showDesignIssue=function(){if(contrastIssue()){invalidateQuote();status(contrastIssue());sync();root.HijyenLabResponsiveJourney?.reveal(contrastNotice);return;}if(active()&&state.logoDesignEditing){sync();render();input.focus({preventScroll:true});root.HijyenLabResponsiveJourney?.reveal(panel);return;}return beforeShowIssue();};
const beforeSync=syncSimpleUI;syncSimpleUI=function(){const r=beforeSync.apply(this,arguments);sync();return r;};
start.onclick=begin;edit.onclick=begin;
show.onclick=()=>{if(!active())return;if(change()===false)return;showIdeas=true;renderKey='';render();if(!safety(state.logoDesign)&&!contrastIssue())cards.find(card=>!card.button.disabled)?.button.focus({preventScroll:true});};
more.onclick=()=>{if(!active()||busy||state.logoDesign.variation>=2)return;batchHistory.push({...state.logoDesign,colors:[...state.logoDesign.colors]});if(batchHistory.length>20)batchHistory.shift();change({variation:state.logoDesign.variation+1});render();};
previous.onclick=()=>{if(!active()||busy||!batchHistory.length)return;const old=batchHistory.pop();input.value=old.name;wish.value=old.wish;sector.value=old.sector;change({...old,productId:root.selectedProductId});render();};
autoColor.onclick=()=>change({colors:[]});for(const item of colorButtons)item.button.onclick=()=>{const chosen=[...state.logoDesign.colors],at=chosen.indexOf(item.value);if(at>=0)chosen.splice(at,1);else if(chosen.length<2)chosen.push(item.value);else{say('En fazla iki renk seçebilirsiniz. Önce bir rengi kaldırın.');return;}change({colors:chosen});};
sector.onchange=()=>change();wish.addEventListener('input',()=>change());input.addEventListener('input',()=>change());
cancel.onclick=async()=>{if(!active())return;try{parked=fromFields();}catch{parked=getDescriptor();}formError='';cancelPending();if(selectedBackup){const saved=parked;state.logoDesign=LogoDesign.descriptor({...selectedBackup,productId:root.selectedProductId});await commit(state.logoDesign,{quiet:true});parked=saved;resumeParked=true;go(1);sync();return;}clearArtworkForEdit();state.logoDesign=null;state.logoDesignEditing=false;go(1);refresh();sync();if(typeof showUploadStart==='function')showUploadStart();};
input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();showIdeas=true;renderKey='';render();cards.find(card=>!card.button.disabled)?.button.focus();}});
root.addEventListener('hijyenlab:print-mode-change',async()=>{cancelPending();const d=getDescriptor();if(!isUnprinted()&&d&&d.productId!==root.selectedProductId){state.logoDesign=LogoDesign.descriptor({...d,productId:root.selectedProductId});state.logoDesignEditing=true;await commit(state.logoDesign,{quiet:true});}sync();});
baseImage.addEventListener?.('load',()=>{materialCache=null;renderKey='';if(active())schedule();});
root.HijyenLabLogoDesignUI=Object.freeze({begin,restore,cancelPending,paletteEstimate,contrastIssue,sync,commit});
new MutationObserver(()=>{sync();}).observe($('design'),{attributes:true,attributeFilter:['hidden']});
sync();
})(globalThis);
;
/* Opt-in local draft persistence only. No network, prices or approval tokens. Contact inputs require explicit opt-in. */
(function(root){'use strict';
const DB_NAME='hijyenlab-local-design-draft-v1',STORE='drafts',KEY='active',OWNER_KEY='active-owner';
const TTL_MS=7*24*60*60*1000,MAX_FILE_BYTES=8*1024*1024,MAX_TOTAL_BYTES=16*1024*1024,MAX_METADATA_BYTES=65536;
const TOP=['schemaVersion','productId','design','rear','fragrance','frontFile','rearFile','frontName','rearName'];
const DESIGN=['bg','color','textColor','text','font','textSize','tx','ty','x','y','size','rotation','recolorApplied','bgPantone','textPantone','requestedQuantity'];
const REAR=['instagram','website','phone','address','extra','inkColor','qrEnabled','qrUrl'];
const coordinators=new WeakMap();
const MIME=['','image/png','image/jpeg','image/svg+xml','application/pdf','image/heic','image/heif','image/webp','image/gif','image/bmp','image/x-ms-bmp','image/avif'];
class DraftError extends Error{constructor(code,message){super(message);this.name='DraftError';this.code=code;}}
function fail(code,message){throw new DraftError(code,message);}
function mapped(error){if(error instanceof DraftError)return error;return new DraftError(error?.name==='QuotaExceededError'?'QUOTA':'UNAVAILABLE','Yerel taslak depolaması kullanılamadı.');}
function exact(value,keys){if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length!==keys.length||Object.keys(value).some(k=>!keys.includes(k)))fail('INVALID','Taslak alanları geçersiz.');}
function str(value,max){if(typeof value!=='string'||value.length>max)fail('INVALID','Taslak metni sınırı aşıldı.');return value;}
function number(value,min,max){if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)fail('INVALID','Taslak sayısal alanı geçersiz.');return value;}
function bool(value){if(typeof value!=='boolean')fail('INVALID','Taslak seçimi geçersiz.');return value;}
// CSS hex case has no visual meaning; canonicalize it before strict tariff comparisons.
function hex(value,empty=false){if(empty&&value==='')return value;if(typeof value!=='string'||!/^#[0-9a-f]{6}$/i.test(value))fail('INVALID','Taslak rengi geçersiz.');return value.toLowerCase();}
function topKeys(input){return input?.schemaVersion===6?TOP.concat('printMode','frontExtras','rearExtras','resume','textDesign','logoDesign'):input?.schemaVersion===5?TOP.concat('printMode','frontExtras','rearExtras','resume','textDesign'):input?.schemaVersion===4?TOP.concat('printMode','frontExtras','rearExtras','resume'):input?.schemaVersion===3?TOP.concat('printMode','frontExtras','rearExtras'):input?.schemaVersion===2?TOP.concat('printMode'):TOP;}
// Legacy 'existing' is accepted only to read old drafts; returned metadata always uses new plates.
// Validation does not mutate or delete the original stored record.
function validateResume(input){
 exact(input,['lead','cliche','stage','quoteSource','declaration','fragranceConfirmed','quantityInput','cartonInput','rearTone']);
 exact(input.lead,['customer','contact','phone','province','district']);const lead={};
 for(const [key,max] of [['customer',120],['contact',100],['phone',25],['province',100],['district',100]])lead[key]=str(input.lead[key],max);
 if(!['new','existing'].includes(input.cliche)||!['start','design','fragrance','pricing','summary'].includes(input.stage)||!['uploaded-artwork','customer-declared'].includes(input.quoteSource))fail('INVALID','Taslak devam alanları geçersiz.');
 let declaration=null;if(input.declaration!==null){exact(input.declaration,['version','ground','count']);const d=input.declaration;if(d.version!=='declared-inks-v1'||!['white','colored'].includes(d.ground)||(d.count!==null&&(!Number.isInteger(d.count)||d.count<1||d.count>6)))fail('INVALID','Taslak renk beyanı geçersiz.');declaration={version:d.version,ground:d.ground,count:d.count};}
 if((input.quoteSource==='customer-declared')!==(declaration!==null))fail('INVALID','Taslak renk beyanı akışı geçersiz.');
 for(const key of ['quantityInput','cartonInput']){str(input[key],24);if(!/^[-+0-9.eE]*$/.test(input[key]))fail('INVALID','Taslak adet girişi geçersiz.');}
 if(!['','#ffffff','#111111'].includes(input.rearTone))fail('INVALID','Taslak arka logo tonu geçersiz.');
 return {quantityInput:input.quantityInput,cartonInput:input.cartonInput,rearTone:input.rearTone,lead,cliche:'new',stage:input.stage,quoteSource:input.quoteSource,declaration,fragranceConfirmed:bool(input.fragranceConfirmed)};
}
function validateV4(input){
 exact(input,topKeys(input));const resume=validateResume(input.resume);
 const quantity=input.design?.requestedQuantity;if(quantity!==null&&(!Number.isInteger(quantity)||quantity<0||quantity>1000000))fail('INVALID','Taslak adedi geçersiz.');
 const base={};for(const key of TOP)base[key]=input[key];base.printMode=input.printMode;
 // Input drafts may be incomplete (below minimum or not a full carton). Current catalog validates at resume, not at storage time.
 base.design={...input.design,requestedQuantity:null};base.schemaVersion=input.printMode==='unprinted'?2:3;
 if(input.printMode==='unprinted'){
  if(!Array.isArray(input.frontExtras)||input.frontExtras.length||!Array.isArray(input.rearExtras)||input.rearExtras.length||resume.quoteSource!=='uploaded-artwork')fail('INVALID','Baskısız taslak baskı içeriği taşıyamaz.');
 }else{base.frontExtras=input.frontExtras;base.rearExtras=input.rearExtras;}
 const clean=validate(base);clean.design.requestedQuantity=quantity;
 if(resume.quoteSource==='customer-declared'&&(clean.frontFile||clean.rearFile||clean.frontExtras.length||clean.rearExtras.length||clean.design.text.trim()||['instagram','website','phone','address','extra','qrUrl'].some(k=>clean.rear[k].trim())||clean.rear.qrEnabled))fail('INVALID','Görselsiz beyan taslağı tasarım içeriği taşıyamaz.');
 const result={...clean,schemaVersion:4,frontExtras:clean.frontExtras||[],rearExtras:clean.rearExtras||[],resume};
 if(new TextEncoder().encode(metadata(result)).length>MAX_METADATA_BYTES)fail('INVALID','Taslak alanları çok büyük.');return result;
}
function validateV5(input){
 exact(input,topKeys(input));
 const base={};for(const key of topKeys({schemaVersion:4}))base[key]=input[key];base.schemaVersion=4;
 const textSource=input.resume?.quoteSource==='text-created-artwork';
 if(textSource)base.resume={...input.resume,quoteSource:'uploaded-artwork'};
 const clean=validateV4(base);let textDesign=null;
 if(textSource!==(input.textDesign!==null))fail('INVALID','Taslak yazı kaynağı geçersiz.');
 if(input.textDesign!==null){
  // A generated text source is represented by its descriptor, never by raster bytes.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const text=typeof module!=='undefined'&&module.exports?require('./text-design.js'):root.TextDesign;
  try{if(!text||typeof text.validate!=='function')throw Error('Text design unavailable');textDesign=text.validate(input.textDesign);}catch{fail('INVALID','Taslak yazı tasarımı geçersiz.');}
  if(clean.printMode!=='printed'||clean.resume.quoteSource!=='uploaded-artwork'||textDesign.productId!==clean.productId||clean.frontFile!==null||clean.frontName!==''||clean.design.text!=='')fail('INVALID','Yazı taslağı kaynak veya ürün seçimiyle uyuşmuyor.');
 }
 const result={...clean,schemaVersion:5,textDesign,resume:{...clean.resume,quoteSource:textSource?'text-created-artwork':clean.resume.quoteSource}};
 if(new TextEncoder().encode(metadata(result)).length>MAX_METADATA_BYTES)fail('INVALID','Taslak alanları çok büyük.');return result;
}
function validateV6(input){
 exact(input,topKeys(input));
 if(input.textDesign!==null||input.resume?.quoteSource!=='locally-created-logo-artwork'||input.logoDesign===null)fail('INVALID','Taslak logo kaynağı geçersiz.');
 const base={};for(const key of topKeys({schemaVersion:5}))base[key]=input[key];base.schemaVersion=5;base.resume={...input.resume,quoteSource:'uploaded-artwork'};
 const clean=validateV5(base);let logoDesign;
 // eslint-disable-next-line @typescript-eslint/no-require-imports
 const logo=typeof module!=='undefined'&&module.exports?require('./logo-design.js'):root.LogoDesign;
 try{if(!logo||typeof logo.validate!=='function')throw Error('Logo design unavailable');logoDesign=logo.validate(input.logoDesign);}catch{fail('INVALID','Taslak logo tasarımı geçersiz.');}
 if(clean.printMode!=='printed'||logoDesign.productId!==clean.productId||clean.frontFile!==null||clean.frontName!==''||clean.design.text!=='')fail('INVALID','Logo taslağı kaynak veya ürün seçimiyle uyuşmuyor.');
 const result={...clean,schemaVersion:6,logoDesign,resume:{...clean.resume,quoteSource:'locally-created-logo-artwork'}};
 if(new TextEncoder().encode(metadata(result)).length>MAX_METADATA_BYTES)fail('INVALID','Taslak alanları çok büyük.');return result;
}
function validate(input){
 if(input?.schemaVersion===6)return validateV6(input);
 if(input?.schemaVersion===5)return validateV5(input);
 if(input?.schemaVersion===4)return validateV4(input);
 exact(input,topKeys(input));if(![1,2,3].includes(input.schemaVersion)||!['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI'].includes(input.productId))fail('INVALID','Taslak sürümü veya ürünü desteklenmiyor.');
 if(input.schemaVersion>=2&&!['printed','unprinted'].includes(input.printMode))fail('INVALID','Taslak baskı seçimi geçersiz.');
 if(input.schemaVersion===3&&input.printMode!=='printed')fail('INVALID','Çok logolu taslak yalnız baskılı tasarımı destekler.');
 if(input.schemaVersion===2&&input.printMode==='unprinted'){
  exact(input.design,['requestedQuantity']);const quantity=input.design.requestedQuantity;
  // Dual browser/CommonJS module; catalog remains the single source for carton sizes.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const catalog=typeof module!=='undefined'&&module.exports?require('./product-catalog.js'):root.ProductCatalog;const units=catalog.rules(input.productId).unitsPerBox;
  if(quantity!==null&&(!Number.isSafeInteger(quantity)||quantity<units||quantity>1000000||quantity%units!==0))fail('INVALID','Baskısız taslak adedi tam koli olmalıdır.');
  if(input.rear!==null||input.frontFile!==null||input.rearFile!==null||input.frontName!==''||input.rearName!=='')fail('INVALID','Baskısız taslak baskı görseli içeremez.');
  if(!['','flambau','green_tea','bodrum_mandarin','lemon'].includes(input.fragrance))fail('INVALID','Taslak kokusu geçersiz.');
  return {schemaVersion:2,printMode:'unprinted',productId:input.productId,design:{requestedQuantity:quantity},rear:null,fragrance:input.fragrance,frontFile:null,rearFile:null,frontName:'',rearName:''};
 }
 exact(input.design,Object.hasOwn(input.design||{},'backgroundIntent')?[...DESIGN,'backgroundIntent']:DESIGN);exact(input.rear,REAR);const design={},rear={};
 for(const k of ['bg','color','textColor'])design[k]=hex(input.design[k]);
 if(Object.hasOwn(input.design,'backgroundIntent')){const intent=input.design.backgroundIntent;exact(intent,['kind','color']);if(!['manual','unknown'].includes(intent.kind))fail('INVALID','Taslak zemin niyeti geçersiz.');design.backgroundIntent={kind:intent.kind,color:hex(intent.color)};}
 design.text=str(input.design.text,500);if(!['sans-serif','serif','monospace','cursive'].includes(input.design.font))fail('INVALID','Taslak yazı tipi geçersiz.');design.font=input.design.font;
 for(const k of ['tx','ty','x','y'])design[k]=number(input.design[k],0,1600);
 design.textSize=number(input.design.textSize,1,200);design.size=number(input.design.size,1,300);design.rotation=number(input.design.rotation,-360,360);design.recolorApplied=bool(input.design.recolorApplied);
 for(const k of ['bgPantone','textPantone'])design[k]=str(input.design[k],80);
 design.requestedQuantity=input.design.requestedQuantity===null?null:number(input.design.requestedQuantity,1,1000000);
 if(design.requestedQuantity!==null&&!Number.isInteger(design.requestedQuantity))fail('INVALID','Taslak adedi geçersiz.');
 for(const k of ['instagram','website','phone','address','extra'])rear[k]=str(input.rear[k],1000);
 rear.inkColor=hex(input.rear.inkColor,true);rear.qrEnabled=bool(input.rear.qrEnabled);rear.qrUrl=str(input.rear.qrUrl,2048);
 const customFragrance=input.fragrance?.id==='other';if(customFragrance){exact(input.fragrance,['id','customName']);str(input.fragrance.customName,80);if(/[\u0000-\u001f\u007f]/.test(input.fragrance.customName))fail('INVALID','Taslak kokusu geçersiz.');}else if(!['','flambau','green_tea','bodrum_mandarin','lemon'].includes(input.fragrance))fail('INVALID','Taslak kokusu geçersiz.');
 const result={schemaVersion:input.schemaVersion,...(input.schemaVersion>=2?{printMode:'printed'}:{}),productId:input.productId,design,rear,fragrance:customFragrance?{id:'other',customName:input.fragrance.customName.trim().replace(/\s+/g,' ')}:input.fragrance};let size=0;
 for(const side of ['front','rear']){
  const file=input[side+'File'],name=str(input[side+'Name'],255);
  if(file!==null&&(!(file instanceof Blob)||file.size===0||file.size>MAX_FILE_BYTES||!MIME.includes(file.type.toLowerCase())))fail('INVALID','Taslak görseli desteklenmiyor veya çok büyük.');
  if((file===null&&name!=='')||(file!==null&&name==='')||/[\u0000-\u001f]/.test(name))fail('INVALID','Taslak dosya adı geçersiz.');
  result[side+'File']=file;result[side+'Name']=name;size+=file?.size||0;
 }
 if(input.schemaVersion===3)for(const side of ['front','rear']){
  const extras=input[side+'Extras'];if(!Array.isArray(extras)||extras.length>3)fail('INVALID','Bir yüzde en fazla üç ek logo saklanabilir.');
  const ids=new Set();result[side+'Extras']=extras.map(item=>{
   exact(item,['id','file','name','opticalScale']);const id=str(item.id,128),name=str(item.name,255),file=item.file;
   if(!id.trim()||/[\u0000-\u001f]/.test(id)||ids.has(id))fail('INVALID','Ek logo kimliği geçersiz veya yinelenmiş.');ids.add(id);
   if(!(file instanceof Blob)||file.size===0||file.size>MAX_FILE_BYTES||!MIME.includes(file.type.toLowerCase()))fail('INVALID','Ek logo dosyası desteklenmiyor veya çok büyük.');
   if(!name||/[\u0000-\u001f]/.test(name))fail('INVALID','Ek logo dosya adı geçersiz.');
   const opticalScale=number(item.opticalScale,.75,1.25);size+=file.size;return {id,file,name,opticalScale};
  });
 }
 if(size>MAX_TOTAL_BYTES)fail('INVALID','Taslak toplam boyut sınırını aşıyor.');
 if(new TextEncoder().encode(metadata(result)).length>MAX_METADATA_BYTES)fail('INVALID','Taslak alanları çok büyük.');
 return result;
}
function envelope(input){exact(input,topKeys(input).concat(['savedAt','expiresAt']));const payload={};for(const k of topKeys(input))payload[k]=input[k];const result=validate(payload);if(!Number.isSafeInteger(input.savedAt)||input.savedAt<0||!Number.isSafeInteger(input.expiresAt)||input.expiresAt!==input.savedAt+TTL_MS)fail('INVALID','Taslak saklama süresi geçersiz.');return {...result,savedAt:input.savedAt,expiresAt:input.expiresAt};}
function fileMetadata(file){return file?{size:file.size,type:file.type}:null;}
function metadata(record){const value={...record,frontFile:fileMetadata(record.frontFile),rearFile:fileMetadata(record.rearFile)};if(record.schemaVersion>=3)for(const side of ['front','rear'])value[side+'Extras']=record[side+'Extras'].map(item=>({...item,file:fileMetadata(item.file)}));return JSON.stringify(value);}
async function equalSourceBytes(a,b){if(!await equalBytes(a.frontFile,b.frontFile)||!await equalBytes(a.rearFile,b.rearFile))return false;if(a.schemaVersion>=3)for(const side of ['front','rear']){const first=a[side+'Extras'],second=b[side+'Extras'];if(first.length!==second.length)return false;for(let i=0;i<first.length;i++)if(!await equalBytes(first[i].file,second[i].file))return false;}return true;}
async function equalBytes(a,b){if(a===null||b===null)return a===b;const x=new Uint8Array(await a.arrayBuffer()),y=new Uint8Array(await b.arrayBuffer());if(x.length!==y.length)return false;for(let i=0;i<x.length;i++)if(x[i]!==y[i])return false;return true;}
function newWriterId(){try{if(typeof root.crypto?.randomUUID==='function')return root.crypto.randomUUID();}catch{}return 'tab-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function validOwner(value){return value&&typeof value==='object'&&typeof value.writer==='string'&&Number.isSafeInteger(value.revision)&&value.revision>0?value:null;}
function createStore(options={}){
 let idb;try{idb=options.indexedDB===undefined?root.indexedDB:options.indexedDB;}catch{idb=null;}const now=options.now||Date.now;let connection=null;
 // Sekme kimliği ve bu sekmenin en son gördüğü taslak sürümü: başka sekmenin daha yeni taslağı sessizce ezilmez.
 const writerId=typeof options.writerId==='string'&&options.writerId?options.writerId:newWriterId();let lastSeenRevision=0;
 const canCoordinate=idb&&(typeof idb==='object'||typeof idb==='function');let coordination=canCoordinate?coordinators.get(idb):null;if(!coordination){coordination={epoch:0,queue:Promise.resolve()};if(canCoordinate)coordinators.set(idb,coordination);}
 function serial(work){const next=coordination.queue.then(work,work).catch(error=>{throw mapped(error);});coordination.queue=next.catch(()=>{});return next;}
 function open(){if(!idb||typeof idb.open!=='function')return Promise.reject(new DraftError('UNAVAILABLE','Bu tarayıcı yerel taslak saklayamıyor.'));if(connection)return connection;
  connection=new Promise((resolve,reject)=>{let request,done=false;const rejectOnce=e=>{if(done)return;done=true;connection=null;reject(mapped(e));};try{request=idb.open(DB_NAME,1);}catch(e){rejectOnce(e);return;}
   request.onupgradeneeded=()=>{try{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE);}catch(e){request.transaction?.abort();rejectOnce(e);}};
   request.onerror=()=>rejectOnce(request.error);request.onblocked=()=>rejectOnce(new DraftError('UNAVAILABLE','Başka bir sekme taslak depolamasını engelliyor.'));
   request.onsuccess=()=>{if(done){request.result.close();return;}done=true;const db=request.result;db.onversionchange=()=>{db.close();connection=null;};resolve(db);};
  });connection.catch(()=>{connection=null;});return connection;
 }
 async function transaction(mode,action){const db=await open();return new Promise((resolve,reject)=>{let tx,value;try{tx=db.transaction(STORE,mode);tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(mapped(tx.error));tx.onerror=()=>{};action(tx.objectStore(STORE),v=>{value=v;},tx);}catch(e){try{tx?.abort();}catch{}reject(mapped(e));}});}
 function save(payload,options={}){let clean;try{clean=validate(payload);}catch(e){return Promise.reject(mapped(e));}const ticket=coordination.epoch,force=options?.force===true;
  return serial(async()=>{if(ticket!==coordination.epoch)fail('STALE','Bekleyen taslak kaydı iptal edildi.');const savedAt=now();if(!Number.isSafeInteger(savedAt)||savedAt<0||!Number.isSafeInteger(savedAt+TTL_MS))fail('INVALID','Cihaz zamanı geçersiz.');const record={...clean,savedAt,expiresAt:savedAt+TTL_MS};
   const outcome=await transaction('readwrite',(store,result,tx)=>{if(ticket!==coordination.epoch){tx.abort();return;}const ownerRead=store.get(OWNER_KEY);ownerRead.onsuccess=()=>{const owner=validOwner(ownerRead.result);if(owner&&owner.writer!==writerId&&owner.revision!==lastSeenRevision&&!force){result({conflict:true});return;}const revision=(owner?owner.revision:0)+1;store.put(record,KEY);store.put({writer:writerId,revision},OWNER_KEY);const read=store.get(KEY);read.onsuccess=()=>result({stored:read.result,revision});};}).catch(error=>{if(ticket!==coordination.epoch)fail('STALE','Bekleyen taslak kaydı iptal edildi.');throw error;});
   if(ticket!==coordination.epoch)fail('STALE','Bekleyen taslak kaydı iptal edildi.');if(outcome?.conflict)fail('CONFLICT','Bu taslak başka bir sekmede değiştirildi.');const stored=outcome?.stored;let checked;try{checked=envelope(stored);}catch{fail('VERIFY_FAILED','Taslak kaydı doğrulanamadı.');}
   if(metadata(record)!==metadata(checked)||!await equalSourceBytes(record,checked))fail('VERIFY_FAILED','Taslak kaydı doğrulanamadı.');
   if(ticket!==coordination.epoch)fail('STALE','Bekleyen taslak kaydı iptal edildi.');lastSeenRevision=outcome.revision;return checked;
  });
 }
 function load(){return serial(async()=>{let seen=0;const record=await transaction('readwrite',(store,result)=>{const ownerRead=store.get(OWNER_KEY);ownerRead.onsuccess=()=>{seen=validOwner(ownerRead.result)?.revision||0;};const request=store.get(KEY);request.onsuccess=()=>{const data=request.result;if(data===undefined||data===null){result(null);return;}try{const checked=envelope(data);if(checked.savedAt>now())fail('INVALID','Taslak cihaz zamanıyla uyuşmuyor.');if(checked.expiresAt<=now()){store.delete(KEY);store.delete(OWNER_KEY);seen=0;result(null);}else result(checked);}catch(error){result({readError:error});}};});lastSeenRevision=seen;if(record===undefined||record===null)return null;if(record.readError)throw record.readError;const checked=envelope(record);if(checked.savedAt>now())fail('INVALID','Taslak cihaz zamanıyla uyuşmuyor.');return checked;});}
 function clear(){coordination.epoch++;return serial(async()=>{await transaction('readwrite',(store,result)=>{store.delete(KEY);store.delete(OWNER_KEY);lastSeenRevision=0;const read=store.get(KEY);read.onsuccess=()=>result(read.result);}).then(value=>{if(value!==undefined)fail('VERIFY_FAILED','Taslağın silindiği doğrulanamadı.');});});}
 return Object.freeze({save,load,clear});
}
const api=Object.freeze({createStore,validate,DraftError,TTL_MS,MAX_FILE_BYTES,MAX_TOTAL_BYTES,DB_NAME});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LocalDesignDraft=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Opt-in, device-only design drafts. Replays validated sources, never persisted approval/quote. */
(function(root){
'use strict';
const DESIGN_KEYS=['bg','color','textColor','text','font','textSize','tx','ty','x','y','size','rotation','recolorApplied','bgPantone','textPantone','requestedQuantity'];
let resumeIntent=null,rearToneIntent='',incomingFrontFile=null;
const REAR_KEYS=['instagram','website','phone','address','extra','inkColor','qrEnabled','qrUrl'];
function pick(value,keys){return Object.fromEntries(keys.map(key=>[key,value[key]]));}
function printMode(){return root.HijyenLabPrintMode?.get()||'printed';}
function field(id){return typeof document==='undefined'?'':document.getElementById(id)?.value||'';}
function stageSnapshot(){if(typeof resumeIntent!=='undefined'&&resumeIntent)return resumeIntent;if(typeof document!=='undefined'&&document.getElementById('uploadStart')?.hidden===false)return 'start';return ({1:'design',2:'pricing',3:'summary',5:'fragrance'})[typeof step==='number'?step:1]||'design';}
function snapshot(){
 const blank=printMode()==='unprinted',declared=typeof isDeclaredQuote==='function'&&isDeclaredQuote(),logoDesign=!blank&&!declared&&state.logoDesign?{...state.logoDesign,colors:[...state.logoDesign.colors]}:null,textDesign=!blank&&!declared&&!logoDesign&&state.textDesign?{...state.textDesign}:null;
 const front=!blank&&!declared&&!textDesign&&!logoDesign&&(!state.removed||state.photoLayout||state.designProcessing||(state.designBlocked&&state.sourcePhoto)||(typeof isReferencePreview==='function'&&isReferencePreview()))?(state.designProcessing&&incomingFrontFile?incomingFrontFile:lastUploadedFile):null,rear=!blank&&!declared?rearSponsorSource?.file||null:null;
 const visibleQuantity=Number(field('qty')),quantity=field('qty')!==''&&Number.isSafeInteger(visibleQuantity)&&visibleQuantity>0&&visibleQuantity<=1000000?visibleQuantity:Number.isSafeInteger(state.requestedQuantity)&&state.requestedQuantity>=0&&state.requestedQuantity<=1000000?state.requestedQuantity:null;
 return {schemaVersion:logoDesign?6:5,...(logoDesign?{logoDesign}:{}),textDesign,printMode:blank?'unprinted':'printed',productId:root.selectedProductId||'BM12',design:blank?{requestedQuantity:quantity}:{...pick(state,DESIGN_KEYS),backgroundIntent:{kind:state.bgSource==='manual'?'manual':'unknown',color:state.bgSource==='manual'?state.bg:state.restoredGroundCandidate?.color||state.bg},requestedQuantity:quantity},rear:blank?null:pick(rearContent,REAR_KEYS),fragrance:fragranceSnapshot()?.id==='other'?{id:'other',customName:fragranceSnapshot().customName}:fragranceSnapshot()?.id||'',frontFile:front||null,frontName:front?.name||'',rearFile:rear,rearName:rear?.name||'',frontExtras:!blank&&!declared&&root.MultiLogo?MultiLogo.snapshot('front'):[],rearExtras:!blank&&!declared&&root.MultiLogo?MultiLogo.snapshot('rear'):[],resume:{lead:{customer:field('customerName'),contact:field('contactName'),phone:field('contactPhone'),province:field('province'),district:field('district')},cliche:'new',stage:stageSnapshot(),quoteSource:declared?'customer-declared':logoDesign?'locally-created-logo-artwork':textDesign?'text-created-artwork':'uploaded-artwork',declaration:declared?{...state.declaration}:null,fragranceConfirmed:typeof fragranceConfirmed==='string'&&!!fragranceConfirmed&&fragranceConfirmed===fragranceSnapshot()?.id,quantityInput:field('qty'),cartonInput:field('cartonQty'),rearTone:!blank&&typeof rearSponsorRecolor==='string'?rearSponsorRecolor||rearToneIntent:''}};
}
const fileIds=new WeakMap();let fileSequence=0;function fileKey(file,name){if(!file)return null;if(!fileIds.has(file))fileIds.set(file,++fileSequence);return[name,file.size,file.lastModified||0,fileIds.get(file)];}
function keyOf(p){return JSON.stringify({...p,frontFile:fileKey(p.frontFile,p.frontName),rearFile:fileKey(p.rearFile,p.rearName),...(p.schemaVersion>=3?{frontExtras:p.frontExtras.map(a=>({...a,file:fileKey(a.file,a.name)})),rearExtras:p.rearExtras.map(a=>({...a,file:fileKey(a.file,a.name)}))}:{})});}
const api={snapshot,keyOf,DESIGN_KEYS,REAR_KEYS};root.HijyenLabDraftUI=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined'||!root.LocalDesignDraft)return;
const store=root.LocalDesignDraft.createStore();
const panel=document.createElement('section');panel.className='draftPanel';panel.id='draftPanel';panel.innerHTML='<label class="draftConsent"><input type="checkbox" id="draftConsent"> Bu cihazda taslağımı sakla</label><p class="hint">Seçimler, görseller, iletişim ve teklif için yazdığınız bilgiler · yalnız bu cihaz ve tarayıcıda, 7 gün.</p><details><summary>Saklama bilgisi</summary><p class="hint">İşletme adı, yetkili kişi, telefon, il/ilçe, adet, klişe, koku, ürün/baskı seçimi, renk beyanı ve tasarım kaynakları bu tarayıcıda saklanır; taslak dışarı gönderilmez. Ortak cihazda açmayın. Taslağı sil ile saklamayı kapatabilirsiniz. Son başarılı kayıttan itibaren 7 gün sonra taslak sonraki açılışta silinir. Ani kapanmada yalnız son başarılı kayıt döner. Başka cihazda açılmaz; tarayıcı verileri silinirse veya özel gezinme kapanırsa kaybolabilir. Eski teklif tutarı, JPG ve görsel onayları saklanmaz.</p></details><p id="draftStatus" role="status" class="hint"></p><div class="draftActions"><button type="button" id="restoreDraft" class="outline" hidden>Taslağı yeniden aç ve kontrol et</button><button type="button" id="replaceDraft" class="outline" hidden>Bu çalışmayı taslak olarak sakla</button><button type="button" id="deleteDraft" class="textButton" hidden>Taslağı sil</button></div>';
const anchor=document.querySelector('.productPicker')||$('uploadStart');anchor.before(panel);
const CONSENT_KEY='hijyenlab-design-draft-optin-v2',LEGACY_KEY='hijyenlab-design-draft-optin-v1';
let enabled=false,offer=null,restoring=false,generation=0,timer=null,lastKey='',saving=false,dirty=false,initializing=true,firstDirtyAt=0,initialInteraction=false,loadFailed=false,conflict=false,forceNext=false;
// Cihazdaki taslak açık tasarımla aynıysa true (çıkış uyarısı gerekmez).
api.isSaved=()=>{if(!enabled||loadFailed||conflict||saving||dirty||restoring||!lastKey)return false;try{return keyOf(snapshot())===lastKey;}catch{return false;}};
function say(message){if($('draftStatus').textContent!==message)$('draftStatus').textContent=message;}
function consent(value){enabled=value;$('draftConsent').checked=value;try{if(value)localStorage.setItem(CONSENT_KEY,'yes');else [CONSENT_KEY,LEGACY_KEY].forEach(key=>localStorage.removeItem(key));}catch{/* Current-session consent still works; storage unavailable is reported by save. */}}
function schedule(){if(!enabled||restoring||offer||initializing||loadFailed||conflict)return;try{if(keyOf(snapshot())===lastKey)return;}catch{}dirty=true;if(!firstDirtyAt)firstDirtyAt=Date.now();clearTimeout(timer);say('Değişiklikler henüz kaydedilmedi…');timer=setTimeout(save,Math.max(0,Math.min(650,2000-(Date.now()-firstDirtyAt))));}
async function save(){
 clearTimeout(timer);if(!enabled||restoring||offer||initializing||loadFailed||conflict)return;if(saving){dirty=true;return;}
 let payload,key;try{payload=snapshot();key=keyOf(payload);}catch{say('Taslak hazırlanamadı; son değişiklikler kaydedilmedi.');return;}
 if(key===lastKey){dirty=false;firstDirtyAt=0;return;}const ticket=generation;saving=true;dirty=false;firstDirtyAt=0;say('Taslak bu cihazda kaydediliyor…');
 try{await store.save(payload,{force:forceNext});forceNext=false;if(ticket!==generation||!enabled)return;lastKey=key;$('deleteDraft').hidden=false;
 // Commit belongs to this snapshot only. Newer input must never be labelled saved.
 if(keyOf(snapshot())===key){say('Son kaydedilen taslak bu cihazda hazır. Ani kapanmada bu noktadan devam edilir.');}else{dirty=true;say('Yeni değişiklikler henüz kaydedilmedi…');}
 }catch(error){if(ticket!==generation)return;if(error.code==='CONFLICT'){conflict=true;clearTimeout(timer);$('replaceDraft').hidden=false;say('Bu taslak başka bir sekmede değiştirildi. Diğer sekmedeki çalışmanın üzerine yazılmaması için bu sekmedeki değişiklikler kaydedilmedi. Bu sekmedeki çalışmayı saklamak isterseniz "Bu çalışmayı taslak olarak sakla" seçeneğini kullanın; diğer sekmedeki taslağın yerini alır.');return;}say(error.code==='QUOTA'?'Cihazda yer kalmadı; son değişiklikler kaydedilemedi.':'Taslak bu cihazda kaydedilemedi. Açık sayfadaki çalışmanız duruyor; sayfayı kapatırsanız korunmayabilir.');}
 finally{saving=false;if(dirty&&enabled&&!restoring&&!offer)save();}
}
async function remove(){if(restoring)cancelRestore();generation++;conflict=false;forceNext=false;clearTimeout(timer);dirty=false;firstDirtyAt=0;loadFailed=false;offer=null;resumeIntent=null;rearToneIntent='';consent(false);$('restoreDraft').hidden=true;$('replaceDraft').hidden=true;try{await store.clear();lastKey='';$('deleteDraft').hidden=true;say('Cihazdaki taslak silindi. Açık tasarımınız değişmedi.');}catch{say('Cihazdaki taslağın silindiği doğrulanamadı. Yeniden silmeyi deneyin.');$('deleteDraft').hidden=false;}}
function cancelRestore(){if(!restoring)return;generation++;restoring=false;root.HijyenLabJourneyMotion?.suspend(false);cancelCurrentProcessing('draft-interrupted');rearSponsorOperation++;rearSponsorPending=false;if(root.MultiLogo)MultiLogo.cancelPending();state.extractionApprovalRequired=!!(state.logo||state.photoLayout);approvedDesignFingerprint=null;invalidateQuote();$('restoreDraft').disabled=false;say('Geri yükleme durduruldu. Mevcut tasarımı kontrol edin.');}
function setSavedSelect(id,value){const select=$(id);select.value=value;if(select.value!==value){const option=document.createElement('option');option.value=value;option.textContent=value+' (yeniden kontrol edin)';option.disabled=true;select.append(option);select.value=value;}}
function showLocalFragrance(){
 if(designIssue())return;
 if(typeof rearQuoteReady==='function'&&!rearQuoteReady())return;
 for(const id of ['design','pricing','summary','photoEditor','pdfPicker','whiteCarrierPanel','uploadStart','simpleTools','simpleDetails'])if($(id))$(id).hidden=true;
 if(typeof hideRearPreview==='function')hideRearPreview();$('fragrancePanel').hidden=false;step=5;syncFragrance();root.HijyenLabResponsiveJourney?.enter('fragrancePanel',{quiet:initializing});
}
function restoreLeadInputs(resume){if(!resume)return;const lead=resume.lead;for(const [id,key] of [['customerName','customer'],['contactName','contact'],['contactPhone','phone']])$(id).value=lead[key];setSavedSelect('province',lead.province);setDistrict();setSavedSelect('district',lead.district);$('qty').value=resume.quantityInput;if($('cartonQty'))$('cartonQty').value=resume.cartonInput;}
async function restore(){if(!offer||restoring)return;const payload=offer,ticket=++generation;restoring=true;root.HijyenLabJourneyMotion?.suspend(true);$('restoreDraft').disabled=true;say('Kaynak görseller yeniden kontrol ediliyor…');try{
 restoreLeadInputs(payload.resume);
 const mode=payload.printMode||'printed';if(mode==='unprinted'&&!root.HijyenLabPrintMode)throw Error('Baskısız ürün akışı kullanılamıyor.');if(root.HijyenLabPrintMode)await root.HijyenLabPrintMode.set(mode);if(ticket!==generation)return;
 resetDesign();lastUploadedFile=null;approvedDesignFingerprint=null;latest=null;invalidateQuote();await selectProduct(payload.productId);if(ticket!==generation)return;
 if(payload.resume?.quoteSource==='customer-declared'){state.quoteSource='customer-declared';state.declaration={...payload.resume.declaration};}
 if(payload.resume){
  restoreLeadInputs(payload.resume);
  // Contact values are restored as plain input values, never markup or implicit submission.
  resumeIntent=payload.resume.stage;rearToneIntent=payload.resume.rearTone;
 }
 if(mode==='printed'&&!payload.textDesign&&!payload.logoDesign&&payload.frontFile)await routeUploadedFile(new File([payload.frontFile],payload.frontName,{type:payload.frontFile.type}));if(ticket!==generation)return;
 // Only validated original inputs above establish the artwork. Saved settings confer no approval.
 Object.assign(state,payload.design);restoreSourceGroundIntent(payload.design);
 if(mode==='printed'&&payload.textDesign){
  if(!root.HijyenLabTextDesignUI||typeof root.HijyenLabTextDesignUI.restore!=='function')throw Error('Yazı tasarımı geri yüklenemiyor.');
  // Rebuild with the current fonts/product rules, including unfinished editor input.
  // The generated image must not enter the user-upload pipeline or inherit approval.
  const restored=await root.HijyenLabTextDesignUI.restore(payload.textDesign);if(ticket!==generation)return;if(restored===false)throw Error('Yazı tasarımı yeniden hazırlanamadı.');
 }
 if(mode==='printed'&&payload.logoDesign){
  if(!root.HijyenLabLogoDesignUI||typeof root.HijyenLabLogoDesignUI.restore!=='function')throw Error('Logo tasarımı geri yüklenemiyor.');
  const restored=await root.HijyenLabLogoDesignUI.restore(payload.logoDesign);if(ticket!==generation)return;if(restored===false)throw Error('Logo tasarımı yeniden hazırlanamadı.');
 }
 state.textPending=!!state.text;state.textPlaced=false;state.productReviewRequired=!!(state.logo||state.photoLayout);state.extractionApprovalRequired=!!(state.logo||state.photoLayout);approvedDesignFingerprint=null;
 if(mode==='printed'){Object.assign(rearContent,payload.rear);syncRearFields();rearChanged();}
 if(mode==='printed'&&payload.rearFile)await processRearSponsor(new File([payload.rearFile],payload.rearName,{type:payload.rearFile.type}));if(ticket!==generation)return;
 if(payload.schemaVersion>=3&&(payload.frontExtras.length||payload.rearExtras.length)){if(!root.MultiLogo)throw Error('Çoklu logo taslağı açılamıyor.');for(const side of ['front','rear'])for(const asset of payload[side+'Extras']){if(ticket!==generation)return;const restored=await MultiLogo.add(side,new File([asset.file],asset.name,{type:asset.file.type}),{id:asset.id,opticalScale:asset.opticalScale,restore:true});if(ticket!==generation)return;if(!restored)throw Error('Ek logo geri yüklenemedi.');}}
 resetFragrance();if(payload.fragrance?.id==='other'&&typeof restoreFragrance==='function'){restoreFragrance(payload.fragrance,false);}else if(Fragrance.validId(payload.fragrance)){fragranceChoice=payload.fragrance;fragranceConfirmed=payload.resume?.fragranceConfirmed?payload.fragrance:'';syncFragrance();}

 latest=null;invalidateQuote();containLogoPlacement();syncProductReview();refresh();
 // All original sources use current processing. No previous artwork approval is trusted.
 if($('photoEditor').hidden&&$('pdfPicker').hidden)go(1);
 if(payload.resume){
  const target=payload.resume.stage,safe=mode==='unprinted'||payload.resume.quoteSource==='customer-declared';
  if(safe&&typeof designIssue==='function'&&!designIssue()){
   if(target==='fragrance'&&mode!=='unprinted')showLocalFragrance();
   else if(['pricing','summary'].includes(target)){
    if(mode==='unprinted'||fragranceReady()){go(2);}
    else showLocalFragrance();
   }
  }else if(target==='start'&&!payload.frontFile&&!payload.textDesign&&!payload.logoDesign&&typeof showUploadStart==='function')showUploadStart();
  // Keep interrupted raw quantity entry rather than pretending it was a valid quote.
  if(payload.resume.quantityInput!==$('qty').value){$('qty').value=payload.resume.quantityInput;latest=null;invalidateQuote();$('breakdown').textContent='Kaydettiğiniz adet tamamlanmamış veya güncel ürün koşullarıyla farklı. Adedi kontrol ederek yeniden hesaplayın.';$('boxes').textContent='';if($('deliveryNote'))$('deliveryNote').textContent='';}
  if($('cartonQty'))$('cartonQty').value=payload.resume.cartonInput;
  if(target==='summary'&&safe&&typeof step==='number'&&step===2&&latest&&validateLead(false))go(3);
 }
 offer=null;$('restoreDraft').hidden=true;$('replaceDraft').hidden=true;lastKey=keyOf(snapshot());
 say('Taslağınıza kaldığınız yerden devam edebilirsiniz. '+(mode==='unprinted'?'Baskısız ürün ve teklif bilgileriniz geri yüklendi.':payload.logoDesign||payload.textDesign||payload.frontFile||payload.rearFile?'Bilgileriniz korundu; kaynak görselleri ve yerleşimi yeniden kontrol edin.':'Seçimleriniz ve teklif bilgileriniz geri yüklendi.')+' Teklif güncel kurallarla yeniden hesaplanır.'+(!enabled?' İletişim bilgileri dahil yeni değişiklikleri saklamak için yukarıdaki seçimi açın.':''));

 }catch{if(ticket===generation)say('Taslağın tamamı geri yüklenemedi. Kaynakları yeniden seçebilir veya tekrar deneyebilirsiniz. Eski teklif/onay kullanılmadı.');}
 finally{if(ticket===generation){root.HijyenLabJourneyMotion?.suspend(false);restoring=false;$('restoreDraft').disabled=false;}}
}
if($('acceptRearSponsor')){const accept=$('acceptRearSponsor').onclick;$('acceptRearSponsor').onclick=function(...args){const result=accept?.apply(this,args);if(rearToneIntent&&rearSponsorPrepared&&RearContrast.singleInk(rearSponsorPrepared.inkSamples)){rearSponsorImage=coloredRearLogo(rearToneIntent);rearSponsorRecolor=rearToneIntent;rearToneIntent='';syncRearFields();rearChanged();}return result;};}
$('draftConsent').onchange=()=>{if($('draftConsent').checked){consent(true);schedule();}else remove();};$('deleteDraft').onclick=remove;$('restoreDraft').onclick=restore;$('replaceDraft').onclick=()=>{if(restoring)return;loadFailed=false;offer=null;conflict=false;forceNext=true;$('restoreDraft').hidden=true;$('replaceDraft').hidden=true;lastKey='';consent(true);save();};
document.addEventListener('change',e=>{if(e.target.id==='unifiedUpload')incomingFrontFile=e.target.files?.[0]||null;},true);
for(const event of ['input','change','pointerup','click'])document.addEventListener(event,e=>{if(panel.contains(e.target))return;if(initializing&&e.isTrusted)initialInteraction=true;if(restoring&&e.isTrusted)cancelRestore();if(e.isTrusted&&e.type==='click')resumeIntent=null;schedule();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});root.addEventListener('pagehide',save);
root.addEventListener('storage',e=>{if((e.key===null||[CONSENT_KEY,LEGACY_KEY].includes(e.key))&&e.newValue!=='yes'){remove();}});
// Catch completed asynchronous extraction and non-input edits; unchanged snapshots never rewrite storage.
setInterval(()=>{if(enabled&&!restoring&&!offer&&!initializing)save();},2000);
(async()=>{const initGeneration=generation;let legacyConsent=false;try{enabled=localStorage.getItem(CONSENT_KEY)==='yes';legacyConsent=localStorage.getItem(LEGACY_KEY)==='yes';}catch{}$('draftConsent').checked=enabled;
 try{const loaded=await store.load();if(initGeneration!==generation)return;offer=loaded;
  if(offer){$('restoreDraft').hidden=false;$('replaceDraft').hidden=false;$('deleteDraft').hidden=false;if((enabled||legacyConsent)&&!initialInteraction){await restore();}else say('Bu cihazda bir taslak var. Açmak için Taslağı yeniden aç seçeneğini kullanın. Yeni bilgiler izniniz olmadan kaydedilmez.');}
  else say(enabled?'Taslak saklama açık. Değişiklikler yalnız bu cihazda kaydedilir.':'Taslak saklama kapalı. Sayfadan ayrılırsanız yeni bilgiler korunmaz.');
 }catch{if(initGeneration!==generation)return;loadFailed=true;say('Bu tarayıcıdaki taslak okunamadı. Önceki kayıt değiştirilmedi. Yenisiyle değiştirmeyi veya silmeyi seçebilirsiniz.');$('deleteDraft').hidden=false;$('replaceDraft').hidden=false;}
 finally{initializing=false;}})();

api.save=save;api.restore=restore;api.remove=remove;
})(globalThis);
;
/* Compact truthful progress and recoverable upload guidance. No form writes or network calls. */
(function (root) {
  'use strict';
  let renderStatus = null;
  function uploadFailure(message) {
    const raw = typeof message === 'string' ? message : '';
    if (/Dosya en fazla 8 MB olmalı/.test(raw)) return { short: 'Dosya çok büyük. En fazla 8 MB bir görsel seçin.', raw };
    if (/Dosya boş veya 8 MB sınırını/.test(raw)) return { short: 'Boş olmayan, en fazla 8 MB bir dosya seçin.', raw };
    if (/HEIC\/HEIF ve TIFF/.test(raw)) return { short: 'HEIC/HEIF ve TIFF açılamıyor. PNG, JPG veya PDF seçin.', raw };
    if (/Görsel boyutları bu cihaz/.test(raw)) return { short: 'Görsel boyutu uygun değil. Daha küçük bir görsel seçin.', raw };
    if (/Bu dosyanın görsel içeriği tanınamadı|Bu dosya çözülemedi|Görsel okunamadı|Görsel dönüştürülemedi|JPEG (başlığı geçersiz|dosyası eksik|boyutu eksik)|WebP dosyası eksik|HEIF\/AVIF başlığı geçersiz|Bu BMP çeşidi desteklenmiyor/.test(raw)) return { short: 'Bu dosya açılamadı. PNG, JPG veya PDF olarak yeniden seçin.', raw };
    if (/Bu görselden temiz logo ayrılamadı|Bu fotoğraftaki marka ayrıntılarının tamamını/.test(raw)) return { short: 'Logo net ayrılamadı. Daha net bir görsel veya logo dosyası seçin.', raw };
    if (/^PDF sayfası açılamadı:/.test(raw)) return { short: 'PDF sayfası açılamadı. Başka bir sayfa veya dosya seçin.', raw };
    return null;
  }
  function onStatus(message) {
    const error = uploadFailure(message);
    if (renderStatus) renderStatus(error);
    return error ? error.short : message;
  }
  function stepFromPanels(visible) {
    if (visible('summary') || visible('pricing')) return 'quote';
    if (visible('fragrancePanel')) return 'fragrance';
    return 'design';
  }
  function mount(doc) {
    if (doc.getElementById('journeyProgress')) return;
    const main = doc.querySelector('main');
    if (!main) return;
    const progress = doc.createElement('div'); progress.id = 'journeyProgress';
    progress.setAttribute('role', 'navigation'); progress.setAttribute('aria-label', 'İşlem aşamaları');
    const list = doc.createElement('ol');
    const steps = new Map();
    for (const [key, label] of [['design', 'Tasarım'], ['fragrance', 'Koku'], ['quote', 'Teklif']]) {
      const item = doc.createElement('li'); item.textContent = label; item.dataset.step = key; steps.set(key, item); list.append(item);
    }
    progress.append(list);
    const header = main.querySelector('header');
    if (header) header.after(progress); else main.prepend(progress);
    const help = doc.createElement('section'); help.id = 'uploadRecovery'; help.hidden = true;
    help.setAttribute('aria-label', 'Görsel için yardım');
    const errorText = doc.createElement('p'); errorText.id = 'uploadRecoveryText'; errorText.setAttribute('role', 'alert');
    const actions = doc.createElement('div'); actions.className = 'uploadRecoveryActions';
    const change = doc.createElement('button'); change.type = 'button'; change.id = 'uploadRecoveryChange'; change.className = 'outline'; change.textContent = 'Görseli değiştir';
    change.onclick = () => doc.getElementById('unifiedUpload')?.click();
    const ask = doc.createElement('button'); ask.type = 'button'; ask.id = 'uploadRecoveryHelp'; ask.className = 'outline'; ask.textContent = 'Yardım iste';
    ask.onclick = () => doc.getElementById('contactWhatsApp')?.click();
    actions.append(change, ask);
    const details = doc.createElement('details'); const summary = doc.createElement('summary'); summary.textContent = 'Hata ayrıntısı';
    const original = doc.createElement('p'); original.id = 'uploadRecoveryOriginal'; details.append(summary, original);
    help.append(errorText, actions, details); progress.after(help);
    let previousUploadError = '';
    renderStatus = error => {
      help.hidden = !error;
      if (error) {
        errorText.textContent = error.short; original.textContent = error.raw; details.open = false;
        if (error.raw !== previousUploadError) root.HijyenLabResponsiveJourney?.reveal('uploadRecovery');
      }
      previousUploadError = error?.raw || '';
    };
    const summaryPanel = doc.getElementById('summary');
    const discussion = doc.createElement('div'); discussion.id = 'summaryDiscussion';
    const discuss = doc.createElement('button'); discuss.type = 'button'; discuss.id = 'discussDesign'; discuss.className = 'primary full'; discuss.textContent = 'WhatsApp’tan gönder';
    const note = doc.createElement('p'); note.className = 'hint'; note.textContent = 'Mesajı önce görüp düzenlersiniz. Görsel otomatik gönderilmez; isterseniz JPG’yi indirip WhatsApp’ta kendiniz ekleyebilirsiniz.';
    const discussionError = doc.createElement('p'); discussionError.id = 'summaryDiscussionError'; discussionError.setAttribute('role', 'alert'); discussionError.hidden = true;
    discuss.onclick = () => {
      // Telefonda (dokunmatik ekran) doğrudan HijyenLab WhatsApp sohbeti açılır; mesajda teklif kodu vardır.
      if (isTouch()) {
        const link = root.HijyenLabContactHelp?.summaryDirectLink?.();
        if (link) {
          discussionError.hidden = true;
          root.open(link, '_blank', 'noopener');
          try { root.HijyenLabAtolyeEvents?.send('hl_atolye_whatsapp', { hl_icerik: 'teklif', hl_yontem: 'mesaj' }); } catch { /* ölçüm isteğe bağlı */ }
          return;
        }
      }
      fallback();
    };
    // İkincil, ince düğme: teklif JPG'sini telefonun paylaş menüsüyle gönderir (yalnız dosya paylaşımı destekleniyorsa görünür).
    const shareImage = doc.createElement('button'); shareImage.type = 'button'; shareImage.id = 'shareQuoteImage'; shareImage.className = 'textButton shareQuoteImage'; shareImage.textContent = 'Teklif görselini paylaş';
    shareImage.hidden = !canShareFiles();
    shareImage.onclick = () => {
      const shared = shareQuote(doc);
      if (shared) shared.then(result => { if (result === 'shared') { try { root.HijyenLabAtolyeEvents?.send('hl_atolye_paylas', { hl_yontem: 'sistem', hl_icerik: 'teklif' }); } catch { /* ölçüm isteğe bağlı */ } } });
    };
    const fallback = () => {
      // Bilgisayarda (dosya paylaşımı yok) teklif JPG'si önce indirilir; pencere ataçla eklemeyi anlatır.
      const download = !canShareFiles() && doc.getElementById('downloadQuote');
      const ready = !!download && !download.disabled;
      const opened = root.HijyenLabContactHelp?.openSummaryDraft?.({ attachNote: ready }) === true;
      if (opened && ready) { try { download.click(); } catch { /* Elle indirme düğmesi yerinde kalır. */ } }
      discussionError.hidden = opened;
      if (!opened) discussionError.textContent = 'Tasarım değişmiş olabilir. Teklif önizlemesini yeniden oluşturun.';
    };
    discussion.append(discuss, shareImage, note, discussionError);
    root.HijyenLabContactHelp?.setSummaryHandler?.(() => { if (discuss.disabled) return false; discuss.onclick(); return true; });
    // Tek ana düğme toplamın hemen altında; diğer eylemler (kod, indir, ekibe gönder, düzenle) ikincil olarak altta kalır.
    if (summaryPanel) { const total = doc.getElementById('finalDetails'), back = doc.getElementById('summaryBack'); if (total) total.after(discussion); else if (back) back.before(discussion); else summaryPanel.append(discussion); }
    const visible = id => { const el = doc.getElementById(id); return !!el && !el.hidden; };
    function sync() {
      const current = stepFromPanels(visible);
      const blank = root.HijyenLabPrintMode?.get() === 'unprinted';
      const designLabel = blank ? 'Ürün' : 'Tasarım';
      if (steps.get('design').textContent !== designLabel) steps.get('design').textContent = designLabel;
      if (steps.get('fragrance').hidden !== blank) steps.get('fragrance').hidden = blank;
      for (const [key, item] of steps) {
        if (key === current) { if (item.getAttribute('aria-current') !== 'step') item.setAttribute('aria-current', 'step'); }
        else item.removeAttribute('aria-current');
      }
      let ready = false;
      if (visible('summary')) { try { ready = !!root.getHijyenLabSummaryHelpContext?.(); } catch (_) { /* Invalid/unavailable snapshot fails closed. */ } }
      if (discuss.disabled !== !ready) discuss.disabled = !ready;
    }
    if (root.MutationObserver) new root.MutationObserver(sync).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden', 'src'] });
    doc.addEventListener('input', sync); doc.addEventListener('change', sync);
    doc.addEventListener('hijyenlab:quote-state', sync);
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    const existing = doc.getElementById('status')?.textContent;
    if (existing) onStatus(existing);
    sync();
  }
  function isTouch() { try { return !!root.matchMedia?.('(pointer: coarse)').matches; } catch { return false; } }
  // Telefonda paylaş menüsü: navigator.share({files}) yalnız dokunmatik cihazda ve dosya paylaşımı destekleniyorsa.
  function canShareFiles() {
    const nav = root.navigator;
    try { return !!(nav && nav.share && nav.canShare && root.matchMedia?.('(pointer: coarse)').matches && root.File && nav.canShare({ files: [new root.File([''], 'a.jpg', { type: 'image/jpeg' })] })); } catch { return false; }
  }
  function jpegFile(src) {
    const b64 = String(src).split(',')[1] || '', bin = root.atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    let name = 'HijyenLab-On-Teklif.jpg'; try { name = root.HijyenLabReorder?.fileName?.() || name; } catch { /* kodsuz ad kalır */ }
    return new root.File([bytes], name, { type: 'image/jpeg' });
  }
  // Paylaşım başlatıldıysa Promise ('shared' | 'cancelled' | 'unsupported'), başlatılamadıysa null döner (eski yol kullanılır).
  function shareQuote(doc) {
    if (!canShareFiles()) return null;
    const src = doc.getElementById('quoteImage')?.src || '';
    let text = null; try { text = root.HijyenLabContactHelp?.summaryDraftText?.(); } catch { text = null; }
    if (!text || !src.startsWith('data:image/jpeg')) return null;
    let file; try { file = jpegFile(src); if (!root.navigator.canShare({ files: [file] })) return null; } catch { return null; }
    return root.navigator.share({ files: [file], text }).then(() => 'shared', error => (error && error.name === 'AbortError' ? 'cancelled' : 'unsupported'));
  }
  const api = Object.freeze({ uploadFailure, onStatus, stepFromPanels, mount, canShareFiles, shareQuote, isTouch });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabExperience = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module: Node tests load the catalog with require. */
/* Separate application requests. Feature-gated, explicit consent, no automatic lead capture. */
(function(root){'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EVENTS=['visit','design_started','design_ready','fragrance_selected','quote_viewed','whatsapp_clicked','phone_clicked'];
function capabilities(value){return{leadEnabled:value?.leadEnabled===true&&value.leadConsentVersion==='lead-v1',analyticsEnabled:value?.analyticsEnabled===true&&value.analyticsConsentVersion==='analytics-v1'};}
async function post(path,payload,key,fetcher=root.fetch){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);try{const response=await fetcher(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'same-origin',cache:'no-store',signal:controller.signal});if(!response.ok){let reason;try{reason=await response.json();}catch{}if(['content_blocked','content_review_needed','content_check_unavailable'].includes(reason?.error)){const error=Error('İçerik kontrolü tamamlanmadı; talebiniz gönderilmedi. Metni düzenleyebilir veya destek isteyebilirsiniz.');error.contentSafety=true;throw error;}const failure=Error(response.status===429?'Çok sık deneme yapıldı. Biraz sonra yeniden deneyin.':'Kayıt onayı alınamadı.');failure.rateLimited=response.status===429;throw failure;}const result=await response.json();if(result.accepted!==true||result[key]!==payload[key])throw Error('Kayıt onayı doğrulanamadı.');return result;}finally{clearTimeout(timeout);}}
function createAnalytics({fetcher=root.fetch,uuid=()=>root.crypto.randomUUID(),context=()=>null}={}){let permitted=false,sessionId=null,baseline='';const seen=new Set();function emit(event){if(!permitted||!EVENTS.includes(event))return Promise.resolve(false);const c=context(),productId=['BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI'].includes(c?.productId)?c.productId:null,key=event+'|'+productId;if(seen.has(key))return Promise.resolve(false);seen.add(key);const eventId=uuid();if(!UUID.test(eventId)||!UUID.test(sessionId))return Promise.resolve(false);const payload={eventId,sessionId,consent:{accepted:true,version:'analytics-v1'},event,productId};return post('/api/analytics',payload,'eventId',fetcher).then(()=>true,()=>false);}
return{enable(){if(permitted)return;permitted=true;sessionId=uuid();seen.clear();baseline=context()?.stage||'';emit('visit');},disable(){permitted=false;sessionId=null;seen.clear();baseline='';},emit,observe(){const stage=context()?.stage||'';if(!permitted||stage===baseline)return;baseline=stage;if(['design_ready','quote_viewed'].includes(stage))emit(stage);},isEnabled:()=>permitted};}
function foreignMarket(){return root.HLI18n?.abroad===true;}
// Teklif kodu (reorder.js) ve ekrandaki ön teklif tutarı yalnız açık talep gönderiminde eklenir; görsel ve logo gönderilmez.
// Yurt dışında TL fiyat yoktur. Sunucu kodu sıkı biçimle yeniden doğrular; geçersizse kaydetmez.
const QUOTE_CODE=/^HL-[A-HJ-NP-Z2-9]{6}$/;
function quoteExtras(kind){const out={};let code=null,total=null;try{code=root.HijyenLabReorder?.code?.();}catch{}if(typeof code==='string'&&QUOTE_CODE.test(code))out.quoteCode=code;if(kind==='complete'&&!foreignMarket()){try{total=root.getHijyenLabQuoteTotalSnapshot?.();}catch{}if(total&&Number.isSafeInteger(total.totalKurus)&&total.totalKurus>0&&typeof total.plateIncluded==='boolean')out.quoteTotal={totalKurus:total.totalKurus,plateIncluded:total.plateIncluded};}return out;}
function quoteLines(p){return (typeof p.quoteCode==='string'&&QUOTE_CODE.test(p.quoteCode)?'\nTeklif kodu: '+p.quoteCode:'')+(p.quoteTotal?'\n'+(p.quoteTotal.plateIncluded?'Ön teklif (KDV hariç)':'Ön teklif (KDV ve klişe hariç)')+': '+(p.quoteTotal.totalKurus/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL':'');}
function commercial(){const catalog=root.ProductCatalog||(typeof module!=='undefined'&&module.exports?require('./product-catalog.js'):null);return catalog.commercialSummary();}
function requestError(p){
 const safety=root.HijyenContentSafety?.assessPayload(p);if(safety?.state==='blocked'||safety?.state==='review_needed')return root.HijyenContentSafety.message(safety,'submit');
 if(typeof p?.contact?.contactName!=='string'||!p.contact.contactName.trim())return 'Size ulaşacak kişinin adını yazın.';
 if(p.heaterQuantity!==undefined&&p.heaterQuantity!==null&&(!Number.isSafeInteger(p.heaterQuantity)||p.heaterQuantity<1||p.heaterQuantity>20||p.productId==='BM21'))return 'Isıtıcı adedini kontrol edin (1–20).';
 if(!['printed','unprinted'].includes(p.printMode))return 'Baskılı veya baskısız ürün seçimini kontrol edin.';
 if(typeof p.contact.phone!=='string'||!/^\+?[0-9 ()-]+$/.test(p.contact.phone))return 'Geçerli bir telefon numarası yazın.';
 const digits=p.contact.phone.replace(/\D/g,'');if(digits.length<7||digits.length>15)return 'Geçerli bir telefon numarası yazın.';
 if(p.printMode==='unprinted'){
  if(p.productId==='OSHIBORI'&&p.fragrance!==null&&!['flambau','green_tea','bodrum_mandarin','lemon'].includes(p.fragrance))return 'Geçerli bir Oshibori kokusu seçin.';
  if(commercial().unprintedFragrance[p.productId]&&p.fragrance!==null&&p.fragrance!==commercial().unprintedFragrance[p.productId])return 'Baskısız havlular Flambeau, ıslak mendiller Yeşil çay kokuludur. Ürün bilgisini yeniden kontrol edin.';
  if(p.design!==null)return 'Baskısız talepte tasarım bilgisi gönderilmez. Seçimi yeniden açın.';
  const carton=commercial().cartons[p.productId];
  if(p.quantity!==null&&(!carton||!Number.isSafeInteger(p.quantity)||p.quantity<carton||p.quantity%carton!==0))return 'Baskısız adedi ürünün tam koli katı olarak seçin.';
 }
 // Yurt dışında en az sipariş 1 palettir; 3.000 adet alt sınırı yalnız Türkiye içindir (sunucu da yalnız yurt içinde uygular).
 if(!foreignMarket()&&p.kind==='complete'&&p.productId==='OSHIBORI'&&p.printMode==='printed'&&(!Number.isSafeInteger(p.quantity)||p.quantity<3000))return 'Baskılı Oshibori için en az 3.000 adet seçin.';
 if(p.customFragrance!==undefined&&(typeof p.customFragrance!=='string'||p.customFragrance.length>60||p.fragrance!==null||p.printMode!=='printed'))return 'Özel koku bilgisini kontrol edin (en çok 60 karakter).';
 const customMin=root.Fragrance?.customMinimum?.(p.productId)||(p.productId==='OSHIBORI'?10000:20000);if(p.customFragrance?.trim()&&p.quantity!==null&&(!Number.isSafeInteger(p.quantity)||p.quantity<customMin))return 'Özel koku için en az '+customMin.toLocaleString('tr-TR')+' adet seçin.';
 if(p.kind==='complete'&&(!p.contact.companyName?.trim()||!p.productId||!p.quantity||!(p.fragrance||p.customFragrance?.trim())||(p.printMode==='printed'&&!p.design)))return 'Tam talep için ürün ve teklif adımlarını tamamlayın.';
 return '';
}
// Sunucu yoğunluk freni (429) devreye girerse müşteri kaybolmasın: açık mesaj ve WhatsApp ile devam bağlantısı.
const BUSY_MESSAGE='Şu anda çok sayıda talep geliyor; talebiniz kaydedilemedi. Bilgilerinizi WhatsApp ile hemen iletebilirsiniz.',BUSY_WHATSAPP='Merhaba, teklif talebimi formdan gönderemedim. Talebimi WhatsApp üzerinden iletmek istiyorum.';
function busyWhatsAppLink(p){const help=root.HijyenLabContactHelp;if(!help||typeof help.messageLink!=='function')return '';const products={BM12:'25 × 30 cm rulo havlu',BM11:'30 × 30 cm rulo havlu',BM13:'30 × 35 cm rulo havlu',BM15:'25 × 25 cm rulo havlu',BM545:'20 × 25 cm katlı havlu',BM21:'7 × 12 cm ıslak mendil',OSHIBORI:'22,5 × 24,5 cm Oshibori'};const lines=[BUSY_WHATSAPP];if(products[p?.productId])lines.push('Ürün: '+products[p.productId]);if(Number.isSafeInteger(p?.quantity))lines.push('Adet: '+p.quantity);return help.messageLink(lines.join('\n'));}
const api={capabilities,createAnalytics,post,requestError,quoteExtras,quoteLines,BUSY_MESSAGE,busyWhatsAppLink};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.HijyenLabVisitorRequests=api;
function mount(doc,flags){if(doc.getElementById('visitorRequestDialog')||doc.getElementById('analyticsChoice'))return;
if(flags.analyticsEnabled){const telemetry=createAnalytics({context:()=>root.getHijyenLabAnalyticsContext?.()||null});const block=doc.createElement('section');block.id='analyticsChoice';block.className='visitorPrivacy';block.innerHTML='<label><input id="analyticsConsent" type="checkbox"> Kişisel bilgi içermeyen kullanım ölçümüne izin veriyorum.</label><p class="hint">Yalnız bu sayfadaki izinli oturum, uygulama aşamaları ve iletişim bağlantısı tıklamaları ölçülür. Tıklama, mesaj gönderildiği veya arama yapıldığı anlamına gelmez. İzni kaldırınca yeni ölçüm durur; daha önce gönderilen kayıtlar silinmiş sayılmaz. <a href="kvkk.html" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a></p>';(doc.querySelector('footer')||doc.querySelector('main')).before(block);doc.getElementById('analyticsConsent').onchange=e=>e.target.checked?telemetry.enable():telemetry.disable();doc.addEventListener('change',e=>{if(!telemetry.isEnabled())return;if(['upload','unifiedUpload','photoUpload'].includes(e.target.id))telemetry.emit('design_started');if(e.target.name==='fragrance')telemetry.emit('fragrance_selected');telemetry.observe();});doc.addEventListener('click',e=>{if(!telemetry.isEnabled())return;const a=e.target.closest?.('a[href]');if(a){const href=a.getAttribute('href')||'';if(/^https:\/\/wa\.me\//.test(href))telemetry.emit('whatsapp_clicked');else if(/^tel:/.test(href))telemetry.emit('phone_clicked');}queueMicrotask(()=>telemetry.observe());});const observer=new MutationObserver(()=>telemetry.observe());observer.observe(doc.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['hidden']});}
if(!flags.leadEnabled)return;
const dialog=doc.createElement('dialog');dialog.id='visitorRequestDialog';dialog.className='visitorRequestDialog';dialog.setAttribute('aria-labelledby','visitorRequestTitle');dialog.innerHTML='<h2 id="visitorRequestTitle" tabindex="-1">Talebinizi kontrol edin</h2><p id="visitorRequestKind"></p><label>İşletme adı <input id="requestCompany" maxlength="120" autocomplete="organization"></label><label>Adınız <input id="requestName" maxlength="120" autocomplete="name" required></label><label>Telefon <input id="requestPhone" type="tel" maxlength="32" autocomplete="tel" required></label><details open><summary>Gönderilecek bilgiler</summary><pre id="requestPreview"></pre></details><p class="hint">Görsel dosyanız ve JPG teklif gönderilmez; yalnız aşağıda listelenen metin bilgileri iletilir. E-posta gönderimi ve ödeme yoktur. Bu form sipariş değildir. Bilgiler yalnız HijyenLab’ın yetkili talep paneline iletilir.</p><label class="requestConsent"><input id="requestConsent" type="checkbox"> Yukarıdaki bilgilerle talebimin kaydedilmesine ve talebim için benimle iletişime geçilmesine izin veriyorum.</label><p class="hint">Verilerinizin nasıl işlendiğini <a href="kvkk.html" target="_blank" rel="noopener">KVKK Aydınlatma Metni’nde</a> okuyabilirsiniz.</p><p id="requestStatus" role="status"></p><a id="requestWhatsApp" class="outline full requestWhatsApp waButton" target="_blank" rel="noopener" hidden>WhatsApp ile devam et</a><div class="requestActions"><button id="requestCancel" type="button" class="outline">Vazgeç</button><button id="requestSend" type="button" class="primary">Talebimi gönder</button></div>';
doc.body.append(dialog);let base=null,kind='contact_request',submission=null,busy=false,submitted=false,trigger=null;
const $=id=>doc.getElementById(id);function current(){if(!base)return null;return{...base,contact:{...base.contact,companyName:$('requestCompany').value.trim(),contactName:$('requestName').value.trim(),phone:$('requestPhone').value.trim()}};}
function render(){const p=current();if(!p)return;const c=p.contact;const products={BM12:'25 × 30 cm rulo havlu',BM11:'30 × 30 cm rulo havlu',BM13:'30 × 35 cm rulo havlu',BM15:'25 × 25 cm rulo havlu',BM545:'20 × 25 cm katlı havlu',BM21:'7 × 12 cm ıslak mendil',OSHIBORI:'22,5 × 24,5 cm Oshibori'},fragrances={flambau:'Flambeau çiçeği',green_tea:'Yeşil çay',bodrum_mandarin:'Bodrum mandalinası',lemon:'Limon'};const d=p.design;const detail=p.printMode==='unprinted'?'Baskısız; klişe uygulanmaz':d?.source==='declared'?'Görsel yok · müşteri renk beyanı\nAmbalaj zemini: '+(d.ground==='colored'?'Renkli':'Beyaz')+'\nToplam baskı rengi (beyanınız): '+d.inkCount:d?'Zemin: '+d.background+(d.groundPantone?'\nZemin Pantone kodu: '+d.groundPantone:'')+(Number.isInteger(d.originalInkCount)?'\nÖzgün logo renk sayısı: '+d.originalInkCount+' (önizleme için uyarlandı)':'')+'\nÖn yazı: '+(d.frontText||'Yok')+'\nÖn yazı tipi: '+({simple:'Sade',classic:'Klasik',bold:'Güçlü'}[d.frontTextStyle]||{serif:'Klasik',cursive:'El yazısı','sans-serif':'Sade',monospace:'Eş aralıklı'}[d.frontFont]||d.frontFont)+'\nBelirtilen ön renk: '+(d.frontInkColors.join(', ')||'Kesin renk bilgisi gönderilmiyor')+'\nArka yazılar: '+(d.rearText||'Yok')+'\nArka yazı rengi: '+(d.rearInkColor||'Otomatik')+'\nQR bağlantısı: '+(d.qrEnabled?d.qrUrl:'Yok'):'Henüz yok';$('requestPreview').textContent='Talep türü: '+(kind==='complete'?'Teklif önizlemesi için görüşme':'Kısmi bilgilerle iletişim talebi')+'\nBaskı seçimi: '+({printed:'Baskılı',unprinted:'Baskısız'}[p.printMode]||'Belirtilmedi')+'\nİşletme: '+(c.companyName||'Belirtilmedi')+'\nAd: '+(c.contactName||'Belirtilmedi')+'\nTelefon: '+(c.phone||'Belirtilmedi')+'\nTeslimat: '+([c.province,c.district].filter(Boolean).join(' / ')||'Belirtilmedi')+'\nÜrün: '+(products[p.productId]||'Belirtilmedi')+'\nAdet: '+(p.quantity??'Belirtilmedi')+'\nKoku: '+(p.customFragrance?.trim()?'Özel koku: '+p.customFragrance.trim():fragrances[p.fragrance]||'Belirtilmedi')+quoteLines(p)+'\nTasarım bilgileri: '+detail;$('requestSend').disabled=busy||submitted||!$('requestConsent').checked;}
function open(requestKind,button){if(busy)return;kind=requestKind;try{base=root.getHijyenLabLeadRequestContext?.(kind)||null;if(base)base={...base,...quoteExtras(kind)};}catch{base=null;}if(!base||!base.contact){button.textContent='Güncel tasarımı kontrol edip yeniden deneyin';return;}trigger=button;submission=null;submitted=false;$('requestCompany').value=base.contact.companyName;$('requestName').value=base.contact.contactName;$('requestPhone').value=base.contact.phone;$('requestConsent').checked=false;$('requestStatus').textContent='';$('requestWhatsApp').hidden=true;$('visitorRequestKind').textContent=base.printMode==='unprinted'?'Baskısız ürün talebi: görsel, baskı ve klişe bilgisi gönderilmez.':kind==='complete'?'Tasarımınızı görüşmek için bilgilerinizi iletin.':'Tasarımınız bitmemiş olabilir. Bilinen bilgilerle size ulaşmamızı isteyebilirsiniz.';render();dialog.showModal();$('visitorRequestTitle').focus();}
for(const id of ['requestCompany','requestName','requestPhone'])$(id).oninput=()=>{if(busy)return;submission=null;submitted=false;$('requestConsent').checked=false;$('requestStatus').textContent='Bilgiler değişti. Gönderilecek bilgileri yeniden kontrol edip izin verin.';render();};$('requestConsent').onchange=render;
$('requestCancel').onclick=()=>{if(!busy)dialog.close();};dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});dialog.addEventListener('close',()=>trigger?.focus());
$('requestSend').onclick=async()=>{if(busy||submitted||!$('requestConsent').checked)return;const candidate=current(),error=requestError(candidate);if(error){$('requestStatus').textContent=error;return;}let fresh;try{fresh=root.getHijyenLabLeadRequestContext?.(kind);if(fresh)fresh={...fresh,...quoteExtras(kind)};}catch{}if(!fresh||JSON.stringify({...fresh,contact:{province:fresh.contact?.province,district:fresh.contact?.district}})!==JSON.stringify({...base,contact:{province:base.contact?.province,district:base.contact?.district}})){$('requestStatus').textContent='Ürün veya tasarım bilgileri değişti. Talep penceresini kapatıp güncel bilgilerle yeniden açın.';return;}if(!submission)submission={...candidate,requestId:root.crypto.randomUUID(),consent:{accepted:true,version:'lead-v1'}};busy=true;$('requestCancel').disabled=true;$('requestConsent').disabled=true;for(const id of ['requestCompany','requestName','requestPhone'])$(id).disabled=true;$('requestStatus').textContent='Talebiniz iletiliyor…';render();try{const result=await post('/api/leads',submission,'requestId');submitted=true;root.HijyenLabAtolyeEvents?.send('hl_atolye_teklif',{hl_adim:'talep'});root.HijyenLabStepHistory?.markSent();$('requestStatus').textContent='Talebiniz kaydedildi. Talep numarası: '+result.requestId;}catch(error){const link=error.rateLimited?busyWhatsAppLink(submission):'';$('requestStatus').textContent=error.contentSafety?error.message:error.rateLimited?BUSY_MESSAGE:'Talebinizin kaydedildiği doğrulanamadı. Aynı bilgilerle yeniden deneyebilirsiniz.';if(link)$('requestWhatsApp').href=link;$('requestWhatsApp').hidden=!link;}finally{busy=false;$('requestCancel').disabled=false;$('requestConsent').disabled=false;for(const id of ['requestCompany','requestName','requestPhone'])$(id).disabled=false;render();}};
// Yabancı dilde (yurt dışı pazar) "Bana ulaşın" gösterilmez: bu yol pazar, dil ve e-posta taşımaz;
// yurt dışı müşteri yalnız yurt dışı teklif formunu (foreign-market.js) kullanır. Türkçe akış değişmez.
if(!foreignMarket()){const help=doc.createElement('button');help.type='button';help.id='requestContact';help.className='textButton';help.textContent='Bana ulaşın';help.onclick=()=>open('contact_request',help);(doc.querySelector('#contactHelp .contactHelpActions')||doc.getElementById('contactHelp')||doc.querySelector('footer')).append(help);}
const complete=doc.createElement('button');complete.type='button';complete.id='requestComplete';complete.className='outline full';complete.textContent='Talebimi HijyenLab’a ilet';complete.onclick=()=>open('complete',complete);doc.getElementById('summary').append(complete);function sync(){let ready=false;try{ready=!!root.getHijyenLabLeadRequestContext?.('complete');}catch{}complete.disabled=!ready;}new MutationObserver(sync).observe(doc.getElementById('summary'),{subtree:true,attributes:true,attributeFilter:['hidden','src']});root.addEventListener('hijyenlab:quote-state',sync);sync();}
api.mount=mount;
if(typeof document!=='undefined'){const footer=document.querySelector('footer');if(footer&&!document.getElementById('privacyLink')){const link=document.createElement('a');link.id='privacyLink';link.href='kvkk.html';link.target='_blank';link.rel='noopener';link.textContent='KVKK Aydınlatma Metni';footer.append(' · ',link);}}
if(typeof document!=='undefined')root.fetch('/api/lead-capabilities',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null).then(value=>{const flags=capabilities(value);if(flags.leadEnabled||flags.analyticsEnabled)mount(document,flags);}).catch(()=>{});
})(globalThis);
;
/* Presentation only: keep existing handlers, values, approvals and commercial rules. */
(function (root) {
  'use strict';
  function priceChange(before, after) {
    // Yurt dışında (?lang≠tr) TL fiyat ve Türkiye minimumu gösterilmez.
    if (!before || !after || root.HLI18n?.abroad) return '';
    const parts = [];
    const reason = before.product !== after.product ? 'Ürün seçimi değişti.' : before.ground !== after.ground ? (after.ground === 'white' ? 'Beyaz zemin seçildi.' : 'Renkli / Pantone zemin seçildi.') : '';
    if (before.minimum !== after.minimum) parts.push('Minimum sipariş ' + after.minimum.toLocaleString('tr-TR') + ' adet.');
    if (before.unit !== after.unit) parts.push('Ürün birim bedeli ' + (after.unit / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL (KDV hariç).');
    if (!parts.length) return '';
    return [reason, ...parts, 'Klişe ve kargo ayrıca hesaplanır.'].filter(Boolean).join(' ');
  }
  function primaryId(context) {
    if (context.stage !== 'design') return ({ summary: 'discussDesign', pricing: 'review', fragrancePanel: 'fragranceContinue', photoEditor: 'confirmPhoto', whiteCarrierPanel: 'acceptWhiteCarrier', rearPreview: context.sponsorReview ? 'acceptRearSponsor' : context.rearEmpty ? 'skipEmptyRear' : 'rearToPrice' })[context.stage];
    if (context.productRetry) return 'retryProductAsset';
    if (context.productReview) return 'approveProductLayout';
    if (context.unprinted) return 'next';
    if (context.inkReview) return 'approveInk';
    return context.hasDesign && !context.blocked ? 'next' : 'focusUpload';
  }
  function mount(doc) {
    if (doc.getElementById('commercialChange')) return;
    const main = doc.querySelector('main'); if (!main) return;
    const get = id => doc.getElementById(id);
    const upload = doc.querySelector('.simplePrimary label'); if (upload) {
      upload.id = 'focusUpload'; upload.tabIndex = 0; upload.setAttribute('role', 'button');
      upload.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); get('unifiedUpload')?.click(); } });
    }
    const note = doc.createElement('p'); note.id = 'commercialChange'; note.className = 'commercialChange'; note.setAttribute('role', 'status'); note.setAttribute('aria-live', 'polite'); note.setAttribute('aria-atomic', 'true');
    // One persistent live region, never inserted repeatedly during input.
    get('journeyProgress')?.after(note);
    let noteBasis = null;
    function wrap(id, title, nodes) {
      nodes = nodes.filter(Boolean); if (!nodes.length) return;
      const details = doc.createElement('details'); details.id = id; details.className = 'focusAdvanced';
      const summary = doc.createElement('summary'); summary.textContent = title; details.append(summary);
      nodes[0].before(details); details.append(...nodes); return details;
    }
    for (const prefix of ['bg', 'text']) {
      const label = get(prefix + 'Pantone')?.closest('label'), result = get(prefix + 'PantoneResult');
      wrap(prefix + 'PantoneOptions', 'Pantone kodu / baskı renk referansı (isteğe bağlı)', [label, result, result?.nextElementSibling?.matches('.pantoneNote') ? result.nextElementSibling : null]);
    }
    const sponsor = get('rearSponsorUpload')?.closest('details');
    const rearAdvanced = wrap('rearAdvancedOptions', 'QR ve sponsor logosu (isteğe bağlı)', [sponsor, get('rearQrEnabled')?.closest('label'), get('rearQrFields')]);
    const layout = get('simpleDetails')?.querySelector('summary'); if (layout) layout.textContent = 'Görsel boyutu, konum ve diğer detaylar';
    function visible(node) {
      if (!node || node.closest('[hidden]')) return false;
      for (let p = node.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS' && !p.open) return false;
      return true;
    }
    let previousRecovery = '';
    function sync() {
      // Notices describe a specific commercial snapshot, not the last click forever.
      // Async upload/accept/reset/restore may finish after the input event's timer.
      if (note.textContent && noteBasis !== JSON.stringify(commercialSnapshot())) {
        note.textContent = ''; noteBasis = null;
      }
      // Open on newly restored/added content or a newly surfaced recovery state, not on every render.
      for (const [id, used] of [['bgPantoneOptions', !!get('bgPantone')?.value], ['textPantoneOptions', !!get('textPantone')?.value], ['rearAdvancedOptions', !!get('rearQrEnabled')?.checked || !!get('rearSponsorName')?.textContent || !get('rearSponsorReview')?.hidden || !get('rearSponsorWarning')?.hidden]]) {
        const details = get(id); if (!details) continue;
        if (used && details.dataset.used !== 'true') details.open = true;
        details.dataset.used = String(used);
        const summary = details.querySelector('summary');
        if (summary && !summary.dataset.base) summary.dataset.base = summary.textContent;
        const label = summary?.dataset.base + (used ? ' · Kullanılıyor' : '');
        if (summary && summary.textContent !== label) summary.textContent = label;
      }
      const recovery = ['rearSponsorReview', 'rearSponsorWarning', 'retryRearSponsor', 'rearEditorError'].map(id => {
        const el = get(id); return el && !el.hidden ? id + ':' + (el.textContent || '') : '';
      }).filter(Boolean).join('|');
      if (recovery && recovery !== previousRecovery && rearAdvanced) {
        rearAdvanced.open = true;
        if (sponsor) sponsor.open = true;
        if (get('rearEditor')) get('rearEditor').open = true;
      }
      previousRecovery = recovery;
      const stage = ['summary', 'pricing', 'fragrancePanel', 'whiteCarrierPanel', 'photoEditor', 'pdfPicker', 'rearPreview', 'design'].find(id => visible(get(id)));
      // Contact typing must not prepare/compose artwork just to choose a pricing CTA.
      // Actual navigation and quote generation retain their full readiness checks.
      const context = { stage, unprinted: root.HijyenLabPrintMode?.get() === 'unprinted', hasDesign: typeof state !== 'undefined' && !!(state.logo || state.photoLayout), blocked: stage === 'design' && typeof designIssue === 'function' && designIssue(), productRetry: visible(get('retryProductAsset')), productReview: visible(get('approveProductLayout')) && !get('approveProductLayout').disabled, inkReview: visible(get('approveInk')), sponsorReview: visible(get('acceptRearSponsor')), rearEmpty: visible(get('skipEmptyRear')) };
      const activeDialog = main.querySelector('dialog[open]');
      const chosen = activeDialog ? [...activeDialog.querySelectorAll('.primary')].find(el => visible(el) && !el.disabled) : get(primaryId(context));
      const candidates = new Set([...main.querySelectorAll('.primary'), ...main.querySelectorAll('[data-focus-action]'), chosen].filter(Boolean));
      for (const el of candidates) {
        el.dataset.focusAction = 'true';
        el.classList.toggle('focusPrimary', el === chosen);
        el.classList.toggle('focusSecondary', el !== chosen);
      }
    }
    function commercialSnapshot() {
      if (typeof state === 'undefined' || typeof productRules !== 'function' || ((state.photoLayout || state.quoteSource==='source-reference') && state.photoQuoteBg === 'unknown')) return null;
      const rules = productRules(), white = effectiveBackground() === '#ffffff';
      return { mode: root.HijyenLabPrintMode?.get() || 'printed', product: rules.product, ground: white ? 'white' : 'colored', minimum: white ? rules.minimum.white : rules.minimum.colored, unit: white ? rules.whiteUnitKurus : rules.coloredUnitKurus };
    }
    // Capture before the existing handler, compare afterwards. No initial-load announcements or network work.
    let changePending = false, changeTicket = 0;
    function userChange(event) {
      if (!event.isTrusted || changePending) return;
      const before = commercialSnapshot(), ticket = ++changeTicket;
      changePending = true;
      // A macrotask runs after target handlers. Browser capture-listener microtasks
      // may run before those handlers; coalesce input/change without losing the first basis.
      root.setTimeout(() => {
        if (ticket !== changeTicket) return;
        changePending = false;
        const after = commercialSnapshot(), message = priceChange(before, after);
        if (!after) { if (note.textContent) note.textContent = ''; noteBasis = null; }
        else if (message) {
          noteBasis = JSON.stringify(after);
          if (note.textContent !== message) note.textContent = message;
        }
        sync();
      }, 0);
    }
    for (const type of ['click', 'input', 'change']) doc.addEventListener(type, userChange, true);
    new root.MutationObserver(sync).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden', 'disabled', 'open'], childList: false });
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    root.addEventListener?.('hijyenlab:quote-state', sync);
    sync();
  }
  const api = { priceChange, primaryId, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabCustomerFocus = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Visual composition only: reuse the real preview, upload label and all existing controls. */
(function (root) {
  'use strict';
  const DELIVERY_DAYS = 25;
  function deliveryDate(now, days = DELIVERY_DAYS) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
    // Tarih sayfanın diline göre yazılır (ör. Almanca '5. Januar 2027'); Türkçede '5 Ocak 2027'.
    const locale = (root.HLI18n && root.HLI18n.foreign && root.HLI18n.locale) || 'tr-TR';
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function deliveryText(now, productId) {
    if (productId === 'OSHIBORI') return 'Oshibori için teslim tarihi sipariş aşamasında teyit edilir.';
    return 'Bugün onaylarsanız tahmini teslim: ' + deliveryDate(now) + ' (' + DELIVERY_DAYS + ' takvim günü).';
  }
  function isOpening(value, designVisible, unprinted = false) {
    return !unprinted && !!designVisible && !value.logoDesign && !value.textDesign && !value.logo && !value.photoLayout && !value.sourcePhoto && !value.designProcessing && !value.designBlocked && !value.screenSelectionRequired;
  }
  function mount(doc) {
    if (doc.getElementById('welcomeIntro')) return;
    const main = doc.querySelector('main'), picker = doc.querySelector('.productPicker'), design = doc.getElementById('design');
    if (!main || !picker || !design) return;
    main.classList.add('atelierLayout');
    const intro = doc.createElement('section'); intro.id = 'welcomeIntro'; intro.setAttribute('aria-labelledby', 'welcomeTitle');
    const eyebrow = doc.createElement('p'); eyebrow.className = 'welcomeEyebrow'; eyebrow.textContent = 'HijyenLab Tasarım Atölyesi';
    const title = doc.createElement('h1'); title.id = 'welcomeTitle'; title.textContent = 'Elinizdeki her logo görselinden ıslak havlu ve ıslak mendil tasarımı';
    const description = doc.createElement('p'); description.className = 'welcomeDescription'; description.textContent = 'Dosya, fotoğraf, ekran görüntüsü.';
    const delivery = doc.createElement('p'); delivery.id = 'welcomeDelivery';
    intro.append(eyebrow, title, description, delivery); picker.before(intro);
    const upload = doc.querySelector('.simplePrimary label'), originalUploadText = upload?.textContent;
    const hint = doc.createElement('p'); hint.id = 'welcomeUploadHint'; hint.textContent = 'Görseliniz yoksa renk sayısını belirterek ilerleyin.';
    doc.querySelector('.simplePrimary')?.after(hint);
    const draft = doc.getElementById('draftPanel'); let draftOptions = null, draftSummary = null, previousDraftAttention = '';
    if (draft) {
      draftOptions = doc.createElement('details'); draftOptions.id = 'welcomeDraftOptions';
      draftSummary = doc.createElement('summary'); draftSummary.textContent = 'Taslak saklama ve devam etme';
      draftOptions.append(draftSummary, draft);
      const status = doc.getElementById('status'); if (status) status.before(draftOptions); else main.append(draftOptions);
    }
    function sync() {
      const unprinted = root.HijyenLabPrintMode?.get() === 'unprinted';
      const opening = isOpening(typeof state === 'undefined' ? {} : state, !design.hidden, unprinted);
      main.classList.toggle('unprintedMode', unprinted);
      main.classList.toggle('welcomeEmpty', opening);
      if (intro.hidden === opening) intro.hidden = !opening;
      const when = deliveryText(new Date(), root.selectedProductId);
      if (delivery.textContent !== when) delivery.textContent = when;
      if (hint.hidden === opening) hint.hidden = !opening;
      const label = opening ? 'Logo veya görsel yükle' : originalUploadText;
      if (upload && upload.textContent !== label) upload.textContent = label;
      if (draftOptions) {
        const restore = doc.getElementById('restoreDraft'), status = doc.getElementById('draftStatus')?.textContent || '';
        const hasRestore = !!restore && !restore.hidden;
        const attention = /okunamadı|kaydedilemedi|doğrulanamadı|durduruldu|yüklenemedi/.test(status) ? status : hasRestore ? 'restore' : '';
        if (attention && attention !== previousDraftAttention) draftOptions.open = true;
        previousDraftAttention = attention;
        const summary = hasRestore ? 'Kaydedilmiş taslağınız var · Devam et' : doc.getElementById('draftConsent')?.checked ? 'Taslak saklama açık · Bu cihazda' : 'Taslak saklama ve devam etme';
        if (draftSummary.textContent !== summary) draftSummary.textContent = summary;
      }
    }
    new root.MutationObserver(sync).observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'disabled'] });
    doc.addEventListener('change', sync); doc.addEventListener('input', sync);
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    sync();
  }
  const api = { isOpening, mount, deliveryDate, deliveryText, DELIVERY_DAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabWelcome = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Free sample request: customer fills name, phone, address and interests; the message opens in
 * WhatsApp for the customer to send. Nothing is stored or sent automatically; no quantity is promised. */
(function (root) {
  'use strict';
  const PRODUCTS = Object.freeze([
    ['BM12', '25 × 30 cm Rulo Islak Havlu'], ['BM11', '30 × 30 cm Rulo Islak Havlu'], ['BM13', '30 × 35 cm Rulo Islak Havlu'],
    ['BM15', '25 × 25 cm Rulo Islak Havlu'], ['BM545', '20 × 25 cm Katlı Islak Havlu'], ['BM21', '7 × 12 cm Islak Mendil'],
    ['OSHIBORI', 'Oshibori Pamuk Havlu']
  ].map(Object.freeze));
  const SCENTS = Object.freeze([['flambau', 'Flambeau çiçeği'], ['green_tea', 'Yeşil çay'], ['bodrum_mandarin', 'Bodrum mandalinası'], ['lemon', 'Limon']].map(Object.freeze));
  const PHONE = '905425699869';
  const clean = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

  function validate(input) {
    const name = clean(input.name, 80), phone = clean(input.phone, 25), address = clean(input.address, 300);
    if (name.length < 3 || !/\s/.test(name)) return { field: 'sampleName', message: 'Adınızı ve soyadınızı yazın.' };
    const digits = phone.replace(/\D/g, '');
    if (!/^\+?[0-9 ()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) return { field: 'samplePhone', message: 'Geçerli bir telefon numarası yazın.' };
    if (address.length < 10) return { field: 'sampleAddress', message: 'Numunenin gönderileceği açık adresi yazın.' };
    const products = (input.products || []).filter(id => PRODUCTS.some(p => p[0] === id));
    if (!products.length) return { field: 'sampleProducts', message: 'İlgilendiğiniz en az bir ürünü işaretleyin.' };
    return null;
  }

  function message(input) {
    const products = PRODUCTS.filter(p => (input.products || []).includes(p[0])).map(p => p[1]);
    const scents = SCENTS.filter(s => (input.scents || []).includes(s[0])).map(s => s[1]);
    return ['Merhaba, ücretsiz numune talep etmek istiyorum.',
      'Ad soyad: ' + clean(input.name, 80),
      'Telefon: ' + clean(input.phone, 25),
      'Adres: ' + clean(input.address, 300),
      'İlgilendiğim ürünler: ' + products.join(', '),
      'Koku tercihim: ' + (scents.length ? scents.join(', ') : 'Fark etmez')].join('\n');
  }

  function link(input) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(message(input))); }

  function mount(doc) {
    if (doc.getElementById('sampleRequest')) return;
    const main = doc.querySelector('main'); if (!main) return;
    const box = doc.createElement('details'); box.id = 'sampleRequest';
    const summary = doc.createElement('summary'); summary.textContent = 'Ücretsiz numune isteyin';
    const intro = doc.createElement('p'); intro.className = 'sampleIntro';
    intro.textContent = 'Ürünlerimizi önce elinizde görmek isterseniz bilgilerinizi bırakın. Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler.';
    const form = doc.createElement('form'); form.id = 'sampleForm'; form.noValidate = true;
    const field = (id, label, tag, attrs) => {
      const wrap = doc.createElement('label'); wrap.textContent = label;
      const el = doc.createElement(tag); el.id = id; for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      wrap.append(el); form.append(wrap); return el;
    };
    field('sampleName', 'Ad soyad', 'input', { type: 'text', autocomplete: 'name', maxlength: '80' });
    field('samplePhone', 'Telefon', 'input', { type: 'tel', autocomplete: 'tel', inputmode: 'tel', maxlength: '25' });
    field('sampleAddress', 'Adres', 'textarea', { autocomplete: 'street-address', rows: '3', maxlength: '300' });
    const group = (id, legend, items, name) => {
      const set = doc.createElement('fieldset'); set.id = id;
      const lg = doc.createElement('legend'); lg.textContent = legend; set.append(lg);
      for (const [value, text] of items) {
        const l = doc.createElement('label'), c = doc.createElement('input');
        c.type = 'checkbox'; c.name = name; c.value = value; l.append(c, doc.createTextNode(' ' + text)); set.append(l);
      }
      form.append(set);
    };
    group('sampleProducts', 'İlgilendiğiniz ürünler', PRODUCTS, 'sampleProduct');
    group('sampleScents', 'Koku tercihiniz (isteğe bağlı)', SCENTS, 'sampleScent');
    const error = doc.createElement('p'); error.id = 'sampleError'; error.setAttribute('role', 'alert'); error.hidden = true;
    const send = doc.createElement('button'); send.type = 'submit'; send.className = 'primary waButton'; send.textContent = 'WhatsApp ile gönder';
    const note = doc.createElement('small'); note.textContent = 'Bilgileriniz kaydedilmez; mesaj WhatsApp\'ta açılır, siz gönderirsiniz.';
    form.append(error, send, note);
    box.append(summary, intro, form);
    const contact = doc.getElementById('contactHelp');
    if (contact && contact.parentElement === main) contact.before(box); else main.append(box);

    const read = () => ({
      name: doc.getElementById('sampleName').value, phone: doc.getElementById('samplePhone').value, address: doc.getElementById('sampleAddress').value,
      products: [...form.querySelectorAll('input[name=sampleProduct]:checked')].map(c => c.value),
      scents: [...form.querySelectorAll('input[name=sampleScent]:checked')].map(c => c.value)
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = read(), problem = validate(input);
      if (problem) {
        error.textContent = problem.message; error.hidden = false;
        const target = doc.getElementById(problem.field); (target.querySelector?.('input') || target).focus();
        return;
      }
      error.hidden = true;
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_numune'); } catch { /* ölçüm isteğe bağlı */ }
      root.open(link(input), '_blank', 'noopener');
    });
    const opener = doc.createElement('button'); opener.type = 'button'; opener.id = 'sampleOpener'; opener.className = 'linkButton';
    opener.textContent = 'Önce ürünü görmek ister misiniz? Ücretsiz numune isteyin';
    opener.addEventListener('click', () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); doc.getElementById('sampleName').focus({ preventScroll: true }); });
    // Ana siteden komutla açma (atolye-events.js, {type:'hl_site', komut:'numune'}): tasarım korunur, yalnız form açılıp gösterilir.
    openForm = () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); return true; };
    doc.getElementById('welcomeDelivery')?.after(opener);
    // Ana siteden doğrudan numune formu: ?numune=1 (ya da #numune) ile form açık gelir ve görünür alana kaydırılır.
    if (wantsSample(root.location)) {
      box.open = true;
      // ?urun=KOD de geldiyse o ürünün kutusu işaretli gelir; numune listesinde olmayan kod (ör. BM41) yok sayılır.
      const pre = sampleProduct(root.location);
      if (pre) for (const c of form.querySelectorAll('input[name=sampleProduct]')) if (c.value === pre) c.checked = true;
      const show = () => box.scrollIntoView({ block: 'start' });
      if (doc.readyState === 'complete') root.setTimeout(show, 0); else root.addEventListener('load', show, { once: true });
    }
  }
  let openForm = null;
  function open() { return openForm ? openForm() : false; }
  function wantsSample(loc) {
    try { return !!loc && (new URLSearchParams(loc.search || '').get('numune') === '1' || loc.hash === '#numune'); } catch { return false; }
  }

  // Numune adresindeki ürün kodu: yalnız numune isteniyorsa ve kod PRODUCTS listesindeyse döner, yoksa ''.
  function sampleProduct(loc) {
    if (!wantsSample(loc)) return '';
    try { const id = String(new URLSearchParams(loc.search || '').get('urun') || '').trim().toUpperCase(); return PRODUCTS.some(p => p[0] === id) ? id : ''; } catch { return ''; }
  }

  const api = { PRODUCTS, SCENTS, validate, message, link, mount, wantsSample, sampleProduct, open };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabSampleRequest = api;
    const start = () => mount(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Reorder without an account: the quote summary gets an order code and a link. Opening the link shows the
 * same product, scent and last quantity; the customer changes the quantity and sends a WhatsApp message.
 * The link carries no image and no personal data. The design image is kept on this device only when the
 * customer already turned on draft saving. */
(function (root) {
  'use strict';
  const PRODUCTS = ['BM12', 'BM11', 'BM13', 'BM15', 'BM545', 'BM21', 'OSHIBORI'];
  const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const CODE = /^HL-[A-HJ-NP-Z2-9]{6}$/;
  const PHONE = '905425699869';
  const DB = 'hijyenlab-reorder', STORE = 'designs';
  const clean = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';

  function newCode(random = n => root.crypto.getRandomValues(new Uint8Array(n))) {
    return 'HL-' + [...random(6)].map(b => ALPHABET[b % ALPHABET.length]).join('');
  }
  function b64(text) { return root.btoa(unescape(encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(text)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(text) { return decodeURIComponent(escape(root.atob(text.replace(/-/g, '+').replace(/_/g, '/')))); }

  function normalize(o) {
    if (!o || o.v !== 1 || !CODE.test(o.c) || !PRODUCTS.includes(o.p) || !Number.isSafeInteger(o.q) || o.q < 1 || o.q > 1000000 || !['printed', 'unprinted'].includes(o.m)) return null;
    const label = clean(o.l, 140), fragrance = clean(o.f, 140);
    if (!label) return null;
    return { v: 1, c: o.c, p: o.p, l: label, f: fragrance, q: o.q, m: o.m };
  }
  function encode(order) { const n = normalize(order); return n ? b64(JSON.stringify(n)) : null; }
  function decode(token) { try { return normalize(JSON.parse(unb64(String(token)))); } catch { return null; } }
  function linkFor(order, base) { const t = encode(order); return t ? base.split('#')[0] + '#tekrar=' + t : null; }
  function fromHash(hash) { const m = /^#tekrar=([A-Za-z0-9_-]{10,800})$/.exec(hash || ''); return m ? decode(m[1]) : null; }

  function message(order, quantity) {
    return ['Merhaba, tekrar sipariş vermek istiyorum.', 'Teklif kodu: ' + order.c, 'Ürün: ' + (order.m === 'unprinted' ? 'Baskısız · ' : '') + order.l,
      'Koku: ' + (order.f || 'Belirtilmedi'), 'Adet: ' + quantity.toLocaleString('tr-TR'), 'Önceki adet: ' + order.q.toLocaleString('tr-TR')].join('\n');
  }

  function withStore(mode, fn) {
    return new Promise((resolve, reject) => {
      if (!root.indexedDB) return reject(Error('no idb'));
      const req = root.indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'code' });
      req.onerror = () => reject(req.error);
      req.onsuccess = () => { const db = req.result, tx = db.transaction(STORE, mode), r = fn(tx.objectStore(STORE)); tx.oncomplete = () => { db.close(); resolve(r && r.result); }; tx.onerror = () => { db.close(); reject(tx.error); }; };
    });
  }
  const saveImage = (code, image) => withStore('readwrite', s => s.put({ code, image, at: Date.now() }));
  const loadImage = code => withStore('readonly', s => s.get(code));

  let current = null, currentKey = '';
  function code() { return current ? current.c : null; }
  // Aynı teklif bilgisi için aynı kodu verir; bilgi değişince yeni kod üretir. Teklif görseli, mesaj ve tekrar sipariş aynı kodu kullanır.
  function ensure(o) {
    if (!o || !PRODUCTS.includes(o.p)) return null;
    const key = JSON.stringify([o.p, o.l, o.f, o.q, o.m]);
    if (key !== currentKey || !current) {
      const next = normalize({ v: 1, c: newCode(), p: o.p, l: o.l, f: o.f, q: o.q, m: o.m || 'printed' });
      if (!next) return null;
      current = next; currentKey = key;
    }
    return current.c;
  }
  function fileName() { const c = code(); return c ? 'HijyenLab-On-Teklif-' + c + '.jpg' : 'HijyenLab-On-Teklif.jpg'; }

  function mount(doc) {
    const summary = doc.getElementById('summary');
    if (summary && !doc.getElementById('reorderPanel')) {
      const panel = doc.createElement('section'); panel.id = 'reorderPanel'; panel.hidden = true;
      const h = doc.createElement('h2'); h.textContent = 'Teklif kodunuz';
      const codeEl = doc.createElement('p'); codeEl.id = 'reorderCode';
      const p = doc.createElement('p'); p.className = 'hint'; p.textContent = 'Bu bağlantıyı saklayın. Aynı ürünü tekrar istediğinizde bağlantıyı açın, sadece adedi yazın.';
      const row = doc.createElement('div'); row.className = 'reorderRow';
      const input = doc.createElement('input'); input.id = 'reorderLink'; input.readOnly = true; input.setAttribute('aria-label', 'Tekrar sipariş bağlantısı');
      const copy = doc.createElement('button'); copy.type = 'button'; copy.className = 'outline'; copy.textContent = 'Bağlantıyı kopyala';
      const done = doc.createElement('small'); done.id = 'reorderCopied'; done.setAttribute('role', 'status');
      copy.addEventListener('click', async () => {
        try { await root.navigator.clipboard.writeText(input.value); done.textContent = 'Kopyalandı.'; }
        catch { input.select(); done.textContent = 'Bağlantıyı seçtik; uzun basıp kopyalayabilirsiniz.'; }
      });
      row.append(input, copy); panel.append(h, codeEl, p, row, done);
      (doc.getElementById('summaryDiscussion') || doc.getElementById('finalDetails') || summary.firstChild).after(panel);
      const sync = () => {
        let ctx = null; try { ctx = root.getHijyenLabSummaryHelpContext?.(); } catch { ctx = null; }
        const pid = root.selectedProductId;
        // Madde 14: özet gizliyken kod silinmez; teklif görseli çizilirken ensure() ile oluşan kod burada da aynı kalır.
        if (!ctx || !PRODUCTS.includes(pid)) { if (!panel.hidden) panel.hidden = true; return; }
        if (!ensure({ p: pid, l: ctx.product, f: ctx.fragrance, q: ctx.quantity, m: ctx.printMode })) { panel.hidden = true; return; }
        if (codeEl.textContent !== current.c) {
          codeEl.textContent = current.c; input.value = linkFor(current, root.location.href); done.textContent = '';
          const img = doc.getElementById('finalImage')?.src;
          if (doc.getElementById('draftConsent')?.checked && img && img.startsWith('data:image/')) saveImage(current.c, img).catch(() => {});
        }
        if (panel.hidden) panel.hidden = false;
      };
      new root.MutationObserver(sync).observe(summary, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'src'] });
      sync();
    }
    const order = fromHash(root.location.hash);
    if (order && !doc.getElementById('reorderIncoming')) showIncoming(doc, order);
  }

  function minimumFor(order) {
    let rules = null; try { rules = root.ProductCatalog && order.p ? root.ProductCatalog.rules(order.p) : null; } catch { rules = null; }
    const m = rules ? (order.m === 'unprinted' ? rules.unitsPerBox : rules.minimum && rules.minimum.white) : null;
    return Number.isSafeInteger(m) && m > 0 ? m : 1;
  }

  function showIncoming(doc, order) {
    const main = doc.querySelector('main'); if (!main) return;
    const box = doc.createElement('section'); box.id = 'reorderIncoming';
    const h = doc.createElement('h2'); h.textContent = 'Tekrar sipariş · ' + order.c;
    const figure = doc.createElement('img'); figure.id = 'reorderImage'; figure.alt = 'Önceki tasarımınız'; figure.hidden = true;
    const facts = doc.createElement('p');
    facts.textContent = (order.m === 'unprinted' ? 'Baskısız · ' : '') + order.l + ' · Koku: ' + (order.f || 'Belirtilmedi') + ' · Önceki adet: ' + order.q.toLocaleString('tr-TR');
    const label = doc.createElement('label'); label.textContent = 'Yeni adet';
    const qty = doc.createElement('input'); qty.id = 'reorderQty'; qty.type = 'number'; qty.min = '1'; qty.max = '1000000'; qty.step = '1'; qty.value = String(order.q); qty.inputMode = 'numeric';
    // Ürünün en düşük adedi: baskılıda beyaz zemin minimumu, baskısızda bir koli. Renkli zemin minimumu ekip teyidinde.
    const minimum = minimumFor(order); qty.min = String(minimum);
    label.append(qty);
    const error = doc.createElement('p'); error.id = 'reorderError'; error.setAttribute('role', 'alert'); error.hidden = true;
    const send = doc.createElement('button'); send.type = 'button'; send.className = 'primary waButton'; send.textContent = 'WhatsApp ile tekrar sipariş ver';
    const note = doc.createElement('small'); note.textContent = 'Ekibimiz teklif kodunu önceki tasarımınızla eşleştirir. Fiyat ve minimum adet güncel listeye göre teyit edilir.';
    send.addEventListener('click', () => {
      const n = Number(qty.value);
      if (!Number.isSafeInteger(n) || n < 1 || n > 1000000) { error.textContent = 'Geçerli bir adet yazın.'; error.hidden = false; qty.focus(); return; }
      if (n < minimum) { error.textContent = 'En az ' + minimum.toLocaleString('tr-TR') + ' adet sipariş verilebilir.'; error.hidden = false; qty.focus(); return; }
      error.hidden = true;
      root.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent((globalThis.HLI18n?globalThis.HLI18n.message:String)(message(order, n))), '_blank', 'noopener');
    });
    const other = doc.createElement('button'); other.type = 'button'; other.className = 'linkButton'; other.textContent = 'Yeni tasarım yapmak istiyorum';
    other.addEventListener('click', () => { box.remove(); try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch {} });
    box.append(h, figure, facts, label, error, send, note, other);
    const nav = main.querySelector('nav'); if (nav) nav.before(box); else main.prepend(box);
    loadImage(order.c).then(rec => { if (rec && typeof rec.image === 'string' && rec.image.startsWith('data:image/')) { figure.src = rec.image; figure.hidden = false; } }).catch(() => {});
  }

  const api = { newCode, encode, decode, linkFor, fromHash, message, normalize, minimumFor, code, ensure, fileName, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabReorder = api;
    const start = () => mount(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Optional towel warmer offer shown under every quote except the 7 × 12 wet wipe (BM21).
 * It is never part of the quote total. Facts come from the approved sales-assistant price list
 * (ek_urunler.ISITICI_RTD23A) and its product notes; no warranty, UV or sterilisation claims.
 * 11 Aralık 2026 site sahibi kararı: liste 360 $ + KDV; aynı teklifte havluyla %10 indirim → 324 $ + KDV.
 * İndirim yalnız ısıtıcıya; kargo adet başına 350 TL + KDV değişmez. Bu kutu her zaman havlu teklifinin altındadır. */
(function (root) {
  'use strict';
  const OFFER = Object.freeze({
    model: 'RTD-23A',
    // Ad biçimi (site sahibi kararı 11 Aralık 2026): ana kod BM41, model kodu parantez içinde.
    name: 'BM41 (RTD-23A)',
    title: 'İsteğe bağlı: Islak havlu ısıtıcısı BM41 (RTD-23A)',
    image: 'assets/isitici-rtd23a.jpg',
    listUsd: 360,
    towelUsd: 324,
    listPrice: '360 $',
    priceLine: 'Havluyla birlikte 324 $ + KDV (%10 indirim) · Kargo: adet başına 350 TL + KDV',
    foreignNote: 'Havluyla birlikte alırsanız ısıtıcıda %10 indirim',
    excluded: 'Yukarıdaki toplam tutara dahil değildir.',
    specs: Object.freeze([
      '60–70 ambalajlı ıslak havlu alır, yaklaşık 70–80°C’de sıcak tutar',
      '23 litre · 200 W · 220–230 V, 50/60 Hz',
      'Dış ölçü yaklaşık 45,2 × 28,5 × 35 cm (genişlik × derinlik × yükseklik)',
      'Cam kapak, iki çıkarılabilir paslanmaz tel sepet'
    ]),
    delivery: 'Teslim: havlu siparişinizle birlikte, tamamı aynı sevkiyatta gönderilir.',
    note: 'Görseldeki paketler temsilidir. Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır.'
  });
  const EXCLUDED_PRODUCTS = Object.freeze(['BM21']);
  const MAX_QUANTITY = 20;
  let requested = 0;
  function setRequested(n) { const v = Number.isSafeInteger(n) ? Math.max(0, Math.min(MAX_QUANTITY, n)) : 0; const changed = v !== requested; requested = v; return changed; }
  function requestedQuantity(productId) { return applies(productId) ? requested : 0; }
  // Line added to the customer's WhatsApp message; empty when nothing was requested.
  function requestLine(productId) { const n = requestedQuantity(productId); return n ? '\nEk ürün talebi: Islak havlu ısıtıcısı ' + OFFER.name + ' × ' + n + ' adet (havluyla birlikte 324 $ + KDV / adet, %10 indirimli; liste fiyatı 360 $ + KDV; kargo adet başına 350 TL + KDV; teklif toplamına dahil değil; TL karşılığı sipariş günü TCMB döviz satış kuruyla; havlularla aynı sevkiyatta)' : ''; }
  function applies(productId) { return typeof productId === 'string' && productId.length > 0 && !EXCLUDED_PRODUCTS.includes(productId); }

  const QUOTE_HEIGHT = 520;
  // Draws the offer box on the quote canvas; returns the height used.
  function drawQuote(c, image, x, y, width) {
    const h = QUOTE_HEIGHT - 40;
    c.save();
    c.fillStyle = '#f4f8fc'; c.fillRect(x - 10, y, width + 20, h);
    c.strokeStyle = '#c6d9ec'; c.lineWidth = 2; c.strokeRect(x - 10, y, width + 20, h);
    const imgW = 380, imgH = Math.min(h - 40, imgW * image.height / image.width);
    c.drawImage(image, x + 10, y + (h - imgH) / 2, imgW, imgH);
    // %10 indirim etiketi (havlu teklifinde ısıtıcı her zaman indirimli fiyattadır).
    c.save(); c.translate(x + 30, y + (h - imgH) / 2 + 16); c.rotate(-0.07); c.fillStyle = '#e5262b'; c.fillRect(0, 0, 178, 44); c.fillStyle = '#fff'; c.font = 'bold 24px Blinker, Arial, sans-serif'; c.textAlign = 'left'; c.fillText('%10 İNDİRİM', 14, 31); c.restore();
    const tx = x + imgW + 40, tw = width - imgW - 50;
    c.textAlign = 'left'; c.fillStyle = '#071e49'; c.font = 'bold 27px Blinker, Arial, sans-serif'; c.fillText(OFFER.title, tx, y + 50, tw);
    c.fillStyle = '#647796'; c.font = '23px Blinker, Arial, sans-serif'; c.fillText(OFFER.listPrice, tx, y + 92); const lw = c.measureText(OFFER.listPrice).width; c.fillRect(tx, y + 84, lw, 2);
    c.fillStyle = '#075dc9'; c.font = 'bold 23px Blinker, Arial, sans-serif'; c.fillText(OFFER.priceLine, tx + lw + 12, y + 92, tw - lw - 12);
    c.fillStyle = '#9a3412'; c.font = 'bold 21px Blinker, Arial, sans-serif'; c.fillText(OFFER.excluded, tx, y + 126, tw);
    c.fillStyle = '#334a66'; c.font = '21px Blinker, Arial, sans-serif';
    let ly = y + 172; for (const line of OFFER.specs) { c.fillText('• ' + line, tx, ly, tw); ly += 36; }
    c.fillStyle = '#334a66'; c.fillText('• ' + OFFER.delivery, tx, ly, tw); ly += 36;
    // Not (kur açıklaması dahil) sıkıştırılmadan satırlara bölünür.
    c.fillStyle = '#647796'; c.font = '18px Blinker, Arial, sans-serif';
    let line = '', ny = ly + 4;
    for (const word of OFFER.note.split(' ')) {
      const next = line ? line + ' ' + word : word;
      if (line && c.measureText(next).width > tw) { c.fillText(line, tx, ny, tw); ny += 24; line = word; } else line = next;
    }
    if (line) c.fillText(line, tx, ny, tw);
    if (requested) { c.fillStyle = '#127a46'; c.font = 'bold 22px Blinker, Arial, sans-serif'; c.fillText('✓ Müşteri talebi: ' + requested + ' adet ısıtıcı (toplama dahil değil)', tx, ny + 38, tw); }
    c.restore();
    return QUOTE_HEIGHT;
  }

  // Tek satır: onay kutusu + "Ayrıntılar". Fotoğraf, fiyat ve özellikler yalnız Ayrıntılar açılınca görünür.
  function buildBlock(doc) {
    const box = doc.createElement('section'); box.id = 'heaterOffer'; box.hidden = true;
    const img = doc.createElement('img'); img.src = OFFER.image; img.alt = 'Islak havlu ısıtıcısı BM41 (RTD-23A), içinde ambalajlı ıslak havlular'; img.loading = 'lazy'; img.width = 900; img.height = 602;
    const badge = doc.createElement('span'); badge.className = 'heaterBadge'; badge.textContent = '%10 İNDİRİM';
    const photo = doc.createElement('div'); photo.className = 'heaterPhoto'; photo.append(img, badge);
    const body = doc.createElement('div');
    const h = doc.createElement('h2'); h.textContent = OFFER.title;
    const price = doc.createElement('p'); price.className = 'heaterPrice'; const was = doc.createElement('s'); was.textContent = OFFER.listPrice; price.append(was, ' ', OFFER.priceLine);
    const foreignNote = doc.createElement('p'); foreignNote.className = 'heaterForeignNote'; foreignNote.textContent = OFFER.foreignNote;
    const ex = doc.createElement('p'); ex.className = 'heaterExcluded'; ex.textContent = OFFER.excluded;
    const ul = doc.createElement('ul'); for (const line of OFFER.specs) { const li = doc.createElement('li'); li.textContent = line; ul.append(li); }
    const deliv = doc.createElement('li'); deliv.textContent = OFFER.delivery; ul.append(deliv);
    const note = doc.createElement('small'); note.textContent = OFFER.note;
    const row = doc.createElement('div'); row.className = 'heaterRow';
    const add = doc.createElement('input'); add.type = 'checkbox'; add.id = 'heaterAdd';
    const addLabel = doc.createElement('label'); addLabel.htmlFor = 'heaterAdd'; addLabel.className = 'heaterCheck';
    const addText = doc.createElement('span'); addText.textContent = 'Islak havlu ısıtıcısı da istiyorum';
    const addTag = doc.createElement('span'); addTag.className = 'heaterTag'; addTag.textContent = '%10 indirimli';
    const addWords = doc.createElement('span'); addWords.className = 'heaterWords'; addWords.append(addText, addTag);
    addLabel.append(add, addWords);
    const more = doc.createElement('details'); more.className = 'heaterMore';
    const moreHead = doc.createElement('summary'); moreHead.textContent = 'Ayrıntılar';
    const moreBody = doc.createElement('div'); moreBody.className = 'heaterMoreBody';
    more.append(moreHead, moreBody);
    row.append(addLabel, more);
    const picked = doc.createElement('div'); picked.className = 'heaterPicked'; picked.hidden = true;
    const label = doc.createElement('label'); label.textContent = 'Adet';
    const qty = doc.createElement('input'); qty.id = 'heaterQty'; qty.type = 'number'; qty.min = '1'; qty.max = String(MAX_QUANTITY); qty.step = '1'; qty.value = '1'; qty.inputMode = 'numeric'; label.append(qty);
    const said = doc.createElement('p'); said.id = 'heaterStatus'; said.setAttribute('role', 'status');
    picked.append(label);
    // Yabancı dilde fiyat satırı ve TL notu sayfaya hiç eklenmez (gizli metin olarak da kalmaz).
    const foreign = root.HLI18n?.abroad === true;
    if (foreign) note.textContent = 'Görseldeki paketler temsilidir.';
    body.append(h, ...(foreign ? [] : [price]), foreignNote, ex, ul, note); moreBody.append(photo, body);
    box.append(row, picked, said);
    const refresh = changed => {
      add.checked = requested > 0; picked.hidden = requested === 0;
      // Yurt dışında toplam ve teklif görseli yok: talep, teklif isteğine eklenir; fiyat teklifte bildirilir.
      const saidKey = foreign ? '{n} adet ısıtıcı talebiniz teklif isteğinize eklendi. Fiyatı teklifte bildirilir.' : '{n} adet ısıtıcı talebiniz WhatsApp mesajınıza ve teklif görseline eklendi. Toplam tutara dahil değildir.';
      said.textContent = requested ? (root.HLI18n ? root.HLI18n.t(saidKey, { n: root.HLI18n.number(requested) }) : saidKey.replace('{n}', requested)) : '';
      if (changed && typeof root.renderQuoteSafely === 'function' && !doc.getElementById('summary')?.hidden) root.renderQuoteSafely();
    };
    add.addEventListener('change', () => {
      if (!add.checked) { refresh(setRequested(0)); return; }
      qty.value = '1'; refresh(setRequested(1));
      try { root.HijyenLabAtolyeEvents?.send('hl_atolye_isitici'); } catch { /* ölçüm isteğe bağlı */ }
    });
    qty.addEventListener('change', () => { const n = Math.round(Number(qty.value)); const v = Number.isFinite(n) && n >= 1 ? Math.min(MAX_QUANTITY, n) : 1; qty.value = String(v); refresh(setRequested(v)); });
    box.refreshHeater = () => refresh(false);
    return box;
  }

  function mount(doc) {
    const summary = doc.getElementById('summary');
    if (!summary || doc.getElementById('heaterOffer')) return;
    const box = buildBlock(doc);
    // Seçim WhatsApp mesajına girdiği için kutu gönder düğmesinden önce durur (quote-more.js yerini korur).
    const anchor = doc.getElementById('summaryDiscussion') || doc.getElementById('downloadQuote');
    if (anchor) anchor.before(box); else summary.append(box);
    const sync = () => { const show = !summary.hidden && applies(root.selectedProductId); if (box.hidden === show) box.hidden = !show; };
    new root.MutationObserver(sync).observe(summary, { attributes: true, attributeFilter: ['hidden'] });
    doc.addEventListener('change', sync);
    sync();
  }

  const api = { OFFER, EXCLUDED_PRODUCTS, QUOTE_HEIGHT, MAX_QUANTITY, applies, drawQuote, mount, setRequested, requestedQuantity, requestLine };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabHeaterOffer = api;
    const start = () => mount(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Presentation only. Read catalog/state; preserve all native controls and explicit consent. */
(function (root) {
  'use strict';
  const number = value => value.toLocaleString('tr-TR');
  function minimumCopy(product, mode, ground) {
    const rules = product.priceRules;
    if (mode === 'unprinted') return 'En az 1 koli ve tam koli katları · ' + number(rules.unitsPerBox) + ' adet / koli.';
    if (ground === 'unknown') return 'Minimum: beyaz zeminde ' + number(rules.minimum.white) + ', renkli zeminde ' + number(rules.minimum.colored) + ' adet.';
    return (ground === 'white' ? 'Beyaz' : 'Renkli') + ' zeminde en az ' + number(rules.minimum[ground]) + ' adet · ' + number(rules.unitsPerBox) + ' adet / koli.';
  }
  function productFacts(product, mode) {
    if (product.id === 'OSHIBORI') return [
      'Oshibori · Açılmış havlu: ' + product.towelDimensions.map(number).join(' × ') + ' cm. Bu ölçü ambalaj ölçüsü değildir.',
      product.material + ' · Havlu başına ' + number(product.weightGramsPerTowel) + ' g · ' + product.productionCity + ' üretimi · ' + number(product.priceRules.unitsPerBox) + ' adet / koli.',
      'Yeşil çay ilk öneridir; dört kokunun tamamı seçilebilir. ' + (mode === 'unprinted' ? 'Beyaz, baskısız ambalaj · Baskı kalıbı (klişe) uygulanmaz.' : 'Ambalaj önizlemesi baskıya hazır dosya değildir.')
    ];
    return [
      product.type === 'mendil' ? 'Ambalaj: 7 × 12 cm. Onaylı boş görselle yaklaşık önizleme; baskı payları teknik onay gerektirir.' : 'Açılmış havlu: ' + product.towelDimensions.join(' × ') + ' cm. Bu ölçü ambalaj ölçüsü değildir.',
      (product.type === 'mendil' ? 'Islak mendil' : product.type === 'rulo' ? 'Rulo havlu' : 'Katlı havlu') + ' · ' + number(product.priceRules.unitsPerBox) + ' adet / koli.',
      mode === 'unprinted' ? 'Beyaz, baskısız ambalaj · '+(product.id === 'BM21' ? 'Yeşil çay' : 'Flambeau')+' koku sabit · Baskı kalıbı (klişe) uygulanmaz.' : 'Kokuyu tasarım kontrolünden sonra seçersiniz. Ambalaj önizlemesi baskıya hazır dosya değildir.'
    ];
  }
  function meaningfulArtwork(value) {
    return !!(value.logo || value.photoLayout) && !value.designProcessing && !value.designBlocked && !value.productAssetPending && !value.productAssetFailure && !value.screenSelectionRequired;
  }
  function mount(doc) {
    if (doc.getElementById('personaMinimum')) return;
    const get = id => doc.getElementById(id), main = doc.querySelector('main'), picker = doc.querySelector('.productPicker');
    const action = doc.querySelector('.simplePrimary'), preview = doc.querySelector('.preview');
    if (!main || !picker || !action || !preview || !root.ProductCatalog) return;
    const make = (tag, id, text) => { const node = doc.createElement(tag); if (id) node.id = id; if (text) node.textContent = text; return node; };
    const put = (node, text) => { if (node.textContent !== text) node.textContent = text; };
    const hide = (node, value) => { if (node.hidden !== value) node.hidden = value; };
    const minimum = make('p', 'personaMinimum'); minimum.className = 'personaMinimum';
    const expectation = make('p', 'personaQuoteExpectation', 'Teklif aşamasında işletme adı, ilgili kişi ve telefon gerekir.');
    const facts = make('details', 'personaProductFacts');
    const factsTitle = make('summary', '', 'Ürün bilgileri');
    const factLines = [make('p'), make('p'), make('p')]; facts.append(factsTitle, ...factLines);
    picker.append(minimum, expectation, facts);
    // Move the actual action, not a second upload trigger. Return to its exact original slot after opening.
    const home = make('span', 'personaActionHome'); home.hidden = true; action.before(home);
    const noLogo = make('details', 'personaNoLogo');
    const noLogoTitle = make('summary', '', 'Görsel yüklemeden fiyat al');
    noLogoTitle.setAttribute('aria-controls', 'declarationPanel');
    noLogo.append(noLogoTitle);
    const declarationPanel=make('div','declarationPanel');declarationPanel.className='declarationPanel';
    const groundGroup=make('fieldset'),groundLegend=make('legend','','Ambalaj zemini');groundGroup.append(groundLegend);
    const countGroup=make('fieldset'),countLegend=make('legend','','Kaç renk baskı olacak?');countGroup.append(countLegend);
    const choices=[];
    function choose(kind,value,label,group){const b=make('button','',label);b.type='button';b.className='declarationChoice';b.setAttribute('aria-pressed','false');b.onclick=()=>{const d=state.declaration||root.DeclaredQuote.create();setDeclaration(kind==='ground'?value:d.ground,kind==='count'?value:d.count);syncDeclaration();};group.append(b);choices.push({b,kind,value});}
    choose('ground','white','Beyaz',groundGroup);choose('ground','colored','Renkli',groundGroup);
    for(const n of [1,2,3])choose('count',n,n+' renk',countGroup);
    const note=make('p','','Beyazı saymayın. Renkli zemini ve iki yüzün baskısını toplam renk sayısına dahil edin; aynı rengi bir kez sayın.');note.className='hint';
    const helpRow=make('div');helpRow.className='declarationHelp';
    for(const [value,label] of [['4+','4 veya daha fazla'],['unknown','Emin değilim']]){const b=make('button','',label);b.type='button';b.className='textButton';b.onclick=()=>{const d=state.declaration||root.DeclaredQuote.create();setDeclaration(d.ground,value);syncDeclaration();root.HijyenLabContactHelp?.openDeclaredQuoteDraft({product:root.ProductCatalog.get(root.selectedProductId||'BM12').label,ground:d.ground,count:value});};helpRow.append(b);}
    const proceed=make('button','declarationContinue','Devam et →');proceed.type='button';proceed.className='primary full';proceed.onclick=()=>continueDeclaredQuote();
    const disclaimer=make('p','','Teklif, belirttiğiniz renk sayısına göre hazırlanır; görsel kontrolü yapılmış sayılmaz.');disclaimer.className='hint';
    declarationPanel.append(groundGroup,countGroup,note,helpRow,proceed,disclaimer);noLogo.append(declarationPanel);
    function syncExpanded(){const expanded=String(noLogo.open);if(noLogoTitle.getAttribute('aria-expanded')!==expanded)noLogoTitle.setAttribute('aria-expanded',expanded);}
    function syncDeclaration(){const active=typeof isDeclaredQuote==='function'&&isDeclaredQuote(),d=active?state.declaration:root.DeclaredQuote.create();for(const {b,kind,value} of choices){const pressed=String(d[kind]===value);if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed);}const disabled=!active||!root.DeclaredQuote.valid(d);if(proceed.disabled!==disabled)proceed.disabled=disabled;}
    noLogo.addEventListener('toggle',()=>{syncExpanded();if(noLogo.open&&!(typeof isDeclaredQuote==='function'&&isDeclaredQuote()))startDeclaredQuote();syncDeclaration();});

    const hint = get('welcomeUploadHint'); (hint || action).after(noLogo);
    // Madde 8 (18.12.2026): tasarım ekranındaki ayrı taslak sorusu kaldırıldı; taslak saklama yalnız alttaki "Taslak saklama ve devam etme" bölümünde.
    const sharing = doc.querySelector('#summaryDiscussion .hint');
    if (sharing) put(sharing, root.HijyenLabExperience?.canShareFiles?.() ? 'WhatsApp’ta HijyenLab sohbeti açılır; mesaj ve teklif kodu hazır gelir. Görseli de göndermek için “Teklif görselini paylaş”a basın.' : 'Bilgisayarda: teklif görseli (JPG) iner ve mesaj açılır. WhatsApp’ta ataç (📎) ile indirilen JPG’yi ekleyip Gönder’e basın.');
    let previousOpening = null;
    function sync() {
      const value = typeof state === 'undefined' ? {} : state;
      const mode = root.HijyenLabPrintMode?.get() || 'printed';
      const product = root.ProductCatalog.get(root.selectedProductId || root.ProductCatalog.defaultId);
      const ground = (value.photoLayout || value.quoteSource === 'source-reference') && value.photoQuoteBg === 'unknown' ? 'unknown' : typeof effectiveBackground === 'function' && effectiveBackground() !== '#ffffff' ? 'colored' : 'white';
      put(minimum, minimumCopy(product, mode, ground));
      productFacts(product, mode).forEach((line, index) => put(factLines[index], line));
      const visible = !get('design')?.hidden;
      const opening = root.HijyenLabWelcome?.isOpening(value, visible, mode === 'unprinted') === true;
      if (opening !== previousOpening) {
        if (opening) { preview.before(action); preview.after(facts); }
        else { home.after(action); picker.append(facts); }
        previousOpening = opening;
      }
      // This is the sole owner of CTA/hint ordering. Do not separately force the hint
      // after action: that would fight the second CTA on every observer delivery.
      // The same guarded chain converges in opening, editor, reset and restored states.
      if (action.nextElementSibling !== noLogo) action.after(noLogo);
      if (hint && noLogo.nextElementSibling !== hint) noLogo.after(hint);
      hide(noLogo, !opening||!!value.text?.trim()||(typeof rearHasContent==='function'&&rearHasContent())||!!root.MultiLogo?.has('front')||!!root.MultiLogo?.has('rear'));
      syncExpanded();
      syncDeclaration();
    }
    // Existing renderers change captions/visibility after async upload/product work. Equality guards avoid observer loops.
    new root.MutationObserver(sync).observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    doc.addEventListener('change', sync); doc.addEventListener('input', sync);
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    sync();
  }
  const api = { minimumCopy, productFacts, meaningfulArtwork, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabPersonaUX = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Failed-photo recovery is a separate, local, incomplete estimate. It never approves artwork. */
(function(root){'use strict';
function eligible(s){return !!s.sourcePhoto&&s.designBlocked===true&&!s.designProcessing&&!s.logo&&!s.photoLayout&&['unsupported','photo-region','screen'].includes(s.sourceKind);}
function partialPrice(input,deps){
 if(input.policy?.blocked)throw Error(input.policy.reason);
 const error=deps.leadError(input.lead);if(error)throw Error(error[1]);
 if(!deps.validFragrance(input.fragrance))throw Error('Lütfen bir koku seçin.');
 if(!['white','color'].includes(input.ground))throw Error('Lütfen zemin fiyat varsayımını seçin.');
 const value=deps.pricing(input.quantity,input.ground==='white'?'#ffffff':'#102f59',input.lead.province,input.lead.district,'new',null,input.rules);
 // Deliberately omit complete total, tax/deposit and zero-valued plate from this contract.
 return {status:'partial-excludes-plate',plateCount:null,plate:null,product:value.base+value.color,shipping:value.shipping,subtotal:value.subtotal,boxes:value.boxes,ruleRevision:value.ruleRevision};
}
const api={eligible,partialPrice};if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
root.ReferenceRecovery=api;
// A reference is a source display, never an extracted logo or a print approval.
const style=document.createElement('style');style.textContent='body.referenceRecoveryActive #uploadRecovery,body.referenceRecoveryActive #designError,body.referenceRecoveryActive .workspace{display:none}#referenceRecovery img{display:block;max-width:100%;max-height:440px;object-fit:contain;margin:12px auto}';document.head.append(style);
const box=document.createElement('section');box.id='referenceRecovery';box.className='notice light';box.hidden=true;
box.innerHTML='<h2>Görsel ürüne yerleştirilemedi.</h2><p>Özgün görseliniz korundu.</p><img id="recoverySource" alt="Özgün görsel; ürüne uygulanmadı"><button id="recoveryStart" type="button" class="outline full">Görseli değiştir</button><p class="hint">Bu görselden ambalaj tasarımı oluşturulamadı.</p>';
document.querySelector('.workspace').before(box);
let source=null,referenceSource=null,referenceIdentity=null,accepting=false;
function hide(){box.hidden=true;document.body.classList.remove('referenceRecoveryActive');}
function clear(){hide();source=null;referenceSource=null;referenceIdentity=null;accepting=false;$('recoverySource').removeAttribute('src');}
function current(){
 if(!isReferencePreview()||!referenceSource||state.sourcePhoto!==referenceSource||!photoImg||state.designProcessing||state.designBlocked)return false;
 const live=processingSession.getState(),record=state.processingResult;
 return live.status==='ready'&&!live.error&&live.result?.method==='source-reference'&&record?.method==='source-reference'&&live.source?.sha256===referenceIdentity&&record.source?.sha256===referenceIdentity&&live.result.source?.sha256===referenceIdentity&&record.operation?.operationId===live.operationId&&live.result.operation?.operationId===live.operationId&&record.extractionRevision===live.result.extractionRevision;
}
function syncSummaryTitle(){
 if(typeof isUnprinted==='function'&&isUnprinted()){const d=document.querySelector('#design>h1'),t=document.querySelector('#summary>h1');if(d)d.textContent='Baskısız ürününüz';if(t)t.textContent='Ürün ve teklif önizlemesi';return;}
 const designTitle=document.querySelector('#design>h1');if(designTitle)designTitle.textContent=isReferencePreview()||eligible(state)?'Yüklediğiniz görsel':'Size özel ambalaj';
 const title=document.querySelector('#summary>h1');if(title)title.textContent=isReferencePreview()?'Referansa dayalı ön fiyat · Tasarım oluşturulmadı':'Tasarım ve teklif önizlemesi';
}
function sync(){
 syncSummaryTitle();
 if(isReferencePreview()){
  hide();
  if(step===1&&current()){
   $('recoverySource').src=referenceSource;
   $('recoveryStart').disabled=false;
   box.hidden=false;
   document.body.classList.add('referenceRecoveryActive');
  }
  const label=$('inks').closest?.('label');if(label?.firstChild)label.firstChild.textContent='Baskı renk sayısı (beyaz hariç) · İsteğe bağlı';for(const option of $('inks').options||[])option.hidden=option.value!==''&&(!Number.isInteger(Number(option.value))||Number(option.value)<1||Number(option.value)>3);$('previewCaption').textContent=referencePreviewLabel();$('photoQuoteBgLabel').hidden=false;$('photoPriceNote').hidden=false;$('photoPriceNote').textContent=referenceGroundLabel()+' · Baskı renkleri ve klişe teknik incelemede.';
  $('simpleTools').hidden=true;$('simpleDetails').hidden=true;document.querySelector('.previewTip').textContent='Özgün kaynak gösterilir; logo veya zemin değiştirilmedi.';$('next').textContent='Koku seçimine geç →';
  for(const id of ['mini','finalImage'])$(id).alt=referencePreviewLabel();return;
 }
 $('next').textContent=isUnprinted()?'Fiyatı gör →':typeof isDeclaredQuote==='function'&&isDeclaredQuote()?'Koku seçimine geç →':'Onayla ve arka yüze geç →';const label=$('inks').closest?.('label');if(label?.firstChild)label.firstChild.textContent='Tahmini baskı rengi sayısı (isterseniz düzeltin)';for(const option of $('inks').options||[])option.hidden=false;
 if(!eligible(state)||isUnprinted()){hide();return;}
 if(source!==state.sourcePhoto){source=state.sourcePhoto;$('recoverySource').src=source;}
 box.hidden=false;document.body.classList.add('referenceRecoveryActive');$('recoveryStart').disabled=accepting||!!state.productAssetPending||!!state.productAssetFailure;
}
async function accept(openPricing=true){
 if(accepting||!eligible(state)||isUnprinted()||state.productAssetPending||state.productAssetFailure)return false;
 const data=state.sourcePhoto,old=processingSession.getState(),ticket=loading;
 if(!/^[a-f0-9]{64}$/i.test(old.source?.sha256||''))return false;
 accepting=true;sync();
 try{
  const img=await loadImage(data);
  if(ticket!==loading||data!==state.sourcePhoto||processingSession.getState().operationId!==old.operationId||!eligible(state))return false;
  const previous=state.processingResult?.source?.sha256===old.source.sha256?state.processingResult:old.result,knownOriginal=previous?.referenceKnownActualInkCount??previous?.flatPrintProposal?.originalKnownActualInkCount;
  const token=processingSession.begin(old.source),frame={width:img.width,height:img.height,coordinateFrame:old.frame?.coordinateFrame||'browser-decoded'},bounds=[0,0,img.width,img.height];
  processingSession.decoded(token,frame);
  const record=processingSession.commit(token,{method:'source-reference',methodVersion:'v68',referenceKnownActualInkCount:Number.isInteger(knownOriginal)?knownOriginal:null,box:bounds,sourceCoordinates:frame.coordinateFrame,coordinateStatus:'recorded',candidates:[],preservedRegions:[{box:bounds,reason:'Entire source shown as reference; not applied artwork.'}],excludedRegions:[],maskBasis:'No masking or logo extraction.',transformOrder:['browser-decode','aspect-safe-reference-display'],limitations:['Reference only; selected product may differ.','No semantic logo extraction or confirmed printing inks.']});
  if(!record)return false;
  referenceSource=data;referenceIdentity=old.source.sha256;photoImg=img;state.quoteSource='source-reference';state.referenceInkDeclaration=null;state.processingResult=record;state.designBlocked=false;state.screenSelectionRequired=false;state.extractionSourceLimited=false;state.extractionApproximate=false;state.extractionApprovalRequired=false;state.bgDecisionPending=false;state.photoQuoteBg='unknown';state.bgPantone='';state.text='';state.textPending=false;state.inkSelection={status:'unknown',selectedCount:null,estimatedCount:null};
  $('inks').value='';printInkKey=null;latest=null;invalidateQuote();syncProcessingDesign();
  root.FlexoDesignUI?.bindReferenceDiagnostic(old.operationId,record);
  if(!openPricing){
   refresh();
   status('Özgün görsel gösteriliyor. Baskı renkleri ve klişe teknik incelemede.');
   return true;
  }
  refresh();return continuePrice();
 }catch(error){if(ticket===loading&&data===state.sourcePhoto)status(error.message||'Referans açılamadı. Görseli yeniden seçin.');return false;}finally{if(ticket===loading){accepting=false;sync();}}
}
function continuePrice(){if(!current()){showDesignIssue();return false;}if(typeof printPolicyError==='function'&&printPolicyError()){status(printPolicyError());return false;}const advanced=showFragrance();sync();return advanced;}
$('recoveryStart').onclick=()=>$('unifiedUpload').click();
api.showSourcePreview=()=>accept(false);
const beforeGo=go;go=function(){const result=beforeGo.apply(this,arguments);sync();return result;};
api.continuePrice=continuePrice;api.sync=sync;api.clear=clear;api.current=current;api.accept=accept;sync();
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Görüntü izleme (vektörleştirme): fotoğraftan ayrılan logonun her renk katmanının kenarı alt-piksel hassasiyetle izlenir,
   düz parçalar düz çizgiye, eğriler yumuşak eğriye çevrilir, köşeler keskin bırakılır. Sonuç bu eğrilerden kenar
   yumuşatmalı olarak çizilir ve aynı eğrilerden SVG üretilir. Yazı tipi/şekil değiştirilmez; yalnız kenarlar düzelir.
   Saf fonksiyonlar (tarayıcı ve Node), dış bağımlılık yok. */
(function(root){'use strict';
// ---------- eşdeğer eğri (marching squares, 0,5 seviyesinde) ----------
function contours(F,W,H,level=.5){
 // kenar noktaları: yatay kenar (x,y)-(x+1,y) ve dikey kenar (x,y)-(x,y+1) üzerindeki kesişimler
 const v=(x,y)=>x<0||y<0||x>=W||y>=H?0:F[y*W+x];const segs=[];
 const lerp=(a,b)=>(level-a)/(b-a);
 for(let y=-1;y<H;y++)for(let x=-1;x<W;x++){const a=v(x,y),b=v(x+1,y),c=v(x+1,y+1),d=v(x,y+1);let idx=(a>level?8:0)|(b>level?4:0)|(c>level?2:0)|(d>level?1:0);if(idx===0||idx===15)continue;
  const T=[x+lerp(a,b),y],R=[x+1,y+lerp(b,c)],B=[x+lerp(d,c),y+1],L=[x,y+lerp(a,d)];
  const kT=`h${x},${y}`,kR=`v${x+1},${y}`,kB=`h${x},${y+1}`,kL=`v${x},${y}`;
  const add=(p,kp,q,kq)=>segs.push([kp,p,kq,q]);
  // yön: dolu bölge solda kalacak şekilde (dış sınır saat yönünün tersi)
  switch(idx){case 1:add(L,kL,B,kB);break;case 2:add(B,kB,R,kR);break;case 3:add(L,kL,R,kR);break;case 4:add(R,kR,T,kT);break;
   case 5:{const m=(a+b+c+d)/4;if(m>level){add(L,kL,T,kT);add(R,kR,B,kB);}else{add(L,kL,B,kB);add(R,kR,T,kT);}break;}
   case 6:add(B,kB,T,kT);break;case 7:add(L,kL,T,kT);break;case 8:add(T,kT,L,kL);break;case 9:add(T,kT,B,kB);break;
   case 10:{const m=(a+b+c+d)/4;if(m>level){add(T,kT,R,kR);add(B,kB,L,kL);}else{add(T,kT,L,kL);add(B,kB,R,kR);}break;}
   case 11:add(T,kT,R,kR);break;case 12:add(R,kR,L,kL);break;case 13:add(R,kR,B,kB);break;case 14:add(B,kB,L,kL);break;}}
 const next=new Map();for(const s of segs)next.set(s[0],s);const used=new Set(),loops=[];
 for(const s of segs){if(used.has(s[0]))continue;const loop=[];let cur=s,guard=0;while(cur&&!used.has(cur[0])&&guard++<1e6){used.add(cur[0]);loop.push(cur[1]);cur=next.get(cur[2]);}if(loop.length>=4)loops.push(loop);}
 return loops;}
function area(P){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return a/2;}
// ---------- sadeleştirme (kapalı Douglas–Peucker) ----------
function dp(P,tol){if(P.length<3)return P.slice();const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;const st=[[0,P.length-1]];
 while(st.length){const [i,j]=st.pop();let md=-1,mi=-1;const a=P[i],b=P[j],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;for(let k=i+1;k<j;k++){const d=Math.abs((P[k][0]-a[0])*dy-(P[k][1]-a[1])*dx)/L;if(d>md){md=d;mi=k;}}if(md>tol){keep[mi]=1;st.push([i,mi],[mi,j]);}}
 return P.filter((_,k)=>keep[k]);}
function simplifyClosed(P,tol){ // en uzak iki noktadan böl, iki yarıyı ayrı sadeleştir
 let far=0,fd=-1;for(let k=1;k<P.length;k++){const d=(P[k][0]-P[0][0])**2+(P[k][1]-P[0][1])**2;if(d>fd){fd=d;far=k;}}
 const A=dp(P.slice(0,far+1),tol),B=dp(P.slice(far).concat([P[0]]),tol);return A.slice(0,-1).concat(B.slice(0,-1));}
// ---------- köşe tespiti ve eğri ----------
// Köşe: iki komşu kenar arasındaki dönüş açısı büyükse (ör. 'E', 'A' uçları). Köşeler arası Catmull–Rom ile yumuşatılır.
function toPath(P,cornerDeg=55){const n=P.length;if(n<3)return null;const corner=new Uint8Array(n);
 for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1;const t=Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/(lu*lv))))*180/Math.PI;
  // uzun düz kenarların ucu da köşedir (düz çizgi eğilmesin)
  corner[i]=t>=cornerDeg||(t>=38&&Math.min(lu,lv)>14)?1:0;}
 // her kenar için kübik Bezier kontrol noktaları: köşe uçlarında teğet = kenar doğrultusu (düz kalır)
 const segs=[];for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
  let t1=corner[i]?[(p2[0]-p1[0])/3,(p2[1]-p1[1])/3]:[(p2[0]-p0[0])/6,(p2[1]-p0[1])/6],t2=corner[(i+1)%n]?[(p2[0]-p1[0])/3,(p2[1]-p1[1])/3]:[(p3[0]-p1[0])/6,(p3[1]-p1[1])/6];
  // kısa kenarda aşırı salınımı önle
  const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),cap=v=>{const l=Math.hypot(...v);return l>L*.5?[v[0]*L*.5/l,v[1]*L*.5/l]:v;};t1=cap(t1);t2=cap(t2);
  segs.push([p1,[p1[0]+t1[0],p1[1]+t1[1]],[p2[0]-t2[0],p2[1]-t2[1]],p2]);}
 return segs;}
function flatten(segs,step=.75){const out=[];for(const [a,b,c,d] of segs){const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1])+Math.hypot(d[0]-c[0],d[1]-c[1]),n=Math.max(1,Math.ceil(L/step));
 for(let k=0;k<n;k++){const t=k/n,u=1-t;out.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]);}}return out;}
// ---------- kenar yumuşatmalı çokgen doldurma (çift-tek kuralı, satır başına 5 alt satır) ----------
function fillPolys(polys,W,H){const cov=new Float32Array(W*H),SUB=5;const edges=[];
 for(const P of polys)for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(a[1]===b[1])continue;edges.push(a[1]<b[1]?[a[0],a[1],b[0],b[1]]:[b[0],b[1],a[0],a[1]]);}
 edges.sort((p,q)=>p[1]-q[1]);let start=0;
 for(let y=0;y<H;y++)for(let s=0;s<SUB;s++){const sy=y+(s+.5)/SUB,xs=[];while(start<edges.length&&edges[start][3]<y)start++;
  for(let e=start;e<edges.length;e++){const E=edges[e];if(E[1]>sy)break;if(E[3]<=sy)continue;xs.push(E[0]+(sy-E[1])*(E[2]-E[0])/(E[3]-E[1]));}
  xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2){let xa=Math.max(0,xs[k]),xb=Math.min(W,xs[k+1]);if(xb<=xa)continue;const ia=Math.floor(xa),ib=Math.floor(xb),row=y*W,w=1/SUB;
   if(ia===ib){if(ia<W)cov[row+ia]+=(xb-xa)*w;continue;}cov[row+ia]+=(ia+1-xa)*w;for(let x=ia+1;x<ib;x++)cov[row+x]+=w;if(ib<W)cov[row+ib]+=(xb-ib)*w;}}
 return cov;}
// ---------- ana çağrı ----------
// layers: [{field:Float32Array (fw×fh, 0..1), color:[r,g,b]}], fw×fh izleme ızgarası; çıktı W×H (ölçek = W/fw)
function render(layers,fw,fh,W,H,{opaqueGround=null,minArea=6,tol=.45}={}){
 const sx=W/fw,sy=H/fh,out=new Uint8ClampedArray(W*H*4),svg=[];if(opaqueGround)for(let i=0;i<W*H;i++){out[i*4]=opaqueGround[0];out[i*4+1]=opaqueGround[1];out[i*4+2]=opaqueGround[2];out[i*4+3]=255;}
 let loopsTotal=0;
 for(const L of layers){const loops=contours(L.field,fw,fh).filter(P=>Math.abs(area(P))>=minArea);if(!loops.length)continue;loopsTotal+=loops.length;
  const paths=loops.map(P=>toPath(simplifyClosed(P,tol))).filter(Boolean),polys=paths.map(sg=>flatten(sg).map(([x,y])=>[x*sx,y*sy]));
  const cov=fillPolys(polys,W,H),c=L.color;
  for(let i=0;i<W*H;i++){const a=Math.min(1,cov[i]);if(a<=0)continue;const o=i*4;if(opaqueGround){for(let k=0;k<3;k++)out[o+k]=Math.round(out[o+k]*(1-a)+c[k]*a);}else{const A0=out[o+3]/255,A=a+A0*(1-a);for(let k=0;k<3;k++)out[o+k]=Math.round((c[k]*a+out[o+k]*A0*(1-a))/(A||1));out[o+3]=Math.round(A*255);}}
  const f=v=>(+v.toFixed(2));svg.push(`<path fill="rgb(${c.map(Math.round).join(',')})" fill-rule="evenodd" d="${paths.map(sg=>'M'+f(sg[0][0][0]*sx)+' '+f(sg[0][0][1]*sy)+sg.map(([,b,cc,d])=>'C'+f(b[0]*sx)+' '+f(b[1]*sy)+' '+f(cc[0]*sx)+' '+f(cc[1]*sy)+' '+f(d[0]*sx)+' '+f(d[1]*sy)).join('')+'Z').join('')}"/>`);}
 const svgText=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${opaqueGround?`<rect width="${W}" height="${H}" fill="rgb(${opaqueGround.map(Math.round).join(',')})"/>`:''}${svg.join('')}</svg>`;
 return {data:out,w:W,h:H,svg:svgText,loops:loopsTotal};}
const api=Object.freeze({render,contours,simplifyClosed,toPath,flatten,fillPolys});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VectorTrace=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module: Node tests load it with require. */
/* Ürün/tabela fotoğrafından baskılı yüzeyi ve üzerindeki logoyu yerel olarak ayırır.
   Yapay zekâ veya dış servis kullanmaz; görsel cihazdan çıkmaz. Saf fonksiyonlar (tarayıcı ve Node).
   Adımlar: renk grupları → baskılı yüzey adayı (büyük, dikdörtgene yakın, içinde baskı olan düz renkli bölge)
   → perspektif düzeltme → ışık dengeleme → mürekkep ayırma → yön (90°/180°) → logo grubu → temiz düz renkli çıktı. */
(function(root){'use strict';
const MAX=900;
// ---------- renk yardımcıları ----------
function toLab(r,g,b){const f=c=>{c/=255;return c>.04045?((c+.055)/1.055)**2.4:c/12.92;};const R=f(r),G=f(g),B=f(b);let x=(R*.4124+G*.3576+B*.1805)/.95047,y=R*.2126+G*.7152+B*.0722,z=(R*.0193+G*.1192+B*.9505)/1.08883;const h=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=h(x);y=h(y);z=h(z);return [116*y-16,500*(x-y),200*(y-z)];}
const d3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
// ---------- küçültme ----------
function downscale(data,w,h,max=MAX){
 const s=Math.min(1,max/Math.max(w,h));if(s===1)return {data,w,h,scale:1};
 const W=Math.max(1,Math.round(w*s)),H=Math.max(1,Math.round(h*s)),out=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const x0=Math.floor(x/s),x1=Math.min(w,Math.floor((x+1)/s)),y0=Math.floor(y/s),y1=Math.min(h,Math.floor((y+1)/s));let r=0,g=0,b=0,n=0;
  for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){const i=(yy*w+xx)*4;r+=data[i];g+=data[i+1];b+=data[i+2];n++;}const o=(y*W+x)*4;out[o]=r/n;out[o+1]=g/n;out[o+2]=b/n;out[o+3]=255;}
 return {data:out,w:W,h:H,scale:s};
}
// ---------- k-ortalama (Lab, belirlenimci) ----------
function kmeans(lab,n,k=6,iters=10){
 const idx=[];for(let i=0;i<n;i+=Math.max(1,Math.floor(n/6000)))idx.push(i);
 const L=idx.map(i=>lab[i*3]).sort((a,b)=>a-b);let cent=[];
 for(let j=0;j<k;j++){const target=L[Math.floor((j+.5)/k*L.length)];let best=idx[0],bd=1e9;for(const i of idx){const d=Math.abs(lab[i*3]-target)+Math.hypot(lab[i*3+1],lab[i*3+2])*.05*j;if(d<bd){bd=d;best=i;}}cent.push([lab[best*3],lab[best*3+1],lab[best*3+2]]);}
 for(let it=0;it<iters;it++){const sum=cent.map(()=>[0,0,0,0]);for(const i of idx){let b=0,bd=1e9;for(let j=0;j<k;j++){const d=(lab[i*3]-cent[j][0])**2+(lab[i*3+1]-cent[j][1])**2+(lab[i*3+2]-cent[j][2])**2;if(d<bd){bd=d;b=j;}}const s=sum[b];s[0]+=lab[i*3];s[1]+=lab[i*3+1];s[2]+=lab[i*3+2];s[3]++;}cent=cent.map((c,j)=>sum[j][3]?[sum[j][0]/sum[j][3],sum[j][1]/sum[j][3],sum[j][2]/sum[j][3]]:c);}
 const labels=new Uint8Array(n);for(let i=0;i<n;i++){let b=0,bd=1e9;for(let j=0;j<k;j++){const d=(lab[i*3]-cent[j][0])**2+(lab[i*3+1]-cent[j][1])**2+(lab[i*3+2]-cent[j][2])**2;if(d<bd){bd=d;b=j;}}labels[i]=b;}
 return {labels,cent};
}
// ---------- morfoloji (kare çekirdek, integral görüntü) ----------
function boxDilate(m,w,h,r){const I=new Int32Array((w+1)*(h+1));for(let y=0;y<h;y++){let row=0;for(let x=0;x<w;x++){row+=m[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row;}}
 const o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);o[y*w+x]=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0]>0?1:0;}return o;}
const invert=m=>m.map(v=>v?0:1);
const boxErode=(m,w,h,r)=>invert(boxDilate(invert(m),w,h,r));
const closeMask=(m,w,h,r)=>boxErode(boxDilate(m,w,h,r),w,h,r);
function components(m,w,h){const lab=new Int32Array(w*h).fill(-1),comps=[],q=new Int32Array(w*h);
 for(let s=0;s<w*h;s++){if(!m[s]||lab[s]>=0)continue;let head=0,tail=0;q[tail++]=s;lab[s]=comps.length;let x0=w,y0=h,x1=0,y1=0,n=0;
  while(head<tail){const p=q[head++],x=p%w,y=(p/w)|0;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(const nb of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(nb>=0&&m[nb]&&lab[nb]<0){lab[nb]=comps.length;q[tail++]=nb;}}
  comps.push({id:comps.length,n,box:[x0,y0,x1+1,y1+1]});}
 return {lab,comps};}
function fillHoles(m,w,h){const out=new Uint8Array(w*h).fill(1),q=new Int32Array(w*h);let head=0,tail=0;const push=p=>{if(!m[p]&&out[p]){out[p]=0;q[tail++]=p;}};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
 while(head<tail){const p=q[head++],x=p%w,y=(p/w)|0;if(x>0)push(p-1);if(x<w-1)push(p+1);if(y>0)push(p-w);if(y<h-1)push(p+w);}return out;}
// ---------- dışbükey örtü ve en küçük alanlı dikdörtgen ----------
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
 for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
 up.pop();lo.pop();return lo.concat(up);}
function minAreaRect(H){let best=null;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(ang),s=Math.sin(ang);let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
 for(const p of H){const x=p[0]*c+p[1]*s,y=-p[0]*s+p[1]*c;if(x<mnx)mnx=x;if(x>mxx)mxx=x;if(y<mny)mny=y;if(y>mxy)mxy=y;}const area=(mxx-mnx)*(mxy-mny);
 if(!best||area<best.area){const back=(x,y)=>[x*c-y*s,x*s+y*c];best={area,angle:ang,corners:[back(mnx,mny),back(mxx,mny),back(mxx,mxy),back(mnx,mxy)]};}}return best;}
function polyArea(P){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return Math.abs(a)/2;}
// Örtüye yerleşen en büyük dörtgen: dikdörtgen köşelerine en yakın örtü noktalarından başla, yerel iyileştir
function bestQuad(H,rect){if(H.length<=4)return H.slice();let idx=rect.corners.map(c=>{let bi=0,bd=1e18;H.forEach((p,i)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;bi=i;}});return bi;});
 let improved=true,guard=0;while(improved&&guard++<50){improved=false;for(let k=0;k<4;k++){let bestA=polyArea(idx.map(i=>H[i])),bestI=idx[k];for(let i=0;i<H.length;i++){if(idx.includes(i))continue;const t=idx.slice();t[k]=i;const P=t.map(j=>H[j]);const order=[...P].map((p,j)=>({p,a:Math.atan2(p[1]-(P[0][1]+P[2][1])/2,p[0]-(P[0][0]+P[2][0])/2)}));const a=polyArea(order.sort((x,y)=>x.a-y.a).map(o=>o.p));if(a>bestA*1.0005){bestA=a;bestI=i;}}if(bestI!==idx[k]){idx[k]=bestI;improved=true;}}}
 const P=idx.map(i=>H[i]),cx=P.reduce((s,p)=>s+p[0],0)/4,cy=P.reduce((s,p)=>s+p[1],0)/4;P.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));
 let start=0,bs=1e18;P.forEach((p,i)=>{const s=p[0]+p[1];if(s<bs){bs=s;start=i;}});return [0,1,2,3].map(k=>P[(start+k)%4]);} // sol-üst, sağ-üst, sağ-alt, sol-alt
// ---------- 1) baskılı yüzey adayı ----------
function findSurface(data,w,h,options={}){
 const small=downscale(data,w,h,options.max||MAX),{w:W,h:Hh}=small,n=W*Hh,lab=new Float32Array(n*3);
 for(let i=0;i<n;i++){const [L,a,b]=toLab(small.data[i*4],small.data[i*4+1],small.data[i*4+2]);lab[i*3]=L;lab[i*3+1]=a;lab[i*3+2]=b;}
 const r=Math.max(2,Math.round(Math.max(W,Hh)*.012)),cands=[];
 for(const K of options.ks||[6,9]){const {labels,cent}=kmeans(lab,n,K);
 for(let k=0;k<cent.length;k++){
  const m=new Uint8Array(n);for(let i=0;i<n;i++)if(labels[i]===k)m[i]=1;
  const closed=closeMask(m,W,Hh,r),{lab:cl,comps}=components(closed,W,Hh);
  for(const c of comps){if(c.n<n*.02||c.n>n*.92)continue;
   const cm=new Uint8Array(n);for(let i=0;i<n;i++)if(cl[i]===c.id)cm[i]=1;const filled=fillHoles(cm,W,Hh);let fa=0,own=0,touch=0;const pts=[];
   for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!filled[i])continue;fa++;if(m[i])own++;if(x===0||y===0||x===W-1||y===Hh-1)touch++;const edge=x===0||y===0||x===W-1||y===Hh-1||!filled[i-1]||!filled[i+1]||!filled[i-W]||!filled[i+W];if(edge)pts.push([x,y]);}
   const Hl=hull(pts);if(Hl.length<3)continue;const rect=minAreaRect(Hl),rectangularity=fa/Math.max(1,rect.area),content=1-own/fa,area=fa/n;
   const perimeter=2*(W+Hh),touchFrac=touch/perimeter;
   // içerik: yüzeyin %1,5–%55'i baskı/delik olmalı; kenara aşırı dayanan bölge (arka plan) cezalandırılır
   const contentScore=content<.015?content/.015:content>.55?Math.max(0,1-(content-.55)/.3):1;
   const score=Math.sqrt(area)*rectangularity**3*contentScore*(1-Math.min(.9,touchFrac*2.5));
   cands.push({K,cluster:k,color:cent[k],area,rectangularity,content,touchFrac,score,quad:bestQuad(Hl,rect).map(([x,y])=>[x/small.scale,y/small.scale]),rect:rect.corners.map(([x,y])=>[x/small.scale,y/small.scale])});
  }
 }}
 cands.sort((a,b)=>b.score-a.score);return {best:cands[0]||null,candidates:cands.slice(0,6),work:{w:W,h:Hh,scale:small.scale}};
}
// ---------- 2) perspektif düzeltme ----------
function homography(src,dst){const A=[],B=[];for(let i=0;i<4;i++){const [x,y]=dst[i],[u,v]=src[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);B.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);B.push(v);}
 for(let i=0;i<8;i++){let p=i;for(let k=i+1;k<8;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];[B[i],B[p]]=[B[p],B[i]];for(let k=i+1;k<8;k++){const f=A[k][i]/A[i][i];for(let j=i;j<8;j++)A[k][j]-=f*A[i][j];B[k]-=f*B[i];}}
 const h=new Array(8);for(let i=7;i>=0;i--){let t=B[i];for(let j=i+1;j<8;j++)t-=A[i][j]*h[j];h[i]=t/A[i][i];}return [...h,1];}
function rectify(data,w,h,quad,maxSide=1400,up=1){
 const L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let W=Math.max(L(quad[0],quad[1]),L(quad[3],quad[2])),H=Math.max(L(quad[0],quad[3]),L(quad[1],quad[2]));const s=Math.min(up,maxSide/Math.max(W,H));/* up>1: küçük kaynak büyütülerek düzleştirilir */W=Math.max(8,Math.round(W*s));H=Math.max(8,Math.round(H*s));
 const M=homography(quad,[[0,0],[W,0],[W,H],[0,H]]),out=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+.5,Y=y+.5,d=M[6]*X+M[7]*Y+1,u=(M[0]*X+M[1]*Y+M[2])/d-.5,v=(M[3]*X+M[4]*Y+M[5])/d-.5;const ix=Math.max(0,Math.min(w-2,Math.floor(u))),iy=Math.max(0,Math.min(h-2,Math.floor(v))),fx=Math.min(1,Math.max(0,u-ix)),fy=Math.min(1,Math.max(0,v-iy)),o=(y*W+x)*4;
  for(let k=0;k<3;k++){const i00=(iy*w+ix)*4+k,i10=i00+4,i01=i00+w*4,i11=i01+4;out[o+k]=(data[i00]*(1-fx)+data[i10]*fx)*(1-fy)+(data[i01]*(1-fx)+data[i11]*fx)*fy;}out[o+3]=255;}
 return {data:out,w:W,h:H};
}
// ---------- 2b) köşeleri gerçek kenar çizgilerinden bulma ----------
// Beyaz peçete beyaz tabakta, paket benzer renkli zeminde: renk bölgesi taşabilir. Yüzeyin kenarları düz çizgilerdir;
// Hough ile çizgiler bulunur, logoyu içine alan ve kenarları gerçekten çizgi boyunca uzanan dörtgen seçilir.
function refineQuad(data,w,h,quad,center){
 const sm=downscale(data,w,h,700),W=sm.w,H=sm.h,sc=sm.scale,L=new Float32Array(W*H);for(let i=0;i<W*H;i++){const j=i*4;L[i]=.3*sm.data[j]+.59*sm.data[j+1]+.11*sm.data[j+2];}
 const mag=new Float32Array(W*H),ang=new Float32Array(W*H);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,gx=L[i-W+1]+2*L[i+1]+L[i+W+1]-L[i-W-1]-2*L[i-1]-L[i+W-1],gy=L[i+W-1]+2*L[i+W]+L[i+W+1]-L[i-W-1]-2*L[i-W]-L[i-W+1];mag[i]=Math.hypot(gx,gy);ang[i]=Math.atan2(gy,gx);}
 const sorted=Array.from(mag).sort((a,b)=>a-b),thr=Math.max(20,sorted[Math.floor(sorted.length*.9)]),edge=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(mag[i]>=thr)edge[i]=1;
 const R=Math.ceil(Math.hypot(W,H)),T=180,acc=new Float32Array(T*(2*R+1)),cosT=[],sinT=[];for(let t=0;t<T;t++){cosT.push(Math.cos(t*Math.PI/T));sinT.push(Math.sin(t*Math.PI/T));}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!edge[i])continue;let gt=Math.round(((ang[i]%Math.PI)+Math.PI)%Math.PI/Math.PI*T)%T;for(let d=-6;d<=6;d++){const t=(gt+d+T)%T,r=Math.round(x*cosT[t]+y*sinT[t]);acc[t*(2*R+1)+r+R]+=1;}}
 const peaks=[];for(let t=0;t<T;t++)for(let r=-R;r<=R;r++){const v=acc[t*(2*R+1)+r+R];if(v<Math.max(W,H)*.12)continue;let best=true;for(let dt=-4;dt<=4&&best;dt++)for(let dr=-8;dr<=8;dr++){const tt=(t+dt+T)%T,rr=r+dr*(t+dt<0||t+dt>=T?-1:1);if(rr<-R||rr>R)continue;if(acc[tt*(2*R+1)+rr+R]>v){best=false;break;}}if(best)peaks.push({t,r,v});}
 peaks.sort((a,b)=>b.v-a.v);
 // Görüntünün baştan sona kesintisiz kenarı (ekran/fotoğraf çerçevesi, masa kenarı) nesne kenarı değildir
 const fullSpan=l=>{const c=cosT[l.t],s2=sinT[l.t];let n=0,hit=0;for(let k=0;k<=200;k++){let x,y;if(Math.abs(s2)>.5){x=k/200*(W-1);y=(l.r-x*c)/s2;}else{y=k/200*(H-1);x=(l.r-y*s2)/c;}if(x<0||y<0||x>=W||y>=H)continue;n++;const X=Math.round(x),Y=Math.round(y);let ok=false;for(let d=-2;d<=2&&!ok;d++){const yy=Abs(s2)>.5?Y+d:Y,xx=Abs(s2)>.5?X:X+d;if(xx>=0&&yy>=0&&xx<W&&yy<H&&edge[yy*W+xx])ok=true;}if(ok)hit++;}const axis=l.t<=1||l.t>=179||Math.abs(l.t-90)<=1;return n>50&&hit/n>(axis?.5:.8);};
 const Abs=Math.abs,lines=peaks.filter(l=>!fullSpan(l)).slice(0,22);
 // Renk bölgesi dörtgeninin kenarları da aday çizgi: beyaz-beyaz gibi zayıf kenarlarda (peçete/tabak) çizgi bulunamazsa bunlar kullanılır
 const qs=quad.map(([x,y])=>[x*sm.scale,y*sm.scale]);for(let e=0;e<4;e++){const p=qs[e],q=qs[(e+1)%4];let th=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2;th=((th%Math.PI)+Math.PI)%Math.PI;const t=Math.round(th/Math.PI*T)%T,r=Math.round(p[0]*cosT[t]+p[1]*sinT[t]);lines.push({t,r,v:0,pseudo:true});}
 if(lines.length<4)return null;
 const inter=(a,b)=>{const d=cosT[a.t]*sinT[b.t]-sinT[a.t]*cosT[b.t];if(Math.abs(d)<1e-6)return null;return [(a.r*sinT[b.t]-sinT[a.t]*b.r)/d,(cosT[a.t]*b.r-a.r*cosT[b.t])/d];};
 const supportRaw=(p,q)=>{const n=Math.max(10,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/2));let hit=0;for(let k=0;k<=n;k++){const x=Math.round(p[0]+(q[0]-p[0])*k/n),y=Math.round(p[1]+(q[1]-p[1])*k/n);let ok=false;for(let dy=-2;dy<=2&&!ok;dy++)for(let dx=-2;dx<=2;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&edge[Y*W+X]){ok=true;break;}}if(ok)hit++;}return hit/(n+1);};
 const support=supportRaw;
 const cx=center[0]*sc,cy=center[1]*sc,q0=quad.map(([x,y])=>[x*sc,y*sc]),area0=polyArea(q0),tdist=(a,b)=>{const d=Math.abs(a-b)%T;return Math.min(d,T-d);};
 const inside=(P,x,y)=>{let s=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);if(c===0)continue;if(!s)s=Math.sign(c);else if(Math.sign(c)!==s)return false;}return true;};
 let best=null;
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){if(tdist(lines[i].t,lines[j].t)>25)continue;const A=[lines[i],lines[j]];if(Math.abs(A[0].r-A[1].r)<20&&tdist(A[0].t,A[1].t)<5)continue;
  for(let k=0;k<lines.length;k++)for(let l=k+1;l<lines.length;l++){if(k===i||k===j||l===i||l===j)continue;if(tdist(lines[k].t,lines[l].t)>25)continue;const dA=tdist(lines[i].t,lines[k].t);if(dA<40)continue;
   const B=[lines[k],lines[l]],P=[inter(A[0],B[0]),inter(B[0],A[1]),inter(A[1],B[1]),inter(B[1],A[0])];if(P.some(p=>!p||p[0]<-W*.05||p[1]<-H*.05||p[0]>W*1.05||p[1]>H*1.05))continue;
   if(!inside(P,cx,cy))continue;const ar=polyArea(P);if(ar<area0*.3||ar>area0*1.25||ar<W*H*.03)continue;
   const sideLines=[A[0],B[0],A[1],B[1]],sup=[0,1,2,3].map(e=>sideLines[e].pseudo?Math.max(.6,support(P[e],P[(e+1)%4])):support(P[e],P[(e+1)%4])),minS=Math.min(...sup),mean=sup.reduce((a,b)=>a+b,0)/4;if(minS<.35)continue;
   // Nesne kenarı köşede biter; çerçeve/masa çizgisi köşeden sonra da sürer → köşe ötesindeki destek cezalandırılır
   let ext=0;for(let e=0;e<4;e++){const p=P[e],q=P[(e+1)%4],dx=q[0]-p[0],dy=q[1]-p[1];ext=Math.max(ext,support([p[0]-dx*.25,p[1]-dy*.25],[p[0]-dx*.03,p[1]-dy*.03]),support([q[0]+dx*.03,q[1]+dy*.03],[q[0]+dx*.25,q[1]+dy*.25]));}
   // Renk bölgesiyle uyum: dörtgenin ne kadarı ilk (renk) bölgesinin içinde (masa, çatal gibi dışarı taşmalar düşük)
   let inn=0,tot=0;const bx0=Math.min(...P.map(p=>p[0])),bx1=Math.max(...P.map(p=>p[0])),by0=Math.min(...P.map(p=>p[1])),by1=Math.max(...P.map(p=>p[1]));
   for(let gy=0;gy<24;gy++)for(let gx=0;gx<24;gx++){const x=bx0+(gx+.5)/24*(bx1-bx0),y=by0+(gy+.5)/24*(by1-by0);if(!inside(P,x,y))continue;tot++;if(inside(q0,x,y))inn++;}
   const precision=tot?inn/tot:0;
   const score=mean*Math.sqrt(ar/area0>1?1:ar/area0)*(.7+.3*minS)*(1-Math.max(0,ext-.35))*precision*precision;if(!best||score>best.score)best={score,P,mean,minS};}}
 if(!best||best.mean<.55)return null;
 const P=best.P,cxp=P.reduce((a,p)=>a+p[0],0)/4,cyp=P.reduce((a,p)=>a+p[1],0)/4;P.sort((a,b)=>Math.atan2(a[1]-cyp,a[0]-cxp)-Math.atan2(b[1]-cyp,b[0]-cxp));let st=0,bs=1e18;P.forEach((p,i)=>{const s2=p[0]+p[1];if(s2<bs){bs=s2;st=i;}});
 return {quad:[0,1,2,3].map(k=>[P[(st+k)%4][0]/sc,P[(st+k)%4][1]/sc]),support:best.mean,minSupport:best.minS};}
// ---------- 3) ışık dengeleme ve mürekkep ----------
function surfaceColor(data,w,h){ // baskı dışı en yaygın renk (kaba histogram)
 const bins=new Map();for(let i=0;i<w*h;i+=2){const j=i*4,key=(data[j]>>4)<<8|(data[j+1]>>4)<<4|(data[j+2]>>4);bins.set(key,(bins.get(key)||0)+1);}
 let bk=0,bn=0;for(const [k,n] of bins)if(n>bn){bn=n;bk=k;}const c=[(bk>>8&15)*16+8,(bk>>4&15)*16+8,(bk&15)*16+8];
 let s=[0,0,0],n=0;for(let i=0;i<w*h;i+=2){const j=i*4;if(Math.abs(data[j]-c[0])<24&&Math.abs(data[j+1]-c[1])<24&&Math.abs(data[j+2]-c[2])<24){s[0]+=data[j];s[1]+=data[j+1];s[2]+=data[j+2];n++;}}
 return n?s.map(v=>v/n):c;}
function flatten(img,surface){ // yüzeydeki parlama/gölgeyi böl: hücre başına yüzeye en yakın piksellerin ortalaması
 const {data,w,h}=img,G=Math.max(8,Math.round(Math.max(w,h)/40)),gw=Math.ceil(w/G),gh=Math.ceil(h/G),bg=new Float32Array(gw*gh*3);
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const px=[];for(let y=gy*G;y<Math.min(h,(gy+1)*G);y++)for(let x=gx*G;x<Math.min(w,(gx+1)*G);x++){const j=(y*w+x)*4;px.push([data[j],data[j+1],data[j+2],Math.abs(data[j]-surface[0])+Math.abs(data[j+1]-surface[1])+Math.abs(data[j+2]-surface[2])]);}
  px.sort((a,b)=>a[3]-b[3]);const keep=px.slice(0,Math.max(1,Math.floor(px.length*.5)));const o=(gy*gw+gx)*3;for(let k=0;k<3;k++)bg[o+k]=keep.reduce((t,p)=>t+p[k],0)/keep.length;}
 // komşu hücrelerle yumuşat (yüzeyin tamamen baskıyla kaplı hücreleri için)
 const sm=new Float32Array(bg.length);for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++)for(let k=0;k<3;k++){let t=0,n=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=gx+dx,Y=gy+dy;if(X<0||Y<0||X>=gw||Y>=gh)continue;const v=bg[(Y*gw+X)*3+k];t+=v;n++;}sm[(gy*gw+gx)*3+k]=t/n;}
 const out=new Uint8ClampedArray(data.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const fx=Math.min(gw-1,Math.max(0,x/G-.5)),fy=Math.min(gh-1,Math.max(0,y/G-.5)),x0=Math.floor(fx),y0=Math.floor(fy),x1=Math.min(gw-1,x0+1),y1=Math.min(gh-1,y0+1),ax=fx-x0,ay=fy-y0,j=(y*w+x)*4;
  for(let k=0;k<3;k++){const b=(sm[(y0*gw+x0)*3+k]*(1-ax)+sm[(y0*gw+x1)*3+k]*ax)*(1-ay)+(sm[(y1*gw+x0)*3+k]*(1-ax)+sm[(y1*gw+x1)*3+k]*ax)*ay;out[j+k]=Math.max(0,Math.min(255,data[j+k]*surface[k]/Math.max(8,b)));}out[j+3]=255;}
 return {data:out,w,h};}
// Koyu zeminde (gece tabelası, neon) zemin rengi ışıkla değişir: mürekkep, yerel zeminden belirgin parlak piksellerdir.
function inkMaskLightOnDark(img,wide=false){const {data,w,h}=img,G=Math.max(8,Math.round(Math.max(w,h)/30)),gw=Math.ceil(w/G),gh=Math.ceil(h/G),bg=new Float32Array(gw*gh),lum=new Float32Array(w*h);
 for(let i=0;i<w*h;i++){const j=i*4;lum[i]=.3*data[j]+.59*data[j+1]+.11*data[j+2];}
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const v=[];for(let y=gy*G;y<Math.min(h,(gy+1)*G);y++)for(let x=gx*G;x<Math.min(w,(gx+1)*G);x++)v.push(lum[y*w+x]);v.sort((a,b)=>a-b);bg[gy*gw+gx]=v[Math.floor(v.length*(wide?.1:.25))];}
 const m=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let b=1e9;const gx=Math.min(gw-1,Math.floor(x/G)),gy=Math.min(gh-1,Math.floor(y/G));const rr=wide?2:1;for(let dy=-rr;dy<=rr;dy++)for(let dx=-rr;dx<=rr;dx++){const X=gx+dx,Y=gy+dy;if(X>=0&&Y>=0&&X<gw&&Y<gh)b=Math.min(b,bg[Y*gw+X]);}if(lum[y*w+x]>Math.max(b+55,b*1.9))m[y*w+x]=1;}
 return m;}
function inkMask(img,surface,threshold=22){const {data,w,h}=img,S=toLab(...surface),m=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const j=i*4,L=toLab(data[j],data[j+1],data[j+2]),d=d3(L,S);if(d<=threshold)continue;const dC=Math.hypot(L[1]-S[1],L[2]-S[2]);if(Math.abs(S[0]-L[0])<=8&&dC>10&&Math.hypot(L[1],L[2])>Math.hypot(S[1],S[2])+8&&d<=threshold*1.75)continue;/* renkli mürekkebin JPEG renk taşması halesi (koyulaşmayan) sayılmaz */m[i]=1;}return m;}
// ---------- 4) temizlik: kenar parçaları, kayıt işaretleri, gürültü ----------
function cleanInk(m,w,h){
 const {lab,comps}=components(m,w,h),keep=new Uint8Array(comps.length),area=w*h,band=Math.round(Math.min(w,h)*.035);
 for(const c of comps){const [x0,y0,x1,y1]=c.box,bw=x1-x0,bh=y1-y0;
  if(c.n<Math.max(6,area*.00002))continue;                                    // gürültü
  if(x0<=0||y0<=0||x1>=w||y1>=h)continue;                                      // yüzey dışına taşan (arka plan, dikiş)
  const nearEdge=x0<band||y0<band||x1>w-band||y1>h-band,small=Math.max(bw,bh)<Math.min(w,h)*.06;
  if(nearEdge&&small&&c.n/(bw*bh)>.8)continue;                                 // köşe kayıt işareti (dolu küçük kare)
  keep[c.id]=1;}
 // Kenar bandında kalan ve ana içerikten uzak, ince/küçük yazılar (ör. "Buradan açınız", üretici satırı)
 let cx0=w,cy0=h,cx1=0,cy1=0;for(const c of comps)if(keep[c.id]){const [x0,y0,x1,y1]=c.box,inBand=x0<band||y0<band||x1>w-band||y1>h-band;if(inBand)continue;cx0=Math.min(cx0,x0);cy0=Math.min(cy0,y0);cx1=Math.max(cx1,x1);cy1=Math.max(cy1,y1);}
 if(cx1>cx0)for(const c of comps)if(keep[c.id]){const [x0,y0,x1,y1]=c.box,inBand=x0<band||y0<band||x1>w-band||y1>h-band;if(!inBand)continue;const gap=Math.max(cx0-x1,x0-cx1,cy0-y1,y0-cy1);const tiny=Math.max(x1-x0,y1-y0)<Math.min(w,h)*.04||Math.min(x1-x0,y1-y0)<Math.min(w,h)*.02;if(gap>Math.min(w,h)*.02&&tiny)keep[c.id]=0;}
 // Esaslı parçaların kutusu (kenar bandı hariç); dışında kalan küçük parçalar doku/üretici yazısıdır
 let bx0=w,by0=h,bx1=0,by1=0;const big=area*.0005;for(const c of comps)if(keep[c.id]&&c.n>=big){const [x0,y0,x1,y1]=c.box;if(x0<band&&x1<band*2||y0<band&&y1<band*2||x1>w-band&&x0>w-band*2||y1>h-band&&y0>h-band*2)continue;bx0=Math.min(bx0,x0);by0=Math.min(by0,y0);bx1=Math.max(bx1,x1);by1=Math.max(by1,y1);}
 // kutu dışındaki küçük parçalar birbirine yakınsa küme olur; kümenin toplam mürekkebi esaslıysa ve ana içeriğe yakınsa
 // (müşterinin ek yazı bloğu: slogan, ikonlu açıklama) korunur, dağınık benekler (doku) atılır
 const keepCluster=new Set();if(bx1>bx0){const km=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(lab[i]>=0&&keep[lab[i]]&&comps[lab[i]].n<big)km[i]=1;
  const R=Math.max(2,Math.round(Math.min(w,h)*.012)),G=components(boxDilate(km,w,h,R),w,h),mass=new Map(),cnt=new Map();
  for(const c of comps)if(keep[c.id]&&c.n<big){const g=G.lab[c.box[1]*w+c.box[0]]??-1,gg=g>=0?g:G.lab[((c.box[1]+c.box[3])>>1)*w+((c.box[0]+c.box[2])>>1)];if(gg<0)continue;c._g=gg;mass.set(gg,(mass.get(gg)||0)+c.n);cnt.set(gg,(cnt.get(gg)||0)+1);}
  const near=Math.min(w,h)*.2;for(const [g,ms] of mass){const b=G.comps[g].box,gap=Math.max(bx0-b[2],b[0]-bx1,by0-b[3],b[1]-by1,0);if(ms>=big*1.5&&cnt.get(g)>=4&&gap<=near)keepCluster.add(g);}}
 if(bx1>bx0){const mg=Math.round(Math.min(w,h)*.03);for(const c of comps)if(keep[c.id]&&c.n<big){const [x0,y0,x1,y1]=c.box;if((x1<bx0-mg||x0>bx1+mg||y1<by0-mg||y0>by1+mg)&&!keepCluster.has(c._g))keep[c.id]=0;}}
 // Kenara yapışık doku kümesi (paket dikişi, kırışık parlama): kenarın %15'i içinde ve yalnız çok küçük beneklerden oluşur
 {const kept=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(lab[i]>=0&&keep[lab[i]])kept[i]=1;const R=Math.max(2,Math.round(Math.min(w,h)*.025)),groups=components(boxDilate(kept,w,h,R),w,h);
  const sizes=comps.filter(c=>keep[c.id]).map(c=>c.n).sort((a,b)=>a-b),med=sizes.length?sizes[sizes.length>>1]:0;const members=new Map();
  for(const c of comps)if(keep[c.id]){const [x0,y0]=c.box,g=groups.lab[y0*w+x0];if(g<0)continue;if(!members.has(g))members.set(g,[]);members.get(g).push(c);}
  for(const [g,list] of members){const gb=groups.comps[g].box,edge=gb[3]<h*.15||gb[1]>h*.85||gb[2]<w*.15||gb[0]>w*.85;if(!edge)continue;const ms=list.map(c=>c.n).sort((a,b)=>a-b),gm=ms[ms.length>>1];
   if(list.length>=6&&gm<med*.25)for(const c of list)keep[c.id]=0;}}
 const out=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(lab[i]>=0&&keep[lab[i]])out[i]=1;return out;
}
// ---------- 5) yön ----------
function rotateMask(m,w,h,q){if(q%4===0)return {m,w,h};const W=q%2?h:w,H=q%2?w:h,o=new Uint8Array(W*H);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!m[y*w+x])continue;let X,Y;if(q===1){X=h-1-y;Y=x;}else if(q===2){X=w-1-x;Y=h-1-y;}else{X=y;Y=w-1-x;}o[Y*W+X]=1;}return {m:o,w:W,h:H};}
function rotateRGBA(img,q){if(q%4===0)return img;const {data,w,h}=img,W=q%2?h:w,H=q%2?w:h,o=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let X,Y;if(q===1){X=h-1-y;Y=x;}else if(q===2){X=w-1-x;Y=h-1-y;}else{X=y;Y=w-1-x;}const s=(y*w+x)*4,d=(Y*W+X)*4;o[d]=data[s];o[d+1]=data[s+1];o[d+2]=data[s+2];o[d+3]=data[s+3];}return {data:o,w:W,h:H};}
function lineScore(m,w,h){ // yatay yazı satırları: satır izdüşümünde belirgin tepe ve boşluklar
 const row=new Float64Array(h);let tot=0;for(let y=0;y<h;y++){let n=0;for(let x=0;x<w;x++)n+=m[y*w+x];row[y]=n;tot+=n;}if(!tot)return 0;
 let empty=0,trans=0;const thr=tot/h*.08;for(let y=0;y<h;y++){if(row[y]<=thr)empty++;if(y&&((row[y]>thr)!==(row[y-1]>thr)))trans++;}
 const mean=tot/h;let v=0;for(let y=0;y<h;y++)v+=(row[y]-mean)**2;return Math.sqrt(v/h)/mean+trans/h*20*(empty/h);}
function textBands(m,w,h){const row=new Float64Array(h);let tot=0;for(let y=0;y<h;y++){let n=0;for(let x=0;x<w;x++)n+=m[y*w+x];row[y]=n;tot+=n;}const thr=Math.max(1,tot/h*.08),bands=[];let s=-1;
 for(let y=0;y<=h;y++){const on=y<h&&row[y]>thr;if(on&&s<0)s=y;if(!on&&s>=0){if(y-s>=4)bands.push([s,y]);s=-1;}}return bands;}
// Taban çizgisi düz, üst kenar dağınıktır (büyük/küçük harf, nokta, şapka). Ters yazıda tersi olur.
function uprightEvidence(m,w,h){let score=0;
 for(const [y0,y1] of textBands(m,w,h)){const tops=[],bots=[];for(let x=0;x<w;x++){let t=-1,b=-1;for(let y=y0;y<y1;y++)if(m[y*w+x]){if(t<0)t=y;b=y;}if(t>=0){tops.push(t);bots.push(b);}}
  if(tops.length<12)continue;const H=y1-y0,mode=a=>{const c=new Map();for(const v of a)c.set(v,(c.get(v)||0)+1);let bv=0,bn=0;for(const [v,n] of c)if(n>bn){bn=n;bv=v;}return bv;};
  const near=(a,v)=>a.filter(x=>Math.abs(x-v)<=Math.max(1,H*.06)).length/a.length; // ortak kenara oturan sütun oranı
  score+=(near(bots,mode(bots))-near(tops,mode(tops)))*tops.length;}
 return score;}
// Harfleri kelime/satır hâlinde birleştir: kelimeler enine uzundur. Alan ağırlıklı log(en/boy) > 0 → yatay yazı.
function wordAxis(m,w,h){const {comps}=components(m,w,h);const hs=comps.filter(c=>c.n>=8).map(c=>Math.min(c.box[2]-c.box[0],c.box[3]-c.box[1])).sort((a,b)=>a-b);if(!hs.length)return 0;
 const r=Math.max(1,Math.round(hs[hs.length>>1]*.45)),dil=boxDilate(m,w,h,r),{comps:words}=components(dil,w,h);let t=0,n=0;
 for(const c of words){const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];if(c.n<r*r*4)continue;const wt=Math.sqrt(c.n);t+=Math.log(bw/bh)*wt;n+=wt;}return n?t/n:0;}
// Satır kapsamı: bu yönde çıkan yazı satırlarının toplam uzunluğu (karesi) — gerçek yönde satırlar uzun ve düzenlidir
function lineCoverage(m,w,h){let t=0;for(const [x0,y0,x1,y1] of textLines(m,w,h))t+=((x1-x0)/w)**2*Math.min(1,(x1-x0)/Math.max(1,(y1-y0)*2));return t;}
function orientation(m,w,h){const axis=wordAxis(m,w,h),h0=lineScore(m,w,h),r=rotateMask(m,w,h,1),h1=lineScore(r.m,r.w,r.h),c0=lineCoverage(m,w,h),c1=lineCoverage(r.m,r.w,r.h);
 const base=Math.abs(axis)>.25?(axis<0?1:0):(Math.max(c0,c1)>0&&Math.abs(c0-c1)/Math.max(c0,c1)>.2?(c1>c0?1:0):(h1>h0*1.15?1:0));const a=rotateMask(m,w,h,base),b=rotateMask(m,w,h,base+2);
 const ea=uprightEvidence(a.m,a.w,a.h),eb=uprightEvidence(b.m,b.w,b.h);return {quarterTurns:ea>=eb?base:base+2,base,evidence:{c0,c1,axis,horizontal:h0,vertical:h1,upright:ea,flipped:eb}};}
// ---------- 6) yazı satırı kesitleri (yön sınıflandırıcısı için) ----------
function textLines(m,w,h){const row=new Float64Array(h);let tot=0;for(let y=0;y<h;y++){let n=0;for(let x=0;x<w;x++)n+=m[y*w+x];row[y]=n;tot+=n;}const thr=Math.max(1,tot/h*.06),bands=[];let s=-1;
 for(let y=0;y<=h;y++){const on=y<h&&row[y]>thr;if(on&&s<0)s=y;if(!on&&s>=0){if(y-s>=6)bands.push([s,y]);s=-1;}}
 const lines=[];for(const [y0,y1] of bands){const H=y1-y0,col=new Uint8Array(w);for(let x=0;x<w;x++)for(let y=y0;y<y1;y++)if(m[y*w+x]){col[x]=1;break;}let s2=-1,gap=0,last=-1;
  for(let x=0;x<=w;x++){if(x<w&&col[x]){if(s2<0)s2=x;last=x;gap=0;}else if(s2>=0){gap++;if(gap>H*1.2||x===w){if(last-s2>H*1.2)lines.push([s2,y0,last+1,y1]);s2=-1;gap=0;}}}}
 return lines;}
// Harf parçalarından yazı satırları: benzer boyda, dikey olarak örtüşen ve yakın aralıklı en az 3 parça.
// Yön sınıflandırıcısına yalnız gerçek yazı gider (tabak kenarı, bardak, gölge gibi parçalar satıra girmez).
function glyphLines(m,w,h){const {comps}=components(m,w,h),md=Math.min(w,h);
 const g=comps.filter(c=>{const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];return c.n>=10&&bh>=Math.max(w,h)*.008&&bh<=md*.92&&bw<=bh*3.5&&c.n/(bw*bh)>.08;}).map(c=>({x0:c.box[0],y0:c.box[1],x1:c.box[2],y1:c.box[3],h:c.box[3]-c.box[1]})).sort((a,b)=>a.x0-b.x0);
 const used=new Uint8Array(g.length),lines=[];
 for(let i=0;i<g.length;i++){if(used[i])continue;const line=[g[i]];used[i]=1;let last=g[i];
  for(let j=i+1;j<g.length;j++){if(used[j])continue;const c=g[j],ov=Math.min(last.y1,c.y1)-Math.max(last.y0,c.y0),mh=Math.min(last.h,c.h),ratio=c.h/last.h,gap=c.x0-last.x1;
   if(gap>Math.max(last.h,c.h)*1.6)break;if(ov>=mh*.5&&ratio>.45&&ratio<2.2){line.push(c);used[j]=1;last=c;}}
  if(line.length>=3){const x0=Math.min(...line.map(c=>c.x0)),y0=Math.min(...line.map(c=>c.y0)),x1=Math.max(...line.map(c=>c.x1)),y1=Math.max(...line.map(c=>c.y1));lines.push({box:[x0,y0,x1,y1],count:line.length,height:y1-y0});}}
 return lines.sort((a,b)=>b.count*b.height-a.count*a.height);}
function inkContrast(img,surface){const S=toLab(...surface),c=new Float32Array(img.w*img.h);for(let i=0;i<c.length;i++){const j=i*4;c[i]=d3(toLab(img.data[j],img.data[j+1],img.data[j+2]),S);}return c;}
// İçerik dışı kırıntılar: ışık dokusu/yansıma parçaları zemine göre soluktur. Ana yazıya göre soluk satırlar satır sayılmaz;
// ana içeriğe uzak ve soluk ya da küçük kümeler atılır. QR/amblem gibi belirgin, büyük grafikler korunur.
function dropOutliers(m,w,h,contrast,img){
 const all=glyphLines(m,w,h);if(!all.length)return m;
 const lineC=l=>{const [x0,y0,x1,y1]=l.box;let t=0,n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x;if(m[i]){t+=contrast[i];n++;}}return n?t/n:0;};
 for(const l of all)l.c=lineC(l);const ref=all.slice(0,3).reduce((a,l)=>Math.max(a,l.c),0),lines=all.filter(l=>l.c>=ref*.72);if(!lines.length)return m;
 const gh=lines.map(l=>l.height).sort((a,b)=>a-b)[lines.length>>1],R=Math.max(2,Math.min(Math.round(gh*.22),Math.round(Math.min(w,h)*.012))),cl=components(boxDilate(m,w,h,R),w,h),inkPer=new Float64Array(cl.comps.length),cPer=new Float64Array(cl.comps.length);
 for(let i=0;i<w*h;i++)if(m[i]&&cl.lab[i]>=0){inkPer[cl.lab[i]]++;cPer[cl.lab[i]]+=contrast[i];}
 let lineInk=0;for(const l of lines){const [x0,y0,x1,y1]=l.box;let n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)n+=m[y*w+x];lineInk=Math.max(lineInk,n);}
 // Ana yazı bölgesi: güçlü satırların birleşik kutusu, en büyük satır yüksekliğinin 1,5 katı genişletilmiş.
 // Bir küme alanının en az %60'ı bu bölgedeyse ve bir satıra yakınsa içeriktir (logo çemberi evet, tabak kenarı hayır).
 const maxLH=Math.max(...lines.map(l=>l.height)),U=[Math.min(...lines.map(l=>l.box[0]))-maxLH*1.5,Math.min(...lines.map(l=>l.box[1]))-maxLH*1.5,Math.max(...lines.map(l=>l.box[2]))+maxLH*1.5,Math.max(...lines.map(l=>l.box[3]))+maxLH*1.5];
 const inside=box=>{const ix=Math.max(0,Math.min(box[2],U[2])-Math.max(box[0],U[0])),iy=Math.max(0,Math.min(box[3],U[3])-Math.max(box[1],U[1]));return ix*iy/Math.max(1,(box[2]-box[0])*(box[3]-box[1]));};
 const near=box=>inside(box)>=.6&&lines.some(l=>{const [x0,y0,x1,y1]=l.box,pad=gh*.6;return !(box[2]<x0-pad||box[0]>x1+pad||box[3]<y0-pad||box[1]>y1+pad);});
 const colOf=(box,test)=>{const [x0,y0,x1,y1]=box;let r=0,g=0,b=0,n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x;if(!m[i]||!test(i))continue;const j=i*4;r+=img.data[j];g+=img.data[j+1];b+=img.data[j+2];n++;}return n?toLab(r/n,g/n,b/n):null;};
 const lineCols=img?lines.slice(0,4).map(l=>colOf(l.box,()=>true)).filter(Boolean):[];
 const keep=new Uint8Array(cl.comps.length);
 for(const c of cl.comps){const ink=inkPer[c.id],meanC=cPer[c.id]/Math.max(1,ink),[x0,y0,x1,y1]=c.box,density=ink/Math.max(1,(x1-x0-2*R)*(y1-y0-2*R));
  let far=false;if(img&&lineCols.length&&density>.5){const col=colOf(c.box,i=>cl.lab[i]===c.id);far=!!col&&lineCols.every(L=>d3(col,L)>35);}
  keep[c.id]=(near(c.box)&&meanC>=ref*.5)||(ink>=lineInk*.25&&density>=.18&&meanC>=ref*.72&&!far)?1:0;}
 const out=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(m[i]&&cl.lab[i]>=0&&keep[cl.lab[i]])out[i]=1;return out;}
// Logo grubu: en belirgin yazı satırı (marka adı) + ona yakın, yeterince büyük satırlar + bu grubun kutusuna giren
// simge/grafikler. Grubun dışındaki her şey (gölge, parmak, arka plan parçası, küçük adres/telefon satırları) atılır.
function brandGroup(m,w,h){
 const lines=glyphLines(m,w,h);if(!lines.length)return m;
 const brand=lines.reduce((b,l)=>l.count*l.height*l.height>b.count*b.height*b.height?l:b,lines[0]),H=brand.height;
 // Müşterinin gönderdiği tüm yazı satırları korunur (adres, telefon, Instagram dahil): yeterince belirgin her satır gruba girer.
 // Yalnız yazı olmayan lekeler (gölge, parmak, arka plan parçası) grup dışında kalıp atılır.
 let box=brand.box.slice();const used=new Set([brand]),extra=lines.filter(l=>l!==brand&&l.count>=4&&l.height>=Math.max(6,H*.12));let grew=true;
 while(grew){grew=false;for(const l of lines){if(used.has(l)||l.height<H*.3)continue;const [x0,y0,x1,y1]=l.box,vgap=Math.max(box[1]-y1,y0-box[3]),hov=Math.min(box[2],x1)-Math.max(box[0],x0);
  const vov=Math.min(box[3],y1)-Math.max(box[1],y0),hgap=Math.max(box[0]-x1,x0-box[2]);
  // alt/üst satır ya da aynı hizada yan yana duran ikinci marka/satır
  if((vgap<=H*1.2&&hov>-H*.5)||(vov>0&&hgap<=H*2)){used.add(l);box=[Math.min(box[0],x0),Math.min(box[1],y0),Math.max(box[2],x1),Math.max(box[3],y1)];grew=true;}}}
 // simge/grafik: kutuya bitişik ya da kutuyla örtüşen bileşenler (yanındaki simge, üstündeki amblem, çevresindeki çember)
 const {lab,comps}=components(m,w,h),keep=new Uint8Array(comps.length);grew=true;
 const touches=(b,c,pad)=>!(c[2]<b[0]-pad||c[0]>b[2]+pad||c[3]<b[1]-pad||c[1]>b[3]+pad);
 while(grew){grew=false;for(const c of comps){if(keep[c.id]||c.n<6)continue;const cb=c.box,inside=cb[0]>=box[0]&&cb[1]>=box[1]&&cb[2]<=box[2]&&cb[3]<=box[3],big=Math.max(cb[2]-cb[0],cb[3]-cb[1])>=H*.5;
  if(inside||(big&&touches(box,cb,H*.6))||touches(box,cb,H*.15)){keep[c.id]=1;if(!inside){box=[Math.min(box[0],cb[0]),Math.min(box[1],cb[1]),Math.max(box[2],cb[2]),Math.max(box[3],cb[3])];grew=true;}}}}
 for(let pass=0;pass<2;pass++){let added=false;for(const l of lines){if(used.has(l)||l.height<H*.3)continue;const [x0,y0,x1,y1]=l.box,vgap=Math.max(box[1]-y1,y0-box[3]),hov=Math.min(box[2],x1)-Math.max(box[0],x0),vov=Math.min(box[3],y1)-Math.max(box[1],y0),hgap=Math.max(box[0]-x1,x0-box[2]);
  if((vgap<=H*1.2&&hov>-H*.5)||(vov>0&&hgap<=H*2)){used.add(l);box=[Math.min(box[0],x0),Math.min(box[1],y0),Math.max(box[2],x1),Math.max(box[3],y1)];added=true;}}
  if(!added)break;for(const c of comps){if(keep[c.id]||c.n<6)continue;const cb=c.box,inside=cb[0]>=box[0]&&cb[1]>=box[1]&&cb[2]<=box[2]&&cb[3]<=box[3],big=Math.max(cb[2]-cb[0],cb[3]-cb[1])>=H*.5;if(inside||(big&&touches(box,cb,H*.6))||touches(box,cb,H*.15))keep[c.id]=1;}}
 // Ek yazı satırları (adres, telefon...): yalnız kendi kutusundaki harf parçaları eklenir; büyük lekeler çekilmez
 for(const l of extra){const [x0,y0,x1,y1]=l.box,pad=l.height*.35;for(const c of comps){if(keep[c.id])continue;const b=c.box;if(b[0]>=x0-pad&&b[2]<=x1+pad&&b[1]>=y0-pad&&b[3]<=y1+pad&&(b[3]-b[1])<=l.height*1.6)keep[c.id]=1;}}
 // Ek yazı blokları: yan yana/alt alta duran ek satırlar bir blok olur; bloğun içindeki ve hemen yanındaki simge, ayırıcı çizgi gibi parçalar da eklenir
 {const ex=extra.filter(l=>comps.some(c=>keep[c.id]&&c.box[0]>=l.box[0]-2&&c.box[2]<=l.box[2]+2&&c.box[1]>=l.box[1]-2&&c.box[3]<=l.box[3]+2));const blocks=[];
  for(const l of ex){const b=blocks.find(B=>{const lh=l.height,vg=Math.max(B.box[1]-l.box[3],l.box[1]-B.box[3]),hg=Math.max(B.box[0]-l.box[2],l.box[0]-B.box[2]);return vg<=lh*1.2&&hg<=lh*3;});
   if(b){b.box=[Math.min(b.box[0],l.box[0]),Math.min(b.box[1],l.box[1]),Math.max(b.box[2],l.box[2]),Math.max(b.box[3],l.box[3])];b.lh=Math.max(b.lh,l.height);}else blocks.push({box:l.box.slice(),lh:l.height});}
  for(const B of blocks){const px=B.lh*2.6,py=B.lh*1.2,bh=B.box[3]-B.box[1];for(const c of comps){if(keep[c.id]||c.n<6)continue;const b=c.box;if(b[0]>=B.box[0]-px&&b[2]<=B.box[2]+px&&b[1]>=B.box[1]-py&&b[3]<=B.box[3]+py&&(b[3]-b[1])<=Math.max(bh*1.3+2,B.lh*2.6)&&(b[2]-b[0])<=Math.max(B.lh*2.5,(B.box[2]-B.box[0])*.5))keep[c.id]=1;}}}
 const out=new Uint8Array(w*h);for(let i=0;i<w*h;i++)if(lab[i]>=0&&keep[lab[i]])out[i]=1;return out;}
// Eğiklik: harf satırlarının taban çizgisi açısı (harf alt noktalarına dayanıklı doğru oturtma, satır ağırlıklı).
// Logo bu açının tersine çevrilir; yazı karşıdan bakılıyormuş gibi yatay olur.
function baselineAngle(m,w,h){
 const {comps}=components(m,w,h),md=Math.min(w,h);let sum=0,wt=0;
 for(const l of glyphLines(m,w,h)){if(l.count<4)continue;const [x0,y0,x1,y1]=l.box;
  const pts=comps.filter(c=>{const b=c.box,bh=b[3]-b[1];return b[0]>=x0&&b[2]<=x1&&b[1]>=y0&&b[3]<=y1&&bh>=l.height*.45;}).map(c=>[(c.box[0]+c.box[2])/2,c.box[3]]);
  if(pts.length<4)continue;const fit=P=>{const n=P.length,mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0;for(const [x,y] of P){sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2;}const k=sxx?sxy/sxx:0;return {k,b:my-k*mx};};
  let f=fit(pts);const res=pts.map(([x,y])=>Math.abs(y-(f.k*x+f.b))).sort((a,b)=>a-b),tol=Math.max(2,res[Math.floor(res.length*.6)]*1.5);const inl=pts.filter(([x,y])=>Math.abs(y-(f.k*x+f.b))<=tol);if(inl.length>=4)f=fit(inl);
  const weight=l.count*l.height;sum+=Math.atan(f.k)*weight;wt+=weight;}
 return wt?sum/wt:0;}
// Genel doğrusal dönüşüm (2×2 matris M: kaynak→hedef), merkez korunur.
function affineBy(img,mask,M){const {w,h}=img,det=M[0]*M[3]-M[1]*M[2];if(Math.abs(det)<1e-6)return {img,mask:{m:mask,w,h}};const I=[M[3]/det,-M[1]/det,-M[2]/det,M[0]/det];
 const cs=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>[M[0]*(x-w/2)+M[1]*(y-h/2),M[2]*(x-w/2)+M[3]*(y-h/2)]),W=Math.ceil(Math.max(...cs.map(p=>p[0]))-Math.min(...cs.map(p=>p[0]))),H=Math.ceil(Math.max(...cs.map(p=>p[1]))-Math.min(...cs.map(p=>p[1])));
 const out=new Uint8ClampedArray(W*H*4),om=new Uint8Array(W*H),bg=[img.data[0],img.data[1],img.data[2]];
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const dx=X-W/2,dy=Y-H/2,x=I[0]*dx+I[1]*dy+w/2,y=I[2]*dx+I[3]*dy+h/2,o=(Y*W+X)*4;
  if(x<0||y<0||x>w-1||y>h-1){out[o]=bg[0];out[o+1]=bg[1];out[o+2]=bg[2];out[o+3]=255;continue;}
  const ix=Math.min(w-2,Math.floor(x)),iy=Math.min(h-2,Math.floor(y)),fx=x-ix,fy=y-iy;for(let k=0;k<3;k++){const i00=(iy*w+ix)*4+k;out[o+k]=(img.data[i00]*(1-fx)+img.data[i00+4]*fx)*(1-fy)+(img.data[i00+w*4]*(1-fx)+img.data[i00+w*4+4]*fx)*fy;}out[o+3]=255;om[Y*W+X]=mask[Math.round(y)*w+Math.round(x)];}
 return {img:{data:out,w:W,h:H},mask:{m:om,w:W,h:H}};}
// Açılı çekilmiş yuvarlak logo: en büyük halka bileşeni elips görünür. İkinci momentlerden elipsi bulup daireye çeviren dönüşüm.
// Dikdörtgen/kare çerçeve çember değildir: noktaların bir kısmı kendi kutusunun köşelerine yakındır (elipste köşeler boştur).
// Çerçeve çember sanılırsa açı düzeltmesi onu daireye çevirmeye çalışır ve logo ezilir (ör. kare çerçeveli BONO).
function rectFrame(pts){if(!pts||pts.length<30)return false;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 const c=Math.min(x1-x0,y1-y0)*.12;if(!(c>1))return false;let n=0;for(const [x,y] of pts){const nx=Math.min(x-x0,x1-x),ny=Math.min(y-y0,y1-y);if(nx<c&&ny<c)n++;}return n/pts.length>.03;}
function ellipseToCircle(m,w,h){const {lab,comps}=components(m,w,h);let ink=0,x0=w,y0=h,x1=0,y1=0;for(let i=0;i<w*h;i++)if(m[i]){ink++;const x=i%w,y=(i/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 const ring=comps.filter(c=>{const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];return bw>=(x1-x0)*.6&&bh>=(y1-y0)*.6&&c.n/(bw*bh)<.25;}).sort((a,b)=>b.n-a.n)[0];if(!ring)return null;
 // Elips oturtma (cebirsel, a+c=1): kesintili halkada (yazı/simge kesiyor) momentlerden daha doğru
 const pts=[];for(let i=0;i<w*h;i+=1)if(lab[i]===ring.id)pts.push([i%w,(i/w)|0]);if(pts.length<30||rectFrame(pts))return null;
 let mx=0,my=0;for(const p of pts){mx+=p[0];my+=p[1];}mx/=pts.length;my/=pts.length;const sc2=Math.max(x1-x0,y1-y0)/2;
 // bilinmeyenler [a,b,d,e,f] ; c=1-a : a(x²-y²)+bxy+dx+ey+f = -y²
 const N=[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],R=[0,0,0,0,0];
 for(let k=0;k<pts.length;k+=Math.max(1,Math.floor(pts.length/4000))){const x=(pts[k][0]-mx)/sc2,y=(pts[k][1]-my)/sc2,row=[x*x-y*y,x*y,x,y,1],t=-y*y;for(let i=0;i<5;i++){R[i]+=row[i]*t;for(let j=0;j<5;j++)N[i][j]+=row[i]*row[j];}}
 for(let i=0;i<5;i++){let p=i;for(let r=i+1;r<5;r++)if(Math.abs(N[r][i])>Math.abs(N[p][i]))p=r;[N[i],N[p]]=[N[p],N[i]];[R[i],R[p]]=[R[p],R[i]];if(Math.abs(N[i][i])<1e-12)return null;for(let r=i+1;r<5;r++){const f=N[r][i]/N[i][i];for(let c2=i;c2<5;c2++)N[r][c2]-=f*N[i][c2];R[r]-=f*R[i];}}
 const sol=[0,0,0,0,0];for(let i=4;i>=0;i--){let t=R[i];for(let j=i+1;j<5;j++)t-=N[i][j]*sol[j];sol[i]=t/N[i][i];}
 const A=sol[0],B=sol[1],C=1-A;if(4*A*C-B*B<=0)return null; // elips değil
 const tr=A+C,dt=A*C-B*B/4,e1=tr/2+Math.sqrt(Math.max(0,tr*tr/4-dt)),e2=tr/2-Math.sqrt(Math.max(0,tr*tr/4-dt));if(e2<=0)return null;
 // konik matrisin özdeğerleri: büyük özdeğer → kısa eksen. Oran = sqrt(e1/e2)
 const ratio=Math.sqrt(e1/e2);if(ratio<1.02||ratio>1.8)return null;
 // kısa eksen doğrultusu = büyük özdeğerin özvektörü
 const th=.5*Math.atan2(B,A-C)+Math.PI/2,c=Math.cos(th),s=Math.sin(th),k=ratio;
 return [c*c+k*s*s,(1-k)*c*s,(1-k)*c*s,s*s+k*c*c];}
// ---------- karşıdan görünüm (logonun kendi geometrisiyle perspektif düzeltme) ----------
// Gerçekte paralel olan çizgiler fotoğrafta bir kaçış noktasında birleşir:
//  yatay: harf satırlarının taban ve üst çizgileri; dikey: harflerin dik gövdeleri. Yuvarlak çember gerçekte dairedir.
// İki kaçış noktası → kaçış doğrusu sonsuza gönderilir (izdüşüm düzeltmesi); ardından yönler dik, çember yuvarlak yapılır.
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lineThrough=(p,q)=>cross([p[0],p[1],1],[q[0],q[1],1]);
function fitLine(P){const n=P.length,mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n;let sxx=0,syy=0,sxy=0;for(const [x,y] of P){sxx+=(x-mx)**2;syy+=(y-my)**2;sxy+=(x-mx)*(y-my);}
 const th=.5*Math.atan2(2*sxy,sxx-syy),dx=Math.cos(th),dy=Math.sin(th);const res=P.map(([x,y])=>Math.abs((x-mx)*dy-(y-my)*dx));return {p:[mx,my],d:[dx,dy],res:res.reduce((a,b)=>a+b,0)/n};}
function robustLine(P){if(P.length<3)return null;let f=fitLine(P);const r=P.map(([x,y])=>Math.abs((x-f.p[0])*f.d[1]-(y-f.p[1])*f.d[0])).sort((a,b)=>a-b),tol=Math.max(1.5,r[Math.floor(r.length*.6)]*1.6);const inl=P.filter(([x,y])=>Math.abs((x-f.p[0])*f.d[1]-(y-f.p[1])*f.d[0])<=tol);if(inl.length>=3)f=fitLine(inl);f.n=inl.length;return f;}
// Kaçış noktası: doğruların en küçük kareler kesişimi (homojen; sonsuzdaysa w≈0)
function vanishing(lines){if(lines.length<2)return null;let a=0,b=0,c=0,d=0,e=0,f=0,g=0,h=0,k=0;
 // M = Σ l lᵀ (l normalleştirilmiş); en küçük özdeğerin özvektörü
 for(const L of lines){const n=Math.hypot(L.l[0],L.l[1])||1,x=L.l[0]/n,y=L.l[1]/n,z=L.l[2]/n,wt=L.w;a+=wt*x*x;b+=wt*x*y;c+=wt*x*z;e+=wt*y*y;f+=wt*y*z;k+=wt*z*z;}
 const M=[[a,b,c],[b,e,f],[c,f,k]];let v=[0,0,1];
 // ters yineleme
 const inv=m=>{const det=m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);if(Math.abs(det)<1e-18)return null;
  return [[(m[1][1]*m[2][2]-m[1][2]*m[2][1])/det,(m[0][2]*m[2][1]-m[0][1]*m[2][2])/det,(m[0][1]*m[1][2]-m[0][2]*m[1][1])/det],[(m[1][2]*m[2][0]-m[1][0]*m[2][2])/det,(m[0][0]*m[2][2]-m[0][2]*m[2][0])/det,(m[0][2]*m[1][0]-m[0][0]*m[1][2])/det],[(m[1][0]*m[2][1]-m[1][1]*m[2][0])/det,(m[0][1]*m[2][0]-m[0][0]*m[2][1])/det,(m[0][0]*m[1][1]-m[0][1]*m[1][0])/det]];};
 const reg=1e-9,Mi=inv([[M[0][0]+reg,M[0][1],M[0][2]],[M[1][0],M[1][1]+reg,M[1][2]],[M[2][0],M[2][1],M[2][2]+reg]]);if(!Mi)return null;
 for(let it=0;it<30;it++){const u=[0,1,2].map(i=>Mi[i][0]*v[0]+Mi[i][1]*v[1]+Mi[i][2]*v[2]),n=Math.hypot(...u)||1;v=u.map(t=>t/n);}return v;}
// Harf satırlarından yatay doğrular (taban + üst çizgi), dik gövdelerden dikey doğrular
// Dayanıklı kaçış noktası: çizgi çiftlerinin kesişimleri arasında, en çok çizginin (açısal tolerans içinde) geçtiği nokta
function vanishingRansac(lines,tolDeg=1.5){if(lines.length<2)return null;let best=null;
 const passes=(v,L)=>{const p=L.p||null,d=L.d;if(!p)return false;// v homojen: p'den v'ye doğrultu ile d arasındaki açı
  const dir=Math.abs(v[2])<1e-12?[v[0],v[1]]:[v[0]/v[2]-p[0],v[1]/v[2]-p[1]],n=Math.hypot(dir[0],dir[1])||1,c=Math.abs((dir[0]*d[0]+dir[1]*d[1])/n);return Math.acos(Math.min(1,c))*180/Math.PI<=tolDeg;};
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){const v=cross(lines[i].l,lines[j].l),n=Math.hypot(...v)||1,vn=v.map(t=>t/n);const inl=lines.filter(L=>passes(vn,L));const wt=inl.reduce((a,L)=>a+L.w,0);if(!best||wt>best.wt)best={wt,inl};}
 if(!best||best.inl.length<Math.min(3,lines.length))return null;return vanishing(best.inl);}
function textGeometry(m,w,h){
 const {lab,comps}=components(m,w,h),H=[],V=[];
 for(const l of glyphLines(m,w,h)){if(l.count<3)continue;const [x0,y0,x1,y1]=l.box,cs=comps.filter(c=>c.box[0]>=x0&&c.box[2]<=x1&&c.box[1]>=y0&&c.box[3]<=y1&&c.box[3]-c.box[1]>=l.height*.55);
  if(cs.length<3)continue;const hs=cs.map(c=>c.box[3]-c.box[1]).sort((a,b)=>a-b),med=hs[hs.length>>1],tall=cs.filter(c=>c.box[3]-c.box[1]>=med*.85);
  const base=robustLine(cs.map(c=>[(c.box[0]+c.box[2])/2,c.box[3]])),top=robustLine(tall.map(c=>[(c.box[0]+c.box[2])/2,c.box[1]]));const len=x1-x0;
  for(const f of [base,top])if(f&&f.n>=3&&f.res<l.height*.12)H.push({l:lineThrough(f.p,[f.p[0]+f.d[0],f.p[1]+f.d[1]]),w:len*f.n,d:f.d,p:f.p});
  // dik gövdeler: harf içinde yaklaşık dikey koşular (her satırda en uzun mürekkep sütunu dizisi), çizgi oturtma
  for(const c of tall){const [bx0,by0,bx1,by1]=c.box,bh=by1-by0;let best=null;
   for(let x=bx0;x<bx1;x++){let run=0;for(let y=by0;y<by1;y++)if(lab[y*w+x]===c.id)run++;if(!best||run>best.run)best={x,run};}
   if(!best||best.run<bh*.75)continue;const P=[];for(let y=by0;y<by1;y++){let xs=[];for(let x=Math.max(bx0,best.x-Math.round(bh*.35));x<=Math.min(bx1-1,best.x+Math.round(bh*.35));x++)if(lab[y*w+x]===c.id)xs.push(x);if(!xs.length)continue;
    // gövdeye en yakın koşunun ortası
    let runs=[],s0=xs[0],pr=xs[0];for(const x of xs.slice(1)){if(x!==pr+1){runs.push([s0,pr]);s0=x;}pr=x;}runs.push([s0,pr]);const r=runs.reduce((b,r)=>Math.abs((r[0]+r[1])/2-best.x)<Math.abs((b[0]+b[1])/2-best.x)?r:b,runs[0]);if(r[1]-r[0]<bh*.35)P.push([(r[0]+r[1])/2,y]);}
   const f=P.length>=bh*.6?robustLine(P):null;if(f&&Math.abs(f.d[1])>.966&&f.res<1.5)V.push({l:lineThrough(f.p,[f.p[0]+f.d[0],f.p[1]+f.d[1]]),w:bh,d:f.d,p:f.p});}}
 return {H,V};}
function homApply(Hm,x,y){const d=Hm[6]*x+Hm[7]*y+Hm[8];return [(Hm[0]*x+Hm[1]*y+Hm[2])/d,(Hm[3]*x+Hm[4]*y+Hm[5])/d];}
function warpHom(img,mask,Hm){ // Hm: kaynak→hedef 3×3; hedef kutusu kaynak köşelerinden
 const {w,h}=img,cs=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>homApply(Hm,x,y));if(cs.some(p=>!isFinite(p[0])||!isFinite(p[1])))return null;
 const x0=Math.min(...cs.map(p=>p[0])),y0=Math.min(...cs.map(p=>p[1])),W=Math.ceil(Math.max(...cs.map(p=>p[0]))-x0),H=Math.ceil(Math.max(...cs.map(p=>p[1]))-y0);if(W<8||H<8||W*H>9e6)return null;
 const a=Hm,det=a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);if(Math.abs(det)<1e-12)return null;
 const I=[(a[4]*a[8]-a[5]*a[7])/det,(a[2]*a[7]-a[1]*a[8])/det,(a[1]*a[5]-a[2]*a[4])/det,(a[5]*a[6]-a[3]*a[8])/det,(a[0]*a[8]-a[2]*a[6])/det,(a[2]*a[3]-a[0]*a[5])/det,(a[3]*a[7]-a[4]*a[6])/det,(a[1]*a[6]-a[0]*a[7])/det,(a[0]*a[4]-a[1]*a[3])/det];
 const out=new Uint8ClampedArray(W*H*4),om=new Uint8Array(W*H),bg=[img.data[0],img.data[1],img.data[2]];
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const [x,y]=homApply(I,X+x0,Y+y0),o=(Y*W+X)*4;if(!(x>=0&&y>=0&&x<=w-1&&y<=h-1)){out[o]=bg[0];out[o+1]=bg[1];out[o+2]=bg[2];out[o+3]=255;continue;}
  const ix=Math.min(w-2,Math.floor(x)),iy=Math.min(h-2,Math.floor(y)),fx=x-ix,fy=y-iy;for(let k=0;k<3;k++){const i00=(iy*w+ix)*4+k;out[o+k]=(img.data[i00]*(1-fx)+img.data[i00+4]*fx)*(1-fy)+(img.data[i00+w*4]*(1-fx)+img.data[i00+w*4+4]*fx)*fy;}out[o+3]=255;om[Y*W+X]=mask[Math.round(y)*w+Math.round(x)];}
 return {img:{data:out,w:W,h:H},mask:{m:om,w:W,h:H}};}
// Düzlük ölçüsü: satırların açısı (derece), gövdelerin dikeyden sapması, çember en/boy oranı
function frontalMetrics(m,w,h){const {H:hl,V:vl}=textGeometry(m,w,h);const ang=L=>Math.abs(Math.atan2(L.d[1],L.d[0])*180/Math.PI);
 const hA=hl.length?hl.map(L=>{const a=ang(L);return Math.min(a,180-a);}).sort((a,b)=>a-b):[];const vA=vl.length?vl.map(L=>{const a=ang(L);return Math.abs(90-a);}).sort((a,b)=>a-b):[];
 const E=ellipseToCircle(m,w,h);let ring=1;if(E){const k=Math.max(E[0]+E[3]-1,1);ring=1/Math.max(1,(E[0]+E[3])-1);} // E≈özdeş ise 1
 const med=a=>a.length?a[a.length>>1]:0;return {horizontal:med(hA),vertical:med(vA),nH:hA.length,nV:vA.length,ringMatrix:E};}
// Karşıdan görünüm: tek bir dönüşüm (izdüşüm a,b + kayma k + en/boy s) logonun kendi kısıtlarını birlikte sağlayacak şekilde aranır:
//  her satırın taban ve üst çizgisi paralel; dik gövdeler tabana dik; çember tam daire. Hesap noktalar üzerinde yapılır.
function collectFeatures(m,w,h){
 const {lab,comps}=components(m,w,h),lines=[],stems=[];
 for(const l of glyphLines(m,w,h)){if(l.count<3)continue;const [x0,y0,x1,y1]=l.box,cs=comps.filter(c=>c.box[0]>=x0&&c.box[2]<=x1&&c.box[1]>=y0&&c.box[3]<=y1&&c.box[3]-c.box[1]>=l.height*.55);if(cs.length<3)continue;
  const hs=cs.map(c=>c.box[3]-c.box[1]).sort((a,b)=>a-b),med=hs[hs.length>>1],tall=cs.filter(c=>c.box[3]-c.box[1]>=med*.85&&c.box[3]-c.box[1]<=med*1.2);
  // her harfin alt ve üst kenar noktaları (sütun bazında en alt/en üst mürekkep, kenarlardan %20 içeride)
  // harf başına bir taban ve bir üst nokta: yerel olarak en alt/en üst mürekkep (harfin %15–85 genişliği içinde)
  const base=[],top=[];for(const c of tall){const [bx0,by0,bx1,by1]=c.box,ix0=Math.round(bx0+(bx1-bx0)*.15),ix1=Math.round(bx1-(bx1-bx0)*.15);let tb=null,bb=null;
   for(let x=ix0;x<=ix1;x++){for(let y=by0;y<by1;y++)if(lab[y*w+x]===c.id){if(!tb||y<tb[1])tb=[x,y];break;}for(let y=by1-1;y>=by0;y--)if(lab[y*w+x]===c.id){if(!bb||y>bb[1])bb=[x,y];break;}}
   if(tb&&bb){top.push(tb);base.push(bb);}}
  if(base.length>=3)lines.push({base,top,weight:(x1-x0)*tall.length});
  for(const c of tall){const [bx0,by0,bx1,by1]=c.box,bh=by1-by0;let best=null;for(let x=bx0;x<bx1;x++){let run=0;for(let y=by0;y<by1;y++)if(lab[y*w+x]===c.id)run++;if(!best||run>best.run)best={x,run};}
   if(!best||best.run<bh*.8)continue;const P=[];for(let y=by0+Math.round(bh*.1);y<by1-Math.round(bh*.1);y++){const xs=[];for(let x=Math.max(bx0,best.x-Math.round(bh*.3));x<=Math.min(bx1-1,best.x+Math.round(bh*.3));x++)if(lab[y*w+x]===c.id)xs.push(x);if(!xs.length)continue;
    let runs=[],s0=xs[0],pr=xs[0];for(const x of xs.slice(1)){if(x!==pr+1){runs.push([s0,pr]);s0=x;}pr=x;}runs.push([s0,pr]);const r=runs.reduce((b,r)=>Math.abs((r[0]+r[1])/2-best.x)<Math.abs((b[0]+b[1])/2-best.x)?r:b,runs[0]);if(r[1]-r[0]<bh*.3)P.push([(r[0]+r[1])/2,y]);}
   if(P.length>=bh*.5){const f=fitLine(P);if(Math.abs(f.d[1])>.966&&f.res<1.2)stems.push({pts:P,weight:bh});}}}
 // çember: büyük, seyrek bileşen
 let x0=w,y0=h,x1=0,y1=0;for(let i=0;i<w*h;i++)if(m[i]){const x=i%w,y=(i/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 // çember: tek parça ya da yazı/simgeyle bölünmüş yaylar. İnce, büyük, eğri bileşenlerin hepsi birlikte; logo kutusunun
 // kenarlarına değen yaylar. Bir elips oturuyor ve noktaların çoğu ona yakınsa çember kabul edilir.
 const arcs=comps.filter(c=>{const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];return (bw>=(x1-x0)*.35||bh>=(y1-y0)*.35)&&c.n/(bw*bh)<.25&&c.n>=20;});
 let ring=null;if(arcs.length){const ids=new Set(arcs.map(c=>c.id)),tot=arcs.reduce((a,c)=>a+c.n,0),step=Math.max(1,Math.floor(tot/2000));ring=[];let k=0;for(let i=0;i<w*h;i++)if(ids.has(lab[i])&&(k++%step===0))ring.push([i%w,(i/w)|0]);
  let rx0=w,ry0=h,rx1=0,ry1=0;for(const [x,y] of ring){if(x<rx0)rx0=x;if(x>rx1)rx1=x;if(y<ry0)ry0=y;if(y>ry1)ry1=y;}
  if(rx1-rx0<(x1-x0)*.7||ry1-ry0<(y1-y0)*.7||rectFrame(ring)||!conicRatio(ring))ring=null;}
 return {lines,stems,ring,box:[x0,y0,x1,y1]};}
function conicRatio(P){ // cebirsel elips oturtma; eksen oranı (≥1) ya da null
 let mx=0,my=0;for(const p of P){mx+=p[0];my+=p[1];}mx/=P.length;my/=P.length;let sc=0;for(const p of P)sc=Math.max(sc,Math.abs(p[0]-mx),Math.abs(p[1]-my));sc=sc||1;
 const N=[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],R=[0,0,0,0,0];
 for(const p of P){const x=(p[0]-mx)/sc,y=(p[1]-my)/sc,row=[x*x-y*y,x*y,x,y,1],t=-y*y;for(let i=0;i<5;i++){R[i]+=row[i]*t;for(let j=0;j<5;j++)N[i][j]+=row[i]*row[j];}}
 for(let i=0;i<5;i++){let p=i;for(let r=i+1;r<5;r++)if(Math.abs(N[r][i])>Math.abs(N[p][i]))p=r;[N[i],N[p]]=[N[p],N[i]];[R[i],R[p]]=[R[p],R[i]];if(Math.abs(N[i][i])<1e-12)return null;for(let r=i+1;r<5;r++){const f=N[r][i]/N[i][i];for(let c=i;c<5;c++)N[r][c]-=f*N[i][c];R[r]-=f*R[i];}}
 const s=[0,0,0,0,0];for(let i=4;i>=0;i--){let t=R[i];for(let j=i+1;j<5;j++)t-=N[i][j]*s[j];s[i]=t/N[i][i];}
 const A=s[0],B=s[1],C=1-A;if(4*A*C-B*B<=0)return null;const tr=A+C,dt=A*C-B*B/4,e1=tr/2+Math.sqrt(Math.max(0,tr*tr/4-dt)),e2=tr/2-Math.sqrt(Math.max(0,tr*tr/4-dt));return e2>0?Math.sqrt(e1/e2):null;}
function frontalTransform(F,w,h){
 const cx=(F.box[0]+F.box[2])/2,cy=(F.box[1]+F.box[3])/2,sc=Math.max(F.box[2]-F.box[0],F.box[3]-F.box[1])/2||1;
 const T=(p,q)=>{const x=(p[0]-cx)/sc,y=(p[1]-cy)/sc,d=q[0]*x+q[1]*y+1;return [((1+q[3])*x+q[2]*y)/d,y/d];};
 const ang=P=>{const f=fitLine(P);let a=Math.atan2(f.d[1],f.d[0]);if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;return a;};
 const wrap=a=>{while(a>Math.PI/2)a-=Math.PI;while(a<-Math.PI/2)a+=Math.PI;return a;};
 const cost=q=>{if(Math.abs(q[0])>.5||Math.abs(q[1])>.5||Math.abs(q[2])>.6||Math.abs(q[3])>.6)return 1e9;let e=0,wt=0,baseAng=0,bw=0;
  for(const L of F.lines){const b=ang(L.base.map(p=>T(p,q))),t=ang(L.top.map(p=>T(p,q)));e+=L.weight*wrap(b-t)**2*4;wt+=L.weight;baseAng+=b*L.weight;bw+=L.weight;}
  baseAng=bw?baseAng/bw:0;
  // tüm taban/üst çizgileri birbirine paralel
  for(const L of F.lines){const b=ang(L.base.map(p=>T(p,q))),t=ang(L.top.map(p=>T(p,q)));e+=L.weight*(wrap(b-baseAng)**2+wrap(t-baseAng)**2);}
  // gövdeler tabana dik ve birbirine paralel
  for(const S of F.stems){const a=ang(S.pts.map(p=>T(p,q)));e+=S.weight*wrap(a-baseAng-Math.PI/2)**2*2;wt+=S.weight;}
  if(F.ring){const r=conicRatio(F.ring.map(p=>T(p,q)));if(r)e+=(wt||1)*(r-1)**2*2;else e+=(wt||1)*1;}
  // izdüşüm gücü fiziksel sınırda tutulur: yalnız kanıt gerektiriyorsa büyür
  // en/boy ve kayma yalnız çember/gövde kanıtıyla değişir; kanıt yoksa korunur
  return e/(wt||1)+.02*(q[0]*q[0]+q[1]*q[1])+(F.ring?.01:2)*q[3]*q[3]+(F.stems.length>=3||F.ring?.01:2)*q[2]*q[2];};
 // Nelder-Mead (4 parametre)
 const runNM=start=>{let simplex=[start];for(let i=0;i<4;i++){const v=start.slice();v[i]+=.08;simplex.push(v);}let vals=simplex.map(cost);
 for(let it=0;it<300;it++){const idx=vals.map((v,i)=>i).sort((a,b)=>vals[a]-vals[b]);simplex=idx.map(i=>simplex[i]);vals=idx.map(i=>vals[i]);
  const c=[0,1,2,3].map(k=>simplex.slice(0,4).reduce((a,v)=>a+v[k],0)/4),wv=simplex[4],refl=c.map((v,k)=>v+(v-wv[k])),fr=cost(refl);
  if(fr<vals[0]){const ex=c.map((v,k)=>v+2*(v-wv[k])),fe=cost(ex);if(fe<fr){simplex[4]=ex;vals[4]=fe;}else{simplex[4]=refl;vals[4]=fr;}}
  else if(fr<vals[3]){simplex[4]=refl;vals[4]=fr;}
  else{const co=c.map((v,k)=>v+.5*(wv[k]-v)),fc=cost(co);if(fc<vals[4]){simplex[4]=co;vals[4]=fc;}else{for(let i=1;i<5;i++){simplex[i]=simplex[i].map((v,k)=>simplex[0][k]+.5*(v-simplex[0][k]));vals[i]=cost(simplex[i]);}}}
  if(Math.abs(vals[4]-vals[0])<1e-12)break;}
 return {x:simplex[0],v:vals[0]};};
 let bestR=null;for(const st of [[0,0,0,0],[.25,0,0,0],[-.25,0,0,0],[0,.25,0,0],[0,-.25,0,0],[.2,.2,0,0],[-.2,.2,0,0],[.2,-.2,0,0],[-.2,-.2,0,0]]){let r=runNM(st);r=runNM(r.x);if(!bestR||r.v<bestR.v)bestR=r;}
 const best=bestR.x,c0=cost([0,0,0,0]),c1=bestR.v;
 // taban açısı (döndürme) ve görüntü dönüşümü: normalize → q → döndür → geri ölçekle
 let baseAng=0,bw=0;for(const L of F.lines){baseAng+=ang(L.base.map(p=>T(p,best)))*L.weight;bw+=L.weight;}baseAng=bw?baseAng/bw:0;const cr=Math.cos(-baseAng),sr=Math.sin(-baseAng);
 // H = S⁻¹ · R · Q · S (S: normalize)
 const Q=[1+best[3],best[2],0,0,1,0,best[0],best[1],1],Rm=[cr,-sr,0,sr,cr,0,0,0,1],Sn=[1/sc,0,-cx/sc,0,1/sc,-cy/sc,0,0,1],Si=[sc,0,cx,0,sc,cy,0,0,1];
 const mul=(A,B)=>[0,1,2].flatMap(i=>[0,1,2].map(j=>A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]));
 return {H:mul(Si,mul(Rm,mul(Q,Sn))),params:best,cost0:c0,cost1:c1};}
function frontalize(img,mask){
 const F=collectFeatures(mask.m,mask.w,mask.h);globalThis.__fz={lines:F.lines.length,stems:F.stems.length,ring:!!F.ring,ringRatio:F.ring?conicRatio(F.ring):null};if(!F.lines.length)return null;const t=frontalTransform(F,mask.w,mask.h);globalThis.__fz.t={p:t.params,c0:t.cost0,c1:t.cost1};
 if(!(t.cost1<t.cost0*.9))return null;const res=warpHom(img,mask.m,t.H);if(!res)return null;{let a0=0,a1=0;for(const v of mask.m)a0+=v;for(const v of res.mask.m)a1+=v;if(a1<a0*.25||a1>a0*4)return null;}
 // yön korunmalı: dönüşüm logonun "yukarısını" aşağı çevirdiyse 180° döndür (izdüşümde işaret değişimi olabilir)
 {let cx=0,cy=0,n=0;for(let i=0;i<mask.m.length;i++)if(mask.m[i]){cx+=i%mask.w;cy+=(i/mask.w)|0;n++;}cx/=n;cy/=n;const p0=homApply(t.H,cx,cy),p1=homApply(t.H,cx,cy-20);
  if(p1[1]>p0[1]){const r=rotateRGBA(res.img,2),m2=rotateMask(res.mask.m,res.mask.w,res.mask.h,2);return {img:r,mask:m2,params:t.params,cost:[t.cost0,t.cost1],flipped:true};}}return {...res,params:t.params,cost:[t.cost0,t.cost1]};}
// Adaylar: (1) karşıdan görünüm, (2) eski elips+döndürme, (3) olduğu gibi. Düzlük ölçüsü en iyi olan seçilir.
// Dikdörtgen çerçeveli logo: çerçevenin dört köşesi bulunur, logo çerçeve tam dikdörtgen olacak şekilde düzleştirilir
// (karşıdan bakan kişinin gördüğü gibi). Çerçeve yoksa ya da köşeler güvenilir değilse null.
function frameRectify(img,mk){const {lab,comps}=components(mk.m,mk.w,mk.h),W=mk.w,H=mk.h;let x0=W,y0=H,x1=0,y1=0;for(let i=0;i<W*H;i++)if(mk.m[i]){const x=i%W,y=(i/W)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 const fr=comps.filter(c=>{const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];return bw>=(x1-x0)*.85&&bh>=(y1-y0)*.85&&c.n/(bw*bh)<.25;}).sort((a,b)=>b.n-a.n)[0];if(!fr)return null;
 const pts=[];for(let y=fr.box[1];y<fr.box[3];y++)for(let x=fr.box[0];x<fr.box[2];x++)if(lab[y*W+x]===fr.id)pts.push([x,y]);if(!rectFrame(pts))return null;
 const ext=f=>pts.reduce((b,p)=>f(p)>f(b)?p:b,pts[0]),TL=ext(p=>-p[0]-p[1]),TR=ext(p=>p[0]-p[1]),BR=ext(p=>p[0]+p[1]),BL=ext(p=>p[1]-p[0]),L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const tw=(L(TL,TR)+L(BL,BR))/2,th=(L(TL,BL)+L(TR,BR))/2;if(tw<20||th<20)return null;
 // köşeler kutunun köşelerine yakın olmalı (gerçek dörtgen)
 const bwd=fr.box[2]-fr.box[0],bhd=fr.box[3]-fr.box[1];if([TL,TR,BR,BL].some((p,k)=>Math.hypot(p[0]-[fr.box[0],fr.box[2],fr.box[2],fr.box[0]][k],p[1]-[fr.box[1],fr.box[1],fr.box[3],fr.box[3]][k])>Math.min(bwd,bhd)*.25))return null;
 const pad=Math.round(Math.min(tw,th)*.04),OW=Math.round(tw+2*pad),OH=Math.round(th+2*pad),M=homography([TL,TR,BR,BL],[[pad,pad],[OW-pad,pad],[OW-pad,OH-pad],[pad,OH-pad]]); // rectify ile aynı yön: çıktı noktası → kaynak
 const out=new Uint8ClampedArray(OW*OH*4),om=new Uint8Array(OW*OH);
 for(let y=0;y<OH;y++)for(let x=0;x<OW;x++){const d=M[6]*x+M[7]*y+1,u=(M[0]*x+M[1]*y+M[2])/d,v=(M[3]*x+M[4]*y+M[5])/d,o=(y*OW+x)*4;
  if(u<0||v<0||u>W-1.001||v>H-1.001){out[o]=img.data[0];out[o+1]=img.data[1];out[o+2]=img.data[2];out[o+3]=255;continue;}
  const ix=Math.floor(u),iy=Math.floor(v),fx=u-ix,fy=v-iy;for(let k=0;k<3;k++){const i00=(iy*W+ix)*4+k;out[o+k]=(img.data[i00]*(1-fx)+img.data[i00+4]*fx)*(1-fy)+(img.data[i00+W*4]*(1-fx)+img.data[i00+W*4+4]*fx)*fy;}out[o+3]=255;
  om[y*OW+x]=mk.m[Math.round(v)*W+Math.round(u)];}
 // çerçeve düz dikdörtgen olarak yeniden çizilir: kalınlık = çerçeve mürekkebi / çevre, renk = çerçevenin ortanca rengi
 {const t=Math.max(2,Math.round(fr.n/(2*(tw+th)))),R0=[pad,pad,OW-pad,OH-pad],near=(x,y)=>{const dx=Math.min(Math.abs(x-R0[0]),Math.abs(x-R0[2])),dy=Math.min(Math.abs(y-R0[1]),Math.abs(y-R0[3]));const inX=x>=R0[0]-t*2&&x<=R0[2]+t*2,inY=y>=R0[1]-t*2&&y<=R0[3]+t*2;return inX&&inY&&(dx<=t*2.2||dy<=t*2.2);};
  const cs=[[],[],[]];for(let y=0;y<OH;y++)for(let x=0;x<OW;x++){const i=y*OW+x;if(om[i]&&near(x,y)){for(let k=0;k<3;k++)cs[k].push(out[i*4+k]);}}
  if(cs[0].length>50){const col=cs.map(a=>{a.sort((p,q)=>p-q);return a[a.length>>1];}),bg=[out[0],out[1],out[2]];
   for(let y=0;y<OH;y++)for(let x=0;x<OW;x++){const i=y*OW+x;if(!near(x,y))continue;const inside=x>=R0[0]&&x<R0[0]+t||x<=R0[2]&&x>R0[2]-t||y>=R0[1]&&y<R0[1]+t||y<=R0[3]&&y>R0[3]-t;const inBox=x>=R0[0]&&x<=R0[2]&&y>=R0[1]&&y<=R0[3];
    if(inside&&inBox){om[i]=1;for(let k=0;k<3;k++)out[i*4+k]=col[k];}else if(om[i]){om[i]=0;for(let k=0;k<3;k++)out[i*4+k]=bg[k];}}}}
 return {img:{data:out,w:OW,h:OH},mask:{m:om,w:OW,h:OH}};}
function frontalChoose(img0,mmA){const cands=[];const score=r=>{const f=frontalMetrics(r.mask.m,r.mask.w,r.mask.h);const E=ellipseToCircle(r.mask.m,r.mask.w,r.mask.h);let ringErr=0;{const F2=collectFeatures(r.mask.m,r.mask.w,r.mask.h);if(F2.ring){const rr=conicRatio(F2.ring);ringErr=rr?rr-1:0;}}const ar=r.img.w/r.img.h;return {f,val:(f.nH===0||ar>6||ar<1/6||r.img.w*r.img.h<2e4)?1e9:f.horizontal+(f.nV>=2?f.vertical:2)+ringErr*40};};
 cands.push({img:img0,mask:mmA,kind:'none'});
 const E=ellipseToCircle(mmA.m,mmA.w,mmA.h),circ=E?affineBy(img0,mmA.m,E):{img:img0,mask:mmA},skew=baselineAngle(circ.mask.m,circ.mask.w,circ.mask.h),d=Math.abs(skew)>.006&&Math.abs(skew)<.35?rotateBy(circ.img,circ.mask.m,-skew):null;cands.push({img:d?d.img:circ.img,mask:d?d.mask:circ.mask,kind:'affine'});
 try{const fr=frontalize(img0,mmA);if(fr)cands.push({img:fr.img,mask:fr.mask,kind:'frontal'});}catch{}
 let frame=null;try{frame=frameRectify(img0,mmA);}catch{}if(frame){frame.kind='frame';return frame;} // çerçeve varsa en güvenilir kılavuz odur
 for(const c of cands)c.s=score(c);cands.sort((a,b)=>a.s.val-b.s.val);globalThis.__frontal=cands.map(c=>({kind:c.kind,val:+c.s.val.toFixed(2),h:+c.s.f.horizontal.toFixed(2),v:+c.s.f.vertical.toFixed(2),nV:c.s.f.nV}));return cands[0];}
function rotateBy(img,mask,angle){ // img: RGBA, mask: 0/1; açı radyan (pozitif: saat yönü düzeltmesi)
 const {w,h}=img,c=Math.cos(angle),s=Math.sin(angle),W=Math.ceil(Math.abs(w*c)+Math.abs(h*s)),H=Math.ceil(Math.abs(w*s)+Math.abs(h*c)),cx=w/2,cy=h/2,CX=W/2,CY=H/2;
 const out=new Uint8ClampedArray(W*H*4),om=new Uint8Array(W*H),bg=[img.data[0],img.data[1],img.data[2]];
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const dx=X-CX,dy=Y-CY,x=c*dx+s*dy+cx,y=-s*dx+c*dy+cy,o=(Y*W+X)*4;
  if(x<0||y<0||x>w-1||y>h-1){out[o]=bg[0];out[o+1]=bg[1];out[o+2]=bg[2];out[o+3]=255;continue;}
  const ix=Math.min(w-2,Math.floor(x)),iy=Math.min(h-2,Math.floor(y)),fx=x-ix,fy=y-iy;for(let k=0;k<3;k++){const i00=(iy*w+ix)*4+k;out[o+k]=(img.data[i00]*(1-fx)+img.data[i00+4]*fx)*(1-fy)+(img.data[i00+w*4]*(1-fx)+img.data[i00+w*4+4]*fx)*fy;}out[o+3]=255;
  om[Y*W+X]=mask[Math.round(y)*w+Math.round(x)];}
 return {img:{data:out,w:W,h:H},mask:{m:om,w:W,h:H}};}
// PP-OCR yön sınıflandırıcısı girdisi: 3×48×192, BGR, [-1,1]
function clsTensor(img,box){const [x0,y0,x1,y1]=box,pad=Math.round((y1-y0)*.15),X0=Math.max(0,x0-pad),Y0=Math.max(0,y0-pad),X1=Math.min(img.w,x1+pad),Y1=Math.min(img.h,y1+pad),cw=X1-X0,ch=Y1-Y0,W=Math.min(192,Math.ceil(48*cw/ch)),t=new Float32Array(3*48*192);
 for(let y=0;y<48;y++)for(let x=0;x<W;x++){const sx=X0+Math.min(cw-1,Math.floor(x*cw/W)),sy=Y0+Math.min(ch-1,Math.floor(y*ch/48)),j=(sy*img.w+sx)*4;t[y*192+x]=(img.data[j+2]/127.5)-1;t[48*192+y*192+x]=(img.data[j+1]/127.5)-1;t[2*48*192+y*192+x]=(img.data[j]/127.5)-1;}
 return {tensor:t,weight:x1-x0};}
// ---------- 7) renkler ve temiz çizim ----------
function palette(img,m,maxColors=4){const {data,w,h}=img,pts=[];for(let i=0;i<w*h;i+=Math.max(1,Math.floor(w*h/40000)))if(m[i]){const j=i*4;pts.push(toLab(data[j],data[j+1],data[j+2]));}
 if(!pts.length)return [];let best=null;
 for(let k=1;k<=maxColors;k++){const L=pts.map(p=>p[0]).sort((a,b)=>a-b);let cent=[...Array(k)].map((_,j)=>{const t=L[Math.floor((j+.5)/k*L.length)];return pts.reduce((b,p)=>Math.abs(p[0]-t)<Math.abs(b[0]-t)?p:b,pts[0]).slice();});
  for(let it=0;it<12;it++){const sum=cent.map(()=>[0,0,0,0]);for(const p of pts){let b=0,bd=1e9;cent.forEach((c,j)=>{const d=d3(p,c);if(d<bd){bd=d;b=j;}});sum[b][0]+=p[0];sum[b][1]+=p[1];sum[b][2]+=p[2];sum[b][3]++;}cent=cent.map((c,j)=>sum[j][3]?sum[j].slice(0,3).map(v=>v/sum[j][3]):c);}
  let err=0;const counts=cent.map(()=>0);for(const p of pts){let b=0,bd=1e9;cent.forEach((c,j)=>{const d=d3(p,c);if(d<bd){bd=d;b=j;}});err+=bd;counts[b]++;}err/=pts.length;
  const distinct=cent.every((c,i)=>cent.every((d,j)=>i>=j||d3(c,d)>30))&&counts.every(n=>n>=pts.length*.04);
  if(!best||(distinct&&err<best.err*.62))best={cent,err,counts};}
 return best.cent;}
function labToRgb([L,a,b]){let y=(L+16)/116,x=a/500+y,z=y-b/200;const f=t=>t**3>.008856?t**3:(t-16/116)/7.787;x=f(x)*.95047;y=f(y);z=f(z)*1.08883;let r=x*3.2406+y*-1.5372+z*-.4986,g=x*-.9689+y*1.8758+z*.0415,bb=x*.0557+y*-.204+z*1.057;const c=v=>Math.round(255*Math.max(0,Math.min(1,v>.0031308?1.055*v**(1/2.4)-.055:12.92*v)));return [c(r),c(g),c(bb)];}
// Yumuşak alfa (mürekkep olasılığı) ile kenarları düzgün, düz renkli, şeffaf zeminli çıktı
function renderClean(img,m,surface,pal,minLong=2000,opaqueGround=false,solid=null,showRgb=null){
 let x0=img.w,y0=img.h,x1=0,y1=0;for(let y=0;y<img.h;y++)for(let x=0;x<img.w;x++)if(m[y*img.w+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<x0)return null;const pad=Math.round(Math.max(x1-x0,y1-y0)*.03);x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(img.w-1,x1+pad);y1=Math.min(img.h-1,y1+pad);
 const cw=x1-x0+1,ch=y1-y0+1,scale=Math.max(1,minLong/Math.max(cw,ch)),W=Math.round(cw*scale),H=Math.round(ch*scale),S=toLab(...surface),rgbPal=showRgb||pal.map(labToRgb);
 // kaynak çözünürlükte: alfa ve renk etiketi (yalnız temizlenmiş maskenin yakınında)
 const ownD=new Float32Array((x1-x0+1)*(y1-y0+1)).fill(1e9),cS=new Float32Array((x1-x0+1)*(y1-y0+1)),near=boxDilate(closeMask(m,img.w,img.h,2),img.w,img.h,2),alpha=new Float32Array(cw*ch),label=new Uint8Array(cw*ch);
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y+y0)*img.w+(x+x0),j=i*4;if(!near[i])continue;const c=toLab(img.data[j],img.data[j+1],img.data[j+2]),dS=d3(c,S);let b=0,bd=1e9;pal.forEach((p,k)=>{const d=d3(c,p);if(d<bd){bd=d;b=k;}});
  // renkli (ince altın çizgi gibi) mürekkepte daha erken tam opaklık: soluk ince çizgiler kopmasın
  ownD[y*cw+x]=bd;cS[y*cw+x]=dS;const chroma=Math.hypot(pal[b][1],pal[b][2])>12,lo=chroma?8:12,span=Math.max(8,d3(pal[b],S)-lo)*(chroma?.65:1);alpha[y*cw+x]=Math.max(0,Math.min(1,(dS-lo)/span));if(!m[i]&&Math.abs(S[0]-c[0])<=8)alpha[y*cw+x]=Math.min(alpha[y*cw+x],.45); /* mürekkep sayılmayan, koyulaşmayan renk halesi kenarı büyütmez */if(solid&&solid[i])alpha[y*cw+x]=Math.max(alpha[y*cw+x],.95);label[y*cw+x]=b;}
 // İnce soluk çizgiler (altıgen çerçevesi gibi): karşıtlığın enine yerel tepe yaptığı orta hat pikselleri güçlendirilir.
 // Kalın harflerin kenarı tepe değildir (karşıtlık içe doğru artar), bu yüzden harfler kalınlaşmaz.
 const ridge=new Uint8Array(cw*ch);
 for(let y=1;y<ch-1;y++)for(let x=1;x<cw-1;x++){const i=y*cw+x,c=cS[i];if(alpha[i]<.12||alpha[i]>=.7)continue;
  const pk=(a,b)=>c>=cS[a]&&c>=cS[b]&&c>Math.max(cS[a],cS[b])*0+Math.min(cS[a],cS[b])+5;
  if(pk(i-1,i+1)||pk(i-cw,i+cw)||pk(i-cw-1,i+cw+1)||pk(i-cw+1,i+cw-1)){ridge[i]=1;}}
 for(let i=0;i<cw*ch;i++)if(ridge[i])alpha[i]=Math.max(alpha[i],.8);
 // Renk etiketi yalnız çekirdek (kenardan uzak) piksellerden alınır; kenar pikselleri en yakın çekirdeğin rengini alır.
 // Böylece koyu harflerin kenarında ikinci renkten (ör. altın) hale oluşmaz.
 {const core=new Uint8Array(cw*ch),q=new Int32Array(cw*ch);let head=0,tail=0;const lab2=new Int16Array(cw*ch).fill(-1);
  for(let y=1;y<ch-1;y++)for(let x=1;x<cw-1;x++){const i=y*cw+x;if(alpha[i]<.85)continue;if(solid&&solid[(y+y0)*img.w+(x+x0)])continue;if(alpha[i-1]<.85||alpha[i+1]<.85||alpha[i-cw]<.85||alpha[i+cw]<.85)continue;const j=((y+y0)*img.w+(x+x0))*4,c=toLab(img.data[j],img.data[j+1],img.data[j+2]);let b=0,bd=1e9;pal.forEach((p,k)=>{const d=d3(c,p);if(d<bd){bd=d;b=k;}});lab2[i]=b;q[tail++]=i;}
  if(tail){while(head<tail){const i=q[head++],x=i%cw,y=(i/cw)|0;for(const n of [x>0?i-1:-1,x<cw-1?i+1:-1,y>0?i-cw:-1,y<ch-1?i+cw:-1])if(n>=0&&lab2[n]<0&&alpha[n]>0){lab2[n]=lab2[i];q[tail++]=n;}}// ince koyu çizgiler (ör. altıgen çerçevesi) kendi rengini korur: pikselin kendi rengi en koyu mürekkepse ve ona çok yakınsa.
  // Koyu harf kenarındaki karışık pikseller (açık renge benzeyen) yine çekirdekten renk alır; hale oluşmaz.
  const darkest=pal.reduce((b,p,k)=>p[0]<pal[b][0]?k:b,0);
  for(let i=0;i<cw*ch;i++)if(lab2[i]>=0&&(solid&&solid[((i/cw)|0)+y0]!==undefined&&solid[(((i/cw)|0)+y0)*img.w+(i%cw)+x0]||!(label[i]===darkest&&((ownD[i]<16&&alpha[i]>=.5)||ridge[i]))))label[i]=lab2[i];}}
 // Vektörleştirme (vector-trace.js varsa): her renk katmanı izlenip düz çizgi/eğriye çevrilir ve bu eğrilerden çizilir
 const VT=typeof module!=='undefined'&&module.exports?(()=>{try{return require('./vector-trace.js');}catch{return null;}})():root.VectorTrace;
 if(VT){try{const f=2,fw=cw*f,fh=ch*f,cubv=t=>{t=Math.abs(t);return t<1?1.5*t*t*t-2.5*t*t+1:t<2?-.5*t*t*t+2.5*t*t-4*t+2:0;};const layers=[];
   for(let k=0;k<pal.length;k++){const src=new Float32Array(cw*ch);let any=0;for(let i=0;i<cw*ch;i++)if(label[i]===k&&alpha[i]>0){src[i]=alpha[i];any++;}if(any<8)continue;
    // kenar pikselleri komşu katmanla paylaşılır: alfa, bu katmanın etiketiyle sınırlanır
    const F=new Float32Array(fw*fh);for(let Y=0;Y<fh;Y++){const fy=(Y+.5)/f-.5,iy=Math.floor(fy);for(let X=0;X<fw;X++){const fx=(X+.5)/f-.5,ix=Math.floor(fx);let v=0,ws=0;for(let m2=-1;m2<=2;m2++){const yy=Math.min(ch-1,Math.max(0,iy+m2)),wy=cubv(fy-(iy+m2));for(let n2=-1;n2<=2;n2++){const xx=Math.min(cw-1,Math.max(0,ix+n2)),wx=cubv(fx-(ix+n2));v+=src[yy*cw+xx]*wx*wy;ws+=wx*wy;}}F[Y*fw+X]=v/ws;}}
    // hafif yumuşatma (3×3) — fotoğraf dokusundan gelen pürüzü alır
    const G=new Float32Array(fw*fh);for(let Y=0;Y<fh;Y++)for(let X=0;X<fw;X++){let t=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=X+dx,yy=Y+dy;if(xx>=0&&yy>=0&&xx<fw&&yy<fh){t+=F[yy*fw+xx];n++;}}G[Y*fw+X]=Math.max(t/n,F[Y*fw+X]*.75);}
    layers.push({field:G,color:rgbPal[k]});}
   const vr=VT.render(layers,fw,fh,W,H,{opaqueGround:opaqueGround?surface.map(Math.round):null,minArea:6,tol:1.2});
   return {data:vr.data,w:W,h:H,box:[x0,y0,x1+1,y1+1],svg:vr.svg,vector:true};}catch(e){/* vektörleştirme başarısızsa raster yola devam */}}
 // Yüksek çözünürlükte keskin kenar: alfa bikübik büyütülür, hafif yumuşatılır (pürüz gider), dar geçişle eşiklenir
 const cub=t=>{t=Math.abs(t);return t<1?1.5*t*t*t-2.5*t*t+1:t<2?-.5*t*t*t+2.5*t*t-4*t+2:0;};
 const A=new Float32Array(W*H);
 for(let Y=0;Y<H;Y++){const fy=(Y+.5)/scale-.5,iy=Math.floor(fy);for(let X=0;X<W;X++){const fx=(X+.5)/scale-.5,ix=Math.floor(fx);let v=0,ws=0;
  for(let m=-1;m<=2;m++){const yy=Math.min(ch-1,Math.max(0,iy+m)),wy=cub(fy-(iy+m));for(let n=-1;n<=2;n++){const xx=Math.min(cw-1,Math.max(0,ix+n)),wx=cub(fx-(ix+n));v+=alpha[yy*cw+xx]*wx*wy;ws+=wx*wy;}}A[Y*W+X]=v/ws;}}
 const r=Math.max(1,Math.round(scale*1.1)),tmp=new Float32Array(W*H),B=new Float32Array(W*H);
 for(let Y=0;Y<H;Y++){let acc=0;for(let X=-r;X<W+r;X++){const add=X+r<W?A[Y*W+Math.min(W-1,X+r)]:0,sub=X-r-1>=0?A[Y*W+X-r-1]:0;acc+=add-sub;if(X>=0)tmp[Y*W+X]=acc/(2*r+1);}}
 for(let X=0;X<W;X++){let acc=0;for(let Y=-r;Y<H+r;Y++){const add=Y+r<H?tmp[Math.min(H-1,Y+r)*W+X]:0,sub=Y-r-1>=0?tmp[(Y-r-1)*W+X]:0;acc+=add-sub;if(Y>=0)B[Y*W+X]=acc/(2*r+1);}}
 const out=new Uint8ClampedArray(W*H*4),edge=.5/Math.max(1,r);
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const a=Math.max(B[Y*W+X],A[Y*W+X]*.72),Aa=Math.max(0,Math.min(1,(a-.5)/(edge*2)+.5)),o=(Y*W+X)*4;
  const fx=Math.min(cw-1,Math.max(0,Math.round((X+.5)/scale-.5))),fy=Math.min(ch-1,Math.max(0,Math.round((Y+.5)/scale-.5)));
  if(opaqueGround){const c=rgbPal[label[fy*cw+fx]]||surface;for(let k=0;k<3;k++)out[o+k]=Math.round(surface[k]*(1-Aa)+c[k]*Aa);out[o+3]=255;continue;}
  if(Aa<=0)continue;const c=rgbPal[label[fy*cw+fx]]||rgbPal[0];out[o]=c[0];out[o+1]=c[1];out[o+2]=c[2];out[o+3]=Math.round(Aa*255);}
 return {data:out,w:W,h:H,box:[x0,y0,x1+1,y1+1]};}
// ---------- tam akış ----------
// classify: (tensorlar) → Promise<P(düz)[]> (isteğe bağlı yerel model). Verilmezse yalnız geometrik kanıt kullanılır.
// Kavisli yüzey (şişkin poşet, kıvrık kâğıt): her yazı satırının taban çizgisi ikinci dereceden eğriyle bulunur ve satırlar
// dikey kaydırmayla dümdüz edilir. Satırlar arası kaydırma doğrusal geçişle hesaplanır. Düzleşme ölçülmezse değişiklik yapılmaz.
function baselineCurves(m,w,h){const {comps}=components(m,w,h),out=[];
 for(const l of glyphLines(m,w,h)){if(l.count<4)continue;const [x0,y0,x1,y1]=l.box,cs=comps.filter(c=>c.box[0]>=x0&&c.box[2]<=x1&&c.box[1]>=y0&&c.box[3]<=y1&&c.box[3]-c.box[1]>=l.height*.55);if(cs.length<4)continue;
  const hs=cs.map(c=>c.box[3]-c.box[1]).sort((a,b)=>a-b),med=hs[hs.length>>1],P=cs.filter(c=>c.box[3]-c.box[1]<=med*1.25).map(c=>[(c.box[0]+c.box[2])/2,c.box[3]]);if(P.length<4)continue;
  const fit=Q=>{const cx=(x0+x1)/2,sx=Math.max(1,(x1-x0)/2);let S=[0,0,0,0,0],T=[0,0,0];for(const [x,y] of Q){const u=(x-cx)/sx,v=[1,u,u*u];for(let i=0;i<3;i++){T[i]+=v[i]*y;}S[0]+=1;S[1]+=u;S[2]+=u*u;S[3]+=u*u*u;S[4]+=u*u*u*u;}
   const A=[[S[0],S[1],S[2]],[S[1],S[2],S[3]],[S[2],S[3],S[4]]],b=T.slice();for(let i=0;i<3;i++){let p=i;for(let r=i+1;r<3;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];if(Math.abs(A[i][i])<1e-9)return null;for(let r=i+1;r<3;r++){const f=A[r][i]/A[i][i];for(let c=i;c<3;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i];}}
   const c=[0,0,0];for(let i=2;i>=0;i--){let t=b[i];for(let j=i+1;j<3;j++)t-=A[i][j]*c[j];c[i]=t/A[i][i];}return {c,cx,sx,at:x=>{const u=Math.max(-1.15,Math.min(1.15,(x-cx)/sx));return c[0]+c[1]*u+c[2]*u*u;}};};
  let f=fit(P);if(!f)continue;const res=P.map(([x,y])=>Math.abs(y-f.at(x))),tol=Math.max(1.5,res.slice().sort((a,b)=>a-b)[Math.floor(res.length*.7)]*1.5),inl=P.filter((p,i)=>res[i]<=tol);if(inl.length>=4)f=fit(inl)||f;
  // eğri satıra temiz oturmalı: noktaların çoğu eğriye yakın (yan yana iki ayrı satır birleşmişse oturmaz → dokunulmaz)
  const r2=P.map(([x,y])=>Math.abs(y-f.at(x))),good=r2.filter(v=>v<=Math.max(1.5,l.height*.06)).length/P.length;if(good<.85)continue;
  out.push({box:l.box,height:l.height,curve:f,target:f.at(f.cx)});}
 return out.sort((a,b)=>a.target-b.target);}
function dewarpLines(img,mask){const curves=baselineCurves(mask.m,mask.w,mask.h);if(curves.length<1)return null;
 // eğrilik/eğim yeterince büyük mü (satır ucu ile ortası arasında > satır yüksekliğinin %4'ü)
 const dev=c=>Math.max(Math.abs(c.curve.at(c.box[0])-c.target),Math.abs(c.curve.at(c.box[2])-c.target))/c.height;if(!curves.some(c=>dev(c)>.04))return null;
 const {w,h}=img,out=new Uint8ClampedArray(w*h*4),om=new Uint8Array(w*h),bg=[img.data[0],img.data[1],img.data[2]];
 // her satırın düzeltmesi yalnız kendi yatay aralığında uygulanır (uçlarda yumuşak geçiş); yan sütundaki satırlar etkilenmez
 for(let X=0;X<w;X++){const d=curves.map(c=>{const m=c.height*.6,out=X<c.box[0]?c.box[0]-X:X>c.box[2]?X-c.box[2]:0,wgt=Math.max(0,1-out/m);return (c.curve.at(X)-c.target)*wgt;}),T=curves.map(c=>c.target);
  for(let Y=0;Y<h;Y++){let disp;if(Y<=T[0])disp=d[0];else if(Y>=T[T.length-1])disp=d[d.length-1];else{let k=0;while(k<T.length-2&&Y>T[k+1])k++;const t=(Y-T[k])/Math.max(1e-6,T[k+1]-T[k]);disp=d[k]*(1-t)+d[k+1]*t;}
   const y=Y+disp,o=(Y*w+X)*4;if(y<0||y>h-1){out[o]=bg[0];out[o+1]=bg[1];out[o+2]=bg[2];out[o+3]=255;continue;}const iy=Math.min(h-2,Math.floor(y)),fy=y-iy;
   for(let k=0;k<3;k++)out[o+k]=img.data[(iy*w+X)*4+k]*(1-fy)+img.data[((iy+1)*w+X)*4+k]*fy;out[o+3]=255;om[Y*w+X]=mask.m[Math.round(y)*w+X];}}
 const after=baselineCurves(om,w,h),score=cs=>cs.reduce((a,c)=>a+dev(c),0)/Math.max(1,cs.length);if(!(score(after)<score(curves)*.9))return null;
 return {img:{data:out,w,h},mask:{m:om,w,h}};}
// Son görünümün yukarısı doğru mu? Yerel yön modeli (varsa) ya da taban çizgisi kanıtıyla; gerekirse 180° çevir.
async function uprightView(v,classify){if(v.kind!=='frontal')return v;const flip={img:rotateRGBA(v.img,2),mask:rotateMask(v.mask.m,v.mask.w,v.mask.h,2),kind:v.kind+'+180'};
 const score=async c=>{const gl=glyphLines(c.mask.m,c.mask.w,c.mask.h).slice(0,6);if(!gl.length)return null;if(classify){const items=gl.map(l=>({...clsTensor(c.img,l.box),weight:l.count*l.height}));const P=await classify(items.map(i=>i.tensor));let s=0,w=0;P.forEach((p,i)=>{s+=p*items[i].weight;w+=items[i].weight;});return w?s/w:null;}return uprightEvidence(c.mask.m,c.mask.w,c.mask.h);};
 const a=await score(v),b=await score(flip);return a!=null&&b!=null&&b>a+(classify?.3:5)?flip:v;}
// Dolgu + kenar çizgisi yapısındaki logolar (ör. turuncu harf, koyu çerçeve): parlamanın sildiği kenar çizgisi, sağlam kısımlardan
// ölçülen kalınlıkla tamamlanır; harfin içindeki (çevresi dolgu olan) küçük parlama boşlukları dolguyla kapatılır.
// Yapı yoksa (dolgunun kenarlarının çoğu koyu çizgiyle çevrili değilse) hiçbir şey değişmez.
function restoreOutline(out,palRgb){const {data,w:W,h:H}=out;if(!palRgb||palRgb.length<2)return 0;const lum=p=>.3*p[0]+.59*p[1]+.11*p[2];
 const N=W*H,lab=new Int8Array(N).fill(-1);for(let i=0;i<N;i++){if(data[i*4+3]<128)continue;let bi=0,bd=1e9;palRgb.forEach((p,q)=>{const d=(data[i*4]-p[0])**2+(data[i*4+1]-p[1])**2+(data[i*4+2]-p[2])**2;if(d<bd){bd=d;bi=q;}});lab[i]=bi;}
 const cnt=palRgb.map(()=>0);for(const v of lab)if(v>=0)cnt[v]++;let O=0;palRgb.forEach((p,q)=>{if(lum(p)<lum(palRgb[O]))O=q;});let F=-1;cnt.forEach((n,q)=>{if(q!==O&&lum(palRgb[q])>lum(palRgb[O])+50&&(F<0||n>cnt[F]))F=q;});if(F<0||cnt[F]<500)return 0;
 const nb4=i=>{const x=i%W,y=(i/W)|0,r=[];if(x>0)r.push(i-1);if(x<W-1)r.push(i+1);if(y>0)r.push(i-W);if(y<H-1)r.push(i+W);return r;};
 // dolgu parçaları ayrı ayrı: kenarının çoğu koyu çizgiyle çevrili olanlar (çerçeveli harf) uygundur; çerçevesiz parçalara dokunulmaz
 const fid=new Int32Array(N).fill(-1),fst=[];for(let s0=0;s0<N;s0++){if(lab[s0]!==F||fid[s0]>=0)continue;const id=fst.length,st={o:0,b:0,n:0,y0:1e9,y1:-1};fst.push(st);const qq=[s0];fid[s0]=id;
  for(let h=0;h<qq.length;h++){const i=qq[h];st.n++;const yy=(i/W)|0;if(yy<st.y0)st.y0=yy;if(yy>st.y1)st.y1=yy;let o=false,b=false;for(const k of nb4(i)){if(lab[k]===F){if(fid[k]<0){fid[k]=id;qq.push(k);}}else if(lab[k]===O)o=true;else if(lab[k]<0)b=true;}if(o)st.o++;if(b)st.b++;}}
 const good=fst.map(st=>st.n>=200&&st.o+st.b>0&&st.o/(st.o+st.b)>=.6),nGood=good.filter(Boolean).length;if(nGood<3)return 0;
 // sağlam çerçeveli harflerle aynı satırdaki (dikeyde örtüşen) tüm büyük dolgu parçaları onarılır (hasarlı harf dahil)
 const ok=fst.map((st,q)=>good[q]||(st.n>=200&&fst.some((g2,r)=>good[r]&&Math.min(st.y1,g2.y1)-Math.max(st.y0,g2.y0)>.5*Math.min(st.y1-st.y0,g2.y1-g2.y0))));
 let tO=0,tB=0;fst.forEach((st,q)=>{if(ok[q]){tO+=st.o;tB+=st.b;}});
if(tO<200||tB<20)return 0;
 const isF=i=>lab[i]===F&&ok[fid[i]];
 // kenar kalınlığı: dolgudan koyu bölge içine mesafe (BFS), uzak uçların %80'i
 const dist=new Int32Array(N).fill(-1),qu=[];for(let i=0;i<N;i++)if(lab[i]===F){dist[i]=0;qu.push(i);}
 for(let h=0;h<qu.length;h++){const i=qu[h];if(dist[i]>=80)continue;for(const k of nb4(i))if(dist[k]<0&&lab[k]===O){dist[k]=dist[i]+1;qu.push(k);}}
 const ds=[];for(let i=0;i<N;i++)if(lab[i]===O&&dist[i]>0){let edge=false;for(const k of nb4(i))if(lab[k]<0)edge=true;if(edge)ds.push(dist[i]);}if(ds.length<50)return 0;ds.sort((a,b)=>a-b);const t=Math.max(2,Math.min(60,ds[Math.floor(ds.length*.5)]));
 // 1) harf içindeki küçük boşluklar (zemin bileşeni, kenara değmeyen, çevresinin çoğu dolgu) → dolgu
 const seen=new Uint8Array(N),cF=palRgb[F],cO=palRgb[O];let changed=0;const paint=(i,c)=>{data[i*4]=c[0];data[i*4+1]=c[1];data[i*4+2]=c[2];data[i*4+3]=255;changed++;};
 for(let s0=0;s0<N;s0++){if(lab[s0]>=0||seen[s0])continue;const comp=[s0];seen[s0]=1;let border=false,nF=0,nAll=0,nOk=0;for(let h=0;h<comp.length;h++){const i=comp[h],x=i%W,y=(i/W)|0;if(x===0||y===0||x===W-1||y===H-1)border=true;for(const k of nb4(i)){if(lab[k]<0){if(!seen[k]){seen[k]=1;comp.push(k);}}else{nAll++;if(lab[k]===F){nF++;if(isF(k))nOk++;}}}if(comp.length>(t*5)**2){border=true;}}
  if(!border&&comp.length<=(t*5)**2&&nF>=nAll*.7&&nOk>=nF*.8)for(const i of comp){paint(i,cF);lab[i]=F;}}
 // 2) dolgunun doğrudan zemine değdiği yerlerde eksik kenar: zeminde t kalınlığında koyu çizgi
 const d2=new Int32Array(N).fill(-1),q2=[];for(let i=0;i<N;i++){if(!isF(i))continue;let b=false;for(const k of nb4(i))if(lab[k]<0)b=true;if(b){d2[i]=0;q2.push(i);}}
 for(let h=0;h<q2.length;h++){const i=q2[h],d=d2[i];if(d>=t)continue;const x=i%W,y=(i/W)|0;for(const [dx,dy] of (d%2?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const k=Y*W+X;if(d2[k]<0&&lab[k]<0){d2[k]=d+1;q2.push(k);}}}
 for(let i=0;i<N;i++)if(d2[i]>0&&lab[i]<0)paint(i,cO);
 return changed;}
// Neon/ışıklı yazı: tüpün çevresindeki ışıltı ikinci bir renk olarak ayrılır; ışıltı kaldırılır, tüp tek renkte kalır.
// Koşul: en parlak renk ince çekirdek, diğer açık renk büyük ölçüde onun hemen çevresinde (ışıltı)
function removeGlow(out,palRgb,ground0){if(!palRgb||palRgb.length<2||!ground0)return 0;const {data,w:W,h:H}=out,N=W*H,ground=[data[0],data[1],data[2]] /* çizimdeki gerçek zemin rengi (köşe) */,lum=p=>.3*p[0]+.59*p[1]+.11*p[2];
 const core=palRgb.reduce((b,p,k)=>lum(p)>lum(palRgb[b])?k:b,0),lab=new Int8Array(N).fill(-1),gl=lum(ground);
 for(let i=0;i<N;i++){const r=data[i*4],g=data[i*4+1],b=data[i*4+2];if(Math.abs(r-ground[0])+Math.abs(g-ground[1])+Math.abs(b-ground[2])<30)continue;let bi=0,bd=1e9;palRgb.forEach((p,q)=>{const d=(r-p[0])**2+(g-p[1])**2+(b-p[2])**2;if(d<bd){bd=d;bi=q;}});lab[i]=bi;}
 let nc=0,nh=0;for(const v of lab){if(v===core)nc++;else if(v>=0)nh++;}if(nc<200||nh<nc*.3)return 0;
 // ışıltı pikselleri çekirdeğe yakın mı (BFS, en fazla R)
 const R=Math.max(4,Math.round(Math.min(W,H)*.02)),d=new Int16Array(N).fill(-1),q=[];for(let i=0;i<N;i++)if(lab[i]===core){d[i]=0;q.push(i);}
 for(let k=0;k<q.length;k++){const i=q[k];if(d[i]>=R)continue;const x=i%W;for(const j of [x>0?i-1:-1,x<W-1?i+1:-1,i-W,i+W]){if(j<0||j>=N||d[j]>=0)continue;d[j]=d[i]+1;q.push(j);}}
 let near=0;for(let i=0;i<N;i++)if(lab[i]>=0&&lab[i]!==core&&d[i]>=0)near++;if(near<nh*.85)return 0;
 const cc=palRgb[core];let n=0;for(let i=0;i<N;i++){if(lab[i]<0||lab[i]===core)continue;const nearCore=d[i]>=0&&d[i]<=1;const c=nearCore?cc:ground;data[i*4]=c[0];data[i*4+1]=c[1];data[i*4+2]=c[2];n++;}
 return n;}
// Koyu zemin: kenarda, logodan uzak tek başına kalan küçük parlak parçalar (lamba, ampul, yansıma) atılır
function dropIsolated(out){const {data,w:W,h:H}=out,N=W*H,ground=[data[0],data[1],data[2]];let removed=0;
 // ışıltı kalkınca ayrı kalan, kenarda ve logodan uzak küçük parlak parça (spot lambası, yansıma) atılır
 {const M=new Uint8Array(N);for(let i=0;i<N;i++)M[i]=Math.abs(data[i*4]-ground[0])+Math.abs(data[i*4+1]-ground[1])+Math.abs(data[i*4+2]-ground[2])>=30?1:0;const {lab:L2,comps:C2}=components(M,W,H),S=Math.max(W,H),
   gp=(a,b)=>Math.hypot(Math.max(0,b.box[0]-a.box[2],a.box[0]-b.box[2]),Math.max(0,b.box[1]-a.box[3],a.box[1]-b.box[3])),maxN=Math.max(0,...C2.map(c=>c.n)),major=C2.filter(c=>c.n>=maxN*.02),drop=new Set();
  // yakın parçalar (≤ %3) grup olur; grup kenar bölgesinde, küçük ve diğer gruplardan > %8 uzaksa atılır
  const gid=major.map((_,i)=>i),find=i=>gid[i]===i?i:(gid[i]=find(gid[i]));for(let i=0;i<major.length;i++)for(let j=i+1;j<major.length;j++)if(gp(major[i],major[j])<S*.03)gid[find(i)]=find(j);
  const groups=new Map();major.forEach((c,i)=>{const r=find(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(c);});const G2=[...groups.values()];
  const gbox=cs=>({box:[Math.min(...cs.map(c=>c.box[0])),Math.min(...cs.map(c=>c.box[1])),Math.max(...cs.map(c=>c.box[2])),Math.max(...cs.map(c=>c.box[3]))]});
  if(G2.length>=2)for(const g of G2){const n=g.reduce((t,c)=>t+c.n,0),B=gbox(g),[a0,b0,a1,b1]=B.box,band=Math.min(W,H)*.12;if(!(a0<band||b0<band||a1>W-band||b1>H-band)||n>N*.03)continue;
   const gN=G2.map(o=>o.reduce((t,c)=>t+c.n,0)),bigN=Math.max(...gN);let gap=1e9;for(let oi=0;oi<G2.length;oi++){const o=G2[oi];if(o===g||gN[oi]<bigN*.1)continue;for(const c of g)for(const d of o)gap=Math.min(gap,gp(c,d));} // yalnız logonun gövdesine uzaklık
   if(gap>S*.08){for(const c of g){drop.add(c.id);for(const o of C2)if(o.n<maxN*.02&&gp(c,o)<S*.03)drop.add(o.id);}}}
  if(drop.size)for(let i=0;i<N;i++)if(M[i]&&drop.has(L2[i])){data[i*4]=ground[0];data[i*4+1]=ground[1];data[i*4+2]=ground[2];removed++;}}

 return removed;}
// Işıklı/neon yazı logosu (koyu zemin, neredeyse tamamı yazı): ışıltı ve parlama tonları ayrı renk değildir.
// Tüm mürekkep tek marka rengine indirilir, harf içindeki doku boşlukları kapanır, kenarlar yeniden vektörel izlenir (SVG).
function monoVector(out,palRgb){const VT2=typeof module!=='undefined'&&module.exports?(()=>{try{return require('./vector-trace.js');}catch{return null;}})():(typeof root!=='undefined'?root.VectorTrace:null);
 const {data,w:W,h:H}=out,N=W*H,g=[data[0],data[1],data[2]],A=new Uint8Array(N);let n=0;for(let i=0;i<N;i++){if(Math.abs(data[i*4]-g[0])+Math.abs(data[i*4+1]-g[1])+Math.abs(data[i*4+2]-g[2])>=40){A[i]=1;n++;}}if(n<100)return false;
 // marka rengi: mürekkepteki en yaygın palet rengi (beyaza yakın parlama tonu hariç)
 const P=palRgb.filter(p=>Math.min(...p)<235);const C=(P.length?P:palRgb).map(()=>0),PP=P.length?P:palRgb;for(let i=0;i<N;i+=3){if(!A[i])continue;let bi=0,bd=1e9;PP.forEach((p,q)=>{const d=(data[i*4]-p[0])**2+(data[i*4+1]-p[1])**2+(data[i*4+2]-p[2])**2;if(d<bd){bd=d;bi=q;}});C[bi]++;}
 // turuncu dolgu + altın vurgu gibi iki ton: aydınlık olanı (ışıklı harfin kendisi) seçilir, oranları yakınsa
 let ci=C.indexOf(Math.max(...C));const L=p=>.3*p[0]+.59*p[1]+.11*p[2];PP.forEach((p,q)=>{if(q!==ci&&C[q]>=C[ci]*.5&&L(p)>L(PP[ci]))ci=q;});const col=PP[ci];
 // doku boşlukları: kenara değmeyen, küçük zemin bölgeleri (harfin gerçek iç boşluğu daha büyüktür)
 const inv=new Uint8Array(N);for(let i=0;i<N;i++)inv[i]=A[i]?0:1;const {lab,comps}=components(inv,W,H),hmax=(Math.min(W,H)*.03)**2;
 for(const c of comps){const b=c.box;if(c.n>hmax||b[0]<=0||b[1]<=0||b[2]>=W||b[3]>=H)continue;for(let y=b[1];y<b[3];y++)for(let x=b[0];x<b[2];x++){const i=y*W+x;if(lab[i]===c.id)A[i]=1;}}
 // kopuk kırıntılar: harf gövdelerinden (büyük parçalar) belirgin uzakta duran küçük parçalar atılır (i noktası gibi yakın işaretler kalır)
 {const {lab:L2,comps:C2}=components(A,W,H),mx=Math.max(...C2.map(c=>c.n)),big=C2.filter(c=>c.n>=mx*.05),S=Math.max(W,H),gp=(a,b)=>Math.hypot(Math.max(0,b.box[0]-a.box[2],a.box[0]-b.box[2]),Math.max(0,b.box[1]-a.box[3],a.box[1]-b.box[3]));
  const GL=glyphLines(A,W,H).filter(l=>l.count>=3),inLine=b=>GL.some(l=>{const [x0,y0,x1,y1]=l.box,p=l.height*.25;return b[0]>=x0-p&&b[2]<=x1+p&&b[1]>=y0-p&&b[3]<=y1+p;});
  const drop=new Set();for(const c of C2){if(c.n>=mx*.05||inLine(c.box))continue;const d=Math.min(...big.map(b=>gp(c,b)));if(d>S*.012)drop.add(c.id);}
  if(drop.size)for(let i=0;i<N;i++)if(A[i]&&drop.has(L2[i]))A[i]=0;}
 // izleme: yarı çözünürlükte hafif bulanık alan → düzgün eğriler
 const fw=Math.ceil(W/2),fh=Math.ceil(H/2),F=new Float32Array(fw*fh);for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){let s=0,k=0;for(let dy=-1;dy<=2;dy++)for(let dx=-1;dx<=2;dx++){const X=x*2+dx,Y=y*2+dy;if(X<0||Y<0||X>=W||Y>=H)continue;s+=A[Y*W+X];k++;}F[y*fw+x]=k?s/k:0;}
 if(VT2){try{const vr=VT2.render([{field:F,color:col}],fw,fh,W,H,{opaqueGround:g,minArea:4,tol:.6});out.data=vr.data;out.svg=vr.svg;out.vector=true;return true;}catch(e){}}
 for(let i=0;i<N;i++){const c=A[i]?col:g;data[i*4]=c[0];data[i*4+1]=c[1];data[i*4+2]=c[2];}return true;}
// Müşteri işaretli fotoğraf: baskının üzerine kırmızı kalemle çarpı/üstü çizili işaret koyduysa, işaretlenen kısım istenmiyor demektir.
// Koyu (siyah) baskı ayrılır; üstü çizili yazı satırı ve çarpı atılmış çizim çıkarılır, kırmızı işaretler silinir, kalan baskı vektörel izlenir.
function annotatedPrint(data,w,h){const N=w*h,red=new Uint8Array(N),lum=new Float32Array(N);let nr=0;
 for(let i=0;i<N;i++){const r=data[i*4],g=data[i*4+1],b=data[i*4+2];lum[i]=.3*r+.59*g+.11*b;if(r>170&&r-g>90&&r-b>60&&b>=g-10){red[i]=1;nr++;}} /* kalem kırmızısı/pembesi (turuncu değil: mavi ≥ yeşil) */
 if(nr<N*.002||nr>N*.04)return null;
 // koyu baskı: yerel zeminden belirgin koyu ve renksiz (yansıma/zemin dokusu değil)
 const G=Math.max(8,Math.round(Math.max(w,h)/40)),gw=Math.ceil(w/G),gh=Math.ceil(h/G),bg=new Float32Array(gw*gh);
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const v=[];for(let y=gy*G;y<Math.min(h,(gy+1)*G);y++)for(let x=gx*G;x<Math.min(w,(gx+1)*G);x++)v.push(lum[y*w+x]);v.sort((a,b)=>a-b);bg[gy*gw+gx]=v[Math.floor(v.length*.7)];}
 const blk=new Uint8Array(N);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(red[i])continue;const r=data[i*4],g=data[i*4+1],b=data[i*4+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);let B=0;const gx=Math.min(gw-1,(x/G)|0),gy=Math.min(gh-1,(y/G)|0);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=gx+dx,Y=gy+dy;if(X>=0&&Y>=0&&X<gw&&Y<gh)B=Math.max(B,bg[Y*gw+X]);}
  if(mx-mn<45&&lum[i]<Math.min(110,B*.6))blk[i]=1;}
 // kırmızının altında kalan baskı da koyudur (işaret baskının üstünden geçer): kırmızı pikselin iki yanında koyu varsa doldurulur
 let {lab,comps}=components(blk,w,h);const minN=Math.max(8,N*.00004);let nb=0;for(const c of comps)if(c.n>=minN)nb+=c.n;if(nb<N*.003)return null;
 const keep=new Uint8Array(comps.length);for(const c of comps)if(c.n>=minN)keep[c.id]=1;
 // işaretler
 const R=components(red,w,h),marks=R.comps.filter(c=>{if(c.n<N*.0005)return false;const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];return c.n<bw*bh*.35&&Math.max(bw,bh)>Math.min(w,h)*.12;});if(!marks.length||marks.length>6)return null; // ince uzun kalem çizgileri
 const km=new Uint8Array(N);for(let i=0;i<N;i++)if(lab[i]>=0&&keep[lab[i]])km[i]=1;
 const Rr=Math.max(2,Math.round(Math.min(w,h)*.008)),CL=components(boxDilate(km,w,h,Rr),w,h);
 const compOf=c=>{for(let y=c.box[1];y<c.box[3];y++)for(let x=c.box[0];x<c.box[2];x++)if(lab[y*w+x]===c.id)return CL.lab[y*w+x];return -1;};
 const cl=new Int32Array(comps.length).fill(-1);for(const c of comps)if(keep[c.id])cl[c.id]=compOf(c);
 const touched=mk=>{const t=new Set(),[x0,y0,x1,y1]=mk.box;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x;if(R.lab[i]!==mk.id)continue;for(let dy=-4;dy<=4;dy+=2)for(let dx=-4;dx<=4;dx+=2){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const q=lab[Y*w+X];if(q>=0&&keep[q])t.add(q);}}return t;};
 if(!marks.every(mk=>touched(mk).size>=3))return null; // her işaret baskının üzerinden geçmeli
 for(const mk of marks){const [x0,y0,x1,y1]=mk.box,mw=x1-x0,mh=y1-y0,t=touched(mk);if(!t.size)continue;
  if(mw>mh*3){// üstü çizili satır: çizginin değdiği harfler ve aynı yükseklik bandındaki parçalar
   let ty0=1e9,ty1=-1;for(const q of t){const b=comps[q].box;if(b[2]<x0-2||b[0]>x1+2)continue;ty0=Math.min(ty0,b[1]);ty1=Math.max(ty1,b[3]);}
   const cy=(y0+y1)/2;ty0=Math.max(ty0,cy-(cy-ty0));for(const c of comps){if(!keep[c.id])continue;const b=c.box,ccy=(b[1]+b[3])/2,ccx=(b[0]+b[2])/2;if(ccx>=x0-mw*.05&&ccx<=x1+mw*.05&&ccy>=ty0&&ccy<=ty1&&(t.has(c.id)||(b[1]>=ty0-2&&b[3]<=ty1+2)))keep[c.id]=0;}}
  else{// çarpı: değdiği çizim kümesi(leri) tamamen
   const g=new Set();for(const q of t)if(cl[q]>=0)g.add(cl[q]);for(const c of comps)if(keep[c.id]&&g.has(cl[c.id]))keep[c.id]=0;}}
 const m=new Uint8Array(N);for(let i=0;i<N;i++)if(lab[i]>=0&&keep[lab[i]])m[i]=1;
 // kalan baskı: en büyük kümeler (yazı); dağınık doku ve kenar benekleri atılır
 const C2=components(boxDilate(m,w,h,Rr),w,h),mass=new Map();for(const c of comps)if(keep[c.id]){const g=C2.lab[(()=>{for(let y=c.box[1];y<c.box[3];y++)for(let x=c.box[0];x<c.box[2];x++)if(lab[y*w+x]===c.id)return y*w+x;return 0;})()];c._g2=g;mass.set(g,(mass.get(g)||0)+c.n);}
 const mxm=Math.max(0,...mass.values());if(!mxm)return null;const main=new Set([...mass].filter(([g,v])=>v>=mxm*.25).map(([g])=>g));
 // dokuya benzer küme (çok sayıda ince paralel çizgi, düşük doluluk) ana sayılmaz
 for(const g of [...main]){const b=C2.comps[g].box;if(b[1]>h*.85||b[3]<h*.05)main.delete(g);}if(!main.size)return null;
 for(const c of comps)if(keep[c.id]&&!main.has(c._g2))keep[c.id]=0;
 m.fill(0);for(let i=0;i<N;i++)if(lab[i]>=0&&keep[lab[i]])m[i]=1;
 let bx0=w,by0=h,bx1=0,by1=0;for(const g of main){const b=C2.comps[g].box;bx0=Math.min(bx0,b[0]);by0=Math.min(by0,b[1]);bx1=Math.max(bx1,b[2]);by1=Math.max(by1,b[3]);}
 const pd=Math.round(Math.max(bx1-bx0,by1-by0)*.03);
 const X0=Math.max(0,Math.floor(bx0-pd)),Y0=Math.max(0,Math.floor(by0-pd)),X1=Math.min(w,Math.ceil(bx1+pd)),Y1=Math.min(h,Math.ceil(by1+pd)),cw=X1-X0,ch=Y1-Y0;
 // mürekkep rengi
 let sr=0,sg=0,sb=0,sn=0;for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const i=y*w+x;if(!m[i])continue;sr+=data[i*4];sg+=data[i*4+1];sb+=data[i*4+2];sn++;}const col=[sr/sn,sg/sn,sb/sn].map(v=>Math.round(Math.min(60,v)));
 const VT2=typeof module!=='undefined'&&module.exports?(()=>{try{return require('./vector-trace.js');}catch{return null;}})():(typeof root!=='undefined'?root.VectorTrace:null);
 const sc=Math.max(1,2000/Math.max(cw,ch)),W2=Math.round(cw*sc),H2=Math.round(ch*sc),F=new Float32Array(cw*ch);
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){let s=0,k=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+X0+dx,Y=y+Y0+dy;if(X<0||Y<0||X>=w||Y>=h)continue;s+=m[Y*w+X]*(dx||dy?1:2);k+=dx||dy?1:2;}F[y*cw+x]=s/k;}
 let out;if(VT2){try{const vr=VT2.render([{field:F,color:col}],cw,ch,W2,H2,{minArea:3,tol:.5});out={data:vr.data,w:W2,h:H2,svg:vr.svg,vector:true};}catch(e){}}
 if(!out){const d=new Uint8ClampedArray(cw*ch*4);for(let i=0;i<cw*ch;i++){d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=F[i]>.5?255:0;}out={data:d,w:cw,h:ch};}
 return {ok:true,svg:out.svg||null,vector:!!out.vector,annotated:true,confidence:.5,glyphFraction:1,glyphFractionRaw:1,image:out,palette:['#'+col.map(v=>v.toString(16).padStart(2,'0')).join('')],surface:'#ffffff',quarterTurns:0,orientationSource:'annotation',method:'local-annotated-print',diagnostics:[{annotated:true,marks:marks.length}]};}
async function extract(data,w,h,{classify=null,candidates=3,recognize=null,createCanvas=null,redrawText=null,progress=null}={}){
 // progress (isteğe bağlı, tarayıcı): ağır adımlar arasında çağrılır; ana iş parçacığını bırakıp ilerleme göstermek içindir, sonucu değiştirmez
 const stage=async name=>{if(progress)await progress(name);};
 // Sonuç girdi boyutuna bağlı olmasın: her zaman en uzun kenarı en çok 2048 piksel olan görüntüde çalış (tarayıcı = test)
 {const d=downscale(data,w,h,2048);data=d.data;w=d.w;h=d.h;}
 {const an=annotatedPrint(data,w,h);if(an)return an;}
 await stage('surface');
 const found=findSurface(data,w,h);if(!found.best)return {ok:false,reason:'surface-not-found'};
 const tried=[];let pool=found.candidates.slice(0,candidates);
 if(found.best&&found.best.area<.97){const top=found.best,inner=rectify(data,w,h,top.quad,1100),sub=findSurface(inner.data,inner.w,inner.h);
  if(sub.best&&sub.best.area<.8){const H=homography([[0,0],[inner.w,0],[inner.w,inner.h],[0,inner.h]],top.quad);const map=([x,y])=>{const d=H[6]*x+H[7]*y+1;return [(H[0]*x+H[1]*y+H[2])/d,(H[3]*x+H[4]*y+H[5])/d];};
   pool=pool.concat(sub.candidates.slice(0,2).map(c=>({...c,score:c.score*Math.min(1,top.score*2.2)*.85,quad:c.quad.map(map),nested:true})));}}
 for(let cand of pool){
  await stage('candidate');
  let rect=rectify(data,w,h,cand.quad);let surface=surfaceColor(rect.data,rect.w,rect.h);const lum=.3*surface[0]+.59*surface[1]+.11*surface[2];
  let dark=lum<80,flat=dark?rect:flatten(rect,surface),mask=cleanInk(dark?inkMaskLightOnDark(flat):inkMask(flat,surface),rect.w,rect.h);let ink=0;for(const v of mask)ink+=v;
  // Koyu tabela/neon: yazı/ışık seçilen alanın bir-iki kenarına dayanıyorsa (spot ışığı alanı daraltmış) alan o yönde genişletilir.
  // Her yana değiyorsa alan zaten tabelanın kendisidir; dokunulmaz.
  if(dark){for(let it=0;it<3;it++){const raw=inkMaskLightOnDark(flat),W=rect.w,H=rect.h,b=2,side=[0,0,0,0];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!raw[y*W+x])continue;if(y<b)side[0]++;if(x>=W-b)side[1]++;if(y>=H-b)side[2]++;if(x<b)side[3]++;}
    const touch=[side[0]/W,side[1]/H,side[2]/W,side[3]/H].map(v=>v>.02),nt=touch.filter(Boolean).length;if(!nt||(it===0&&nt>=4))break;
    const Q=cand.quad.map(p=>p.slice()),c0=[(Q[0][0]+Q[1][0]+Q[2][0]+Q[3][0])/4,(Q[0][1]+Q[1][1]+Q[2][1]+Q[3][1])/4],grow=(i,j)=>{for(const k of [i,j]){const m=[(Q[i][0]+Q[j][0])/2,(Q[i][1]+Q[j][1])/2];Q[k][0]+=(m[0]-c0[0])*.12;Q[k][1]+=(m[1]-c0[1])*.12;}};
    if(touch[0])grow(0,1);if(touch[1])grow(1,2);if(touch[2])grow(2,3);if(touch[3])grow(3,0);
    if(Q.some(p=>p[0]<0||p[1]<0||p[0]>w||p[1]>h))break;
    cand={...cand,quad:Q};rect=rectify(data,w,h,Q);surface=surfaceColor(rect.data,rect.w,rect.h);flat=rect;mask=cleanInk(inkMaskLightOnDark(flat),rect.w,rect.h);ink=0;for(const v of mask)ink+=v;}}
  // Kenar çizgileriyle köşe iyileştirme (yalnız açık renkli yüzeylerde: peçete, paket, kartvizit)
  await stage('candidate');
  if(!dark&&ink>0){let mx=0,my=0;for(let i=0;i<mask.length;i++)if(mask[i]){mx+=i%rect.w;my+=(i/rect.w)|0;}mx/=ink;my/=ink;
   const Hm=homography([[0,0],[rect.w,0],[rect.w,rect.h],[0,rect.h]],cand.quad),dd=Hm[6]*mx+Hm[7]*my+1,center=[(Hm[0]*mx+Hm[1]*my+Hm[2])/dd,(Hm[3]*mx+Hm[4]*my+Hm[5])/dd];
   const ref=refineQuad(data,w,h,cand.quad,center);
   if(ref){cand={...cand,quad:ref.quad,refined:ref};rect=rectify(data,w,h,cand.quad);surface=surfaceColor(rect.data,rect.w,rect.h);flat=flatten(rect,surface);mask=cleanInk(inkMask(flat,surface),rect.w,rect.h);ink=0;for(const v of mask)ink+=v;}}
  const inkFrac=ink/(rect.w*rect.h);if(inkFrac<.004||inkFrac>.6){tried.push({reason:'ink-out-of-range',inkFrac});continue;}
  await stage('candidate');
  const o=orientation(mask,rect.w,rect.h);let q=o.quarterTurns,source='geometry',confidence=0;
  if(classify){const P=[];const turns=[o.base,o.base+2];for(const turn of turns){const img=rotateRGBA(flat,turn),mm=rotateMask(mask,rect.w,rect.h,turn).m,gl=glyphLines(mm,img.w,img.h).slice(0,8);if(!gl.length){P.push(null);continue;}
    const items=gl.map(l=>({...clsTensor(img,l.box),weight:Math.max(.5,l.count-2)**1.5*l.height}));const probs=await classify(items.map(i=>i.tensor));let s=0,wt=0;probs.forEach((p,i)=>{s+=p*items[i].weight;wt+=items[i].weight;});P.push(wt?s/wt:null);}
   const valid=P.map((p,i)=>({p,t:turns[i]%4})).filter(v=>v.p!=null).sort((a,b)=>b.p-a.p);if(valid.length>=2){confidence=valid[0].p-valid[1].p;const opposite=valid.find(v=>(v.t+2)%4===valid[0].t);if(opposite)confidence=Math.min(confidence*2,valid[0].p-opposite.p);if(confidence>=.25){q=valid[0].t;source='local-orientation-model';}}}else confidence=.5;
  // Baskı kalitesi: yazı satırları var mı, tek parça büyük leke mi (ekran/harita), yön modeli ne kadar emin
  const {comps}=components(mask,rect.w,rect.h);const maxShare=comps.reduce((m,c)=>Math.max(m,c.n),0)/Math.max(1,ink);const lines=textLines(rotateMask(mask,rect.w,rect.h,q).m,q%2?rect.h:rect.w,q%2?rect.w:rect.h).length;
  // Yazı oranı: mürekkebin ne kadarı harf satırlarındaki parçalara ait (gösterge, süs, efekt parçaları düşük çıkar)
  const rm=rotateMask(mask,rect.w,rect.h,q),gls=glyphLines(rm.m,rm.w,rm.h);let glyphInk=0;{const inBox=new Uint8Array(rm.w*rm.h);for(const l of gls){const [x0,y0,x1,y1]=l.box;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)inBox[y*rm.w+x]=1;}for(let i=0;i<inBox.length;i++)if(inBox[i]&&rm.m[i])glyphInk++;}
  const glyphFrac=glyphInk/Math.max(1,ink);
  const quality=cand.score*(.5+.5*Math.min(lines,4)/4)*(1-.75*Math.min(1,maxShare))*(.35+.65*Math.min(1,confidence/.6));
  tried.push({cand,rect,flat,mask,surface,q,source,inkFrac,quality,diag:{refined:cand.refined?+cand.refined.support.toFixed(2):null,nested:!!cand.nested,quad:cand.quad.map(p=>p.map(Math.round)),glyphFrac:+glyphFrac.toFixed(2),glyphLines:gls.length,score:+cand.score.toFixed(3),lines,maxShare:+maxShare.toFixed(2),confidence:+confidence.toFixed(2),surface:surface.map(v=>v|0).join(',')}});
 }
 const ok=tried.filter(t=>t.quality!=null).sort((a,b)=>b.quality-a.quality);if(!ok.length)return {ok:false,reason:'no-usable-surface',tried:tried.map(t=>t.reason)};
 await stage('clean');
 {let {cand,rect,flat,mask,surface,q,source,inkFrac,quality}=ok[0];
  // küçük kaynak: seçilen yüzey daha yüksek çözünürlükte yeniden düzleştirilir (ince/küçük yazılar kopmasın, birbirine yapışmasın)
  // koyu tabela: yoğun ışıltı/spot ışığı yerel zemini şişirip harf kaybettirebilir; geniş komşuluklu zeminle yeniden ayrılır, daha çok harf veriyorsa kullanılır
  if(.3*surface[0]+.59*surface[1]+.11*surface[2]<80){const m2=cleanInk(inkMaskLightOnDark(flat,true),rect.w,rect.h),gN=m=>glyphLines(m,rect.w,rect.h).filter(l=>l.count>=3).reduce((t,l)=>t+l.count,0);if(gN(m2)>gN(mask)+1)mask=m2;}
  if(Math.max(rect.w,rect.h)<1100&&.3*surface[0]+.59*surface[1]+.11*surface[2]>=140){const r2=rectify(data,w,h,cand.quad,1400,2.5);if(Math.max(r2.w,r2.h)>Math.max(rect.w,rect.h)*1.2){const s2=surfaceColor(r2.data,r2.w,r2.h),f2=flatten(r2,s2),m2=cleanInk(inkMask(f2,s2),r2.w,r2.h);let n2=0;for(const v of m2)n2+=v;if(n2>0){rect=r2;surface=s2;flat=f2;mask=m2;}}}
  globalThis.__frontal=null;const img0=rotateRGBA(flat,q),mm0=rotateMask(mask,rect.w,rect.h,q),mmA={...mm0,m:brandGroup(dropOutliers(mm0.m,mm0.w,mm0.h,inkContrast(img0,surface),img0),mm0.w,mm0.h)},view0=(await stage('frontal'),frontalChoose(img0,mmA)),viewU=await uprightView(view0,classify),dw=(await stage('dewarp'),dewarpLines(viewU.img,viewU.mask)),view=dw?{...viewU,img:dw.img,mask:dw.mask}:viewU,img=view.img,mm=view.mask,core=boxErode(mm.m,mm.w,mm.h,1);let coreN=0;for(const v of core)coreN+=v;const pal=palette(img,coreN>200?core:mm.m);// Koyu zemin üzerindeki açık baskı (tabela, neon): yüzey rengi de tasarımın parçasıdır; düz, tam kaplayan zeminle çizilir
  const lumS=.3*surface[0]+.59*surface[1]+.11*surface[2],lumInk=pal.length?Math.max(...pal.map(p=>p[0]))*2.55:0,lightOnDark=lumS<110&&lumInk>lumS+40;
  // Parlama/aşınma onarımı: harf gövdelerindeki küçük delik ve çatlaklar kapatılır, harfe değmeyen ufak lekeler atılır
  // Parlama/aşınma onarımı — yalnız yazı satırlarının içinde ve her satırın kendi harf boyuna göre:
  // harf gövdesindeki ince çatlaklar kapatılır, harf içindeki küçük delikler doldurulur. Satır dışı (QR, simge, amblem) aynen kalır.
  // Satır dışındaki uzun-ince/seyrek toz parçaları atılır.
  const repair=(()=>{const G=glyphLines(mm.m,mm.w,mm.h),W2=mm.w,H2=mm.h,mask=mm.m.slice(),solid=new Uint8Array(W2*H2);if(!G.length)return {mask,solid:null};
   for(const l of G){const [x0,y0,x1,y1]=l.box,pad=Math.round(l.height*.15),X0=Math.max(0,x0-pad),Y0=Math.max(0,y0-pad),X1=Math.min(W2,x1+pad),Y1=Math.min(H2,y1+pad),w2=X1-X0,h2=Y1-Y0;if(w2<4||h2<4)continue;
    const sub=new Uint8Array(w2*h2);for(let y=0;y<h2;y++)for(let x=0;x<w2;x++)sub[y*w2+x]=mm.m[(y+Y0)*W2+x+X0];
    if(l.height<Math.min(W2,H2)*.07)continue; // küçük yazılar onarılmaz (harf içi boşluklar kapanabilir)
    const r=Math.max(1,Math.round(l.height*.02)),cl=closeMask(sub,w2,h2,r),inv=cl.map(v=>v?0:1),HC=components(inv,w2,h2),holeMax=(l.height*.07)**2;
    for(let y=0;y<h2;y++)for(let x=0;x<w2;x++){const i=y*w2+x;let on=cl[i];if(!on){const c=HC.comps[HC.lab[i]];const b=c.box;if(c.n<=holeMax&&b[0]>0&&b[1]>0&&b[2]<w2&&b[3]<h2)on=1;}
     // kapatma iki ayrı harfi birleştirmesin: yalnız orijinal mürekkebe çok yakın (r içinde) pikseller eklenir
     // kapatmadan gelen piksel yalnız iki karşı yanında mürekkep varsa (çatlak) eklenir; harfin dış kenarı kalınlaşmaz
     if(on&&!sub[i]&&cl[i]){const at=(xx,yy)=>xx>=0&&yy>=0&&xx<w2&&yy<h2&&sub[yy*w2+xx];let L=false,R=false,U=false,D=false;for(let k=1;k<=r+1;k++){L=L||at(x-k,y);R=R||at(x+k,y);U=U||at(x,y-k);D=D||at(x,y+k);}if(!((L&&R)||(U&&D)))on=0;}
     if(on){mask[(y+Y0)*W2+x+X0]=1;if(!sub[i])solid[(y+Y0)*W2+x+X0]=1;}}} // yalnız onarılan (eklenen) pikseller zorla dolu; mevcut kenar yumuşaklığı korunur
   const inLine=b=>G.some(l=>{const [x0,y0,x1,y1]=l.box,p=l.height*.12;return b[0]>=x0-p&&b[2]<=x1+p&&b[1]>=y0-p&&b[3]<=y1+p;});
   const hs=G.map(l=>l.height).sort((a,b)=>a-b),Hm=hs[hs.length>>1],{lab,comps}=components(mask,W2,H2),drop=new Uint8Array(comps.length);
   for(const c of comps){if(inLine(c.box))continue;const bw=c.box[2]-c.box[0],bh=c.box[3]-c.box[1];if(c.n<Hm*Hm*.04&&!(bw/Math.max(1,bh)<2.2&&bh/Math.max(1,bw)<2.6&&c.n/(bw*bh)>.5))drop[c.id]=1;}
   for(let i=0;i<mask.length;i++)if(lab[i]>=0&&drop[lab[i]]){mask[i]=0;solid[i]=0;}
   // koyu tabela: kenar bölgesinde, logodan uzakta tek başına duran küçük parlak parça (spot lambası, yansıma) atılır
   // koyu tabela: yazı satırlarından uzakta kalan küçük kopuk parçalar (eksik çıkmış çizim kırıntısı, ışık) atılır; büyük simgeler kalır
   if(lightOnDark){const {lab:L3,comps:C3}=components(mask,W2,H2),near=b=>G.some(l=>{const [x0,y0,x1,y1]=l.box,p=l.height*.3;return b[2]>=x0-p&&b[0]<=x1+p&&b[3]>=y0-p&&b[1]<=y1+p;});
    const drop3=new Set();for(const c of C3){if(c.n>=Hm*Hm*.6)continue;if(near(c.box))continue;drop3.add(c.id);}
    if(drop3.size)for(let i=0;i<mask.length;i++)if(mask[i]&&drop3.has(L3[i])){mask[i]=0;solid[i]=0;}}
   return {mask,solid};})();
  // Beyaz ambalaj filmi fotoğrafta gri/renkli ışık altında görünür: film beyaz kabul edilip baskı renkleri ona göre düzeltilir
  // (koyu mürekkep koyu kalır). Renkli zemin (kraft, renkli poşet) ve koyu zeminde renklere dokunulmaz.
  const showRgb=(()=>{const sl=.3*surface[0]+.59*surface[1]+.11*surface[2];const rg=Math.max(...surface)-Math.min(...surface),cool=surface[2]>=surface[0]&&surface[2]>=surface[1];if(lightOnDark||sl<140||rg>(cool?55:35))return null; /* gölgedeki beyaz film mavimsi görünür */const k=10;
   return pal.map(labToRgb).map(c=>c.map((v,q)=>Math.max(0,Math.min(255,Math.round((v-k)/Math.max(30,surface[q]-k)*255)))));})();
  await stage('render');
  const out=renderClean(img,repair.mask,surface.map(Math.round),pal,2000,lightOnDark,repair.solid,showRgb);if(!out)return {ok:false,reason:'empty'};
  const veryDark=.3*surface[0]+.59*surface[1]+.11*surface[2]<70; // gerçek koyu tabela/neon (gri ambalaj zemini değil)
  const outlineFixed=lightOnDark?(veryDark?removeGlow(out,pal.map(labToRgb),surface.map(Math.round)):0):restoreOutline(out,showRgb||pal.map(labToRgb));
  // Yazıları okuyup temiz yazı tipiyle yeniden çiz (yerel metin tanıma modeli verilmişse)
  let textRedraw=null;const TR=redrawText||(typeof root!=='undefined'&&root.TextRedraw);if(recognize&&createCanvas&&TR){try{const rd=(()=>{if(!lightOnDark||pal.length<2)return {m:repair.mask,pal:pal.map(labToRgb)};
   // neon: ışıltı değil parlak tüp çizgisi esas alınır (tek renk, ince çizgi); satırlar ortak taban çizgisine oturtulur
   const P=pal.map(labToRgb),L=p=>.3*p[0]+.59*p[1]+.11*p[2],core=P.reduce((b,p,k)=>L(p)>L(P[b])?k:b,0),cm=new Uint8Array(repair.mask.length);
   for(let i=0;i<cm.length;i++){if(!repair.mask[i])continue;const j=i*4;let bi=0,bd=1e9;P.forEach((p,q)=>{const d=(img.data[j]-p[0])**2+(img.data[j+1]-p[1])**2+(img.data[j+2]-p[2])**2;if(d<bd){bd=d;bi=q;}});if(bi===core)cm[i]=1;}
   return {m:cm,pal:[P[core]]};})();
  const neonFonts=lightOnDark&&outlineFixed&&TR.FONTS?TR.FONTS.filter(f=>/quicksand|comfortaa|varela-round|m-plus-rounded/.test(f.family)&&f.weight<=500):null; // neon: yuvarlak, tek çizgili yazı tipleri
  textRedraw=await TR.redraw({...(neonFonts&&neonFonts.length?{fonts:neonFonts,relaxed:true}:{}),img,mask:{m:rd.m,w:mm.w,h:mm.h},out,palette:rd.pal,drawPalette:lightOnDark?null:showRgb,surface,opaqueGround:lightOnDark,recognize,createCanvas});}catch(e){textRedraw={error:String(e&&e.message||e)};}}
  // koyu zemin: ışıltı/lamba ayıklandıktan sonra boş kalan kenarlar kırpılır, logo ortalanır
  const isoRemoved=lightOnDark&&veryDark?dropIsolated(out):0;
  if(lightOnDark&&(outlineFixed||isoRemoved||(textRedraw&&textRedraw.replaced))){const {data:D,w:W,h:H}=out,g=[D[0],D[1],D[2]];let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(Math.abs(D[i]-g[0])+Math.abs(D[i+1]-g[1])+Math.abs(D[i+2]-g[2])>=30){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
   if(x1>x0&&y1>y0){const pd=Math.round(Math.max(x1-x0,y1-y0)*.04);x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(W-1,x1+pd);y1=Math.min(H-1,y1+pd);const nw=x1-x0+1,nh=y1-y0+1;
    if(nw*nh<W*H*.92){const nd=new Uint8ClampedArray(nw*nh*4);for(let y=0;y<nh;y++)nd.set(D.subarray(((y+y0)*W+x0)*4,((y+y0)*W+x0+nw)*4),y*nw*4);out.data=nd;out.w=nw;out.h=nh;out.svg=null;}}}
  // Temizlenmiş logodaki harf oranı (kendiliğinden yerleştirme kararı için)
  let finalInk=0,finalGlyph=0;{for(const v of mm.m)finalInk+=v;const inBox=new Uint8Array(mm.w*mm.h);for(const l of glyphLines(mm.m,mm.w,mm.h)){const [x0,y0,x1,y1]=l.box;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)inBox[y*mm.w+x]=1;}for(let i=0;i<inBox.length;i++)if(inBox[i]&&mm.m[i])finalGlyph++;}
  if(lightOnDark&&veryDark&&pal.length>=2&&finalGlyph/Math.max(1,finalInk)>=.9)monoVector(out,pal.map(labToRgb));
  return {ok:true,svg:out.svg||null,vector:!!out.vector,textRedraw,lightOnDark,confidence:ok[0].diag.confidence,glyphFractionRaw:ok[0].diag.glyphFrac,glyphFraction:+(finalGlyph/Math.max(1,finalInk)).toFixed(2),quality,alternatives:ok.length-1,diagnostics:ok.map(t=>({...t.diag,quality:+t.quality.toFixed(4)})),image:out,palette:pal.map(labToRgb).map(c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')),surface:'#'+surface.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),quad:cand.quad,quarterTurns:q,orientationSource:source,inkFraction:inkFrac,surfaceScore:cand.score,method:'local-product-photo-v1'};
 }
}
const api=Object.freeze({_conic:conicRatio,frontalize,frontalMetrics,textGeometry,collectFeatures,frontalTransform,refineQuad,glyphLines,extract,findSurface,textLines,clsTensor,palette,renderClean,rectify,surfaceColor,flatten,inkMask,cleanInk,orientation,rotateRGBA,_internal:{homography,rotateMask,uprightEvidence,lineScore,downscale,kmeans,closeMask,components,fillHoles,hull,minAreaRect,bestQuad,toLab}});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ProductPhoto=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module: Node tests load it with require. */
/* Fotoğraftan ayrılan logodaki yazıları okuyup temiz yazı tipiyle yeniden çizer.
   Okuma: yerel metin tanıma modeli (PP-OCRv3, tarayıcıda; dışarıya hiçbir şey gönderilmez) — recognize() ile verilir.
   Türkçe harfler (Ş Ç Ğ İ Ö Ü) modelde yok: harfin üstündeki/altındaki işaretlerden tamamlanır.
   Yazı tipi: paketteki açık lisanslı yazı tiplerinden, satırın gerçek mürekkebiyle en çok örtüşen seçilir.
   Güvenlik: okuma güveni ve şekil örtüşmesi yeterli değilse o satır fotoğraftaki hâliyle (temizlenmiş) kalır. */
(function(root){'use strict';
const PP=typeof module!=='undefined'&&module.exports?require('./product-photo.js'):root.ProductPhoto;
const FONTS=[
 {family:'HLR Inter',file:'Inter-Regular',kind:'sans',weight:400},{family:'HLR Inter SemiBold',file:'Inter-SemiBold',kind:'sans',weight:600},
 {family:'HLR Inter Bold',file:'Inter-Bold',kind:'sans',weight:700},{family:'HLR Inter Black',file:'Inter-Black',kind:'sans',weight:900},
 {family:'HLR DejaVu Sans',file:'DejaVuSans',kind:'sans',weight:400},{family:'HLR DejaVu Sans Bold',file:'DejaVuSans-Bold',kind:'sans',weight:700},
 {family:'HLR Carlito',file:'Carlito-Regular',kind:'sans',weight:400},{family:'HLR Carlito Bold',file:'Carlito-Bold',kind:'sans',weight:700},
 {family:'HLR DejaVu Serif',file:'DejaVuSerif',kind:'serif',weight:400},{family:'HLR DejaVu Serif Bold',file:'DejaVuSerif-Bold',kind:'serif',weight:700},
 {family:'HLR Caladea',file:'Caladea-Regular',kind:'serif',weight:400},{family:'HLR Caladea Bold',file:'Caladea-Bold',kind:'serif',weight:700}];
const EXTRA_FONTS=[{family:'HLR bebas-neue 400',file:'fs-bebas-neue-400',kind:'sans',weight:400},{family:'HLR cinzel 400',file:'fs-cinzel-400',kind:'serif',weight:400},{family:'HLR cinzel 500',file:'fs-cinzel-500',kind:'serif',weight:500},{family:'HLR cinzel 600',file:'fs-cinzel-600',kind:'serif',weight:600},{family:'HLR cinzel 700',file:'fs-cinzel-700',kind:'serif',weight:700},{family:'HLR cinzel 800',file:'fs-cinzel-800',kind:'serif',weight:800},{family:'HLR cormorant-garamond 400',file:'fs-cormorant-garamond-400',kind:'serif',weight:400},{family:'HLR cormorant-garamond 500',file:'fs-cormorant-garamond-500',kind:'serif',weight:500},{family:'HLR cormorant-garamond 600',file:'fs-cormorant-garamond-600',kind:'serif',weight:600},{family:'HLR cormorant-garamond 700',file:'fs-cormorant-garamond-700',kind:'serif',weight:700},{family:'HLR josefin-sans 400',file:'fs-josefin-sans-400',kind:'sans',weight:400},{family:'HLR josefin-sans 500',file:'fs-josefin-sans-500',kind:'sans',weight:500},{family:'HLR josefin-sans 600',file:'fs-josefin-sans-600',kind:'sans',weight:600},{family:'HLR josefin-sans 700',file:'fs-josefin-sans-700',kind:'sans',weight:700},{family:'HLR jost 400',file:'fs-jost-400',kind:'sans',weight:400},{family:'HLR jost 500',file:'fs-jost-500',kind:'sans',weight:500},{family:'HLR jost 600',file:'fs-jost-600',kind:'sans',weight:600},{family:'HLR jost 700',file:'fs-jost-700',kind:'sans',weight:700},{family:'HLR jost 800',file:'fs-jost-800',kind:'sans',weight:800},{family:'HLR kumbh-sans 400',file:'fs-kumbh-sans-400',kind:'sans',weight:400},{family:'HLR kumbh-sans 500',file:'fs-kumbh-sans-500',kind:'sans',weight:500},{family:'HLR kumbh-sans 600',file:'fs-kumbh-sans-600',kind:'sans',weight:600},{family:'HLR kumbh-sans 700',file:'fs-kumbh-sans-700',kind:'sans',weight:700},{family:'HLR kumbh-sans 800',file:'fs-kumbh-sans-800',kind:'sans',weight:800},{family:'HLR lato 400',file:'fs-lato-400',kind:'sans',weight:400},{family:'HLR lato 700',file:'fs-lato-700',kind:'sans',weight:700},{family:'HLR league-spartan 400',file:'fs-league-spartan-400',kind:'sans',weight:400},{family:'HLR league-spartan 500',file:'fs-league-spartan-500',kind:'sans',weight:500},{family:'HLR league-spartan 600',file:'fs-league-spartan-600',kind:'sans',weight:600},{family:'HLR league-spartan 700',file:'fs-league-spartan-700',kind:'sans',weight:700},{family:'HLR league-spartan 800',file:'fs-league-spartan-800',kind:'sans',weight:800},{family:'HLR lora 400',file:'fs-lora-400',kind:'serif',weight:400},{family:'HLR lora 500',file:'fs-lora-500',kind:'serif',weight:500},{family:'HLR lora 600',file:'fs-lora-600',kind:'serif',weight:600},{family:'HLR lora 700',file:'fs-lora-700',kind:'serif',weight:700},{family:'HLR merriweather 400',file:'fs-merriweather-400',kind:'serif',weight:400},{family:'HLR merriweather 500',file:'fs-merriweather-500',kind:'serif',weight:500},{family:'HLR merriweather 600',file:'fs-merriweather-600',kind:'serif',weight:600},{family:'HLR merriweather 700',file:'fs-merriweather-700',kind:'serif',weight:700},{family:'HLR merriweather 800',file:'fs-merriweather-800',kind:'serif',weight:800},{family:'HLR montserrat 400',file:'fs-montserrat-400',kind:'sans',weight:400},{family:'HLR montserrat 500',file:'fs-montserrat-500',kind:'sans',weight:500},{family:'HLR montserrat 600',file:'fs-montserrat-600',kind:'sans',weight:600},{family:'HLR montserrat 700',file:'fs-montserrat-700',kind:'sans',weight:700},{family:'HLR montserrat 800',file:'fs-montserrat-800',kind:'sans',weight:800},{family:'HLR nunito 400',file:'fs-nunito-400',kind:'sans',weight:400},{family:'HLR nunito 500',file:'fs-nunito-500',kind:'sans',weight:500},{family:'HLR nunito 600',file:'fs-nunito-600',kind:'sans',weight:600},{family:'HLR nunito 700',file:'fs-nunito-700',kind:'sans',weight:700},{family:'HLR nunito 800',file:'fs-nunito-800',kind:'sans',weight:800},{family:'HLR open-sans 400',file:'fs-open-sans-400',kind:'sans',weight:400},{family:'HLR open-sans 500',file:'fs-open-sans-500',kind:'sans',weight:500},{family:'HLR open-sans 600',file:'fs-open-sans-600',kind:'sans',weight:600},{family:'HLR open-sans 700',file:'fs-open-sans-700',kind:'sans',weight:700},{family:'HLR open-sans 800',file:'fs-open-sans-800',kind:'sans',weight:800},{family:'HLR oswald 400',file:'fs-oswald-400',kind:'sans',weight:400},{family:'HLR oswald 500',file:'fs-oswald-500',kind:'sans',weight:500},{family:'HLR oswald 600',file:'fs-oswald-600',kind:'sans',weight:600},{family:'HLR oswald 700',file:'fs-oswald-700',kind:'sans',weight:700},{family:'HLR outfit 400',file:'fs-outfit-400',kind:'sans',weight:400},{family:'HLR outfit 500',file:'fs-outfit-500',kind:'sans',weight:500},{family:'HLR outfit 600',file:'fs-outfit-600',kind:'sans',weight:600},{family:'HLR outfit 700',file:'fs-outfit-700',kind:'sans',weight:700},{family:'HLR outfit 800',file:'fs-outfit-800',kind:'sans',weight:800},{family:'HLR playfair-display 400',file:'fs-playfair-display-400',kind:'serif',weight:400},{family:'HLR playfair-display 500',file:'fs-playfair-display-500',kind:'serif',weight:500},{family:'HLR playfair-display 600',file:'fs-playfair-display-600',kind:'serif',weight:600},{family:'HLR playfair-display 700',file:'fs-playfair-display-700',kind:'serif',weight:700},{family:'HLR playfair-display 800',file:'fs-playfair-display-800',kind:'serif',weight:800},{family:'HLR poppins 400',file:'fs-poppins-400',kind:'sans',weight:400},{family:'HLR poppins 500',file:'fs-poppins-500',kind:'sans',weight:500},{family:'HLR poppins 600',file:'fs-poppins-600',kind:'sans',weight:600},{family:'HLR poppins 700',file:'fs-poppins-700',kind:'sans',weight:700},{family:'HLR poppins 800',file:'fs-poppins-800',kind:'sans',weight:800},{family:'HLR quicksand 400',file:'fs-quicksand-400',kind:'sans',weight:400},{family:'HLR quicksand 500',file:'fs-quicksand-500',kind:'sans',weight:500},{family:'HLR quicksand 600',file:'fs-quicksand-600',kind:'sans',weight:600},{family:'HLR quicksand 700',file:'fs-quicksand-700',kind:'sans',weight:700},{family:'HLR raleway 400',file:'fs-raleway-400',kind:'sans',weight:400},{family:'HLR raleway 500',file:'fs-raleway-500',kind:'sans',weight:500},{family:'HLR raleway 600',file:'fs-raleway-600',kind:'sans',weight:600},{family:'HLR raleway 700',file:'fs-raleway-700',kind:'sans',weight:700},{family:'HLR raleway 800',file:'fs-raleway-800',kind:'sans',weight:800},{family:'HLR roboto 400',file:'fs-roboto-400',kind:'sans',weight:400},{family:'HLR roboto 500',file:'fs-roboto-500',kind:'sans',weight:500},{family:'HLR roboto 600',file:'fs-roboto-600',kind:'sans',weight:600},{family:'HLR roboto 700',file:'fs-roboto-700',kind:'sans',weight:700},{family:'HLR roboto 800',file:'fs-roboto-800',kind:'sans',weight:800},{family:'HLR baloo-2 400',file:'fs-baloo-2-400',kind:'sans',weight:400},{family:'HLR baloo-2 500',file:'fs-baloo-2-500',kind:'sans',weight:500},{family:'HLR baloo-2 600',file:'fs-baloo-2-600',kind:'sans',weight:600},{family:'HLR baloo-2 700',file:'fs-baloo-2-700',kind:'sans',weight:700},{family:'HLR baloo-2 800',file:'fs-baloo-2-800',kind:'sans',weight:800},{family:'HLR baloo-bhai-2 400',file:'fs-baloo-bhai-2-400',kind:'sans',weight:400},{family:'HLR baloo-bhai-2 500',file:'fs-baloo-bhai-2-500',kind:'sans',weight:500},{family:'HLR baloo-bhai-2 600',file:'fs-baloo-bhai-2-600',kind:'sans',weight:600},{family:'HLR baloo-bhai-2 700',file:'fs-baloo-bhai-2-700',kind:'sans',weight:700},{family:'HLR baloo-bhai-2 800',file:'fs-baloo-bhai-2-800',kind:'sans',weight:800},{family:'HLR chakra-petch 400',file:'fs-chakra-petch-400',kind:'sans',weight:400},{family:'HLR chakra-petch 500',file:'fs-chakra-petch-500',kind:'sans',weight:500},{family:'HLR chakra-petch 600',file:'fs-chakra-petch-600',kind:'sans',weight:600},{family:'HLR chakra-petch 700',file:'fs-chakra-petch-700',kind:'sans',weight:700},{family:'HLR comfortaa 400',file:'fs-comfortaa-400',kind:'sans',weight:400},{family:'HLR comfortaa 500',file:'fs-comfortaa-500',kind:'sans',weight:500},{family:'HLR comfortaa 600',file:'fs-comfortaa-600',kind:'sans',weight:600},{family:'HLR comfortaa 700',file:'fs-comfortaa-700',kind:'sans',weight:700},{family:'HLR days-one 400',file:'fs-days-one-400',kind:'sans',weight:400},{family:'HLR dosis 400',file:'fs-dosis-400',kind:'sans',weight:400},{family:'HLR dosis 500',file:'fs-dosis-500',kind:'sans',weight:500},{family:'HLR dosis 600',file:'fs-dosis-600',kind:'sans',weight:600},{family:'HLR dosis 700',file:'fs-dosis-700',kind:'sans',weight:700},{family:'HLR dosis 800',file:'fs-dosis-800',kind:'sans',weight:800},{family:'HLR exo-2 400',file:'fs-exo-2-400',kind:'sans',weight:400},{family:'HLR exo-2 500',file:'fs-exo-2-500',kind:'sans',weight:500},{family:'HLR exo-2 600',file:'fs-exo-2-600',kind:'sans',weight:600},{family:'HLR exo-2 700',file:'fs-exo-2-700',kind:'sans',weight:700},{family:'HLR exo-2 800',file:'fs-exo-2-800',kind:'sans',weight:800},{family:'HLR exo-2 900',file:'fs-exo-2-900',kind:'sans',weight:900},{family:'HLR fredoka 400',file:'fs-fredoka-400',kind:'sans',weight:400},{family:'HLR fredoka 500',file:'fs-fredoka-500',kind:'sans',weight:500},{family:'HLR fredoka 600',file:'fs-fredoka-600',kind:'sans',weight:600},{family:'HLR fredoka 700',file:'fs-fredoka-700',kind:'sans',weight:700},{family:'HLR kanit 400',file:'fs-kanit-400',kind:'sans',weight:400},{family:'HLR kanit 500',file:'fs-kanit-500',kind:'sans',weight:500},{family:'HLR kanit 600',file:'fs-kanit-600',kind:'sans',weight:600},{family:'HLR kanit 700',file:'fs-kanit-700',kind:'sans',weight:700},{family:'HLR kanit 800',file:'fs-kanit-800',kind:'sans',weight:800},{family:'HLR kanit 900',file:'fs-kanit-900',kind:'sans',weight:900},{family:'HLR lilita-one 400',file:'fs-lilita-one-400',kind:'sans',weight:400},{family:'HLR m-plus-rounded-1c 400',file:'fs-m-plus-rounded-1c-400',kind:'sans',weight:400},{family:'HLR m-plus-rounded-1c 500',file:'fs-m-plus-rounded-1c-500',kind:'sans',weight:500},{family:'HLR m-plus-rounded-1c 700',file:'fs-m-plus-rounded-1c-700',kind:'sans',weight:700},{family:'HLR m-plus-rounded-1c 800',file:'fs-m-plus-rounded-1c-800',kind:'sans',weight:800},{family:'HLR m-plus-rounded-1c 900',file:'fs-m-plus-rounded-1c-900',kind:'sans',weight:900},{family:'HLR righteous 400',file:'fs-righteous-400',kind:'sans',weight:400},{family:'HLR rubik 400',file:'fs-rubik-400',kind:'sans',weight:400},{family:'HLR rubik 500',file:'fs-rubik-500',kind:'sans',weight:500},{family:'HLR rubik 600',file:'fs-rubik-600',kind:'sans',weight:600},{family:'HLR rubik 700',file:'fs-rubik-700',kind:'sans',weight:700},{family:'HLR rubik 800',file:'fs-rubik-800',kind:'sans',weight:800},{family:'HLR rubik 900',file:'fs-rubik-900',kind:'sans',weight:900},{family:'HLR russo-one 400',file:'fs-russo-one-400',kind:'sans',weight:400},{family:'HLR saira 400',file:'fs-saira-400',kind:'sans',weight:400},{family:'HLR saira 500',file:'fs-saira-500',kind:'sans',weight:500},{family:'HLR saira 600',file:'fs-saira-600',kind:'sans',weight:600},{family:'HLR saira 700',file:'fs-saira-700',kind:'sans',weight:700},{family:'HLR saira 800',file:'fs-saira-800',kind:'sans',weight:800},{family:'HLR saira 900',file:'fs-saira-900',kind:'sans',weight:900},{family:'HLR signika 400',file:'fs-signika-400',kind:'sans',weight:400},{family:'HLR signika 500',file:'fs-signika-500',kind:'sans',weight:500},{family:'HLR signika 600',file:'fs-signika-600',kind:'sans',weight:600},{family:'HLR signika 700',file:'fs-signika-700',kind:'sans',weight:700},{family:'HLR sofia-sans 400',file:'fs-sofia-sans-400',kind:'sans',weight:400},{family:'HLR sofia-sans 500',file:'fs-sofia-sans-500',kind:'sans',weight:500},{family:'HLR sofia-sans 600',file:'fs-sofia-sans-600',kind:'sans',weight:600},{family:'HLR sofia-sans 700',file:'fs-sofia-sans-700',kind:'sans',weight:700},{family:'HLR sofia-sans 800',file:'fs-sofia-sans-800',kind:'sans',weight:800},{family:'HLR sofia-sans 900',file:'fs-sofia-sans-900',kind:'sans',weight:900},{family:'HLR sora 400',file:'fs-sora-400',kind:'sans',weight:400},{family:'HLR sora 500',file:'fs-sora-500',kind:'sans',weight:500},{family:'HLR sora 600',file:'fs-sora-600',kind:'sans',weight:600},{family:'HLR sora 700',file:'fs-sora-700',kind:'sans',weight:700},{family:'HLR sora 800',file:'fs-sora-800',kind:'sans',weight:800},{family:'HLR tilt-warp 400',file:'fs-tilt-warp-400',kind:'sans',weight:400},{family:'HLR titillium-web 400',file:'fs-titillium-web-400',kind:'sans',weight:400},{family:'HLR titillium-web 600',file:'fs-titillium-web-600',kind:'sans',weight:600},{family:'HLR titillium-web 700',file:'fs-titillium-web-700',kind:'sans',weight:700},{family:'HLR titillium-web 900',file:'fs-titillium-web-900',kind:'sans',weight:900},{family:'HLR varela-round 400',file:'fs-varela-round-400',kind:'sans',weight:400}];FONTS.push(...EXTRA_FONTS);
const MIN_CONF=.85,MIN_IOU=.78;
// PP-OCR tanıma girdisi: 3×48×W (BGR, [-1,1])
function recTensor(img,box){const [x0,y0,x1,y1]=box,pad=Math.round((y1-y0)*.25),X0=Math.max(0,x0-pad),Y0=Math.max(0,y0-pad),X1=Math.min(img.w,x1+pad),Y1=Math.min(img.h,y1+pad),cw=X1-X0,ch=Y1-Y0,W=Math.min(1280,Math.max(48,Math.round(48*cw/ch)));
 const t=new Float32Array(3*48*W);for(let y=0;y<48;y++)for(let x=0;x<W;x++){const sx=X0+Math.min(cw-1,Math.floor(x*cw/W)),sy=Y0+Math.min(ch-1,Math.floor(y*ch/48)),j=(sy*img.w+sx)*4;t[y*W+x]=img.data[j+2]/127.5-1;t[48*W+y*W+x]=img.data[j+1]/127.5-1;t[2*48*W+y*W+x]=img.data[j]/127.5-1;}
 return {tensor:t,width:W,crop:[X0,Y0,X1,Y1]};}
// CTC çözümü: karakterler, güven ve her karakterin x konumu (kesit içinde 0..1)
function ctcDecode(probs,T,C,keys){let s=[],prev=0;for(let k=0;k<T;k++){let bi=0,bv=-1;for(let q=0;q<C;q++){const v=probs[k*C+q];if(v>bv){bv=v;bi=q;}}if(bi!==prev&&bi!==0)s.push({ch:keys[bi]||'',p:bv,x:(k+.5)/T});prev=bi;}return s;}
const TR_ABOVE={S:null,C:null,G:'Ğ',I:'İ',O:'Ö',U:'Ü',g:'ğ',o:'ö',u:'ü'},TR_BELOW={S:'Ş',C:'Ç',s:'ş',c:'ç'};
// Türkçe işaretler: harfin sütunlarında, satırın ortak üst çizgisinin üstünde (Ö Ü İ Ğ) ya da ortak taban çizgisinin
// altında (Ş Ç) mürekkep var mı? İşaret harfe değiyor olsa da çalışır.
function turkish(chars,line,comps,cropX0,cropW,m,w,h){const [x0,y0,x1,y1]=line.box,H=y1-y0;
 const inside=comps.filter(c=>{const b=c.box;return b[0]>=x0-1&&b[2]<=x1+1&&b[1]>=y0-H&&b[3]<=y1+H&&(b[3]-b[1])>=H*.5;});
 const med=a=>{const s=a.slice().sort((p,q)=>p-q);return s.length?s[s.length>>1]:0;};const top=inside.length?med(inside.map(c=>c.box[1])):y0,base=inside.length?med(inside.map(c=>c.box[3])):y1,CH=Math.max(4,base-top);
 // İşaret, harf gövdesinden boş bir satırla ayrılmış ayrı bir leke olmalı (yuvarlak harflerin taşması işaret sayılmaz)
 const rowInk=(cx,hw,y)=>{let n=0;for(let x=Math.max(0,Math.round(cx-hw));x<Math.min(w,Math.round(cx+hw));x++)n+=m[y*w+x];return n;};
 // Harf gövdesinin gerçek üst/alt sınırı (o sütunlarda) bulunur; işaret bu sınırın dışında, boş satırla ayrılmış, küçük bir leke olmalı.
 const mark=(cx,hw,dir)=>{const start=Math.round(dir<0?top+CH*.3:base-CH*.3),lim=Math.round(dir<0?top-CH*.65:base+CH*.55);let y=start,body=-1;
  for(;dir<0?y>=Math.max(0,lim):y<Math.min(h,lim);y+=dir){const r=rowInk(cx,hw,y);if(r>0)body=y;else if(body>=0&&Math.abs(y-body)>=1)break;}
  if(body<0)return 0;const edge=body; // gövdenin bittiği satır
  if(dir<0?edge<top-CH*.12:edge>base+CH*.12)return 0; // gövde ortak çizginin çok dışına taşıyorsa (büyük harf/uzun harf) işaret değil
  let ink=0,rows=0;for(y=edge+dir*2;dir<0?y>=Math.max(0,lim):y<Math.min(h,lim);y+=dir){const r=rowInk(cx,hw,y);if(r){ink+=r;rows++;}else if(rows)break;}
  return rows>=2&&rows<=CH*.4&&ink<=CH*CH*.2?ink:0;};
 const markAbove=(cx,hw)=>mark(cx,hw,-1),markBelow=(cx,hw)=>mark(cx,hw,1);
 const inkIn=(cx,hw,ya,yb)=>{let n=0;for(let y=Math.max(0,Math.round(ya));y<Math.min(h,Math.round(yb));y++)for(let x=Math.max(0,Math.round(cx-hw));x<Math.min(w,Math.round(cx+hw));x++)n+=m[y*w+x];return n;};
 const step=cropW/Math.max(2,chars.length+1);
 return chars.map(c=>{const cx=cropX0+c.x*cropW,hw=Math.max(CH*.18,step*.32),thr=Math.max(3,CH*CH*.004);let ch=c.ch;
  const up=markAbove(cx,hw),dn=markBelow(cx,hw);
  if(TR_ABOVE[ch]&&up>=thr)ch=TR_ABOVE[ch];else if(TR_BELOW[ch]&&dn>=thr)ch=TR_BELOW[ch];return {...c,ch};});}
function normalize(text){let t=text.normalize('NFKC').replace(/\s+/g,' ').trim();
 // büyük harfli kelimede küçük i → İ ; tamamı büyük harfse 'i' bulunmaz
 t=t.split(' ').map(w=>{const up=(w.match(/[A-ZÇĞİÖŞÜ]/g)||[]).length,lo=(w.match(/[a-zçğıöşü]/g)||[]).length;return up>=2&&up>lo?w.replace(/i/g,'İ'):w;}).join(' ');return t;}
function lineMask(m,w,box,lab,keepIds){const [x0,y0,x1,y1]=box,W=x1-x0,H=y1-y0,o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y+y0)*w+(x+x0);if(m[i]&&(!keepIds||keepIds.has(lab[i])))o[y*W+x]=1;}return {m:o,w:W,h:H};}
function renderText(createCanvas,font,text,W,H){ // metni W×H kutuya mürekkep sınırlarıyla oturtur
 const big=200,c=createCanvas(Math.ceil(big*Math.max(1,text.length)*.9+40),Math.ceil(big*1.8)),g=c.getContext('2d');g.font=`${big}px "${font.family}"`;g.textBaseline='alphabetic';
 const m=g.measureText(text),ax=m.actualBoundingBoxLeft,aw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,ah=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;if(!(aw>0&&ah>0))return null;
 const sx=W/aw,sy=H/ah;return {sx,sy,ax,asc:m.actualBoundingBoxAscent,draw:(gg,X,Y,scaleX,scaleY)=>{gg.save();gg.translate(X,Y);gg.scale(scaleX,scaleY);gg.font=`${big}px "${font.family}"`;gg.textBaseline='alphabetic';gg.fillText(text,ax,m.actualBoundingBoxAscent);gg.restore();}};}
function maskOf(createCanvas,W,H,drawFn){const c=createCanvas(W,H),g=c.getContext('2d');g.fillStyle='#000';drawFn(g);const d=g.getImageData(0,0,W,H).data,o=new Uint8Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4+3]>110?1:0;return o;}
function dil(a,W,H){const o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!a[y*W+x])continue;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H)o[Y*W+X]=1;}}return o;}
// 1 px toleranslı F1 (ince çizgilerde birkaç piksellik kayma cezalandırılmasın)
// yalnız küçük parçalar (nokta, Türkçe işaret) sayılır: harf gövdelerinin birbirine değmesi sayımı bozmasın
function compCount(mk,W,H,minN,maxH){const {comps}=PP._internal.components(mk,W,H);return comps.filter(c=>c.n>=minN&&(c.box[3]-c.box[1])<maxH).length;}
function iou(a,b,W,H){const da=dil(a,W,H),db=dil(b,W,H);let na=0,nb=0,ta=0,tb=0;for(let k=0;k<a.length;k++){if(a[k]){na++;if(db[k])ta++;}if(b[k]){nb++;if(da[k])tb++;}}const p=nb?tb/nb:0,r=na?ta/na:0;return p+r?2*p*r/(p+r):0;}
// ana fonksiyon
// pause (isteğe bağlı, tarayıcı): yazı tipi denemeleri arasında ana iş parçacığını bırakmak için; null dönerse beklenmez. Sonucu değiştirmez.
async function redraw({img,mask,out,palette,drawPalette=null,relaxed=false,surface,opaqueGround,recognize,createCanvas,fonts=FONTS,pause=null}){
 const breathe=async()=>{const w=pause&&pause();if(w)await w;};
 if(!recognize||!createCanvas||!out)return {replaced:0,lines:[]};
 const {w,h}=mask,m=mask.m;let maxLineH=0;const {lab,comps:allComps}=PP._internal.components(m,w,h),lines=PP.glyphLines(m,w,h).filter(l=>l.count>=2&&l.height>=10),report=[];for(const l of lines)maxLineH=Math.max(maxLineH,l.height);
 const [bx0,by0,bx1,by1]=out.box,k=out.w/(bx1-bx0);
 const oc=createCanvas(out.w,out.h),og=oc.getContext('2d'),id=og.createImageData(out.w,out.h);id.data.set(out.data);og.putImageData(id,0,0);let replaced=0;
 const used=[],done=new Set(),ALLF=fonts;let domW=null;const run=async(lineList,fonts,needMin,dry)=>{
 const Q=[...lineList];for(let qi=0;qi<Q.length;qi++){const line=Q[qi];
  const r=recTensor(img,line.box);let rec;try{rec=await recognize(r.tensor,r.width);}catch{continue;}if(!rec)continue;
  const chars=ctcDecode(rec.probs,rec.T,rec.C,rec.keys);if(chars.length<2)continue;const conf=chars.reduce((a,c)=>a+c.p,0)/chars.length;
  if(chars.some(c=>/[^ -ɏ]/.test(c.ch.normalize('NFKC')))){report.push({skip:'non-latin'});continue;}
  // Aday metinler: Türkçe işaretli (sütun kanıtıyla) ve işaretsiz. Hangisi fotoğraftaki mürekkeple daha iyi örtüşürse o seçilir.
  const plain=t=>t.normalize('NFKC').replace(/[ŞşÇçĞğÖöÜü]/g,c=>({Ş:'S',ş:'s',Ç:'C',ç:'c',Ğ:'G',ğ:'g',Ö:'O',ö:'o',Ü:'U',ü:'u'}[c])).replace(/İ/g,'I');
  // Kelime boşlukları: model bazen boşluğu yutar. Satırdaki sütun boşluklarından kelimeler bulunur, karakterler konumlarına göre ayrılır.
  const cropX0=r.crop[0],cropW=r.crop[2]-r.crop[0],[lx0,ly0,lx1,ly1]=line.box,lh=ly1-ly0;
  // toz: satır bandının dışında (üstte/altta) duran çok küçük parçalar. Nokta, iki nokta, virgül bant içindedir, korunur.
  // İki satıra yayılan (birbirine değen) parçalar: yalnız bu satırın bandındaki kısmı kullanılır
  const bandY0=Math.max(0,Math.floor(ly0-lh*.08)),bandY1=Math.min(h,Math.ceil(ly1+lh*.08)),span=new Map();
  const allC=allComps.map(c=>{const b=c.box;if(b[3]-b[1]<=lh*1.3||b[3]<=ly0||b[1]>=ly1||b[2]<lx0||b[0]>lx1)return c;let X0=1e9,Y0=1e9,X1=-1,Y1=-1,n=0;
   for(let y=Math.max(b[1],bandY0);y<Math.min(b[3],bandY1);y++)for(let x=b[0];x<b[2];x++)if(lab[y*w+x]===c.id){n++;if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y;}
   if(!n)return c;span.set(c.id,true);return {...c,n,box:[X0,Y0,X1+1,Y1+1]};});
  const dustMax=(lh*.045)**2,comps=allC.filter(c=>{if(c.n>dustMax)return true;const cy=(c.box[1]+c.box[3])/2;return cy>=ly0+lh*.1&&cy<=ly1+lh*.02;});
  // Harf kümeleri: satırdaki parçalar x'e göre sıralanır, üst üste binenler (i noktası, iki nokta, Ö noktaları) tek kümede birleşir.
  // Küme sayısı = karakter sayısı ise her karakter kendi kümesine eşlenir; kelime boşlukları kümeler arası boşluklardan kesin bulunur.
  const clusters0=(()=>{const cs=comps.filter(c=>{const b=c.box,bh=b[3]-b[1],ov=Math.min(b[3],ly1)-Math.max(b[1],ly0);if(b[0]<lx0-2||b[2]>lx1+2||c.n<3)return false;
    // satırın kendi harfi (bandla çoğunlukla örtüşen) ya da hemen üstündeki/altındaki küçük işaret; komşu satırın harfleri girmez
    if(ov>=bh*.5)return true;if(!(bh<lh*.45&&b[3]>=ly0-lh*.6&&b[1]<=ly1+lh*.5))return false;
    // başka bir satırın kendi harfi (ör. BONO'nun altındaki BURGER) işaret sayılmaz
    {const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;if(lines.some(L2=>L2!==line&&cx>=L2.box[0]&&cx<=L2.box[2]&&cy>=L2.box[1]&&cy<=L2.box[3]&&(L2.box[3]-L2.box[1])>=bh*.7))return false;}
    // alttaki leke, alt satırın üst işareti (Ü noktası, Ğ şapkası) ise bu satıra katılmaz; üstteki leke üst satırın alt çengeliyse aynı şekilde
    if(b[1]>=ly1-lh*.1&&lines.some(L2=>L2!==line&&L2.box[1]>ly1-lh*.1&&b[3]<=L2.box[1]+(L2.box[3]-L2.box[1])*.3&&b[1]>=L2.box[1]-(L2.box[3]-L2.box[1])*.75))return false;
    return true;}).map(c=>({x0:c.box[0],x1:c.box[2],y0:c.box[1],y1:c.box[3]})).sort((a,b)=>a.x0-b.x0),out=[];
   for(const c of cs){const last=out[out.length-1];if(last){const ov=Math.min(last.x1,c.x1)-Math.max(last.x0,c.x0);const small=q=>q.y1-q.y0<lh*.45&&q.x1-q.x0<lh*.3;const thin=q=>q.x1-q.x0<lh*.2;if(ov>=Math.min(c.x1-c.x0,last.x1-last.x0)*.5||(ov>0&&(small(c)||small(last)))||(ov>-Math.max(2,lh*.02)&&(thin(c)||thin(last))&&c.y1-c.y0>lh*.4&&!last.sm&&!small(c))){last.sm=last.sm&&small(c);last.x0=Math.min(last.x0,c.x0);last.x1=Math.max(last.x1,c.x1);last.y0=Math.min(last.y0,c.y0);last.y1=Math.max(last.y1,c.y1);continue;}}out.push({...c,sm:(c.y1-c.y0<lh*.45&&c.x1-c.x0<lh*.3)});}
   // satırın içinde dikey olarak hiç gövdesi olmayan (yalnız üstte/altta duran) kümeler işarettir: komşu kümeye katılır
   return out.filter(c=>!(c.y1<ly0+lh*.25||c.y0>ly1-lh*.25)&&!((c.x1-c.x0)<lh*.12&&(c.y1-c.y0)<lh*.3&&(c.y1<ly1-lh*.35)));})(); // küçük toz kümeleri sayılmaz (nokta/virgül taban çizgisindedir, kalır)
  // Birbirine değen harfler (küçük/bulanık yazı): kümeler harf sayısından azsa, okumanın verdiği harf konumlarıyla
  // her birleşik küme, harfler arasındaki en ince mürekkep sütunundan bölünür. Her küme en az bir harf almıyorsa bölünmez.
  const clusters=(()=>{const ns=chars.filter(c=>c.ch!==' ');if(ns.length<=clusters0.length||ns.length>clusters0.length*1.4)return clusters0;
   const cx=ns.map(c=>cropX0+c.x*cropW),own=clusters0.map(()=>[]);
   for(let j=0;j<cx.length;j++){let bi=-1,bd=1e9;clusters0.forEach((c,q)=>{const d=cx[j]<c.x0?c.x0-cx[j]:cx[j]>c.x1?cx[j]-c.x1:0;if(d<bd){bd=d;bi=q;}});if(bd>lh*.5)return clusters0;own[bi].push(j);}
   if(own.some(o=>!o.length))return clusters0;if(cx[0]>clusters0[0].x1+lh*.2||cx[cx.length-1]<clusters0[clusters0.length-1].x0-lh*.2)return clusters0;
   // sıra korunmalı (harf konumları kümelerle aynı sırada)
   for(let q=1;q<own.length;q++)if(own[q][0]<own[q-1][own[q-1].length-1])return clusters0;
   const colInk=(x,y0,y1)=>{let n=0;for(let y=Math.max(0,y0);y<Math.min(h,y1);y++)n+=m[y*w+x];return n;},out=[];
   clusters0.forEach((c,q)=>{const o=own[q];if(o.length===1){out.push(c);return;}
    const W=c.x1-c.x0,step=W/o.length,cuts=[];let prev=c.x0;
    for(let k=1;k<o.length;k++){const exp=Math.max(prev+step*.5,Math.min(c.x1-step*.5,(cx[o[k-1]]+cx[o[k]])/2*.5+(c.x0+step*k)*.5)),r=Math.max(2,Math.round(step*.35));let bx=Math.round(exp),bv=1e9;
     for(let x=Math.round(exp-r);x<=Math.round(exp+r);x++){if(x<=prev+2||x>=c.x1-2)continue;const v=colInk(x,Math.round(ly0),Math.round(ly1))+Math.abs(x-exp)*.02;if(v<bv){bv=v;bx=x;}}
     cuts.push(bx);prev=bx;}
    const xs=[c.x0,...cuts,c.x1];for(let k=0;k<o.length;k++){const a0=xs[k],a1=xs[k+1];let y0=1e9,y1=-1,x0=1e9,x1=-1;
     for(let y=Math.max(0,c.y0);y<Math.min(h,c.y1);y++)for(let x=a0;x<a1;x++)if(m[y*w+x]){if(y<y0)y0=y;if(y>y1)y1=y;if(x<x0)x0=x;if(x>x1)x1=x;}
     if(y1<0)return;out.push({x0,x1:x1+1,y0,y1:y1+1,split:true});}});
   return out.length===ns.length?out:clusters0;})(),wasSplit=clusters!==clusters0;
  const cgw=[];for(let q=1;q<clusters.length;q++)cgw.push(clusters[q].x0-clusters[q-1].x1);const cgm=cgw.slice().sort((a,b)=>a-b)[cgw.length>>1]||0;
  // Kelime boşlukları: model boşluk verdiyse sayısına güvenilir ve en büyük küme aralıklarına yerleştirilir; vermediyse belirgin büyük aralıklar.
  const ocrSpaces=chars.filter(c=>c.ch===' ').length,order=cgw.map((g,q)=>[g,q]).sort((a,b)=>b[0]-a[0]);
  const spaceSet=new Set(ocrSpaces?order.slice(0,ocrSpaces).map(o=>o[1]+1):order.filter(o=>o[0]>=Math.max(cgm*1.9,lh*.12)).map(o=>o[1]+1));
  const withSpaces=cs0=>{const cs=cs0.filter(c=>c.ch!==' ');if(cs.length!==clusters.length)return null;return cs.map((c,q)=>(spaceSet.has(q)?' ':'')+c.ch).join('');};
  const gaps=[...spaceSet].sort((a,b)=>a-b).map(q=>[clusters[q-1].x1,clusters[q].x0]);
  const marks=(()=>{ // bileşen yöntemi: harfin üstünde/altında ayrı küçük leke
   const small=comps.filter(c=>{const b=c.box;return b[2]-b[0]<lh*.8&&b[3]-b[1]<lh*.45&&b[2]>lx0-lh*.2&&b[0]<lx1+lh*.2&&c.n>=3;});
   const up=small.filter(c=>c.box[3]<=ly0+lh*.2&&c.box[1]>=ly0-lh*.7),dn=small.filter(c=>c.box[1]>=ly1-lh*.2&&c.box[3]<=ly1+lh*.6),step=cropW/Math.max(2,chars.length+1);
   return chars.map(c=>{const cx=cropX0+c.x*cropW,hw=Math.max(lh*.3,step*.55),near=L=>L.some(q=>Math.abs((q.box[0]+q.box[2])/2-cx)<=hw);let ch=c.ch;
    if(TR_ABOVE[ch]&&near(up))ch=TR_ABOVE[ch];else if(TR_BELOW[ch]&&near(dn))ch=TR_BELOW[ch];return {...c,ch};});})();
  const dotless=cs0=>{const cs=cs0.filter(c=>c.ch!==' ');if(cs.length!==clusters.length)return cs0;return cs.map((c,q)=>{if(c.ch!=='i'||!(q>0&&/[a-zçğıöşü]/.test(cs[q-1].ch)))return c;const cl=clusters[q];const n=allComps.filter(o=>o.box[0]>=cl.x0-2&&o.box[2]<=cl.x1+2&&o.box[3]<=cl.y1+1&&o.box[1]>=cl.y0-lh*.3&&o.n>=2).length;return n<=1?{...c,ch:'ı'}:c;});};
  const ws=cs=>{const d=dotless(cs);return withSpaces(d)??d.map(c=>c.ch).join('');};
  if(clusters.length!==chars.filter(c=>c.ch!==' ').length&&!ocrSpaces){const big=order.filter(o=>o[0]>=Math.max(cgm*2.5,lh*.15));if(big.length===1){/* tek belirgin boşluk: yaklaşık konumdan kelimeyi böl */const xg=(clusters[big[0][1]].x1+clusters[big[0][1]+1].x0)/2,frac=(xg-lx0)/(lx1-lx0);chars.splice(Math.max(1,Math.min(chars.length-1,Math.round(frac*chars.length))),0,{ch:' ',p:1,x:0});}}
  const trText=normalize(ws(turkish(chars,line,comps,cropX0,cropW,m,w,h))),trText2=normalize(ws(marks)),text=normalize(plain(ws(chars))),cands=[...new Set([trText,trText2,text])];
  // ekran görüntüsündeki telefon/uygulama düğmesi yazısı (Düzenle, Paylaş, Edit…) logonun parçası değildir: silinir, çizilmez
  if(!dry&&/^(düzenle|duzenle|paylaş|paylas|kaydet|edit|share|save|done|bitti|iptal|cancel|sil|delete)$/i.test(text.replace(/\s+/g,''))){
   const pad=Math.round(lh*.6),X0=Math.max(0,lx0-pad),Y0=Math.max(0,ly0-pad),X1=Math.min(w,lx1+pad),Y1=Math.min(h,ly1+pad);
   og.save();og.beginPath();og.rect((X0-bx0)*k,(Y0-by0)*k,(X1-X0)*k,(Y1-Y0)*k);og.clip();if(opaqueGround){og.fillStyle=`rgb(${surface.map(Math.round)})`;og.fillRect(0,0,out.w,out.h);}else og.clearRect(0,0,out.w,out.h);og.restore();
   replaced++;done.add(line);report.push({text,skip:'ui-button-removed'});continue;}
  // simge (Instagram, telif vb.) yazı sanılmasın: e-posta dışında @ © ® içeren satır yeniden çizilmez
  if(/[@©®]/.test(text)&&!/\S@\S+\.\S/.test(text)){report.push({text,skip:'symbol'});continue;}
  // okunan metin satırın mürekkebini baştan sona kapsamalı (ör. 'www' okunmamışsa satır yeniden çizilmez)
  {const xs=chars.filter(c=>c.ch!==' ').map(c=>cropX0+c.x*cropW),lhh=line.box[3]-line.box[1];if(/^[.,:;]/.test(text)||(xs.length&&(xs[0]-line.box[0]>lhh*1.1||line.box[2]-xs[xs.length-1]>lhh*1.1))){report.push({text,skip:'text-missing'});continue;}}
  if(conf<MIN_CONF||text.replace(/\s/g,'').length<2){report.push({text,conf:+conf.toFixed(2),skip:'low-confidence'});
   // logo simgesi + yazı aynı satırdaysa (simge harf gibi okunup güveni düşürür): satır en geniş boşluktan ikiye bölünüp parçalar ayrı okunur
   if(!line.sub){const [bx0,by0,bx1,by1]=line.box,lhh=by1-by0,col=x=>{let n=0;for(let y=by0;y<by1;y++)n+=m[y*w+x];return n;};let best=null,run=0;
    for(let x=bx0+1;x<bx1-1;x++){if(col(x)===0){run++;}else{if(run>=lhh*.12&&(!best||run>best[1]-best[0]))best=[x-run,x];run=0;}}
    // yalnız bir taraf simge kadar darsa (≤ 1,2 satır boyu) bölünür ve yalnız yazı tarafı okunur; aksi hâlde satırın bir kısmı çizilmiş olurdu
    if(best){const lw=best[0]-bx0,rw=bx1-best[1];if(lw<=lhh*1.2&&rw>lhh*2)Q.push({box:[best[1],by0,bx1,by1],height:lhh,count:2,sub:true,parent:line});else if(rw<=lhh*1.2&&lw>lhh*2)Q.push({box:[bx0,by0,best[0],by1],height:lhh,count:2,sub:true,parent:line});}}
   continue;}
  // satırın mürekkebi: kutu + Türkçe işaret bölgesi
  const [x0,y0,x1,y1]=line.box,hh=y1-y0,ext=[Math.max(0,x0-2),Math.max(0,Math.round(y0-hh*.45)),Math.min(w,x1+2),Math.min(h,Math.round(y1+hh*.35))];
  const ids=new Set(),spanIds=new Set(span.keys());for(const c of comps){if(spanIds.has(c.id))continue;const b=c.box;{const cy=(b[1]+b[3])/2,cx=(b[0]+b[2])/2;if((cy<ly0||cy>ly1)&&lines.some(L2=>L2!==line&&cy>=L2.box[1]&&cy<=L2.box[3]&&cx>=L2.box[0]&&cx<=L2.box[2]))continue;if(b[3]<ly0-lh*.2)continue;} /* komşu satırın parçası (ör. üstteki satırın noktası) bu satıra katılmaz */if(b[0]>=ext[0]-1&&b[2]<=ext[2]+1&&b[1]>=ext[1]-1&&b[3]<=ext[3]+1)ids.add(c.id);}
  const LM=lineMask(m,w,ext,lab,ids);if(spanIds.size)for(let y=Math.max(ext[1],bandY0);y<Math.min(ext[3],bandY1);y++)for(let x=ext[0];x<ext[2];x++){const i=y*w+x;if(m[i]&&spanIds.has(lab[i]))LM.m[(y-ext[1])*LM.w+(x-ext[0])]=1;}let ix0=LM.w,iy0=LM.h,ix1=0,iy1=0;for(let y=0;y<LM.h;y++)for(let x=0;x<LM.w;x++)if(LM.m[y*LM.w+x]){if(x<ix0)ix0=x;if(x>ix1)ix1=x;if(y<iy0)iy0=y;if(y>iy1)iy1=y;}if(ix1<=ix0)continue;
  // iki renkli satır (ör. ince turuncu CAFE + kalın siyah LIFE) tek yazı tipi/renkle çizilemez → dokunulmaz
  {const cn=palette.map(()=>0);let tot=0;for(let y=0;y<LM.h;y+=2)for(let x=0;x<LM.w;x+=2){const ii=y*LM.w+x;if(!LM.m[ii]||x<1||y<1||x>=LM.w-1||y>=LM.h-1||!LM.m[ii-1]||!LM.m[ii+1]||!LM.m[ii-LM.w]||!LM.m[ii+LM.w])continue;const j=((y+ext[1])*img.w+(x+ext[0]))*4;let bi=0,bd=1e9;palette.forEach((p,q)=>{const d=(img.data[j]-p[0])**2+(img.data[j+1]-p[1])**2+(img.data[j+2]-p[2])**2;if(d<bd){bd=d;bi=q;}});cn[bi]++;tot++;}
   const sh=cn.map(v=>v/Math.max(1,tot)).sort((a,b)=>b-a);if(tot>=40&&sh[1]>=.15){report.push({text,skip:'multi-color'});continue;}}
  // rakam/büyük harf satırında harf boyları belirgin farklıysa (ör. küçük 0532 + büyük 634 14 66) satır tek boyda çizilemez
  if(/^[\dA-ZÇĞİÖŞÜ\s.:\/()+-]+$/.test(text)){const hs=clusters0.map(c=>c.y1-c.y0).filter(v=>v>=lh*.5).sort((a,b)=>a-b);const md=hs[hs.length>>1];if(hs.length>=4&&hs.filter(v=>v<md*.82).length>=Math.max(2,hs.length*.25)){report.push({text,skip:'mixed-size'});continue;}}
  const IW=ix1-ix0+1,IH=iy1-iy0+1;let best=null,bestGlyph=null;
  const minN=Math.max(3,Math.round((lh*.07)**2)),targetCC=compCount(LM.m,LM.w,LM.h,minN,lh*.4),ccPen=tm=>Math.abs(compCount(tm,LM.w,LM.h,minN,lh*.4)-targetCC);
  const inkN=LM.m.reduce((a,v)=>a+v,0),inkPen=tm=>{let a=0;for(const v of tm)a+=v;return Math.max(0,Math.abs(Math.log(Math.max(1,a)/Math.max(1,inkN)))-.08)*.5;}; // kalınlık: çizilen mürekkep miktarı fotoğraftakine yakın olmalı
  const nonSpace=chars.filter(c=>c.ch!==' ').length,lineModeOk=clusters.length<=nonSpace+1&&clusters.length>=nonSpace-2;
  // Harf harf yerleştirme (küme sayısı = harf sayısı): her harf fotoğraftaki kendi yerine, ortak taban çizgisi ve yükseklikle çizilir.
  // Harf ve kelime aralıkları fotoğraftakiyle birebir olur; yazı tipi şekli temizdir.
  // Harf eşleşmesi kesinse Türkçe işaretler her harfin fotoğraftaki kendi şeklinden belirlenir (model değil):
  //  büyük harfte ortak üst çizginin belirgin üstüne çıkan mürekkep → Ö Ü İ Ğ; küçük harfte nokta/işaret; S/C'de taban altına inen çengel → Ş Ç
  const geomText=(()=>{if(wasSplit&&/[SCGIOUscgouiı]/.test(text))return null; // bölünmüş harflerde işaret konumu güvenilmez; işaretsiz metinde sorun yok
  let base0=chars.filter(c=>c.ch!==' ').map(c=>plain(c.ch).replace('ı','i'));if(base0.length!==clusters.length)return null;
   {const up=base0.filter(c=>/[A-Z]/.test(c)).length,lo=base0.filter(c=>/[a-z]/.test(c)).length;if(up>=2&&up>lo)base0=base0.map(c=>c==='i'?'I':c);} // büyük harfli satırda i → I
   const med=a=>{const q=a.slice().sort((x,y)=>x-y);return q.length?q[q.length>>1]:null;};
   const capRef=med(clusters.filter((c,q)=>/[A-HJ-NP-RT-Z0-9]/.test(base0[q])).map(c=>c.y0))??med(clusters.map(c=>c.y0)),xRef=med(clusters.filter((c,q)=>/[acemnrsvwxz]/.test(base0[q])).map(c=>c.y0)),baseRef=med(clusters.map(c=>c.y1));
   const inkRect=(x0,y0,x1,y1)=>{let n=0;for(let y=Math.max(0,Math.round(y0));y<Math.min(h,Math.round(y1));y++)for(let x=Math.max(0,Math.round(x0));x<Math.min(w,Math.round(x1));x++)n+=m[y*w+x];return n;};
   // işaret yeterince mürekkep içermeli (toz değil): üstte ≥ (0,07·boy)², altta çengel ≥ (0,08·boy)²
   // ölçek: harf gövdesi (büyük harf yüksekliği ≈ x yüksekliği × 1,4); uzun harfli satırda toplam yükseklik işaret eşiklerini şişirmesin
   const sc=Math.min(lh,capRef!=null&&baseRef-capRef>lh*.3?baseRef-capRef:(xRef!=null?(baseRef-xRef)*1.4:lh));
   const up=(c,ref)=>ref!=null&&c.y0<ref-sc*.12&&inkRect(c.x0,c.y0,c.x1,ref-sc*.06)>=(sc*.07)**2,down=c=>c.y1>baseRef+sc*.1&&inkRect(c.x0+(c.x1-c.x0)*.2,baseRef+sc*.04,c.x1-(c.x1-c.x0)*.2,c.y1+1)>=(sc*.08)**2;
   // Parlama altında soluk kalmış iki nokta: harfin üstünde, sol ve sağ yarıda çevresinden belirgin koyu birer leke (ham görüntüden)
   const faintDots=(c,ref)=>{const y0=Math.max(0,Math.round(ref-lh*.4)),y1=Math.max(0,Math.round(ref-lh*.06)),cw=c.x1-c.x0;if(y1-y0<4||cw<6)return false;
    const L=(x,y)=>{const j=(y*img.w+x)*4;return .299*img.data[j]+.587*img.data[j+1]+.114*img.data[j+2];};
    const half=(xa,xb)=>{const v=[];for(let y=y0;y<y1;y++)for(let x=Math.max(0,Math.round(xa));x<Math.min(w,Math.round(xb));x++)v.push(L(x,y));if(v.length<16)return false;const so=v.slice().sort((a,b)=>a-b),med=so[so.length>>1];
     // koyu leke: en koyu %3'lük kısım ortancadan ≥18 düzey koyu ve en az (0,03·boy)² piksel
     const thr=med-18;let n=0;for(const q of v)if(q<thr)n++;return n>=Math.max(4,(lh*.03)**2)&&n<=v.length*.25;};
    return half(c.x0,c.x0+cw*.5)&&half(c.x0+cw*.5,c.x1);};
   const res=[];const harmonyFront=q=>{for(let j=q-1;j>=0;j--){if(spaceSet.has(j+1)&&j+1<=q)break;const v=res[j];if(/[ÜÖ]/.test(v))return true;if(/[AEIOUİ]/.test(v))return false;}return false;};
   return base0.map((ch,q)=>{const r0=(()=>{const c=clusters[q];
    if(ch==='i'&&base0.filter(x=>/[A-Za-z]/.test(x)).length&&((q>0&&/[A-Z]/.test(base0[q-1]))&&(q+1<base0.length&&/[A-Z]/.test(base0[q+1]))))ch='I';
    if(/[OUGI]/.test(ch)){if(up(c,capRef))return {O:'Ö',U:'Ü',G:'Ğ',I:'İ'}[ch];if(ch==='U'&&capRef!=null&&harmonyFront(q)&&faintDots(c,capRef))return 'Ü';return ch;}
    if(/[SC]/.test(ch))return down(c)?{S:'Ş',C:'Ç'}[ch]:ch;
    if(/[ougs c]/.test(ch)&&ch!==' '){if(/[ou]/.test(ch))return up(c,xRef)?{o:'ö',u:'ü'}[ch]:ch;if(ch==='g')return up(c,xRef)?'ğ':ch;if(/[sc]/.test(ch))return down(c)?{s:'ş',c:'ç'}[ch]:ch;}
    if(ch==='i'){const dot=allComps.some(o=>o.box[0]>=c.x0-2&&o.box[2]<=c.x1+2&&o.box[3]<c.y1-lh*.15&&o.box[1]>=c.y0-lh*.4);return (dot||c.y0<(xRef??c.y0)-lh*.08)?'i':'ı';}
    return ch;})();res.push(r0);return r0;});})();
  // Türkçe işaret belirsizliği: harf eşleşmesi kesin değilse (ya da yazı işaretleri ayırt edemeyecek kadar küçükse),
  // işaret alabilecek harf içeren satır yeniden çizilmez — yanlış yazı, kirli yazıdan kötüdür.
  // Harfler birbirine değdiğinde Türkçe işaretler: harflerin yeri yazı tipi ölçülerinden hesaplanır (kelime kelime, fotoğraftaki
  // kelime sınırlarına oturtularak); her harfin tam üstünde ayrı küçük leke (nokta/şapka) ya da altında çengel aranır.
  // Kanıt belirsizse (eşiğe çok yakınsa) satır için sonuç verilmez → satır yeniden çizilmez.
  // büyük harfli satırda üstte/altta hiç işaret mürekkebi yoksa metinde Türkçe işaret yoktur (okunan metin aynen doğrudur)
  const noMarks=(()=>{const t=text.replace(/[^A-Za-z]/g,'');if(t.length<2||t!==t.toUpperCase())return false;let n=0;const thr=(lh*.04)**2;
   for(const c of allComps){const b=c.box,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;if(cx<lx0||cx>lx1)continue;if(!((b[3]<=ly0+lh*.04&&b[1]>=ly0-lh*.45)||(b[1]>=ly1-lh*.04&&b[3]<=ly1+lh*.4)))continue;
    if(lines.some(L2=>L2!==line&&cy>=L2.box[1]&&cy<=L2.box[3]))continue;n+=c.n;}return n<thr;})();
  const LAY=(()=>{if(geomText||lh<22||(lh>maxLineH*.6&&!(noMarks&&relaxed))||!/[SCGIOUscgouiı]/.test(text))return null;const t=text.replace(/ı/g,'i');const words=t.split(' ').filter(Boolean);if(!words.length)return null;
   const big=200,ff=ALLF.find(f=>f.kind==='sans')||ALLF[0],mc=createCanvas(10,10).getContext('2d');mc.font=`${big}px "${ff.family}"`;
   const C=clusters0;if(C.length<2)return null;
   // fotoğraftaki kelime aralıkları: model boşluk sayısı kadar en büyük küme aralığı
   const g0=[];for(let q=1;q<C.length;q++)g0.push([C[q].x0-C[q-1].x1,q]);g0.sort((a,b)=>b[0]-a[0]);const cutsQ=g0.slice(0,words.length-1).map(v=>v[1]).sort((a,b)=>a-b);
   // kelime sınırları: modelin boşluk konumları (yakında küme aralığı varsa onun ortası); sayı tutmazsa en büyük aralıklar
   const colInkB=x=>{let n=0;for(let y=Math.max(0,Math.round(ly0));y<Math.min(h,Math.round(ly1));y++)n+=m[y*w+x];return n;};
   const sp=chars.filter(c=>c.ch===' '&&c.x>0).map(c=>cropX0+c.x*cropW);let bnds;
   
   if(sp.length===words.length-1){bnds=sp.map(sx=>{let best=null,bg=-1;for(let q=1;q<C.length;q++){const mid=(C[q].x0+C[q-1].x1)/2,d=Math.abs(mid-sx),gw=C[q].x0-C[q-1].x1;if(d<lh*.6&&gw>=1&&gw-d*.05>bg){bg=gw-d*.05;best=mid;}}if(best!=null)return best;let bx=sx,bv=1e9;for(let x=Math.round(sx-lh*.3);x<=Math.round(sx+lh*.3);x++){const v=colInkB(x);if(v<bv){bv=v;bx=x;}}return bx;});}
   else bnds=cutsQ.map(q=>(C[q].x0+C[q-1].x1)/2);
   bnds=[C[0].x0-1,...bnds,C[C.length-1].x1+1];for(let k=1;k<bnds.length;k++)if(bnds[k]<=bnds[k-1])return null;
   const segX=[];for(let k=0;k+1<bnds.length;k++){let a=-1,b=-1;for(let x=Math.max(0,Math.round(bnds[k]));x<Math.min(w,Math.round(bnds[k+1]));x++)if(colInkB(x)){if(a<0)a=x;b=x+1;}if(a<0)return null;segX.push([a,b]);}
   if(segX.length!==words.length)return null;
   {const gs=[];for(let q=1;q<C.length;q++)gs.push(C[q].x0-C[q-1].x1);const gm=gs.slice().sort((a,b)=>a-b)[gs.length>>1]||0,bigN=gs.filter(g=>g>=Math.max(gm*2.2,lh*.15)).length;if(bigN>words.length-1)return null;} // fotoğrafta modelin boşluklarından fazla belirgin boşluk varsa metin eksik
   // her harfin x aralığı
   // harf yerlerini, satırın sütun mürekkep dağılımına en iyi oturan yazı tipiyle ölç
   const photoCol=(a,b)=>{const v=[];for(let x=a;x<b;x++)v.push(colInkB(x));return v;},corr=(p,q)=>{const n=Math.min(p.length,q.length);let mp=0,mq=0;for(let i=0;i<n;i++){mp+=p[i];mq+=q[i];}mp/=n;mq/=n;let sp=0,sq=0,sx=0;for(let i=0;i<n;i++){const a=p[i]-mp,b=q[i]-mq;sx+=a*b;sp+=a*a;sq+=b*b;}return sp&&sq?sx/Math.sqrt(sp*sq):0;};
   const layoutWith=f=>{mc.font=`${big}px "${f.family}"`;const P=[];let score=0,tot=0;words.forEach((wd,k)=>{const xa=segX[k][0],xb=segX[k][1],mw=mc.measureText(wd),L=mw.actualBoundingBoxLeft,Wn=L+mw.actualBoundingBoxRight,sc=(xb-xa)/Math.max(1,Wn);
     for(let j=0;j<wd.length;j++){const a0=mc.measureText(wd.slice(0,j)).width,a1=mc.measureText(wd.slice(0,j+1)).width;P.push({ch:wd[j],w:k,x0:xa+(L+a0)*sc,x1:xa+(L+a1)*sc});}
     if(xb-xa>=4){const H=60,tm=maskOf(createCanvas,xb-xa,H,g=>{g.save();g.font=`${big}px "${f.family}"`;g.textBaseline='alphabetic';g.translate(L*sc,H*.8);g.scale(sc,H*.6/big*1.4);g.fillText(wd,0,0);g.restore();});
      const rc=[];for(let x=0;x<xb-xa;x++){let n=0;for(let y=0;y<H;y++)n+=tm[y*(xb-xa)+x];rc.push(n);}score+=corr(rc,photoCol(xa,xb))*(xb-xa);tot+=xb-xa;}});return {P,score:tot?score/tot:0};};
   let LB=null;for(const f of ALLF.filter(f=>f.kind==='sans')){const r=layoutWith(f);if(!LB||r.score>LB.score)LB=r;}if(!LB)return null;const pos=LB.P;
   const med=a=>{const q=a.slice().sort((x,y)=>x-y);return q.length?q[q.length>>1]:null;};
   const clsOf=c=>{const cx=(c.x0+c.x1)/2,p=pos.filter(o=>o.x1>c.x0&&o.x0<c.x1);return p.map(o=>o.ch).join('');};
   const capRef=med(C.filter(c=>{const s=clsOf(c);return s&&/^[A-HJ-NP-RT-Z0-9bdfhklt]+$/.test(s);}).map(c=>c.y0)),xRef=med(C.filter(c=>{const s=clsOf(c);return s&&/^[aemnrvwxz]+$/.test(s);}).map(c=>c.y0)),baseRef=med(C.filter(c=>{const s=clsOf(c);return s&&/^[A-Za-bd-fh-ik-or-xz0-9]+$/.test(s);}).map(c=>c.y1));
   if(baseRef==null||(capRef==null&&xRef==null))return null;
   const smalls=allComps.filter(c=>{const b=c.box;return b[3]-b[1]<lh*.32&&b[2]-b[0]<lh*.5&&c.n>=Math.max(3,(lh*.04)**2);});
   const inkRect=(x0,y0,x1,y1)=>{let n=0;for(let y=Math.max(0,Math.round(y0));y<Math.min(h,Math.round(y1));y++)for(let x=Math.max(0,Math.round(x0));x<Math.min(w,Math.round(x1));x++)n+=m[y*w+x];return n;};
   let unsure=false;
   const upMark=(o,ref,round=false)=>{if(ref==null)return null;const a2=Math.round(o.x0+(o.x1-o.x0)*.15),b2=Math.round(o.x1-(o.x1-o.x0)*.15);if(b2<=a2)return null;
    const row=y=>{let n=0;for(let x=a2;x<b2;x++)n+=m[y*w+x];return n;};
    // harfin kendi sütununda gövdenin tepesi; üstünde boş satır(lar)dan sonra gelen mürekkep işarettir
    let y=Math.round(baseRef-lh*.15),top=-1;const stop=Math.round(ref-lh*.55);for(;y>stop;y--){if(row(y)===0){top=y+1;break;}}
    if(top>0){let n=0,yy=top-1;while(yy>top-lh*.08&&row(yy)===0)yy--;for(let k=yy;k>Math.max(0,top-lh*.5);k--)n+=row(k);const thr=(lh*.04)**2;
     if(n>=thr)return true;let half=n>=thr*.15;
     // ayrı leke yoksa: gövdenin tepesi beklenen yüksekliğin (x yüksekliği / büyük harf çizgisi) belirgin üstündeyse işaret gövdeye yapışıktır
     const rise=ref-top;if(rise>=lh*.12)return true;if(round&&rise<=lh*.1&&!half)return false; /* o/u/g: noktalı hâl belirgin yüksektir */if(rise>lh*.05||half)return null;return false;}
    // gövde ile işaret birleşik: gövde büyük harf/x yüksekliğinin belirgin üstüne çıkıyorsa işaret var
    const n=inkRect(a2,ref-lh*.42,b2,ref-lh*.09),thr=(lh*.05)**2;if(n>=thr*.5&&n<thr*1.5)return null;return n>=thr;};
   const downMark=o=>{const a=o.x0+(o.x1-o.x0)*.25,b=o.x1-(o.x1-o.x0)*.25,n=inkRect(a,baseRef+lh*.05,b,baseRef+lh*.32),thr=(lh*.05)**2;if(n>=thr*.15&&n<thr*1.5)unsure=true;return n>=thr;};
   const upperLine=words.join('').replace(/[^A-Za-z]/g,'');let mostlyUpper=upperLine&&upperLine.replace(/[^A-Z]/g,'').length>upperLine.length*.6;
   {const hs=C.map(c=>c.y1-c.y0).filter(v=>v>lh*.4).sort((a,b)=>a-b);if(hs.length>=3&&hs[0]>=hs[hs.length-1]*.85)mostlyUpper=true;} // harf boyları eşit: büyük harfli satır
   // belirsiz işaret: kelimedeki önceki ünlüye göre ünlü uyumu (ince ünlüden sonra i/ü, kalından sonra ı/u); önceki ünlü yoksa karar verilmez
   const outC=[];const prevVowel=j=>{for(let k=j-1;k>=0&&pos[k].w===pos[j].w;k--){const v=outC[k];if(/[aeıioöuüAEIİOÖUÜ]/.test(v))return v;}return null;};
   const front=v=>/[eiöüEİÖÜ]/.test(v);
   pos.forEach((o,j)=>{let ch=o.ch;if(noMarks){outC.push(ch==='i'?'I':ch);return;}const prev=pos[j-1]&&pos[j-1].w===o.w?pos[j-1].ch:'',next=pos[j+1]&&pos[j+1].w===o.w?pos[j+1].ch:'';
    if(ch==='i'&&(mostlyUpper||(/[A-Z]/.test(prev)&&/[A-Z]/.test(next))))ch='I';
    const dec=(res,yes,no,harm)=>{if(res===true)return yes;if(res===false)return no;const pv=prevVowel(j);if(harm&&pv){return front(pv)?yes:no;}unsure=true;return no;};
    let r=ch;
    if(/[OUG]/.test(ch))r=dec(upMark(o,capRef,true),{O:'Ö',U:'Ü',G:'Ğ'}[ch],ch,ch==='U');
    else if(ch==='I')r=dec(upMark(o,capRef),'İ','I',true);
    else if(ch==='u')r=dec(upMark(o,xRef,true),'ü','u',true);
    else if(ch==='o')r=dec(upMark(o,xRef,true),'ö','o',false);
    else if(ch==='g')r=dec(upMark(o,xRef,true),'ğ','g',false);
    else if(ch==='i'){let res=upMark(o,xRef);if(res===false&&xRef!=null){const wd=o.x1-o.x0,n=inkRect(o.x0-wd*.4,xRef-lh*.45,o.x1+wd*.4,xRef-lh*.06);if(n>=(lh*.04)**2*.3)res=null;}r=dec(res,'i','ı',true);}
    else if(/[SCsc]/.test(ch))r=downMark(o)?{S:'Ş',C:'Ç',s:'ş',c:'ç'}[ch]:ch;
    outC.push(r);});
   if(mostlyUpper)for(let j=0;j<outC.length;j++){const c=outC[j];outC[j]=c==='i'?'İ':c==='ı'?'I':c.toLocaleUpperCase('tr');}
   if(unsure)return null;let r='',k=0;const outW=[];words.forEach((wd,i)=>{if(i)r+=' ';const ww=outC.slice(k,k+wd.length).join('');outW.push(ww);r+=ww;k+=wd.length;});return {text:r,words:outW,segX,capRef,xRef,baseRef};})(),layoutText=LAY&&LAY.text;
  const eligible=/[SCGIOUscgoui]/.test(plain(text)),markSafe=geomText&&lh>=28;
  const glyphCands=markSafe?[geomText.join('')]:(!eligible&&geomText?[geomText.join('')]:[]);
  if(!markSafe&&eligible){cands.length=0;if(layoutText)cands.push(layoutText);}
  else if(markSafe){const g=geomText.join('');cands.length=0;const sp=[...spaceSet].sort((a,b)=>a-b);let t='',k=0;[...g].forEach((ch,q)=>{if(sp.includes(q))t+=' ';t+=ch;});cands.push(t);}
  for(const cand of glyphCands){const glyphs=[...cand];if(glyphs.length!==clusters.length||glyphs.length<2)continue;
   const big=200,base=(()=>{const b=clusters.map(c=>c.y1).sort((a,b)=>a-b);return b[b.length>>1];})(),capH=(()=>{const hs=clusters.filter((c,q)=>/[A-ZÇĞİÖŞÜ0-9bdfhklt]/.test(glyphs[q])).map(c=>c.y1-c.y0);hs.sort((a,b)=>a-b);return hs.length?hs[hs.length>>1]:lh;})();
   for(const f of fonts){await breathe();const mc=createCanvas(10,10).getContext('2d');mc.font=`${big}px "${f.family}"`;const refH=mc.measureText('H').actualBoundingBoxAscent;if(!(refH>0))continue;const sc=capH/refH;
    const items=glyphs.map((ch,q)=>{const mm2=mc.measureText(ch),cx=(clusters[q].x0+clusters[q].x1)/2,cw2=(mm2.actualBoundingBoxLeft+mm2.actualBoundingBoxRight)*sc;return {ch,cx,cw2,left:mm2.actualBoundingBoxLeft,right:mm2.actualBoundingBoxRight,box:clusters[q]};});
    // genişlik uyumu: harf genişlikleri fotoğraftakine yakın olmalı (yazı tipi seçimini yönlendirir)
    const wr=items.map(it=>Math.log(Math.max(1,it.cw2)/Math.max(1,it.box.x1-it.box.x0)));const wmed=wr.slice().sort((a,b)=>a-b)[wr.length>>1];if(Math.abs(wmed)>.55)continue;const hx=Math.exp(-Math.max(-.4,Math.min(.4,wmed)));
    // Kelime kelime: harf aralığı yazı tipinin kendi aralığı (çift aralığı dahil); kelimenin başı ve sonu fotoğraftakiyle aynı.
    // Fotoğrafta harfler aralıklı dizildiyse (ör. C O F F E E) fark tüm harflere eşit dağıtılır.
    const words=[];{let cur=[];const splitAt=q=>spaceSet.has(q)||cgw[q-1]>=Math.max(cgm*1.8,lh*.1);glyphs.forEach((ch,q)=>{if(q&&splitAt(q)){words.push(cur);cur=[];}cur.push(q);});words.push(cur);}
    const adv=t=>mc.measureText(t).width,place=[],wordSpans=[];
    for(const W of words){const str=W.map(q=>glyphs[q]).join(''),mw=mc.measureText(str),natL=mw.actualBoundingBoxLeft,natW=natL+mw.actualBoundingBoxRight;
     const x0=clusters[W[0]].x0,x1=clusters[W[W.length-1]].x1,span=x1-x0;let wx=hx,tr=0;
     if(W.length>1){tr=(span-natW*sc*wx)/(W.length-1);if(tr<0){tr=0;wx=Math.max(hx*.8,span/Math.max(1,natW*sc));}}else{wx=hx;}
     let pen=0;const o0=W.length>1?x0+natL*sc*wx:(x0+x1)/2-(natW/2-natL)*sc*wx;
     const first=place.length;W.forEach((q,k)=>{if(k)pen+=adv(glyphs[W[k-1]]+glyphs[q])-adv(glyphs[q]);place.push({ch:glyphs[q],x:o0+pen*sc*wx+k*tr,wx});});wordSpans.push({a:first,b:place.length,x0,x1});}
    // kelime aralığı en az yazı tipinin boşluk genişliği kadar; satır fotoğraftaki merkezinde kalır
    const fitPlace=place.map(p=>({...p}));
    if(wordSpans.length>1){const minGap=adv(' ')*sc*hx*.9,starts=[wordSpans[0].x0];for(let i=1;i<wordSpans.length;i++){const P=wordSpans[i-1];starts.push(Math.max(wordSpans[i].x0,starts[i-1]+(P.x1-P.x0)+minGap));}
     const L=wordSpans[wordSpans.length-1],newEnd=starts[starts.length-1]+(L.x1-L.x0),shift=((wordSpans[0].x0+L.x1)-(starts[0]+newEnd))/2;
     wordSpans.forEach((S,i)=>{const d=starts[i]-S.x0+shift;for(let k=S.a;k<S.b;k++)place[k].x+=d;});}
    const drawP=P=>(g,ox,oy,kk)=>{g.save();g.font=`${big}px "${f.family}"`;g.textBaseline='alphabetic';g.textAlign='left';for(const it of P){g.save();g.translate(ox+(it.x-ext[0])*kk,oy+(base-ext[1])*kk);g.scale(sc*it.wx*kk,sc*kk);g.fillText(it.ch,0,0);g.restore();}g.restore();},draw=drawP(place);
    const tm=maskOf(createCanvas,LM.w,LM.h,g=>drawP(fitPlace)(g,0,0,1)),cd=ccPen(tm);const inkR=(()=>{let a=0,b=0;for(let q=0;q<tm.length;q++){a+=tm[q];b+=LM.m[q];}return Math.abs(Math.log(Math.max(1,a)/Math.max(1,b)));})(),scv=iou(tm,LM.m,LM.w,LM.h)-(domW&&f.weight!==domW?.04:0)-Math.max(0,inkR-.08)*.5-Math.max(0,Math.abs(wmed)-.15)*.25-(markSafe?Math.min(.15,cd*.03)+(compCount(tm,LM.w,LM.h,minN,lh*.4)<targetCC-1?.12:0):(cd>1?1:cd*.05)) /* çizimde fotoğraftakinden belirgin az küçük parça: işaret eksik olabilir */,markCount=(cand.match(/[ŞşÇçĞğÖöÜüİ]/g)||[]).length,adj=scv-markCount*.012;
    if(!best||adj>(best.adj??best.s))best={s:scv,adj,f,text:cand,draw,mode:'glyph'};if(!bestGlyph||adj>bestGlyph.adj)bestGlyph={s:scv,adj,f,text:cand,draw,mode:'glyph'};}}
  // kelime bölgeleri (satır kesitinde): her kelime kendi mürekkep aralığına oturtulur → harf/kelime aralığı fotoğraftakiyle aynı
  const segs=[];{let a0=ix0;for(const [g0,g1] of gaps){const s0=g0-ext[0],s1=g1-ext[0];if(s0>a0&&s0<=ix1){segs.push([a0,s0]);a0=s1;}}segs.push([a0,ix1+1]);}
  const segBox=([a,b])=>{let t=LM.h,bt=-1,l=b,rr=a;for(let y=0;y<LM.h;y++)for(let x=a;x<b;x++)if(LM.m[y*LM.w+x]){if(y<t)t=y;if(y>bt)bt=y;if(x<l)l=x;if(x>rr)rr=x;}return bt<0?null:[l,t,rr+1,bt+1];};
  for(const cand of cands){const words=cand.split(' ').filter(Boolean);if(words.length!==segs.length||words.length<2)continue;const boxes=segs.map(segBox);if(boxes.some(b=>!b))continue;
   // satırın ortak üst/alt sınırı (büyük harf yüksekliği tutarlı kalsın)
   for(const f of fonts){await breathe();const parts=[];let ok=true;for(let q=0;q<words.length;q++){const B=boxes[q],R=renderText(createCanvas,f,words[q],B[2]-B[0],B[3]-B[1]);if(!R||Math.abs(Math.log(R.sx/R.sy))>.45){ok=false;break;}parts.push({R,B});}if(!ok)continue;
    const draw=(g,ox,oy,kk)=>{for(const {R,B} of parts)R.draw(g,ox+B[0]*kk,oy+B[1]*kk,R.sx*kk,R.sy*kk);};
    const tm=maskOf(createCanvas,LM.w,LM.h,g=>draw(g,0,0,1)),pen=inkPen(tm)+parts.reduce((a,p)=>a+Math.max(0,Math.abs(Math.log(p.R.sx/p.R.sy))-.2),0)/parts.length*.3,cdw=ccPen(tm),sc=iou(tm,LM.m,LM.w,LM.h)-pen-(cdw>1?1:cdw*.05);
    const markCount=(cand.match(/[ŞşÇçĞğÖöÜüİ]/g)||[]).length,adj=sc-markCount*.012;if(!best||adj>best.adj)best={s:sc,adj,f,text:cand,draw};}}
  // kelime kelime, fotoğraftaki kelime sınırlarına ve taban/büyük harf çizgisine oturtma (harf işaretleri yukarıda kanıtlandı)
  let bestLay=null;if(LAY){for(const f of fonts){await breathe();const mc=createCanvas(10,10).getContext('2d'),big=200;mc.font=`${big}px "${f.family}"`;const H0=mc.measureText('H').actualBoundingBoxAscent,x0h=mc.measureText('x').actualBoundingBoxAscent;if(!(H0>0))continue;
    const sv=LAY.capRef!=null?(LAY.baseRef-LAY.capRef)/H0:(LAY.baseRef-LAY.xRef)/x0h;if(!(sv>0))continue;let pen=0;const parts=[];
    LAY.words.forEach((wd,k)=>{const [xa,xb]=LAY.segX[k],mw=mc.measureText(wd),L=mw.actualBoundingBoxLeft,Wn=L+mw.actualBoundingBoxRight,hx=(xb-xa)/Math.max(1,Wn*sv);pen+=Math.max(0,Math.abs(Math.log(hx))-.15);if(Math.abs(Math.log(hx))>.3)pen+=9;parts.push({wd,xa,L,hx});});
    pen=pen/LAY.words.length*.4;
    // kelime aralığı en az boşluk genişliği; satır merkezde kalır (uyum puanı fotoğraftaki konumlarla hesaplanır)
    const fitParts=parts.map(P=>({...P}));{const hxs=parts.map(P=>P.hx).sort((a,b)=>a-b),minGap=mc.measureText(' ').width*sv*hxs[hxs.length>>1];
     const wW=P=>{const mw=mc.measureText(P.wd);return (mw.actualBoundingBoxLeft+mw.actualBoundingBoxRight)*sv*P.hx;};const st=[parts[0].xa];for(let k=1;k<parts.length;k++)st.push(Math.max(parts[k].xa,st[k-1]+wW(parts[k-1])+minGap));
     const L0=parts[parts.length-1],sh=((parts[0].xa+L0.xa+wW(L0))-(st[0]+st[st.length-1]+wW(L0)))/2;parts.forEach((P,k)=>{P.xa=st[k]+sh;});}
    const drawP=PS=>(g,ox,oy,kk)=>{g.save();g.font=`${big}px "${f.family}"`;g.textBaseline='alphabetic';g.textAlign='left';for(const P of PS){g.save();g.translate(ox+(P.xa+P.L*sv*P.hx-ext[0])*kk,oy+(LAY.baseRef-ext[1])*kk);g.scale(sv*P.hx*kk,sv*kk);g.fillText(P.wd,0,0);g.restore();}g.restore();},draw=drawP(parts);
    const tm=maskOf(createCanvas,LM.w,LM.h,g=>drawP(fitParts)(g,0,0,1)),sc=iou(tm,LM.m,LM.w,LM.h)-pen-inkPen(tm);if(!bestLay||sc>bestLay.s)bestLay={s:sc,adj:sc,f,text:LAY.text,draw,mode:'layout'};}
   if(bestLay&&(!best||bestLay.s>=best.s-.03))best=bestLay;}
  if(lineModeOk)for(const cand of cands)for(const f of fonts){await breathe();const R=renderText(createCanvas,f,cand,IW,IH);if(!R)continue;if(Math.abs(Math.log(R.sx/R.sy))>.7)continue;
   const tm=maskOf(createCanvas,LM.w,LM.h,g=>R.draw(g,ix0,iy0,R.sx,R.sy)),cdl=ccPen(tm);const s=iou(tm,LM.m,LM.w,LM.h)-inkPen(tm)-Math.max(0,Math.abs(Math.log(R.sx/R.sy))-.25)*.3-(cdl>1?1:cdl*.05)-.04;const adj2=s-((cand.match(/[ŞşÇçĞğÖöÜüİ]/g)||[]).length)*.004;if(!best||adj2>(best.adj??best.s))best={s,adj:adj2,f,R,text:cand,draw:(g,ox,oy,kk)=>R.draw(g,ox+ix0*kk,oy+iy0*kk,R.sx*kk,R.sy*kk)};}
  // harf eşleşmesi ve Türkçe işaretler kesinse (metin doğru), yazı tipi benzerliği için eşik biraz daha esnek
  // metin kesinse harf harf yerleştirme tercih edilir (aralıklar fotoğraftakiyle birebir)
  if(geomText&&bestGlyph&&(!best||best.s<MIN_IOU||(bestGlyph.s>=(needMin??.66)&&bestGlyph.s>=best.s-.08)))best=bestGlyph; // metin kesinse harf harf (kelime içi aralık yazı tipinden); belirgin daha kötü değilse
  // kısa kelime (≤3 harf, çoğu zaman markanın kendisi): az kanıt → yalnız çok yüksek örtüşmede yeniden çizilir
  const need=best&&best.mode==='layout'?(relaxed?.48:Math.max(.74,needMin??0)):Math.max((markSafe&&best&&best.mode==='glyph')?(needMin??.66):MIN_IOU,nonSpace<=3?.88:0,wasSplit?.9:0); // bölünmüş harflerde eşleşme daha az kesin
  if(!best||best.s<need){report.push({text,bestFont:best&&best.f.family,conf:+conf.toFixed(2),iou:best?+best.s.toFixed(2):0,skip:'shape-mismatch'});continue;}
  if(dry){used.push({fam:best.f.family.replace(/ (\d+|Regular|SemiBold|Bold|Black)$/,''),wt:best.f.weight,w:lh*(best.s)*(best.mode==='layout'?.5:1)});continue;}
  // renk: satır mürekkebindeki baskın palet rengi
  const cnt=palette.map(()=>0);for(let y=0;y<LM.h;y++)for(let x=0;x<LM.w;x++){if(!LM.m[y*LM.w+x])continue;const j=((y+ext[1])*img.w+(x+ext[0]))*4;let bi=0,bd=1e9;palette.forEach((p,q)=>{const d=(img.data[j]-p[0])**2+(img.data[j+1]-p[1])**2+(img.data[j+2]-p[2])**2;if(d<bd){bd=d;bi=q;}});cnt[bi]++;}
  const col=(drawPalette||palette)[cnt.indexOf(Math.max(...cnt))]||[0,0,0];
  // çıktıda eski satırı sil, yeni yazıyı çiz
  const OX=(ext[0]-bx0)*k,OY=(ext[1]-by0)*k;og.save();og.beginPath();
  for(let y=0;y<LM.h;y++){let s=-1;for(let x=0;x<=LM.w;x++){const on=x<LM.w&&LM.m[y*LM.w+x];if(on&&s<0)s=x;if(!on&&s>=0){og.rect(OX+(s-2.5)*k,OY+(y-2.5)*k,(x-s+5)*k,5*k);s=-1;}}}
  // satırın hemen altında kalan, başka satıra ait olmayan küçük eski mürekkep lekeleri de silinir
  for(const c of allComps){const b=c.box;if(c.n>(lh*.15)**2||b[0]<lx0-2||b[2]>lx1+2)continue;const cy=(b[1]+b[3])/2;if(!(cy>ly1&&cy<ly1+lh*.45))continue;
   if(ids.has(c.id))continue;if(lines.some(L2=>L2!==line&&cy>=L2.box[1]-(L2.box[3]-L2.box[1])*.7&&cy<=L2.box[3]+(L2.box[3]-L2.box[1])*.45))continue;
   og.rect((b[0]-bx0-1.5)*k,(b[1]-by0-1.5)*k,(b[2]-b[0]+3)*k,(b[3]-b[1]+3)*k);}
  og.clip();if(opaqueGround){og.fillStyle=`rgb(${surface.map(Math.round)})`;og.fillRect(0,0,out.w,out.h);}else og.clearRect(0,0,out.w,out.h);og.restore();
  og.fillStyle=`rgb(${col.map(Math.round)})`;best.draw(og,OX,OY,k);
  replaced++;done.add(line);if(line.parent)done.add(line.parent);report.push({text:best.text,mode:best.mode||'line',conf:+conf.toFixed(2),iou:+best.s.toFixed(2),font:best.f.family});}
 };
 // 1) kuru geçiş: her satırın en uygun yazı tipi ailesi; 2) logonun baskın ailesi bulunur; 3) satırlar önce o aileyle çizilir (tutarlı görünüm),
 //    olmayanlar tüm yazı tipleriyle denenir.
 const all=lines.slice(0,12),saveReport=report.length;await run(all,fonts,undefined,true);report.length=saveReport;
 const score=new Map();for(const u of used)score.set(u.fam,(score.get(u.fam)||0)+u.w);const dom=[...score].sort((a,b)=>b[1]-a[1])[0]?.[0];{const ws=new Map();for(const u of used)if(u.fam===dom)ws.set(u.wt,(ws.get(u.wt)||0)+u.w);domW=[...ws].sort((a,b)=>b[1]-a[1])[0]?.[0]??null;} // logonun baskın kalınlığı: farklı kalınlık ancak belirgin daha iyi örtüşürseused.length=0;
 if(dom)await run(all,fonts.filter(f=>f.family.replace(/ (\d+|Regular|SemiBold|Bold|Black)$/,'')===dom),.62);
 const rest=all.filter(l=>!done.has(l));const keep=report.filter(r=>r.font);report.length=0;report.push(...keep);if(rest.length)await run(rest,dom?fonts.filter(f=>f.family.replace(/ (\d+|Regular|SemiBold|Bold|Black)$/,'')===dom):fonts);
 if(replaced){const d=og.getImageData(0,0,out.w,out.h).data;out.data.set(d);}
 return {replaced,lines:report};}
const api=Object.freeze({redraw,FONTS,recTensor,ctcDecode,normalize,turkish});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TextRedraw=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Yerel görsel işleme modeli (~25 MB: ONNX çalışma ortamı + yazı tanıma/yön modelleri + yazı tipleri) indirilmeden önce
   müşteriye sorulur. Hücresel bağlantı veya veri tasarrufu açıksa varsayılan seçenek "Atla"dır.
   Fotoğraftan tasarım hazırlanamazsa tek, tutarlı bir mesaj gösterilir: "Görsel yüklemeden fiyat al" + WhatsApp.
   Web worker yok; görsel hiçbir yere gönderilmez; ad, telefon, dosya adı okunmaz. */
(function (root) {
  'use strict';
  const MODEL_MB = 25;
  const COPY = Object.freeze({
    title: 'Fotoğraftaki yazıları okumak için ek dosya gerekiyor',
    body: 'Yaklaşık 25 MB’lık görsel işleme modeli bu cihaza indirilecek ve yalnız tarayıcınızda çalışacak. Fotoğrafınız hiçbir yere gönderilmez.',
    data: 'Mobil veri veya veri tasarrufu açık görünüyor; atlamanızı öneririz.',
    skipNote: 'Atlarsanız fotoğraf modelsiz, daha basit yöntemle işlenir.',
    download: 'İndir ve devam et',
    skip: 'Atla',
    failTitle: 'Bu fotoğraftan ambalaj tasarımı hazırlanamadı.',
    failBody: 'Görsel yüklemeden fiyat alabilir ya da WhatsApp’tan bize yazabilirsiniz.',
    failQuote: 'Görsel yüklemeden fiyat al',
    failWhatsApp: 'WhatsApp’tan yazın',
    whatsappMessage: 'Merhaba, fotoğrafımdan ambalaj tasarımı hazırlanamadı. Yardım almak istiyorum.'
  });
  // navigator.connection: saveData veya type 'cellular' → varsayılan "Atla".
  function prefersSkip(nav) {
    const c = nav && (nav.connection || nav.mozConnection || nav.webkitConnection);
    return !!c && (c.saveData === true || c.type === 'cellular');
  }
  function defaultChoice(nav) { return prefersSkip(nav) ? 'skip' : 'download'; }
  const api = { MODEL_MB, COPY, prefersSkip, defaultChoice };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const doc = root.document;
  if (!doc) return;
  let decision = null, pending = null, card = null, failure = null, failureFor = null;
  const style = doc.createElement('style');
  style.textContent = 'body.modelConsentOpen #photoBusyBanner{display:none!important}' +
    '#modelConsent{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:1002;width:min(92vw,460px);max-height:80vh;overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.25);background:#fff}' +
    '#modelConsent .modelConsentActions,#photoFailure .photoFailureActions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}' +
    '#modelConsent button,#photoFailure :is(button,a){min-height:44px}' +
    '#photoFailure a{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;border:1px solid #25d366;border-radius:10px;color:#0b5132;background:#e9fbf0;text-decoration:none;font-weight:700}' +
    'body.photoFailureActive #referenceRecovery>h2,body.photoFailureActive #referenceRecovery>p,body.photoFailureActive #designError,body.photoFailureActive #uploadRecoveryText{display:none!important}body.photoFailureActive #status{visibility:hidden}';
  doc.head.append(style);
  function make(tag, id, text, cls) { const n = doc.createElement(tag); if (id) n.id = id; if (text) n.textContent = text; if (cls) n.className = cls; return n; }
  function buildCard(skipFirst) {
    const box = make('div', 'modelConsent', '', 'notice light');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false'); box.setAttribute('aria-labelledby', 'modelConsentTitle');
    const title = make('p', 'modelConsentTitle'); title.append(make('strong', '', COPY.title));
    const body = make('p', '', COPY.body), note = make('p', 'modelConsentData', COPY.data, 'hint');
    note.hidden = !skipFirst;
    const skipNote = make('p', '', COPY.skipNote, 'hint');
    const actions = make('div', '', '', 'modelConsentActions');
    const download = make('button', 'modelConsentDownload', COPY.download, skipFirst ? 'outline' : 'primary');
    const skip = make('button', 'modelConsentSkip', COPY.skip, skipFirst ? 'primary' : 'outline');
    download.type = skip.type = 'button';
    // Varsayılan seçenek önce gelir ve odak alır (Enter onu seçer).
    if (skipFirst) actions.append(skip, download); else actions.append(download, skip);
    box.append(title, body, note, skipNote, actions);
    return { box, download, skip };
  }
  // Karar sayfa oturumu boyunca hatırlanır; aynı anda gelen çağrılar tek soruyu paylaşır.
  function consent() {
    if (decision !== null) return Promise.resolve(decision);
    if (pending) return pending;
    pending = new Promise(resolve => {
      const skipFirst = defaultChoice(root.navigator) === 'skip';
      const ui = buildCard(skipFirst); card = ui.box;
      const finish = value => { decision = value; pending = null; ui.box.remove(); card = null; doc.body.classList.remove('modelConsentOpen'); resolve(value); };
      ui.download.onclick = () => finish(true);
      ui.skip.onclick = () => finish(false);
      ui.box.addEventListener('keydown', e => { if (e.key === 'Escape') finish(false); });
      doc.body.append(ui.box); doc.body.classList.add('modelConsentOpen');
      (skipFirst ? ui.skip : ui.download).focus({ preventScroll: true });
    });
    return pending;
  }
  function startDeclared() {
    clearFailure();
    const reset = doc.getElementById('reset');
    if (reset && typeof reset.onclick === 'function') reset.onclick();
    root.setTimeout(() => {
      const panel = doc.getElementById('personaNoLogo');
      if (!panel) return;
      panel.hidden = false; panel.open = true;
      panel.scrollIntoView?.({ block: 'center' });
      panel.querySelector('summary')?.focus({ preventScroll: true });
    }, 0);
  }
  function buildFailure() {
    const box = make('section', 'photoFailure', '', 'notice light');
    box.setAttribute('role', 'alert'); box.hidden = true;
    const title = make('p'); title.append(make('strong', '', COPY.failTitle));
    const body = make('p', '', COPY.failBody);
    const actions = make('div', '', '', 'photoFailureActions');
    const quote = make('button', 'photoFailureQuote', COPY.failQuote, 'primary'); quote.type = 'button';
    quote.onclick = startDeclared;
    const wa = make('a', 'photoFailureWhatsApp', COPY.failWhatsApp); wa.target = '_blank'; wa.rel = 'noopener noreferrer';
    actions.append(quote, wa); box.append(title, body, actions);
    const anchor = doc.getElementById('referenceRecovery') || doc.querySelector('.workspace') || doc.getElementById('status');
    if (anchor) anchor.before(box); else doc.body.append(box);
    return box;
  }
  function showFailure(file) {
    if (!failure) failure = buildFailure();
    const help = root.HijyenLabContactHelp;
    const wa = failure.querySelector('#photoFailureWhatsApp');
    if (help && typeof help.messageLink === 'function') { wa.href = help.messageLink(COPY.whatsappMessage); wa.hidden = false; } else wa.hidden = true;
    failureFor = file || null; failure.hidden = false; doc.body.classList.add('photoFailureActive');
  }
  function clearFailure() { failureFor = null; if (failure) failure.hidden = true; doc.body.classList.remove('photoFailureActive'); }
  root.HijyenLabModelGate = Object.freeze({ ...api, consent, decided: () => decision, asking: () => !!card, showFailure, clearFailure, failureFor: () => failureFor, failureVisible: () => !!failure && !failure.hidden });
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Ürün/tabela fotoğrafı yerleştirilemediğinde: fotoğraftaki baskılı yüzeyi bulup baskıyı temizleyerek logo olarak önerir.
   Tamamen tarayıcıda çalışır; görsel hiçbir yere gönderilmez. Yön için isteğe bağlı küçük yerel model (PP-OCR yön
   sınıflandırıcısı, ONNX) yalnız gerektiğinde yüklenir; yüklenemezse geometrik kanıt kullanılır.
   Sonuç normal logo yükleme yolundan geçer ve müşteri onayı olmadan teklife giremez. */
(function(root){'use strict';
if(typeof document==='undefined'||!root.ProductPhoto||typeof showDesignIssue!=='function'||typeof routeUploadedFile!=='function'||typeof state==='undefined')return;
const PREFIX='urun-fotografi-',isGenerated=f=>typeof f?.name==='string'&&f.name.startsWith(PREFIX);
const tried=new WeakSet(),claimed=new WeakSet();let running=false,lastError=null,lastResult=null,noteFor=null,modelPromise=null,ortPromise=null,recPromise=null;
const note=document.createElement('p');note.id='productPhotoNote';note.className='hint';note.setAttribute('role','status');note.hidden=true;
(document.querySelector('.simplePrimary')||document.getElementById('status')||document.body).before(note);
// İşlem sürerken ekranın üstünde sabit bilgi şeridi (telefonda "oluşturulamadı" yazısı tek başına görünmesin). İki yol ortak kullanır.
if(!root.HijyenLabPhotoBusy){let count=0;const bar=document.createElement('div');bar.id='photoBusyBanner';bar.setAttribute('role','status');bar.setAttribute('aria-live','polite');bar.hidden=true;
 bar.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:1001;max-width:min(92vw,420px);padding:10px 16px;border-radius:999px;background:#12324f;color:#fff;font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);text-align:center';
 bar.textContent='Fotoğraf işleniyor… Logo ve yazı aranıyor.';document.body.append(bar);
 // işlem sürerken uygulamanın "yerleştirilemedi / oluşturulamadı" uyarıları gizlenir (fotoğraf ve "Görseli değiştir" kalır); iş bitince sonuç ne ise o görünür
 const st=document.createElement('style');st.textContent='body.photoBusy #referenceRecovery>h2,body.photoBusy #referenceRecovery>p{display:none!important}body.photoBusy #status{visibility:hidden}';document.head.append(st);
 root.HijyenLabPhotoBusy=Object.freeze({on(){count++;bar.hidden=false;document.body.classList.add('photoBusy');},off(){count=Math.max(0,count-1);if(!count){bar.hidden=true;document.body.classList.remove('photoBusy');}},active:()=>count>0});}
const busy=root.HijyenLabPhotoBusy;
// F13-1: gerçek adım bilgisi + adımlar arasında ana iş parçacığını bırakma (photo-progress.js yoksa yalnız eski şerit)
const pause=()=>busy.yield?busy.yield():Promise.resolve();
// süre bütçeli bırakma (sık döngüler için): son bırakmadan beri 80 ms'den az çalışıldıysa beklemez (null)
let lastBreath=0;const breathe=()=>{if(!busy.yield||typeof performance==='undefined')return null;const now=performance.now();if(now-lastBreath<80)return null;return busy.yield().then(()=>{lastBreath=performance.now();});};
const step=async(x,label)=>{busy.step?.('photo',x,busy.PHOTO_STEPS,label);await pause();};
// Çerçeve ekranına (package-photo-ui) giden fotoğrafta tahmin ve yazı okuma çalışmaz; müşteri çerçeveyi kendisi seçer.
const currentFile=()=>{const f=typeof lastUploadedFile==='undefined'?null:lastUploadedFile;return root.PackagePhotoUI?.owns?.(f)?null:f;};
function syncFailure(){const gate=root.HijyenLabModelGate;if(!gate?.failureVisible())return;const c=currentFile();if(state.logo||state.photoLayout||!c||c!==gate.failureFor())gate.clearFailure();}
function syncNote(){if(!noteFor)return;const c=currentFile();if((c&&c.name!==noteFor)||state.removed){note.hidden=true;note.textContent='';noteFor=null;}}
function placementFailed(){
 if(state.designProcessing||state.textDesign||state.logoDesign)return false;
 if(state.technicalSheetDetected)return !state.logo; // teknik çizim: sayfa konmaz, içindeki paket tasarımı aranır (yalnız müşteri onayıyla)
 if(typeof isReferencePreview==='function'&&isReferencePreview())return true;
 return !!state.designBlocked&&!state.logo&&!state.photoLayout&&!state.screenSelectionRequired;
}
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=resolve;s.onerror=()=>reject(new Error('script'));document.head.append(s);});}
// Yerel yön modeli: ilk kullanımda yüklenir, sonra önbellekte kalır.
function orientationModel(){
 if(!modelPromise)modelPromise=(async()=>{
  const ort=await runtime();if(!ort)return null;
  const session=await ort.InferenceSession.create(new URL('models/ppocr-mobile-v2-cls.onnx',document.baseURI).href,{executionProviders:['wasm']});
  return async tensors=>{const out=[];for(const t of tensors){await pause();const r=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',t,[1,3,48,192])});out.push(r[session.outputNames[0]].data[0]);}return out;};
 })().catch(error=>{lastError='orientation-model:'+String(error?.message||error);return null;});
 return modelPromise;
}
// ONNX çalışma ortamı (yerel, WebAssembly): yön ve yazı tanıma modelleri ortak kullanır
// Y8: indirmeden (~25 MB) önce müşteriye sorulur (HijyenLabModelGate); "Atla" seçilirse model yüklenmez, geometrik kanıt kullanılır.
function runtime(){
 if(!ortPromise)ortPromise=(async()=>{if(typeof WebAssembly==='undefined')return null;const gate=root.HijyenLabModelGate;if(gate&&!(await gate.consent()))return null;const base='vendor/onnxruntime-web-1.20.1/';if(!root.ort)await loadScript(base+'ort.wasm.min.js');
  const ort=root.ort;if(!ort)return null;ort.env.wasm.wasmPaths=new URL(base,document.baseURI).href;ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;return ort;})().catch(()=>null);
 return ortPromise;
}
// Yazıları temiz yazı tipiyle yeniden çizme: yerel metin tanıma modeli (PP-OCRv3) + paketteki açık lisanslı yazı tipleri.
// İlk kullanımda yüklenir; yüklenemezse yazılar fotoğraftaki temizlenmiş hâliyle kalır (mevcut davranış).
// Metin tanıma modeli (yalnız model; yazı tipleri ayrı ve yalnız gerektiğinde yüklenir — telefonda ilk yük hafif kalır)
function recognizer(){
 if(!recPromise)recPromise=(async()=>{const TR=root.TextRedraw;if(!TR)return null;const ort=await runtime();if(!ort)return null;
  const [session,keysText]=await Promise.all([ort.InferenceSession.create(new URL('models/ppocr-v3-rec.onnx',document.baseURI).href,{executionProviders:['wasm']}),fetch(new URL('models/ppocr-v3-rec-keys.txt',document.baseURI).href).then(r=>{if(!r.ok)throw new Error('keys');return r.text();})]);
  const keys=['blank',...keysText.split('\n'),' '];
  const recognize=async(tensor,width)=>{const r=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',tensor,[1,3,48,width])});const o=r[session.outputNames[0]];return {probs:o.data,T:o.dims[1],C:o.dims[2],keys};};
  // her satır okunmadan önce tarayıcıya bir kare verilir (uzun tek donma yerine kısa parçalar)
  return {recognize:async(tensor,width)=>{await pause();return recognize(tensor,width);},TR};
 })().catch(error=>{lastError='text-model:'+String(error?.message||error);return null;});
 return recPromise;
}
let fontPromise=null;
function redrawFonts(){
 if(!fontPromise)fontPromise=(async()=>{const TR=root.TextRedraw;if(!TR||typeof FontFace==='undefined'||!document.fonts)return [];
  await Promise.all(TR.FONTS.map(f=>new FontFace(f.family,`url(${new URL('assets/fonts/redraw/'+f.file+'.woff2',document.baseURI).href})`).load().then(face=>document.fonts.add(face)).catch(()=>null)));
  return TR.FONTS.filter(f=>document.fonts.check(`20px "${f.family}"`));})().catch(()=>[]);
 return fontPromise;
}
// Yazıları temiz yazı tipiyle yeniden çizme: model hazırsa kullanılır; yazı tipleri ancak yeniden çizme başladığında yüklenir.
async function textRedrawKit(){
 const rk=await recognizer();if(!rk)return null;const TR=rk.TR;
 const createCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 return {recognize:rk.recognize,createCanvas,redrawText:{...TR,redraw:async opts=>{const loaded=await redrawFonts();if(!loaded.length)return {replaced:0,lines:[]};return TR.redraw({...opts,pause:breathe,fonts:opts.fonts?opts.fonts.filter(f=>loaded.includes(f)):loaded});}}};
}
const MISREAD_MIN_SCORE=.2;
// Kamera fotoğrafı yanlışlıkla hazır logo sayılıp sahnenin tamamı ambalaja konduysa (yalnız JPEG/HEIC fotoğraflar)
// Yalnız uygulama fotoğrafın tamamını ham logo olarak koyduysa (native-logo); ışıklı tabela vb. özel yolların sonucuna dokunulmaz
function photoTakenAsLogo(file){const method=state.processingResult?.method||'native-logo';return method==='native-logo'&&!state.designProcessing&&!state.textDesign&&!state.logoDesign&&!!state.logo&&!state.photoLayout&&!state.technicalSheetDetected&&/^image\/(jpeg|heic|heif)$/i.test(file?.type||'')&&!isGenerated(file)&&!(typeof lastUploadedFile!=='undefined'&&isGenerated(lastUploadedFile));}
const AUTO_MIN_PLACE=.6,AUTO_MIN_ASK=.3,GLYPH_MIN_PLACE=.45,GLYPH_MIN_ASK=.2;
// Kararsız sonuç: önizleme + "Bunu kullan / 180° çevir / Kullanma". Müşteri seçmeden ambalaja hiçbir şey konmaz.
const card=document.createElement('div');card.id='productPhotoChoice';card.className='notice light';card.hidden=true;card.setAttribute('role','dialog');card.setAttribute('aria-label','Fotoğraftan ayrılan baskı');
card.innerHTML='<p><strong>Fotoğraftaki baskıyı böyle ayırdık.</strong> Doğru görünüyorsa kullanın.</p><img alt="Fotoğraftan ayrılan baskı önizlemesi" style="display:block;max-width:100%;max-height:220px;margin:8px auto;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/16px 16px"><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button type="button" class="primary" data-act="use">Bunu kullan</button><button type="button" class="outline" data-act="rotate">180° çevir</button><button type="button" class="outline" data-act="no">Kullanma</button></div>';
card.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:1000;width:min(92vw,460px);max-height:80vh;overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.25);background:#fff';document.body.append(card);
function rotate180(c){const r=document.createElement('canvas');r.width=c.width;r.height=c.height;const g=r.getContext('2d');g.translate(c.width,c.height);g.rotate(Math.PI);g.drawImage(c,0,0);return r;}
function ask(canvas){return new Promise(resolve=>{let current=canvas;const img=card.querySelector('img');const show=()=>{img.src=current.toDataURL('image/png');};show();card.hidden=false;
 const done=v=>{card.hidden=true;card.onclick=null;resolve(v);};card.onclick=e=>{const act=e.target?.dataset?.act;if(act==='use')done(current);else if(act==='no')done(null);else if(act==='rotate'){current=rotate180(current);show();}};
 card.scrollIntoView?.({block:'nearest'});});}
function decode(file){if(typeof createImageBitmap==='function')return createImageBitmap(file);return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img);};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('decode'));};img.src=url;});}
// Kararsız sonucu müşteriye sormak için içerikte okunabilir yazı olmalı: duvar, tente, dükkân içi gibi yanlış yüzeyler sorulmaz
function askable(result,sheet){if(sheet||result.method==='local-annotated-print')return true;if((result.glyphFractionRaw??0)<.5)return false;
 const lines=result.textRedraw?.lines;if(!Array.isArray(lines))return true;return lines.some(l=>(l.conf??0)>=.85);}
let waits=new WeakMap();
async function attempt(){
 const file=currentFile();
 const failed=placementFailed(),misread=!failed&&photoTakenAsLogo(file);
 if(running||!file||tried.has(file)||isGenerated(file)||!/^image\/(jpeg|png|webp|heic|heif|bmp|avif)$/i.test(file.type||'')||(!failed&&!misread))return;
 // Önce hızlı tabela yolu: o karar verene kadar bekle (en çok ~15 sn); yerleştirdiyse bu yol hiç çalışmaz
 const SL=root.HijyenLabSignLetteringUI;
 if(SL){const st=SL.state(file),n=waits.get(file)||0;
  if((st==='running'||(st===undefined&&SL.wants(file)))&&n<150){waits.set(file,n+1);setTimeout(attempt,100);return;}
  if(st==='placed')return;}
 const stillValid=()=>failed?placementFailed():photoTakenAsLogo(currentFile());
 tried.add(file);claimed.add(file);running=true;let placed=false,declined=false;busy.on();
 try{
  await step(2,'Baskı yüzeyi aranıyor.');
  const image=await decode(root.HijyenLabOriginalSource?.(file)||file),max=2048,s=Math.min(1,max/Math.max(image.width,image.height)),c=document.createElement('canvas');c.width=Math.round(image.width*s);c.height=Math.round(image.height*s);
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0,c.width,c.height);if(typeof image.close==='function')image.close();
  const same=()=>{const x=currentFile();return !!x&&(x===file||(x.name===file.name&&x.size===file.size));};if(!same()||!stillValid())return;
  // Logo sanılan fotoğraf: içinde belirgin, dikdörtgen, görselden küçük bir baskılı yüzey yoksa dokunma (düz logo dosyaları)
  if(misread){const sf=root.ProductPhoto.findSurface(g.getImageData(0,0,c.width,c.height).data,c.width,c.height).best;if(!sf||sf.score<MISREAD_MIN_SCORE||sf.rectangularity<.8||sf.area>.75)return;}
  await pause();const [classify,kit]=await Promise.all([orientationModel(),textRedrawKit()]);if(!same()||!stillValid())return;
  await step(3,'Baskı düzleştiriliyor.');
  const progress=async stage=>{if(stage==='clean')await step(4,'Yazılar okunuyor ve temizleniyor.');else await pause();};
  const result=await root.ProductPhoto.extract(g.getImageData(0,0,c.width,c.height).data,c.width,c.height,{classify,...(kit||{}),progress});lastResult=result;
  if(!result.ok||!same()||!stillValid())return;
  let out=document.createElement('canvas');out.width=result.image.w;out.height=result.image.h;out.getContext('2d').putImageData(new ImageData(result.image.data,result.image.w,result.image.h),0,0);
  // Güven kademesi: emin → doğrudan; kararsız → müşteriye tek dokunuşla sor; emin değil → hiçbir şey koyma (mevcut davranış)
  // Harf oranı: mürekkebin yazı satırlarına ait kısmı (gösterge, süs, efekt parçalarında düşük)
  const confidence=result.confidence??0,raw=result.glyphFractionRaw??result.glyphFraction??0,glyph=result.glyphFraction??0,sheet=!!state.technicalSheetDetected;
  // Ham oran (temizlik öncesi) düşükse içerik yazı değildir: reddet. Kendiliğinden yerleştirme temizlenmiş logodaki orana bakar.
  if(sheet?(confidence<.9||raw<.1):(confidence<AUTO_MIN_ASK||raw<GLYPH_MIN_ASK))return;
  const auto=!sheet&&confidence>=AUTO_MIN_PLACE&&glyph>=GLYPH_MIN_PLACE;
  if(!auto&&!askable(result,sheet))return;
  if(!auto){const choice=await ask(out);if(!same()||!stillValid())return;if(!choice){declined=true;return;}out=choice;}
  const blob=await new Promise(resolve=>out.toBlob(resolve,'image/png'));if(!blob||!same())return;
  const generated=new File([blob],PREFIX+Date.now().toString(36)+'.png',{type:'image/png'});tried.add(generated);
  await step(5,'Sonuç ambalaja yerleştiriliyor.');if(!same())return;
  root.HijyenLabProductPhoto={source:'local-product-photo-v1',palette:result.palette,surface:result.surface,quarterTurns:result.quarterTurns,orientationSource:result.orientationSource};
  await routeUploadedFile(generated,'logo');placed=true;
  const mine=()=>currentFile()?.name===generated.name;
  for(let i=0;i<80&&!(mine()&&!state.designProcessing&&state.logo);i++)await new Promise(r=>setTimeout(r,100));
  if(mine()){noteFor=generated.name;note.textContent='Fotoğraftaki ürünün baskısı ayrıldı, düzleştirildi ve temizlendi. Yazıları ve logoyu kontrol edip onaylayın; uygun değilse görseli değiştirebilirsiniz.';note.hidden=false;}
 }catch(error){lastError=String(error?.message||error);}
 finally{running=false;busy.off();if(!placed){
   // yerleştirilemedi: tabela yolu yedek olarak denenir (şablon sonucu ya da yerel metin tanıma)
   // Y8: o da yerleştiremezse (indirme ya da işleme hatası dahil) tek mesaj + "Görsel yüklemeden fiyat al" + WhatsApp
   const report=ok=>{if(ok||declined||!failed)return;const c=currentFile();if(c===file&&placementFailed()&&!state.logo)root.HijyenLabModelGate?.showFailure(file);};
   if(SL)SL.fallback(file).then(report,()=>report(false));else report(false);}}
}
const previous=showDesignIssue;showDesignIssue=function(...args){const out=previous.apply(this,args);setTimeout(attempt,0);return out;};
if(typeof refresh==='function'){const previousRefresh=refresh;refresh=function(...args){const out=previousRefresh.apply(this,args);syncNote();syncFailure();const f=currentFile();if(!running&&f&&!tried.has(f)&&!isGenerated(f)&&(placementFailed()||photoTakenAsLogo(f)))setTimeout(attempt,0);return out;};}
const ppWants=f=>!!f&&!tried.has(f)&&!isGenerated(f)&&/^image\/(jpeg|png|webp|heic|heif|bmp|avif)$/i.test(f.type||'')&&(placementFailed()||photoTakenAsLogo(f));
root.HijyenLabProductPhotoUI=Object.freeze({asking:()=>!card.hidden,attempt,recognizer,wants:ppWants,placementFailed,claims:f=>!!f&&claimed.has(f),busy:()=>running,lastError:()=>lastError,lastResult:()=>lastResult&&{ok:lastResult.ok,reason:lastResult.reason,diagnostics:lastResult.diagnostics}});
})(globalThis);
;
/* Fotoğraftaki tabela/yazı harflerinden yerel, yapay zekâsız logo önerisi.
   Dış servis, OCR modeli veya üretilmiş piksel yok: renk grupları + bağlantılı bileşenler + harf şablonu
   eşleştirmesi. Her harf net tanınmazsa sonuç üretmez. Sonuç yalnız bir öneridir; tasarım onayı vermez. */
(function(root){'use strict';
const WEIGHTS=Object.freeze(['Regular','Medium','SemiBold','Bold','ExtraBold','Black']);
const CHARS=Object.freeze([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789','И','Я']);
// Ayrı parçalı Türkçe harfler: gövde + üstte/altta küçük parça
const ABOVE=Object.freeze({U:'Ü',O:'Ö',G:'Ğ',I:'İ'}),BELOW=Object.freeze({C:'Ç',S:'Ş'});
const NW=36,NH=48,MAX_SIDE=1200,MIN_LETTERS=3,MAX_LETTERS=24;
const MIN_SCORE=.45,MIN_WORD_SCORE=.55,MIN_MARGIN=.06,TRACKING=.04;
const family=weight=>'HLSign'+weight;

function hsv(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6;if(h<0)h+=1;}return [h,mx?d/mx:0,mx/255];}
const inkLike=(s,v)=>s>.25&&v>.12&&v<.97;
const hueBin=h=>Math.floor(h*36)%36;
const binNear=(a,b)=>Math.min(Math.abs(a-b),36-Math.abs(a-b))<=1;

// Renk grubunun maskesi (3×3 çoğunluk süzgeciyle tek piksel gürültüsü atılır)
// Renksiz mürekkep (beyaz pano yazısı / siyah yazı): ayrı aday maskeler
const LIGHT='light',DARK='dark',achroma={[LIGHT]:(s,v)=>s<.2&&v>.8,[DARK]:(s,v)=>v<.28};
function maskFor(img,bin){
 const {width:w,height:h,data}=img,raw=new Uint8Array(w*h),out=new Uint8Array(w*h),pred=achroma[bin];
 for(let p=0,i=0;p<w*h;p++,i+=4){const [hh,s,v]=hsv(data[i],data[i+1],data[i+2]);if(data[i+3]>200&&(pred?pred(s,v):(inkLike(s,v)&&binNear(hueBin(hh),bin))))raw[p]=1;}
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)n+=raw[(y+dy)*w+x+dx];out[y*w+x]=n>=5?1:0;}
 out.raw=raw;return out;
}
// 4-komşu bağlantılı bileşenler; pikseller tek dizide tutulur
function components(mask,w,h){
 const label=new Int32Array(w*h),list=new Int32Array(w*h),stack=new Int32Array(w*h),comps=[];let pos=0,id=0;
 for(let p=0;p<w*h;p++){if(!mask[p]||label[p])continue;id++;let sp=0;stack[sp++]=p;label[p]=id;const start=pos;let x0=w,y0=h,x1=-1,y1=-1;
  while(sp){const q=stack[--sp];list[pos++]=q;const x=q%w,y=(q-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
   if(x>0&&mask[q-1]&&!label[q-1]){label[q-1]=id;stack[sp++]=q-1;}if(x<w-1&&mask[q+1]&&!label[q+1]){label[q+1]=id;stack[sp++]=q+1;}
   if(y>0&&mask[q-w]&&!label[q-w]){label[q-w]=id;stack[sp++]=q-w;}if(y<h-1&&mask[q+w]&&!label[q+w]){label[q+w]=id;stack[sp++]=q+w;}}
  comps.push({n:pos-start,start,end:pos,x0,y0,x1,y1});}
 return {comps,list};
}
// Yan yana, benzer boyda, harf benzeri bileşen dizisi
const letterLike=c=>{const ch=c.y1-c.y0,cw=c.x1-c.x0+1,fill=c.n/(cw*(ch+1)),asp=cw/(ch+1);return (fill<.75&&asp>.15&&asp<1.6)||(fill>=.6&&asp>=.06&&asp<=.3);};
// Komşudan komşuya zincir: eğik satırda da uçtaki harfler kaybolmaz
// Tekrar eden şerit (tente, panjur, korkuluk, ızgara): eşit genişlikte, eşit aralıklı, dolu çubuklar — harf dizisi değildir.
// Harflerin genişlikleri ve doluluğu farklıdır (I dar, M geniş; O içi boş).
function isStripe(row){if(row.length<5)return false;const cv=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return m?Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/a.length)/m:0;};
 const ws=row.map(c=>c.x1-c.x0+1),gs=row.slice(1).map((c,i)=>c.x0-row[i].x1),fill=row.map(c=>c.n/((c.x1-c.x0+1)*(c.y1-c.y0+1)));
 const mf=fill.reduce((a,b)=>a+b,0)/fill.length,asp=row.reduce((a,c)=>a+(c.x1-c.x0+1)/(c.y1-c.y0+1),0)/row.length;
 // şerit: neredeyse tamamen dolu (≥%80), eşit genişlikte dar çubuklar; harflerde doluluk düşük, genişlik farklıdır
 return (cv(ws)<.2&&mf>.8&&asp<.6)||row.length>MAX_LETTERS;} // aralıklar önündeki direk vb. yüzünden düzensiz olabilir; ölçüt değildir
// Komşudan komşuya zincir: eğik satırda da uçtaki harfler kaybolmaz. Tüm aday zincirler döner (uzundan kısaya), şeritler atılır.
function glyphRows(comps,w,h){
 const minArea=Math.max(40,w*h*.00004),cands=comps.filter(c=>c.n>=minArea&&c.y1-c.y0>=10&&letterLike(c)).sort((a,b)=>a.x0-b.x0),chains=[];
 for(let i=0;i<cands.length;i++){const chain=[cands[i]];let last=cands[i];
  for(let j=i+1;j<cands.length;j++){const c=cands[j],lh=last.y1-last.y0+1,ch=c.y1-c.y0+1,heights=chain.map(d=>d.y1-d.y0+1).sort((a,b)=>a-b),mh=heights[Math.floor(heights.length/2)],gap=c.x0-last.x1;
   if(gap>4.5*mh)break;
   if(ch>.65*mh&&ch<1.5*mh&&Math.abs((c.y0+c.y1)/2-(last.y0+last.y1)/2)<.45*lh&&gap>-.15*lh){chain.push(c);last=c;}}
  if(chain.length<MIN_LETTERS)continue;
  // üst üste binen (ör. harf içindeki parça) bileşenleri at
  const row=chain.filter((c,k)=>!chain.some((d,j)=>j!==k&&d.n>c.n&&c.x0>=d.x0&&c.x1<=d.x1));if(row.length>=MIN_LETTERS&&!isStripe(row))chains.push(row);}
 chains.sort((a,b)=>b.length-a.length);
 // başka bir zincirin alt kümesi olan zincirler atılır
 return chains.filter((c,i)=>!chains.some((d,j)=>j<i&&c.every(x=>d.includes(x))));
}
function glyphRow(comps,w,h){return glyphRows(comps,w,h)[0]||[];}
// Aday harf satırları: renk gruplarından ve renksiz (beyaz/siyah) mürekkepten; her aday ayrı doğrulanır, sonuç sırayla tanımaya girer
function findRows(img,limit=8){
 const {width:w,height:h,data}=img,counts=new Array(36).fill(0);
 for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4,[hh,s,v]=hsv(data[i],data[i+1],data[i+2]);if(inkLike(s,v))counts[hueBin(hh)]++;}
 const bins=[...counts.map((n,b)=>[n,b]).filter(([n])=>n>0).sort((a,b)=>b[0]-a[0]).slice(0,6).map(([,b])=>b),LIGHT,DARK],out=[];
 for(const bin of bins){const mask=maskFor(img,bin),{comps,list}=components(mask,w,h);
  for(const row0 of glyphRows(comps,w,h).slice(0,3)){const cand={bin,mask,row:row0,list,comps,rawLen:row0.length};
   const meanColor=c=>{let r=0,g=0,b=0,n=0;for(let k=c.start;k<c.end;k+=Math.max(1,Math.floor((c.end-c.start)/400))){const i=list[k]*4;r+=data[i];g+=data[i+1];b+=data[i+2];n++;}return [r/n,g/n,b/n];};
   const cols=cand.row.map(meanColor),med=[0,1,2].map(k=>{const a=cols.map(c=>c[k]).sort((x,y)=>x-y);return a[Math.floor(a.length/2)];});
   cand.row=cand.row.filter((c,i)=>Math.hypot(cols[i][0]-med[0],cols[i][1]-med[1],cols[i][2]-med[2])<=45);cand.ink=med;cand.meanColor=meanColor;
   if(cand.row.length<MIN_LETTERS||cand.row.length>MAX_LETTERS||isStripe(cand.row))continue;
   {const row=cand.row,hs=row.map(c=>c.y1-c.y0+1).sort((a,b)=>a-b),mh=hs[Math.floor(hs.length/2)],ns=row.map(c=>c.n).sort((a,b)=>a-b),mn=ns[Math.floor(ns.length/2)];
    const x0=row[0].x0-4.5*mh,x1=row[row.length-1].x1+4.5*mh,lineY=x=>{const a=row[0],b=row[row.length-1],ya=(a.y0+a.y1)/2,yb=(b.y0+b.y1)/2;return b.x0===a.x0?ya:ya+(yb-ya)*(x-(a.x0+a.x1)/2)/(((b.x0+b.x1)/2)-((a.x0+a.x1)/2)||1);};
    const leftover=comps.some(c=>{if(row.includes(c))return false;const ch=c.y1-c.y0+1,cx=(c.x0+c.x1)/2;if(c.n<.35*mn||ch<.6*mh||ch>1.5*mh||cx<x0||cx>x1)return false;if(Math.abs((c.y0+c.y1)/2-lineY(cx))>.5*mh)return false;if(row.some(d=>c.x0>=d.x0&&c.x1<=d.x1))return false;const col=meanColor(c);return Math.hypot(col[0]-cand.ink[0],col[1]-cand.ink[1],col[2]-cand.ink[2])<=45;});
    if(leftover)continue;}
   out.push({ok:true,...cand,achromatic:!!achroma[bin]});}}
 // sıra: renkli adaylar uzunluğa göre (önceki davranış), sonra renksiz adaylar; aynı bölgeyi kaplayan tekrar adaylar atılır
 out.sort((a,b)=>(a.achromatic-b.achromatic)||(b.rawLen-a.rawLen));
 const box=c=>[Math.min(...c.row.map(r=>r.x0)),Math.min(...c.row.map(r=>r.y0)),Math.max(...c.row.map(r=>r.x1)),Math.max(...c.row.map(r=>r.y1))],keep=[];
 for(const c of out){const b=box(c);if(keep.some(k=>{const q=box(k),ix=Math.min(b[2],q[2])-Math.max(b[0],q[0]),iy=Math.min(b[3],q[3])-Math.max(b[1],q[1]);return ix>0&&iy>0&&ix*iy>.3*Math.min((b[2]-b[0])*(b[3]-b[1]),(q[2]-q[0])*(q[3]-q[1]));}))continue;keep.push(c);}
 return keep.slice(0,limit);
}
function findRow(img){return findRows(img,1)[0]||{ok:false,reason:'no-letter-row'};}
// Kazanan satır dışındaki belirgin yazı satırları (ambalaj/kartvizitte adres, telefon vb.): varsa tek satırlık logo yetmez, tüm baskı ayrılmalı
function otherRows(cands,found){const mh=r=>{const hs=r.row.map(c=>c.y1-c.y0+1).sort((a,b)=>a-b);return hs[hs.length>>1];},H=mh(found),bx=r=>[Math.min(...r.row.map(c=>c.x0)),Math.min(...r.row.map(c=>c.y0)),Math.max(...r.row.map(c=>c.x1)),Math.max(...r.row.map(c=>c.y1))],B=bx(found);
 return cands.filter(r=>{if(r===found||r.row.length<MIN_LETTERS)return false;const q=bx(r),ix=Math.min(B[2],q[2])-Math.max(B[0],q[0]),iy=Math.min(B[3],q[3])-Math.max(B[1],q[1]);if(ix>0&&iy>0)return false;return mh(r)>=H*.2;}).length;}

function canvasOf(make,w,h){const c=make(Math.max(1,Math.ceil(w)),Math.max(1,Math.ceil(h)));return c;}
function alphaBox(ctx,w,h,threshold=110){const d=ctx.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>threshold){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}return x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};}
// Diğer harflerden belirgin uzun bileşen: taşan kısım taban çizgisinin altında/üstündeyse gövdeyi ayır
function splitAttached(found,w){
 const row=found.row,hs=row.map(c=>c.y1-c.y0+1).sort((a,b)=>a-b),mh=hs[Math.floor(hs.length/2)];
 const tops=row.map(c=>c.y0).sort((a,b)=>a-b),bots=row.map(c=>c.y1).sort((a,b)=>a-b),top=tops[Math.floor(tops.length/2)],bot=bots[Math.floor(bots.length/2)];
 return row.map(c=>{const h=c.y1-c.y0+1;if(h<=1.15*mh)return {comp:c,list:found.list,mark:null};
  const below=c.y1>bot+.1*mh&&c.y0>=top-.1*mh,above=c.y0<top-.1*mh&&c.y1<=bot+.1*mh;if(!below&&!above)return {comp:c,list:found.list,mark:null};
  const yMin=below?c.y0:Math.max(c.y0,top-Math.round(.02*mh)),yMax=below?Math.min(c.y1,bot+Math.round(.02*mh)):c.y1,pick=[];
  for(let k=c.start;k<c.end;k++){const q=found.list[k],y=(q-q%w)/w;if(y>=yMin&&y<=yMax)pick.push(q);}
  const list=Int32Array.from(pick);let x0=Infinity,x1=-1;for(const q of pick){const x=q%w;if(x<x0)x0=x;if(x>x1)x1=x;}
  return {comp:{n:pick.length,start:0,end:pick.length,x0,y0:yMin,x1,y1:yMax},list,mark:below?'below':'above'};});
}
// Harfi dikleştir: en dar yüksekliği veren küçük dönüş açısı
function uprightGlyph(c,list,w,make){
 const pts=[];for(let k=c.start;k<c.end;k+=Math.max(1,Math.floor((c.end-c.start)/1500)))pts.push(list[k]);
 let best={h:Infinity,a:0};
 for(let d=-8;d<=8;d+=.5){const a=d*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a);let mn=Infinity,mx=-Infinity;for(const q of pts){const x=q%w,y=(q-x)/w,yy=x*sn+y*cs;if(yy<mn)mn=yy;if(yy>mx)mx=yy;}if(mx-mn<best.h-1e-9)best={h:mx-mn,a};}
 const gw=c.x1-c.x0+1,gh=c.y1-c.y0+1,src=canvasOf(make,gw,gh),sctx=src.getContext('2d'),id=sctx.createImageData(gw,gh);
 const bm=new Uint8Array(gw*gh);for(let k=c.start;k<c.end;k++){const q=list[k];bm[((q-q%w)/w-c.y0)*gw+(q%w-c.x0)]=1;}
 // gürültüden kalan 1–2 piksellik boşlukları doldur (sahte "delik" oluşmasın)
 for(let pass=0;pass<2;pass++){const add=[];for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){if(bm[y*gw+x])continue;let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)n+=bm[(y+dy)*gw+x+dx];if(n>=5)add.push(y*gw+x);}for(const p of add)bm[p]=1;}
 for(let p=0;p<gw*gh;p++)if(bm[p]){const i=p*4;id.data[i]=id.data[i+1]=id.data[i+2]=255;id.data[i+3]=255;}
 sctx.putImageData(id,0,0);
 const pad=Math.ceil(Math.max(gw,gh)*.3),big=canvasOf(make,gw+2*pad,gh+2*pad),b=big.getContext('2d');
 b.translate(big.width/2,big.height/2);b.rotate(best.a);b.drawImage(src,-gw/2,-gh/2);
 const box=alphaBox(b,big.width,big.height);if(!box)return null;
 const out=canvasOf(make,box.w,box.h);out.getContext('2d').drawImage(big,box.x,box.y,box.w,box.h,0,0,box.w,box.h);return out;
}
function normalized(src,make){const n=canvasOf(make,NW,NH),x=n.getContext('2d');x.drawImage(src,0,0,src.width,src.height,0,0,NW,NH);const d=x.getImageData(0,0,NW,NH).data,m=new Uint8Array(NW*NH);for(let p=0;p<NW*NH;p++)m[p]=d[p*4+3]>110?1:0;return {mask:m,aspect:src.width/src.height,dist:distance(m),holes:holes(m),symmetry:symmetry(m)};}
function distance(m){const INF=1e9,d=new Float32Array(NW*NH);for(let p=0;p<d.length;p++)d[p]=m[p]?0:INF;
 for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const p=y*NW+x;if(x)d[p]=Math.min(d[p],d[p-1]+1);if(y)d[p]=Math.min(d[p],d[p-NW]+1);if(x&&y)d[p]=Math.min(d[p],d[p-NW-1]+1.4);if(x<NW-1&&y)d[p]=Math.min(d[p],d[p-NW+1]+1.4);}
 for(let y=NH-1;y>=0;y--)for(let x=NW-1;x>=0;x--){const p=y*NW+x;if(x<NW-1)d[p]=Math.min(d[p],d[p+1]+1);if(y<NH-1)d[p]=Math.min(d[p],d[p+NW]+1);if(x<NW-1&&y<NH-1)d[p]=Math.min(d[p],d[p+NW+1]+1.4);if(x&&y<NH-1)d[p]=Math.min(d[p],d[p+NW-1]+1.4);}
 return d;}
function holes(m){const W=NW+2,H=NH+2,bg=new Uint8Array(W*H),seen=new Uint8Array(W*H),st=[];for(let y=0;y<NH;y++)for(let x=0;x<NW;x++)bg[(y+1)*W+x+1]=m[y*NW+x]?0:1;for(let x=0;x<W;x++){bg[x]=1;bg[(H-1)*W+x]=1;}for(let y=0;y<H;y++){bg[y*W]=1;bg[y*W+W-1]=1;}
 let count=0;for(let p=0;p<W*H;p++){if(!bg[p]||seen[p])continue;let area=0;st.push(p);seen[p]=1;while(st.length){const q=st.pop();area++;for(const r of [q-1,q+1,q-W,q+W])if(r>=0&&r<W*H&&bg[r]&&!seen[r]){seen[r]=1;st.push(r);}}if(area>=6)count++;}
 return Math.max(0,count-1);}
function chamfer(a,b,da,db){let sa=0,na=0,sb=0,nb=0;for(let p=0;p<a.length;p++){if(a[p]){sa+=db[p];na++;}if(b[p]){sb+=da[p];nb++;}}return na&&nb?(sa/na+sb/nb)/2/NH:1;}
function symmetry(m){const f=new Uint8Array(m.length);for(let y=0;y<NH;y++)for(let x=0;x<NW;x++)f[y*NW+x]=m[y*NW+NW-1-x];return iou(m,f);}
function shapeScore(g,t){return iou(g.mask,t.mask)-.6*Math.abs(g.aspect-t.aspect)-3*chamfer(g.mask,t.mask,g.dist,t.dist)-.4*Math.abs(g.holes-t.holes)-.25*Math.abs(g.symmetry-t.symmetry);}
function iou(a,b){let i=0,u=0;for(let p=0;p<a.length;p++){i+=a[p]&b[p];u+=a[p]|b[p];}return u?i/u:0;}
// Çizgi kalınlığı / harf yüksekliği: satır ve sütunlardaki dolu koşuların ortancası
function strokeRatio(src){
 const w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data,on=(x,y)=>d[(y*w+x)*4+3]>110,runs=[];
 for(let y=Math.floor(h*.15);y<Math.ceil(h*.85);y++){let r=0;for(let x=0;x<w;x++){if(on(x,y))r++;else if(r){runs.push(r);r=0;}}if(r)runs.push(r);}
 for(let x=0;x<w;x++){let r=0;for(let y=0;y<h;y++){if(on(x,y))r++;else if(r){runs.push(r);r=0;}}if(r)runs.push(r);}
 const ok=runs.filter(r=>r<h*.5).sort((a,b)=>a-b);return ok.length?ok[Math.floor(ok.length/2)]/h:0;
}
function renderChar(ch,weight,make,size=200){const c=canvasOf(make,size*1.6,size*1.6),x=c.getContext('2d');x.font=`${size}px "${family(weight)}"`;x.textBaseline='top';x.fillStyle='#fff';x.fillText(ch,size*.2,size*.2);const box=alphaBox(x,c.width,c.height);if(!box)return null;const o=canvasOf(make,box.w,box.h);o.getContext('2d').drawImage(c,box.x,box.y,box.w,box.h,0,0,box.w,box.h);return o;}
const median=a=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.floor(b.length/2)];};

function chooseWeight(glyphs,make){
 const target=median(glyphs.map(strokeRatio));
 const scored=WEIGHTS.map(wt=>({weight:wt,ratio:median([...'HNEU'].map(ch=>{const g=renderChar(ch,wt,make);return g?strokeRatio(g):0;}))}));
 return {target,weight:scored.reduce((a,b)=>Math.abs(b.ratio-target)<Math.abs(a.ratio-target)?b:a).weight,scored};
}
function recognize(glyphs,weight,make){
 const templates=CHARS.map(ch=>{const g=renderChar(ch,weight,make);return g?{ch,...normalized(g,make)}:null;}).filter(Boolean);
 return glyphs.map(g=>{const n=normalized(g,make),s=templates.map(t=>({ch:t.ch,score:shapeScore(n,t)})).sort((a,b)=>b.score-a.score);if(!s.length)return {ch:'?',score:-1,second:'?',margin:0};return {ch:s[0].ch,score:s[0].score,second:s[1]?.ch||'-',margin:s[1]?s[0].score-s[1].score:s[0].score};});
}
// Işık dengesi: harf rengi, harflerin çevresindeki açık ve doygunluğu düşük (panel/zemin) piksellere göre
function balancedColor(img,found){
 const {width:w,data}=img,row=found.row,x0=Math.min(...row.map(c=>c.x0)),x1=Math.max(...row.map(c=>c.x1)),y0=Math.min(...row.map(c=>c.y0)),y1=Math.max(...row.map(c=>c.y1));
 const ink=[[],[],[]],white=[[],[],[]],bright=[];
 for(const c of row)for(let k=c.start;k<c.end;k+=3){const i=found.list[k]*4;ink[0].push(data[i]);ink[1].push(data[i+1]);ink[2].push(data[i+2]);bright.push(Math.max(data[i],data[i+1],data[i+2]));}
 for(let y=y0;y<=y1;y+=2)for(let x=x0;x<=x1;x+=2){const p=y*w+x;if(found.mask[p])continue;const i=p*4,[,s,v]=hsv(data[i],data[i+1],data[i+2]);if(s<.12&&v>.55){white[0].push(data[i]);white[1].push(data[i+1]);white[2].push(data[i+2]);}}
 const q=(a,f)=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(b.length*f))];};
 let rgb;
 if(white[0].length>=20){rgb=[0,1,2].map(k=>Math.min(255,Math.round(q(ink[k],.5)*255/Math.max(1,q(white[k],.75)))));}
 else{const cut=q(bright,.75),sel=[[],[],[]];for(let k=0;k<bright.length;k++)if(bright[k]>=cut){sel[0].push(ink[0][k]);sel[1].push(ink[1][k]);sel[2].push(ink[2][k]);}rgb=[0,1,2].map(k=>q(sel[k],.5));}
 return '#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
}
function addDiacritics(found,letters,parts,w,h,img){
 const raw=found.mask.raw||found.mask,data=img.data;
 // işaret harfle aynı mürekkep renginde olmalı (ör. kahverengi çerçeve turuncu harfin işareti sayılmaz)
 const cols=[[],[],[]];for(const c of found.row)for(let k=c.start;k<c.end;k+=5){const i=found.list[k]*4;cols[0].push(data[i]);cols[1].push(data[i+1]);cols[2].push(data[i+2]);}
 const ink=cols.map(a=>median(a)),sameInk=p=>Math.hypot(data[p*4]-ink[0],data[p*4+1]-ink[1],data[p*4+2]-ink[2])<=60;
 const run=(x,y,limit)=>{let a=x,b=x;while(a>0&&raw[y*w+a-1]&&x-a<limit)a--;while(b<w-1&&raw[y*w+b+1]&&b-x<limit)b++;return b-a+1;};
 const inkIn=(x0,x1,y0,y1,gw)=>{let n=0;for(let y=Math.max(0,Math.round(y0));y<=Math.min(h-1,Math.round(y1));y++)for(let x=Math.max(0,Math.round(x0));x<=Math.min(w-1,Math.round(x1));x++)if(raw[y*w+x]&&sameInk(y*w+x)&&run(x,y,gw*1.2)<=gw*1.05)n++;return n;};
 return letters.map((l,i)=>{const c=parts[i].comp,gh=c.y1-c.y0+1,gw=c.x1-c.x0+1,need=Math.max(3,c.n*.008);
  const above=parts[i].mark==='above'||inkIn(c.x0+gw*.1,c.x1-gw*.1,c.y0-gh*.38,c.y0-gh*.06,gw)>=need;
  const below=parts[i].mark==='below'||inkIn(c.x0+gw*.2,c.x1-gw*.2,c.y1+gh*.08,c.y1+gh*.4,gw)>=need;
  const ch=above&&ABOVE[l.ch]?ABOVE[l.ch]:below&&BELOW[l.ch]?BELOW[l.ch]:l.ch;return {...l,ch};});
}
// Satırda eksik harf: iki harf arasındaki boşlukta aynı mürekkepten belirgin parça varsa (harf bulunamamış) sonuç verilmez
function missingLetter(found,w){const row=found.row,ns=row.map(c=>c.n).sort((a,b)=>a-b),mn=ns[ns.length>>1],hs=row.map(c=>c.y1-c.y0+1).sort((a,b)=>a-b),mh=hs[hs.length>>1];
 // satır dışında kalmış, harf boyunda ayrı bir parça iki harfin arasında duruyorsa (ör. çengeli yüzünden elenen Ç) harf eksiktir
 for(let i=1;i<row.length;i++){const a=row[i-1],b=row[i],y0=Math.min(a.y0,b.y0)-.2*mh,y1=Math.max(a.y1,b.y1)+.4*mh;
  for(const c of found.comps){if(row.includes(c))continue;const ch=c.y1-c.y0+1,cx=(c.x0+c.x1)/2;if(cx<=a.x1||cx>=b.x0||c.y0<y0||c.y1>y1)continue;if(ch>=.5*mh&&ch<=1.7*mh&&c.n>=.25*mn)return true;}
  // parça zemine değip büyük bileşene karıştıysa: harf bandında, tam boy dolu sütunlar (pano arası şerit) dışındaki mürekkep sayılır
  {const m=found.mask,bx0=a.x1+2,bx1=b.x0-2,ty0=Math.round(Math.max(a.y0,b.y0)+.1*mh),ty1=Math.round(Math.min(a.y1,b.y1)-.1*mh),bh=ty1-ty0+1;if(bx1-bx0>=3&&bh>4){let n=0;
   for(let x=bx0;x<=bx1;x++){let col=0;for(let y=ty0;y<=ty1;y++)col+=m[y*w+x]?1:0;if(col<bh*.9)n+=col;}if(n>=mn*.12)return true;}}}
 return false;}
function wordTokens(row){const mh=median(row.map(c=>c.y1-c.y0+1)),gaps=row.slice(1).map((c,i)=>c.x0-row[i].x1),mg=gaps.length?median(gaps):0;let t=0;return row.map((c,i)=>{const g=i?gaps[i-1]:0;if(i&&g>Math.max(1.8*mg,.35*mh))t++;/* kelime boşluğu: olağan harf aralığına göre aykırı büyük aralık */return t;});}
function wordWithSpaces(row,letters){const token=wordTokens(row);let out='';row.forEach((c,i)=>{if(i&&token[i]!==token[i-1])out+=' ';out+=letters[i].ch;});return out;}
function renderWord(word,weight,color,make,size=240){
 const probe=canvasOf(make,10,10).getContext('2d');probe.font=`${size}px "${family(weight)}"`;
 const adv=[...word].map(ch=>probe.measureText(ch).width),total=adv.reduce((a,b)=>a+b,0)+TRACKING*size*(word.length-1);
 const c=canvasOf(make,total+size,size*1.8),x=c.getContext('2d');x.font=`${size}px "${family(weight)}"`;x.textBaseline='top';x.fillStyle=color;let pen=size*.5;
 [...word].forEach((ch,i)=>{x.fillText(ch,pen,size*.3);pen+=adv[i]+TRACKING*size;});
 const box=alphaBox(x,c.width,c.height,8);if(!box)return null;const pad=Math.round(box.h*.25),o=canvasOf(make,box.w+2*pad,box.h+2*pad),oc=o.getContext('2d');oc.drawImage(c,box.x,box.y,box.w,box.h,pad,pad,box.w,box.h);
 // tek mürekkep: kenar yumuşatması yalnız saydamlıkta kalır, renk tamamen aynıdır
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),d=oc.getImageData(0,0,o.width,o.height);for(let p=0;p<d.data.length;p+=4){if(d.data[p+3]){d.data[p]=rgb[0];d.data[p+1]=rgb[1];d.data[p+2]=rgb[2];}}oc.putImageData(d,0,0);return o;
}

// Ana giriş: kaynak (Image/ImageBitmap/Canvas) → {ok,word,weight,color,canvas,letters} ya da {ok:false,reason}
function fromImage(source,{createCanvas}){
 if(typeof createCanvas!=='function')throw new TypeError('createCanvas gerekli');
 const sw=source.width,sh=source.height;if(!(sw>=40&&sh>=40))return {ok:false,reason:'too-small'};
 const k=Math.min(1,MAX_SIDE/Math.max(sw,sh)),w=Math.round(sw*k),h=Math.round(sh*k),c=canvasOf(createCanvas,w,h),ctx=c.getContext('2d');
 ctx.drawImage(source,0,0,w,h);const img=ctx.getImageData(0,0,w,h),cands=findRows(img);if(!cands.length)return {ok:false,reason:'no-letter-row'};
 // adaylar sırayla tanınır; ilk güvenle okunan kullanılır (tente gibi yanlış aday tanımada elenir, gerçek tabela kaybolmaz)
 let last={ok:false,reason:'low-confidence'};
 for(let k=0;k<cands.length;k++){const r=readRow(cands[k],img,w,h,createCanvas,k>0);if(r.ok)return {...r,otherRows:otherRows(findRows(img,24),cands[k])};if(k===0)last=r;}
 return last;
}
function readRow(found,img,w,h,createCanvas,strict=false){
 const parts=splitAttached(found,w),glyphs=parts.map(p=>uprightGlyph(p.comp,p.list,w,createCanvas));if(glyphs.some(g=>!g))return {ok:false,reason:'glyph-failed'};
 const {weight,target}=chooseWeight(glyphs,createCanvas),letters=recognize(glyphs,weight,createCanvas);
 {const PAIRS=[['S','5'],['O','0'],['I','1'],['Z','2'],['B','8'],['G','6'],['T','7'],['A','4']],digit=ch=>/[0-9]/.test(ch);
  const sure=letters.filter(l=>l.margin>=MIN_MARGIN),letterVotes=sure.filter(l=>!digit(l.ch)).length,digitVotes=sure.length-letterVotes;
  // Rakamlarda çengel/nokta olmaz: işaretli parçadan rakam çıktıysa ikiz harf kullanılır (ör. 5 + çengel = Ş)
  letters.forEach((l,i)=>{const pair=PAIRS.find(([,b])=>b===l.ch);if(pair&&parts[i].mark){l.ch=pair[0];l.margin=Math.max(l.margin,MIN_MARGIN);l.context=true;}});
  // Harf kelimesinde tek kalan benzer rakam: sınıflandırıcı ikiz harfi de yakın görmüşse harf seçilir
  const token=wordTokens(found.row);
  letters.forEach((l,i)=>{const pair=PAIRS.find(([a,b])=>l.ch===b&&l.second===a);if(!pair||l.margin>=.2)return;const mates=letters.filter((m,j)=>j!==i&&token[j]===token[i]);if(mates.length>=2&&mates.every(m=>!digit(m.ch))){l.ch=pair[0];l.margin=Math.max(l.margin,MIN_MARGIN);l.context=true;}});
  for(const l of letters){if(l.margin>=MIN_MARGIN)continue;const pair=PAIRS.find(([a,b])=>(l.ch===a&&l.second===b)||(l.ch===b&&l.second===a));if(!pair)continue;
   if(letterVotes>=2&&letterVotes>2*digitVotes){l.ch=pair[0];l.margin=MIN_MARGIN;l.context=true;}else if(digitVotes>=2&&digitVotes>2*letterVotes){l.ch=pair[1];l.margin=MIN_MARGIN;l.context=true;}}}
 // ilk aday dışındakiler için daha sıkı güven (yanlış marka adı üretmektense sonuç vermemek)
 const ms=strict?MIN_MARGIN*2:MIN_MARGIN,ws=strict?MIN_WORD_SCORE+.1:MIN_WORD_SCORE;
 const confident=letters.every(l=>l.score>=MIN_SCORE&&l.margin>=ms)&&letters.reduce((a,l)=>a+l.score,0)/letters.length>=ws;
 if(!confident)return {ok:false,reason:'low-confidence',letters};
 if(missingLetter(found,w))return {ok:false,reason:'missing-letter',letters};
 return finish(found,img,w,h,createCanvas,letters,parts,weight,target);
}
function finish(found,img,w,h,createCanvas,letters,parts,weight,target){
 const word=wordWithSpaces(found.row,addDiacritics(found,letters,parts,w,h,img)),color=balancedColor(img,found),out=renderWord(word,weight,color,createCanvas);
 if(!out)return {ok:false,reason:'render-failed'};
 const rx0=Math.min(...found.row.map(c=>c.x0)),rx1=Math.max(...found.row.map(c=>c.x1)),ry0=Math.min(...found.row.map(c=>c.y0)),ry1=Math.max(...found.row.map(c=>c.y1));
 const coverage=((rx1-rx0+1)*(ry1-ry0+1))/(w*h),seen=new Map();let samples=0;
 for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){if(x>=rx0&&x<=rx1&&y>=ry0&&y<=ry1)continue;const i=(y*w+x)*4,key=(img.data[i]>>5)<<6|(img.data[i+1]>>5)<<3|(img.data[i+2]>>5);seen.set(key,(seen.get(key)||0)+1);samples++;}
 // JPEG sıkıştırma gürültüsü düz bir logoda da onlarca seyrek renk kutusu üretir; sahne fotoğrafını ayıran,
 // örneklerin en az %1'ini taşıyan renk aileleridir (ölçüm: tabela/sahne fotoğrafları 9–13, düz logo JPEG'leri 2–5).
 const sceneColorFamilies=[...seen.values()].filter(n=>n>=samples*.01).length;
 return {ok:true,word,weight,color,strokeRatio:target,letters,canvas:out,coverage,sceneColors:seen.size,sceneColorFamilies,method:'local-sign-lettering-v1'};
}
// İkinci okuyucu (isteğe bağlı): harf şablonları emin olamazsa, satır yerel metin tanıma modeliyle okunur (tarayıcıda; dışarı gönderilmez).
// Okunan harf sayısı satırdaki harf parçası sayısıyla birebir tutmalı ve okuma güveni yüksek olmalı; Türkçe işaretler yine geometriden.
async function fromImageAsync(source,{createCanvas,read=null}){
 const first=fromImage(source,{createCanvas});if(first.ok||!read)return first;
 const sw=source.width,sh=source.height;if(!(sw>=40&&sh>=40))return first;
 const k=Math.min(1,MAX_SIDE/Math.max(sw,sh)),w=Math.round(sw*k),h=Math.round(sh*k),c=canvasOf(createCanvas,w,h),ctx=c.getContext('2d');ctx.drawImage(source,0,0,w,h);
 const img=ctx.getImageData(0,0,w,h),cands=findRows(img);
 for(const found of cands){const parts=splitAttached(found,w);if(parts.length>MAX_LETTERS)continue;
  const x0=Math.min(...found.row.map(r=>r.x0)),x1=Math.max(...found.row.map(r=>r.x1)),y0=Math.min(...found.row.map(r=>r.y0)),y1=Math.max(...found.row.map(r=>r.y1));
  // tabelada harfler geniş aralıklı ve ayrı panolarda olabilir: harfler olağan aralıkla yan yana dizilip okunur (okuma güveni artar)
  const pad=Math.round((y1-y0+1)*.25),gapW=Math.round((y1-y0+1)*.18),ws=parts.map(p=>p.comp.x1-p.comp.x0+1),CW=ws.reduce((a,b)=>a+b,0)+gapW*(parts.length-1)+2*pad,CH=y1-y0+1+2*pad;
  const cc=canvasOf(createCanvas,CW,CH),cx=cc.getContext('2d'),corner=(()=>{const q=parts[0].comp,i=((Math.max(0,q.y0-2))*w+Math.max(0,q.x0-2))*4;return `rgb(${img.data[i]},${img.data[i+1]},${img.data[i+2]})`;})();
  cx.fillStyle=corner;cx.fillRect(0,0,CW,CH);let pen=pad;for(const p of parts){const q=p.comp,bw=q.x1-q.x0+1;cx.drawImage(c,q.x0,y0,bw,y1-y0+1,pen,pad,bw,y1-y0+1);pen+=bw+gapW;}
  const cd=cx.getImageData(0,0,CW,CH);
  let res;try{res=await read({data:cd.data,w:CW,h:CH},[0,0,CW,CH]);}catch{continue;}if(!res||!(res.conf>=.9))continue;
  const plain={'Ş':'S','Ç':'C','Ğ':'G','İ':'I','Ö':'O','Ü':'U','ı':'I'},chars=[...String(res.text||'').normalize('NFKC').toLocaleUpperCase('tr')].map(ch=>plain[ch]||ch).filter(ch=>/[A-Z0-9]/.test(ch));
  if(chars.length!==parts.length)continue;
  if(missingLetter(found,w))continue;
  const glyphs=parts.map(p=>uprightGlyph(p.comp,p.list,w,createCanvas));if(glyphs.some(g=>!g))continue;
  const {weight,target}=chooseWeight(glyphs,createCanvas),letters=chars.map(ch=>({ch,score:1,margin:1,reader:'ocr'}));
  const r=finish(found,img,w,h,createCanvas,letters,parts,weight,target);if(r.ok)return {...r,reader:'ocr',otherRows:otherRows(findRows(img,24),found)};}
 return first;}
async function loadFonts(base='assets/fonts/'){
 if(typeof FontFace!=='function'||typeof document==='undefined'||!document.fonts)return false;
 await Promise.all(WEIGHTS.map(async wt=>{const f=new FontFace(family(wt),`url(${base}inter-${wt}.woff2)`);await f.load();document.fonts.add(f);}));return true;
}
const api=Object.freeze({fromImage,fromImageAsync,loadFonts,family,WEIGHTS,CHARS,_internal:Object.freeze({hsv,findRow,findRows,strokeRatio,recognize,chooseWeight,balancedColor,splitAttached,uprightGlyph,normalized,renderChar,iou,chamfer})});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SignLettering=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Fotoğraf ambalaja yerleştirilemediğinde: fotoğraftaki tabela/yazı harflerinden yerel logo önerisi.
   Tamamen tarayıcıda çalışır; görsel hiçbir yere gönderilmez. Sonuç normal logo yükleme yolundan geçer
   ve müşteri onayı olmadan teklife giremez. Emin olunmazsa mevcut "yerleştirilemedi" davranışı aynen kalır. */
(function(root){'use strict';
if(typeof document==='undefined'||!root.SignLettering||typeof showDesignIssue!=='function'||typeof routeUploadedFile!=='function'||typeof state==='undefined')return;
const tried=new WeakSet();let running=false,fontsReady=null,noteFor=null,lastError=null;
// Müşteriye açıklama: ortak durum satırı sonradan yenilendiği için ayrı, kalıcı not alanı
const note=document.createElement('p');note.id='signLetteringNote';note.className='hint';note.setAttribute('role','status');note.hidden=true;
(document.querySelector('.simplePrimary')||document.getElementById('status')||document.body).before(note);
// Uygulama yüklenen dosyanın kopyasını tutabilir; üretilen dosya benzersiz adıyla tanınır
const PREFIX='fotograftaki-yazi-',isGenerated=file=>typeof file?.name==='string'&&file.name.startsWith(PREFIX);
// İşlem sürerken ekranın üstünde sabit bilgi şeridi (telefonda "oluşturulamadı" yazısı tek başına görünmesin). İki yol ortak kullanır.
if(!root.HijyenLabPhotoBusy){let count=0;const bar=document.createElement('div');bar.id='photoBusyBanner';bar.setAttribute('role','status');bar.setAttribute('aria-live','polite');bar.hidden=true;
 bar.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:1001;max-width:min(92vw,420px);padding:10px 16px;border-radius:999px;background:#12324f;color:#fff;font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);text-align:center';
 bar.textContent='Fotoğraf işleniyor… Logo ve yazı aranıyor.';document.body.append(bar);
 // işlem sürerken uygulamanın "yerleştirilemedi / oluşturulamadı" uyarıları gizlenir (fotoğraf ve "Görseli değiştir" kalır); iş bitince sonuç ne ise o görünür
 const st=document.createElement('style');st.textContent='body.photoBusy #referenceRecovery>h2,body.photoBusy #referenceRecovery>p{display:none!important}body.photoBusy #status{visibility:hidden}';document.head.append(st);
 root.HijyenLabPhotoBusy=Object.freeze({on(){count++;bar.hidden=false;document.body.classList.add('photoBusy');},off(){count=Math.max(0,count-1);if(!count){bar.hidden=true;document.body.classList.remove('photoBusy');}},active:()=>count>0});}
const busy=root.HijyenLabPhotoBusy;
// Çerçeve ekranına (package-photo-ui) giden fotoğrafta tahmin ve yazı okuma çalışmaz; müşteri çerçeveyi kendisi seçer.
const currentFile=()=>{const f=typeof lastUploadedFile==='undefined'?null:lastUploadedFile;return root.PackagePhotoUI?.owns?.(f)?null:f;};
function syncNote(){if(!noteFor)return;const current=currentFile();if((current&&current.name!==noteFor)||state.removed){note.hidden=true;note.textContent='';noteFor=null;}}

// Yalnız mevcut akışın vazgeçtiği durumlar: desteklenmeyen fotoğraf veya ekran görüntüsü
function placementFailed(){
 if(state.designProcessing||state.textDesign||state.logoDesign)return false;
 if(typeof isReferencePreview==='function'&&isReferencePreview())return true; // "Özgün görsel gösteriliyor" — yerleştirilemedi
 return !!state.designBlocked&&!state.logo&&!state.photoLayout&&(!!state.screenSelectionRequired||!!root.ReferenceRecovery?.eligible?.(state));
}
// Kamera fotoğrafı yanlışlıkla hazır logo sayılıp sahnenin tamamı ambalaja kondu mu? (yalnız JPEG/HEIC fotoğraflar)
// Ürün fotoğrafı yoluyla aynı ölçüt: görsel düz çizim olarak tanındıysa (çerçeve/panel kesiti, düz renk önerisi, teknik çizim)
// yalnız JPEG olduğu için sahne sayılmaz; aksi halde düz logo JPEG'lerinde gereksiz 25 MB model sorusu çıkıyordu.
function photoTakenAsLogo(file){
 const method=state.processingResult?.method||'native-logo';
 return method==='native-logo'&&!state.technicalSheetDetected&&!state.designProcessing&&!state.textDesign&&!state.logoDesign&&!!state.logo&&!state.photoLayout&&/^image\/(jpeg|heic|heif)$/i.test(file?.type||'');
}
// Sahne fotoğrafında yazı görüntünün küçük bir kısmıdır ve arka plan çok renklidir; düz zeminli logo dosyasında değildir
// JPEG gürültüsü düz logoda da çok sayıda seyrek renk üretir (ör. otel logosu: 28 renk kutusu, yalnız 2 renk ailesi);
// bu yüzden sahne kararı ayrıca belirgin renk ailesi sayısına bakar (ölçüm: tabela fotoğrafları 9–13, düz logo JPEG'leri 2–5).
const looksLikeScene=result=>result.coverage<.25&&result.sceneColors>=25&&!(result.sceneColorFamilies<7); // ölçüm: fotoğraflar ≥38, düz zeminli logolar ≤15
function decode(file){
 if(typeof createImageBitmap==='function')return createImageBitmap(file);
 return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img);};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('decode'));};img.src=url;});
}
const makeCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};

// Sıra (ürün fotoğrafı yöntemiyle birlikte):
//  1) Bu hızlı yol önce çalışır (harf şablonları, ~1 sn). Fotoğraftaki TEK yazı satırı kesin okunursa hemen yerleşir.
//  2) Başka yazı satırları da varsa (ambalaj, kartvizit) ya da okunamazsa karar ürün fotoğrafı yöntemine bırakılır.
//  3) O yöntem yerleştiremezse bu yol yedek olarak devreye girer: önce şablon sonucu, sonra yerel metin tanıma modeliyle okuma
//     (yalnız tek satırlı tabelada; yarım/yanlış satır üretmemek için).
const states=new WeakMap(),deferred=new WeakMap();
const sameAs=file=>{const c=currentFile();return !!c&&(c===file||(c.name===file.name&&c.size===file.size));};
const wants=file=>!!file&&!isGenerated(file)&&/^image\/(jpeg|png|webp|heic|heif|bmp|gif|avif)$/i.test(file.type||'')&&(placementFailed()||photoTakenAsLogo(file));
const showBusy=on=>{on?busy.on():busy.off();};
async function place(file,result){
 const blob=await new Promise(resolve=>result.canvas.toBlob(resolve,'image/png'));
 if(!blob||!sameAs(file))return false;
 const generated=new File([blob],PREFIX+Date.now().toString(36)+'.png',{type:'image/png'});tried.add(generated);
 root.HijyenLabSignLettering={source:'local-sign-lettering-v1',word:result.word,weight:result.weight,color:result.color,reader:result.reader||'template'};
 await routeUploadedFile(generated,'logo');
 const isMine=()=>currentFile()?.name===generated.name;
 for(let i=0;i<80&&!(isMine()&&!state.designProcessing&&state.logo);i++)await new Promise(r=>setTimeout(r,100));
 if(isMine()){noteFor=generated.name;note.textContent=`Fotoğraftaki yazıdan logo oluşturuldu: ${result.word}. Harfler düz yazı tipiyle yeniden çizildi, renk fotoğraftan alındı. Kontrol edip onaylayın; uygun değilse görseli değiştirebilirsiniz.`;note.hidden=false;}
 return true;
}
async function attempt(){
 const file=currentFile();
 const failed=placementFailed(),misread=!failed&&photoTakenAsLogo(file);
 if(running||!file||tried.has(file)||isGenerated(file)||!/^image\/(jpeg|png|webp|heic|heif|bmp|gif|avif)$/i.test(file.type||'')||(!failed&&!misread))return;
 tried.add(file);running=true;states.set(file,'running');showBusy(true);
 const coordinated=!!root.HijyenLabProductPhotoUI;
 try{
  fontsReady=fontsReady||root.SignLettering.loadFonts().catch(()=>false);
  if(!await fontsReady){states.set(file,'failed');return;}
  // F13-1: şerit "adım 1" olarak boyansın diye ağır şablon okumasından önce bir kare bırakılır
  busy.step?.('photo',1,busy.PHOTO_STEPS,'Logo ve yazı aranıyor.');if(busy.yield)await busy.yield();
  const image=await decode(root.HijyenLabOriginalSource?.(file)||file);
  const still=()=>sameAs(file)&&(failed?placementFailed():photoTakenAsLogo(currentFile()));
  if(!still()){states.set(file,'failed');return;}
  const result=root.SignLettering.fromImage(image,{createCanvas:makeCanvas});
  if(typeof image.close==='function')image.close();
  const sceneOk=r=>!misread||looksLikeScene(r);
  if(result.ok&&sceneOk(result)&&(!coordinated||result.otherRows===0)){
   if(still()&&await place(file,result)){states.set(file,'placed');return;}
   states.set(file,'failed');return;}
  // Hazır logo sanılan JPEG'in yazısı okundu ama çevresi sahne değil (düz logo): yerel model indirme sorusu ve OCR denemesi yapılmaz.
  if(misread&&result.ok&&!looksLikeScene(result)){states.set(file,'failed');return;}
  deferred.set(file,{result:result.ok&&sceneOk(result)?result:null,misread});states.set(file,'deferred');
  // ürün fotoğrafı yolu bu dosya için çalışmayacaksa yedek hemen denenir
  if(!root.HijyenLabProductPhotoUI?.wants?.(file))setTimeout(()=>fallback(file),0);
 }catch(error){lastError=String(error?.message||error);states.set(file,'failed');/* Yerel deneme başarısızsa mevcut hata mesajı ve yollar aynen kalır. */}
 finally{running=false;showBusy(false);}
}
// Ürün fotoğrafı yöntemi yerleştiremediğinde çağrılır
async function fallback(file){
 if(!file||states.get(file)!=='deferred')return false;const d=deferred.get(file);deferred.delete(file);states.set(file,'failed');
 const still=()=>sameAs(file)&&(placementFailed()||photoTakenAsLogo(currentFile()));if(!still())return false;
 let shown=false;
 try{
  if(d?.result){if(await place(file,d.result)){states.set(file,'placed');return true;}return false;}
  const kit=await root.HijyenLabProductPhotoUI?.recognizer?.();if(!kit||!still())return false;
  showBusy(true);shown=true;
  const image=await decode(root.HijyenLabOriginalSource?.(file)||file);
  const read=async(img,box)=>{const r=kit.TR.recTensor(img,box),out=await kit.recognize(r.tensor,r.width);const ch=kit.TR.ctcDecode(out.probs,out.T,out.C,out.keys);if(!ch.length)return null;return {text:ch.map(c=>c.ch).join(''),conf:ch.reduce((a,c)=>a+c.p,0)/ch.length};};
  const r=await root.SignLettering.fromImageAsync(image,{createCanvas:makeCanvas,read});if(typeof image.close==='function')image.close();
  if(r.ok&&r.reader==='ocr'&&r.otherRows===0&&(!d?.misread||looksLikeScene(r))&&still()&&await place(file,r)){states.set(file,'placed');return true;}
 }catch(error){lastError=String(error?.message||error);}
 finally{if(shown)showBusy(false);}
 return false;
}
// Mevcut iki vazgeçme yolu: desteklenmeyen fotoğraf showDesignIssue(), ekran görüntüsü refresh() ile sonlanır
const previous=showDesignIssue;
showDesignIssue=function(...args){const out=previous.apply(this,args);setTimeout(attempt,0);return out;};
if(typeof refresh==='function'){const previousRefresh=refresh;refresh=function(...args){const out=previousRefresh.apply(this,args);syncNote();const f=currentFile();if(!running&&f&&!tried.has(f)&&!isGenerated(f)&&(placementFailed()||photoTakenAsLogo(f)))setTimeout(attempt,0);return out;};}
root.HijyenLabSignLetteringUI=Object.freeze({attempt,fallback,placementFailed,wants,state:f=>f?states.get(f):undefined,busy:()=>running,lastError:()=>lastError});
})(globalThis);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node diagnostic harness. */
/* NONRELEASE DIAGNOSTIC: known failed completeness/glare acceptance.
 * Bounded, hue-coherent colored packet with neutral knockouts.
 * No OCR, brand rules, physical-size inference or generated pixels. */
(function(root){'use strict';
const node=typeof module!=='undefined',E=node?require('./ink-extraction.js'):root.LocalInkExtraction,P=node?require('./photo.js'):root.PhotoReference;
const med=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
function hsv(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;let h=0;if(d)h=hi===r?((g-b)/d+6)%6:hi===g?(b-r)/d+2:(r-g)/d+4;return [h/6*256,hi?d/hi:0,hi/255];}
const gap=(a,b)=>Math.min(Math.abs(a-b),256-Math.abs(a-b));
function line(points){let p=points.slice(),a,b;for(let k=0;k<4;k++){if(p.length<12)return null;const n=p.length,sx=p.reduce((s,q)=>s+q[0],0),sy=p.reduce((s,q)=>s+q[1],0),xx=p.reduce((s,q)=>s+q[0]*q[0],0),xy=p.reduce((s,q)=>s+q[0]*q[1],0);a=(n*xy-sx*sy)/(n*xx-sx*sx);b=(sy-a*sx)/n;const residual=med(p.map(q=>Math.abs(q[1]-a*q[0]-b)));p=p.filter(q=>Math.abs(q[1]-a*q[0]-b)<=Math.max(1.5,residual*3));}return {a,b,residual:med(p.map(q=>Math.abs(q[1]-a*q[0]-b))),support:p.length/points.length};}
function geometry(part,w,h){const [x0,y0,x1,y1]=part.box,bw=x1-x0,bh=y1-y0;if(bw<45||bh<35||bw/bh<.3||bw/bh>4||x0<3||y0<3||x1>w-3||y1>h-3)return null;
 const cols=Array.from({length:w},()=>[]),rows=Array.from({length:h},()=>[]);for(const i of part.pts){cols[i%w].push(Math.floor(i/w));rows[Math.floor(i/w)].push(i%w);}
 const edge=(lists,start,end,span)=>{const lo=[],hi=[];for(let i=Math.ceil(start+(end-start)*.15);i<end-(end-start)*.15;i++){const a=lists[i].sort((a,b)=>a-b);if(a.length<span*.45)continue;lo.push([i,a[0]]);hi.push([i,a[a.length-1]]);}return [line(lo),line(hi)];};
 const [top,bottom]=edge(cols,x0,x1,bh),[left,right]=edge(rows,y0,y1,bw),lines=[top,bottom,left,right];if(lines.some(l=>!l||l.support<.7||l.residual>Math.min(bw,bh)*.025))return null;
 const intersect=(v,u)=>{const x=(v.a*u.b+v.b)/(1-v.a*u.a);return {x,y:u.a*x+u.b};};const quad=[intersect(left,top),intersect(right,top),intersect(right,bottom),intersect(left,bottom)];
 if(quad.some(p=>!Number.isFinite(p.x)||p.x<1||p.x>w-2||p.y<1||p.y>h-2))return null;
 let area=0;for(let i=0;i<4;i++)area+=quad[i].x*quad[(i+1)%4].y-quad[i].y*quad[(i+1)%4].x;area=Math.abs(area)/2;if(area<w*h*.035||area>w*h*.75||part.pts.length/area<.7||part.pts.length/area>1.08)return null;
 return {quad,area,boundaryResidual:Math.max(...lines.map(l=>l.residual))};
}
function detect(data,w,h,trace=()=>{},adaptive=false){if(data.length!==w*h*4)return null;const colors=[],hist=new Uint32Array(32);for(let i=0;i<w*h;i++){if(data[i*4+3]<250)return null;const c=hsv(data[i*4],data[i*4+1],data[i*4+2]);colors.push(c);if(adaptive?(c[1]>.2&&c[1]*c[2]*255>24&&c[2]>.25):(c[1]>.45&&c[2]>.3))hist[Math.floor(c[0]/8)%32]++;}
 const peaks=[...hist.keys()].sort((a,b)=>hist[b]-hist[a]),used=[],found=[],plausible=[];for(const bin of peaks){if(hist[bin]<w*h*.01||used.some(v=>gap(v,bin*8+4)<18))continue;const hue=bin*8+4;used.push(hue);const family=adaptive?colors.filter(c=>gap(c[0],hue)<7&&c[1]>.2&&c[1]*c[2]*255>24):[],supportSat=adaptive?Math.max(.2,med(family.map(c=>c[1]))*.7):.4;const mask=Float32Array.from(colors,c=>gap(c[0],hue)<7&&c[1]>supportSat&&c[2]>.3?1:0),closed=E.filter(E.filter(mask,w,h,2),w,h,2,false);
 for(const part of E.components(closed,w,h)){if(part.pts.length<w*h*.035)continue;const pb=part.box,pw=pb[2]-pb[0],ph=pb[3]-pb[1];if(pb[0]>2&&pb[1]>2&&pb[2]<w-2&&pb[3]<h-2&&pw/ph>.25&&pw/ph<8&&part.pts.length/(pw*ph)>.7)plausible.push({box:pb,pixels:part.pts.length});const g=geometry(part,w,h);if(!g)continue;if(found.some(v=>Math.hypot(v.quad[0].x-g.quad[0].x,v.quad[0].y-g.quad[0].y)<8))continue;const tones=[[],[],[]];for(const i of part.pts)if(mask[i])for(let k=0;k<3;k++)tones[k].push(data[i*4+k]);found.push({...g,hue,background:tones.map(med),box:part.box});}}
 trace({stage:'hue-carriers',mode:adaptive?'relative-chroma-coherence':'saturated-hue',count:found.length,carriers:found.map(f=>({box:f.box,hue:f.hue}))});if(found.length!==1)return null;const chosenBox=found[0].box;if(plausible.some(p=>{const b=p.box,intersection=Math.max(0,Math.min(b[2],chosenBox[2])-Math.max(b[0],chosenBox[0]))*Math.max(0,Math.min(b[3],chosenBox[3])-Math.max(b[1],chosenBox[1]));return intersection/((b[2]-b[0])*(b[3]-b[1]))<.2;})){trace({stage:'decline',reason:'competing-bounded-color-region'});return null;}
 const f=found[0],q=f.quad,bw=f.box[2]-f.box[0],bh=f.box[3]-f.box[1];
 // Refine hue-mask edges against source transitions. Specular highlights can
 // move a hue threshold inside the film; the outside boundary must be checked.
 const fitEdge=(a,b,vertical)=>{const points=[];for(let t=.15;t<.86;t+=.015){const p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t},axis=Math.round(vertical?p.y:p.x),expected=vertical?p.x:p.y,radius=Math.max(4,(vertical?bw:bh)*.08);let best=null;for(let z=Math.round(expected-radius);z<=expected+radius;z++){let l=[0,0,0],r=[0,0,0];for(let off=1;off<=3;off++)for(let k=0;k<3;k++){const x=vertical?z-off:axis,y=vertical?axis:z-off,xx=vertical?z+off:axis,yy=vertical?axis:z+off;if(x<0||y<0||xx>=w||yy>=h)continue;l[k]+=data[(y*w+x)*4+k]/3;r[k]+=data[(yy*w+xx)*4+k]/3;}const score=Math.hypot(...l.map((v,k)=>v-r[k]));if(!best||score>best.score)best={z,score};}if(best&&best.score>40)points.push([axis,best.z]);}return line(points);};
 const top=fitEdge(q[0],q[1],false),bottom=fitEdge(q[3],q[2],false),left=fitEdge(q[0],q[3],true),right=fitEdge(q[1],q[2],true);
 trace({stage:'edge-refinement',edges:{top,bottom,left,right}});if([top,bottom,left,right].some(l=>!l||l.support<.65||l.residual>Math.min(bw,bh)*.025))return null;
 const cross=(v,u)=>{const x=(v.a*u.b+v.b)/(1-v.a*u.a);return {x,y:u.a*x+u.b};};f.quad=[cross(left,top),cross(right,top),cross(right,bottom),cross(left,bottom)];f.boundaryResidual=Math.max(top.residual,bottom.residual,left.residual,right.residual);if(f.quad.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<1||p.y<1||p.x>w-2||p.y>h-2)||!P.valid(f.quad.map(p=>({x:p.x/w,y:p.y/h}))))return null;return f;
}
async function diagnosticPreview(img,make,{trace=()=>{},allowAdaptiveCarrier=false}={}){trace({stage:'input',width:img.width,height:img.height});if(!Number.isSafeInteger(img.width)||!Number.isSafeInteger(img.height)||img.width<2||img.height<2||img.width*img.height>4e6)return null;
 const input=make(img.width,img.height),ix=input.getContext('2d');ix.drawImage(img,0,0);const raw=ix.getImageData(0,0,img.width,img.height).data;
 // Fixed bilinear analysis sampling avoids browser-specific canvas downscale
 // kernels changing hue components. Full decoded pixels remain the source.
 const scale=Math.min(1,600/Math.max(img.width,img.height)),small={width:Math.round(img.width*scale),height:Math.round(img.height*scale)},analysis=new Uint8ClampedArray(small.width*small.height*4);
 for(let y=0;y<small.height;y++)for(let x=0;x<small.width;x++){const px=Math.max(0,(x+.5)*img.width/small.width-.5),py=Math.max(0,(y+.5)*img.height/small.height-.5),xx=Math.floor(px),yy=Math.floor(py),x1=Math.min(img.width-1,xx+1),y1=Math.min(img.height-1,yy+1),fx=px-xx,fy=py-yy,j=(y*small.width+x)*4;for(let k=0;k<4;k++)analysis[j+k]=raw[(yy*img.width+xx)*4+k]*(1-fx)*(1-fy)+raw[(yy*img.width+x1)*4+k]*fx*(1-fy)+raw[(y1*img.width+xx)*4+k]*(1-fx)*fy+raw[(y1*img.width+x1)*4+k]*fx*fy;}
 let detection=detect(analysis,small.width,small.height,trace);if(!detection&&allowAdaptiveCarrier)detection=detect(analysis,small.width,small.height,trace,true);if(!detection){trace({stage:'decline',reason:'carrier-geometry'});return null;}
 const quad=detection.quad.map(p=>({x:p.x*img.width/small.width,y:p.y*img.height/small.height})),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),w=Math.round((dist(quad[0],quad[1])+dist(quad[3],quad[2]))/2),h=Math.round((dist(quad[0],quad[3])+dist(quad[1],quad[2]))/2);if(w*h>4e6||img.width*img.height>4e6)return null;
 const H=P.homography(quad),sampled=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/(w-1),v=y/(h-1),den=H[6]*u+H[7]*v+1,px=(H[0]*u+H[1]*v+H[2])/den,py=(H[3]*u+H[4]*v+H[5])/den,xx=Math.floor(px),yy=Math.floor(py),fx=px-xx,fy=py-yy,j=(y*w+x)*4;for(let k=0;k<4;k++)sampled[j+k]=raw[(yy*img.width+xx)*4+k]*(1-fx)*(1-fy)+raw[(yy*img.width+xx+1)*4+k]*fx*(1-fy)+raw[((yy+1)*img.width+xx)*4+k]*(1-fx)*fy+raw[((yy+1)*img.width+xx+1)*4+k]*fx*fy;}
 const backgroundS=hsv(...detection.background)[1],strongSat=Math.min(.22,backgroundS*.45),weakSat=Math.min(.4,backgroundS*.7),strong=new Uint8Array(w*h),weak=new Uint8Array(w*h);let incompatible=0,dark=0;const foreign=new Uint8Array(w*h),darkMask=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const j=i*4,c=hsv(sampled[j],sampled[j+1],sampled[j+2]);strong[i]=c[1]<strongSat&&c[2]>.72?1:0;weak[i]=c[1]<weakSat&&c[2]>.6?1:0;if(gap(c[0],detection.hue)>25&&c[1]>.35&&c[2]>.35){incompatible++;foreign[i]=1;}const x=i%w,y=Math.floor(i/w);if(x>w*.03&&x<w*.97&&y>h*.03&&y<h*.97&&c[2]<Math.max(...detection.background)/255*.42){dark++;darkMask[i]=1;}}trace({stage:'sampled-mask',width:w,height:h,quad,incompatible,dark,background:detection.background});if(incompatible>w*h*.008||dark>w*h*.003){trace({stage:'decline',reason:'foreign-dark-area'});return null;}
 const foreignParts=E.components(foreign,w,h),darkParts=E.components(darkMask,w,h);trace({stage:'foreign-components',foreign:foreignParts.filter(p=>p.pts.length>=9).map(p=>({box:p.box,pixels:p.pts.length})),dark:darkParts.filter(p=>p.pts.length>=9).map(p=>({box:p.box,pixels:p.pts.length}))});if(foreignParts.some(p=>p.pts.length>=9)||darkParts.some(p=>p.pts.length>=9)){trace({stage:'decline',reason:'coherent-foreign-dark-mark'});return null;}
 const parts=E.components(weak,w,h).filter(p=>p.pts.length>=3&&p.pts.some(i=>strong[i]));const enclosed=parts.filter(p=>p.box[0]>1&&p.box[1]>1&&p.box[2]<w-1&&p.box[3]<h-1);
 const uncertain=enclosed.filter(p=>p.pts.length>w*h*.0035&&p.pts.filter(i=>strong[i]).length/p.pts.length<.55&&Math.min(p.box[0],p.box[1],w-p.box[2],h-p.box[3])<Math.min(w,h)*.04);
 const marks=enclosed.filter(p=>!uncertain.includes(p));trace({stage:'neutral-components',parts:parts.length,marks:marks.length,uncertain:uncertain.length});if(marks.length<6||marks.reduce((n,p)=>n+p.pts.length,0)<w*h*.012){trace({stage:'decline',reason:'insufficient-neutral-marks'});return null;}
 
 const out=make(w+12,h+12),ox=out.getContext('2d'),pixels=ox.createImageData(w+12,h+12);for(const p of marks)for(const i of p.pts){const j=i*4,c=hsv(sampled[j],sampled[j+1],sampled[j+2]),a=Math.min(1,Math.max(0,(weakSat-c[1])/(weakSat-strongSat))),x=i%w,y=Math.floor(i/w),o=((y+6)*(w+12)+x+6)*4;pixels.data[o]=pixels.data[o+1]=pixels.data[o+2]=255;pixels.data[o+3]=Math.round(a*255);}ox.putImageData(pixels,0,0);
 const uncertainCanvas=make(w+12,h+12),uc=uncertainCanvas.getContext('2d'),up=uc.createImageData(w+12,h+12);for(const p of uncertain)for(const i of p.pts){const o=((Math.floor(i/w)+6)*(w+12)+i%w+6)*4;up.data[o]=up.data[o+1]=up.data[o+2]=up.data[o+3]=255;}uc.putImageData(up,0,0);
 const box=[Math.floor(Math.min(...quad.map(p=>p.x))),Math.floor(Math.min(...quad.map(p=>p.y))),Math.ceil(Math.max(...quad.map(p=>p.x))),Math.ceil(Math.max(...quad.map(p=>p.y)))],background='#'+detection.background.map(v=>v.toString(16).padStart(2,'0')).join('');
 return {canvas:out,uncertainCanvas,background,processing:{method:'hue-bounded-neutral-packet',methodVersion:'1',box,sourceQuad:quad,sourceCoordinates:'browser-decoded',geometryQuality:{boundaryResidual:detection.boundaryResidual/scale},componentCount:marks.length,uncertainRegions:uncertain.map(p=>({box:p.box,pixels:p.pts.length,strongRatio:p.pts.filter(i=>strong[i]).length/p.pts.length,reason:'Broad low-core near-boundary neutral component; possible specular glare, not semantically verified'})),maskBasis:'Hue-coherent four-boundary packet; source neutral-contrast mask, no OCR or invented letters',transforms:['browser-decode','hue-coherent carrier','four-boundary projective rectification','source-neutral-contrast alpha','flat white knockout proposal','aspect-safe-fit'],limitations:['Restricted to a single bounded colored packet with neutral light marks; other inks decline.','Planar approximation does not repair folds or hidden print.','White print versus specular highlight remains uncertain; customer review is required.','Not production artwork or confirmed physical inks.']}};
}
const api={detect,diagnosticPreview,geometry,productionEligible:false,rejectionReason:'Unresolved white-print/glare ambiguity and fine-print completeness'};if(node)module.exports=api;else root.ColoredPacketDiagnostic=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Legacy browser/Node experiment. */
/* Review-only proportional business-layout grouping. No semantic text recognition. */
(function(root){'use strict';
const E=typeof module!=='undefined'?require('./ink-extraction.js'):root.LocalInkExtraction;
function propose(source,make){
 if(!source||source.width<2||source.height<2||source.width*source.height>4e6)return null;
 const w=source.width,h=source.height,rgba=source.getContext('2d').getImageData(0,0,w,h).data,mask=Uint8Array.from({length:w*h},(_,i)=>rgba[i*4+3]>=100?1:0),parts=E.components(mask,w,h).filter(p=>p.pts.length>=3),rows=[];
 // Tall isolated edge strips cannot seed a horizontal lettering line. Their
 // pixels are not deleted: they remain in the original and exclusion report.
 for(const p of parts){const b=p.box,bw=b[2]-b[0],bh=b[3]-b[1];if((b[0]<w*.08||b[2]>w*.92)&&bh>bw*2&&bh>h*.015)continue;let row=rows.find(r=>Math.max(0,Math.min(r.box[3],b[3])-Math.max(r.box[1],b[1]))/Math.min(r.box[3]-r.box[1],bh)>.5);if(!row){row={box:b.slice(),pixels:0,parts:[]};rows.push(row);}row.parts.push(p);row.pixels+=p.pts.length;row.box=[Math.min(row.box[0],b[0]),Math.min(row.box[1],b[1]),Math.max(row.box[2],b[2]),Math.max(row.box[3],b[3])];}
 // Tiny peripheral fragments cannot enlarge a row dominated by much larger
 // coherent lettering. This changes only the proposed crop, not source pixels.
 for(const row of rows){const largest=Math.max(...row.parts.map(p=>p.pts.length)),height=Math.max(...row.parts.filter(p=>p.pts.length>=largest*.2).map(p=>p.box[3]-p.box[1])),seeds=row.parts.filter(p=>p.pts.length>=largest*.2&&p.box[3]-p.box[1]>=height*.35);if(seeds.length){row.box=[Math.min(...seeds.map(p=>p.box[0])),Math.min(...seeds.map(p=>p.box[1])),Math.max(...seeds.map(p=>p.box[2])),Math.max(...seeds.map(p=>p.box[3]))];row.pixels=seeds.reduce((n,p)=>n+p.pts.length,0);}}
 const horizontal=rows.filter(r=>r.box[2]-r.box[0]>(r.box[3]-r.box[1])*1.4&&r.box[2]-r.box[0]>w*.25).sort((a,b)=>b.pixels-a.pixels);if(!horizontal.length)return null;const main=horizontal[0],b=main.box,cx=(b[0]+b[2])/2,bw=b[2]-b[0],bh=b[3]-b[1];
 const selected=horizontal.filter(r=>{const a=r.box,ww=a[2]-a[0],hh=a[3]-a[1],center=(a[0]+a[2])/2;return r===main||(hh>=Math.max(6,Math.min(h*.05,bh*.18))&&ww>=bw*.3&&Math.abs(center-cx)<=bw*.22&&r.pixels>=main.pixels*.04);});
 // Only crop a contiguous stack around the dominant row; disconnected layouts
 // are presented as uncertain rather than silently called complete artwork.
 selected.sort((a,b)=>a.box[1]-b.box[1]);const index=selected.indexOf(main);let first=index,last=index;while(first>0&&selected[first].box[1]-selected[first-1].box[3]<bh*1.2)first--;while(last<selected.length-1&&selected[last+1].box[1]-selected[last].box[3]<bh*1.2)last++;const group=selected.slice(first,last+1);if(!group.length)return null;
 const pad=Math.max(4,Math.round(bh*.12)),box=[Math.max(0,Math.min(...group.map(r=>r.box[0]))-pad),Math.max(0,Math.min(...group.map(r=>r.box[1]))-pad),Math.min(w,Math.max(...group.map(r=>r.box[2]))+pad),Math.min(h,Math.max(...group.map(r=>r.box[3]))+pad)],inside=p=>p.box[0]>=box[0]&&p.box[1]>=box[1]&&p.box[2]<=box[2]&&p.box[3]<=box[3],crossing=p=>!inside(p)&&p.box[0]<box[2]&&p.box[2]>box[0]&&p.box[1]<box[3]&&p.box[3]>box[1];
 if(parts.some(crossing))return null;const excluded=parts.filter(p=>!inside(p)),out=make(box[2]-box[0],box[3]-box[1]);out.getContext('2d').drawImage(source,box[0],box[1],out.width,out.height,0,0,out.width,out.height);
 return {canvas:out,box,rows:group.map(r=>({box:r.box,pixels:r.pixels})),excludedRegions:excluded.map(p=>({box:p.box,pixels:p.pts.length,reason:'Outside dominant aligned row group; semantic role unknown, original retained'})),method:'experimental-aligned-row-group',requiresReview:true,productionEligible:false,limitations:['Geometric grouping, not business/manufacturer text recognition.','Offset genuine symbols or additional brands can be excluded; inspect original and reported regions.','Source pixel shapes and aspect ratio retained; no layout reconstruction.']};
}
const api={propose,productionEligible:false};if(typeof module!=='undefined')module.exports=api;else root.ExperimentalPacketGrouping=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node module. */
/* Source-derived, explicitly adapted appearance proposal. Not print reconstruction. */
(function(root){'use strict';
const node=typeof module!=='undefined',Packet=node?require('./experimental-colored-packet.js'):root.ColoredPacketDiagnostic,Grouping=node?require('./experimental-packet-grouping.js'):root.ExperimentalPacketGrouping;
function rotate(canvas,turns,make){if(!turns)return canvas;const odd=turns%2,out=make(odd?canvas.height:canvas.width,odd?canvas.width:canvas.height),x=out.getContext('2d');x.translate(out.width/2,out.height/2);x.rotate(turns*Math.PI/2);x.drawImage(canvas,-canvas.width/2,-canvas.height/2);return out;}
function orientationEvidence(group){const main=group.rows.slice().sort((a,b)=>b.pixels-a.pixels)[0],cy=(main.box[1]+main.box[3])/2;let above=0,below=0;for(const row of group.rows)if(row!==main){if((row.box[1]+row.box[3])/2>cy)below+=row.pixels;else above+=row.pixels;}return {score:(below-above)/Math.max(1,below+above),supportRows:group.rows.length-1,abovePixels:above,belowPixels:below};}
function rotateBox(b,w,h,turns){let points=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];for(let t=0;t<turns;t++){points=points.map(([x,y])=>[h-y,x]);[w,h]=[h,w];}return [Math.min(...points.map(p=>p[0])),Math.min(...points.map(p=>p[1])),Math.max(...points.map(p=>p[0])),Math.max(...points.map(p=>p[1]))];}
async function prepare(image,make,{trace=()=>{}}={}){
 const packet=await Packet.diagnosticPreview(image,make,{trace,allowAdaptiveCarrier:true});if(!packet)return null;
 const sourceAlpha=packet.canvas.getContext('2d').getImageData(0,0,packet.canvas.width,packet.canvas.height).data.reduce((n,v,i)=>n+(i%4===3?v:0),0);const candidates=[];for(const turns of [0,1,2,3]){const frame=rotate(packet.canvas,turns,make),group=Grouping.propose(frame,make);if(group){const alpha=group.canvas.getContext('2d').getImageData(0,0,group.canvas.width,group.canvas.height).data.reduce((n,v,i)=>n+(i%4===3?v:0),0);candidates.push({turns,frame,group,evidence:{...orientationEvidence(group),retainedAlphaFraction:alpha/Math.max(1,sourceAlpha)}});}}
 trace({stage:'group-orientation-candidates',candidates:candidates.map(c=>({turns:c.turns,box:c.group.box,rows:c.group.rows.length,evidence:c.evidence}))});const ranked=candidates.filter(c=>c.evidence.retainedAlphaFraction>.65&&c.evidence.supportRows>0&&c.evidence.score>.25).sort((a,b)=>b.evidence.score-a.evidence.score);if(!ranked.length||(ranked[1]&&ranked[0].evidence.score-ranked[1].evidence.score<.2)){trace({stage:'adaptation-decline',reason:'business-group-orientation-unresolved'});return null;}
 const chosen=ranked[0],group=chosen.group,uncertainCanvas=rotate(packet.uncertainCanvas,chosen.turns,make),uncertainRegions=packet.processing.uncertainRegions.map(r=>({...r,box:rotateBox(r.box.map(v=>v+6),packet.canvas.width,packet.canvas.height,chosen.turns),coordinateFrame:'oriented-rectified-packet-with-padding'}));
 // A neutral region suspected of glare is not allowed to erase pixels inside
 // a retained lettering row. Rectangular blank margins are not text strokes.
 const u=uncertainCanvas.getContext('2d').getImageData(0,0,uncertainCanvas.width,uncertainCanvas.height),rows=group.rows.map(r=>r.box);let overlapping=0;
 for(let y=0;y<u.height;y++)for(let x=0;x<u.width;x++)if(u.data[(y*u.width+x)*4+3]&&rows.some(b=>x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3]))overlapping++;
 if(overlapping){trace({stage:'adaptation-decline',reason:'uncertain-region-intersects-business-row',pixels:overlapping});return null;}
 const w=group.canvas.width,h=group.canvas.height,cx=group.canvas.getContext('2d'),mask=cx.getImageData(0,0,w,h).data,background=packet.background;
 if(!/^#[a-f0-9]{6}$/i.test(background))return null;const rgb=background.match(/[a-f0-9]{2}/gi).map(v=>parseInt(v,16)),canonicalCanvas=make(w,h),cc=canonicalCanvas.getContext('2d'),canonical=cc.createImageData(w,h);let whitePixels=0,coloredPixels=0;
 for(let i=0;i<w*h;i++){const j=i*4;if(mask[j+3]&&!(mask[j]===255&&mask[j+1]===255&&mask[j+2]===255))return null;const white=mask[j+3]>=128;canonical.data.set(white?[255,255,255]:rgb,j);canonical.data[j+3]=255;if(white)whitePixels++;else coloredPixels++;}
 if(!whitePixels||!coloredPixels)return null;cc.putImageData(canonical,0,0);
 const processing={method:'adapted-neutral-packet-proposal',methodVersion:'1',box:packet.processing.box,sourceQuad:packet.processing.sourceQuad,sourceCoordinates:'browser-decoded',sourceDimensions:{width:image.width,height:image.height},groupBox:group.box,groupCoordinates:'oriented-rectified-packet-with-6px-padding',orientation:{quarterTurnsClockwise:chosen.turns,evidence:chosen.evidence,semanticReadingDirectionVerified:false},retainedRows:group.rows,geometryQuality:packet.processing.geometryQuality,excludedRegions:group.excludedRegions,uncertainRegions,requiresExclusionReview:packet.processing.uncertainRegions.length>0,exclusionEvidence:{uncertainPixelsOverlappingRetainedRows:overlapping,semanticRoleVerified:false},maskBasis:'Source neutral marks within a bounded carrier and aligned main-layout group; technical periphery omitted for an adapted appearance proposal.',transforms:[...packet.processing.transforms,'row-layout-quarter-turn-orientation-proposal','dominant-aligned-business-layout-crop','proportional-selected-product-placement'],limitations:[...packet.processing.limitations,...group.limitations,'Technical peripheral text intentionally omitted; raw source remains available for comparison.','Ambiguous excluded regions require visible review; no original-artwork completeness certification.'],palette:{actualPalette:[background],proposedInkCount:1,whiteIsSubstrate:true,canonicalWidth:w,canonicalHeight:h,canonicalWhitePixels:whitePixels,canonicalColoredPixels:coloredPixels,physicalInkCountConfirmed:false},adaptation:true,appearanceApprovalRequired:true};
 return {canvas:group.canvas,canonicalCanvas,background,processing,comparisonCanvas:chosen.frame,uncertainCanvas};
}
const api={prepare};if(node)module.exports=api;else root.AdaptedPhotoProposal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* A source-derived appearance proposal, never certification of the original photo's inks. */
(function(root){'use strict';
const METHOD='source-grouped-photo-proposal-v1',hash=async pixels=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pixels)),v=>v.toString(16).padStart(2,'0')).join('');
let comparison=null;
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function groundScope(sourceIdentity,color){return {sourceIdentity,packageColor:color,scope:'package',basis:'adapted-photo-appearance-proposal',customerChosen:false,sourceGroundVerified:false,requiresReview:true,preserveArtwork:true,preserveLocalPanel:true,mayPlaceArtwork:true,allowColorRemoval:false,preserveInkRoles:true,whiteOppInkCount:0};}
function whiteMask(data){let visible=0;for(let i=0;i<data.length;i+=4){if(!data[i+3])continue;if(data[i]!==255||data[i+1]!==255||data[i+2]!==255)return false;visible++;}return visible>=12;}
async function prepare(current){
 if(!root.AdaptedPhotoProposal||!current()||!state.designBlocked||!state.sourcePhoto||state.logo||state.photoLayout)return false;
 const original=state.sourcePhoto,session=processingSession.getState(),source=session.source,operation=session.operationId;
 if(!/^[a-f0-9]{64}$/i.test(source?.sha256||''))return false;
 const live=()=>current()&&state.sourcePhoto===original&&processingSession.getState().operationId===operation&&processingSession.getState().source?.sha256===source.sha256;
 const image=await loadImage(original);if(!live())return false;
 const result=await AdaptedPhotoProposal.prepare(image,canvas);if(!live()||!result?.canvas||!result.canonicalCanvas||!result.comparisonCanvas||result.processing?.method!=='adapted-neutral-packet-proposal')return false;
 const frame=frameOfContext(),box=result.processing.box,quad=result.processing.sourceQuad;if(!frame||frame.width!==image.width||frame.height!==image.height||!Array.isArray(box)||box.length!==4||!box.every(Number.isFinite)||box[0]<0||box[1]<0||box[2]>frame.width||box[3]>frame.height||box[2]<=box[0]||box[3]<=box[1]||!Array.isArray(quad)||quad.length!==4||quad.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.y<0||p.x>frame.width||p.y>frame.height)||result.processing.exclusionEvidence?.uncertainPixelsOverlappingRetainedRows!==0||result.processing.appearanceApprovalRequired!==true)return false;
 const output=result.canvas,w=output.width,h=output.height;if(!Number.isInteger(w)||!Number.isInteger(h)||w<2||h<2||w*h>4000000||!/^#[a-f0-9]{6}$/i.test(result.background)||result.background.toLowerCase()==='#ffffff')return false;
 const before=output.getContext('2d').getImageData(0,0,w,h).data;if(!whiteMask(before))return false;
 const flat=result.canonicalCanvas;if(flat.width!==w||flat.height!==h)return false;
 const rgb=[1,3,5].map(i=>parseInt(result.background.slice(i,i+2),16)),canonical=flat.getContext('2d').getImageData(0,0,w,h).data;let ground=0,knockout=0;
 for(let i=0;i<canonical.length;i+=4){if(canonical[i+3]!==255)return false;if([0,1,2].every(k=>canonical[i+k]===255)){knockout++;continue;}if(!rgb.every((v,k)=>canonical[i+k]===v))return false;ground++;}if(!ground||!knockout)return false;
 const encoded=output.toDataURL('image/png'),decoded=await loadImage(encoded);if(!live())return false;
 const verify=canvas(w,h),vc=verify.getContext('2d');vc.drawImage(decoded,0,0);const actual=vc.getImageData(0,0,w,h).data;if(!whiteMask(actual)||!verifyFlatProposalRoundtrip(before,actual))return false;
 const sourceCanvas=canvas(image.width,image.height),sourceContext=sourceCanvas.getContext('2d');sourceContext.drawImage(image,0,0);const [outputHash,canonicalHash,sourceHash]=await Promise.all([hash(actual),hash(canonical),hash(sourceContext.getImageData(0,0,image.width,image.height).data)]);if(!live())return false;
 const comparisonLayer=canvas(result.comparisonCanvas.width,result.comparisonCanvas.height),cc=comparisonLayer.getContext('2d');cc.fillStyle=result.background;cc.fillRect(0,0,comparisonLayer.width,comparisonLayer.height);cc.drawImage(result.comparisonCanvas,0,0);if(result.uncertainCanvas){const uncertain=canvas(result.uncertainCanvas.width,result.uncertainCanvas.height),uc=uncertain.getContext('2d');uc.drawImage(result.uncertainCanvas,0,0);uc.globalCompositeOperation='source-in';uc.fillStyle='#ff9900';uc.fillRect(0,0,uncertain.width,uncertain.height);cc.drawImage(uncertain,0,0);}const group=result.processing.groupBox;cc.strokeStyle='#40e0d0';cc.lineWidth=3;if(group)cc.strokeRect(group[0],group[1],group[2]-group[0],group[3]-group[1]);comparison={sourceSHA256:source.sha256,operation,outputHash,reviewed:false,encoded,pixels:new Uint8ClampedArray(actual),url:comparisonLayer.toDataURL('image/png')};
 state.flexoOriginalLogo=original;state.logo=encoded;logoImg=decoded;processedLogo=null;processedKey=null;state.sourcePhoto=null;state.photoLayout=null;photoImg=null;state.sourceKind='adapted-photo';state.quoteSource='uploaded-artwork';state.removed=false;state.designBlocked=false;state.extractionSourceLimited=false;state.screenSelectionRequired=false;state.extractionApproximate=false;state.extractionApprovalRequired=true;state.nativeContentReviewRequired=true;state.removeWhite=false;state.recolor=false;state.recolorApplied=false;const proposedGround=result.background.toLowerCase();if(state.bgSource!=='manual'){state.bg=proposedGround;state.bgPantone='';state.bgSource='adapted-photo-proposal';}state.groundScope=groundScope(source.sha256,state.bg);if(state.bgSource==='manual')state.groundScope={...state.groundScope,basis:'customer-choice',customerChosen:true,requiresReview:false};state.bgDecisionPending=false;state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255],maskAllowed:false};state.size=100;state.rotation=0;const area=currentPrintArea();state.x=(area.left+area.right)/2;state.y=(area.top+area.bottom)/2;
 markProcessingOutput();root.ReferenceRecovery?.clear();
 const flatPrintProposal={method:'source-flat-flexo-proposal-v1',adaptationMethod:METHOD,whiteKnockout:true,sourceSHA256:source.sha256,sourcePixelSHA256:sourceHash,outputPixelSHA256:outputHash,renderedPixelsVerified:true,width:w,height:h,actualProposedPalette:[],proposedInkCount:0,groundRgb:proposedGround,canonicalPalette:[proposedGround],canonicalPixelSHA256:canonicalHash,whiteIsSubstrate:true,alphaUnchanged:true,originalKnownActualInkCount:null,physicalInksConfirmed:false};
 stageProcessingResult(METHOD,'1',result.processing.box,{maskBasis:'Source-derived grouped white knockout proposal; original photo remains separate, not certified complete extraction.',transforms:result.processing.transforms||[],limitations:result.processing.limitations||[],extra:{contentReviewRequired:true,adaptedPhoto:result.processing,flatPrintProposal}});
 printInkKey=null;invalidateQuote();return true;
}
function active(){return state.processingResult?.method===METHOD&&state.processingResult?.flatPrintProposal?.adaptationMethod===METHOD;}
function paletteEstimate(previewOnly=false){
 if(!active()||state.recolorApplied||!logoImg||!currentVisualArtworkReady(previewOnly)||(!previewOnly&&(state.extractionApprovalRequired||!processingSession.isApproved(designFingerprint()))))return null;
 const p=state.processingResult.flatPrintProposal;if(!p.whiteKnockout||!p.renderedPixelsVerified||!p.whiteIsSubstrate||!p.alphaUnchanged||p.sourceSHA256!==state.processingResult.source?.sha256||!['sourcePixelSHA256','outputPixelSHA256','canonicalPixelSHA256'].every(k=>/^[a-f0-9]{64}$/i.test(p[k]||''))||p.width!==logoImg.width||p.height!==logoImg.height||p.width*p.height>4000000||p.proposedInkCount!==0||!Array.isArray(p.actualProposedPalette)||p.actualProposedPalette.length)return null;
 const proof=currentComparison();if(!proof||state.logo!==proof.encoded)return null;const layer=canvas(p.width,p.height),c=layer.getContext('2d');c.drawImage(logoImg,0,0);const drawn=c.getImageData(0,0,p.width,p.height).data;if(!whiteMask(drawn)||drawn.length!==proof.pixels.length||drawn.some((v,i)=>v!==proof.pixels[i]))return null;
 return {count:0,colors:[],inkIdentity:'verified-rendered-flat-palette',uncertain:false,method:'adapted-photo-white-knockout',contentEvidence:{content:'flat-colors',basis:'rendered-white-knockout-proposal',physicalInksConfirmed:false},reason:'Gösterilen beyaz alan ambalaj boşluğudur; seçili renkli zemin ayrıca ve yalnız bir kez hesaplanır.'};
}
function contrastIssue(){return active()&&!state.recolorApplied&&state.bg?.toLowerCase()==='#ffffff'?'Beyaz yazı beyaz zeminde görünmez. Renkli bir zemin seçin.':null;}
function currentComparison(){
 if(!active()||!comparison||comparison.sourceSHA256!==state.processingResult.source?.sha256||comparison.outputHash!==state.processingResult.flatPrintProposal.outputPixelSHA256)return null;
 const operation=processingSession.getState().operationId;if(comparison.operation!==operation)comparison={...comparison,operation,reviewed:false};return comparison;
}
function comparisonImage(){return currentComparison()?.url||null;}
function reviewIssue(){return active()&&state.processingResult.adaptedPhoto?.requiresExclusionReview&&!currentComparison()?.reviewed?'Özgün fotoğrafla karşılaştırın. Görünüm uygun mu?':null;}
function noteComparisonPresented(outputHash){if(!active()||!comparison||comparison.outputHash!==outputHash||comparison.operation!==processingSession.getState().operationId||comparison.sourceSHA256!==state.processingResult.source?.sha256)return false;comparison.reviewed=true;return true;}
function restoreGroundIntent(design){if(!active()||!currentComparison()||root.SourceGroundScope.restoreIntent(design).customerChoice)return false;const p=state.processingResult.flatPrintProposal;if(!/^#[a-f0-9]{6}$/i.test(p.groundRgb||''))return false;state.bg=p.groundRgb;state.bgSource='adapted-photo-proposal';state.bgPantone='';state.groundScope=groundScope(p.sourceSHA256,state.bg);state.restoredGroundCandidate=null;return true;}
root.AdaptedPhotoUI=Object.freeze({restoreGroundIntent,prepare,paletteEstimate,contrastIssue,comparisonImage,reviewIssue,noteComparisonPresented,METHOD});
})(globalThis);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared legacy browser/Node image module. */
/* Independent enclosed-emblem proposal. No OCR, named brand, fixed ROI or remote model. */
(function(root){'use strict';
const node=typeof module!=='undefined',E=node?require('./ink-extraction.js'):root.LocalInkExtraction;
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)],distance=(a,b)=>Math.min(Math.abs(a-b),1-Math.abs(a-b));
function hue(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;return !d?0:((hi===r?(g-b)/d+(g<b?6:0):hi===g?(b-r)/d+2:(r-g)/d+4)/6);}
function fill(part,w,h){const mask=new Uint8Array(w*h),outside=new Uint8Array(w*h),q=[];for(const i of part.pts)mask[i]=1;function add(i){if(i>=0&&i<mask.length&&!mask[i]&&!outside[i]){outside[i]=1;q.push(i);}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}for(let k=0;k<q.length;k++){let i=q[k],x=i%w;add(i-w);add(i+w);if(x)add(i-1);if(x<w-1)add(i+1);}return Uint8Array.from(outside,v=>1-v);}
function detect(data,w,h,trace=()=>{}){
 if(data.length!==w*h*4||w*h>1e6)return [];
 const seed=Float32Array.from({length:w*h},(_,i)=>{const j=i*4,lo=Math.min(data[j],data[j+1],data[j+2]),hi=Math.max(data[j],data[j+1],data[j+2]);return data[j+3]>250&&lo>125&&hi-lo<36?1:0;}),closed=E.filter(E.filter(seed,w,h,2),w,h,2,false),parts=E.components(closed,w,h).filter(p=>p.pts.length>w*h*.008&&p.pts.length<w*h*.28),found=[];
 for(const p of parts){const b=p.box,bw=b[2]-b[0],bh=b[3]-b[1];if(b[0]<4||b[1]<4||b[2]>w-4||b[3]>h-4||Math.min(bw,bh)<35||bw/bh<.65||bw/bh>1.55)continue;const support=fill(p,w,h),cx=(b[0]+b[2]-1)/2,cy=(b[1]+b[3]-1)/2,rx=bw/2,ry=bh/2;let count=0,inside=0,outside=0,innerSupport=0,innerTotal=0;const sectors=new Uint32Array(24);for(let y=b[1];y<b[3];y++)for(let x=b[0];x<b[2];x++){const r=Math.hypot((x-cx)/rx,(y-cy)/ry),i=y*w+x;if(r<.8){innerTotal++;if(support[i])innerSupport++;}if(support[i]){count++;if(r<1.06)inside++;else outside++;if(r>.86&&r<1.06)sectors[Math.floor((Math.atan2((y-cy)/ry,(x-cx)/rx)+Math.PI)/Math.PI/2*24)%24]++;}}
 const areaRatio=count/(bw*bh);if(areaRatio<.65||areaRatio>.88||inside/count<.97||innerSupport/innerTotal<.92||sectors.filter(n=>n>=3).length<22)continue;found.push({box:b,cx,cy,rx,ry,areaRatio,innerCoverage:innerSupport/innerTotal,boundarySectors:sectors.filter(n=>n>=3).length});}
 trace({stage:'local-enclosed-fields',candidates:found.map(p=>({box:p.box,coverage:p.innerCoverage,sectors:p.boundarySectors}))});return found;
}
function sample(raw,w,h,x,y){x=Math.max(0,Math.min(w-1,x));y=Math.max(0,Math.min(h-1,y));const xx=Math.floor(x),yy=Math.floor(y),x1=Math.min(w-1,xx+1),y1=Math.min(h-1,yy+1),fx=x-xx,fy=y-yy;return [0,1,2,3].map(k=>raw[(yy*w+xx)*4+k]*(1-fx)*(1-fy)+raw[(yy*w+x1)*4+k]*fx*(1-fy)+raw[(y1*w+xx)*4+k]*(1-fx)*fy+raw[(y1*w+x1)*4+k]*fx*fy);}
// Robust conic fit from observed ring samples, not a circle invented from a box.
function solve(matrix,vector){const n=vector.length,a=matrix.map((r,i)=>[...r,vector[i]]);for(let k=0;k<n;k++){let at=k;for(let j=k+1;j<n;j++)if(Math.abs(a[j][k])>Math.abs(a[at][k]))at=j;if(Math.abs(a[at][k])<1e-10)return null;[a[k],a[at]]=[a[at],a[k]];const d=a[k][k];for(let j=k;j<=n;j++)a[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=a[i][k];for(let j=k;j<=n;j++)a[i][j]-=f*a[k][j];}}return a.map(r=>r[n]);}
function fitConic(points){if(points.length<40)return null;let active=points.slice(),p;for(let pass=0;pass<4;pass++){const mat=Array.from({length:5},()=>Array(5).fill(0)),vec=Array(5).fill(0);for(const v of active){const row=[v.x*v.x,v.x*v.y,v.y*v.y,v.x,v.y];for(let i=0;i<5;i++){vec[i]+=row[i];for(let j=0;j<5;j++)mat[i][j]+=row[i]*row[j];}}p=solve(mat,vec);if(!p)return null;const errors=active.map(v=>Math.abs(p[0]*v.x*v.x+p[1]*v.x*v.y+p[2]*v.y*v.y+p[3]*v.x+p[4]*v.y-1)),limit=Math.max(.012,median(errors)*3.5);active=active.filter((_,i)=>errors[i]<=limit);if(active.length<points.length*.7)return null;}
 const [a,b,c,d,e]=p,det=a*c-b*b/4;if(a<=0||c<=0||det<=0)return null;const cx=-(c*d-b*e/2)/(2*det),cy=-(a*e-b*d/2)/(2*det),k=1+a*cx*cx+b*cx*cy+c*cy*cy,angle=.5*Math.atan2(b,a-c),disc=Math.hypot(a-c,b),l1=(a+c+disc)/2,l2=(a+c-disc)/2;if(k<=0||l2<=0)return null;const ca=Math.cos(angle),sa=Math.sin(angle),r1=Math.sqrt(k/l1),r2=Math.sqrt(k/l2),m00=r1*ca*ca+r2*sa*sa,m01=(r1-r2)*ca*sa,m11=r1*sa*sa+r2*ca*ca,md=m00*m11-m01*m01;const radii=active.map(v=>Math.hypot((m11*(v.x-cx)-m01*(v.y-cy))/md,(-m01*(v.x-cx)+m00*(v.y-cy))/md)),residual=median(radii.map(r=>Math.abs(r-1))),sectors=new Set(active.map(v=>v.sector));if(residual>.018||sectors.size<21)return null;return {cx,cy,m00,m01,m11,residual,inliers:active.length,sectors:sectors.size,coefficients:p};}
function ringGeometry(raw,w,h,c,trace){
 const at=(r,t)=>sample(raw,w,h,c.cx+c.rx*r*Math.cos(t),c.cy+c.ry*r*Math.sin(t)),lum=p=>(p[0]+p[1]+p[2])/3,inner=[],outer=[],widths=[],step=1/Math.max(c.rx,c.ry),delta=Math.max(.012,2.5/Math.min(c.rx,c.ry));
 for(let i=0;i<144;i++){const t=i/144*Math.PI*2,sector=Math.floor(i/6);let best=null;for(let r=.86;r<1.025;r+=step){const p=at(r,t),before=at(r-delta,t),after=at(r+delta,t),contrast=(lum(before)+lum(after))/2-lum(p);if(Math.max(...p.slice(0,3))-Math.min(...p.slice(0,3))<14)continue;if(!best||contrast>best.contrast)best={r,contrast,l:lum(p),baseline:(lum(before)+lum(after))/2};}if(!best||best.contrast<12)continue;inner.push({x:Math.cos(t)*best.r,y:Math.sin(t)*best.r,sector});let lo=best.r,hi=best.r;const cut=best.l+best.contrast*.6;while(lo>best.r-.04&&lum(at(lo-step,t))<cut)lo-=step;while(hi<best.r+.04&&lum(at(hi+step,t))<cut)hi+=step;widths.push(hi-lo+step);
 let boundary=null;for(let r=best.r+Math.max(.02,(hi-lo)/2);r<1.12;r+=step){const before=at(r-delta,t),after=at(r+delta,t),ch=Math.max(...after.slice(0,3))-Math.min(...after.slice(0,3)),score=lum(before)-lum(after);if(ch<25)continue;if(!boundary||score>boundary.score)boundary={r,score};}if(boundary&&boundary.score>18)outer.push({x:Math.cos(t)*boundary.r,y:Math.sin(t)*boundary.r,sector});}
 const a=fitConic(inner),b=fitConic(outer);if(!a||!b){trace({stage:'ring-fit-decline',inner:inner.length,outer:outer.length});return null;}const det=b.m00*b.m11-b.m01*b.m01,project=p=>({x:(b.m11*(p.x-b.cx)-b.m01*(p.y-b.cy))/det,y:(-b.m01*(p.x-b.cx)+b.m00*(p.y-b.cy))/det}),center=project({x:a.cx,y:a.cy}),offset=Math.hypot(center.x,center.y),radii=[];for(let i=0;i<72;i++){const t=i/72*Math.PI*2,p=project({x:a.cx+a.m00*Math.cos(t)+a.m01*Math.sin(t),y:a.cy+a.m01*Math.cos(t)+a.m11*Math.sin(t)});radii.push(Math.hypot(p.x,p.y));}const radius=median(radii),spread=Math.max(...radii)-Math.min(...radii),width=median(widths)/Math.sqrt(det);if(offset>.035||spread>.06||radius<.86||radius>.985||width<.003||width>.045){trace({stage:'ring-fit-decline',reason:'nonconcentric-or-unsupported-topology',offset,spread,radius,width});return null;}
 const sourceMap={cx:c.cx+c.rx*b.cx,cy:c.cy+c.ry*b.cy,m00:c.rx*b.m00,m01:c.rx*b.m01,m10:c.ry*b.m01,m11:c.ry*b.m11};trace({stage:'supported-ring-fit',radius,width,offset,spread,innerSectors:a.sectors,outerSectors:b.sectors});return {sourceMap,innerRadius:radius,strokeWidth:width,repairStart:Math.max(.84,radius-width*2.5),evidence:{method:'robust-concentric-source-conics',innerSectors:a.sectors,outerSectors:b.sectors,innerResidual:a.residual,outerResidual:b.residual,centerOffset:offset,radialSpread:spread,innerRadius:radius,strokeWidth:width,topology:'colored-inner-outline-separated-from-exterior-by-local-field-rim',adaptation:true,letteringRedrawn:false,physicalPerspectiveRecovered:false}};
}
function fieldTone(values,letterMask,size){const near=E.filter(letterMask,size,size,2),samples=[],allNeutral=[];for(let i=0;i<values.length;i++){const p=values[i];if(p.r<.82&&!near[i]&&p.ch<28&&p.l>105){if(p.ch<12)allNeutral.push(p);if(p.l<249)samples.push(p);}}const white=allNeutral.length>size*size*.1&&median(allNeutral.map(p=>p.l))>247;if(white){const rgb=[255,255,255];return {rgb,color:'#ffffff',role:'white-substrate-knockout',sourceStatistics:{sampleCount:allNeutral.length,medianLuminance:median(allNeutral.map(p=>p.l)),sourceRgbMedian:[0,1,2].map(k=>Math.round(median(allNeutral.map(p=>p.rgb[k])))),excludedLetterNeighborhood:true},physicalMetallicInkVerified:false,appearanceAdaptation:true};}if(samples.length<size*size*.04)return null;const sorted=samples.map(p=>p.l).sort((a,b)=>a-b),q=f=>sorted[Math.floor((sorted.length-1)*f)],low=q(.15),high=q(.85),trim=samples.filter(p=>p.l>=low&&p.l<=high),tone=Math.round(median(trim.map(p=>p.l))),rawMedian=[0,1,2].map(k=>Math.round(median(trim.map(p=>p.rgb[k]))));return {rgb:[tone,tone,tone],color:'#'+[tone,tone,tone].map(x=>x.toString(16).padStart(2,'0')).join(''),role:'printed-neutral-field',sourceStatistics:{sampleCount:trim.length,medianLuminance:tone,lowQuantile:low,highQuantile:high,sourceRgbMedian:rawMedian,excludedLetterNeighborhood:true,excludedSaturatedReflections:true,trimmedHighlightsAndShadows:true},physicalMetallicInkVerified:false,appearanceAdaptation:true};}

function extract(raw,w,h,c,trace=()=>{}){
 const geometry=ringGeometry(raw,w,h,c,trace),map=geometry?.sourceMap||{cx:c.cx,cy:c.cy,m00:c.rx,m01:0,m10:0,m11:c.ry},diameter=Math.round(2*Math.sqrt(Math.abs(map.m00*map.m11-map.m01*map.m10))),size=diameter+8;if(size<80||size*size>4e6)return null;
 const pixels=new Uint8ClampedArray(size*size*4),values=[],hist=new Float64Array(36),inner=[];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const u=(x-4)/(diameter-1)*2-1,v=(y-4)/(diameter-1)*2-1,r=Math.hypot(u,v),rgb=sample(raw,w,h,map.cx+u*map.m00+v*map.m01,map.cy+u*map.m10+v*map.m11),lo=Math.min(...rgb.slice(0,3)),hi=Math.max(...rgb.slice(0,3)),l=(rgb[0]+rgb[1]+rgb[2])/3,ch=hi-lo,hh=hue(...rgb);values.push({r,rgb,l,ch,h:hh});if(r<.82&&ch>25&&lo<145){hist[Math.floor(hh*36)%36]+=Math.max(1,ch-20);inner.push(values.length-1);}}
 if(inner.length<30)return null;const smooth=Array.from(hist,(_,i)=>hist[(i+35)%36]+hist[i]+hist[(i+1)%36]),peak=smooth.indexOf(Math.max(...smooth)),inkHue=(peak+.5)/36,strong=new Uint8Array(size*size),weak=new Uint8Array(size*size),foreign=new Uint8Array(size*size);
 const luminance=Float32Array.from(values,p=>p.l),local=E.filter(E.filter(luminance,size,size,Math.max(4,Math.round(diameter*.025))),size,size,Math.max(4,Math.round(diameter*.025)),false);
 for(let i=0;i<values.length;i++){const p=values[i],lo=Math.min(...p.rgb.slice(0,3));if(p.r>1.015)continue;const d=distance(p.h,inkHue);strong[i]=p.ch>29&&lo<150&&d<.08&&local[i]-p.l>22?1:0;weak[i]=p.ch>20&&lo<175&&d<.10&&local[i]-p.l>10?1:0;if(p.r<.82&&p.ch>42&&lo<145&&d>.18)foreign[i]=1;}
 const localRGB=[0,1,2].map(k=>E.filter(E.filter(Float32Array.from(values,p=>p.rgb[k]),size,size,Math.max(4,Math.round(diameter*.025))),size,size,Math.max(4,Math.round(diameter*.025)),false)),deltas=values.map((p,i)=>localRGB.map((a,k)=>Math.max(0,a[i]-p.rgb[k]))),seeds=[];for(let i=0;i<strong.length;i++)if(strong[i]&&values[i].r<.82){const n=Math.hypot(...deltas[i]);if(n>20)seeds.push(deltas[i].map(v=>v/n));}if(seeds.length<20)return null;const family=[0,1,2].map(k=>median(seeds.map(p=>p[k]))),fn=Math.hypot(...family);for(let k=0;k<3;k++)family[k]/=fn;trace({stage:'local-absorption-family',family,seeds:seeds.length});
 for(let i=0;i<values.length;i++){if(values[i].r>1.015)continue;const d=deltas[i],n=Math.hypot(...d),similarity=n?d.reduce((a,v,k)=>a+v*family[k],0)/n:0,contrast=local[i]-values[i].l,mean=d.reduce((a,v)=>a+v,0)/3,fmean=family.reduce((a,v)=>a+v,0)/3,dc=d.map(v=>v-mean),fc=family.map(v=>v-fmean),cn=Math.hypot(...dc),cf=Math.hypot(...fc),chromatic=cn&&cf?dc.reduce((a,v,k)=>a+v*fc[k],0)/(cn*cf):0;strong[i]=contrast>16&&similarity>.985&&cn>3&&chromatic>.80?1:0;weak[i]=contrast>7&&similarity>.96&&cn>.7&&chromatic>.10?1:0;}
 if(E.components(foreign,size,size).some(p=>p.pts.length>=12)){trace({stage:'local-emblem-decline',reason:'multiple-unresolved-ink-families'});return null;}
 const components=E.components(weak,size,size),marks=[],ring=[],discarded=[];for(const p of components){const core=p.pts.filter(i=>strong[i]);if(core.length<2){discarded.push(p);continue;}const innerPixels=p.pts.filter(i=>values[i].r<.82).length;if(innerPixels>=3)marks.push(p);else if(p.pts.filter(i=>values[i].r>.86).length/p.pts.length>.95)ring.push(p);else discarded.push(p);}
 const markPixels=marks.reduce((n,p)=>n+p.pts.length,0),box=marks.length?[Math.min(...marks.map(p=>p.box[0])),Math.min(...marks.map(p=>p.box[1])),Math.max(...marks.map(p=>p.box[2])),Math.max(...marks.map(p=>p.box[3]))]:null;
 // An unmarked plate, plain circle, single pictogram or broad reflection is not
 // certified as a multi-line business emblem. Preserve ambiguity as a decline.
 if(marks.length<6||markPixels<diameter*diameter*.018||markPixels>diameter*diameter*.24||!box||box[2]-box[0]<diameter*.38||box[3]-box[1]<diameter*.35)return null;
 const angles=[0,90];for(let a=3;a<=30;a+=3)angles.push(a,-a,90+a,90-a);const projections=angles.map(angle=>{const counts=new Uint32Array(size),r=angle*Math.PI/180;for(const p of marks)for(const i of p.pts){const x=i%size-size/2,y=Math.floor(i/size)-size/2,j=Math.round(y*Math.cos(r)-x*Math.sin(r)+size/2);if(j>=0&&j<size)counts[j]++;}return counts;});const layouts=projections.map((counts,axis)=>{const occupied=Uint8Array.from(counts,n=>n>2?1:0);for(let y=1;y<size-1;y++)if(!occupied[y]){let end=y;while(end<size&&!occupied[end])end++;if(y>0&&occupied[y-1]&&end<size&&end-y<=Math.max(2,Math.round(diameter*.01)))occupied.fill(1,y,end);y=end;}const bands=[];let band=null;for(let y=0;y<size;y++){if(occupied[y]){if(!band){band={top:y,bottom:y,pixels:0};bands.push(band);}band.bottom=y;band.pixels+=counts[y];}else band=null;}return {axis:angles[axis]===0?'horizontal':angles[axis]===90?'vertical':'oblique',angle:angles[axis],bands:bands.filter(b=>b.bottom-b.top>3)};}).filter(p=>p.bands.length>=2&&p.bands.length<=7).sort((a,b)=>Math.abs(a.bands.length-3)-Math.abs(b.bands.length-3));if(!layouts.length)return null;const bands=layouts[0].bands,layoutAxis=layouts[0].axis,layoutAngle=layouts[0].angle;
 const borderLetterPixels=geometry?marks.reduce((n,p)=>n+p.pts.filter(i=>values[i].r>=geometry.repairStart).length,0):0,repairAllowed=!!geometry&&borderLetterPixels===0,selected=repairAllowed?marks:marks.concat(ring),cores=marks.flatMap(p=>p.pts.filter(i=>strong[i])),ink=[0,1,2].map(k=>Math.round(median(cores.map(i=>values[i].rgb[k])))),mask=new Uint8Array(size*size);for(const p of selected)for(const i of p.pts)mask[i]=1;
 const localField=fieldTone(values,mask,size);if(!localField)return null;const letterMask=mask.slice();for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=y*size+x,p=values[i],j=i*4;if(p.r>(geometry?1:1.015))continue;if(repairAllowed&&p.r>geometry.repairStart){mask[i]=Math.abs(p.r-geometry.innerRadius)<=geometry.strokeWidth/2?1:0;}pixels.set(mask[i]?ink:localField.rgb,j);pixels[j+3]=255;}
 // Local exterior annulus proposal only: reject mixed sectors instead of
 // assigning an arbitrary scene color to the customer's entire new package.
 const exterior=[];for(let k=0;k<72;k++){const angle=k/72*Math.PI*2;for(const radius of [1.10,1.16,1.22]){const xx=c.cx+Math.cos(angle)*c.rx*radius,yy=c.cy+Math.sin(angle)*c.ry*radius;if(xx<1||yy<1||xx>w-2||yy>h-2)continue;exterior.push({sector:Math.floor(k/6),rgb:sample(raw,w,h,xx,yy).slice(0,3)});}}let surroundingFieldColor=null,annulusEvidence=null;if(exterior.length>=200){const tone=[0,1,2].map(k=>Math.round(median(exterior.map(p=>p.rgb[k])))),inliers=exterior.filter(p=>Math.hypot(...tone.map((v,k)=>v-p.rgb[k]))<55),sectors=new Set(inliers.map(p=>p.sector));if(inliers.length/exterior.length>.85&&sectors.size===12&&Math.max(...tone)-Math.min(...tone)>30){surroundingFieldColor='#'+tone.map(v=>v.toString(16).padStart(2,'0')).join('');annulusEvidence={basis:'source-local-exterior-annulus',inlierFraction:inliers.length/exterior.length,sectors:12,scope:'local-surrounding-field',wholePackageColorVerified:false};}}
 let inkRoleProposal=null;const sampledMarkColor=ink.slice();if(surroundingFieldColor){const host=[1,3,5].map(i=>parseInt(surroundingFieldColor.slice(i,i+2),16)),hm=host.reduce((a,v)=>a+v,0)/3,im=ink.reduce((a,v)=>a+v,0)/3,den=host.reduce((a,v)=>a+(v-hm)**2,0),gain=den?host.reduce((a,v,k)=>a+(v-hm)*(ink[k]-im),0)/den:0,offset=im-gain*hm,residual=Math.max(...ink.map((v,k)=>Math.abs(v-(gain*host[k]+offset)))),hueGap=distance(hue(...host),hue(...ink));if(gain>.25&&gain<1.8&&offset>-35&&offset<180&&residual<9&&hueGap<.08){inkRoleProposal={method:'source-chromatic-family-under-neutral-illumination',sampledMarkColor:sampledMarkColor.slice(),canonicalColor:surroundingFieldColor,gain,neutralOffset:offset,maxChannelResidual:residual,hueGap,appearanceAdaptation:true,physicalSameInkVerified:false};for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]&&mask[i/4])pixels.set(host,i);ink.splice(0,3,...host);}}
 trace({stage:'local-emblem-marks',marks:marks.length,ringComponents:ring.length,bands:bands.length,pixels:markPixels,ink,surroundingFieldColor});return {data:pixels,width:size,height:size,ink,marks:marks.map(p=>({box:p.box,pixels:p.pts.length})),ring:ring.map(p=>({box:p.box,pixels:p.pts.length})),bands,layoutAxis,layoutAngle,surroundingFieldColor,annulusEvidence,inkRoleProposal,sampledMarkColor,localField,ringGeometry:repairAllowed?{...geometry.evidence,letteringProtected:true,letterPixelsChangedByBorderRepair:0}:{method:'source-pixel-border',adaptation:false,reason:geometry?'lettering-overlaps-border-repair-zone':'insufficient-concentric-evidence',letteringProtected:true,letterPixelsChangedByBorderRepair:0},sourceMap:map,letterMask};
}
async function prepare(image,options={}){
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;}),trace=options.trace||(()=>{}),w=image.width,h=image.height;if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<2||h<2||w*h>4e6)return null;
 const source=make(w,h),sx=source.getContext('2d');sx.drawImage(image,0,0);const raw=sx.getImageData(0,0,w,h).data,scale=Math.min(1,600/Math.max(w,h)),sw=Math.round(w*scale),sh=Math.round(h*scale),scan=new Uint8ClampedArray(sw*sh*4);for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)scan.set(sample(raw,w,h,(x+.5)*w/sw-.5,(y+.5)*h/sh-.5).map(Math.round),(y*sw+x)*4);
 const candidates=detect(scan,sw,sh,trace),results=[];for(const p of candidates){const c={...p,cx:(p.cx+.5)*w/sw-.5,cy:(p.cy+.5)*h/sh-.5,rx:p.rx*w/sw,ry:p.ry*h/sh},r=extract(raw,w,h,c,trace);if(r)results.push({c,r});}if(results.length!==1){trace({stage:'local-emblem-decline',reason:results.length?'multiple-supported-emblems':'no-supported-enclosed-emblem'});return null;}
 const {c,r}=results[0],preserveAspect=r.ringGeometry.method==='source-pixel-border',ow=preserveAspect?Math.round(2*c.rx)+8:r.width,oh=preserveAspect?Math.round(2*c.ry)+8:r.height,out=make(ow,oh),ox=out.getContext('2d'),px=ox.createImageData(ow,oh);if(preserveAspect){for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){const xx=Math.min(r.width-1,Math.round(x/(ow-1)*(r.width-1))),yy=Math.min(r.height-1,Math.round(y/(oh-1)*(r.height-1)));px.data.set(r.data.subarray((yy*r.width+xx)*4,(yy*r.width+xx)*4+4),(y*ow+x)*4);}}else px.data.set(r.data);ox.putImageData(px,0,0);const box=[Math.floor(c.cx-c.rx*1.02),Math.floor(c.cy-c.ry*1.02),Math.ceil(c.cx+c.rx*1.02),Math.ceil(c.cy+c.ry*1.02)],ink='#'+r.ink.map(v=>v.toString(16).padStart(2,'0')).join('');return {canvas:out,background:r.surroundingFieldColor||'#ffffff',surroundingFieldColor:r.surroundingFieldColor,processing:{method:'local-enclosed-emblem',methodVersion:'2',box,sourceCoordinates:'browser-decoded',sourceDimensions:{width:w,height:h},ellipse:{cx:c.cx,cy:c.cy,rx:c.rx,ry:c.ry},sourceQuad:[{x:box[0],y:box[1]},{x:box[2],y:box[1]},{x:box[2],y:box[3]},{x:box[0],y:box[3]}],localFieldPreserved:true,flatFieldProposal:true,outputGeometry:preserveAspect?'source-ellipse-proportions-retained':'source-conic-normalized',retainedRegions:r.marks,retainedRingRegions:r.ring,rows:r.bands,layoutAxis:r.layoutAxis,layoutAngle:r.layoutAngle,canonicalPalette:[...new Set([ink,r.localField.color])],inkColors:[...new Set([ink,r.localField.color].filter(c=>c!=='#ffffff'))],proposedInkCount:new Set([ink,r.localField.color].filter(c=>c!=='#ffffff')).size,localField:r.localField,localFieldColor:r.localField.color,ringGeometry:r.ringGeometry,sourceMap:r.sourceMap,whiteIsSubstrate:true,surroundingFieldColor:r.surroundingFieldColor,annulusEvidence:r.annulusEvidence,surroundingFieldEvidence:r.annulusEvidence?{color:r.surroundingFieldColor,...r.annulusEvidence}:null,inkRoleProposal:r.inkRoleProposal,sampledMarkColor:r.sampledMarkColor,appearanceApprovalRequired:true,requiresApproval:true,orientation:{sourceReadingDirectionRetained:true,semanticReadingDirectionVerified:false},maskBasis:'Independently enclosed light ellipse with source-connected contrasting chromatic marks; flat source-median ink, no invented text',transforms:['browser-decode','independent local enclosed-field detection','local ellipse normalization','source-connected chromatic marking mask','source-derived neutral field and flat ink proposal','evidence-qualified concentric border repair; lettering mask protected','proportional product placement'],limitations:['Appearance proposal only: local neutral field tone is source-derived; metallic ink, foil and substrate process are not certified.','Supported ring conics provide an affine appearance normalization; exact physical perspective is not recovered. Unsupported borders are not geometrically completed.','Every word, border and small detail must be compared with the original; no OCR or semantic completeness claim.','Exterior field color is a local source proposal, not proof of whole-package color or customer intent.']}};
}
const api={prepare,detect,extract};if(node)module.exports=api;else root.LocalEmblem=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Bounded local-emblem fallback. No service calls or semantic text generation. */
(function(root){'use strict';
const METHOD='source-independent-emblem-proposal-v2';
const hex=rgb=>'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),v=>v.toString(16).padStart(2,'0')).join('');
function make(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function palette(data){const colors=new Set();for(let i=0;i<data.length;i+=4){if(data[i+3]!==255||data[i]===255&&data[i+1]===255&&data[i+2]===255)continue;colors.add(hex([data[i],data[i+1],data[i+2]]));if(colors.size>3)return null;}return colors.size?[...colors].sort():null;}
function diagnostic(stage,reason){root.recordProcessingDiagnostic?.('independent-emblem:'+stage,reason);}
async function prepare(current){
 if(!root.LocalEmblem||!current()||!state.designBlocked||!state.sourcePhoto||state.logo||state.photoLayout)return false;
 const original=state.sourcePhoto,session=processingSession.getState(),source=session.source,operation=session.operationId;
 if(!/^[a-f0-9]{64}$/i.test(source?.sha256||''))return false;
 const live=()=>current()&&state.sourcePhoto===original&&processingSession.getState().operationId===operation&&processingSession.getState().source?.sha256===source.sha256;
 const decline=reason=>{diagnostic('validation',reason);return false;};
 try{
  const image=await loadImage(original);if(!live())return false;
  const result=await LocalEmblem.prepare(image,{createCanvas:make,trace:event=>diagnostic(event.stage||'detector',event.reason||JSON.stringify(event))});if(!live())return false;
  if(!result?.canvas)return decline(result?.reason||'no-unambiguous-local-emblem');
  const frame=frameOfContext(),p=result.processing,box=p?.box,output=result.canvas,w=output.width,h=output.height;
  if(!frame||frame.width!==image.width||frame.height!==image.height||!p?.localFieldPreserved||!p.flatFieldProposal||p.requiresApproval!==true||!Array.isArray(box)||box.length!==4||!box.every(Number.isFinite)||box[0]<0||box[1]<0||box[2]>frame.width||box[3]>frame.height||box[2]<=box[0]||box[3]<=box[1])return decline('missing-source-region-contract');
  if(!Number.isInteger(w)||!Number.isInteger(h)||w<2||h<2||w*h>4000000)return decline('unsupported-output-size');
  const pixels=output.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,colors=palette(pixels);if(!colors)return decline('not-a-one-to-three-flat-ink-proposal');
  const encoded=output.toDataURL('image/png'),decoded=await loadImage(encoded);if(!live())return false;
  const roundtrip=make(w,h),rc=roundtrip.getContext('2d');rc.drawImage(decoded,0,0);const actual=rc.getImageData(0,0,w,h).data;
  if(!verifyFlatProposalRoundtrip(pixels,actual)||JSON.stringify(palette(actual))!==JSON.stringify(colors))return decline('PNG-palette-or-alpha-mismatch');
  const sourceCanvas=make(image.width,image.height),sc=sourceCanvas.getContext('2d');sc.drawImage(image,0,0);
  const [sourceHash,outputHash]=await Promise.all([hash(sc.getImageData(0,0,image.width,image.height).data),hash(actual)]);if(!live())return false;
  const host=p.surroundingFieldEvidence||p.annulusEvidence,hostColor=host?.color||p.surroundingFieldColor,requestedGround=/^#[a-f0-9]{6}$/i.test(result.background||'')?result.background.toLowerCase():'#ffffff';
  const boundedHost=host?.basis==='source-local-exterior-annulus'&&host.scope==='local-surrounding-field'&&Number.isFinite(host.inlierFraction)&&host.inlierFraction>=.7&&host.sectors>=8&&hostColor?.toLowerCase()===requestedGround;
  const background=state.bgSource==='manual'?state.bg:requestedGround==='#ffffff'||boundedHost?requestedGround:'#ffffff';
  if(requestedGround!=='#ffffff'&&!boundedHost&&state.bgSource!=='manual')diagnostic('ground','host-field-unverified-white-default');
  if(new Set([...colors,...(background==='#ffffff'?[]:[background])]).size>3)return decline('combined-palette-over-three');
  state.flexoOriginalLogo=original;state.logo=encoded;logoImg=decoded;processedLogo=null;processedKey=null;
  state.sourcePhoto=null;state.photoLayout=null;photoImg=null;state.sourceKind='independent-emblem';state.quoteSource='uploaded-artwork';state.removed=false;state.designBlocked=false;state.extractionSourceLimited=false;state.screenSelectionRequired=false;state.extractionApproximate=false;state.extractionApprovalRequired=true;state.nativeContentReviewRequired=true;
  state.removeWhite=false;state.recolor=false;state.recolorApplied=false;state.bg=background;state.bgPantone=state.bgSource==='manual'?state.bgPantone:'';state.bgSource=state.bgSource==='manual'?'manual':'independent-emblem-proposal';
  state.groundScope={sourceIdentity:source.sha256,packageColor:background,scope:'package',basis:'independent-emblem-appearance-proposal',customerChosen:state.bgSource==='manual',sourceGroundVerified:false,requiresReview:true,preserveLocalPanel:true,mayPlaceArtwork:true,allowColorRemoval:false};
  state.bgDecisionPending=false;state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255],maskAllowed:false};state.photoPlacementProfile=null;state.sourceGroundPlacement=null;state.restoredGroundCandidate=null;state.size=90;state.rotation=0;const area=currentPrintArea();state.x=(area.left+area.right)/2;state.y=(area.top+area.bottom)/2;
  const flatPrintProposal={method:'source-flat-flexo-proposal-v1',adaptationMethod:METHOD,sourceSHA256:source.sha256,sourcePixelSHA256:sourceHash,outputPixelSHA256:outputHash,renderedPixelsVerified:true,width:w,height:h,actualProposedPalette:colors,proposedInkCount:colors.length,groundRgb:background,localFieldColor:p.localField?.color||null,algorithmRevision:p.methodVersion||'2',whiteIsSubstrate:true,alphaUnchanged:true,originalKnownActualInkCount:null,physicalInksConfirmed:false};
  markProcessingOutput();root.ReferenceRecovery?.clear();stageProcessingResult(METHOD,'2',box,{maskBasis:'Source-derived local emblem mask; source-derived local field is an explicit flat appearance proposal, not measured metal/substrate.',transforms:p.transforms||[],limitations:p.limitations||[],extra:{contentReviewRequired:true,independentEmblem:p,flatPrintProposal}});
  diagnostic('result','proposal-ready');printInkKey=null;invalidateQuote();return true;
 }catch(error){return live()?decline(error?.message||'local-emblem-processing-error'):false;}
}
function restoreGroundIntent(design){const record=state.processingResult,live=processingSession.getState(),p=record?.flatPrintProposal;if(record?.method!==METHOD||!state.logo||!logoImg||live.source?.sha256!==p?.sourceSHA256||record.source?.sha256!==p?.sourceSHA256||live.result?.method!==METHOD||live.result?.flatPrintProposal?.outputPixelSHA256!==p?.outputPixelSHA256||logoImg.width!==p?.width||logoImg.height!==p?.height||SourceGroundScope.restoreIntent(design).customerChoice)return false;if(!/^#[a-f0-9]{6}$/i.test(p?.groundRgb||''))return false;state.bg=p.groundRgb;state.bgSource='independent-emblem-proposal';state.bgPantone='';state.groundScope={sourceIdentity:p.sourceSHA256,packageColor:state.bg,scope:'package',basis:'independent-emblem-appearance-proposal',customerChosen:false,sourceGroundVerified:false};state.restoredGroundCandidate=null;return true;}
root.IndependentEmblemUI=Object.freeze({prepare,restoreGroundIntent,METHOD});
})(globalThis);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Shared browser/Node image module. */
/* Bounded two-tone source isocontours. No OCR, substitute font or invented strokes. */
(function(root){'use strict';
const node=typeof module!=='undefined',B=node?require('./background.js'):root.BackgroundAnalysis,E=node?require('./ink-extraction.js'):root.LocalInkExtraction;
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)],hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function topology(mask,w,h){const parts=E.components(mask,w,h),inverse=Uint8Array.from(mask,v=>1-v),holes=E.components(inverse,w,h).filter(p=>p.box[0]>0&&p.box[1]>0&&p.box[2]<w&&p.box[3]<h);return {components:parts,holes:holes.length};}
function analyze(data,w,h,trace=()=>{}){
 const reject=reason=>{trace({stage:'lowres-wordmark-decline',reason});return null;};if(!data||data.length!==w*h*4||Math.min(w,h)<32||Math.max(w,h)>320||Math.max(w,h)<64||w*h>65000)return reject('outside-small-raster-scope');for(let i=3;i<data.length;i+=4)if(data[i]<250)return reject('native-alpha-not-this-route');
 const detection=B.analyze(data,w,h),flat=B.inspectFlatGraphic(data,w,h),surface=B.inspectSurface(data,w,h,detection);if(!['white','color'].includes(detection.kind)||!detection.rgb||detection.connected<.65||detection.confidence<.80||!flat.flatGraphic||surface.photoLike)return reject('not-a-bounded-flat-ground');
 const bg=detection.rgb.slice(),ranked=[];for(let i=0;i<w*h;i++){const rgb=Array.from(data.subarray(i*4,i*4+3)),d=Math.hypot(...rgb.map((v,k)=>v-bg[k]));if(d>65)ranked.push({i,rgb,d});}if(ranked.length<20||ranked.length>w*h*.35)return reject('no-sparse-contrasting-wordmark');ranked.sort((a,b)=>b.d-a.d);const peak=ranked.slice(0,Math.max(5,Math.ceil(ranked.length*.04))),sampledForeground=[0,1,2].map(k=>Math.round(median(peak.map(p=>p.rgb[k])))),neutralLight=Math.min(...sampledForeground)>=230&&Math.max(...sampledForeground)-Math.min(...sampledForeground)<16,fg=neutralLight?[255,255,255]:sampledForeground.slice(),v=fg.map((n,k)=>n-bg[k]),den=v.reduce((a,n)=>a+n*n,0);if(den<10000)return reject('insufficient-source-contrast');
 const alpha=new Float32Array(w*h),residual=new Float32Array(w*h),foreign=new Uint8Array(w*h);let bad=0,backgroundCount=0;for(let i=0;i<w*h;i++){const rgb=Array.from(data.subarray(i*4,i*4+3)),t=rgb.reduce((a,n,k)=>a+(n-bg[k])*v[k],0)/den,clamped=Math.max(0,Math.min(1,t));alpha[i]=clamped;residual[i]=Math.hypot(...rgb.map((n,k)=>n-bg[k]-t*v[k]));if(clamped>.15&&residual[i]>18){foreign[i]=1;bad++;}if(Math.hypot(...rgb.map((n,k)=>n-bg[k]))<12)backgroundCount++;}
 if(backgroundCount/(w*h)<.65)return reject('insufficient-uniform-native-ground');const foreignParts=E.components(foreign,w,h),edgeWidth=2,interiorForeign=foreignParts.filter(p=>p.pts.length>=2&&!(p.box[2]<=edgeWidth||p.box[0]>=w-edgeWidth||p.box[3]<=edgeWidth||p.box[1]>=h-edgeWidth));if(interiorForeign.length||bad>w*h*.025)return reject('additional-color-family-or-photo');
 const threshold=.32,mask=Uint8Array.from(alpha,(a,i)=>a>=threshold&&residual[i]<=18?1:0),t=topology(mask,w,h),parts=t.components;if(parts.length<2||parts.length>40)return reject('unsupported-component-layout');if(parts.some(p=>p.pts.length<2||p.box[0]<2||p.box[1]<2||p.box[2]>w-2||p.box[3]>h-2))return reject('clipped-or-single-pixel-ambiguity');
 const coverage=parts.reduce((n,p)=>n+p.pts.length,0)/(w*h);if(coverage<.012||coverage>.30)return reject('unsupported-ink-density');const bounds=[Math.min(...parts.map(p=>p.box[0])),Math.min(...parts.map(p=>p.box[1])),Math.max(...parts.map(p=>p.box[2])),Math.max(...parts.map(p=>p.box[3]))],bw=bounds[2]-bounds[0],bh=bounds[3]-bounds[1];if(Math.max(bw,bh)/Math.min(bw,bh)<1.5)return reject('not-an-elongated-wordmark');
 // Broad multi-level fills are not antialias and cannot be collapsed as letters.
 let interior=0,intermediateInterior=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!mask[i])continue;if([i-1,i+1,i-w,i+w].every(j=>mask[j])){interior++;if(alpha[i]<.72)intermediateInterior++;}}if(interior>30&&intermediateInterior/interior>.65)return reject('broad-intermediate-tone-not-antialias');
 trace({stage:'lowres-wordmark-source',background:hex(bg),foreground:hex(fg),sampledForeground,components:parts.length,holes:t.holes,bounds,coverage});return {bg,fg,sampledForeground,neutralLight,alpha,residual,mask,parts,holes:t.holes,bounds,threshold,detection,flat,coverage,foreignBoundaryPixels:bad};
}
function cubic(a,b,c,d,t){return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));}
function interpolate(a,w,h,x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,rows=[];for(let dy=-1;dy<=2;dy++){const yy=Math.max(0,Math.min(h-1,iy+dy)),v=[];for(let dx=-1;dx<=2;dx++)v.push(a[yy*w+Math.max(0,Math.min(w-1,ix+dx))]);rows.push(cubic(...v,fx));}return Math.max(0,Math.min(1,cubic(...rows,fy)));}
function reconstruct(plan,w,h,scale){
 const coverageAlpha=Float32Array.from(plan.alpha,(a,i)=>plan.residual[i]<=18?a:0),support=E.filter(plan.mask,w,h,2),coverageArea=plan.alpha.reduce((n,v,i)=>n+(support[i]&&plan.residual[i]<=18?v:0),0),ow=w*scale,oh=h*scale,field=new Float32Array(ow*oh);for(let y=0;y<oh;y++)for(let x=0;x<ow;x++)field[y*ow+x]=interpolate(coverageAlpha,w,h,(x+.5)/scale-.5,(y+.5)/scale-.5);
 const histogram=new Uint32Array(1025);for(const v of field)histogram[Math.round(v*1024)]++;const target=coverageArea*scale*scale;let accumulated=0,ideal=.5;for(let k=1024;k>0;k--){accumulated+=histogram[k];if(accumulated>=target){ideal=k/1024;break;}}const thresholds=[0,-.015,.015,-.03,.03,-.045,.045,-.06,.06].map(d=>Math.max(.24,Math.min(.65,ideal+d)));for(const threshold of thresholds){const mask=Uint8Array.from(field,v=>v>=threshold?1:0),t=topology(mask,ow,oh);if(t.components.length!==plan.parts.length||t.holes!==plan.holes)continue;let cores=0,retained=0;const witnesses=[];for(const p of plan.parts){let count=0;for(const i of p.pts){if(plan.alpha[i]<.55)continue;cores++;const x=Math.floor((i%w+.5)*scale),y=Math.floor((Math.floor(i/w)+.5)*scale);if(mask[Math.min(oh-1,y)*ow+Math.min(ow-1,x)]){retained++;count++;}}witnesses.push(count);}if(witnesses.some(n=>!n)||retained/Math.max(1,cores)<.995)continue;const outputCoverageArea=mask.reduce((n,v)=>n+v,0)/(scale*scale),areaError=Math.abs(outputCoverageArea-coverageArea)/coverageArea;if(areaError>.18)continue;return {mask,width:ow,height:oh,threshold,topology:{sourceComponents:plan.parts.length,outputComponents:t.components.length,sourceHoles:plan.holes,outputHoles:t.holes,corePixels:cores,retainedCorePixels:retained,componentCoreWitnesses:witnesses,sourceCoverageArea:coverageArea,outputCoverageArea,coverageAreaRelativeError:areaError,thresholdBasis:'source-matte-coverage-area-with-topology-guard',passed:true}};}return null;
}
async function prepare(image,options={}){
 const make=options.createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;}),trace=options.trace||(()=>{}),w=image.width,h=image.height;if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<32||h<32||Math.max(w,h)>320)return null;const source=make(w,h),sx=source.getContext('2d');sx.drawImage(image,0,0);const raw=sx.getImageData(0,0,w,h).data,plan=analyze(raw,w,h,trace);if(!plan)return null;const scale=Math.max(3,Math.min(8,Math.floor(1200/Math.max(w,h)))),result=reconstruct(plan,w,h,scale);if(!result){trace({stage:'lowres-wordmark-decline',reason:'source-topology-not-preserved'});return null;}const output=make(result.width,result.height),ox=output.getContext('2d'),pixels=ox.createImageData(result.width,result.height),glyph=make(result.width,result.height),gx=glyph.getContext('2d'),gp=gx.createImageData(result.width,result.height);for(let i=0;i<result.mask.length;i++){const rgb=result.mask[i]?plan.fg:plan.bg;pixels.data.set(rgb,i*4);pixels.data[i*4+3]=255;if(result.mask[i]){gp.data.set(plan.fg,i*4);gp.data[i*4+3]=255;}}ox.putImageData(pixels,0,0);gx.putImageData(gp,0,0);const palette=[...new Set([hex(plan.bg),hex(plan.fg)])],inkColors=palette.filter(c=>c!=='#ffffff');return {canvas:output,glyphCanvas:glyph,background:hex(plan.bg),processing:{method:'source-contour-wordmark',methodVersion:'1',box:[0,0,w,h],sourceDimensions:{width:w,height:h},sourceCoordinates:'browser-decoded',sourceGround:hex(plan.bg),foregroundColor:hex(plan.fg),foregroundBounds:plan.bounds,canonicalPalette:palette,inkColors,proposedInkCount:inkColors.length,whiteIsSubstrate:true,appearanceApprovalRequired:true,requiresApproval:true,scale,matteEvidence:{basis:'bounded-flat-two-tone-source-color-line',sourceForegroundSample:plan.sampledForeground,neutralLightProposal:plan.neutralLight,sourceGroundEvidence:{kind:plan.detection.kind,reason:plan.detection.reason,connected:plan.detection.connected},isocontourThreshold:result.threshold,sourceCoverage:plan.coverage,boundaryArtifactPixels:plan.foreignBoundaryPixels,sourceComponents:plan.parts.map(p=>({box:p.box,pixels:p.pts.length})),sourcePixelsModified:false},topologyAudit:result.topology,transforms:['source-flat-ground-evidence','source-color-line-coverage-matte','subpixel-cubic-isocontour-reconstruction','component-hole-and-thin-core-preservation-audit','exact-two-tone-high-resolution-render'],limitations:['Source-derived appearance clarification, not recovered original vector artwork.','No OCR, substitute font, stroke completion or invented detail.','Fine source uncertainty remains; compare accents, dots, crossbars and every letter before approving.','The flat proposed palette is not certification of original physical inks.']}};
}
const api={prepare,analyze,reconstruct};if(node)module.exports=api;else root.LowResWordmark=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Source-bound small flat wordmark proposal. Original file and customer ground intent remain unchanged. */
(function(root){'use strict';
const METHOD='source-lowres-wordmark-proposal-v1';
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),v=>v.toString(16).padStart(2,'0')).join('');
async function prepare(current){
 const evidence=state.bgDetection?.packageGroundProposal,smallFlat=evidence?.fullBleed===true&&evidence.flatGraphic===true&&evidence.opaque===true&&Math.min(evidence.width,evidence.height)>=32&&Math.min(evidence.width,evidence.height)<64&&evidence.width*evidence.height<=32000;
 if(!root.LowResWordmark||!current()||!state.logo||!logoImg||state.photoLayout||state.designBlocked||state.extractionApproximate||state.screenCropApplied||state.technicalFrameProposed||state.recolorApplied||processingContext?.pending?.method||!smallFlat)return false;
 const session=processingSession.getState(),source=session.source,operation=session.operationId,original=state.logo,input=logoImg;
 if(!/^[a-f0-9]{64}$/i.test(source?.sha256||'')||evidence.sourceIdentity!==source.sha256)return false;
 const live=()=>current()&&state.logo===original&&logoImg===input&&processingSession.getState().operationId===operation&&processingSession.getState().source?.sha256===source.sha256;
 const decline=reason=>{root.recordProcessingDiagnostic?.('lowres-wordmark',reason);return false;};
 try{
  const result=await LowResWordmark.prepare(input,{createCanvas:make});if(!live())return false;
  const canvas=result?.canvas,p=result?.processing,frame=frameOfContext();
  if(!canvas||!p||!frame||frame.width!==input.width||frame.height!==input.height||!Array.isArray(p.box)||p.box.length!==4||p.box.some((v,i)=>v!==[0,0,frame.width,frame.height][i])||p.appearanceApprovalRequired!==true)return decline('missing-source-frame-contract');
  const audit=p.topologyAudit;if(audit?.passed!==true||audit.sourceComponents!==audit.outputComponents||audit.sourceHoles!==audit.outputHoles||!(audit.corePixels>0)||audit.retainedCorePixels/audit.corePixels<.995)return decline('missing-source-topology-audit');
  if(canvas.width<input.width||canvas.height<input.height||canvas.width*canvas.height>4000000||Math.abs(canvas.width/canvas.height-input.width/input.height)>.02)return decline('invalid-output-geometry');
  const before=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data,colors=new Set();
  for(let i=0;i<before.length;i+=4){if(before[i+3]!==255)return decline('nonopaque-field-output');if(before[i]===255&&before[i+1]===255&&before[i+2]===255)continue;colors.add('#'+Array.from(before.subarray(i,i+3),v=>v.toString(16).padStart(2,'0')).join(''));}
  if(colors.size<1||colors.size>2||!colors.has(state.bgDetection.color.toLowerCase()))return decline('output-does-not-match-original-ground-role');
  const encoded=canvas.toDataURL('image/png'),decoded=await loadImage(encoded);if(!live())return false;
  const check=make(canvas.width,canvas.height);check.getContext('2d').drawImage(decoded,0,0);const actual=check.getContext('2d').getImageData(0,0,check.width,check.height).data;
  if(!verifyFlatProposalRoundtrip(before,actual))return decline('PNG-roundtrip-mismatch');
  const originalCanvas=make(input.width,input.height);originalCanvas.getContext('2d').drawImage(input,0,0);
  const [sourceHash,outputHash]=await Promise.all([hash(originalCanvas.getContext('2d').getImageData(0,0,input.width,input.height).data),hash(actual)]);if(!live())return false;
  const b=p.foregroundBounds;if(Array.isArray(b)&&b.length===4&&b.every(Number.isFinite)&&b[0]>=0&&b[1]>=0&&b[2]<=frame.width&&b[3]<=frame.height&&b[2]>b[0]&&b[3]>b[1])state.bgDetection={...state.bgDetection,packageGroundProposal:{...evidence,foregroundBounds:{left:b[0],top:b[1],right:b[2],bottom:b[3]},foregroundBasis:'source-matte-all-components'}};
  state.flexoOriginalLogo=original;state.logo=encoded;logoImg=decoded;processedLogo=null;processedKey=null;state.removeWhite=false;state.recolor=false;state.recolorApplied=false;state.extractionApprovalRequired=true;state.nativeContentReviewRequired=true;state.extractionApproximate=false;
  const flatPrintProposal={method:'source-flat-flexo-proposal-v1',adaptationMethod:METHOD,algorithmRevision:p.methodVersion||'1',sourceSHA256:source.sha256,sourcePixelSHA256:sourceHash,outputPixelSHA256:outputHash,renderedPixelsVerified:true,width:canvas.width,height:canvas.height,actualProposedPalette:[...colors],proposedInkCount:colors.size,groundRgb:state.bg,whiteIsSubstrate:true,alphaUnchanged:true,originalKnownActualInkCount:null,physicalInksConfirmed:false};
  stageProcessingResult(METHOD,'1',p.box,{maskBasis:p.maskBasis||'Bounded source-derived wordmark matte; no typeface substitution.',transforms:p.transforms||[],limitations:p.limitations||[],extra:{contentReviewRequired:true,lowResWordmark:p,flatPrintProposal}});
  printInkKey=null;invalidateQuote();return true;
 }catch(error){return live()?decline(error?.message||'wordmark-proposal-failed'):false;}
}
root.LowResWordmarkUI=Object.freeze({prepare,METHOD});
})(globalThis);
;
/* Özgün logo renkleri ile önerilen düz renkli önizleme arasındaki renk eşlemesi (denetim Y6).
 * Yalnız ekranda açıklama içindir; fiziksel baskı ayrımı veya Pantone eşlemesi değildir. */
(function(root){'use strict';
const hex=c=>'#'+c.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
const parse=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):null;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
// Belirgin renk değişimi eşiği (RGB uzaklığı). Küçük ton düzeltmeleri "uyarlama" sayılmaz.
const CHANGE_THRESHOLD=60;
// Kaba Türkçe renk adı; emin olunamayan tonlarda boş döner (o zaman yalnız örnek kutucuk + kod gösterilir).
function colorName(value){
 const c=parse(value);if(!c)return '';
 const [r,g,b]=c.map(v=>v/255),max=Math.max(r,g,b),min=Math.min(r,g,b),l=(max+min)/2,d=max-min,s=d===0?0:d/(1-Math.abs(2*l-1));
 if(max<.16)return 'Siyah';
 if(s<.18||d<.08)return l>.93?'Beyaz':'Gri';
 let h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;
 if(h<15||h>=345)return l<.3?'Bordo':'Kırmızı';
 if(h<45)return l<.35?'Kahverengi':'Turuncu';
 if(h<70)return 'Sarı';
 if(h<165)return 'Yeşil';
 if(h<195)return 'Turkuaz';
 if(h<250)return l<.25?'Lacivert':'Mavi';
 if(h<290)return 'Mor';
 return 'Pembe';
}
// Her özgün renk için, o renge yakın özgün piksellerin önizlemede en çok aldığı renk.
function mapping(original,proposal,width,height,originalColors){
 const colors=(Array.isArray(originalColors)?originalColors:[]).map(parse).filter(Boolean);
 if(!colors.length||!original||!proposal||original.length!==proposal.length||original.length!==width*height*4)return [];
 const tallies=colors.map(()=>new Map()),step=Math.max(1,Math.floor(Math.sqrt(width*height/250000)));
 for(let y=0;y<height;y+=step)for(let x=0;x<width;x+=step){
  const i=(y*width+x)*4;if(original[i+3]<245||proposal[i+3]<245)continue;
  const px=[original[i],original[i+1],original[i+2]];let best=-1,bestD=Infinity;
  colors.forEach((c,k)=>{const dd=distance(px,c);if(dd<bestD){bestD=dd;best=k;}});
  if(bestD>24)continue;
  const key=hex([proposal[i],proposal[i+1],proposal[i+2]]),t=tallies[best];t.set(key,(t.get(key)||0)+1);
 }
 return colors.map((c,k)=>{const entries=[...tallies[k].entries()].sort((a,b)=>b[1]-a[1]);return entries.length?{from:hex(c),to:entries[0][0]}:null;}).filter(Boolean);
}
// Uyarlama yoksa null. Varsa özgün/önerilen renk sayısı ve gösterilecek değişimler.
// Değişim: belirgin renk kayması ya da başka bir özgün renkle aynı renge birleştirilen renk
// (birleşen gruptaki hedefe en yakın renk "korunan" sayılır).
function summarize(map,originalInkCount,proposedInkCount){
 if(!Array.isArray(map)||!Number.isInteger(originalInkCount)||!Number.isInteger(proposedInkCount))return null;
 const changes=[];
 const byTarget=new Map();for(const m of map){if(!byTarget.has(m.to))byTarget.set(m.to,[]);byTarget.get(m.to).push(m);}
 for(const [to,group] of byTarget){
  const target=parse(to),kept=group.reduce((a,b)=>distance(parse(a.from),target)<=distance(parse(b.from),target)?a:b);
  for(const m of group){if(m.from===to)continue;if((group.length>1&&m!==kept)||distance(parse(m.from),target)>CHANGE_THRESHOLD)changes.push({from:m.from,to:m.to});}
 }
 if(!changes.length&&originalInkCount<=proposedInkCount)return null;
 return {originalInkCount,proposedInkCount,changes:changes.slice(0,8)};
}
// "Yeşil #00843D" ya da adı yoksa yalnız "#00843D".
const label=value=>{const name=colorName(value);return (name?name+' ':'')+String(value).toUpperCase();};
function changeText(change){return label(change.from)+' → '+label(change.to);}
function headline(summary){return summary.originalInkCount>summary.proposedInkCount?`Özgün logo ${summary.originalInkCount} renk; teklif ${summary.proposedInkCount} renkle hazırlandı.`:'Logo renklerinden bazıları önizleme için uyarlandı.';}
// WhatsApp mesajı (kişisel veri içermez).
function contactMessage(summary,product){
 const lines=['Merhaba, logomu özgün renkleriyle bastırmayı görüşmek istiyorum.'];
 if(typeof product==='string'&&product.trim())lines.push('Ürün: '+product.replace(/[\r\n\t]+/g,' ').trim().slice(0,140));
 lines.push(`Özgün logo: ${summary.originalInkCount} renk`,`Önizlemedeki uyarlama: ${summary.proposedInkCount} renk`);
 return lines.join('\n');
}
const api=Object.freeze({colorName,mapping,summarize,changeText,headline,contactMessage,CHANGE_THRESHOLD});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.InkAdaptation=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Source-derived flat-ink proposal; never an original-ink certification. */
(function(root){'use strict';
const METHOD='source-flat-flexo-proposal-v1';
let localDiagnostic=null;
async function prepare(current,{allowReferenceRecovery=false,ingressMode='unknown'}={}){
 const session=processingSession.getState(),diagnostic={operationId:session.operationId,sourceSHA256:session.source?.sha256||null,mode:ingressMode,reason:'checking'};localDiagnostic=diagnostic;const decline=reason=>{diagnostic.reason=reason;return false;};
 if(root.LowResWordmarkUI&&await root.LowResWordmarkUI.prepare(current)){diagnostic.reason='proposal-ready';return true;}
 // Native artwork with source-bound package ground already has its own ink-role
 // evidence. Quantizing it again changes the source and can count that ground twice.
 const ground=state.groundScope;
 if(!state.designBlocked&&state.logo&&!state.photoLayout&&ground?.sourceIdentity===session.source?.sha256&&(ground.packageGroundProposed||ground.sourceGroundVerified))return decline('source-ground-artwork-preserved');
 const fallback=allowReferenceRecovery&&state.designBlocked&&!state.logo&&!state.photoLayout&&!!state.sourcePhoto&&['unsupported','photo-region'].includes(state.sourceKind);
 if(fallback&&root.AdaptedPhotoUI&&await root.AdaptedPhotoUI.prepare(current)){diagnostic.reason='proposal-ready';return true;}
 if(fallback&&root.IndependentEmblemUI&&await root.IndependentEmblemUI.prepare(current)){diagnostic.reason='proposal-ready';return true;}
 if(!root.FlexoDesignProposal||!current()||(!fallback&&(!state.logo||!logoImg||state.photoLayout||state.designBlocked||state.extractionApproximate||state.screenCropApplied||state.technicalFrameProposed||state.extractionSourceLimited||state.recolorApplied||processingContext?.pending?.method||!['white','transparent','ambiguous'].includes(state.bgDetection?.kind))))return decline('source-route-ineligible');
 const source=processingSession.getState().source;if(!/^[a-f0-9]{64}$/i.test(source?.sha256||''))return decline('source-identity-unavailable');
 const img=fallback?await loadImage(state.sourcePhoto):prepareLogo();if(!current())return decline('operation-replaced');
 // Full pages must never become a flat-ink logo merely by palette reduction.
 if(typeof SourceContext==='undefined'||SourceContext.inspectImage(img))return decline('source-context-excluded');
 const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
 // Çok büyük fotoğrafın küçük çalışma kopyası (processing-lifecycle) özgün boyutuyla değerlendirilir: önceki davranış aynen kalır.
 if(c.width*c.height>4000000||(root.HijyenLabWorkingPixels?.(typeof lastUploadedFile==='undefined'?null:lastUploadedFile)||0)>4000000)return decline('pixel-limit');
 const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);const before=cx.getImageData(0,0,c.width,c.height);
 const estimate=PrintInks.estimate(before.data,c.width,c.height,{acceptedArtwork:true});
 // Source geometry/texture evidence, not the original ink estimator, decides
 // eligibility. Flat 4+ colors, JPEG and gradients all use the same proposal.
 if(estimate.contentEvidence?.content==='photographic')return decline('photographic-source-needs-review');
 const proposal=await FlexoDesignProposal.propose(before.data,c.width,c.height,{sourceSHA256:source.sha256});if(!current())return decline('operation-replaced');if(!proposal.applied)return decline(proposal.reason||'proposal-declined');
 cx.putImageData(new ImageData(proposal.data,c.width,c.height),0,0);const encoded=c.toDataURL('image/png'),decoded=await loadImage(encoded);if(!current())return decline('operation-replaced');
 cx.clearRect(0,0,c.width,c.height);cx.drawImage(decoded,0,0);const actual=cx.getImageData(0,0,c.width,c.height).data;
 if(!verifyFlatProposalRoundtrip(proposal.data,actual))return decline('PNG-roundtrip-mismatch');
 const digest=await crypto.subtle.digest('SHA-256',actual);if(!current())return decline('operation-replaced');
 const actualHash=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
 const original=fallback?state.sourcePhoto:state.logo;state.flexoOriginalLogo=original;state.logo=encoded;logoImg=decoded;processedLogo=null;processedKey=null;
 if(fallback){state.designBlocked=false;state.extractionSourceLimited=false;state.screenSelectionRequired=false;state.sourceKind='logo';state.sourcePhoto=null;state.photoLayout=null;state.removed=false;state.quoteSource='uploaded-artwork';if(state.bgSource!=='manual'){state.bg='#ffffff';state.bgPantone='';state.bgSource='scope-white-default';}state.bgDecisionPending=false;photoImg=null;markProcessingOutput();globalThis.ReferenceRecovery?.clear();}
 state.bgDetection={kind:'transparent',color:'#ffffff',rgb:[255,255,255],maskAllowed:false};state.removeWhite=false;
 state.extractionApprovalRequired=true;state.nativeContentReviewRequired=true;state.extractionApproximate=false;state.recolor=false;state.recolorApplied=false;
 const frame=frameOfContext(),flatPrintProposal={...proposal.metadata,proposalPixelSHA256:proposal.metadata.outputPixelSHA256,outputPixelSHA256:actualHash,renderedPixelsVerified:true,originalKnownActualInkCount:estimate.uncertain===false?estimate.count:null};
 // Özgün renk → önerilen renk eşlemesi; uyarlama varsa önizlemenin altında açıkça gösterilir (denetim Y6).
 const originalColors=estimate.uncertain===false&&Array.isArray(estimate.colors)?estimate.colors:null;
 flatPrintProposal.originalInkAdaptation=originalColors&&root.InkAdaptation?root.InkAdaptation.summarize(root.InkAdaptation.mapping(before.data,proposal.data,c.width,c.height,originalColors),estimate.count,proposal.metadata.proposedInkCount):null;
 stageProcessingResult(METHOD,'v1',[0,0,frame.width,frame.height],{maskBasis:'Existing prepared artwork geometry and alpha retained; source RGB replaced by explicit proposal inks.',transforms:['browser-decode','existing-native-artwork-preparation','source-derived-flat-ink-proposal','verified-PNG-roundtrip','aspect-safe-fit'],limitations:['Proposed flat-color reinterpretation; original remains available.','Not physical spot separation, print master or production approval.'],extra:{contentReviewRequired:true,flatPrintProposal}});
 diagnostic.reason='proposal-ready';printInkKey=null;invalidateQuote();return true;
}
const panel=document.createElement('details');panel.id='flexoProposalNote';panel.className='simpleDetails';panel.hidden=true;panel.innerHTML='<summary>Özgün görselle karşılaştır</summary><p id="flexoProposalExplanation">Görselinizin renkleri ambalaj önizlemesi için sadeleştirildi. Özgün dosyanız değiştirilmedi. Bu görünüm baskıya hazır dosya veya baskı onayı değildir.</p><img id="flexoProposalOriginal" alt="Renk uyarlaması öncesindeki görsel" style="display:block;max-width:100%;max-height:300px;object-fit:contain;margin:auto"><img id="adaptedPhotoGroupingComparison" hidden alt="Turkuaz kutu seçilen ana marka ve işletme grubunu gösterir; dışarıdaki küçük çevre yazıları yoruma alınmadı." style="display:block;max-width:100%;max-height:300px;object-fit:contain;margin:auto">';
extractionApproval.after(panel);
// Local-only failure information: no filenames, contact fields, pixels or network.
const diagnosticPanel=document.createElement('details');diagnosticPanel.id='localProcessingDiagnostic';diagnosticPanel.hidden=true;const diagnosticTitle=document.createElement('summary');diagnosticTitle.textContent='Teknik ayrıntı';const diagnosticText=document.createElement('pre');diagnosticText.style.whiteSpace='pre-wrap';diagnosticText.style.overflowWrap='anywhere';diagnosticPanel.append(diagnosticTitle,diagnosticText);document.querySelector('main').append(diagnosticPanel);
function bindReferenceDiagnostic(parentOperationId,record){const d=localDiagnostic,live=processingSession.getState();if(!d||d.reason==='proposal-ready'||d.operationId!==parentOperationId||d.sourceSHA256!==live.source?.sha256||record?.source?.sha256!==d.sourceSHA256||record?.method!=='source-reference'||record.operation?.operationId!==live.operationId||record.extractionRevision!==live.result?.extractionRevision||!root.ReferenceRecovery?.current())return false;d.referenceOperationId=live.operationId;d.referenceExtractionRevision=record.extractionRevision;return true;}
function syncDiagnostic(){const session=processingSession.getState(),d=localDiagnostic,record=session.result,reference=!!d&&d.referenceOperationId===session.operationId&&d.referenceExtractionRevision===record?.extractionRevision&&record?.method==='source-reference'&&record.source?.sha256===d.sourceSHA256&&record.operation?.operationId===session.operationId&&root.ReferenceRecovery?.current(),active=!state.designProcessing&&d?.sourceSHA256===session.source?.sha256&&((!!state.designBlocked&&d?.operationId===session.operationId)||reference);diagnosticPanel.hidden=!active;if(!active){diagnosticText.textContent='';return;}const frame=session.frame;diagnosticText.textContent=JSON.stringify({release:document.querySelector('meta[name="app-release"]')?.content||'unknown',mode:d.mode,sourceSHA256:d.sourceSHA256,dimensions:frame?{width:frame.width,height:frame.height}:null,sourceKind:state.sourceKind||null,resultMethod:session.result?.method||null,proposalStage:d.reason,stages:state.processingDiagnostics||[]},null,2);}
function sync(){const p=state.processingResult?.flatPrintProposal,active=p?.method===METHOD&&!!state.logo&&!state.removed&&!state.designBlocked&&!state.designProcessing;panel.hidden=!active;if(typeof syncAdaptation==='function')syncAdaptation(active,p);if(!active){panel.open=false;return;}for(const id of ['visibleInterpretation','inputOverride']){const control=$(id);if(control)control.hidden=true;}$('flexoProposalOriginal').src=state.flexoOriginalLogo||'';const grouping=$('adaptedPhotoGroupingComparison'),groupingURL=globalThis.AdaptedPhotoUI?.comparisonImage();if(grouping){grouping.hidden=!groupingURL;if(groupingURL){if(grouping.src!==groupingURL)grouping.src=groupingURL;if(globalThis.AdaptedPhotoUI?.reviewIssue())panel.open=true;const markPresented=()=>{const original=$('flexoProposalOriginal');if(!panel.hidden&&panel.open&&grouping.complete&&grouping.naturalWidth>0&&original.complete&&original.naturalWidth>0)globalThis.AdaptedPhotoUI?.noteComparisonPresented(p.outputPixelSHA256);};grouping.onload=markPresented;$('flexoProposalOriginal').onload=markPresented;markPresented();}else grouping.removeAttribute('src');}const explanation=$('flexoProposalExplanation');if(explanation)explanation.textContent=p.adaptationMethod==='source-lowres-wordmark-proposal-v1'?'Küçük görseldeki harf şekilleri korunarak daha belirgin bir önizleme önerildi. Yazı tipi değiştirilmedi. Noktaları ve ince çizgileri özgün görselle karşılaştırın; bu bir baskı dosyası değildir.':['source-independent-emblem-proposal-v1','source-independent-emblem-proposal-v2'].includes(p.adaptationMethod)?'Ana amblem kaynak görselden ayrıldı. Amblemin açık alanı kaynak görseldeki tona göre sadeleştirildi; çevredeki sahne ve küçük yazılar aktarılmadı. Logo ve harfleri özgün fotoğrafla karşılaştırın. Bu görünüm baskıya hazır dosya değildir.':p.whiteKnockout?'Ana marka ve işletme bilgileri ürün üzerinde fikir vermek için uyarlandı. Çerçeve dışındaki küçük öğeler yoruma alınmadı; bunlar markanıza ait de olabilir. Turuncu alanların ayrımı belirsizdir. Özgün fotoğrafla karşılaştırın. Görünüm uygun mu? Bu bir baskı hazırlığı değildir.':'Görselinizin renkleri ambalaj önizlemesi için sadeleştirildi. Özgün dosyanız değiştirilmedi. Bu görünüm baskıya hazır dosya veya baskı onayı değildir.';if(canReviewExtractedArtwork())approvalQuestion.textContent='Bu görünüm uygun mu?';}
const beforeSync=syncSimpleUI;syncSimpleUI=function(){const result=beforeSync.apply(this,arguments);sync();syncDiagnostic();return result;};
// Renk uyarlaması bildirimi: önizlemenin hemen altında ve onay düğmesinin üstünde, kapalı kutuya gerek kalmadan görünür.
const adaptationNotice=document.createElement('div');adaptationNotice.id='inkAdaptationNotice';adaptationNotice.className='notice light inkAdaptationNotice';adaptationNotice.hidden=true;adaptationNotice.setAttribute('role','status');
extractionApproval.before(adaptationNotice);
let adaptationKey='';
function swatch(color){const i=document.createElement('i');i.className='inkSwatch';i.style.background=color;i.setAttribute('aria-hidden','true');return i;}
function colorLabel(color){const wrap=document.createElement('span');wrap.className='inkColor';const name=root.InkAdaptation.colorName(color),code=document.createElement('code');code.textContent=color.toUpperCase();wrap.append(swatch(color));if(name){const n=document.createElement('span');n.textContent=name;wrap.append(n,' ');}wrap.append(code);return wrap;}
function renderAdaptation(summary){
 const key=JSON.stringify(summary);if(key===adaptationKey)return;adaptationKey=key;adaptationNotice.replaceChildren();if(!summary)return;
 // Yurt dışı akışında fiyat/teklif gösterilmediği için metin yalnız önizlemeden söz eder.
 const foreign=!!root.HLI18n?.lang&&root.HLI18n.lang!=='tr';
 const title=document.createElement('strong');title.textContent=foreign&&summary.originalInkCount>summary.proposedInkCount?`Özgün logo ${summary.originalInkCount} renk; önizleme ${summary.proposedInkCount} renkle hazırlandı.`:root.InkAdaptation.headline(summary);
 const list=document.createElement('ul');list.className='inkAdaptationList';
 for(const change of summary.changes){const li=document.createElement('li');const arrow=document.createElement('span');arrow.textContent=' → ';arrow.setAttribute('aria-label','yerine');li.append(colorLabel(change.from),arrow,colorLabel(change.to));list.append(li);}
 const note=document.createElement('p');note.textContent=foreign?'Önizleme bu renklerle hazırlandı. Özgün renkler korunmalıysa onaylamadan önce bizimle görüşün.':'Önizleme ve fiyat bu renklerle hazırlandı. Özgün renkler korunmalıysa onaylamadan önce bizimle görüşün.';
 const contact=document.createElement('a');contact.className='inkAdaptationContact';contact.target='_blank';contact.rel='noopener';contact.textContent=`Özgün ${summary.originalInkCount} renk için görüşelim`;
 adaptationNotice.append(title,...(summary.changes.length?[list]:[]),note,contact);
}
function syncAdaptation(active,p){const adaptation=active&&root.InkAdaptation?p.originalInkAdaptation||null:null;adaptationNotice.hidden=!adaptation;renderAdaptation(adaptation);if(!adaptation)return;const link=adaptationNotice.querySelector('.inkAdaptationContact'),product=typeof currentProduct==='function'?currentProduct()?.label:'';if(link&&root.HijyenLabContactHelp?.messageLink)link.href=root.HijyenLabContactHelp.messageLink(root.InkAdaptation.contactMessage(adaptation,product));}
root.FlexoDesignUI=Object.freeze({prepare,sync,bindReferenceDiagnostic,lastReason:()=>localDiagnostic?.reason||null});
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Local presentation only. Never writes artwork, pricing, source records or customer fields.
 * 17.12.2026 (madde 7): ekran artık logonun renklerine göre boyanmaz; logo rengi yalnız ambalaj önizlemesinde görünür.
 * Bu dosya yalnız sabit HijyenLab vurgusunu, adım işaretlerini ve durum yazısını yönetir. */
(function(root){'use strict';
// Varsayılan tema (logo rengi yokken): Pantone 2027 Aqua Splash zemin/çerçeve, aynı tonun okunur koyusu yazı.
const FALLBACK='#28686b',FALLBACK_DECORATION='#85ced1';
function rgb(hex){return /^#[\da-f]{6}$/i.test(hex||'')?[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)):null;}
function luminance(c){return c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}
function contrast(hex,background='#ffffff'){const c=rgb(hex),b=rgb(background);if(!c||!b)return 0;const a=luminance(c),z=luminance(b);return (Math.max(a,z)+.05)/(Math.min(a,z)+.05);}
function palette(colors){
 const candidates=(colors||[]).filter(c=>rgb(c)).map(c=>c.toLowerCase());
 // Pale brand colors can decorate the journey, but never become unreadable text.
 // Keep the sampled/verified hue; this presentation palette never changes artwork inks.
 const source=candidates.find(c=>contrast(c)>=1.05),decoration=source||FALLBACK_DECORATION;
 // A visible but restrained card wash; UI-only, not a generated printing ink.
 const c=rgb(decoration),tint='#'+c.map(v=>Math.round(v*.14+255*.86).toString(16).padStart(2,'0')).join('');
 const accent=candidates.find(c=>['#ffffff','#f5f7fa',tint].every(bg=>contrast(c,bg)>=4.5))||FALLBACK;
 const onDecoration=contrast('#142d49',decoration)>=4.5?'#142d49':contrast('#ffffff',decoration)>=4.5?'#ffffff':'#000000';
 return {accent,tint,decoration,onDecoration,personalized:!!source};
}
function completion({approved,fragrance,quote,blank,declared}){return {design:!!approved&&!blank&&!declared,fragrance:!!approved&&!!fragrance&&!blank&&!declared,quote:!!quote};}
function mount(doc){
 const main=doc.querySelector('main');if(!main||doc.getElementById('customerJourneyNote'))return;
 const note=doc.createElement('p');note.id='customerJourneyNote';note.hidden=true;note.setAttribute('role','status');note.setAttribute('aria-live','polite');note.setAttribute('aria-atomic','true');
 const progress=doc.getElementById('journeyProgress');if(!progress)return;progress.after(note);
 let lastTheme='',scheduled=false;
 function apply(colors){const theme=palette(colors),key=[theme.accent,theme.tint,theme.decoration,theme.onDecoration,theme.personalized].join('|');if(key===lastTheme)return;lastTheme=key;main.style.setProperty('--customer-accent',theme.accent);main.style.setProperty('--customer-tint',theme.tint);main.style.setProperty('--customer-decoration',theme.decoration);main.style.setProperty('--customer-on-decoration',theme.onDecoration);if(theme.personalized)main.setAttribute('data-customer-theme','true');else main.removeAttribute('data-customer-theme');}
 function reset(){apply([]);for(const item of progress.querySelectorAll('li'))if(item.hasAttribute('data-complete'))item.removeAttribute('data-complete');if(note.textContent)note.textContent='';if(!note.hidden)note.hidden=true;}
 function sync(){
  scheduled=false;
  const value=typeof state==='undefined'?{}:state;
  const blank=root.HijyenLabPrintMode?.get()==='unprinted',declared=value.quoteSource==='customer-declared';
  let approved=false;try{approved=!value.designProcessing&&!value.designBlocked&&typeof designFingerprint==='function'&&processingSession.isApproved(designFingerprint());}catch{/* Fail closed before source initialization. */}
  let quote=false;try{quote=!doc.getElementById('summary')?.hidden&&!!root.getHijyenLabSummaryHelpContext?.();}catch{/* Stale quote is not completion. */}
  const done=completion({approved,fragrance:typeof fragranceReady==='function'&&fragranceReady(),quote,blank,declared});
  for(const item of progress.querySelectorAll('li')){const yes=done[item.dataset.step];if(yes&&!item.hasAttribute('data-complete'))item.setAttribute('data-complete','true');else if(!yes&&item.hasAttribute('data-complete'))item.removeAttribute('data-complete');}
  // customerName accepts people as well as organizations: never guess a brand from it or OCR.
  const message=quote?'Teklif önizlemeniz hazır.':done.fragrance?'Tasarım ve koku seçiminiz hazır.':done.design?'Tasarım önizlemenizi onayladınız.':'';
  if(note.textContent!==message)note.textContent=message;if(note.hidden!==!message)note.hidden=!message;
 }
 function queue(){if(!scheduled){scheduled=true;root.queueMicrotask(sync);}}
 new root.MutationObserver(queue).observe(main,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','src','aria-current']});
 for(const event of ['input','change','click','hijyenlab:quote-state'])doc.addEventListener(event,queue);
 root.addEventListener('hijyenlab:print-mode-change',queue);
 root.HijyenLabCustomerTheme={reset,sync};apply([]);sync();
}
const api={palette,contrast,completion,mount};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else{root.HijyenLabCustomerThemeModel=api;if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',()=>mount(root.document),{once:true});else mount(root.document);}
})(typeof window!=='undefined'?window:globalThis);
;
/* Presentation/navigation only. Reuse live controls; never change design, price or consent state. */
(function (root) {
  'use strict';
  const panels = ['summary', 'pricing', 'fragrancePanel', 'whiteCarrierPanel', 'photoEditor', 'pdfPicker', 'rearPreview', 'design'];
  let controller = null;
  function working(value, panel) {
    return panel !== 'design' || !!(value.textDesignEditing || value.logoDesignEditing || value.textDesign || value.logoDesign || value.logo || value.photoLayout || value.sourcePhoto || value.designProcessing || value.designBlocked || value.screenSelectionRequired);
  }
  function editing(node) {
    return !!node && (node.isContentEditable || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT' || (node.tagName === 'INPUT' && !['button', 'submit', 'reset', 'file', 'checkbox', 'radio'].includes(node.type)));
  }
  // The visible viewport excludes the software keyboard; leave room for its accessory
  // row and the field label. Only correct clipping, never centre every keystroke.
  function fieldScrollDelta(rect, top, height) {
    const upper = top + 40, lower = top + height - 64;
    if (rect.bottom - rect.top > lower - upper) return rect.top - upper;
    if (rect.bottom > lower) return rect.bottom - lower;
    if (rect.top < upper) return rect.top - upper;
    return 0;
  }
  function mount(doc) {
    if (doc.getElementById('journeyProductContext')) return controller;
    const main = doc.querySelector('main'), picker = doc.querySelector('.productPicker');
    if (!main || !picker) return null;
    const get = id => doc.getElementById(id);
    const visible = node => !!node && !node.closest('[hidden]');
    const activePanel = () => panels.find(id => visible(get(id))) || 'design';
    const value = () => typeof state === 'undefined' ? {} : state;
    const make = (tag, id, text) => { const node = doc.createElement(tag); node.id = id; if (text) node.textContent = text; return node; };
    const context = make('section', 'journeyProductContext'); context.setAttribute('aria-label', 'Seçili ürün ve baskı tercihi');
    const summary = make('div', 'journeyProductSummary');
    const description = make('p', 'journeyProductDescription');
    const product = make('strong', 'journeyProductName'), mode = make('span', 'journeyProductMode');
    const change = make('button', 'journeyProductChange', 'Değiştir'); change.type = 'button'; change.className = 'outline';
    // Move the whole original picker once. All inputs, event handlers, advisor and mode guards survive.
    if (!picker.id) picker.id = 'journeyProductControls';
    change.setAttribute('aria-controls', picker.id);
    description.append(product, mode); summary.append(description, change);
    picker.before(context); context.append(summary, picker);
    let started = working(value(), activePanel()), expanded = false, ticket = 0, pendingNavigation = null;
    const frame = root.requestAnimationFrame || (fn => root.setTimeout(fn, 0));
    let previousEntry = activePanel() + ':' + (started ? 'work' : 'start');
    const put = (node, text) => { if (node.textContent !== text) node.textContent = text; };
    const hide = (node, yes) => { if (node.hidden !== yes) node.hidden = yes; };
    function sync() {
      if (working(value(), activePanel())) started = true;
      const catalog = root.ProductCatalog?.get(root.selectedProductId || root.ProductCatalog.defaultId);
      put(product, catalog?.label || get('productSelect')?.selectedOptions?.[0]?.textContent || 'Seçili ürün');
      put(mode, root.HijyenLabPrintMode?.get() === 'unprinted' ? 'Baskısız' : 'Logolu / Baskılı');
      main.classList.toggle('journeyStarted', started);
      hide(summary, !started); hide(picker, started && !expanded);
      const open = String(!started || expanded);
      if (change.getAttribute('aria-expanded') !== open) change.setAttribute('aria-expanded', open);
      put(change, expanded ? 'Kapat' : 'Değiştir');
    }
    function finishNavigation(settled) {
      const pending = pendingNavigation; pendingNavigation = null;
      if (pending) for (const callback of pending.listeners) callback(settled);
    }
    function cancelNavigation() { ++ticket; finishNavigation(false); }
    function afterNavigation(callback) {
      if (!pendingNavigation) { callback(true); return () => {}; }
      const pending = pendingNavigation; pending.listeners.add(callback);
      return () => pending.listeners.delete(callback);
    }
    const scrollPosition = () => Number(root.scrollY ?? doc.scrollingElement?.scrollTop ?? 0);
    function schedule(target, panel) {
      cancelNavigation();
      const operation = ++ticket, pending = { listeners: new Set(), started: false, endPosition: null, endFrames: 0 };
      // Registered before rAF: source-completion microtasks can wait for the heading/scroll, not race it.
      pendingNavigation = pending;
      frame(() => {
        if (operation !== ticket || pendingNavigation !== pending) return;
        // A newer transition, open modal, or typing owns attention. Never steal focus or open a keyboard.
        if (doc.hidden || !visible(target) || (panel && activePanel() !== panel) || doc.querySelector('dialog[open]') || editing(doc.activeElement)) { finishNavigation(false); return; }
        const heading = target.querySelector('h1, h2, [role="heading"]') || target;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(heading.tagName) || heading.isContentEditable) { finishNavigation(false); return; }
        heading.tabIndex = -1;
        heading.focus?.({ preventScroll: true });
        pending.started = true;
        heading.scrollIntoView?.({ block: 'start', behavior: root.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        let previous = scrollPosition(), stable = 0, frames = 0, moved = false;
        const observe = () => {
          if (operation !== ticket || pendingNavigation !== pending) return;
          if (doc.hidden) { finishNavigation(false); return; }
          const current = scrollPosition(); moved ||= Math.abs(current - previous) > .5;
          stable = Math.abs(current - previous) <= .5 ? stable + 1 : 0; previous = current;
          // A late scrollend from an older smooth scroll cannot release a still-moving newer entry.
          if (pending.endPosition !== null) {
            if (Math.abs(current - pending.endPosition) > .5) { pending.endPosition = null; pending.endFrames = 0; }
            else if (++pending.endFrames >= 2) { finishNavigation(true); return; }
          }
          // Native scrollend plus stable frames is authoritative after motion. Stable-position fallback covers unsupported
          // browsers and no-op scrolling; a still-moving viewport times out by skipping optional motion.
          if (stable >= 6 && (!('onscrollend' in doc) || !moved)) { finishNavigation(true); return; }
          if (++frames >= 120) { finishNavigation(false); return; }
          frame(observe);
        };
        frame(observe);
      });
    }
    doc.addEventListener('scrollend', event => { if (pendingNavigation?.started && (!event.target || event.target === doc)) { pendingNavigation.endPosition = scrollPosition(); pendingNavigation.endFrames = 0; } });
    // Cancellation only: these never scroll, focus, render artwork or modify an input.
    for (const type of ['pointerdown', 'keydown', 'input', 'change', 'wheel', 'touchstart']) doc.addEventListener(type, cancelNavigation, { capture: true, passive: true });
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) cancelNavigation(); });
    function enter(id, options = {}) {
      const target = get(id); if (!visible(target)) return;
      sync();
      const entry = id + ':' + (started ? 'work' : 'start');
      if (entry === previousEntry) return;
      previousEntry = entry; expanded = false; cancelNavigation(); sync();
      const review = id === 'design' ? ['productReview', 'referenceRecovery'].map(get).find(visible) || target : target;
      if (!options.quiet) schedule(review, id);
    }
    function reveal(id) {
      const target = typeof id === 'string' ? get(id) : id;
      if (visible(target)) schedule(target, null);
    }
    change.onclick = () => { expanded = !expanded; sync(); };
    const rearEditor = get('rearEditor');
    rearEditor?.querySelector('summary')?.addEventListener('click', () => {
      // Native summary activation (including keyboard) only, not scripted open/toggle or typing.
      root.setTimeout(() => { if (rearEditor.open && visible(rearEditor)) reveal(rearEditor); }, 0);
    });
    // Observers only maintain concise copy and disclosure. Navigation is explicitly requested at panel entry.
    if (root.MutationObserver) new root.MutationObserver(sync).observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    let fieldFrame = false;
    function keepFieldVisible() {
      if (fieldFrame) return;
      fieldFrame = true;
      frame(() => {
        fieldFrame = false;
        const field = doc.activeElement;
        if (!editing(field) || !visible(field) || !field.getBoundingClientRect || doc.hidden || doc.querySelector('dialog[open]')) return;
        const viewport = root.visualViewport;
        // Pinch zoom belongs to the user, not this layout helper.
        if (viewport && Math.abs(viewport.scale - 1) > .05) return;
        const height = viewport?.height || root.innerHeight;
        if (!Number.isFinite(height) || height < 140) return;
        const delta = fieldScrollDelta(field.getBoundingClientRect(), viewport?.offsetTop || 0, height);
        if (Math.abs(delta) > 1) root.scrollBy?.({ top: delta, behavior: 'instant' });
      });
    }
    doc.addEventListener('focusin', keepFieldVisible);
    root.visualViewport?.addEventListener('resize', keepFieldVisible);
    root.addEventListener?.('resize', keepFieldVisible);
    doc.addEventListener('change', sync);
    root.addEventListener?.('hijyenlab:print-mode-change', sync);
    controller = { sync, enter, reveal, afterNavigation }; sync(); return controller;
  }
  const api = { working, editing, fieldScrollDelta, mount, enter: (id, options) => controller?.enter(id, options), reveal: id => controller?.reveal(id), afterNavigation: callback => controller ? controller.afterNavigation(callback) : (callback(true), () => {}) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.HijyenLabResponsiveJourney = api; if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true }); else mount(root.document); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Screen-only attention guidance. Existing controls, input handlers and artwork stay owned by their modules. */
(function (root) {
  'use strict';
  const GROUP = 'data-focus-group', ACTIVE = 'data-focus-active', PASSIVE = 'data-focus-passive';
  // Stable, real containers: descendants added later inherit their existing group's ownership.
  const GROUPS = Object.freeze([
    ['product-context', '#journeyProductContext'],
    ['product', '.productPicker'],
    ['upload', '.simplePrimary'],
    ['logo-create', '#logoDesignPanel'],
    ['logo-entry', '#logoDesignInputGroup'],
    ['logo-options', '#logoDesignOptional'],
    ['logo-style', '#logoDesignChoices'],
    ['text-create', '#textDesignPanel'],
    ['text-entry', '#textDesignInputGroup'],
    ['text-style', '#textDesignChoices'],
    ['declaration', '#personaNoLogo'],
    ['declaration-choices', '#declarationPanel'],
    ['pdf', '#pdfPicker'],
    ['photo', '#photoEditor'],
    ['photo-details', '#photoEditor > details'],
    ['source-review', '#whiteCarrierPanel'],
    ['source-region', '#brandRegionPanel'],
    ['front', '#design'],
    ['front-review', '#design .visualSide'],
    ['front-edit', '#design .editSide'],
    ['front-logo', '#logoPanel'],
    ['front-background', '#bgPanel'],
    ['front-text', '#design .editPanel:nth-of-type(3)'],
    ['front-background-choice', '#backgroundChoice'],
    ['front-details', '#simpleDetails'],
    ['source-interpretation', '#inputOverride, #visibleInterpretation'],
    ['front-extra-logos', '#frontMultiLogos'],
    ['front-comparison', '#flexoProposalNote'],
    ['source-recovery', '#referenceRecovery'],
    ['product-review', '#productReview'],
    ['rear', '#rearPreview'],
    ['rear-edit', '#rearEditor'],
    ['rear-contact', '.rearFieldGrid'],
    ['rear-optional', '#rearEditor .rearOptional'],
    ['rear-advanced', '#rearAdvancedOptions'],
    ['rear-region', '#rearSponsorRegionPanel'],
    ['rear-sponsor-review', '#rearSponsorReview'],
    ['rear-contrast', '#rearContrastOptions'],
    ['rear-extra-logos', '#rearMultiLogos'],
    ['rear-qr', '#rearQrFields'],
    ['fragrance', '#fragrancePanel'],
    ['quote', '#pricing'],
    ['quote-contact', '#leadFields'],
    ['quote-settings', '#pricing > article:first-of-type'],
    ['quote-technical', '#pricing .simpleTechnical'],
    ['quote-fragrance', '#fragrancePriceSummary'],
    ['quote-conditions', '#pricing .priceNotes'],
    ['summary', '#summary'],
    ['summary-download', '#summary > article'],
    ['summary-discussion', '#summaryDiscussion'],
    ['draft', '#welcomeDraftOptions, #draftPanel'],
    ['analytics-choice', '#analyticsChoice'],
    ['upload-recovery', '#uploadRecovery'],
    ['help', '#contactHelp'],
    ['advisor-dialog', '#productAdvisorDialog'],
    ['help-dialog', '#contactHelpDialog'],
    ['request-dialog', '#visitorRequestDialog']
  ].map(pair => Object.freeze(pair)));
  const STAGES = Object.freeze(['summary', 'pricing', 'fragrancePanel', 'whiteCarrierPanel', 'photoEditor', 'pdfPicker', 'brandRegionPanel', 'rearPreview', 'logoDesignPanel', 'textDesignPanel', 'design']);
  const CONTEXTS = '#journeyProductDescription, #welcomeIntro, #leadFields > h2, #rearEditor > h2';
  const PROTECTED = 'input, select, textarea, button, a, label, summary, canvas, [role="alert"], [role="status"], [aria-live], [aria-invalid="true"]';
  const REVEALED_WORK = '#referenceRecovery, #uploadRecovery, #backgroundChoice, #productReview, #rearSponsorRegionPanel, #rearSponsorReview, #rearQrFields, #design .editSide';
  function visible(node) {
    if (!node || node.isConnected === false) return false;
    if (node.ownerDocument?.body?.classList.contains('referenceRecoveryActive') && node.closest('.workspace, #uploadRecovery, #designError')) return false;
    if ((node.ownerDocument?.body?.classList.contains('logoDesignEditing') || node.ownerDocument?.body?.classList.contains('textDesignEditing')) && node.closest('#design > .workspace, #welcomeIntro, #personaNoLogo, #welcomeUploadHint, #productReview')) return false;
    if ((node.ownerDocument?.body?.classList.contains('logoDesignSource') || node.ownerDocument?.body?.classList.contains('textDesignSource')) && node.closest('#logoPanel')) return false;
    for (let parent = node; parent; parent = parent.parentElement) {
      if (parent.hidden || (parent.tagName === 'DIALOG' && !parent.open)) return false;
      if (parent !== node && parent.tagName === 'DETAILS' && !parent.open && !parent.querySelector('summary')?.contains(node)) return false;
    }
    return true;
  }
  function editing(node) {
    return !!node && (node.isContentEditable || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT' ||
      (node.tagName === 'INPUT' && !['button', 'submit', 'reset', 'file', 'checkbox', 'radio'].includes(node.type)));
  }
  function passiveAllowed(node, active, picker) {
    if (!visible(node) || !active || active.contains(node) || node.contains(active)) return false;
    if (node.matches(PROTECTED) || node.querySelector(PROTECTED)) return false;
    // The current product stays perfectly clear while choosing/changing it. Only
    // its collapsed, noninteractive description becomes gently secondary later.
    if (node.id === 'journeyProductDescription' && visible(picker)) return false;
    return true;
  }
  function mount(doc) {
    if (doc.__hijyenLabFocusGuidance) return doc.__hijyenLabFocusGuidance;
    const main = doc.querySelector('main'); if (!main) return null;
    let active = null, stage = '', queued = false, disposed = false, opening = main.classList.contains('welcomeEmpty');
    let engaged = false, keyboardIntent = false;
    const groups = new Set(), contexts = new Set(), listeners = [];
    const get = id => doc.getElementById(id);
    const attr = (node, name, yes) => {
      if (yes && !node.hasAttribute(name)) node.setAttribute(name, 'true');
      else if (!yes && node.hasAttribute(name)) node.removeAttribute(name);
    };
    const observe = node => observer?.observe(node, { attributes: true, attributeFilter: ['hidden', 'open'] });
    function register(node, name) {
      if (!node || groups.has(node)) return;
      node.setAttribute(GROUP, name); groups.add(node); observe(node);
    }
    function discover() {
      for (const [name, selector] of GROUPS) for (const node of doc.querySelectorAll(selector)) register(node, name);
      // Both rearOptional disclosures have different jobs. Resolve the sponsor
      // container by its real input instead of depending on its sibling index.
      const sponsor = get('rearSponsorUpload')?.closest('details');
      if (sponsor) { register(sponsor, 'rear-sponsor'); if (sponsor.getAttribute(GROUP) !== 'rear-sponsor') sponsor.setAttribute(GROUP, 'rear-sponsor'); }
      for (const node of doc.querySelectorAll(CONTEXTS)) contexts.add(node);
    }
    function nearest(node) {
      if (!node?.closest) return null;
      const dialog = node.closest('dialog');
      if (dialog?.open) { register(dialog, 'dialog'); return dialog; }
      return node.closest('[' + GROUP + ']');
    }
    const activeDialog = () => [...groups].find(node => node.tagName === 'DIALOG' && node.open && visible(node));
    const currentStage = () => STAGES.find(id => visible(get(id))) || '';
    function context() {
      for (const node of contexts) attr(node, PASSIVE, passiveAllowed(node, active, doc.querySelector('.productPicker')));
    }
    function activate(node) {
      if (!engaged || !visible(node)) return;
      const dialog = activeDialog(); if (dialog && node !== dialog) node = dialog;
      if (active === node) return;
      if (active) attr(active, ACTIVE, false);
      active = node; attr(active, ACTIVE, true);
      if (active.tagName === 'DIALOG') {
        const hue = main.style.getPropertyValue('--customer-decoration') || '#85ced1';
        if (active.style.getPropertyValue('--focus-guidance-accent') !== hue) active.style.setProperty('--focus-guidance-accent', hue);
      }
      context();
    }
    function defaultGroup(id) {
      if (id === 'logoDesignPanel') return get('logoDesignInputGroup') || get(id);
      if (id === 'textDesignPanel') return get('textDesignInputGroup') || get(id);
      if (id === 'pricing') return doc.querySelector('#pricing > article') || get(id);
      if (id === 'summary') return doc.querySelector('#summary > article') || get(id);
      if (id === 'design') {
        const openEditor = [...doc.querySelectorAll('#design .editPanel[open]')].find(visible);
        if (openEditor) return openEditor;
        const recovery = ['uploadRecovery', 'referenceRecovery', 'productReview', 'backgroundChoice'].map(get).find(visible);
        if (recovery) return recovery;
        if (main.classList.contains('welcomeEmpty')) return doc.querySelector('.productPicker') || doc.querySelector('.simplePrimary');
        return doc.querySelector('#design .visualSide') || get(id);
      }
      return get(id);
    }
    function sync(preferred) {
      queued = false; if (disposed) return;
      const previousStage = stage;
      const nextStage = currentStage(), changed = nextStage !== stage; stage = nextStage;
      const nextOpening = main.classList.contains('welcomeEmpty'), openingChanged = opening !== nextOpening; opening = nextOpening;
      // A fresh blank welcome is a new start, not the last task's attention state.
      if (opening && stage === 'design' && (openingChanged || (changed && previousStage))) {
        engaged = false; keyboardIntent = false;
        if (active) attr(active, ACTIVE, false);
        active = null;
      }
      if (!engaged) { context(); return; }
      const dialog = activeDialog();
      if (dialog) { activate(dialog); context(); return; }
      const focused = visible(doc.activeElement) ? nearest(doc.activeElement) : null;
      // Existing native navigation focuses a heading. Keep its useful default
      // subpanel (e.g. quote contact) rather than framing the entire long section.
      if (focused && editing(doc.activeElement)) activate(focused);
      else if (changed || (stage === 'design' && openingChanged)) activate(defaultGroup(stage));
      else if (preferred && visible(preferred)) activate(preferred);
      else if (!visible(active) || active?.tagName === 'DIALOG') activate(defaultGroup(stage));
      else if (!active) activate(defaultGroup(stage));
      context();
    }
    function schedule(preferred) {
      if (queued) return;
      queued = true;
      (root.queueMicrotask || (fn => Promise.resolve().then(fn)))(() => sync(preferred));
    }
    const observer = root.MutationObserver ? new root.MutationObserver(records => {
      let preferred = null, changed = false, additions = false;
      for (const record of records) {
        // Direct body/main additions only: never observe text/price/field churn.
        if (record.type === 'childList') { additions = true; changed = true; continue; }
        if (record.target === main && record.attributeName === 'class') { changed = true; continue; }
        if (!groups.has(record.target)) continue;
        changed = true;
        // Becoming eligible is not a request to edit: optional extra logos and
        // source comparisons must never steal the appearance-review frame.
        if ((record.attributeName === 'open' && record.target.open) || (record.attributeName === 'hidden' && !record.target.hidden && record.target.matches(REVEALED_WORK))) preferred = record.target;
      }
      if (additions) discover();
      if (changed) schedule(preferred);
    }) : null;
    function attention(event) {
      // Browser focus() also emits trusted focusin: only actual input intent may
      // start guidance. Hover and initialization must leave the welcome clear.
      if (event.type === 'keydown') {
        if (event.isTrusted && event.key === 'Tab') keyboardIntent = true;
        else if (event.isTrusted && !event.metaKey && !event.ctrlKey && !event.altKey &&
          (event.key === 'Enter' || event.key === ' ' || event.key?.startsWith('Arrow'))) {
          // Native keyboard activation/selection is deliberate, like a press.
        } else return;
        if (event.key === 'Tab') return;
      }
      let node = nearest(event.target);
      if (!engaged) {
        const control = event.target?.closest?.('input, select, textarea, button, a, label, summary, [contenteditable="true"]');
        const intent = event.isTrusted && (
          (event.type === 'focusin' && keyboardIntent) ||
          (['pointerdown', 'input', 'change', 'keydown'].includes(event.type) && control));
        if (!intent || !node || !visible(node)) return;
        engaged = true; keyboardIntent = false;
      }
      if (event.type === 'focusin' && /^H[1-6]$/.test(event.target?.tagName || '') && STAGES.includes(node?.id)) node = defaultGroup(node.id);
      // A drifting mouse is not a request to leave a field being edited.
      // Native focus and an intentional first press can still switch immediately.
      if (event.type === 'pointerover' && editing(doc.activeElement) && nearest(doc.activeElement) !== node) return;
      // Constant-time fast path for pointer movement inside the same panel.
      if (!node || node === active) return;
      activate(node);
    }
    function listen(node, type, fn, options) {
      node.addEventListener(type, fn, options); listeners.push(() => node.removeEventListener(type, fn, options));
    }
    discover();
    // Intent checks are constant-time; repeated input causes no writes, layout or bitmap work.
    // Capture runs before the target action/default so the first tap/keystroke
    // always acts on an already crisp, fully enabled real control.
    for (const type of ['focusin', 'pointerdown', 'pointerover', 'keydown', 'input', 'change']) listen(doc, type, attention, { capture: true, passive: true });
    listen(doc, 'close', () => sync(), true);
    if (observer) { observer.observe(doc.body, { childList: true }); observer.observe(main, { childList: true, attributes: true, attributeFilter: ['class'] }); }
    main.setAttribute('data-focus-guidance', 'true');
    const controller = Object.freeze({
      sync() { discover(); sync(); },
      getActiveGroup() { return active?.getAttribute(GROUP) || null; },
      destroy() {
        disposed = true; observer?.disconnect(); for (const remove of listeners) remove();
        for (const node of groups) { attr(node, ACTIVE, false); node.removeAttribute(GROUP); }
        for (const node of contexts) attr(node, PASSIVE, false);
        main.removeAttribute('data-focus-guidance'); delete doc.__hijyenLabFocusGuidance;
      }
    });
    doc.__hijyenLabFocusGuidance = controller; sync(); return controller;
  }
  const api = Object.freeze({ GROUPS, STAGES, visible, editing, passiveAllowed, mount });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.HijyenLabFocusGuidance = api;
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => mount(root.document), { once: true });
    else mount(root.document);
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
// Visible mockup crops only. Original sheets and private provenance are never public assets.
// web: aynı kırpmanın WebP kopyası (denetim Y5; tarayıcı bunu yükler, açılamazsa PNG). files/hashes kayıpsız PNG asıl kaynaktır.
globalThis.PrivatePreviewSamples = [
  {
    "id": "example-01",
    "title": "Örnek tasarım 1",
    "product": "BM12",
    "files": {
      "front": "gallery-examples/example-01-front.png",
      "back": "gallery-examples/example-01-back.png"
    },
    "web": {
      "front": "gallery-examples/example-01-front.webp",
      "back": "gallery-examples/example-01-back.webp"
    },
    "front": [
      0,
      0,
      709,
      333
    ],
    "back": [
      0,
      0,
      709,
      306
    ],
    "hashes": {
      "front": "f6dee00c0364b226f69e7defd8d1c869dae86a6b3c1d762f84de6877f2600212",
      "back": "a2f85d2fb86ee64f000d83b25d0f7e04dc3fa019f2e639703d77788a9e531cfb"
    }
  },
  {
    "id": "example-02",
    "title": "Örnek tasarım 2",
    "product": "BM12",
    "files": {
      "front": "gallery-examples/example-02-front.png",
      "back": "gallery-examples/example-02-back.png"
    },
    "web": {
      "front": "gallery-examples/example-02-front.webp",
      "back": "gallery-examples/example-02-back.webp"
    },
    "front": [
      0,
      0,
      709,
      333
    ],
    "back": [
      0,
      0,
      709,
      306
    ],
    "hashes": {
      "front": "efb0d31a0e24a4328588f145a6c4b006fbcad019513ddb034e08343b6eafef77",
      "back": "0960d2a30da0fe0072b73e1b33f05403299794fa92d2078c77bf1d680947c771"
    }
  },
  {
    "id": "example-03",
    "title": "Örnek tasarım 3",
    "product": "BM12",
    "files": {
      "front": "gallery-examples/example-03-front.png",
      "back": "gallery-examples/example-03-back.png"
    },
    "web": {
      "front": "gallery-examples/example-03-front.webp",
      "back": "gallery-examples/example-03-back.webp"
    },
    "front": [
      0,
      0,
      709,
      333
    ],
    "back": [
      0,
      0,
      709,
      306
    ],
    "hashes": {
      "front": "84ad184187d763e3c11ea42d4ddf845d4c5eccefe07407668e20d8ee21cf9cf7",
      "back": "a2f85d2fb86ee64f000d83b25d0f7e04dc3fa019f2e639703d77788a9e531cfb"
    }
  },
  {
    "id": "example-04",
    "title": "Örnek tasarım 4",
    "product": "BM12",
    "files": {
      "front": "gallery-examples/example-04-front.png",
      "back": "gallery-examples/example-04-back.png"
    },
    "web": {
      "front": "gallery-examples/example-04-front.webp",
      "back": "gallery-examples/example-04-back.webp"
    },
    "front": [
      0,
      0,
      709,
      296
    ],
    "back": [
      0,
      0,
      709,
      308
    ],
    "hashes": {
      "front": "4ad13a332775f00f15a02100042e22e4dc9a9d911da07434bff5b57c392fde0a",
      "back": "8a54f4654f279c38d05ba29974142c56b7e3ca1c0c881c777b84d9a3255b143d"
    }
  },
  {
    "id": "example-05",
    "title": "Örnek tasarım 5",
    "product": "BM12",
    "files": {
      "front": "gallery-examples/example-05-front.png",
      "back": "gallery-examples/example-05-back.png"
    },
    "web": {
      "front": "gallery-examples/example-05-front.webp",
      "back": "gallery-examples/example-05-back.webp"
    },
    "front": [
      0,
      0,
      709,
      333
    ],
    "back": [
      0,
      0,
      709,
      306
    ],
    "hashes": {
      "front": "dc98b5a2ac606ac3b9702d16864e0fe458a29e82a484109b2bbfad96d933b135",
      "back": "a2f85d2fb86ee64f000d83b25d0f7e04dc3fa019f2e639703d77788a9e531cfb"
    }
  },
  {
    "id": "example-06",
    "title": "Örnek tasarım 6",
    "product": "BM545",
    "files": {
      "front": "gallery-examples/example-06-front.png",
      "back": "gallery-examples/example-06-back.png"
    },
    "web": {
      "front": "gallery-examples/example-06-front.webp",
      "back": "gallery-examples/example-06-back.webp"
    },
    "front": [
      0,
      0,
      660,
      405
    ],
    "back": [
      0,
      0,
      660,
      405
    ],
    "hashes": {
      "front": "6810ff76e8c72396753cd9147cf3f16a953f01f8b38d48d7c4ee48006212547a",
      "back": "bd1d47eedf53e78a6ca0727f5fae731691406e0bc1d4936b2536c8032a4c0853"
    }
  },
  {
    "id": "example-07",
    "title": "Örnek tasarım 7",
    "product": "BM545",
    "files": {
      "front": "gallery-examples/example-07-front.png",
      "back": "gallery-examples/example-07-back.png"
    },
    "web": {
      "front": "gallery-examples/example-07-front.webp",
      "back": "gallery-examples/example-07-back.webp"
    },
    "front": [
      0,
      0,
      660,
      405
    ],
    "back": [
      0,
      0,
      660,
      405
    ],
    "hashes": {
      "front": "d57cda933d070f1b3fa9ba93f083f8b27142b92de167a8ebfe1c6e9dca79e053",
      "back": "f804adffd06a3653dfa6a196dee5eeb41297bc6cd7a61d2b366229fd91dafc9a"
    }
  },
  {
    "id": "example-08",
    "title": "Örnek tasarım 8",
    "product": "BM11",
    "files": {
      "front": "gallery-examples/example-08-front.png",
      "back": "gallery-examples/example-08-back.png"
    },
    "web": {
      "front": "gallery-examples/example-08-front.webp",
      "back": "gallery-examples/example-08-back.webp"
    },
    "front": [
      0,
      0,
      710,
      315
    ],
    "back": [
      0,
      0,
      710,
      314
    ],
    "hashes": {
      "front": "8fee95a33654a8cc26c5b182c28512df629d344725e08a9b0e43333211235976",
      "back": "2a7e337da67188750343bb5f0291621f1e62e4af52c9348e3de5268e966680b5"
    }
  },
  {
    "id": "example-09",
    "title": "Örnek tasarım 9",
    "product": "OSHIBORI",
    "files": {
      "front": "gallery-examples/example-09-front.png",
      "back": "gallery-examples/example-09-back.png"
    },
    "web": {
      "front": "gallery-examples/example-09-front.webp",
      "back": "gallery-examples/example-09-back.webp"
    },
    "front": [
      0,
      0,
      710,
      315
    ],
    "back": [
      0,
      0,
      710,
      313
    ],
    "hashes": {
      "front": "d675e0255358f06d3d9199d8eb46dfd42f93da16cf9dcd0e3e497f8d9ebd8085",
      "back": "8f1f35a5017c4de9448e6cb41c012d7f1565cc7917d522f3200698d284c0c914"
    }
  },
  {
    "id": "example-10",
    "title": "Örnek tasarım 10",
    "product": "OSHIBORI",
    "files": {
      "front": "gallery-examples/example-10-front.png",
      "back": "gallery-examples/example-10-back.png"
    },
    "web": {
      "front": "gallery-examples/example-10-front.webp",
      "back": "gallery-examples/example-10-back.webp"
    },
    "front": [
      0,
      0,
      710,
      315
    ],
    "back": [
      0,
      0,
      710,
      313
    ],
    "hashes": {
      "front": "f40c8f54c671c3150fdf76403a0d3721ea0e0acab5bffae0124f3abcdcb765eb",
      "back": "916fde81f79bbc0e6f81643321f324b30c116f46ac142817edf1519c37966205"
    }
  },
  {
    "id": "example-11",
    "title": "Örnek tasarım 11",
    "product": "BM21",
    "files": {
      "front": "gallery-examples/example-11-front.png",
      "back": "gallery-examples/example-11-back.png"
    },
    "web": {
      "front": "gallery-examples/example-11-front.webp",
      "back": "gallery-examples/example-11-back.webp"
    },
    "front": [
      0,
      0,
      725,
      423
    ],
    "back": [
      0,
      0,
      724,
      423
    ],
    "hashes": {
      "front": "efab7e0bff504f62662d3b147abc3871a9d326d52cb20d922056fab199263d94",
      "back": "c4eb6a57dbe9e84bc33dcb73c6519f01e7786cd9ac42c5b115d36ac200e07734"
    }
  },
  {
    "id": "example-12",
    "title": "Örnek tasarım 12",
    "product": "BM21",
    "files": {
      "front": "gallery-examples/example-12-front.png",
      "back": "gallery-examples/example-12-back.png"
    },
    "web": {
      "front": "gallery-examples/example-12-front.webp",
      "back": "gallery-examples/example-12-back.webp"
    },
    "front": [
      0,
      0,
      725,
      423
    ],
    "back": [
      0,
      0,
      724,
      423
    ],
    "hashes": {
      "front": "6a17f7ae824ba3a14965458a8592ed2cb760a2593e78855d3721683eca2b9640",
      "back": "8f03952aa15a98a74be7e2bcda9412d95c09a8dd64e284adccf1e36342e1d840"
    }
  }
];
;
/* One source-to-device raster step. No sharpening, reconstruction or source mutation. */
(function(root){'use strict';
const MAX_EDGE=2048,MAX_PIXELS=2097152,ASPECT=1000/610;
function positive(x,fallback){return Number.isFinite(Number(x))&&Number(x)>0?Number(x):fallback;}
function plan(cssWidth,cssHeight,dpr,crop){
 if(!Array.isArray(crop)||crop.length!==4||!crop.every(Number.isFinite)||crop[2]<=0||crop[3]<=0)return null;
 const boxW=positive(cssWidth,321),boxH=positive(cssHeight,boxW/ASPECT),w=Math.min(boxW,boxH*ASPECT),h=w/ASPECT,ratio=Math.min(positive(dpr,1),8),fit=Math.min(w/crop[2],h/crop[3]);
 // A high-DPR display cannot recover more detail than the actual source crop.
 const density=Math.min(ratio,1/fit,MAX_EDGE/w,MAX_EDGE/h,Math.sqrt(MAX_PIXELS/(w*h)));
 let width=Math.max(1,Math.round(w*density)),height=Math.max(1,Math.round(h*density));
 const overshoot=Math.max(width/MAX_EDGE,height/MAX_EDGE,Math.sqrt(width*height/MAX_PIXELS),Math.min(width/crop[2],height/crop[3]));
 if(overshoot>1){width=Math.max(1,Math.floor(width/overshoot));height=Math.max(1,Math.floor(height/overshoot));}
 const scale=Math.min(width/crop[2],height/crop[3]);
 return {width,height,bytes:width*height*4,cssWidth:w,cssHeight:h,dpr:ratio,sourceLimited:fit*ratio>1,scale,x:(width-crop[2]*scale)/2,y:(height-crop[3]*scale)/2,drawWidth:crop[2]*scale,drawHeight:crop[3]*scale};
}
const api={plan,MAX_EDGE,MAX_PIXELS};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HijyenLabGalleryRaster=api;
})(typeof window!=='undefined'?window:globalThis);
;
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
function mount(doc){
 if(doc.getElementById('openingExamples'))return;
 const preview=doc.querySelector('#design .preview'),main=doc.querySelector('main'),upload=doc.getElementById('unifiedUpload');if(!preview||!upload)return;
 let index=0,face='front',dismissed=false,paused=false,timer=null,revision=0,lastId='',image=null,failed=false,active=false,pendingImage=null,frame=null,hovered=false,focused=false,allowFocusedPlay=false,timerGeneration=0,inView=!root.IntersectionObserver;
 const motion=root.matchMedia?.('(prefers-reduced-motion: reduce)'),hoverCapability=root.matchMedia?.('(any-hover: hover)');
 const SAMPLE_DURATION_MS=2500;
 const panel=doc.createElement('section');panel.id='openingExamples';panel.setAttribute('aria-label','Gönderilen tasarım provaları');
 panel.innerHTML='<p class="sampleEyebrow">TASARIM ÖRNEKLERİ</p><p id="sampleProduct"></p><div class="sampleFaces"><button type="button" id="sampleFront" aria-pressed="true">Ön yüz</button><button type="button" id="sampleBack" aria-pressed="false">Arka yüz</button></div><canvas width="1" height="1" role="img"></canvas><div class="sampleControls"><button type="button" id="samplePrevious" aria-label="Önceki örnek">←</button><button type="button" id="sampleNext" aria-label="Sonraki örnek">→</button><button type="button" id="samplePause">Durdur</button></div><p id="samplePlaybackStatus" class="sampleVisuallyHidden" role="status" aria-live="polite"></p>';
 const actions=doc.querySelector('.simplePrimary');if(actions)actions.before(preview);preview.before(panel);
 const canvas=panel.querySelector('canvas'),c=canvas.getContext('2d'),pause=doc.getElementById('samplePause'),playback=doc.getElementById('samplePlaybackStatus');
 function list(){const own=all.filter(s=>s.product===lastId);if(international()){const global=own.filter(s=>INTERNATIONAL.includes(s.id));if(global.length)return global;}return own.slice(0,5);}
 function render(){
  const entries=list(),s=entries[index];
  const missing=!s;canvas.hidden=missing;panel.querySelector('.sampleFaces').hidden=missing;
  for(const f of ['front','back'])doc.getElementById(f==='front'?'sampleFront':'sampleBack').setAttribute('aria-pressed',String(face===f));
  canvas.setAttribute('aria-label',s?'Tasarım örneği '+(index+1)+' · '+root.ProductCatalog.get(lastId).label+' · '+(face==='front'?'ön yüz':'arka yüz'):'');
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
 function focusBlocks(){return (focused||contains(doc.activeElement))&&!(allowFocusedPlay&&doc.activeElement===pause);}
 function canRun(){return active&&inView&&!dismissed&&!paused&&!doc.hidden&&!motion?.matches&&!isHovered()&&!focusBlocks();}
 function canAdvance(){return !!image&&canRun();}
 function schedule(){stop();const reduced=!!motion?.matches;if(reduced&&doc.activeElement===pause)doc.getElementById('sampleNext').focus?.();pause.hidden=reduced;pause.textContent=paused?'Başlat':'Durdur';pause.setAttribute('aria-label',paused?'Örneklerin otomatik gösterimini başlat':'Örneklerin otomatik gösterimini durdur');
  playback.textContent=failed?'Bu görsel yüklenemedi. Oklarla devam edebilirsiniz.':reduced?'Hareket azaltma açık. Örnekler oklarla değiştirilebilir.':paused?'Otomatik gösterim durduruldu.':'';
  if(failed&&canRun()){if(index>=list().length-1){dismiss();return;}index++;face='front';load();return;}
  if(canAdvance()){const generation=timerGeneration;timer=root.setInterval(()=>{if(generation!==timerGeneration)return;if(!canAdvance()){schedule();return;}if(index>=list().length-1){dismiss();return;}index++;face='front';load();},SAMPLE_DURATION_MS);}}
 function load(){stop();cancelPending();cancelRender();image=null;failed=false;render();const s=list()[index],ticket=++revision;if(!s){schedule();return;}const img=new root.Image();pendingImage=img;img.decoding='async';img.onload=()=>{if(ticket!==revision||!active||dismissed)return;pendingImage=null;img.onload=null;img.onerror=null;image=img;render();schedule();};const png=s.files[face]+'?v='+s.hashes[face].slice(0,12),web=s.web?.[face]?s.web[face]+'?v='+s.hashes[face].slice(0,12):null;img.onerror=()=>{if(ticket!==revision)return;if(web&&img.src.includes('.webp')){img.src=png;return;}pendingImage=null;img.onload=null;img.onerror=null;image=null;failed=true;if(!active||dismissed)return;schedule();};img.src=web||png;}
 function dismiss(){if(!active)return;const moveFocus=contains(doc.activeElement);dismissed=true;allowFocusedPlay=false;revision++;image=null;cancelPending();cancelRender();releaseCanvas();stop();active=false;hovered=false;focused=false;if(!panel.hidden)panel.hidden=true;main.classList.remove('showOpeningExamples');coverPreview(false);if(moveFocus)doc.getElementById('focusUpload')?.focus?.();}
 function sync(){const chosen=productId(root.selectedProductId,root.ProductCatalog);if(lastId&&chosen!==lastId)dismissed=false;const s=typeof state==='undefined'?{}:state,next=eligible(s,!doc.getElementById('design').hidden,root.HijyenLabPrintMode?.get()==='unprinted')&&!dismissed&&all.some(sample=>sample.product===chosen);
  if(!next){if(active){active=false;allowFocusedPlay=false;stop();revision++;image=null;cancelPending();cancelRender();releaseCanvas();hovered=false;focused=false;}if(!panel.hidden)panel.hidden=true;main.classList.remove('showOpeningExamples');coverPreview(false);return;}
  if(panel.hidden)panel.hidden=false;main.classList.add('showOpeningExamples');coverPreview(true);if(!active||lastId!==chosen){allowFocusedPlay=false;active=true;lastId=chosen;index=0;face='front';stop();doc.getElementById('sampleProduct').textContent=root.ProductCatalog.get(lastId).label;load();}
 }
 doc.getElementById('samplePrevious').onclick=()=>{allowFocusedPlay=false;const count=list().length;if(!count)return;index=(index+count-1)%count;face='front';load();};doc.getElementById('sampleNext').onclick=()=>{allowFocusedPlay=false;if(index>=list().length-1){dismiss();return;}index++;face='front';load();};pause.onclick=()=>{if(motion?.matches)return;paused=!paused;allowFocusedPlay=!paused;schedule();};
 function chooseFace(next){allowFocusedPlay=false;if(face===next){render();schedule();return;}face=next;load();}
 doc.getElementById('sampleFront').onclick=()=>chooseFace('front');doc.getElementById('sampleBack').onclick=()=>chooseFace('back');
 panel.addEventListener('focusin',()=>{focused=true;allowFocusedPlay=false;schedule();});panel.addEventListener('focusout',e=>{focused=contains(e.relatedTarget);allowFocusedPlay=false;schedule();const settle=()=>{focused=contains(doc.activeElement);schedule();};if(root.queueMicrotask)root.queueMicrotask(settle);else Promise.resolve().then(settle);});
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
root.HijyenLabOpeningExamples={eligible,productId,mount,coversPreview:()=>previewCovered};if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',()=>mount(root.document),{once:true});else mount(root.document);
})(window);
;
/* Opening composition only: keep original controls, rendering, values and event handlers. */
(function(root){
 'use strict';
 const MIN_CANVAS_HEIGHT=100,MAX_CANVAS_HEIGHT=320,CLEARANCE=12,NARROW_QUERY='(max-width: 650px)';
 // Yalnız dar ekran + açılış (henüz tasarım yok) + tasarım bölümü görünür iken sıralama değişir.
 function compactOpening(narrow,opening,designHidden){return !!narrow&&!!opening&&!designHidden;}
 function canvasLimit(viewportHeight,canvasTop,afterCanvas,fixedFooterHeight=0){
  if(![viewportHeight,canvasTop,afterCanvas,fixedFooterHeight].every(Number.isFinite)||viewportHeight<=0)return MAX_CANVAS_HEIGHT;
  return Math.max(MIN_CANVAS_HEIGHT,Math.min(MAX_CANVAS_HEIGHT,Math.floor(viewportHeight-canvasTop-afterCanvas-fixedFooterHeight-CLEARANCE)));
 }
 function mount(doc){
  const panel=doc.getElementById('openingExamples'),context=doc.getElementById('journeyProductContext'),main=doc.querySelector('main'),design=doc.getElementById('design');
  if(!panel||!context||!main||!design||panel.dataset.firstViewportMounted==='true')return null;
  const canvas=panel.querySelector('canvas');if(!canvas)return null;
  panel.dataset.firstViewportMounted='true';
  // Move once, not on every sample/change. DOM, visual and keyboard order agree.
  const anchor=context.nextElementSibling||null;
  context.before(panel);
  // Dar ekranda (Y7) açılışta yükleme düğmesi başlığın hemen altında olur: ürün seçimi ve örnek galerisi
  // tasarım bölümünün arkasına taşınır (DOM, görsel ve klavye sırası yine aynı). Masaüstü ve çalışma adımları değişmez.
  const narrow=typeof root.matchMedia==='function'?root.matchMedia(NARROW_QUERY):null;let compacted=false;
  function arrange(){
   if(!narrow||!anchor||typeof design.after!=='function')return false;
   const compact=compactOpening(narrow.matches,main.classList.contains('welcomeEmpty'),design.hidden);
   if(compact){if(design.nextElementSibling!==context)design.after(context);if(context.nextElementSibling!==panel)context.after(panel);compacted=true;}
   else if(compacted){if(context.nextElementSibling!==anchor)anchor.before(context);if(context.previousElementSibling!==panel)context.before(panel);compacted=false;}
   return compact;
  }
  narrow?.addEventListener?.('change',()=>schedule());
  arrange();
  let frame=null,previousLimit=null;
  function update(){
   frame=null;const compact=arrange();if(panel.hidden||design.hidden||!main.classList.contains('welcomeEmpty'))return;
   if(compact){if(previousLimit!==MAX_CANVAS_HEIGHT){previousLimit=MAX_CANVAS_HEIGHT;panel.style.setProperty('--first-viewport-canvas-height',MAX_CANVAS_HEIGHT+'px');}return;}
   const box=canvas.getBoundingClientRect(),card=panel.getBoundingClientRect();
   if(box.width<=0||card.height<=0)return;
   const help=doc.getElementById('contactHelp'),helpBox=help?.getBoundingClientRect(),helpStyle=help&&root.getComputedStyle(help);
   const footer=helpBox&&helpStyle.position==='fixed'?helpBox.height:0;
   const viewport=root.visualViewport?.height||root.innerHeight;
   const limit=canvasLimit(viewport,box.top+(root.scrollY||0),Math.max(0,card.bottom-box.bottom),footer);
   if(limit===previousLimit)return;
   previousLimit=limit;panel.style.setProperty('--first-viewport-canvas-height',limit+'px');
  }
  function schedule(){if(frame!==null)return;frame=root.requestAnimationFrame(update);}
  const resize=typeof root.ResizeObserver==='function'?new root.ResizeObserver(schedule):null;
  for(const node of [panel,doc.querySelector('header'),doc.getElementById('welcomeIntro'),doc.getElementById('journeyProgress'),doc.getElementById('contactHelp')])if(node)resize?.observe(node);
  const observer=typeof root.MutationObserver==='function'?new root.MutationObserver(schedule):null;
  observer?.observe(panel,{attributes:true,attributeFilter:['hidden']});
  observer?.observe(main,{attributes:true,attributeFilter:['class']});
  doc.addEventListener('change',schedule);root.addEventListener('resize',schedule,{passive:true});root.visualViewport?.addEventListener('resize',schedule,{passive:true});
  schedule();return {update,schedule};
 }
 const api={canvasLimit,compactOpening,NARROW_QUERY,mount,MIN_CANVAS_HEIGHT,MAX_CANVAS_HEIGHT,CLEARANCE};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else{root.HijyenLabFirstViewport=api;if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',()=>mount(root.document),{once:true});else mount(root.document);}
})(typeof window!=='undefined'?window:globalThis);
;
/* Yabancı pazar akışı (?lang≠tr). Türkçede hiçbir şey yapmaz.
 * Kurallar (iş kararı): TL fiyat, KDV, il/ilçe ve Türkiye kargo hesabı gösterilmez; fiyat yerine "teklif iste".
 * En az sipariş 1 palet = 36 koli (ürünler aynı palette karışık olabilir); adet koli ile girilir.
 * Özel koku en az 2 palet (72 koli); Oshibori'de 1 palet (36 koli) (Fragrance.customPallets). Baskılı: üretim 25 gün, nakliye teklifte. Baskısız: 5 günde hazır.
 * Numune ücretsiz, kargo müşteriye ait. Isıtıcı dolap fiyatsız gösterilir. Kur API'si çağrılmaz. */
(function (root) {
  'use strict';
  const PALLET_CARTONS = 36, CUSTOM_FRAGRANCE_CARTONS = 72, MAX_CARTONS = 2000;
  const WHATSAPP = '905425699869';
  const REGIONS = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PS PT PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW'.split(' ');
  const pure = { PALLET_CARTONS, CUSTOM_FRAGRANCE_CARTONS, MAX_CARTONS, REGIONS,
    // Koli sayısı kuralı; hata yoksa ''. Metinler Türkçe kaynak anahtarlarıdır (HLI18n.t ile çevrilir).
    // Özel koku alt sınırı (koli): ürüne göre palet × 36 (Oshibori 1 palet, diğerleri 2 palet).
    customCartons(productId) { const pallets = root.Fragrance?.customPallets?.(productId) ?? (productId === 'OSHIBORI' ? 1 : 2); return pallets * PALLET_CARTONS; },
    cartonError(cartons, customFragrance, productId) {
      if (!Number.isSafeInteger(cartons) || cartons < 1 || cartons > MAX_CARTONS) return 'Koli sayısını 1 ile 2.000 arasında bir tam sayı olarak yazın.';
      if (customFragrance && cartons < pure.customCartons(productId)) return pure.customCartons(productId) === PALLET_CARTONS ? 'Özel koku için en az 1 palet (36 koli) gerekir.' : 'Özel koku için en az 2 palet (72 koli) gerekir.';
      return '';
    },
    countries(locale) {
      let names; try { names = new Intl.DisplayNames([locale], { type: 'region' }); } catch { names = null; }
      return REGIONS.map(code => ({ code, name: (names && names.of(code)) || code })).sort((a, b) => a.name.localeCompare(b.name, locale));
    },
    defaultCountry(languages) { for (const l of languages || []) { const m = /^[a-z]{2,3}[-_]([A-Z]{2})$/i.exec(String(l)); if (m && REGIONS.includes(m[1].toUpperCase())) return m[1].toUpperCase(); } return ''; }
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = pure; return; }
  root.HijyenLabForeignMarket = pure;
  const I = root.HLI18n;
  if (!I || !I.abroad) return;
  const doc = root.document, t = (s, v) => I.t(s, v), $ = id => doc.getElementById(id);
  const fmt = n => I.number(n);

  // Türkiye'ye özel hesaplar devre dışı: TCMB kuru alınmaz, yardım mesajı fiyat taşımaz.
  root.ensureOshiboriRate = function () {};
  root.getHijyenLabSummaryHelpContext = function () { return null; };

  function el(tag, props, ...children) { const e = doc.createElement(tag); Object.assign(e, props || {}); for (const c of children) if (c !== null && c !== undefined) e.append(c); return e; }
  function product() { try { return root.ProductCatalog?.get?.(root.selectedProductId) || null; } catch { return null; } }
  function productId() { return root.selectedProductId || 'BM12'; }
  function cartonSize() { try { return root.ProductCatalog.rules(productId()).unitsPerBox; } catch { return null; } }
  function unprinted() { return root.selectedPrintMode === 'unprinted'; }
  function productLabel() { const p = product(); return p ? t(p.label) : productId(); }
  function fragranceInfo() { try { return typeof root.fragranceSnapshot === 'function' ? root.fragranceSnapshot() : null; } catch { return null; } }
  function deliveryText() { return unprinted() ? t('Baskısız ürün: palet bazında, 5 günde hazır. Nakliye süresi teklifinizde bildirilir.') : t('Üretim süresi 25 gün. Nakliye süresi teklifinizde bildirilir.'); }
  function minimumText() {
    const size = cartonSize();
    return t('En az sipariş 1 palettir (36 koli). Farklı ürünler aynı palette birleştirilebilir.') + (size ? ' ' + t('{product}: koli içi {carton} adet · 1 palet = {pallet} adet.', { product: productLabel(), carton: fmt(size), pallet: fmt(size * PALLET_CARTONS) }) : '');
  }

  // 1) Açılış: tahmini teslim tarihi ve Türkiye minimumları yerine yurt dışı kuralları.
  function welcome() {
    const delivery = $('welcomeDelivery');
    if (delivery && !$('foreignDelivery')) delivery.after(el('p', { id: 'foreignDelivery', className: 'foreignNote' }));
    const minimum = $('personaMinimum');
    if (minimum && !$('foreignMinimum')) minimum.after(el('p', { id: 'foreignMinimum', className: 'foreignNote' }));
    if ($('foreignDelivery')) $('foreignDelivery').textContent = deliveryText();
    if ($('foreignMinimum')) $('foreignMinimum').textContent = minimumText();
  }

  // 2) Fiyat sayfası yerine teklif isteği.
  let panel = null, sent = false, capabilities = null;
  function field(id, label, input, hint) { input.id = id; const l = el('label', { className: 'foreignField', htmlFor: id }, el('span', { textContent: label })); l.append(input); if (hint) l.append(el('small', { textContent: hint })); return l; }
  function build() {
    const pricing = $('pricing');
    if (!pricing || panel) return;
    const cartons = el('input', { type: 'number', min: '1', max: String(MAX_CARTONS), step: '1', inputMode: 'numeric', value: String(PALLET_CARTONS), required: true });
    const units = el('output', { id: 'fqUnits', className: 'foreignUnits' });
    const cartonsWarn = el('p', { id: 'fqCartonsWarn', className: 'foreignWarn' }); cartonsWarn.setAttribute('aria-live', 'polite');
    const country = el('select', { required: true, autocomplete: 'country' });
    country.append(el('option', { value: '', textContent: t('Ülke seçin') }));
    for (const c of pure.countries(I.locale)) country.append(el('option', { value: c.code, textContent: c.name }));
    country.value = pure.defaultCountry(root.navigator?.languages || [root.navigator?.language]);
    if (country.value === 'TR') country.value = '';
    const company = el('input', { type: 'text', maxLength: 120, autocomplete: 'organization', required: true });
    const name = el('input', { type: 'text', maxLength: 120, autocomplete: 'name', required: true });
    const email = el('input', { type: 'email', maxLength: 254, autocomplete: 'email', required: true });
    const phone = el('input', { type: 'tel', maxLength: 32, autocomplete: 'tel' });
    for (const [mine, theirs] of [[company, 'customerName'], [name, 'contactName']]) if ($(theirs)?.value) mine.value = $(theirs).value;
    const consent = el('input', { type: 'checkbox', id: 'fqConsent' });
    const consentLabel = el('label', { className: 'requestConsent', htmlFor: 'fqConsent' }, consent, el('span', { textContent: t('Yukarıdaki bilgilerle talebimin kaydedilmesine ve talebim için benimle iletişime geçilmesine izin veriyorum.') }));
    const privacy = el('p', { className: 'hint' }, el('a', { href: 'kvkk-' + I.lang + '.html', target: '_blank', rel: 'noopener', textContent: t('KVKK Aydınlatma Metni') }));
    const send = el('button', { type: 'button', id: 'fqSend', className: 'primary full', textContent: t('Teklif isteğimi gönder') });
    const whatsapp = el('a', { id: 'fqWhatsApp', className: 'outline full foreignWhatsApp waButton', target: '_blank', rel: 'noopener', textContent: t('WhatsApp ile sor') });
    const statusLine = el('p', { id: 'fqStatus', role: 'status' });
    const heaterHost = el('div', { id: 'fqHeater' });
    panel = el('section', { id: 'foreignQuote', className: 'foreignQuote' },
      el('h2', { id: 'fqProduct' }),
      el('p', { id: 'fqDelivery', className: 'foreignNote' }),
      field('fqCartons', t('Koli sayısı'), cartons), units,
      cartonsWarn,
      el('p', { id: 'fqMinimum', className: 'foreignNote' }),
      el('p', { id: 'fqFragrance', className: 'foreignNote' }),
      field('fqCountry', t('Ülke'), country),
      field('fqCompany', t('Firma adı'), company),
      field('fqName', t('Adınız'), name),
      field('fqEmail', t('E-posta'), email),
      field('fqPhone', t('Telefon / WhatsApp (isteğe bağlı)'), phone),
      el('p', { className: 'hint', textContent: t('Fiyat teklifinizi kısa sürede iletiyoruz. Bu form sipariş değildir; ödeme alınmaz.') }),
      // Isıtıcı isteğe bağlı ek üründür; iletişim bilgilerinden sonra, onaydan önce sorulur.
      heaterHost,
      consentLabel, privacy, statusLine, send, whatsapp);
    pricing.querySelector('h1')?.after(panel);
    const controls = { cartons, country, company, name, email, phone, consent, send, whatsapp, statusLine };
    panel.controls = controls;
    const refresh = () => sync();
    for (const c of [cartons, country, company, name, email, phone, consent]) { c.addEventListener('input', refresh); c.addEventListener('change', refresh); }
    send.addEventListener('click', submit);
  }
  function cartonsValue() { const v = Number(panel.controls.cartons.value); return Number.isFinite(v) ? Math.round(v) : NaN; }
  // Teklif kodu (reorder.js) talebe eklenir; panelde bu kodla aranır. Yurt dışında TL fiyat gönderilmez.
  function quoteCodeField() { let code = null; try { code = root.HijyenLabReorder?.code?.(); } catch { code = null; } return typeof code === 'string' && /^HL-[A-HJ-NP-Z2-9]{6}$/.test(code) ? { quoteCode: code } : {}; }
  function customFragrance() { const f = fragranceInfo(); return f && f.id === 'other' ? String(f.customName || '').trim() : ''; }
  function sync() {
    if (!panel) return;
    const c = panel.controls, size = cartonSize(), n = cartonsValue(), custom = customFragrance();
    const customMin = pure.customCartons(productId());
    if (custom && document.activeElement !== c.cartons && n < customMin) c.cartons.value = String(customMin);
    $('fqProduct').textContent = productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'));
    $('fqDelivery').textContent = deliveryText();
    $('fqMinimum').textContent = minimumText();
    const f = fragranceInfo();
    $('fqFragrance').textContent = custom ? (customMin === PALLET_CARTONS ? t('Özel koku: {name}. Özel koku en az 1 palettir ({cartons} koli).', { name: custom, cartons: fmt(customMin) }) : t('Özel koku: {name}. Özel koku en az {pallets} palettir ({cartons} koli).', { name: custom, pallets: fmt(customMin / PALLET_CARTONS), cartons: fmt(customMin) })) : (f && f.label ? t('Koku:') + ' ' + t(f.label) : '');
    const count = cartonsValue();
    const pallets = Math.round(count / PALLET_CARTONS * 100) / 100;
    $('fqUnits').textContent = size && Number.isSafeInteger(count) && count > 0 ? t(pallets === 1 ? '{cartons} koli × {carton} adet = {units} adet (1 palet)' : '{cartons} koli × {carton} adet = {units} adet ({pallets} palet)', { cartons: fmt(count), carton: fmt(size), units: fmt(count * size), pallets: fmt(pallets) }) : '';
    // Koli sayısı yazılırken anında uyarı: geçersiz/özel koku alt sınırı hatası ya da 1 paletin altı bilgisi.
    const typed = String(c.cartons.value).trim() !== '', cartonProblem = typed ? pure.cartonError(count, !!custom, productId()) : '';
    $('fqCartonsWarn').textContent = cartonProblem ? t(cartonProblem) : typed && count >= 1 && count < PALLET_CARTONS ? t('Bu miktar 1 paletin (36 koli) altında. Farklı ürünlerle aynı palette birleştirebilir ya da koli sayısını artırabilirsiniz.') : '';
    c.whatsapp.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message());
    c.send.disabled = sent || !c.consent.checked;
    // Isıtıcı dolap (BM21 hariç), fiyatsız; özet sayfasındaki blok buraya taşınır.
    const heater = $('heaterOffer');
    if (heater && heater.parentElement !== $('fqHeater')) $('fqHeater').append(heater);
    if (heater) heater.hidden = !root.HijyenLabHeaterOffer?.applies(productId());
  }
  function contact() { const c = panel.controls; return { companyName: c.company.value.trim(), contactName: c.name.value.trim(), phone: c.phone.value.trim(), email: c.email.value.trim(), province: '', district: '' }; }
  function countryName(code) { try { return new Intl.DisplayNames([I.locale], { type: 'region' }).of(code); } catch { return code; } }
  function message() {
    const c = panel ? panel.controls : null, size = cartonSize(), n = c ? cartonsValue() : PALLET_CARTONS, f = fragranceInfo(), custom = customFragrance();
    const heater = root.HijyenLabHeaterOffer?.requestedQuantity(productId()) || 0;
    const lines = [t('Merhaba, fiyat teklifi almak istiyorum.'), t('Ürün:') + ' ' + productLabel() + ' · ' + (unprinted() ? t('Baskısız') : t('Logolu / Baskılı'))];
    if (Number.isSafeInteger(n) && n > 0) lines.push(t('Koli sayısı:') + ' ' + fmt(n) + (size ? ' (' + fmt(n * size) + ' ' + t('adet') + ')' : ''));
    if (custom) lines.push(t('Özel koku:') + ' ' + custom); else if (f?.label) lines.push(t('Koku:') + ' ' + t(f.label));
    if (heater) lines.push(t('Islak havlu ısıtıcısı BM41 (RTD-23A):') + ' ' + fmt(heater) + ' ' + t('adet'));
    if (c?.country.value) lines.push(t('Ülke:') + ' ' + countryName(c.country.value));
    if (c?.company.value.trim()) lines.push(t('Firma:') + ' ' + c.company.value.trim());
    if (c?.name.value.trim()) lines.push(t('Ad:') + ' ' + c.name.value.trim());
    if (c?.email.value.trim()) lines.push(t('E-posta:') + ' ' + c.email.value.trim());
    return lines.join('\n');
  }
  function say(text) { panel.controls.statusLine.textContent = text; }
  async function leadEnabled() {
    if (capabilities) return capabilities.leadEnabled === true;
    try { const r = await root.fetch('/api/lead-capabilities', { credentials: 'same-origin', cache: 'no-store' }); capabilities = r.ok ? await r.json() : {}; } catch { capabilities = {}; }
    return capabilities.leadEnabled === true && capabilities.leadConsentVersion === 'lead-v1';
  }
  async function submit() {
    if (sent) return;
    const c = panel.controls, n = cartonsValue(), custom = customFragrance(), info = contact();
    const problem = pure.cartonError(n, !!custom, productId()) || (!c.country.value ? 'Ülkenizi seçin.' : '') || (!info.companyName ? 'Firma adını yazın.' : '') || (!info.contactName ? 'Adınızı yazın.' : '') || (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email) ? 'Geçerli bir e-posta adresi yazın.' : '') || (info.phone && (!/^\+?[0-9 ()-]+$/.test(info.phone) || info.phone.replace(/\D/g, '').length < 7 || info.phone.replace(/\D/g, '').length > 15) ? 'Geçerli bir telefon numarası yazın.' : '') || (!c.consent.checked ? 'Devam etmek için izin kutusunu işaretleyin.' : '');
    if (problem) { say(t(problem)); return; }
    let base = null; try { base = root.getHijyenLabLeadRequestContext?.('contact_request') || null; } catch { base = null; }
    const size = cartonSize();
    if (!base || !size) { say(t('Talep hazırlanamadı. Lütfen WhatsApp ile bize yazın.')); return; }
    if (!(await leadEnabled())) { say(t('Talep formu şu anda kullanılamıyor. Lütfen WhatsApp ile bize yazın.')); return; }
    const standard = !custom && base.fragrance ? base.fragrance : null;
    const kind = !custom && standard && (base.printMode === 'unprinted' || base.design) ? 'complete' : 'contact_request';
    const payload = { requestId: root.crypto.randomUUID(), kind, printMode: base.printMode, consent: { accepted: true, version: 'lead-v1' }, productId: base.productId, quantity: n * size, fragrance: custom ? null : standard, contact: info, design: base.printMode === 'unprinted' ? null : base.design, heaterQuantity: base.heaterQuantity || null, ...quoteCodeField(), market: { lang: I.lang, country: c.country.value, cartons: n, customFragrance: custom } };
    c.send.disabled = true; say(t('Talebiniz gönderiliyor…'));
    try {
      const response = await root.fetch('/api/leads', { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw Object.assign(Error('http'), { status: response.status });
      sent = true;
      root.HijyenLabAtolyeEvents?.send('hl_atolye_teklif', { hl_adim: 'talep' });
      root.HijyenLabStepHistory?.markSent();
      say(t('Teşekkürler. Talebiniz alındı; fiyat teklifinizi kısa sürede iletiyoruz.'));
    } catch (error) {
      say(error && error.status === 429 ? t('Şu anda çok sayıda talep geliyor; talebiniz kaydedilemedi. Bilgilerinizi WhatsApp ile hemen iletebilirsiniz.') : error && error.status === 422 ? t('Bu ifade içerik kurallarımıza uygun değil. Lütfen metni düzenleyin; diğer seçimleriniz korunur.') : t('Talebiniz gönderilemedi. Lütfen yeniden deneyin veya WhatsApp ile bize yazın.'));
    } finally { sync(); }
  }

  // 3) Ücretsiz numune: kargo ücreti müşteriye aittir.
  function sample() {
    const form = $('sampleName')?.closest('form,section,dialog,div');
    if (form && !$('foreignSampleNote')) { const note = el('p', { id: 'foreignSampleNote', className: 'foreignNote', textContent: t('Numune ücretsizdir; kargo ücreti alıcıya aittir.') }); const first = form.querySelector('p'); if (first) first.after(note); else form.prepend(note); }
  }
  // Gizlilik bildirimi bağlantıları dilin kendi sayfasına gider (Türkçe kvkk.html aynen kalır).
  function links() { for (const a of doc.querySelectorAll('a[href="kvkk.html"]')) a.setAttribute('href', 'kvkk-' + I.lang + '.html'); }
  // Özel koku seçildiyse gizli adet alanı yurt dışı alt sınırına (ürünün özel koku kolisi × koli içi adet) çekilir;
  // aynı kural (ör. en az 72 koli, Oshibori 36 koli) teklif isteğinde ayrıca uygulanır.
  function customQuantity() { const q = $('qty'), size = cartonSize(); if (!q || !customFragrance() || !size) return; const min = pure.customCartons(productId()) * size; if (Number(q.value) < min) { q.value = String(min); q.dispatchEvent(new root.Event('input', { bubbles: true })); q.dispatchEvent(new root.Event('change', { bubbles: true })); } }
  // Türkiye fiyat metinleri (birim fiyat, KDV notu, fiyat dökümü) yabancı dilde gizlenmekle kalmaz, sayfadan çıkarılır.
  function scrub() {
    for (const n of doc.querySelectorAll('[data-commercial-prices],[data-commercial-vat],[data-commercial-quantities],#pricing details.priceNotes,#pricing h2 > small,#domesticNote')) n.remove();
    for (const id of ['breakdown', 'deliveryNote']) { const e = $(id); if (e && e.childNodes.length) e.replaceChildren(); }
  }
  // Türkçe yurt dışı modunda (?teslim=yurtdisi) "fiyat" düğmeleri teklif isteğine döner (yabancı dillerde sözlük aynısını yapar).
  const TR_ABROAD = Object.freeze({ 'Tercihimi onayla ve fiyatı gör': 'Tercihimi onayla ve teklif iste', 'Görsel yüklemeden fiyat al': 'Görsel yüklemeden teklif iste', 'Fiyatı gör →': 'Teklif iste →', 'Fiyatınız': 'Teklif isteğiniz', 'Fiyat / teklif': 'Teklif isteği', 'Merhaba, fiyat teklifi almak istiyorum.': 'Merhaba, yurt dışı teslim için teklif almak istiyorum.' });
  function abroadWording() {
    if (I.lang !== 'tr') return;
    const w = doc.createTreeWalker(doc.body, root.NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { const k = n.nodeValue.trim(); if (Object.hasOwn(TR_ABROAD, k)) n.nodeValue = n.nodeValue.replace(k, TR_ABROAD[k]); }
  }
  function tick() { try { scrub(); abroadWording(); links(); customQuantity(); welcome(); build(); sync(); sample(); } catch (error) { root.console?.warn?.('[foreign-market]', error); } }
  function start() { tick(); for (const id of ['breakdown', 'deliveryNote']) { const e = $(id); if (e && root.MutationObserver) new root.MutationObserver(scrub).observe(e, { childList: true, characterData: true, subtree: true }); } root.setInterval(tick, 700); doc.addEventListener('change', () => setTimeout(tick, 0)); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Teslim yeri seçimi (yalnız Türkçe atölye): "Türkiye" fiyatlı akış, "Yurt dışı" fiyatsız palet/koli teklif isteği.
 * Yurt dışı seçimi adrese ?teslim=yurtdisi ekleyip sayfayı yeniden açar (HLI18n.abroad); tasarım başlamadan, açılışta sorulur. */
(function (root) {
  'use strict';
  const PARAM = 'teslim', ABROAD = 'yurtdisi';
  function target(href, abroad) {
    const url = new URL(href);
    if (abroad) url.searchParams.set(PARAM, ABROAD); else url.searchParams.delete(PARAM);
    return url.toString();
  }
  const api = { PARAM, ABROAD, target };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabDeliveryPlace = api;
  const doc = root.document, I = root.HLI18n;
  if (!doc || !I || I.lang !== 'tr') return;
  function button(label, abroad) {
    const b = doc.createElement('button');
    b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', String(I.abroad === abroad));
    if (I.abroad !== abroad) b.addEventListener('click', () => {
      root.location.replace(target(root.location.href, abroad));
    });
    return b;
  }
  function mount() {
    const anchor = doc.getElementById('welcomeDelivery');
    if (!anchor || doc.getElementById('deliveryPlace')) return !!anchor;
    const box = doc.createElement('div'); box.id = 'deliveryPlace'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Teslim yeri');
    const label = doc.createElement('span'); label.textContent = 'Teslim yeri:';
    box.append(label, button('Türkiye', false), button('Yurt dışı', true));
    if (I.abroad) { const note = doc.createElement('small'); note.textContent = 'Yurt dışı teslimde fiyat yerine palet bazında teklif isteği alınır.'; box.append(note); }
    anchor.before(box);
    return true;
  }
  let tries = 0;
  const timer = root.setInterval(() => { if (mount() || ++tries > 40) root.clearInterval(timer); }, 250);
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Adımları (tasarım → arka yüz → koku → teklif → özet) tarayıcı geçmişine yazar: geri tuşu önceki adıma döner.
   - Adresi değiştirmez (yalnız history.state). İlk adım replaceState ile işaretlenir; ilk adımda geri tuşu önceki sayfaya
     (iframe içindeyken ana sitenin önceki sayfasına) gider.
   - Uygulama içi "geri" düğmeleri de geçmişte geri gider (history.go), böylece ileri/geri yığını tarayıcıyla aynı kalır.
   - Kaydedilmemiş tasarım varken sayfadan çıkışta tarayıcının standart uyarısı (beforeunload). Cihazdaki taslak güncelse
     ya da teklif talebi gönderildiyse uyarı yok.
   Not: app.js'teki üst seviye `let history` dizisi window.history'yi gölgeler; burada hep root.history kullanılır. */
(function (root) {
  'use strict';
  const SCREENS = Object.freeze(['design', 'rear', 'fragrance', 'pricing', 'summary']);
  // Saf yığın mantığı (test edilir). nav(screen) uygulamada görünen ekran değişince çağrılır.
  function createStack(initial) {
    let stack = [initial], idx = 0;
    return {
      get idx() { return idx; },
      get list() { return stack.slice(); },
      current() { return stack[idx]; },
      // { op:'none' } | { op:'push', idx } | { op:'go', delta, idx }
      nav(screen) {
        if (screen === stack[idx]) return { op: 'none' };
        const back = stack.lastIndexOf(screen, idx - 1);
        if (idx > 0 && back >= 0) { const delta = back - idx; idx = back; return { op: 'go', delta, idx }; }
        stack = stack.slice(0, idx + 1); stack.push(screen); idx = stack.length - 1;
        return { op: 'push', idx };
      },
      // Tarayıcı geri/ileri: hedef dizin (geçmişte kayıtlı). Ekran adı yığında yoksa kayıttan alınır.
      pop(toIdx, screen) {
        if (!Number.isInteger(toIdx) || toIdx < 0) return null;
        if (toIdx >= stack.length) { while (stack.length < toIdx) stack.push(stack[stack.length - 1]); stack[toIdx] = screen; }
        else if (screen && stack[toIdx] !== screen) stack[toIdx] = screen;
        idx = toIdx; return stack[idx];
      },
      replace(screen) { stack[idx] = screen; },
    };
  }
  const api = { SCREENS, createStack };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const doc = root.document, hist = root.history;
  if (!doc || !hist || typeof hist.pushState !== 'function') { root.HijyenLabStepHistory = Object.freeze(api); return; }
  const el = id => doc.getElementById(id);
  const visible = id => { const node = el(id); return !!node && !node.hidden; };
  function currentScreen() {
    if (visible('summary')) return 'summary';
    if (visible('pricing')) return 'pricing';
    if (visible('fragrancePanel')) return 'fragrance';
    if (visible('rearPreview')) return 'rear';
    return 'design';
  }
  const KEY = 'hlStep';
  const stateFor = (screen, idx) => Object.assign({}, hist.state && typeof hist.state === 'object' ? hist.state : {}, { [KEY]: screen, hlIdx: idx });
  let stack = null, expectPops = 0, applying = false, queued = false, sentWhileDesign = false;
  function write(kind, screen, idx) { try { hist[kind](stateFor(screen, idx), ''); } catch { /* geçmiş kullanılamazsa adımlar yine çalışır */ } }
  function open(screen) {
    try {
      if (screen === 'design') { if (typeof root.go === 'function') root.go(1); }
      else if (screen === 'rear') { if (typeof root.hideFragrance === 'function') root.hideFragrance(); if (typeof root.showRearPreview === 'function') root.showRearPreview(); }
      else if (screen === 'fragrance') { if (typeof root.showFragrance === 'function') root.showFragrance(); }
      else if (screen === 'pricing') { if (typeof root.go === 'function') root.go(2); }
      else if (screen === 'summary') { if (typeof root.go === 'function') root.go(3); }
    } catch { /* ekran açılamazsa mevcut ekran kalır */ }
  }
  function sync() {
    queued = false;
    if (!stack || applying) return;
    const screen = currentScreen(), result = stack.nav(screen);
    if (result.op === 'push') write('pushState', screen, result.idx);
    else if (result.op === 'go') { expectPops++; try { hist.go(result.delta); } catch { expectPops--; } }
  }
  function queue() { if (!queued) { queued = true; Promise.resolve().then(sync); } }
  function onPop(e) {
    const data = e && e.state;
    if (!stack || !data || typeof data !== 'object' || !SCREENS.includes(data[KEY])) return;
    if (expectPops > 0) { expectPops--; stack.pop(data.hlIdx, data[KEY]); return; }
    const target = stack.pop(data.hlIdx, data[KEY]);
    if (!target || target === currentScreen()) return;
    applying = true;
    open(target);
    Promise.resolve().then(() => {
      applying = false;
      // Ekran açılamadıysa (ör. tasarım sorunu) bu geçmiş kaydı gerçekte görünen ekrana göre düzeltilir.
      const actual = currentScreen();
      if (actual !== target) { stack.replace(actual); write('replaceState', actual, stack.idx); }
    });
  }
  function start() {
    stack = createStack(currentScreen());
    write('replaceState', stack.current(), 0);
    const observer = new root.MutationObserver(queue);
    for (const id of ['design', 'rearPreview', 'fragrancePanel', 'pricing', 'summary']) { const node = el(id); if (node) observer.observe(node, { attributes: true, attributeFilter: ['hidden'] }); }
    root.addEventListener('popstate', onPop);
  }
  // Çıkış uyarısı.
  function designStarted() { try { return typeof root.hasCustomerDesign === 'function' && !!root.hasCustomerDesign(); } catch { return false; } }
  function needsWarning() {
    if (!designStarted()) { sentWhileDesign = false; return false; }
    if (sentWhileDesign) return false;
    try { if (root.HijyenLabDraftUI && typeof root.HijyenLabDraftUI.isSaved === 'function' && root.HijyenLabDraftUI.isSaved()) return false; } catch { /* yok say */ }
    return true;
  }
  root.addEventListener('beforeunload', e => { if (!needsWarning()) return; e.preventDefault(); e.returnValue = ''; return ''; });
  function markSent() { sentWhileDesign = designStarted(); }
  root.HijyenLabStepHistory = Object.freeze({ ...api, currentScreen, needsWarning, markSent, stack: () => stack && stack.list, index: () => stack && stack.idx });
  // Taslak geri yükleme ya da yerel durum ilk ekranı değiştirebilir; yükleme bitince başlar.
  if (doc.readyState === 'complete') start(); else root.addEventListener('load', start, { once: true });
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Fotoğraftaki logonun çerçevelenmesi (11 Aralık 2026; 14 Aralık 2026'da yenilendi).
   - Yüklenen görsel fotoğrafsa (kamera EXIF'i olan JPEG ya da uygulamanın fotoğraf diye ayırdığı görsel) logonun yeri
     tahmin edilmez: müşteri, köşeleri sürüklenebilen bir çerçeveyi logosunun çevresine kendisi getirir ve onaylar.
   - Çerçevenin içi PhotoInkSeparation ile düz renklere ayrılır (yapay zekâ, OCR, dış servis yok; belirlenimli).
   - Ayrılan logo "Logonuz böyle mi görünüyor?" ekranında gösterilir; "Evet" denince temiz logo dosyası gibi olağan
     yoldan (routeUploadedFile 'logo') ambalaja, baskı rengi sayımına ve fiyata gider.
   - Sonuç güvenilir değilse (3'ten çok renk, çok az/çok fazla mürekkep, bulanıklık) fiyat gösterilmez; tasarımcıya
     (WhatsApp) yönlendirilir. Yanlış logo sessizce gösterilmez.
   - Temiz PNG/JPG/PDF logo dosyaları bu ekrana hiç uğramaz.
   - Görsel yalnız bu cihazda işlenir; hiçbir yere gönderilmez. */
(function (root) {
  'use strict';
  const doc = root.document, PP = root.PackagePhoto, SEP = root.PhotoInkSeparation, F = root.PhotoFrame;
  if (!doc || !PP || !SEP || !F || typeof routeUploadedFile !== 'function') return;
  const t = s => (root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t(s) : s);
  const say = m => { if (typeof root.status === 'function') root.status(m); };
  const TEAM_MESSAGE = 'Merhaba, paket fotoğrafımdaki logonun temiz olarak hazırlanmasını istiyorum. Fotoğrafı bu mesaja ekliyorum.';
  const raster = file => !!file && !/\.(pdf|svg)$/i.test(file.name || '') && !/pdf|svg/i.test(file.type || '');
  const CORNERS = [['nw', 'Sol üst köşe'], ['ne', 'Sağ üst köşe'], ['sw', 'Sol alt köşe'], ['se', 'Sağ alt köşe']];

  const panel = doc.createElement('section'); panel.id = 'photoFrame'; panel.hidden = true;
  panel.innerHTML = '<div id="photoFrameStep"><h1>Logonuz bu çerçevenin içinde mi?</h1>'
    + '<p class="subtitle">Köşeleri sürükleyerek çerçeveyi yalnız logonuzun etrafına getirin. Adres, telefon gibi yazıları dışarıda bırakın.</p>'
    + '<div id="photoFrameStage" class="photoFrameStage"><canvas id="photoFrameCanvas" width="900" height="600" aria-hidden="true"></canvas>'
    + '<div id="photoFrameBox" class="photoFrameBox" tabindex="0" role="group" aria-label="Logo çerçevesi. Ok tuşlarıyla taşıyın."></div>'
    + CORNERS.map(([c, label]) => '<button type="button" class="photoFrameHandle" data-corner="' + c + '" aria-label="' + label + '"></button>').join('')
    + '</div>'
    + '<p id="photoFrameMessage" class="actionHelp" role="status"></p>'
    + '<div class="photoFrameActions"><button id="photoFrameRotate" class="outline" type="button">↻ Döndür</button>'
    + '<button id="photoFrameContinue" class="primary" type="button">Evet, devam et</button></div>'
    + '<a id="photoFrameDesigner" class="photoFrameDesigner" target="_blank" rel="noopener">Fotoğraf net değil — tasarımcımız hazırlasın</a></div>'
    + '<div id="photoFrameResult" hidden><h1>Logonuz böyle mi görünüyor?</h1>'
    + '<p class="subtitle">Tüm harfler ve parçalar duruyor mu kontrol edin. Bu bir önizlemedir; baskı dosyası ekibimizce ayrıca hazırlanır.</p>'
    + '<div class="transparentGrid photoFrameResultImage"><img id="photoFrameExtracted" alt="Fotoğraftan ayrılan logo"></div>'
    + '<div class="photoFrameActions"><button id="photoFrameAdjust" class="outline" type="button">Çerçeveyi düzelt</button>'
    + '<button id="photoFrameApply" class="primary" type="button">Evet</button></div>'
    + '<a id="photoFrameDesigner2" class="photoFrameDesigner" target="_blank" rel="noopener">Fotoğraf net değil — tasarımcımız hazırlasın</a></div>'
    + '<div id="photoFrameTeam" hidden><h1>Logonuzu tasarımcımız hazırlasın</h1>'
    + '<p class="subtitle">Bu fotoğraftan logonuzu güvenle ayıramadık. Yanlış bir görünüm ve fiyat göstermemek için logonuzu tasarımcımız hazırlasın.</p>'
    + '<a id="photoFrameWhatsapp" class="primary full" target="_blank" rel="noopener">WhatsApp’tan gönder</a>'
    + '<button id="photoFrameRetry" class="outline full" type="button">Çerçeveyi düzelt</button></div>'
    + '<button id="photoFrameCancel" class="back" type="button">← Vazgeç</button>';
  const design = doc.getElementById('design');
  if (!design || !design.parentNode) return;
  design.parentNode.insertBefore(panel, design);
  const $ = id => doc.getElementById(id), canvas = $('photoFrameCanvas'), ctx = canvas.getContext('2d'), stage = $('photoFrameStage'), box = $('photoFrameBox');
  const handles = Array.from(panel.querySelectorAll('.photoFrameHandle'));
  let source = null, rect = null, drag = null, result = null, busy = false, operation = 0, photoFile = null, applying = false;
  const owned = new WeakSet();   // çerçeve ekranına alınan fotoğraflar

  const { DEFAULT_RECT, moveCorner, moveRect, rotateRect } = F;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function paint() {
    if (!source) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    if (!rect) return;
    const W = canvas.width, H = canvas.height, x = rect.x0 * W, y = rect.y0 * H, w = (rect.x1 - rect.x0) * W, h = (rect.y1 - rect.y0) * H;
    ctx.save(); ctx.fillStyle = 'rgba(8,16,48,.55)';
    ctx.fillRect(0, 0, W, y); ctx.fillRect(0, y + h, W, H - y - h); ctx.fillRect(0, y, x, h); ctx.fillRect(x + w, y, W - x - w, h);
    ctx.restore();
    const pct = v => (v * 100).toFixed(3) + '%';
    Object.assign(box.style, { left: pct(rect.x0), top: pct(rect.y0), width: pct(rect.x1 - rect.x0), height: pct(rect.y1 - rect.y0) });
    for (const el of handles) { const c = el.dataset.corner; el.style.left = pct(c.includes('w') ? rect.x0 : rect.x1); el.style.top = pct(c.includes('n') ? rect.y0 : rect.y1); }
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) };
  }
  function changed() { operation++; result = null; paint(); }
  for (const el of handles) {
    el.addEventListener('pointerdown', e => { if (!source || busy) return; e.preventDefault(); e.stopPropagation(); drag = { corner: el.dataset.corner }; if (el.setPointerCapture) el.setPointerCapture(e.pointerId); });
    el.addEventListener('keydown', e => {
      const d = F.keyStep(e.key, e.shiftKey);
      if (!d || !rect || busy) return;
      e.preventDefault();
      const c = el.dataset.corner, x = (c.includes('w') ? rect.x0 : rect.x1) + d[0], y = (c.includes('n') ? rect.y0 : rect.y1) + d[1];
      rect = moveCorner(rect, c, x, y); changed();
    });
  }
  box.addEventListener('pointerdown', e => { if (!source || busy || !rect) return; e.preventDefault(); const p = point(e); drag = { move: true, from: p, start: rect }; if (box.setPointerCapture) box.setPointerCapture(e.pointerId); });
  box.addEventListener('keydown', e => {
    const d = F.keyStep(e.key, e.shiftKey);
    if (!d || !rect || busy) return;
    e.preventDefault(); rect = moveRect(rect, d[0], d[1]); changed();
  });
  // Çerçevenin dışında sürükleme: yeni bir çerçeve çizer (fareyle hızlı seçim).
  canvas.addEventListener('pointerdown', e => { if (!source || busy) return; e.preventDefault(); const p = point(e); drag = { draw: p }; if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); });
  const onMove = e => {
    if (!drag) return;
    const p = point(e);
    if (drag.corner) rect = moveCorner(rect, drag.corner, p.x, p.y);
    else if (drag.move) rect = moveRect(drag.start, p.x - drag.from.x, p.y - drag.from.y);
    else if (drag.draw && F.fromPoints(drag.draw, p)) rect = F.fromPoints(drag.draw, p);
    else return;
    changed();
  };
  const end = () => { drag = null; };
  for (const el of [canvas, box, ...handles]) { el.addEventListener('pointermove', onMove); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); }

  function layout() {
    const long = 1000, k = long / Math.max(source.width, source.height);
    canvas.width = Math.max(1, Math.round(source.width * k)); canvas.height = Math.max(1, Math.round(source.height * k));
    fit();
  }
  // Sahne, fotoğrafın en-boy oranıyla genişliğe ve ekran yüksekliğinin %62'sine sığar (bozulmadan).
  function fit() {
    if (!source) return;
    const availW = Math.max(200, (stage.parentNode && stage.parentNode.clientWidth) || 360), availH = Math.max(240, (root.innerHeight || 800) * 0.62);
    const s = Math.min(availW / source.width, availH / source.height);
    stage.style.width = Math.round(source.width * s) + 'px'; stage.style.height = Math.round(source.height * s) + 'px';
  }
  if (root.addEventListener) root.addEventListener('resize', () => { if (!panel.hidden) fit(); });
  $('photoFrameRotate').addEventListener('click', () => {
    if (!source || busy) return;
    const c = doc.createElement('canvas'); c.width = source.height; c.height = source.width;
    const g = c.getContext('2d'); g.translate(c.width, 0); g.rotate(Math.PI / 2); g.drawImage(source, 0, 0);
    source = c; rect = rotateRect(rect || DEFAULT_RECT); layout(); changed();
    track('dondur');
  });

  // Çerçeve kesiti: en uzun kenarı 1200 piksel (büyütme yok).
  function selectedPixels() {
    const { sx, sy, sw, sh } = F.pixelBox(rect, source.width, source.height);
    const k = Math.min(1, 1200 / Math.max(sw, sh)), c = doc.createElement('canvas');
    c.width = Math.max(8, Math.round(sw * k)); c.height = Math.max(8, Math.round(sh * k));
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(source, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return { image: g.getImageData(0, 0, c.width, c.height), box: [sx, sy, sx + sw, sy + sh] };
  }
  // Ayrılan logo: mürekkep kutusu + kenar payı. Açık (beyaz) mürekkep varsa fotoğraftaki zemin rengi logonun
  // zemin plakası olur; beyaz ambalajda beyaz yazı kaybolmaz.
  // Zemin deseni olsa da kesit logo kutusudur: logo olağan boyunda yerleşir, desen ayrıca bütün zemine döşenir;
  // paket zemini onaylanan ürün bölgesinin renginden gelir (sourcePackageGroundEvidence).
  const cutBox = r => r.box;
  function logoCanvas(r) {
    const b = cutBox(r), pad = Math.max(8, Math.round(0.04 * Math.max(b[2] - b[0], b[3] - b[1])));
    const layer = doc.createElement('canvas'), cut = doc.createElement('canvas');
    layer.width = r.width; layer.height = r.height; layer.getContext('2d').putImageData(new ImageData(r.data, r.width, r.height), 0, 0);
    cut.width = b[2] - b[0] + 2 * pad; cut.height = b[3] - b[1] + 2 * pad;
    const g = cut.getContext('2d');
    // Zemin deseni varsa plaka yoktur: paket zemini zaten o renktir ve plaka logonun çevresindeki deseni örterdi.
    if (r.ground && !r.pattern) { g.fillStyle = r.ground; g.fillRect(0, 0, cut.width, cut.height); }
    g.drawImage(layer, b[0], b[1], b[2] - b[0], b[3] - b[1], pad, pad, b[2] - b[0], b[3] - b[1]);
    return cut;
  }
  function designerLinks() {
    const help = root.HijyenLabContactHelp;
    for (const id of ['photoFrameDesigner', 'photoFrameDesigner2', 'photoFrameWhatsapp']) {
      const link = $(id);
      if (help && typeof help.messageLink === 'function') { link.href = help.messageLink(t(TEAM_MESSAGE)); link.hidden = false; } else link.hidden = true;
    }
  }
  function view(name) {
    $('photoFrameStep').hidden = name !== 'frame'; $('photoFrameResult').hidden = name !== 'result'; $('photoFrameTeam').hidden = name !== 'team';
    if (panel.scrollIntoView) panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function track(outcome) { try { if (root.recordProcessingDiagnostic) root.recordProcessingDiagnostic('package-photo-frame', outcome); } catch { /* isteğe bağlı */ } }
  for (const id of ['photoFrameDesigner', 'photoFrameDesigner2', 'photoFrameWhatsapp']) $(id).addEventListener('click', () => track('tasarimci'));

  $('photoFrameContinue').addEventListener('click', async () => {
    if (!rect || busy || !source) return;
    operation++; const op = operation; busy = true; $('photoFrameContinue').disabled = true;
    $('photoFrameMessage').textContent = t('Çerçevedeki renkler ayrılıyor…');
    try {
      await new Promise(r => (root.requestAnimationFrame || setTimeout)(r));
      const sel = selectedPixels(), r = SEP.separate(sel.image.data, sel.image.width, sel.image.height, { smooth: true });
      if (op !== operation) return;
      if (!r.ok || !r.reliable) { result = null; track('guvenilmez:' + (r.reasons || [r.reason]).join(',')); view('team'); return; }
      const cut = logoCanvas(r), blob = await new Promise(res => cut.toBlob(res, 'image/png'));
      if (op !== operation) return;
      if (!blob) { view('team'); return; }
      // Zemin deseni (tram kafesi) kesit koordinatından logo dosyasının koordinatına taşınır (logoCanvas ile aynı pay).
      const pb = cutBox(r), pad = Math.max(8, Math.round(0.04 * Math.max(pb[2] - pb[0], pb[3] - pb[1])));
      const pattern = r.pattern ? { ...r.pattern, origin: [r.pattern.origin[0] - pb[0] + pad, r.pattern.origin[1] - pb[1] + pad], sourceWidth: cut.width, sourceHeight: cut.height } : null;
      result = { file: new File([blob], 'fotograftan-ayrilan-logo.png', { type: 'image/png' }), inks: r.inks, ground: r.ground, box: sel.box, quality: r.quality, pattern };
      $('photoFrameExtracted').src = cut.toDataURL('image/png');
      view('result'); track('ayrildi');
    } catch { if (op === operation) view('team'); }
    finally { if (op === operation) { busy = false; $('photoFrameContinue').disabled = false; $('photoFrameMessage').textContent = ''; } }
  });
  const backToFrame = () => { if (busy) return; operation++; result = null; view('frame'); fit(); paint(); };
  $('photoFrameAdjust').addEventListener('click', backToFrame);
  $('photoFrameRetry').addEventListener('click', backToFrame);

  // "Evet": ayrılan logo, temiz logo dosyası gibi olağan yoldan işlenir (baskı rengi sayımı, ambalaj, fiyat).
  $('photoFrameApply').addEventListener('click', async () => {
    if (!result || busy) return;
    const chosen = result; busy = true; $('photoFrameApply').disabled = true;
    try {
      close();
      applying = true;
      try { await routeUploadedFile(chosen.file, 'logo'); } finally { applying = false; }
      if (typeof state !== 'undefined' && state.logo && !state.designBlocked) {
        state.logoName = t('Fotoğraftan ayrılan logo');
        state.groundPattern = chosen.pattern && typeof logoImg !== 'undefined' && logoImg ? { ...chosen.pattern, logo: logoImg } : null;
        // Açık (beyaz) mürekkep renkli zeminde: zemin, müşterinin çerçeveleyip onayladığı ürün bölgesinin rengidir ve
        // ambalaj zemini olarak önerilir (incelenmiş ürün bölgesi kanıtı). Küçültülmüş görselin renk ölçümüne bırakılmaz.
        const source = root.processingSession?.getState?.().source?.sha256 || null, det = state.bgDetection?.color;
        const near = (a, b) => /^#[0-9a-f]{6}$/i.test(a || '') && /^#[0-9a-f]{6}$/i.test(b || '') && Math.hypot(...[1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16))) <= 24;
        state.sourcePackageGroundEvidence = chosen.ground && source ? { sourceIdentity: source, scope: 'package', reviewed: true, basis: 'product-region', color: near(det, chosen.ground) ? det : chosen.ground } : null;
        if (state.sourcePackageGroundEvidence && typeof applySourceGroundScope === 'function') applySourceGroundScope('native-artwork');
        try { if (root.recordProcessingDiagnostic) root.recordProcessingDiagnostic('package-photo-frame-source', JSON.stringify({ box: chosen.box, inks: chosen.inks, ground: chosen.ground, quality: chosen.quality })); } catch { /* isteğe bağlı */ }
        if (typeof refresh === 'function') refresh();
        say(t('Fotoğraftan ayrılan logo ambalajda. Tüm harfleri ve parçaları kontrol edip onaylayın.'));
      }
      track('kullanildi');
    } finally { busy = false; $('photoFrameApply').disabled = false; }
  });
  function close() { operation++; panel.hidden = true; drag = null; doc.body.classList.remove('photoFrameOpen'); }
  $('photoFrameCancel').addEventListener('click', () => { close(); go(1); });
  const HIDE = ['uploadStart', 'design', 'pricing', 'summary', 'pdfPicker', 'photoEditor', 'brandRegionPanel'];
  const hideOthers = () => { for (const id of HIDE) { const el = $(id); if (el) el.hidden = true; } };
  // Yükleme bittikten sonra gelen "tasarım adımı" çağrıları açık çerçeveyi kapatmaz; başka adıma geçiş kapatır.
  const beforeGo = go; go = function (n) { const out = beforeGo(n); if (!panel.hidden) { if (n === 1) hideOthers(); else close(); } return out; };

  async function open(options = {}) {
    const file = photoFile || (typeof lastUploadedFile !== 'undefined' ? lastUploadedFile : null);
    if (!raster(file)) { say(t('Önce bir fotoğraf yükleyin.')); return false; }
    const op = ++operation;
    try {
      // Tarayıcı EXIF yönünü uygular (telefon fotoğrafı dik görünür).
      const bitmap = await createImageBitmap(file);
      if (op !== operation) { if (bitmap.close) bitmap.close(); return false; }
      const k = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height)), c = doc.createElement('canvas');
      c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k); c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height);
      if (bitmap.close) bitmap.close();
      source = c; rect = { ...(options.rect || DEFAULT_RECT) }; result = null; busy = false; drag = null;
      layout(); designerLinks();
      hideOthers();
      panel.hidden = false; doc.body.classList.add('photoFrameOpen'); view('frame');
      $('photoFrameContinue').disabled = false; $('photoFrameMessage').textContent = '';
      fit(); paint();
      track(options.auto ? 'acildi-otomatik' : 'acildi');
      return true;
    } catch { say(t('Fotoğraf açılamadı. PNG veya JPG olarak yeniden yükleyin.')); return false; }
  }

  // "Yerleştirilemedi" ekranına ve tasarım adımına tek giriş.
  const recovery = $('referenceRecovery'), start = $('recoveryStart');
  if (recovery && start) {
    const b = doc.createElement('button'); b.type = 'button'; b.id = 'recoveryFrame'; b.className = 'primary full'; b.textContent = 'Fotoğrafta logonun yerini seçin';
    b.addEventListener('click', () => open()); start.parentNode.insertBefore(b, start);
  }

  // Fotoğraf ayrımı:
  // 1) Kamera fotoğrafı (JPEG içinde EXIF üretici/model/çekim zamanı): olağan işlem hiç çalışmaz, çerçeve ekranı açılır.
  // 2) Diğer görseller olağan yoldan geçer; uygulamanın kendi ayrımı (routeImageCandidate: fotoğraf dokusu, fotoğraftaki
  //    panel) görseli kesin fotoğraf sayarsa claimPhoto çağrılır: logonun yeri tahmin edilmez, yazı okunmaz/yeniden çizilmez.
  // Temiz logo dosyaları (PNG/SVG/PDF ve fotoğraf olmayan JPG) bu ekrana uğramaz; olağan hızlı yolları değişmez.
  let seq = 0;
  const unprinted = () => typeof isUnprinted === 'function' && isUnprinted();
  // Olağan işlem bu dosyayı fotoğraf saydığında (routeImageCandidate) çağrılır: işlem burada durur
  // (yeni oturum açılır, eski oturum sonuç üretmez) ve çerçeve ekranı açılır.
  function claimPhoto(file) {
    if (!file || applying || unprinted() || !raster(file)) return false;
    owned.add(file); if (photoFile) owned.add(photoFile);
    try {
      const session = root.processingSession;
      if (session) { const token = session.begin({ name: file.name, byteLength: file.size }); session.pendingSelection(token, 'Photo awaiting the customer-confirmed logo frame.'); }
    } catch { /* oturum yoksa önemsiz */ }
    const mine = seq;
    Promise.resolve().then(() => { if (mine === seq) return open({ auto: true }); });
    return true;
  }
  const beforeRoute = routeUploadedFile;
  routeUploadedFile = async function (file, mode = 'auto', ...rest) {
    if (applying) return beforeRoute.call(this, file, mode, ...rest);
    const mine = ++seq;
    // Çerçeve ekranının kaynağı yalnız müşterinin kendi yüklemesidir ('auto' / 'photo'). Uygulamanın ürettiği ara görseller
    // (kırpılmış etiket, yeniden çizim: 'logo' / 'artwork' kipinde yeniden yönlendirilir) özgün fotoğrafın yerine geçmez.
    if (mode === 'auto' || mode === 'photo') photoFile = raster(file) ? file : null;
    // Yeni yükleme önceki fotoğrafın zemin desenini taşımaz.
    if ((mode === 'auto' || mode === 'photo') && typeof state !== 'undefined') { state.groundPattern = null; state.sourcePackageGroundEvidence = null; }
    if (!panel.hidden) close();
    if (file && mode === 'auto' && raster(file) && !unprinted() && /jpe?g/i.test((file.type || '') + (file.name || ''))) {
      let camera = false;
      try { camera = PP.cameraPhoto(new Uint8Array(await file.slice(0, 262144).arrayBuffer())); } catch { camera = false; }
      if (mine !== seq) return;
      if (camera) {
        // Kamera fotoğrafı: tahmin ve yazı okuma hiç çalışmaz; önceki işlem (varsa) geçersiz olur.
        owned.add(file);
        try { loading++; } catch { /* yükleme sayacı yoksa önemsiz */ }
        try { lastUploadedFile = file; } catch { /* eski sürüm */ }
        if ($('inputOverride')) $('inputOverride').hidden = false;
        await open({ auto: true });
        return;
      }
    }
    return beforeRoute.call(this, file, mode, ...rest);
  };
  // Zemin deseni: fotoğraftan ayrılan logonun tram kafesi, ambalajın bütün renkli zeminine aynı açıklıkta döşenir.
  // Logo ile aynı dönüşüm (konum, döndürme, ölçek) kullanılır; desen logoya göre fotoğraftaki yerinde ve boyunda kalır.
  // Desen zemin mürekkebinin tramıdır: ayrı baskı rengi değildir, baskı alanıyla sınırlı değildir.
  const symbols = new WeakMap();
  function symbolCanvas(sym) {
    if (symbols.has(sym)) return symbols.get(sym);
    const c = doc.createElement('canvas'); c.width = sym.width; c.height = sym.height;
    const g = c.getContext('2d'), id = g.createImageData(sym.width, sym.height);
    for (let i = 0; i < sym.coverage.length; i++) { id.data[4 * i] = id.data[4 * i + 1] = id.data[4 * i + 2] = 255; id.data[4 * i + 3] = Math.round(255 * Math.max(0, Math.min(1, (sym.coverage[i] - 0.5) * 3 + 0.5))); }
    g.putImageData(id, 0, 0); symbols.set(sym, c); return c;
  }
  function drawGroundPattern(ctx, packet, view) {
    const pat = typeof state !== 'undefined' ? state.groundPattern : null;
    if (!pat || !view || !view.img || !view.plan || pat.logo !== view.logo) return false;
    // Hazırlanan logo (prepareLogo) logo dosyasının küçültülmüş ve saydam kenarları kırpılmış hâli olabilir: sourceCrop.
    const img = view.img, plan = view.plan, crop = img.sourceCrop || { x: 0, y: 0, scale: img.width / pat.sourceWidth }, k = crop.scale;
    if (!(k > 0) || (!img.sourceCrop && Math.abs(img.height / pat.sourceHeight - k) > 0.02 * k) || !plan.anchorBounds || !(plan.scale > 0)) return false;
    const an = plan.anchorBounds, ax = ((an.left + an.right) / 2 + crop.x) / k, ay = ((an.top + an.bottom) / 2 + crop.y) / k, s = plan.scale * k;
    const r = (view.rotation || 0) * Math.PI / 180, cs = Math.cos(r) * s, sn = Math.sin(r) * s;
    // Kesit koordinatı → tuval: T + R·s·(p − A).
    const e = view.x - (cs * ax - sn * ay), f = view.y - (sn * ax + cs * ay), W = ctx.canvas.width, H = ctx.canvas.height;
    const inv = (X, Y) => { const dx = X - e, dy = Y - f, d = cs * cs + sn * sn; return [(cs * dx + sn * dy) / d, (-sn * dx + cs * dy) / d]; };
    const a = pat.a, b = pat.b, o = pat.origin, det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-6) return false;
    const coef = q => [((q[0] - o[0]) * b[1] - (q[1] - o[1]) * b[0]) / det, (a[0] * (q[1] - o[1]) - a[1] * (q[0] - o[0])) / det];
    const cs4 = [[0, 0], [W, 0], [0, H], [W, H]].map(([X, Y]) => coef(inv(X, Y)));
    const n0 = Math.floor(Math.min(...cs4.map(c => c[0]))) - 1, n1 = Math.ceil(Math.max(...cs4.map(c => c[0]))) + 1, m0 = Math.floor(Math.min(...cs4.map(c => c[1]))) - 1, m1 = Math.ceil(Math.max(...cs4.map(c => c[1]))) + 1;
    if ((n1 - n0) * (m1 - m0) * Math.max(1, (pat.parts || []).length) > 20000) return false;
    const layer = doc.createElement('canvas'); layer.width = W; layer.height = H;
    const g = layer.getContext('2d'), items = (pat.parts || []).map(q => ({ x: q.x, y: q.y, img: symbolCanvas(q.symbol), w: q.symbol.width * q.symbol.scale, h: q.symbol.height * q.symbol.scale }));
    const skip = new Set((pat.skip || []).map(k => k[0] + ',' + k[1] + ',' + (k[2] || 0)));
    g.setTransform(cs, sn, -sn, cs, e, f);
    // Fotoğrafta desenin görüldüğü bölgede (clip) karo yerine fotoğraftaki parçalar (local) kendi yerlerinde çizilir.
    const clip = pat.clip, inClip = (x, y) => !!clip && x >= clip[0] && x <= clip[2] && y >= clip[1] && y <= clip[3];
    const draw = (q, x, y) => g.drawImage(q.img, x - q.w / 2, y - q.h / 2, q.w, q.h);
    for (let m = m0; m <= m1; m++) for (let n = n0; n <= n1; n++) items.forEach((q, j) => {
      if (skip.has(n + ',' + m + ',' + j)) return;
      const rx = n * a[0] + m * b[0] + q.x, ry = n * a[1] + m * b[1] + q.y;
      if (!inClip(rx, ry)) draw(q, o[0] + rx, o[1] + ry);
    });
    for (const q of (pat.local || []).map(q => ({ x: q.x, y: q.y, img: symbolCanvas(q.symbol), w: q.symbol.width * q.symbol.scale, h: q.symbol.height * q.symbol.scale }))) draw(q, o[0] + q.x, o[1] + q.y);
    g.setTransform(1, 0, 0, 1, 0, 0);
    // Yalnız ambalaj yüzeyinde.
    g.globalCompositeOperation = 'destination-in'; g.drawImage(packet, 0, 0);
    ctx.save(); ctx.globalAlpha = pat.level; ctx.drawImage(layer, 0, 0); ctx.restore();
    return true;
  }
  root.PackagePhotoUI = Object.freeze({ open, claimPhoto, owns: file => !!file && owned.has(file), drawGroundPattern });
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Isıtıcı dolap BM41 (RTD-23A) ayrı ürün olarak (11 Aralık 2026 kararı).
   - Logo yüklemeden açılır: ürün listesinden, ?urun=BM41 bağlantısından ya da ana site komutundan açılır.
   - Türkiye: 360 $ + KDV / adet; havluyla birlikte %10 indirimli 324 $ + KDV (11 Aralık 2026 site sahibi kararı).
     Kargo adet başına 350 TL + KDV (indirimsiz). Fiyatlar heater-offer.js ile aynıdır.
     Teklif WhatsApp mesajı ve bu cihazda hazırlanan JPG görsel olarak alınır.
   - Yurt dışı: fiyat gösterilmez (yalnız fiyatsız %10 indirim cümlesi); talep e-posta ya da WhatsApp ile iletilir.
   - Sunucuya hiçbir şey gönderilmez, hiçbir şey saklanmaz. Adet 1–20. */
(function (root) {
  'use strict';
  const ID = 'BM41';
  const MODEL = 'RTD-23A';
  const NAME = 'Islak havlu ısıtıcısı BM41 (RTD-23A)';
  const MAX_QUANTITY = 20;
  const UNIT_USD = 360;
  const TOWEL_USD = 324;
  const FREIGHT_TL = 350;
  const EMAIL = 'info@hijyenlab.com';
  const SPECS = Object.freeze([
    '60–70 ambalajlı ıslak havlu alır, yaklaşık 70–80°C’de sıcak tutar',
    '23 litre · 200 W · 220–230 V, 50/60 Hz',
    'Dış ölçü yaklaşık 45,2 × 28,5 × 35 cm (genişlik × derinlik × yükseklik)',
    'Cam kapak, iki çıkarılabilir paslanmaz tel sepet'
  ]);
  function clampQuantity(value) { const n = Math.round(Number(value)); return Number.isFinite(n) ? Math.min(MAX_QUANTITY, Math.max(1, n)) : 1; }
  function idFromQuery(search) { try { return String(new URLSearchParams(String(search || '')).get('urun') || '').trim().toUpperCase() === ID; } catch { return false; } }
  const group = n => n.toLocaleString('tr-TR');
  function totals(quantity) { const n = clampQuantity(quantity); return { quantity: n, usd: n * UNIT_USD, freightTl: n * FREIGHT_TL }; }
  const clean = v => typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120) : '';
  // Türkiye WhatsApp mesajı (Türkçe; müşteri kendisi gönderir).
  function turkishMessage(quantity, contact) {
    const t = totals(quantity), c = contact || {};
    const lines = ['Merhaba, ıslak havlu ısıtıcısı için teklif almak istiyorum.', 'Ürün: ' + NAME, 'Adet: ' + t.quantity,
      'Ön fiyat: ' + group(t.usd) + ' $ + KDV (' + t.quantity + ' × ' + UNIT_USD + ' $)', 'Havluyla birlikte alırsam: adet başına ' + TOWEL_USD + ' $ + KDV (%10 indirim)', 'Kargo: ' + group(t.freightTl) + ' TL + KDV (' + t.quantity + ' × ' + FREIGHT_TL + ' TL)'];
    for (const [label, value] of [['İşletme', c.company], ['İlgili kişi', c.name], ['Telefon', c.phone]]) { const v = clean(value); if (v) lines.push(label + ': ' + v); }
    return lines.join('\n');
  }
  // Yurt dışı talep mesajı (fiyatsız). Satırlar seçili dile çevrilir (HLI18n.message).
  function foreignMessage(quantity, contact) {
    const n = clampQuantity(quantity), c = contact || {};
    const lines = ['Merhaba, ıslak havlu ısıtıcısı için teklif almak istiyorum.', 'Ürün: ' + NAME, 'Adet: ' + n];
    for (const [label, value] of [['Firma', c.company], ['Ülke', c.country], ['E-posta', c.email]]) { const v = clean(value); if (v) lines.push(label + ': ' + v); }
    return lines.join('\n');
  }
  const api = { ID, MODEL, NAME, MAX_QUANTITY, UNIT_USD, TOWEL_USD, FREIGHT_TL, SPECS, clampQuantity, idFromQuery, totals, turkishMessage, foreignMessage };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  const doc = root.document;
  const i18n = root.HLI18n;
  const foreign = i18n?.abroad === true;
  const tr = s => (i18n ? i18n.t(s) : s);
  const msg = s => (i18n ? i18n.message(s) : s);
  const el = (tag, props = {}, ...children) => { const n = doc.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') n.className = v; else if (k in n) n[k] = v; else n.setAttribute(k, v); } n.append(...children.filter(c => c !== null && c !== undefined)); return n; };
  const events = () => root.HijyenLabAtolyeEvents;
  let quantity = 1, isOpen = false;

  const qty = el('input', { id: 'heaterProductQty', type: 'number', min: '1', max: String(MAX_QUANTITY), step: '1', value: '1', inputMode: 'numeric' });
  qty.setAttribute('aria-label', 'Isıtıcı adedi');
  const minus = el('button', { type: 'button', class: 'heaterStep', id: 'heaterProductMinus' }, '−'); minus.setAttribute('aria-label', 'Azalt');
  const plus = el('button', { type: 'button', class: 'heaterStep', id: 'heaterProductPlus' }, '+'); plus.setAttribute('aria-label', 'Artır');
  const field = (id, label, type, autocomplete) => { const input = el('input', { id, type, maxLength: 120, autocomplete }); return [el('label', {}, label, input), input]; };

  const section = el('section', { id: 'heaterProduct', hidden: true });
  section.setAttribute('aria-labelledby', 'heaterProductTitle');
  const back = el('button', { type: 'button', class: 'back heaterBack', id: 'heaterProductBack' }, '← Islak havlu ve mendil ürünleri');
  const product = el('article', { class: 'heaterProductCard' },
    // %10 indirim etiketi fotoğrafın köşesinde ve fiyatın yanında (11 Aralık 2026 kullanıcı isteği).
    el('div', { class: 'heaterPhoto' }, el('img', { loading: 'lazy', src: 'assets/isitici-rtd23a.jpg', alt: 'Islak havlu ısıtıcısı BM41 (RTD-23A), içinde ambalajlı ıslak havlular', width: 900, height: 602 }), el('span', { class: 'heaterBadge' }, '%10 İNDİRİM')),
    el('h1', { id: 'heaterProductTitle' }, NAME),
    foreign ? null : el('p', { class: 'heaterUnit' }, '360 $ + KDV / adet'),
    el('div', { class: 'heaterDeal' }, el('span', { class: 'heaterDealTag' }, '%10 İNDİRİM'), foreign ? el('strong', {}, 'Havluyla birlikte alırsanız ısıtıcıda %10 indirim') : el('span', { class: 'heaterDealText' }, el('small', {}, 'Havluyla birlikte'), el('strong', {}, '324 $ + KDV / adet'))),
    el('ul', {}, ...SPECS.map(s => el('li', {}, s))),
    el('small', {}, 'Görseldeki paketler temsilidir.'));
  const qtyCard = el('article', { class: 'heaterQtyCard' }, el('h2', {}, 'Kaç adet?'), el('div', { class: 'heaterQty' }, minus, qty, plus, el('span', { class: 'hint' }, 'En çok 20 adet')));
  const parts = [back, product, qtyCard];

  const usdOut = el('b', { id: 'heaterProductUsd' }), freightOut = el('b', { id: 'heaterProductFreight' }), totalOut = el('b', { id: 'heaterProductTotal' });
  const unitLabel = el('span', {}), freightLabel = el('span', {});
  let contactInputs;
  const action = el('a', { id: 'heaterProductRequest', class: 'primary full heaterRequest', target: '_blank', rel: 'noopener' });
  if (!foreign) {
    parts.push(el('article', { class: 'heaterPriceCard' }, el('h2', {}, 'Ön fiyat'),
      el('div', { class: 'priceRow' }, unitLabel, usdOut),
      el('div', { class: 'priceRow' }, freightLabel, freightOut),
      el('div', { class: 'priceRow total' }, el('span', {}, 'Toplam'), totalOut),
      el('p', { class: 'hint' }, 'Havluyla birlikte alırsanız ısıtıcı adet başına 324 $ + KDV (%10 indirim). Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır. Bu ön teklif 15 gün geçerlidir.')));
    const [company, companyInput] = field('heaterProductCompany', 'İşletme adı', 'text', 'organization');
    const [name, nameInput] = field('heaterProductName', 'İlgili kişi', 'text', 'name');
    const [phone, phoneInput] = field('heaterProductPhone', 'Telefon', 'tel', 'tel');
    contactInputs = { company: companyInput, name: nameInput, phone: phoneInput };
    action.textContent = 'WhatsApp ile teklif iste';
    const download = el('button', { type: 'button', id: 'heaterProductDownload', class: 'outline full' }, 'Teklif görselini indir (JPG)');
    download.onclick = () => downloadQuote();
    parts.push(el('article', { class: 'heaterContactCard' }, el('h2', {}, 'Teklif için bilgileriniz'), el('p', { class: 'hint' }, 'İsteğe bağlı. Yalnız WhatsApp mesajınıza ve teklif görseline eklenir; hiçbir yere kaydedilmez.'), el('div', { class: 'heaterFields' }, company, name, phone), action, download));
    const design = el('button', { type: 'button', id: 'heaterProductDesign', class: 'outline full' }, 'Islak havlu tasarla →');
    design.onclick = () => designTowels();
    parts.push(el('article', { class: 'heaterUpsell' }, el('h2', {}, 'Islak havlunuzu da tasarlamak ister misiniz?'), el('p', { class: 'hint' }, 'Havluyla birlikte ısıtıcı 324 $ + KDV olur (%10 indirim). Logonuzu yükleyin; seçtiğiniz ısıtıcı adedi havlu teklifinize eklenir ve havlularla aynı sevkiyatta gönderilir.'), design));
  } else {
    const [company, companyInput] = field('heaterProductCompany', 'Firma', 'text', 'organization');
    const [country, countryInput] = field('heaterProductCountry', 'Ülke', 'text', 'country-name');
    const [email, emailInput] = field('heaterProductEmail', 'E-posta', 'email', 'email');
    contactInputs = { company: companyInput, country: countryInput, email: emailInput };
    action.textContent = 'E-posta ile teklif iste';
    action.removeAttribute('target');
    const whatsapp = el('a', { id: 'heaterProductWhatsapp', class: 'outline full heaterRequest', target: '_blank', rel: 'noopener' }, 'WhatsApp ile teklif iste');
    parts.push(el('article', { class: 'heaterContactCard' }, el('h2', {}, 'Bilgileriniz'), el('p', { class: 'hint' }, 'Fiyat ve kargo ülkenize göre ekibimizce bildirilir.'), el('div', { class: 'heaterFields' }, company, country, email), action, whatsapp));
  }
  section.append(...parts);

  function contact() { const out = {}; for (const [k, input] of Object.entries(contactInputs)) out[k] = input.value; return out; }
  function sync() {
    qty.value = String(quantity);
    minus.disabled = quantity <= 1; plus.disabled = quantity >= MAX_QUANTITY;
    const help = root.HijyenLabContactHelp;
    if (!foreign) {
      const t = totals(quantity);
      unitLabel.textContent = 'Isıtıcı · ' + t.quantity + ' × 360 $'; usdOut.textContent = group(t.usd) + ' $ + KDV';
      freightLabel.textContent = 'Kargo · ' + t.quantity + ' × 350 TL'; freightOut.textContent = group(t.freightTl) + ' TL + KDV';
      totalOut.textContent = group(t.usd) + ' $ + ' + group(t.freightTl) + ' TL + KDV';
      if (help) action.href = help.messageLink(turkishMessage(quantity, contact()), { translated: true });
    } else {
      const text = msg(foreignMessage(quantity, contact()));
      action.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(tr('Isıtıcı teklif talebi') + ' · BM41 (RTD-23A)') + '&body=' + encodeURIComponent(text);
      const wa = doc.getElementById('heaterProductWhatsapp');
      if (wa && help) wa.href = help.messageLink(text, { translated: true });
    }
  }
  minus.onclick = () => { quantity = clampQuantity(quantity - 1); sync(); };
  plus.onclick = () => { quantity = clampQuantity(quantity + 1); sync(); };
  qty.onchange = () => { quantity = clampQuantity(qty.value); sync(); };
  for (const input of Object.values(contactInputs)) input.oninput = sync;
  for (const link of section.querySelectorAll('a.heaterRequest')) link.addEventListener('click', () => events()?.send('hl_atolye_teklif', { hl_adim: 'talep' }));

  function loadImage(src) { return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = reject; img.src = src; }); }
  async function downloadQuote() {
    const [brand, photo] = await Promise.all([loadImage('assets/hijyenlab-logo.png'), loadImage('assets/isitici-rtd23a.jpg')]);
    const t = totals(quantity), c = contact();
    const canvas = doc.createElement('canvas'); canvas.width = 1400; canvas.height = 1240;
    const g = canvas.getContext('2d'), font = (w, s) => w + ' ' + s + 'px Blinker, Arial, sans-serif';
    g.fillStyle = '#fff'; g.fillRect(0, 0, 1400, 1240); g.fillStyle = '#1638c4'; g.fillRect(0, 0, 1400, 28);
    g.drawImage(brand, 70, 70, 280, 280 * brand.height / brand.width);
    g.fillStyle = '#0b2286'; g.font = font('bold', 46); g.fillText('Islak havlu ısıtıcısı ön teklifi', 70, 250);
    g.fillStyle = '#5f6b76'; g.font = font('', 24); g.fillText(new Date().toLocaleDateString('tr-TR') + ' · Bu ön teklif 15 gün geçerlidir.', 70, 292);
    g.drawImage(photo, 70, 340, 560, 560 * photo.height / photo.width);
    let y = 380; g.fillStyle = '#0b2286'; g.font = font('bold', 32); g.fillText(NAME, 670, y, 660);
    g.fillStyle = '#334a66'; g.font = font('', 23); y += 50; for (const s of SPECS) { g.fillText('• ' + s, 670, y, 660); y += 40; }
    y = 800; const row = (label, value, bold) => { g.font = font(bold ? 'bold' : '', bold ? 32 : 28); g.fillStyle = '#0b2286'; g.fillText(label, 70, y); g.textAlign = 'right'; g.fillText(value, 1330, y); g.textAlign = 'left'; g.fillStyle = '#e8eef5'; g.fillRect(70, y + 22, 1260, 2); y += 70; };
    row('Isıtıcı · ' + t.quantity + ' × 360 $', group(t.usd) + ' $ + KDV');
    row('Kargo · ' + t.quantity + ' × 350 TL', group(t.freightTl) + ' TL + KDV');
    row('Toplam', group(t.usd) + ' $ + ' + group(t.freightTl) + ' TL + KDV', true);
    g.fillStyle = '#127a46'; g.font = font('bold', 24); g.fillText('Havluyla birlikte alırsanız ısıtıcı adet başına 324 $ + KDV (%10 indirim).', 70, y); y += 40;
    g.fillStyle = '#5f6b76'; g.font = font('', 22); g.fillText('Isıtıcı fiyatı ABD doları (USD) üzerindendir; TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır.', 70, y, 1260); y += 34; g.fillText('Sipariş ve ödeme bu ekranda alınmaz.', 70, y, 1260); y += 50;
    const who = [['İşletme', c.company], ['İlgili kişi', c.name], ['Telefon', c.phone]].filter(([, v]) => clean(v)).map(([k, v]) => k + ': ' + clean(v));
    g.fillStyle = '#0b2286'; g.font = font('', 24); for (const line of who) { g.fillText(line, 70, y); y += 36; }
    g.fillStyle = '#5f6b76'; g.font = font('', 22); g.fillText('HijyenLab · ' + EMAIL + ' · ' + (root.HijyenLabContactHelp?.CONTACT.display || ''), 70, 1200);
    const a = doc.createElement('a'); a.href = canvas.toDataURL('image/jpeg', 0.9); a.download = 'hijyenlab-isitici-teklif.jpg'; doc.body.append(a); a.click(); a.remove();
    events()?.send('hl_atolye_teklif', { hl_adim: 'teklif_gorseli' });
  }

  const select = doc.getElementById('productSelect');
  function open() {
    if (!isOpen) { isOpen = true; section.hidden = false; doc.body.classList.add('heaterProductOpen'); events()?.send('hl_atolye_urun', { hl_urun: ID }); }
    if (select) select.value = ID;
    sync(); root.scrollTo?.(0, 0);
    return Promise.resolve(true);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false; section.hidden = true; doc.body.classList.remove('heaterProductOpen');
    if (select) select.value = root.selectedProductId || 'BM12';
  }
  function designTowels() {
    root.HijyenLabHeaterOffer?.setRequested(quantity);
    doc.getElementById('heaterOffer')?.refreshHeater?.();
    close();
    if (!root.HijyenLabHeaterOffer?.applies(root.selectedProductId) && typeof root.selectProduct === 'function') root.selectProduct(root.ProductCatalog?.defaultId || 'BM12');
    root.scrollTo?.(0, 0);
  }
  back.onclick = () => { close(); root.scrollTo?.(0, 0); };

  // Ürün listesine ekle; başka ürün seçilince (liste, ana site komutu, öneri) ısıtıcı ekranı kapanır.
  if (select && !select.querySelector('option[value="' + ID + '"]')) { select.append(el('option', { value: ID }, 'Islak havlu ısıtıcısı BM41')); }
  if (select) { const original = select.onchange; select.onchange = e => { if (select.value === ID) { open(); return; } close(); return original?.call(select, e); }; }
  if (typeof root.selectProduct === 'function') { const original = root.selectProduct; root.selectProduct = function (id) { if (id === ID) return open(); close(); return original.apply(this, arguments); }; }
  (doc.querySelector('main > header') || doc.querySelector('main')?.firstChild)?.after(section);
  root.HijyenLabHeaterProduct = Object.freeze({ ...api, open, close, isOpen: () => isOpen });
  if (idFromQuery(root.location?.search)) open();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Tasarımı indirme ve ekiple paylaşma (10 Aralık 2026 kararı).
   - PNG ve PDF yalnız bu cihazda hazırlanır; hiçbir yere yüklenmez, sunucuda saklanmaz.
   - "Ekibime gönder": destekleyen cihazda görselin kendisi sistem paylaş menüsüyle gönderilir.
     Desteklemeyen cihazda görsel indirilir ve WhatsApp / e-posta hazır bir mesajla açılır.
   - Atölye bağlantısı tasarımı içermez; yalnız seçili ürünle atölyeyi açar.
   - Ana siteye ölçüm için hl_atolye_paylas {hl_yontem, hl_icerik} gider (görsel gitmez). */
(function (root) {
  'use strict';
  const PDF_FOOTER = 'HijyenLab · Görsel önizleme — baskıya hazır değildir';
  const enc = s => new TextEncoder().encode(s);
  // Tek sayfalık, A4 yatay PDF: sayfaya ortalanmış tek JPEG görsel (DCTDecode). Yazı tipi gömülmez; metin görselin içindedir.
  function buildPdf(jpeg, width, height) {
    const pageW = 842, pageH = 595, margin = 28, scale = Math.min((pageW - 2 * margin) / width, (pageH - 2 * margin) / height);
    const w = +(width * scale).toFixed(2), h = +(height * scale).toFixed(2), x = +((pageW - w) / 2).toFixed(2), y = +((pageH - h) / 2).toFixed(2);
    const content = `q ${w} 0 0 ${h} ${x} ${y} cm /Im0 Do Q`;
    const parts = [], offsets = [];
    let length = 0;
    const push = chunk => { const bytes = typeof chunk === 'string' ? enc(chunk) : chunk; parts.push(bytes); length += bytes.length; };
    const object = (n, body) => { offsets[n] = length; push(`${n} 0 obj\n`); for (const b of [].concat(body)) push(b); push('\nendobj\n'); };
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    object(1, '<< /Type /Catalog /Pages 2 0 R >>');
    object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    object(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    object(4, [`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream']);
    object(5, `<< /Length ${enc(content).length} >>\nstream\n${content}\nendstream`);
    const xref = length;
    push(`xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    const out = new Uint8Array(length);
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  }
  function dataUrlBytes(dataURL) {
    const match = /^data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataURL || ''));
    if (!match) throw Error('Geçerli yerel görsel bulunamadı.');
    const binary = atob(match[2]), bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return { type: match[1], bytes };
  }
  function whatsappUrl(text) { return 'https://wa.me/?text=' + encodeURIComponent(text); }
  function mailtoUrl(subject, body) { return 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
  // Ana sitedeki atölye bölümüne, seçili ürünle gider. Tasarımın kendisi bağlantıda yoktur.
  function atelierLink(lang, product, siteTarget) {
    const base = typeof siteTarget === 'function' ? siteTarget(lang) : 'https://www.hijyenlab.com/';
    const id = /^[A-Z0-9]{2,12}$/.test(String(product || '')) ? product : 'BM12';
    return base + '?urun=' + id + '#hl-atolye-uygulama';
  }
  const api = { PDF_FOOTER, buildPdf, dataUrlBytes, whatsappUrl, mailtoUrl, atelierLink };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabDesignShare = api;

  const doc = root.document, t = (s, v) => (root.HLI18n && typeof root.HLI18n.t === 'function' ? root.HLI18n.t(s, v) : s);
  const lang = () => (root.HLI18n && root.HLI18n.lang) || 'tr';
  const product = () => root.selectedProductId || 'BM12';
  const say = m => { if (typeof root.status === 'function') root.status(m); };
  const track = (method, content) => { try { root.HijyenLabAtolyeEvents && root.HijyenLabAtolyeEvents.send('hl_atolye_paylas', { hl_yontem: method, hl_icerik: content }); } catch { /* ölçüm isteğe bağlı */ } };
  function saveBytes(bytes, type, filename) {
    const url = URL.createObjectURL(new Blob([bytes], { type })), link = doc.createElement('a');
    try { link.href = url; link.download = filename; link.hidden = true; doc.body.append(link); link.click(); }
    finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); }
  }
  function loadImage(src) { return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => reject(Error('Görsel hazırlanamadı.')); img.src = src; }); }
  // Tasarım görseli + altta dile göre "baskıya hazır değildir" notu (JPEG).
  async function designJpeg() {
    const png = root.imageData(), img = await loadImage(png), band = 96, c = doc.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight + band;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
    g.fillStyle = '#0b2286'; g.font = '600 34px Blinker, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const label = doc.querySelector('#design [data-product-label]');
    g.fillText(t(PDF_FOOTER) + (label && label.textContent ? ' · ' + label.textContent.trim() : ''), c.width / 2, img.naturalHeight + band / 2, c.width - 60);
    return { dataURL: c.toDataURL('image/jpeg', 0.92), width: c.width, height: c.height };
  }
  function guard() {
    if (typeof root.showContentSafetyBlock === 'function' && root.showContentSafetyBlock()) return false;
    const s = typeof state !== 'undefined' ? state : null;
    if (s && s.textPending && s.text && s.text.trim()) { if (typeof root.showDesignIssue === 'function') root.showDesignIssue(); return false; }
    const policy = typeof root.printPolicyError === 'function' ? root.printPolicyError() : '';
    if (policy) { say(policy); return false; }
    return true;
  }
  async function downloadPng() {
    if (!guard()) return;
    try { root.downloadLocalImage(root.imageData(), 'HijyenLab-tasarim-onizleme.png'); track('png', 'tasarim'); say(t('İndirme başlatıldı. Baskıya hazır dosya değildir.')); }
    catch (e) { say(e && e.message ? e.message : t('İndirme başlatılamadı. Tarayıcınızın indirme iznini kontrol edip yeniden deneyin.')); }
  }
  async function downloadPdf() {
    if (!guard()) return;
    try { const j = await designJpeg(); saveBytes(buildPdf(dataUrlBytes(j.dataURL).bytes, j.width, j.height), 'application/pdf', 'HijyenLab-tasarim-onizleme.pdf'); track('pdf', 'tasarim'); say(t('PDF indirme başlatıldı. Baskıya hazır dosya değildir.')); }
    catch (e) { say(e && e.message ? e.message : t('İndirme başlatılamadı. Tarayıcınızın indirme iznini kontrol edip yeniden deneyin.')); }
  }
  // İçerik: tasarım (dosya oluşturulur) ya da teklif (ekrandaki teklif JPG'si).
  async function sharedFile(content) {
    if (content === 'teklif') {
      const src = doc.getElementById('quoteImage') && doc.getElementById('quoteImage').getAttribute('src');
      if (!src) throw Error(t('Önce teklif görselini oluşturun.'));
      let name = 'HijyenLab-On-Teklif.jpg'; try { name = root.HijyenLabReorder?.fileName?.() || name; } catch { /* kodsuz ad kalır */ }
      return { dataURL: src, name };
    }
    const j = await designJpeg();
    return { dataURL: j.dataURL, name: 'HijyenLab-tasarim-onizleme.jpg' };
  }
  function message(content) {
    return content === 'teklif'
      ? t('HijyenLab ön teklifim ekte. Birlikte değerlendirebilir miyiz?')
      : t('HijyenLab Tasarım Atölyesinde hazırladığım ambalaj tasarımı ekte. Görüşünüzü alabilir miyim?');
  }
  async function shareSystem(content, menu) {
    if (content === 'tasarim' && !guard()) return;
    let file;
    try { file = await sharedFile(content); } catch (e) { say(e.message); return; }
    const { bytes, type } = dataUrlBytes(file.dataURL);
    let shareFile = null;
    try { shareFile = new File([bytes], file.name, { type }); } catch { shareFile = null; }
    const nav = root.navigator;
    if (shareFile && nav && typeof nav.share === 'function' && typeof nav.canShare === 'function' && nav.canShare({ files: [shareFile] })) {
      try { await nav.share({ files: [shareFile], title: t('Ambalaj tasarımı – HijyenLab'), text: message(content) }); track('sistem', content); return; }
      catch (e) { if (e && e.name === 'AbortError') return; /* izin yoksa (ör. iframe) seçeneklere geçilir */ }
    }
    menu.hidden = false;
    const first = menu.querySelector('button'); if (first) first.focus();
  }
  async function shareVia(method, content) {
    let file;
    try { file = await sharedFile(content); } catch (e) { say(e.message); return; }
    const { bytes, type } = dataUrlBytes(file.dataURL);
    saveBytes(bytes, type, file.name);
    const text = message(content);
    if (method === 'whatsapp') { root.open(whatsappUrl(text), '_blank', 'noopener'); say(t('Görsel indirildi. WhatsApp mesajına ekleyin.')); }
    else { root.location.href = mailtoUrl(t('Ambalaj tasarımı – HijyenLab'), text); say(t('Görsel indirildi. E-postaya ekleyin.')); }
    track(method, content);
  }
  async function copyLink(content) {
    const link = atelierLink(lang(), product(), root.HijyenLabSiteReturn && root.HijyenLabSiteReturn.target);
    try { await root.navigator.clipboard.writeText(link); say(t('Atölye bağlantısı kopyalandı. Bağlantı tasarımı içermez; görseli ayrıca ekleyin.')); track('baglanti', content); }
    catch { root.prompt(t('Bağlantıyı kopyalayın:'), link); track('baglanti', content); }
  }
  function button(label, cls, onClick) { const b = doc.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label; b.addEventListener('click', onClick); return b; }
  function shareMenu(content) {
    const menu = doc.createElement('div'); menu.className = 'shareMenu'; menu.hidden = true;
    menu.append(button('WhatsApp ile gönder', 'outline', () => shareVia('whatsapp', content)), button('E-posta ile gönder', 'outline', () => shareVia('eposta', content)), button('Atölye bağlantısını kopyala', 'outline', () => copyLink(content)));
    const note = doc.createElement('p'); note.className = 'hint'; note.textContent = 'Görsel cihazınıza indirilir; mesaja siz eklersiniz. Bağlantı tasarımı içermez.'; menu.append(note);
    return menu;
  }
  function install() {
    if (doc.getElementById('designShare')) return;
    // Tasarım ekranında tek dolu ana düğme kalsın: indir ve paylaş kapalı "Paylaş / indir" menüsünde durur.
    const box = doc.createElement('details'); box.id = 'designShare'; box.className = 'designShare';
    const h = doc.createElement('summary'); h.id = 'designShareTitle'; h.textContent = 'Paylaş / indir';
    const row = doc.createElement('div'); row.className = 'shareRow';
    const menu = shareMenu('tasarim');
    row.append(button('PNG indir', 'outline', downloadPng), button('PDF indir', 'outline', downloadPdf), button('Ekibime gönder', 'outline', () => shareSystem('tasarim', menu)));
    const hint = doc.createElement('p'); hint.className = 'hint'; hint.textContent = 'Dosyalar yalnız bu cihazda hazırlanır; hiçbir yere yüklenmez.';
    box.append(h, row, menu, hint);
    const details = doc.getElementById('simpleDetails'), actions = doc.querySelector('#design .actions');
    if (details && details.parentNode) details.parentNode.insertBefore(box, details);
    else if (actions && actions.parentNode) actions.parentNode.insertBefore(box, actions.nextSibling);
    else return;
    const quoteButton = doc.getElementById('downloadQuote');
    if (quoteButton && !doc.getElementById('quoteShare')) {
      const qbox = doc.createElement('div'); qbox.id = 'quoteShare'; qbox.className = 'designShare quoteShare';
      const qmenu = shareMenu('teklif');
      qbox.append(button('Teklifi ekibime gönder', 'outline full', () => shareSystem('teklif', qmenu)), qmenu);
      quoteButton.parentNode.insertBefore(qbox, (doc.getElementById('quoteDownloadPreview') || quoteButton).nextSibling);
    }
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Madde 10 (18.12.2026): açılışta logosu olmayan müşteriye tek giriş.
 * "Logom yok" düğmesi üç mevcut yolu açar: yazıyla tasarla, logo fikirleri, görsel olmadan fiyat.
 * Mevcut düğmeler taşınmaz ve davranışları değişmez; kapalıyken yalnız görünmezler (no-logo-menu.css). */
(function (root) {
  'use strict';
  const OPEN_CLASS = 'noLogoOpen';
  function ensure(doc) {
    const main = doc.querySelector('main'), primary = doc.querySelector('.simplePrimary');
    if (!main || !primary) return null;
    let toggle = doc.getElementById('noLogoToggle');
    if (!toggle) {
      toggle = doc.createElement('button'); toggle.type = 'button'; toggle.id = 'noLogoToggle'; toggle.className = 'outline';
      toggle.textContent = 'Logom yok'; toggle.setAttribute('aria-expanded', 'false');
      toggle.addEventListener('click', () => set(doc, !main.classList.contains(OPEN_CLASS)));
    }
    const upload = primary.querySelector(':scope > label');
    const anchor = upload || primary.firstElementChild;
    if (anchor && anchor.nextElementSibling !== toggle) anchor.after(toggle);
    else if (!anchor && toggle.parentNode !== primary) primary.prepend(toggle);
    // Görsel olmadan fiyat paneli başka yerden açıldıysa (ör. fotoğraf hata mesajı) menü de açık sayılır.
    if (doc.getElementById('personaNoLogo')?.open && !main.classList.contains(OPEN_CLASS)) set(doc, true);
    return toggle;
  }
  function set(doc, open) {
    const main = doc.querySelector('main'), toggle = doc.getElementById('noLogoToggle');
    if (!main || !toggle) return;
    main.classList.toggle(OPEN_CLASS, open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) doc.getElementById('textDesignStart')?.focus?.();
  }
  function install() {
    const doc = root.document; let busy = false;
    const run = () => { if (busy) return; busy = true; try { ensure(doc); } finally { busy = false; } };
    run();
    const main = doc.querySelector('main');
    if (main) new root.MutationObserver(run).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
  }
  const api = { OPEN_CLASS, ensure, set };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabNoLogoMenu = api;
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Teklif ekranı sadeleştirme: tek ana eylem WhatsApp'tan gönder kalır.
 * JPG indir, JPG önizlemesi, ekibe gönder ve tekrar sipariş bağlantısı tek "Paylaş / indir" menüsünde toplanır.
 * Öğeler başka modüllerce sonradan eklenebildiği için #summary değiştikçe yerleri yeniden denetlenir.
 * Hiçbir öğe silinmez, davranışları değişmez; yalnız yerleri değişir. */
(function (root) {
  'use strict';
  const ORDER = ['downloadQuote', 'journeyQuoteJpeg', 'quoteShare', 'reorderPanel'];
  function ensure(doc) {
    const summary = doc.getElementById('summary');
    if (!summary) return null;
    let menu = doc.getElementById('quoteMore');
    if (!menu) {
      menu = doc.createElement('details'); menu.id = 'quoteMore'; menu.className = 'quoteMore';
      const head = doc.createElement('summary'); head.textContent = 'Paylaş / indir';
      const body = doc.createElement('div'); body.className = 'quoteMoreBody';
      menu.append(head, body);
    }
    const anchor = doc.getElementById('summaryDiscussion');
    if (anchor && anchor.parentNode && anchor.nextSibling !== menu) anchor.after(menu);
    else if (!anchor && !menu.parentNode) { const card = summary.querySelector('article') || summary; card.append(menu); }
    // Isıtıcı seçimi WhatsApp mesajına girer; bu yüzden kutu gönder düğmesinin hemen önünde durur.
    const heater = doc.getElementById('heaterOffer');
    if (heater && anchor && anchor.parentNode && summary.contains(heater) && anchor.previousElementSibling !== heater) anchor.before(heater);
    const body = menu.querySelector('.quoteMoreBody');
    // Yalnız sıra ya da yer bozulduysa taşınır; böylece gözlemci döngüye girmez.
    const want = ORDER.map(id => doc.getElementById(id)).filter(Boolean);
    if (want.some((n, i) => body.children[i] !== n)) body.append(...want);
    return menu;
  }
  function install() {
    const doc = root.document, summary = doc.getElementById('summary');
    if (!summary) return;
    let busy = false;
    const run = () => { if (busy) return; busy = true; try { ensure(doc); } finally { busy = false; } };
    run();
    new root.MutationObserver(run).observe(summary, { childList: true, subtree: true });
  }
  const api = { ORDER, ensure };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.HijyenLabQuoteMore = api;
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})(typeof window !== 'undefined' ? window : globalThis);
;
/* İlk açılışta yerleşim kaymasını önler (denetim Y4).
   Ön yüz onlarca ertelenmiş (defer) betikle kurulur: karşılama düzeni, ürün seçici, galeri ve yükleme düğmeleri
   DOMContentLoaded'a kadar adım adım yer değiştirir. <html class="hlBoot"> iken ana bölüm görünmez (visibility:hidden,
   yer kaplar ama boyanmaz; kayma sayılmaz). Bu betik en son yüklenir: bütün betikler ve DOMContentLoaded
   işleyicileri çalıştıktan, yazı tipleri hazır olduktan (en çok 2,5 sn) ve iki kare çizildikten sonra sınıfı kaldırır.
   Betik yüklenemezse style.css'teki yedek animasyon ana bölümü 12 sn sonra yine gösterir. */
(function (root) {
  'use strict';
  const doc = root.document;
  if (!doc || !doc.documentElement) return;
  const wait = ms => new Promise(resolve => root.setTimeout(resolve, ms));
  let shown = false;
  function reveal() {
    if (shown) return;
    shown = true;
    doc.documentElement.classList.remove('hlBoot');
    try { doc.dispatchEvent(new root.CustomEvent('hl:ready')); } catch { /* eski tarayıcı */ }
  }
  function frames() { return new Promise(resolve => { if (typeof root.requestAnimationFrame !== 'function') { resolve(); return; } root.requestAnimationFrame(() => root.requestAnimationFrame(resolve)); }); }
  function settle() {
    const fonts = doc.fonts && doc.fonts.ready ? Promise.race([doc.fonts.ready, wait(2500)]) : Promise.resolve();
    // Arka plan sekmesinde kare çizilmez; kısa süre sınırı yine de gösterir.
    fonts.then(() => Promise.race([frames(), wait(250)])).then(reveal, reveal);
  }
  root.HijyenLabBoot = Object.freeze({ reveal, get ready() { return shown; } });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', settle, { once: true });
  else settle();
})(typeof window !== 'undefined' ? window : globalThis);
;
