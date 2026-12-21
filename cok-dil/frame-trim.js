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
