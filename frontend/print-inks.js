/* Estimated spot-ink palette from artwork pixels, never from mockup material.
 * Screen RGB cannot establish physical ink separations. White is substrate;
 * clustering removes small JPEG/antialias variations, not semantic content.
 */
(function(root){'use strict';
const rgb=v=>Array.isArray(v)?v:typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):null;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const white=c=>Math.min(...c)>=238&&Math.max(...c)-Math.min(...c)<18;
// Hız (F13-1): sıcak piksel döngülerinde dizi üretmeden karşılaştırma. Kare uzaklık eşikten açıkça uzaksa karar
// doğrudan verilir; eşiğe göreli 1e-9 kadar yakınsa özgün Math.hypot kullanılır. Kararlar dist() ile birebir aynıdır.
const cmp3=(x,y,z,t)=>{const s=x*x+y*y+z*z,q=t*t;if(s<q*(1-1e-9))return -1;if(s>q*(1+1e-9))return 1;const d=Math.hypot(x,y,z);return d<t?-1:d>t?1:0;};
const whiteAt=(d,i)=>{const r=d[i],g=d[i+1],b=d[i+2],lo=Math.min(r,g,b),hi=Math.max(r,g,b);return lo>=238&&hi-lo<18;};
// segmentDistance ile aynı işlem sırası (aynı kayan nokta sonucu), dizisiz
const seg3=(p0,p1,p2,a,b)=>{const v0=b[0]-a[0],v1=b[1]-a[1],v2=b[2]-a[2],den=0+v0*v0+v1*v1+v2*v2;if(!den)return Math.hypot(p0-a[0],p1-a[1],p2-a[2]);
 const t=Math.max(0,Math.min(1,(0+v0*(p0-a[0])+v1*(p1-a[1])+v2*(p2-a[2]))/den));return Math.hypot(p0-(a[0]+t*v0),p1-(a[1]+t*v1),p2-(a[2]+t*v2));};
const WHITE=[255,255,255],BLACK=[0,0,0];
// 3x3 / 5x5 çekirdek: komşuların tamamı opak ve renkçe 12'den yakın mı (özgün: dist(c,komşu)>12 → çekirdek değil)
function solidCore(data,width,i,radius){const r=data[i],g=data[i+1],b=data[i+2];
 for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){const j=i+(dy*width+dx)*4;if(data[j+3]<220||cmp3(r-data[j],g-data[j+1],b-data[j+2],12)>0)return false;}return true;}
// En yakın küme (<48, eşitlikte ilk küme): özgün forEach/dist döngüsüyle aynı seçim
function nearestCluster(r,g,b,clusters){let best=-1,delta=48;for(let n=0;n<clusters.length;n++){const k=clusters[n].color,x=r-k[0],y=g-k[1],z=b-k[2];if(x*x+y*y+z*z>=2304*(1+1e-9))continue;const d=Math.hypot(x,y,z);if(d<delta){best=n;delta=d;}}return best;}
const hex=c=>'#'+c.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
// A preview-only second pass for already isolated artwork. Unsupported shades
// may be edge/matte/light variations, but two genuine flat inks retain their
// own local cores even when they have the same hue. This never edits artwork.
function artworkCorePalette(data,width,height,clusters,radius=1,spatialPairs=false,allowFlat=false){
 const support=clusters.map(()=>0),segmentDistance=(p,a,b)=>seg3(p[0],p[1],p[2],a,b);
 for(let y=radius;y<height-radius;y++)for(let x=radius;x<width-radius;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i)||!solidCore(data,width,i,radius))continue;
  const best=nearestCluster(data[i],data[i+1],data[i+2],clusters);if(best>=0)support[best]++;
 }
 // A near-white tint with almost no solid core is compression ringing around white
 // knockouts (JPEG), not a printable ink; it still has to pass the checks below.
 const coreTotal=support.reduce((a,b)=>a+b,0),ringing=i=>support[i]<coreTotal*.005&&dist(clusters[i].color,[255,255,255])<=48;
 const kept=clusters.filter((_,i)=>support[i]>=4&&!ringing(i)),removed=clusters.filter((_,i)=>support[i]<4||ringing(i));
 if(!kept.length||kept.length>6||(!removed.length&&!allowFlat))return null;
 // Validating a flat palette does not require deleting an unsupported shade.
 // A thin real mark may have no square core. Do not erase a detached line
 // just because its RGB lies on an ink-to-black/white blend segment.
 for(let i=0;i<data.length&&removed.length;i+=4){
  if(data[i+3]<220||whiteAt(data,i))continue;const r=data[i],g=data[i+1],b=data[i+2],near3=(k,t)=>cmp3(r-k.color[0],g-k.color[1],b-k.color[2],t);
  if(!removed.some(k=>near3(k,12)<=0)||kept.some(k=>near3(k,48)<0))continue;
  if(cmp3(r-255,g-255,b-255,32)<=0&&clusters.some((k,n)=>ringing(n)&&near3(k,12)<=0))continue;
  const x=i/4%width,y=Math.floor(i/4/width);let near=false;
  for(let dy=-6;dy<=6&&!near;dy++)for(let dx=-6;dx<=6&&!near;dx++){
   const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;
   if(data[j+3]>=220&&kept.some(k=>cmp3(data[j]-k.color[0],data[j+1]-k.color[1],data[j+2]-k.color[2],48)<0))near=true;
  }
  if(!near)return null;
 }
 // A stable ink-sized patch is retained above. Only unsupported, explained
 // shades are omitted; a new unrelated colour remains unresolved, not free.
 function localPair(c,index){
  if(!spatialPairs)return false;const edgeColors=kept.map(k=>k.color).concat([[255,255,255]]);const x=index/4%width,y=Math.floor(index/4/width);
  for(let a=0;a<edgeColors.length;a++)for(let b=a+1;b<edgeColors.length;b++){
   if(segmentDistance(c,edgeColors[a],edgeColors[b])>48)continue;
   let nearA=false,nearB=false;
   for(let dy=-6;dy<=6&&!(nearA&&nearB);dy++)for(let dx=-6;dx<=6&&!(nearA&&nearB);dx++){
    const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;if(data[j+3]<220)continue;
    const ea=edgeColors[a],eb=edgeColors[b];if(cmp3(data[j]-ea[0],data[j+1]-ea[1],data[j+2]-ea[2],48)<0)nearA=true;if(cmp3(data[j]-eb[0],data[j+1]-eb[1],data[j+2]-eb[2],48)<0)nearB=true;
   }
   if(nearA&&nearB)return true;
  }return false;
 }
 let total=0,explained=0,pairExplained=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<220||whiteAt(data,i))continue;total++;const r=data[i],g=data[i+1],b=data[i+2];
  if(kept.some(k=>seg3(r,g,b,k.color,WHITE)<=32||seg3(r,g,b,k.color,BLACK)<=32))explained++;else if(localPair([r,g,b],i)){explained++;pairExplained++;}
 }
 const coverage=total?explained/total:0;
 if(coverage<.97||removed.some(k=>Math.min(...kept.map(a=>Math.min(segmentDistance(k.color,a.color,[255,255,255]),segmentDistance(k.color,a.color,[0,0,0]))))>32&&!(spatialPairs&&kept.some(a=>kept.some(b=>segmentDistance(k.color,a.color,b.color)<=32)))))return null;
 return {colors:kept.map(k=>k.color),evidence:{coreSupport:support,explainedFraction:coverage,discardedUnsupportedShades:removed.length,coreRadius:radius,spatialPairPixels:pairExplained}};
}
// Preserve coherent one-pixel strokes that the square-core sampler cannot
// represent. A detached run is not antialiasing of a distant palette anchor.
function hasDetachedColorRun(data,width,height,colors){
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i))continue;const r=data[i],g=data[i+1],b=data[i+2];
  if(cmp3(r-255,g-255,b-255,48)<0||colors.some(a=>cmp3(r-a[0],g-a[1],b-a[2],48)<0))continue;
  const run=[[1,0],[0,1],[1,1],[-1,1]].some(([dx,dy])=>{
   for(let n=1;n<4;n++){const xx=x+dx*n,yy=y+dy*n;if(xx<0||xx>=width||yy>=height)return false;const j=(yy*width+xx)*4;if(data[j+3]<220||cmp3(r-data[j],g-data[j+1],b-data[j+2],12)>0)return false;}return true;
  });
  if(!run)continue;let near=false;
  for(let dy=-6;dy<=6&&!near;dy++)for(let dx=-6;dx<=6&&!near;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=width||yy>=height)continue;const j=(yy*width+xx)*4;if(data[j+3]>=220&&colors.some(a=>cmp3(a[0]-data[j],a[1]-data[j+1],a[2]-data[j+2],48)<0))near=true;}
  if(!near)return true;
 }return false;
}
// A continuous spatial colour ramp is not a set of flat spot inks, even when
// quantisation happens to create fewer than six bins. JPEG texture interrupts
// this strictly monotonic run; it is not classified as a ramp by hue alone.
function hasContinuousRamp(data,width,height,alphaOnly=false){
 if(!data)return false;
 for(const vertical of [false,true]){const across=vertical?width:height,along=vertical?height:width;
  for(let row=0;row<across;row+=Math.max(1,Math.floor(across/48))){let start=null,previous=null,direction=[0,0,0],run=0;
   for(let col=0;col<along;col++){const x=vertical?row:col,y=vertical?col:row,i=(y*width+x)*4,source=[data[i],data[i+1],data[i+2]],c=alphaOnly?[data[i+3],data[i+3],data[i+3]]:source;
    let usable=alphaOnly?data[i+3]>0:data[i+3]>=220&&!white(source);
    // Opacity is a tone only inside an existing mark. Do not classify its
    // transparent antialias boundary as a continuous artwork gradient.
    if(alphaOnly&&usable){if(x<1||y<1||x>=width-1||y>=height-1)usable=false;
     for(let dy=-1;dy<=1&&usable;dy++)for(let dx=-1;dx<=1&&usable;dx++){const j=((y+dy)*width+x+dx)*4;if(!data[j+3]||dist(source,[data[j],data[j+1],data[j+2]])>12)usable=false;}
    }
    // Neredeyse dik bir çizginin tek piksellik yumuşak kenarı renk geçişi değildir:
    // gerçek geçişte yandaki piksel (en az bir yanda) hemen hemen aynı renktedir.
    if(!alphaOnly&&usable)usable=[-1,1].some(side=>{const at=row+side;if(at<0||at>=across)return false;const j=i+side*(vertical?4:width*4);return data[j+3]>=220&&dist(source,[data[j],data[j+1],data[j+2]])<=24;});
    if(!usable){start=previous=null;run=0;direction=[0,0,0];continue;}
    const delta=previous&&c.map((v,k)=>v-previous[k]);
    const smooth=delta&&Math.hypot(...delta)<=8&&delta.every((v,k)=>!direction[k]||!v||Math.sign(v)===direction[k]);
    if(!smooth){start=c;run=1;direction=[0,0,0];}else{run++;delta.forEach((v,k)=>{if(v)direction[k]=Math.sign(v);});if(run>=32&&dist(start,c)>64)return true;}
    previous=c;
   }
  }
 }
 return false;
}

// Yavaş, çapraz ya da harflere bölünmüş renk geçişi: tek satırda yeterince değişmez. Düz baskı renklerinin iç
// noktaları birkaç ayrı renkte toplanır; geçişte ise birbirine bitişik tonlardan oluşan uzun bir zincir kurarlar.
function hasToneChain(data,width,height){
 if(!data)return false;
 const bins=new Map();let inner=0;
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i))continue;
  let calm=true;
  for(let dy=-1;dy<=1&&calm;dy++)for(let dx=-1;dx<=1;dx++){const j=((y+dy)*width+x+dx)*4;if(data[j+3]<220||Math.abs(data[j]-data[i])>6||Math.abs(data[j+1]-data[i+1])>6||Math.abs(data[j+2]-data[i+2])>6){calm=false;break;}}
  if(!calm)continue;inner++;
  const key=(data[i]>>3)<<10|(data[i+1]>>3)<<5|data[i+2]>>3;bins.set(key,(bins.get(key)||0)+1);
 }
 const least=Math.max(6,inner*.0015),left=new Set([...bins].filter(([,n])=>n>=least).map(([key])=>key));
 while(left.size){
  const first=left.values().next().value,chain=[first];left.delete(first);
  for(let k=0;k<chain.length;k++){const key=chain[k],r=key>>10,g=key>>5&31,b=key&31;
   for(let dr=-1;dr<=1;dr++)for(let dg=-1;dg<=1;dg++)for(let db=-1;db<=1;db++){const rr=r+dr,gg=g+dg,bb=b+db;if(rr<0||gg<0||bb<0||rr>31||gg>31||bb>31)continue;const near=rr<<10|gg<<5|bb;if(left.delete(near))chain.push(near);}}
  const tones=chain.map(key=>[(key>>10)*8,(key>>5&31)*8,(key&31)*8]);
  const span=Math.max(...tones.map(a=>Math.max(...tones.map(b=>dist(a,b)))));if(span<=64)continue;
  // Bulanık ya da çok sıkıştırılmış düz logo da zincir kurar; ama noktaları üç baskı renginin çevresinde toplanır
  // ya da tonları dağınıktır. Geçişte noktalar tonlara yayılır ve zincir ince bir çizgidir (ya da bütün logodur).
  const count=chain.map(key=>bins.get(key)),total=count.reduce((n,v)=>n+v,0);let held=0;
  for(let k=0;k<3;k++){const top=count.indexOf(Math.max(...count));tones.forEach((tone,n)=>{if(dist(tone,tones[top])<=14){held+=count[n];count[n]=0;}});}
  if(held<total*.93&&total>=inner*.1&&(tones.length<=span/8*2.2||total>=inner*.75))return true;
 }
 return false;
}

// Single-ink line art (black drawing on white) at low resolution or as JPEG:
// thin strokes become gray tints that pass the 4-neighbour stability test, so a
// one-plate drawing looked like four inks. Only a fully neutral artwork qualifies,
// with exactly one cluster that has solid 3x3 cores and every other cluster
// coreless AND on that ink's own tint ramp to white. A gray with any solid core
// (a real second gray ink) or any chroma keeps the ordinary estimate.
function neutralSingleInk(data,width,height,clusters){
 if(clusters.length<2||clusters.some(k=>Math.max(...k.color)-Math.min(...k.color)>18))return null;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<220)continue;if(!whiteAt(data,i)&&Math.max(data[i],data[i+1],data[i+2])-Math.min(data[i],data[i+1],data[i+2])>18)return null;}
 const support=clusters.map(()=>0);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const i=(y*width+x)*4;if(data[i+3]<220||whiteAt(data,i)||!solidCore(data,width,i,1))continue;
  const best=nearestCluster(data[i],data[i+1],data[i+2],clusters);if(best>=0)support[best]++;
 }
 const cored=clusters.filter((_,n)=>support[n]>0);if(cored.length!==1)return null;
 const ink=cored[0].color;if(Math.max(...ink)>=120||support[clusters.indexOf(cored[0])]<12)return null;
 const toWhite=c=>{const v=ink.map(n=>255-n),den=v.reduce((n,x)=>n+x*x,0),t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-ink[k]),0)/den));return dist(c,ink.map((n,k)=>n+t*v[k]));};
 if(clusters.some(k=>k!==cored[0]&&toWhite(k.color)>24))return null;
 return {ink,evidence:{coreSupport:support,coredClusters:1,tintClusters:clusters.length-1}};
}
function estimateRgb(data,width,height,options={}){
 const palette=[],explicitColors=[],add=(c,explicit=false)=>{if(!c||(explicit?c.every(v=>v===255):white(c)))return;const exact=explicitColors.some(p=>dist(p,c)===0),differentExplicit=explicitColors.some(p=>dist(p,c)>0&&dist(p,c)<48);if(!exact&&((explicit&&differentExplicit)||!palette.some(p=>dist(p,c)<48)))palette.push(c);if(explicit&&!exact)explicitColors.push(c);};
 const background=rgb(options.background),text=rgb(options.textColor),recolor=rgb(options.recolor);
 add(background,true);let stable=0,visible=0,visibleNonWhite=0,bins=new Map(),unresolvedColors=[];
 if(data&&data.length===width*height*4){
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const i=(y*width+x)*4;if(data[i+3]<220)continue;visible++;
   if(whiteAt(data,i))continue;visibleNonWhite++;const r=data[i],g=data[i+1],bl=data[i+2];
   let same=0,neighbors=0;
   for(let n=0;n<4;n++){const nx=x+(n===0?-1:n===1?1:0),ny=y+(n===2?-1:n===3?1:0);if(nx<0||ny<0||nx>=width||ny>=height)continue;neighbors++;const j=(ny*width+nx)*4;if(data[j+3]>=220&&cmp3(r-data[j],g-data[j+1],bl-data[j+2],25)<0)same++;}
   // Reject transition pixels rather than treating every anti-aliased shade as ink.
   if(neighbors&&same<Math.min(3,neighbors)){if(Math.max(r,g,bl)-Math.min(r,g,bl)>24)unresolvedColors.push([r,g,bl]);continue;}stable++;
   // Kova anahtarı sayısal (24'lük basamaklar 0–10); Map ekleme sırası metin anahtarla aynıdır.
   const key=(Math.floor(r/24)*16+Math.floor(g/24))*16+Math.floor(bl/24);let b=bins.get(key);if(!b){b={n:0,sum:[0,0,0]};bins.set(key,b);}b.n++;b.sum[0]+=r;b.sum[1]+=g;b.sum[2]+=bl;
  }
 }
 let unexplained=0,clusters=[];
 if(recolor){if(visible)add(recolor,true);}else{
  for(const b of [...bins.values()].sort((a,b)=>b.n-a.n)){
   const c=b.sum.map(v=>v/b.n),found=clusters.find(k=>dist(k.color,c)<48);
   if(found){found.n+=b.n;continue;}
   if(b.n<Math.max(4,stable*.001)){unexplained+=b.n;continue;}
   clusters.push({color:c,n:b.n});
  }
  for(const c of clusters)add(c.color);
 }
 add(text,true);
 const dominantCoverage=stable?[...bins.values()].sort((a,b)=>b.n-a.n).slice(0,12).reduce((n,b)=>n+b.n,0)/stable:1;
 const anchors=palette.concat([[255,255,255]]);
 const blend=c=>{for(let i=0;i<anchors.length;i++)for(let j=i+1;j<anchors.length;j++){const a=anchors[i],b=anchors[j],v=b.map((n,k)=>n-a[k]),den=v.reduce((n,x)=>n+x*x,0);if(!den)continue;const t=Math.max(0,Math.min(1,v.reduce((n,x,k)=>n+x*(c[k]-a[k]),0)/den));if(dist(c,a.map((n,k)=>n+t*v[k]))<22)return true;}return false;};
 const unresolved=unresolvedColors.filter(c=>!palette.some(p=>dist(p,c)<60)&&!blend(c)).length;
 const opacityRamp=hasContinuousRamp(data,width,height,true);
 const ramp=opacityRamp||(!recolor&&(hasContinuousRamp(data,width,height)||(options.nativeArtwork===true&&hasToneChain(data,width,height))));
 let uncertain=ramp||palette.length>6||(!recolor&&unresolved>Math.max(8,visible*.002))||palette.some(c=>Math.min(...c)>210&&Math.max(...c)-Math.min(...c)<18)||(!recolor&&dominantCoverage<.88)||(!recolor&&stable>0&&unexplained/stable>.06)||(!recolor&&visibleNonWhite>20&&stable===0);
 if(!ramp&&options.acceptedArtwork===true&&!recolor&&data&&data.length===width*height*4){
  const neutral=!text&&(!background||white(background))?neutralSingleInk(data,width,height,clusters):null;
  if(neutral)return {contentEvidence:{content:'flat-colors',basis:'neutral-single-ink-tints',physicalInksConfirmed:false},count:1,visibleNonWhite,colors:[hex(neutral.ink)],uncertain:false,method:'accepted-artwork-neutral-single-ink',evidence:neutral.evidence,reason:'Tek renkli çizimin ince çizgilerindeki gri tonlar aynı mürekkebin kenar tonlarıdır; yaklaşık klişe hesabı, baskı ayrımı garantisi değildir.'};
  const resolved=(uncertain?artworkCorePalette(data,width,height,clusters):null)||artworkCorePalette(data,width,height,clusters,2,true)||artworkCorePalette(data,width,height,clusters,1,false,true);
  // Cleanup cannot turn an already-certain over-limit palette into a payable
  // in-limit count. Proximity alone cannot distinguish a real fourth thin ink.
  if(resolved&&((!uncertain&&palette.length>3&&resolved.colors.length<=3)||hasDetachedColorRun(data,width,height,resolved.colors)))uncertain=true;
  else if(resolved){const result=estimate(null,0,0,{background:options.background,textColor:options.textColor});
   const inks=resolved.colors.slice();for(const color of result.colors){const c=rgb(color);if(!inks.some(p=>dist(p,c)<48))inks.push(c);}
   // Explicit colours stay distinct from one another, including very close RGB.
   const explicit=[background,text].filter(c=>c&&!c.every(v=>v===255));if(explicit.length===2&&dist(explicit[0],explicit[1])>0&&dist(explicit[0],explicit[1])<48&&inks.filter(p=>explicit.some(c=>dist(p,c)<48)).length<2)inks.push(explicit[1]);
   if(inks.length<=6)return {contentEvidence:{content:'flat-colors',basis:'accepted-artwork-core-palette',physicalInksConfirmed:false},count:inks.length,visibleNonWhite,colors:inks.map(hex),uncertain:false,method:'accepted-artwork-core-palette',evidence:resolved.evidence,reason:'Ayrıştırılmış görseldeki renk çekirdeklerinden yaklaşık klişe hesabı; baskı ayrımı garantisi değildir.'};
  }
 }
 return{contentEvidence:{content:ramp?'continuous-gradient':data&&options.acceptedArtwork===true&&!uncertain?'flat-colors':'unknown',basis:opacityRamp?'continuous-artwork-opacity-ramp':ramp?'continuous-artwork-rgb-ramp':'rgb-palette-estimate',physicalInksConfirmed:false},count:palette.length,visibleNonWhite,colors:palette.map(hex),uncertain,reason:uncertain?'Renk ayrımı bu görselde güvenilir değil; teknik kontrol gerekli.':'Yaklaşık baskı rengi sayısı; teknik kontrolde kesinleşir.'};
}
// Acceptance proves which artwork to preview, not photographic ink separations.
// Keep every measured RGB cluster for diagnostics; never clamp or merge it into
// an invented physical palette merely because illumination may explain shades.
function estimate(data,width,height,options={}){
 const result=estimateRgb(data,width,height,options);
 if(options.photoDerived!==true||options.recolor)return result;
 return {...result,uncertain:true,physicalInkCount:null,rgbClusterCount:result.count,
  contentEvidence:{content:'unknown',basis:'photographic-artwork-rgb-clusters',physicalInksConfirmed:false},
  reason:'Fotoğraftaki ışık ve gölge tonları ayrı baskı rengi olarak doğrulanamaz; gerçek renk ayrımı teknik inceleme gerektirir.'};
}
// Tram (yarım ton): baskıda bir mürekkebin noktalı basımı, gözde o rengin beyaza açılmış tonudur. Paletteki bir renk
// başka bir palet renginin (ya da renkli zeminin) beyazla birebir karışımıysa (kanal başına en çok 4 birim sapma,
// %8–%92 arası) ayrı mürekkep değil o mürekkebin tramıdır; sayıdan düşülür. Kendisi başka rengin tramı olan renk
// taban olamaz. Belirsiz tahmine dokunulmaz. Yalnız belirgin renkli mürekkebin tramı: siyahın yanındaki gri ayrı
// baskı rengi sayılmaya devam eder (mevcut fiyat kuralı).
function tramTints(estimate,ground){
 if(!estimate||estimate.uncertain||!Array.isArray(estimate.colors)||!estimate.colors.length)return estimate;
 const cols=estimate.colors.map(rgb),g=rgb(ground);if(cols.some(c=>!c))return estimate;
 const bases=cols.concat(g&&!white(g)?[g]:[]),tint=(c,b)=>{if(Math.max(...b)-Math.min(...b)<60)return false;const den=b.reduce((s,v)=>s+(255-v)*(255-v),0);if(den<1600)return false;
  const a=b.reduce((s,v,i)=>s+(255-v)*(255-c[i]),0)/den;return a>=0.08&&a<=0.92&&c.every((v,i)=>Math.abs(v-(255-a*(255-b[i])))<=4);};
 const tram=new Set();cols.forEach((c,i)=>{if(bases.some((b,j)=>j!==i&&!(j<cols.length&&tram.has(j))&&tint(c,b)))tram.add(i);});
 if(!tram.size)return estimate;
 const colors=estimate.colors.filter((c,i)=>!tram.has(i)),tints=estimate.colors.filter((c,i)=>tram.has(i));
 return {...estimate,colors,count:Number.isInteger(estimate.count)?estimate.count-(estimate.colors.length-colors.length):estimate.count,tramTints:tints};
}
const api={estimate,tramTints};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PrintInks=api;
})(typeof globalThis!=='undefined'?globalThis:this);
