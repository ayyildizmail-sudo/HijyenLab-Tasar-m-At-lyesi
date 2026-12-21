// Madde 12: kenar şeridi kontrolü hızlandırıldı (medyan sayaçla, satırlar gerektiğinde). Beklenen sonuçlar
// hızlandırmadan önceki sürümle üretildi; kırpılan/kırpılmayan her durum aynı kalmalı.
const test=require('node:test'),assert=require('node:assert/strict'),FrameTrim=require('../frontend/frame-trim.js');
function img(w,h,bg,line,lw,sides,logo,noise){const d=new Uint8ClampedArray(w*h*4);let s=7;const rnd=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let c=bg;if(logo&&x>w*.3&&x<w*.7&&y>h*.35&&y<h*.65)c=[18,34,51];if((sides.includes('l')&&x>=1&&x<1+lw)||(sides.includes('r')&&x>=w-1-lw&&x<w-1)||(sides.includes('t')&&y>=1&&y<1+lw)||(sides.includes('b')&&y>=h-1-lw&&y<h-1))c=line;const i=(y*w+x)*4,n=noise?Math.round((rnd()-.5)*noise):0;d[i]=c[0]+n;d[i+1]=c[1]+n;d[i+2]=c[2]+n;d[i+3]=255;}return d;}
const CASES=[[[300,200,[200,16,46],[255,255,255],2,"t",1,0],{"left":0,"top":4,"right":0,"bottom":0,"width":300,"height":196,"method":"outer-frame-trim-v1"}],[[640,480,[255,255,255],[153,153,153],1,"lrtb",1,0],null],[[800,300,[10,61,145],[240,240,240],3,"r",0,0],{"left":0,"top":0,"right":5,"bottom":0,"width":795,"height":300,"method":"outer-frame-trim-v1"}],[[500,500,[255,212,0],[34,34,34],2,"lrtb",0,0],null],[[400,160,[43,43,43],[255,255,255],4,"l",1,0],{"left":6,"top":0,"right":0,"bottom":0,"width":394,"height":160,"method":"outer-frame-trim-v1"}],[[600,400,[255,255,255],[150,150,150],2,"lr",1,20],{"left":4,"top":0,"right":4,"bottom":0,"width":592,"height":400,"method":"outer-frame-trim-v1"}],[[600,400,[120,140,90],[20,20,20],2,"lrtb",0,160],null]];
test('kenar şeridi kararları hızlandırmadan önceki sürümle aynı',()=>{
 for(const [c,expected] of CASES)assert.deepEqual(FrameTrim.detect(img(...c),c[0],c[1]),expected,JSON.stringify(c));
});
test('düz olmayan (fotoğraf benzeri) kenarda kırpma yok',()=>{
 const w=900,h=700,d=new Uint8ClampedArray(w*h*4);let s=3;for(let i=0;i<d.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;d[i]=s&255;d[i+1]=(s>>8)&255;d[i+2]=(s>>16)&255;d[i+3]=255;}
 assert.equal(FrameTrim.detect(d,w,h),null);
});
