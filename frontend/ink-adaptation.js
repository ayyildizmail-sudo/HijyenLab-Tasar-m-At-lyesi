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
