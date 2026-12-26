/* Source-derived flat-color DESIGN proposal. Never an assertion about original inks. */
(function(root){'use strict';
const hue=c=>{const hi=Math.max(...c),lo=Math.min(...c),d=hi-lo;if(!d)return 0;return ((hi===c[0]?(c[1]-c[2])/d:hi===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4)*60+360)%360;};
const gap=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
const luminance=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
const chroma=c=>Math.max(...c)-Math.min(...c);
const neutral=c=>chroma(c)<18||Math.max(...c)<45;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const jpegWhite=c=>Math.min(...c)>=247&&chroma(c)<=6;
// This is a complete-source adapter, not a segmenter: disconnected lettering,
// dots and holes are retained. White carrier evidence and graphics/texture
// checks replace the former single-connected-component veto.
function sourceEvidence(data,w,h){
 const n=w*h,substrate=new Uint8Array(n),candidate=new Uint8Array(n),queue=new Int32Array(n),borderTones=[];let tail=0,border=0,clear=0;
 for(let p=0;p<n;p++){
  const i=p*4,x=p%w,y=Math.floor(p/w),c=[data[i],data[i+1],data[i+2]],outside=x===0||y===0||x===w-1||y===h-1;
  candidate[p]=!data[i+3]||(Math.min(...c)>=235&&chroma(c)<=12)?1:0;
  // Exact white knockouts are always protected, including enclosed ones.
  if(!data[i+3]||c.every(v=>v===255)||(outside&&candidate[p])){substrate[p]=1;queue[tail++]=p;}
  if(outside){border++;if(candidate[p]){clear++;if(data[i+3])borderTones.push(luminance(c));}}
 }
 if(clear/border<.98)return {passed:false,reason:'clear-carrier-border-required'};
 // A white-connected near-white pixel is not automatically carrier: a pale
 // word/logo can be connected to white on every side. Protect coherent pale
 // cores distinct from the observed border, away from dark/color JPEG edge
 // ringing, then retain their non-exact-white antialias footprint. This is not
 // a blanket keep-all-near-white rule; unseeded compression tones still flood.
 const borderTone=borderTones.length?borderTones.sort((a,b)=>a-b)[Math.floor(borderTones.length/2)]:255;
 const pale=new Uint8Array(n),paleQueue=[];
 const paleTone=p=>candidate[p]&&data[p*4+3]===255&&Math.min(data[p*4],data[p*4+1],data[p*4+2])<254;
 for(let p=0;p<n;p++){
  const i=p*4;if(!paleTone(p)||Math.max(data[i],data[i+1],data[i+2])>borderTone-2)continue;
  const x=p%w,y=Math.floor(p/w);if(x<4||y<4||x>=w-4||y>=h-4)continue;
  const same=q=>paleTone(q)&&[0,1,2].every(k=>Math.abs(data[q*4+k]-data[i+k])<=1);
  if(!((same(p-1)&&same(p+1))||(same(p-w)&&same(p+w))||(same(p+1)&&same(p+w)&&same(p+w+1))))continue;
  let edgeRinging=false;
  for(let dy=-3;dy<=3&&!edgeRinging;dy++)for(let dx=-3;dx<=3&&!edgeRinging;dx++){const q=(y+dy)*w+x+dx;if(data[q*4+3]&&!candidate[q])edgeRinging=true;}
  if(!edgeRinging){pale[p]=1;paleQueue.push(p);}
 }
 const protectedPale=[];
 for(const seed of paleQueue){
  if(pale[seed]===2)continue;const component=[seed],tones=new Map();let touchesInk=false,mode=0;pale[seed]=2;
  for(let head=0;head<component.length;head++){
   const p=component[head],i=p*4,x=p%w,y=Math.floor(p/w),key=data[i]*65536+data[i+1]*256+data[i+2],count=(tones.get(key)||0)+1;tones.set(key,count);mode=Math.max(mode,count);
   for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1]){
    if(q<0)continue;if(data[q*4+3]&&!candidate[q])touchesInk=true;
    if(pale[q]!==2&&paleTone(q)){pale[q]=2;component.push(q);}
   }
  }
  // A varying light ramp attached to colored ink is edge/highlight evidence,
  // not a new pale glyph. Detached coherent lettering, or a stable pale core
  // with its antialias edge, remains foreground even next to another color.
  if(!touchesInk||mode/component.length>=.30)for(const p of component){candidate[p]=0;protectedPale.push(p);}
 }
 for(let head=0;head<tail;head++){
  const p=queue[head],x=p%w,y=Math.floor(p/w);
  for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&!substrate[q]&&candidate[q]){substrate[q]=1;queue[tail++]=q;}
 }
 // JPEG: a white knockout inside ink (white letters or a white stripe in a
 // colored band) decodes as near-white with chroma bleed from the adjacent ink
 // (4:2:0 subsampling keeps luma, smears color): e.g. 232/254/255 beside blue.
 // A near-white region by luma that touches an inner white knockout, or whose own
 // dominant tone is JPEG white, is the white film showing through, not a pale
 // ink. Protected pale text/cores and anything with real color depth stay ink.
 const protectedSet=new Uint8Array(n);for(const p of protectedPale)protectedSet[p]=1;
 const whiteish=p=>{const i=p*4;if(data[i+3]!==255||substrate[p]||protectedSet[p])return false;const c=[data[i],data[i+1],data[i+2]];return .299*c[0]+.587*c[1]+.114*c[2]>=240&&distance(c,[255,255,255])<=40;};
 // Only knockouts inside the artwork count: the outer carrier is excluded, so
 // the pale end of a gradient that fades into the outer white is never erased.
 const exterior=new Uint8Array(n),outer=[];
 for(let p=0;p<n;p++){const x=p%w,y=Math.floor(p/w);if(substrate[p]&&(x===0||y===0||x===w-1||y===h-1)){exterior[p]=1;outer.push(p);}}
 for(let head=0;head<outer.length;head++){const p=outer[head],x=p%w,y=Math.floor(p/w);for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&substrate[q]&&!exterior[q]){exterior[q]=1;outer.push(q);}}
 const enclosedSeen=new Uint8Array(n);
 for(let start=0;start<n;start++){
  if(enclosedSeen[start]||!whiteish(start))continue;
  const component=[start],tones=new Map();let mode=0,modeKey=0,touchesWhite=false;enclosedSeen[start]=1;
  for(let head=0;head<component.length;head++){
   const p=component[head],i=p*4,x=p%w,y=Math.floor(p/w),key=data[i]*65536+data[i+1]*256+data[i+2],count=(tones.get(key)||0)+1;tones.set(key,count);if(count>mode){mode=count;modeKey=key;}
   for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1]){if(q<0)continue;if(substrate[q]){if(!exterior[q])touchesWhite=true;}else if(!enclosedSeen[q]&&whiteish(q)){enclosedSeen[q]=1;component.push(q);}}
  }
  if(touchesWhite||jpegWhite([modeKey>>16,(modeKey>>8)&255,modeKey&255]))for(const p of component)substrate[p]=1;
 }
 let total=0,minX=w,minY=h,maxX=0,maxY=0;
 for(let p=0;p<n;p++)if(!substrate[p]&&data[p*4+3]){const x=p%w,y=Math.floor(p/w);total++;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
 if(total<12)return {passed:false,reason:'insufficient-color-artwork'};
 const occupancy=total/((maxX-minX+1)*(maxY-minY+1));
 // A filled photo/card rectangle is not evidence of a complete isolated logo.
 // A solid rectangular logo can instead use its already accepted native route.
 if(occupancy>.965)return {passed:false,reason:'rectangular-source-needs-review'};
 return {passed:true,reason:'complete-isolated-graphic',substrate,total,occupancy,protectedPalePixels:protectedPale.length,bounds:[minX,minY,maxX,maxY]};
}
function proposePixels(data,width,height){
 const decline=reason=>({applied:false,reason});
 if(!(data instanceof Uint8ClampedArray)||!Number.isInteger(width)||!Number.isInteger(height)||width<5||height<5||width*height>4000000||data.length!==width*height*4)return decline('unsupported-source-size');
 const n=width*height,color=p=>[data[p*4],data[p*4+1],data[p*4+2]];
 // Flatten RGB, not interior transparency: such a source needs explicit review.
 for(let p=0;p<n;p++){const alpha=data[p*4+3];if(alpha===0||alpha===255)continue;const x=p%width,y=Math.floor(p/width);let edge=false;for(let dy=-2;dy<=2&&!edge;dy++)for(let dx=-2;dx<=2&&!edge;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height||data[(yy*width+xx)*4+3]===0)edge=true;}if(!edge)return decline('interior-opacity-ramp-needs-review');}
 const evidence=sourceEvidence(data,width,height);if(!evidence.passed)return decline(evidence.reason);
 const {substrate,total}=evidence,bins=new Map(),binAt=new Uint16Array(n),coreAt=new Uint8Array(n),exactCoreColors=new Set();let corePixels=0,roughPixels=0;
 for(let p=0;p<n;p++){
  if(substrate[p]||!data[p*4+3])continue;
  const c=color(p),x=p%width,y=Math.floor(p/width),key=(c[0]>>4)*256+(c[1]>>4)*16+(c[2]>>4);binAt[p]=key;
  let core=data[p*4+3]>=250,flatCore=true,rough=0;
  for(const q of [x>0?p-1:-1,x<width-1?p+1:-1,y>0?p-width:-1,y<height-1?p+width:-1]){
   if(q<0||substrate[q]||data[q*4+3]<250){core=false;continue;}
   const delta=distance(c,color(q));if(delta>2)flatCore=false;if(delta>26)core=false;if(delta>48)rough++;
  }
  if(core){corePixels++;coreAt[p]=1;if(exactCoreColors.size<4)exactCoreColors.add(hex(c));}if(rough>=3)roughPixels++;
  let bin=bins.get(key);if(!bin){bin={key,count:0,cores:0,flatCores:0,sum:[0,0,0],coreSum:[0,0,0],min:c.slice(),max:c.slice(),samples:[]};bins.set(key,bin);}
  bin.count++;if(bin.samples.length<6)bin.samples.push(p);if(core){bin.cores++;if(flatCore)bin.flatCores++;}for(let k=0;k<3;k++){bin.sum[k]+=c[k];bin.min[k]=Math.min(bin.min[k],c[k]);bin.max[k]=Math.max(bin.max[k],c[k]);if(core)bin.coreSum[k]+=c[k];}
 }
 if(corePixels/total<.32||roughPixels/total>.18)return decline('photographic-or-noisy-source-needs-review');
 const preserveFlatColors=exactCoreColors.size>=2&&exactCoreColors.size<=3;
 const ranked=[...bins.values()].map(b=>Object.assign(b,{color:b.sum.map(v=>Math.round(v/b.count)),weight:b.cores*5+b.count})).sort((a,b)=>b.weight-a.weight||a.key-b.key),groups=[];
 // Local stable cores dominate over antialias/JPEG/metallic-edge samples.
 // Keep luminance modes separate until adjacency evidence permits a merge.
 for(const bin of ranked){
  let best=-1,bestCost=Infinity;
  for(let j=0;j<groups.length;j++){
   const c=groups[j].color,sameNeutral=neutral(c)&&neutral(bin.color),sameHue=!neutral(c)&&!neutral(bin.color)&&gap(hue(c),hue(bin.color))<=30;
   const close=distance(c,bin.color)<=35||(sameNeutral&&Math.abs(luminance(c)-luminance(bin.color))<=38)||(sameHue&&Math.abs(luminance(c)-luminance(bin.color))<=44);
   const cost=distance(c,bin.color),distinctFlatCore=(preserveFlatColors&&bin.cores>0&&groups[j].cores>0&&cost>2)||(bin.flatCores>=Math.max(16,bin.cores*.5)&&groups[j].flatCores>=Math.max(16,groups[j].cores*.5)&&cost>35);if(close&&!distinctFlatCore&&cost<bestCost){best=j;bestCost=cost;}
  }
  if(best<0){best=groups.length;groups.push({color:bin.color,weight:0,count:0,cores:0,flatCores:0,bins:[]});}
  const group=groups[best];group.weight+=bin.weight;group.count+=bin.count;group.cores+=bin.cores;group.flatCores+=bin.flatCores;group.bins.push(bin);bin.group=best;
 }
 const substantial=groups.filter(g=>g.cores>=Math.max(12,corePixels*.008));
 const hueFamilies=[];for(const g of substantial){if(neutral(g.color))continue;const angle=hue(g.color);if(!hueFamilies.some(h=>gap(h,angle)<34))hueFamilies.push(angle);}
 if(substantial.length>22||hueFamilies.length>7)return decline('photographic-color-complexity-needs-review');
 // Tiny compression-only clusters attach to their nearest learned source core;
 // their pixels remain present. Core-bearing small shapes stay independent.
 for(const g of groups)g.flatDominance=Math.max(...g.bins.map(b=>b.cores))/Math.max(1,g.cores);
 const coherentTinyBin=b=>{if(b.count<3||b.count>5||!b.max.every((v,k)=>v===b.min[k]))return false;const seen=new Set([b.samples[0]]);for(let pass=0;pass<5;pass++)for(const p of b.samples)if(b.samples.some(q=>seen.has(q)&&(Math.abs(p-q)===width||(Math.abs(p-q)===1&&Math.floor(p/width)===Math.floor(q/width)))))seen.add(p);return seen.size>=3;};
 // A coreless group lying on the blend line between a cored ink and the white substrate is
 // anti-aliasing at that ink's edge, not an independent ink; its pixels follow the ink.
 const toWhite=(c,a)=>{const v=a.map(n=>255-n),den=v.reduce((n,x)=>n+x*x,0);if(!den)return distance(c,a);const t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-a[k]),0)/den));return distance(c,a.map((n,k)=>n+t*v[k]));};
 // A real pale ink has a large run of identical pixels; an edge halo is a few scattered shades.
 const biggestBin=g=>Math.max(0,...g.bins.map(b=>b.count));
 // ...and it sits right next to that ink: nearly every sampled pixel has the ink within two pixels.
 // Separate pale lettering far from any ink is never treated as a halo.
 const nextToInk=(g,h)=>{const pts=g.bins.flatMap(b=>b.samples);if(!pts.length)return false;let near=0;for(const p of pts){const x=p%width,y=Math.floor(p/width);let hit=false;for(let dy=-2;dy<=2&&!hit;dy++)for(let dx=-2;dx<=2&&!hit;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const q=yy*width+xx;if(data[q*4+3]>=250&&distance(color(q),h.color)<40)hit=true;}if(hit)near++;}return near>=pts.length*.8;};
 const edgeBlend=g=>g.cores===0&&biggestBin(g)<Math.max(48,total*.01)&&groups.some(h=>h.cores>=Math.max(8,total*.0005)&&toWhite(g.color,h.color)<=16&&nextToInk(g,h));
 // İki ya da üç renkli logoda aynı ara ton birden çok rengin kenarında oluşur; bu yüzden her piksel kendi yanındaki
 // renklere göre ölçülür: en çok 2 piksel uzağındaki çekirdekli bir rengin beyazla ya da yine yanındaki ikinci bir
 // çekirdekli renkle karışımıysa kenar yumuşatmasıdır, ayrı baskı rengi değildir; yakın olduğu renge katılır.
 const coredInks=groups.map((h,k)=>k).filter(k=>groups[k].cores>=Math.max(8,total*.0005));
 const between=(c,a,b)=>{const v=b.map((m,k)=>m-a[k]),den=v.reduce((m,x)=>m+x*x,0);if(!den)return distance(c,a);const t=Math.max(0,Math.min(1,v.reduce((m,x,k)=>m+x*(c[k]-a[k]),0)/den));return distance(c,a.map((m,k)=>m+t*v[k]));};
 const onInkLine=c=>coredInks.some((i,at)=>toWhite(c,groups[i].color)<=16||coredInks.slice(at+1).some(j=>between(c,groups[i].color,groups[j].color)<=16));
 const edgeInk=p=>{
  const c=color(p),x=p%width,y=Math.floor(p/width),beside=coredInks.filter(k=>{for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const q=yy*width+xx;if(data[q*4+3]>=250&&distance(color(q),groups[k].color)<40)return true;}return false;});
  let best=-1,off=16;
  for(const k of beside){const away=toWhite(c,groups[k].color);if(away<=off&&(best<0||away<off)){best=k;off=away;}}
  for(const i of beside)for(const j of beside)if(i<j){const away=between(c,groups[i].color,groups[j].color);if(away<=off&&(best<0||away<off)){best=distance(c,groups[i].color)<=distance(c,groups[j].color)?i:j;off=away;}}
  return best;
 };
 const halo=new Set(),haloInk=new Map();
 // Neredeyse tamamı tek ve aynı tonda olan ince çizgi (ör. siyah yazının gri çerçevesi) gerçek renktir, kenar tonu değildir.
 const evenTone=g=>g.bins.some(b=>b.count>=g.count*.8&&b.max.every((v,k)=>v===b.min[k]));
 groups.forEach((g,k)=>{if(!evenTone(g)&&g.cores<=g.count*.01&&biggestBin(g)<Math.max(48,total*.03)&&onInkLine(g.color))halo.add(k);});
 if(halo.size){
  const near=new Map();
  for(let p=0;p<n;p++){if(substrate[p]||!data[p*4+3])continue;const k=bins.get(binAt[p]).group;if(!halo.has(k))continue;const ink=edgeInk(p);if(ink>=0){haloInk.set(p,ink);near.set(k,(near.get(k)||0)+1);}}
  for(const k of [...halo])if((near.get(k)||0)<groups[k].count*.8)halo.delete(k);
 }
 const stable=groups.map((g,k)=>({g,k})).filter(({g,k})=>!edgeBlend(g)&&!halo.has(k)&&(g.cores>=Math.max(8,total*.0005)||g.bins.some(b=>(b.count>=6&&b.max.every((v,k)=>v-b.min[k]<=2))||coherentTinyBin(b))));
 if(!stable.length||stable.length>36)return decline('source-core-complexity-needs-review');
 const nearest=(c,list)=>list.reduce((best,j)=>distance(c,groups[j].color)<distance(c,groups[best].color)?j:best,list[0]);
 const stableIds=stable.map(v=>v.k),redirect=groups.map((g,k)=>stableIds.includes(k)?k:nearest(g.color,stableIds));
 const labels=new Int16Array(n).fill(-1);for(let p=0;p<n;p++)if(!substrate[p]&&data[p*4+3]){const k=bins.get(binAt[p]).group;labels[p]=halo.has(k)&&haloInk.has(p)?redirect[haloInk.get(p)]:redirect[k];}
 const edges=new Map(),whiteEdges=new Map();
 for(let p=0;p<n;p++){const label=labels[p];if(label<0)continue;const x=p%width,y=Math.floor(p/width);if([x>0?p-1:-1,x<width-1?p+1:-1,y>0?p-width:-1,y<height-1?p+width:-1].some(q=>q>=0&&substrate[q]))whiteEdges.set(label,(whiteEdges.get(label)||0)+1);}
 function adjacent(a,b,p,q){
  if(a<0||b<0||a===b)return;const ca=color(p),cb=color(q),ga=groups[a],gb=groups[b];
  if(distance(ca,cb)<55||distance(ca,ga.color)>40||distance(cb,gb.color)>40)return;
  // Broad tonal boundaries and gray/black details are structural; fine same-
  // hue metallic/shadow tones may share ink. Different-hue details are kept.
  const differentFamily=neutral(ga.color)!==neutral(gb.color)||(!neutral(ga.color)&&gap(hue(ga.color),hue(gb.color))>38);
  const structuralTone=ga.flatDominance>.6&&gb.flatDominance>.6&&ga.cores>=8&&gb.cores>=8&&Math.abs(luminance(ca)-luminance(cb))>35;
  if(!differentFamily&&!structuralTone)return;
  const key=Math.min(a,b)+':'+Math.max(a,b);edges.set(key,(edges.get(key)||0)+1);
 }
 for(let p=0;p<n;p++){if(labels[p]<0)continue;const x=p%width,y=Math.floor(p/width);if(x+1<width)adjacent(labels[p],labels[p+1],p,p+1);if(y+1<height)adjacent(labels[p],labels[p+width],p,p+width);}
 // Smooth interior ramps provide positive evidence that tonal modes belong to
 // one ink family. Hue similarity alone is never enough: flat navy/blue areas
 // (including detached or JPEG-compressed ones) must keep their own inks.
 // Probe across an actual mode boundary, away from carrier/antialias pixels;
 // a short edge blend or JPEG ringing cannot qualify as a sustained ramp.
 const gradientEdges=new Map(),gradientModes=new Map();
 const sameFamily=(a,b)=>neutral(a)&&neutral(b)||(!neutral(a)&&!neutral(b)&&gap(hue(a),hue(b))<=38);
 function continuousRamp(p,q,step){
  const a=labels[p],b=labels[q];if(a<0||b<0||!coreAt[p]||!coreAt[q]||!sameFamily(groups[a].color,groups[b].color))return;
  const delta=distance(color(p),color(q));if(delta<.8||delta>18)return;
  for(const radius of [4,8,16]){
   const x=p%width,y=Math.floor(p/width);if(step===1?(x<radius||x+radius>=width):(y<radius||y+radius>=height))continue;
   const first=p-radius*step,last=p+radius*step;if(!coreAt[first]||!coreAt[last])continue;
   const start=color(first),end=color(last),net=distance(start,end);if(net<24||Math.abs(luminance(start)-luminance(end))<16||!sameFamily(start,end))continue;
   let length=0,changes=0,valid=true,previous=start;
   for(let k=1;k<=radius*2;k++){
    const at=first+k*step;if(!coreAt[at]){valid=false;break;}const next=color(at),delta=distance(previous,next);
    if(delta>18||!sameFamily(start,next)){valid=false;break;}length+=delta;if(delta>=.8)changes++;previous=next;
   }
   if(valid&&changes>=5&&length<=net*1.4){gradientModes.set(a,(gradientModes.get(a)||0)+1);if(a!==b){const key=Math.min(a,b)+':'+Math.max(a,b);gradientEdges.set(key,(gradientEdges.get(key)||0)+1);}return;}
  }
 }
 if(!preserveFlatColors)for(let p=0;p<n;p++){
  if(labels[p]<0||!coreAt[p])continue;const x=p%width,y=Math.floor(p/width);
  if(x+1<width)continuousRamp(p,p+1,1);if(y+1<height)continuousRamp(p,p+width,width);
 }
 const gradientLinks=new Set([...gradientEdges].filter(([,count])=>count>=2).map(([key])=>key));
 // Disconnected letters can occupy disjoint portions of the same continuous
 // ramp; requiring them to touch would preserve a false second/third tone.
 // Associate their modes only after sustained interior-ramp evidence exists.
 const rampAnchors=[...gradientModes].filter(([,count])=>count>=2).map(([id])=>id);
 for(const anchor of rampAnchors){
  const fringes=new Set();
  const family=stableIds.filter(id=>{
   const g=groups[id],edgeTint=g.cores<g.count*.18&&(whiteEdges.get(id)||0)>=g.count*.4&&chroma(g.color)>=3&&(gap(hue(groups[anchor].color),hue(g.color))<=38||(distance(g.color,[255,255,255])<28&&g.cores<g.count*.1));
   if(edgeTint)fringes.add(id);return sameFamily(groups[anchor].color,g.color)||edgeTint;
  });
  for(let i=0;i<family.length;i++)for(let j=i+1;j<family.length;j++){
   const a=family[i],b=family[j],key=Math.min(a,b)+':'+Math.max(a,b);
   if(!edges.has(key)||fringes.has(a)||fringes.has(b))gradientLinks.add(key);
  }
 }
 const conflicts=new Set([...edges].filter(([key,count])=>count>=2&&!gradientLinks.has(key)).map(([key])=>key));
 let clusters=stableIds.map(k=>({ids:[k],weight:groups[k].weight,color:groups[k].color}));
 const conflicting=(a,b)=>a.ids.some(i=>b.ids.some(j=>conflicts.has(Math.min(i,j)+':'+Math.max(i,j))));
 const similarity=(a,b)=>{
  const c=a.color,d=b.color,same=neutral(c)&&neutral(d)||(!neutral(c)&&!neutral(d)&&gap(hue(c),hue(d))<=38);
  return (same?.12:1)*(distance(c,d)+(!neutral(c)&&!neutral(d)?gap(hue(c),hue(d))*.6:50))*Math.min(a.weight,b.weight);
 };
 // Flatten each evidenced gradient family before applying the three-ink
 // ceiling. Three is a maximum, never the desired number of tonal steps.
 // The representative is an observed source core in the dominant source bin,
 // not an invented gold color, averaged metallic palette or user/brand lookup.
 function dominantSourceColor(ids){
  const candidates=ids.flatMap(id=>groups[id].bins).filter(bin=>bin.cores>0).sort((a,b)=>b.weight-a.weight||a.key-b.key);
  // Near-white JPEG/antialias fringes may outnumber a fine glyph's interiors;
  // they are not its dominant ink. Prefer a genuine non-carrier core band.
  const dominant=candidates.find(bin=>distance(bin.color,[255,255,255])>=52)||candidates[0];
  if(!dominant)return groups[ids[0]].color;
  const center=dominant.coreSum.map(v=>v/dominant.cores);let chosen=null,best=Infinity;
  for(let p=0;p<n;p++)if(coreAt[p]&&binAt[p]===dominant.key){const c=color(p),d=distance(c,center);if(d<best){chosen=c;best=d;}}
  return chosen||dominant.color;
 }
 let flattenedGradientFamilies=0;
 // Geçiş bağları zincirleme izlenir (mavi↔beyaz hale↔siyah). Hale/kenar kümesi köprü olup iki ayrı
 // renk ailesini (ör. mavi ve siyah) tek mürekkepte birleştirmesin: belirgin çekirdekli kümelerin aileleri uyuşmalı.
 const strongId=id=>groups[id].cores>=Math.max(12,corePixels*.02)&&distance(groups[id].color,[255,255,255])>=52;
 const familiesAgree=(x,y)=>{const A=x.ids.filter(strongId),B=y.ids.filter(strongId);return A.every(i=>B.every(j=>sameFamily(groups[i].color,groups[j].color)));};
 for(const key of gradientLinks){
  const [a,b]=key.split(':').map(Number),i=clusters.findIndex(c=>c.ids.includes(a)),j=clusters.findIndex(c=>c.ids.includes(b));
  if(i<0||j<0||i===j||conflicting(clusters[i],clusters[j])||!familiesAgree(clusters[i],clusters[j]))continue;
  const first=clusters[i],second=clusters[j],ids=first.ids.concat(second.ids);clusters[i]={ids,weight:first.weight+second.weight,color:dominantSourceColor(ids),gradient:true};clusters.splice(j,1);
 }
 flattenedGradientFamilies=clusters.filter(c=>c.gradient).length;
 // Gölgeli, çok renkli resim (maskot/illüstrasyon): birden çok renk geçişi ailesini düzleştirmek tasarımı bozar.
 // Öneri yapılmaz; görsel özgün renkleriyle kalır, baskı yöntemi teknik incelemede belirlenir.
 if(flattenedGradientFamilies>=3||(substantial.length>=6&&stableIds.length>=9))return decline('full-color-illustration-preserved');
 // Preserve an already-two/three-color logo, but merge tonal variants of the
 // same family first when reduction is needed. This is real pixel remapping.
 while(clusters.length>3){
  let pair=null,cost=Infinity;
  for(let i=0;i<clusters.length;i++)for(let j=i+1;j<clusters.length;j++)if(!conflicting(clusters[i],clusters[j])&&sameFamily(clusters[i].color,clusters[j].color)){const value=similarity(clusters[i],clusters[j]);if(value<cost){pair=[i,j];cost=value;}}
  // Aynı aileden çift yoksa farklı aileler birleşir: en az yer kaplayan renk, kendisine en yakın renge katılır.
  // Böylece marka adı gibi büyük alanlar kendi rengini korur (kurul 17.12.2026, madde 10).
  if(!pair){let area=Infinity;for(let i=0;i<clusters.length;i++)for(let j=i+1;j<clusters.length;j++)if(!conflicting(clusters[i],clusters[j])){const small=Math.min(clusters[i].weight,clusters[j].weight),value=distance(clusters[i].color,clusters[j].color);if(small<area||(small===area&&value<cost)){pair=[i,j];area=small;cost=value;}}}
  if(!pair)return decline('contrasting-adjacencies-need-more-than-three-inks');
  const [i,j]=pair,a=clusters[i],b=clusters[j];clusters[i]={ids:a.ids.concat(b.ids),weight:a.weight+b.weight,color:a.weight>=b.weight?a.color:b.color};clusters.splice(j,1);
 }
 // Gradient/shadow-only modes can collapse below three. Do not add an ink to
 // fill the budget, and do not merge genuinely distinct source colors <=3.
 // Ayrı düz renk sayılmak için grubun kendine ait yeterli çekirdeği olmalı (tek tük kenar pikseli yetmez).
 const flatInk=id=>groups[id].cores>=Math.max(12,corePixels*.005);
 for(let i=0;i<clusters.length;i++)for(let j=clusters.length-1;j>i;j--){const a=clusters[i],b=clusters[j];const edgeOnly=c=>c.ids.every(id=>!groups[id].cores&&(whiteEdges.get(id)||0)>=groups[id].count*.25);const sameFamily=neutral(a.color)&&neutral(b.color)||(!neutral(a.color)&&!neutral(b.color)&&gap(hue(a.color),hue(b.color))<=38);if(!conflicting(a,b)&&((distance(a.color,b.color)<36&&!(preserveFlatColors&&a.ids.some(flatInk)&&b.ids.some(flatInk)))||(sameFamily&&(edgeOnly(a)||edgeOnly(b))))){clusters[i]={ids:a.ids.concat(b.ids),weight:a.weight+b.weight,color:a.weight>=b.weight?a.color:b.color};clusters.splice(j,1);}}
 // Bulanık tek renkli logo: düz alanı olmayan açık tonlar, en koyu çekirdek renk ile beyazın karışımıysa ayrı mürekkep değildir.
 let blurredSingleInk=false;
 {
  const anchor=stableIds.filter(id=>groups[id].cores>=Math.max(12,corePixels*.01)).sort((a,b)=>luminance(groups[a].color)-luminance(groups[b].color))[0];
  blurredSingleInk=anchor!==undefined&&stableIds.length>1&&stableIds.every(id=>id===anchor||(groups[id].flatCores<groups[id].count*.1&&toWhite(groups[id].color,groups[anchor].color)<=28));
  if(blurredSingleInk&&(clusters.length>1||luminance(clusters[0].color)>200)){
   clusters=[{ids:stableIds.slice(),weight:clusters.reduce((n,c)=>n+c.weight,0),color:dominantSourceColor([anchor])}];conflicts.clear();
  }
 }
 const mapping=new Map();for(const cluster of clusters)for(const id of cluster.ids)mapping.set(id,cluster.color);
 for(const key of conflicts){const [a,b]=key.split(':').map(Number);if(distance(mapping.get(a),mapping.get(b))<45)return decline('rendered-contrast-needs-review');}
 // Every classified foreground pixel gets a nonwhite ink. No component/letter
 // deletion, dilation, inpainting, contour redraw or alpha normalization.
 const output=new Uint8ClampedArray(data),used=new Set();let changedPixels=0,whitePixels=0;
 for(let p=0;p<n;p++){
  const i=p*4;if(!data[i+3])continue;const target=substrate[p]?[255,255,255]:mapping.get(labels[p]);
  if(!target)return decline('unmapped-source-detail');
  if(target.some((v,k)=>v!==data[i+k]))changedPixels++;output.set(target,i);
  if(substrate[p])whitePixels++;else used.add(hex(target));
 }
 const palette=[...used];if(!palette.length||palette.length>3)return decline('rendered-palette-over-limit');
 // Tek renkli logo: kenardaki açık ton, mürekkebin beyaz üstündeki payıdır. Tam mürekkebe boyanırsa harfler kalınlaşır,
 // küçük yazıların içi kapanır; pay saydamlıkta saklanır, renk yine tek mürekkeptir.
 const edgeCoverage=palette.length===1&&(blurredSingleInk||stableIds.length===1&&luminance(clusters[0].color)<=200);
 if(edgeCoverage){
  const ink=clusters[0].color,span=ink.map(v=>255-v),norm=span.reduce((sum,v)=>sum+v*v,0);
  const share=new Float32Array(n);for(let p=0;p<n;p++)if(data[p*4+3])share[p]=Math.max(0,Math.min(1,span.reduce((sum,v,k)=>sum+v*(255-data[p*4+k]),0)/norm));
  // Pay, harfin kendi içindeki en koyu yere göre ölçülür: açık renkli alt yazı da soluklaşmadan tam mürekkep kalır.
  // Çevresinde hiç mürekkep olmayan, neredeyse beyaz leke (sıkıştırma izi) koyulaştırılmaz.
  const peak=nearbyPeak(share,width,height,Math.max(3,Math.min(6,Math.round(Math.min(width,height)*.02))));
  for(let p=0;p<n;p++)if(data[p*4+3])output[p*4+3]=Math.round(data[p*4+3]*Math.max(0,Math.min(1,(share[p]/(peak[p]<MIN_PEAK?1:peak[p])-.5)*EDGE_CONTRAST+.5)));
 }
 const shape={passed:true,reason:evidence.reason,occupancy:evidence.occupancy,bounds:evidence.bounds,foregroundPixels:total,protectedPalePixels:evidence.protectedPalePixels,coreFraction:corePixels/total};
 return {applied:true,data:output,originalData:new Uint8ClampedArray(data),metadata:{method:'source-flat-flexo-proposal-v1',algorithmRevision:'continuous-source-family-v3',width,height,shapeEvidence:shape,actualProposedPalette:palette,proposedInkCount:palette.length,...(blurredSingleInk&&palette.length===1?{blurredSingleInk}:{}),whiteIsSubstrate:true,alphaUnchanged:!edgeCoverage,...(edgeCoverage?{edgeCoverage}:{}),sourceOriginalPreserved:true,customerApprovalRequired:true,commercialPermission:false,physicalInkCountConfirmed:false,changedPixels,whitePixels,contrastEvidence:{method:'source-core-sharp-adjacencies',checkedPairs:conflicts.size,preserved:true},paletteReduction:{method:'continuous-family-then-weighted-cores-with-adjacency-guards',gradientEvidence:{method:'sustained-interior-source-ramps',linkedModePairs:gradientLinks.size,flattenedFamilies:flattenedGradientFamilies},sourceCoreGroupCount:stable.length,maximumProposedInks:3,actualRenderedInkCount:palette.length},sourceCoreGroupCount:stable.length,limitations:['New flat-color design proposal, not original ink count or print master','Source pixel positions and alpha retained; gradients, shadows and metallic texture are flattened','Carrier/foreground are inferred locally; review all lettering and holes, especially near-white details','Customer approval of this output and separate producer review required; not all photographs or incomplete sources can be adapted']}};
}
async function digest(bytes){const value=await root.crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(value),v=>v.toString(16).padStart(2,'0')).join('');}
async function propose(data,width,height,options={}){if(!/^[a-f0-9]{64}$/i.test(options.sourceSHA256||''))return {applied:false,reason:'source-hash-required'};const result=proposePixels(data,width,height);if(!result.applied)return result;result.metadata=Object.freeze({...result.metadata,sourceSHA256:options.sourceSHA256,sourcePixelSHA256:await digest(result.originalData),outputPixelSHA256:await digest(result.data),actualProposedPalette:Object.freeze(result.metadata.actualProposedPalette)});return result;}
const EDGE_CONTRAST=1.5,MIN_PEAK=.1;
function nearbyPeak(values,w,h,r){
 const row=new Float32Array(values.length),out=new Float32Array(values.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,x-r);k<=Math.min(w-1,x+r);k++)m=Math.max(m,values[y*w+k]);row[y*w+x]=m;}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,y-r);k<=Math.min(h-1,y+r);k++)m=Math.max(m,row[k*w+x]);out[y*w+x]=m;}
 return out;
}
const api=Object.freeze({propose,proposePixels});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FlexoDesignProposal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
