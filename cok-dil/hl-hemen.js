/* HijyenLab atölye paketi: native-flat-preview.js, source-brand-regions.js, enclosed-mark.js, source-ground-scope.js, native-flat-preview-ui.js, site-return.js */
;
/* Conservative display-only cleanup. Never a palette reducer or source editor. */
(function(root){'use strict';
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
function clean(data,width,height,palette){
 const decline=reason=>({applied:false,reason,sourcePixelsModified:false});
 if(!(data instanceof Uint8ClampedArray)||data.length!==width*height*4||width<3||height<3||width*height>2500000)return decline('unsupported-raster-size');
 if(palette?.uncertain!==false||palette.method!=='accepted-artwork-core-palette'||palette.contentEvidence?.content!=='flat-colors'||!Array.isArray(palette.colors)||palette.colors.length<1||palette.colors.length>3||palette.count!==palette.colors.length)return decline('not-a-reliable-one-to-three-core-palette');
 if(palette.colors.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))return decline('invalid-palette');
 const anchors=palette.colors.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),pixels=width*height,owners=new Int8Array(pixels).fill(-1),protectedPixels=new Uint8Array(pixels),frequencies=anchors.map(()=>new Map());
 const same=(a,b)=>data[a*4]===data[b*4]&&data[a*4+1]===data[b*4+1]&&data[a*4+2]===data[b*4+2]&&data[b*4+3]===255;
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){const p=y*width+x,i=p*4;if(data[i+3]!==255||Math.min(data[i],data[i+1],data[i+2])>=238)continue;
  let owner=-1,delta=144;for(let k=0;k<anchors.length;k++){const a=anchors[k],d=(data[i]-a[0])**2+(data[i+1]-a[1])**2+(data[i+2]-a[2])**2;if(d<delta){owner=k;delta=d;}}
  if(owner<0)continue;let stable=true,uniform=true;
  for(let dy=-1;dy<=1&&stable;dy++)for(let dx=-1;dx<=1&&stable;dx++){const q=(y+dy)*width+x+dx,j=q*4;if(data[j+3]!==255||(data[j]-data[i])**2+(data[j+1]-data[i+1])**2+(data[j+2]-data[i+2])**2>144)stable=false;if(!same(p,q))uniform=false;}
  if(!stable)continue;owners[p]=owner;const color=[data[i],data[i+1],data[i+2]],key=color.join(','),existing=frequencies[owner].get(key);if(existing)existing.count++;else frequencies[owner].set(key,{color,count:1,witness:p});
  // Preserve exact flat details, including small intentionally different patches.
  if(uniform)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)protectedPixels[(y+dy)*width+x+dx]=1;
 }
 const modes=frequencies.map(f=>[...f.values()].sort((a,b)=>b.count-a.count||a.witness-b.witness)[0]);
 if(modes.some(m=>!m||m.count<4)||new Set(modes.map(m=>m.color.join(','))).size!==anchors.length)return decline('all-original-ink-families-not-independently-supported');
 // Preserve coherent thin lines/diagonals instead of mistaking them for JPEG noise.
 for(let p=0;p<pixels;p++){if(owners[p]<0)continue;const x=p%width,y=Math.floor(p/width);for(const [dx,dy]of[[1,0],[0,1],[1,1],[-1,1]]){let line=true;for(let n=1;n<4;n++){const xx=x+dx*n,yy=y+dy*n;if(xx<0||xx>=width||yy>=height||!same(p,yy*width+xx)){line=false;break;}}if(line)for(let n=0;n<4;n++)protectedPixels[(y+dy*n)*width+x+dx*n]=1;}}
 const output=new Uint8ClampedArray(data);let changedPixels=0;
 for(let p=0;p<pixels;p++){if(owners[p]<0||protectedPixels[p])continue;const color=modes[owners[p]].color,i=p*4;if(color.some((v,k)=>Math.abs(v-data[i+k])>3)||color.every((v,k)=>v===data[i+k]))continue;for(let k=0;k<3;k++)output[i+k]=color[k];changedPixels++;}
 if(!changedPixels)return decline('no-core-cleanup-needed');
 return {applied:true,data:output,width,height,changedPixels,displayPalette:modes.map(m=>hex(m.color)),displayInkFamilyCount:modes.length,familyWitnesses:modes.map(m=>m.witness),sourcePalette:palette.colors.slice(),sourcePixelsModified:false,alphaUnchanged:true,whiteHolesUnchanged:true,sourceFrame:[0,0,width,height],maxChannelAdjustment:3,method:'native-flat-core-display-cleanup-v1',commercialPermission:false,limitations:['Only tiny interior RGB compression variation is normalized','Exact flat details, coherent thin marks, antialias edges and all alpha remain source-derived','Not gradient adaptation, outline reconstruction or press-ready artwork']};
}
const api=Object.freeze({clean});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NativeFlatPreview=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module: Node tests load it with require. */
/* Independent source-region evidence. Regions are proposals, never semantic or print certification. */
(function(root){'use strict';
const node=typeof module!=='undefined',E=node?require('./ink-extraction.js'):root.LocalInkExtraction;
const VERSION=1;
const lum=(data,i)=>(data[i]+data[i+1]+data[i+2])/3;
const area=b=>(b[2]-b[0])*(b[3]-b[1]);
const overlap=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
function frameSupport(data,w,h,box){
 const cx=(box[0]+box[2]-1)/2,cy=(box[1]+box[3]-1)/2,rx=(box[2]-box[0])/2,ry=(box[3]-box[1])/2,flags=[],observations=[];
 for(let i=0;i<144;i++){
  const t=i*Math.PI*2/144,cos=Math.cos(t),sin=Math.sin(t);let best=null;
  const sample=r=>{const x=Math.round(cx+rx*r*cos),y=Math.round(cy+ry*r*sin);return x>=0&&x<w&&y>=0&&y<h?{x,y,l:lum(data,(y*w+x)*4)}:null;};
  for(let r=.88;r<=1.10;r+=.008){const p=sample(r),a=sample(r-.05),b=sample(r+.05);if(!p||!a||!b)continue;const contrast=Math.min(a.l,b.l)-p.l;if(p.l<150&&(!best||contrast>best.contrast))best={...p,contrast,r};}
  const passed=!!best&&best.contrast>25;flags.push(passed);if(passed)observations.push({x:best.x,y:best.y,sector:Math.floor(i/6),contrast:best.contrast});
 }
 const sectors=Array.from({length:24},(_,s)=>flags.slice(s*6,s*6+6).filter(Boolean).length),supported=flags.filter(Boolean).length;
 return {passed:supported/144>=.9&&sectors.filter(n=>n>=3).length>=23,fraction:supported/144,sectors:sectors.filter(n=>n>=3).length,observations,proposalEllipse:{cx,cy,rx,ry},basis:'observed-dark-local-contrast-outline-not-reconstructed',shapeReconstructed:false};
}
function detect(data,w,h,{sourceIdentity=null}={}){
 if(!data||data.length!==w*h*4||w<16||h<16||w*h>1e6)return {version:VERSION,regions:[],reason:'source-raster-out-of-bounds'};
 const mask=Uint8Array.from({length:w*h},(_,i)=>data[i*4+3]>=220&&lum(data,i*4)<110?1:0),parts=E.components(mask,w,h).filter(p=>p.pts.length>=100).map(p=>({box:p.box,pixels:p.pts.length,fill:p.pts.length/area(p.box)})),arcs=parts.filter(p=>p.fill<.2&&p.box[2]-p.box[0]>=50&&p.box[3]-p.box[1]>=40&&p.box[0]>3&&p.box[1]>3&&p.box[2]<w-3&&p.box[3]<h-3);
 if(arcs.length>40)return {version:VERSION,regions:[],reason:'too-many-independent-outline-hypotheses'};
 const proposals=[];
 for(let i=0;i<arcs.length;i++)for(let j=i;j<arcs.length;j++){
  const a=arcs[i].box,b=arcs[j].box,box=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])],bw=box[2]-box[0],bh=box[3]-box[1];
  if(bw/bh<.6||bw/bh>1.6||area(box)>w*h*.4)continue;
  const support=frameSupport(data,w,h,box);if(!support.passed)continue;
  proposals.push({box,support,anchorKind:'observed-enclosing-outline',independentOfTextCandidate:true});
 }
 proposals.sort((a,b)=>b.support.fraction-a.support.fraction||area(b.box)-area(a.box));const regions=[];
 for(const p of proposals){if(regions.some(r=>overlap(r.box,p.box)/Math.min(area(r.box),area(p.box))>.75))continue;regions.push({...p,id:'source-region-'+regions.length,sourceIdentity,sourceWidth:w,sourceHeight:h,sourceCoordinates:'analysis-raster',status:'needs_region_confirmation',automaticApprovalAllowed:false,semanticCompletenessVerified:false,contaminationVerified:false});if(regions.length>=4)break;}
 return {version:VERSION,sourceIdentity,regions,reason:regions.length?'independent-enclosed-region-proposals':'no-supported-enclosed-source-region',semanticCompletenessVerified:false};
}
function coverage(region,candidateBox){
 const valid=b=>Array.isArray(b)&&b.length===4&&b.every(Number.isFinite)&&b[2]>b[0]&&b[3]>b[1];
 if(!region?.independentOfTextCandidate||!valid(region.box)||!valid(candidateBox))return {status:'unknown',passed:false,reason:'independent-region-or-candidate-mapping-missing'};
 const fraction=overlap(region.box,candidateBox)/area(region.box);
 return {status:fraction>=.995?'covered':'missing',passed:fraction>=.995,fraction,sourceRegion:region.box.slice(),candidateBox:candidateBox.slice(),basis:'independently-detected-source-region-not-candidate-bounds'};
}
function assess({region,candidateBox,source,rendered,sourceIdentity,confirmed=false}={}){
 const unknown={status:'unknown',passed:false};
 const result={version:VERSION,sourceIdentity:sourceIdentity||null,coverage:{...unknown},retention:{...unknown},contamination:{...unknown},automaticApprovalAllowed:false,semanticCompletenessVerified:false};
 if(!region||!source||source.width!==region.sourceWidth||source.height!==region.sourceHeight||!sourceIdentity||sourceIdentity!==region.sourceIdentity){result.reason='source-region-identity-or-coordinate-mismatch';return result;}
 if(!Array.isArray(candidateBox)||candidateBox.length!==4){result.reason='candidate-mapping-missing';return result;}
 result.coverage=coverage(region,candidateBox);
 // No source-to-render correspondence means retention stays unknown. Do not substitute a local crop self-test.
 if(rendered&&rendered.width===source.width&&rendered.height===source.height&&rendered.data?.length===source.data.length){
  const {data,width:w}=source,[x0,y0,x1,y1]=region.box,groups=[];const dark=new Uint8Array(w*source.height),color=new Uint8Array(dark.length);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x,j=i*4,r=data[j],g=data[j+1],b=data[j+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b);if(data[j+3]<220)continue;dark[i]=lum(data,j)<100?1:0;color[i]=hi>80&&(hi-lo)/Math.max(1,hi)>.65?1:0;}
  for(const [role,mask]of [['dark-mark',dark],['chromatic-mark',color]])for(const p of E.components(mask,w,source.height)){if(p.pts.length<4)continue;const retained=p.pts.reduce((n,i)=>n+(rendered.data[i*4+3]>=128?1:0),0);groups.push({role,box:p.box,pixels:p.pts.length,retained,coverage:retained/p.pts.length});}
  result.retention={status:groups.length&&groups.every(g=>g.coverage>=.95)?'retained':'missing',passed:!!groups.length&&groups.every(g=>g.coverage>=.95),groups,basis:'independent-source-dark-and-chromatic-components-alpha-retention',limitations:['Alpha coverage does not verify letter identity, colors, thin pale marks or source legibility.']};
 }
 // Source content inside a frame can still be a menu or multiple logos. Human region confirmation does not certify extraction.
 result.contamination={status:'unknown',passed:false,regionReviewed:!!confirmed,basis:confirmed?'explicit-source-region-review-is-not-independent-contamination-proof':'no-independent-content-classification'};
 result.reason=!result.coverage.passed?'source-region-truncated':!result.retention.passed?'source-mark-retention-unverified':!result.contamination.passed?'source-region-needs-confirmation':'bounded-region-evidence-only';
 return result;
}
const api={VERSION,detect,frameSupport,coverage,assess};if(node)module.exports=api;else root.SourceBrandRegions=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* eslint-disable @typescript-eslint/no-require-imports -- Browser/CommonJS module: Node tests load it with require. */
/* Source-supported closed outlines. No name templates or reconstructed strokes. */
(function(root){'use strict';
const node=typeof module!=='undefined';
const E=node?require('./ink-extraction.js'):root.LocalInkExtraction;
const Regions=node?require('./source-brand-regions.js'):root.SourceBrandRegions;
function enclosed(mask,w,h){
 const outside=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
 function add(i){if(!mask[i]&&!outside[i]){outside[i]=1;queue[tail++]=i;}}
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
 for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
 while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);if(x)add(i-1);if(x+1<w)add(i+1);if(y)add(i-w);if(y+1<h)add(i+w);}
 return Uint8Array.from(outside,v=>1-v);
}
function whiteOutline(data,w,h){
 const mask=Uint8Array.from({length:w*h},(_,i)=>{const j=i*4,r=data[j],g=data[j+1],b=data[j+2];return (r+g+b)/3>155&&Math.max(r,g,b)-Math.min(r,g,b)<60?1:0;});
 const candidates=[];
 for(const part of E.components(mask,w,h)){
  const [x0,y0,x1,y1]=part.box,bw=x1-x0,bh=y1-y0,area=bw*bh;
  if(bw<70||bh<40||bw/bh<.6||bw/bh>2.5||area>w*h*.25||part.pts.length/area>.15||x0<3||y0<3||x1>w-3||y1>h-3)continue;
  const local=new Uint8Array((bw+8)*(bh+8)),lw=bw+8,lh=bh+8;
  for(const i of part.pts)local[(Math.floor(i/w)-y0+4)*lw+i%w-x0+4]=1;
  const filled=enclosed(E.filter(local,lw,lh,1),lw,lh);
  let interior=0,dark=0;
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(filled[(y+4)*lw+x+4]){
   interior++;const j=((y+y0)*w+x+x0)*4;if((data[j]+data[j+1]+data[j+2])/3<110)dark++;
  }
  const darkMask=Uint8Array.from({length:bw*bh},(_,i)=>{const j=((Math.floor(i/bw)+y0)*w+i%bw+x0)*4;return (data[j]+data[j+1]+data[j+2])/3<110?1:0;});
  const inner=E.components(darkMask,bw,bh).filter(p=>p.pts.length>area*.4&&p.box[0]>0&&p.box[1]>0&&p.box[2]<bw&&p.box[3]<bh);
  if(inner.length===1||interior/area>.45&&dark/Math.max(1,interior)>.55)candidates.push({box:part.box,polarity:'light'});
 }
 return candidates;
}
async function prepare(image,{createCanvas}={}){
 const make=createCanvas||((w,h)=>{const c=root.document.createElement('canvas');c.width=w;c.height=h;return c;});
 const scale=Math.min(1,900/Math.max(image.width,image.height)),w=Math.round(image.width*scale),h=Math.round(image.height*scale);
 const analysis=make(w,h),cx=analysis.getContext('2d',{willReadFrequently:true});cx.drawImage(image,0,0,w,h);
 let proposals;
 try{const pixels=cx.getImageData(0,0,w,h).data;
  proposals=[...Regions.detect(pixels,w,h).regions.map(r=>({box:r.box,polarity:'dark'})),...whiteOutline(pixels,w,h)];
 }finally{analysis.width=analysis.height=1;}
 if(proposals.length!==1)return null;
 const proposal=proposals[0],box=proposal.box.map((v,i)=>Math[i<2?'floor':'ceil'](v/scale));
 box[0]=Math.max(0,box[0]-4);box[1]=Math.max(0,box[1]-4);box[2]=Math.min(image.width,box[2]+4);box[3]=Math.min(image.height,box[3]+4);
 const cw=box[2]-box[0],ch=box[3]-box[1];if(cw*ch>1000000)return null;
 const canvas=make(cw,ch),ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,box[0],box[1],cw,ch,0,0,cw,ch);
 const original=ctx.getImageData(0,0,cw,ch),out=ctx.createImageData(cw,ch),wall=new Uint8Array(cw*ch);
 for(let i=0;i<wall.length;i++){
  const j=i*4,r=original.data[j],g=original.data[j+1],b=original.data[j+2],lum=(r+g+b)/3;
  wall[i]=proposal.polarity==='dark'?lum<110||r>g*1.5&&r>b*1.3&&r-g>40:lum>155&&Math.max(r,g,b)-Math.min(r,g,b)<60;
 }
 // The outline and source pixels alone define the support. No ellipse is drawn.
 let support;
 if(proposal.polarity==='light'){
  const dark=Uint8Array.from({length:cw*ch},(_,i)=>{const j=i*4;return (original.data[j]+original.data[j+1]+original.data[j+2])/3<110?1:0;});
  const interiors=E.components(dark,cw,ch).filter(p=>p.box[0]>0&&p.box[1]>0&&p.box[2]<cw&&p.box[3]<ch).sort((a,b)=>b.pts.length-a.pts.length);
  if(!interiors.length)return null;
  const boundary=E.components(wall,cw,ch).filter(p=>p.box[2]-p.box[0]>cw*.7&&p.box[3]-p.box[1]>ch*.7);
  if(boundary.length!==1)return null;
  const combined=new Uint8Array(cw*ch);
  for(const i of interiors[0].pts)combined[i]=1;
  for(const i of boundary[0].pts)combined[i]=1;
  support=enclosed(combined,cw,ch);
  const nearby=E.filter(support,cw,ch,3);
  for(let i=0;i<support.length;i++)if(nearby[i]&&dark[i])support[i]=1;
 }else{
  support=enclosed(wall,cw,ch);
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(((x-cw/2)/(cw/2))**2+((y-ch/2)/(ch/2))**2>1.12)support[y*cw+x]=0;
 }
 function family(r,g,b){
  if(r-g>35&&r-b>35)return proposal.polarity==='dark'||r>g*2.5?'red':'orange';
  return (r+g+b)/3<125?'dark':'white';
 }
 const samples={red:[[],[],[]],orange:[[],[],[]],dark:[[],[],[]]};
 for(let i=0;i<support.length;i++)if(support[i]){
  const j=i*4,values=Array.from(original.data.subarray(j,j+3)),key=family(...values);
  if(samples[key])for(let k=0;k<3;k++)samples[key][k].push(values[k]);
 }
 const palette={white:[255,255,255]};
 for(const [key,channels] of Object.entries(samples))if(channels[0].length)palette[key]=channels.map(values=>values.sort((a,b)=>a-b)[Math.floor(values.length/2)]);
 for(let i=0;i<support.length;i++)if(support[i]){
  const j=i*4,key=family(...original.data.subarray(j,j+3));
  out.data.set([...palette[key],255],j);
 }
 ctx.putImageData(out,0,0);
 return {canvas,background:'#ffffff',whiteCarrier:true,processing:{method:'source-enclosed-mark',methodVersion:'1',box,sourceCoordinates:'browser-decoded',outlinePolarity:proposal.polarity,transformOrder:['observed-outline-group','source-crop','source-supported-mask','flat-preview-colors'],limitations:['Outline-supported idea candidate; semantic identity and physical inks require review.','Perspective and occluded print are not reconstructed.']}};
}
const api={prepare};if(node)module.exports=api;else root.EnclosedMark=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Scope, not color recognition: an image's border is never proof of package ground.
 * This pure contract changes no source pixels, palette, plate count or records. */
(function(root){'use strict';
const color=v=>typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)?v.toLowerCase():null;
const identity=v=>typeof v==='string'&&/^[a-f\d]{64}$/i.test(v)?v.toLowerCase():null;
function resolve(input={}){
 const detection=input.detection||{},choice=input.customerChoice,evidence=input.packageEvidence;
 const trustedArtwork=['native-artwork','selected-brand-region','isolated-brand'].includes(input.artifactKind);
 const sampled=color(detection.color)||color(input.localBackground);
 const result={sourceIdentity:identity(input.sourceIdentity),packageColor:'#ffffff',scope:'unknown',basis:'white-default-not-source-ground-proof',preserveArtwork:true,preserveLocalPanel:true,allowColorRemoval:false,allowWhiteExteriorRemoval:false,mayPlaceArtwork:trustedArtwork,localBackground:sampled,customerChosen:false,sourceGroundVerified:false,packageGroundProposed:false,preserveInkRoles:true,whiteOppInkCount:0,requiresReview:!trustedArtwork};
 // Customer intent is authoritative for the package only, never permission to
 // paste an unisolated photograph or erase a logo's local reverse-contrast field.
 if(choice?.explicit===true&&choice.scope==='package'&&color(choice.color)){
  return {...result,packageColor:color(choice.color),scope:'package',basis:'explicit-customer-package-choice',customerChosen:true};
 }
 // A source-bound reviewed product region is a distinct future integration path.
 // Pixel edge color, confidence, circle/rectangle shape and generic praise are NOT evidence.
 const source=identity(input.sourceIdentity);
 if(source&&identity(evidence?.sourceIdentity)===source&&evidence?.scope==='package'&&evidence?.reviewed===true&&evidence?.basis==='product-region'&&color(evidence?.color)){
  return {...result,packageColor:color(evidence.color),scope:'package',basis:'reviewed-source-product-region',sourceGroundVerified:true};
 }
 if(input.artifactKind==='scene')return {...result,scope:'scene',basis:'scene-not-package-ground'};
 if(!trustedArtwork)return result;
 // Geometry is evidence for a bounded proposal, not a claim of semantic or
 // physical ink verification. Bind to the source AND current PDF page, and
 // require the placed artwork's local color to agree. Use that exact local
 // color to avoid inventing a second near-identical ground ink.
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 const agrees=(a,b)=>a&&b&&Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]))<=24;
 if(source&&identity(evidence?.sourceIdentity)===source&&evidence?.scope==='package'&&evidence?.basis==='detected-product-layout'&&evidence?.verifiedGeometry===true&&evidence?.preserveSourcePixels===true&&Array.isArray(evidence.carrierBoxes)&&evidence.carrierBoxes.length&&Array.isArray(evidence.corroboratingRegions)&&evidence.corroboratingRegions.length&&(evidence.pageNumber??null)===(input.pageNumber??null)&&agrees(sampled,color(evidence.color))){
  return {...result,packageColor:sampled,scope:'package',basis:'detected-product-layout-proposal',packageGroundProposed:true,requiresReview:true};
 }
 const proposal=detection.packageGroundProposal;
 if(source&&identity(proposal?.sourceIdentity)===source&&input.artifactKind==='native-artwork'&&proposal?.basis==='native-fullbleed-appearance-proposal'&&proposal.fullBleed===true&&proposal.flatGraphic===true&&proposal.opaque===true&&proposal.preserveSourcePixels===true&&color(proposal.color)===sampled){
  return {...result,packageColor:sampled,scope:'package',basis:proposal.basis,packageGroundProposed:true,requiresReview:true};
 }
 if(detection.kind==='transparent')return {...result,scope:'artwork',basis:'transparent-artwork-white-package',requiresReview:false};
 if(detection.kind==='white')return {...result,scope:'artwork',basis:'white-artwork-white-package',allowWhiteExteriorRemoval:detection.maskAllowed!==false,requiresReview:false};
 return {...result,scope:'logo-local',basis:'local-artwork-ground-not-package',requiresReview:true};
}
// Legacy draft colors carry no proof of customer intent. Keep the saved color
// recoverable as a proposal while returning a safe white default.
function restoreIntent(design={}){
 const intent=design.backgroundIntent,saved=color(design.bg);
 if(intent?.kind==='manual'&&color(intent.color)&&color(intent.color)===saved)return {customerChoice:{explicit:true,scope:'package',color:saved},unconfirmedColor:null};
 return {customerChoice:null,unconfirmedColor:color(intent?.color)||saved};
}
const api=Object.freeze({resolve,restoreIntent});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SourceGroundScope=api;
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Derived display canvas only. prepareLogo(), source pixels and ink inference stay original. */
(function(root){'use strict';
let cache=new WeakMap(),activeKey=null,last=null;
const notice=' · Kaynak renkleri korunarak sade fikir önizlemesi';
function caption(applied){if(typeof $!=='function')return;const node=$('previewCaption');if(!node)return;node.textContent=(node.textContent||'').replace(notice,'')+(applied?notice:'');}
function clear(reason){cache=new WeakMap();last={applied:false,reason};activeKey=null;caption(false);}
function eligible(){
 if(typeof state==='undefined'||!state.logo||state.removed||state.photoLayout||state.extractionApproximate||state.recolorApplied||state.designProcessing||state.designBlocked||state.extractionSourceLimited||root.MultiLogo?.frontComposite()||root.MultiLogo?.pending())return false;
 if(['verified-package-artwork','reviewed-ai-logo-restoration'].includes(state.sourceKind))return false;
 if(typeof currentVisualArtworkReady!=='function'||!currentVisualArtworkReady()||typeof frontInkStatus==='undefined'||frontInkStatus!=='estimated'||typeof printInkKey==='undefined'||printInkKey!==printInkFingerprint())return false;
 const p=currentPrintPolicy();return !p.blocked&&Number.isInteger(p.count)&&p.count>=1&&p.count<=3;
}
function invalidateDisplay(){if(typeof invalidateQuote==='function')invalidateQuote();if(typeof rearRenderedData!=='undefined'){rearRenderedData=null;rearRenderedRevision=-1;rearPreviewReady=false;}}
function forDisplay(img){
 if(!img||!eligible()){if(activeKey!==null)invalidateDisplay();clear('not-current-reliable-native-artwork');return img;}
 const snapshot=processingSession.getState(),key=JSON.stringify([snapshot.operationId,snapshot.designRevision,snapshot.source?.sha256,state.logo,state.bg,root.selectedProductId||'BM12',img.width,img.height]);
 if(activeKey!==key){if(activeKey!==null)invalidateDisplay();cache=new WeakMap();activeKey=key;last=null;}
 if(cache.has(img)){caption(!!last?.applied);return cache.get(img);}
 try{
  const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);const pixels=ctx.getImageData(0,0,c.width,c.height),result=NativeFlatPreview.clean(pixels.data,c.width,c.height,frontArtworkInkEstimate);
  last={...result,data:undefined,sourceOperationId:snapshot.operationId,sourceDesignRevision:snapshot.designRevision,sourceSHA256:snapshot.source?.sha256};
  if(!result.applied){cache.set(img,img);caption(false);return img;}
  pixels.data.set(result.data);ctx.putImageData(pixels,0,0);if(img.visiblePlacementAnchor)c.visiblePlacementAnchor={...img.visiblePlacementAnchor};cache.set(img,c);caption(true);invalidateDisplay();return c;
 }catch{cache.set(img,img);last={applied:false,reason:'display-cleanup-declined'};caption(false);return img;}
}
root.addEventListener?.('hijyenlab:quote-state',()=>{if(typeof state==='undefined'||!state.logo||state.removed||state.designProcessing||typeof processingSession==='undefined'||processingSession.getState().status!=='ready')clear('source-lifecycle-invalidated');});
root.NativeFlatPreviewUI=Object.freeze({forDisplay,inspect:()=>last?{...last}:null,clear});
})(typeof globalThis!=='undefined'?globalThis:this);
;
/* Atölye tam ekranda (iframe dışında) açıldığında üstte "← HijyenLab'a dön" şeridi gösterir.
   Sitenin içine gömülüyken (iframe) görünmez; o durumda <html> 'hl-embedded' sınıfı alır ve şirket başlığı gizlenir. Bağlantı seçili dile gider:
   tr → https://www.hijyenlab.com/ , diğer diller → https://www.hijyenlab.com/<dil>/
   Site telefonda atölyeyi tam ekran açarken ?geri=<sayfa adresi> verebilir; adres HijyenLab'a aitse şerit "← Geri dön" olur
   ve müşteriyi geldiği sayfaya götürür. Başka alan adları, http, kullanıcı adı/şifre veya port içeren adresler yok sayılır. */
(function(root){
  var SITE = 'https://www.hijyenlab.com/';
  var LANGS = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
  function target(lang){
    var code = String(lang || '').toLowerCase();
    return LANGS.indexOf(code) > -1 ? SITE + code + '/' : SITE;
  }
  // Yalnız HijyenLab sayfaları (ve GitHub önizleme kopyası) kabul edilir; açık yönlendirme olmasın.
  var PREVIEW_HOST = 'ayyildizmail-sudo.github.io', PREVIEW_PATH = '/HijyenLab-Tasar-m-At-lyesi/';
  function backTarget(search, URLCtor){
    try {
      var U = URLCtor || (typeof URL !== 'undefined' ? URL : null);
      if (!U || typeof search !== 'string' || search.length > 2048) return null;
      var raw = new root.URLSearchParams(search).get('geri');
      if (!raw || raw.length > 500) return null;
      var u = new U(raw);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
      var host = u.hostname.toLowerCase();
      var ok = host === 'www.hijyenlab.com' || host === 'hijyenlab.com' || (host === PREVIEW_HOST && u.pathname.indexOf(PREVIEW_PATH) === 0);
      return ok ? u.href : null;
    } catch (e) { return null; }
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { target: target, backTarget: backTarget, SITE: SITE, LANGS: LANGS }; return; }
  root.HijyenLabSiteReturn = { target: target };
  // Sitenin içine gömülüyken (iframe) atölyenin kendi şirket başlığı gizlenir; site zaten kendi başlığını gösterir.
  if (root.top !== root) { if (root.document && root.document.documentElement) root.document.documentElement.classList.add('hl-embedded'); return; }
  var doc = root.document;
  function kur(){
    if (doc.querySelector('.hlDonus')) return;
    var st = doc.createElement('style');
    st.textContent = '.hlDonus{display:flex;align-items:center;justify-content:center;background:#0b2286;padding:0 12px}' +
      '.hlDonus a{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:#fff;font:700 15px Blinker,Arial,sans-serif;text-decoration:none}' +
      '.hlDonus a:hover{text-decoration:underline}.hlDonus a:focus-visible{outline:3px solid #9fe2ff;outline-offset:2px}';
    doc.head.appendChild(st);
    var d = doc.createElement('nav'); d.className = 'hlDonus'; d.setAttribute('aria-label', 'HijyenLab');
    var back = backTarget(root.location && root.location.search);
    var a = doc.createElement('a'); a.href = back || target(root.HLI18n && root.HLI18n.lang); a.textContent = back ? '← Geri dön' : '← HijyenLab’a dön';
    d.appendChild(a); doc.body.insertBefore(d, doc.body.firstChild);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', kur); else kur();
})(typeof window !== 'undefined' ? window : globalThis);
;
