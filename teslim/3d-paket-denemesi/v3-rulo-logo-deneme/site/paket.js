// Rulo paket: gercek on ve arka fotograf, siluetten olculen govdeyle uc boyut
import * as T from './js/three.module.min.js';
const $=i=>document.getElementById(i), sahne=$('sahne'), EN=1.7, BO=EN*782/2184, KAL=.21;
const RENK=[['Beyaz','#ffffff'],['Siyah','#1b1b1d'],['Bordo','#7d1730'],['Lacivert','#16264f'],['Zümrüt','#0c5a45'],['Altın','#d9b36a']];
$('renkler').innerHTML=RENK.map(([a,r],i)=>`<label title="${a}"><input type="radio" name="renk" id="renk${i}" value="${r}" aria-label="${a}"${i?'':' checked'}><i style="background:${r}"></i></label>`).join('');
const durum={logo:null,ad:'',renk:'#ffffff'}, azalt=matchMedia('(prefers-reduced-motion:reduce)').matches;
const resim=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(new Error(s));i.src=s});

const ciz=new T.WebGLRenderer({antialias:true,alpha:true});
ciz.setPixelRatio(Math.min(devicePixelRatio,2)); ciz.shadowMap.enabled=true; ciz.shadowMap.type=T.PCFSoftShadowMap;
ciz.toneMapping=T.NeutralToneMapping; ciz.toneMappingExposure=1;
const S=new T.Scene, kam=new T.PerspectiveCamera(26,1,.1,30);

// yansima ortami: pencere gibi iki uzun isik, kiremit zemin
{const E=new T.Scene, k=(w,h,x,y,z,c,g)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(g),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
E.add(new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:0xa59c96,side:1})));
k(9,1.2,-1,6,-6,'#fff',6);k(3,7,-8,4,2,'#fff6ea',4);k(2,6,8,3,1,'#fff',2);k(40,40,0,-4,0,'#7a3a28',.8);
const P=new T.PMREMGenerator(ciz);S.environment=P.fromScene(E,.03).texture;S.environmentIntensity=.95}
const gun=new T.DirectionalLight('#ffffff',2.5);gun.position.set(-2.6,4.2,1.2);gun.castShadow=true;gun.shadow.mapSize.set(2048,2048);
Object.assign(gun.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:1,far:9});gun.shadow.radius=7;gun.shadow.normalBias=.012;S.add(gun);

// zemin: paketin degdigi yerde koyulasan golge
const yer=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShadowMaterial({color:'#2a0d05',opacity:.5}));yer.rotation.x=-Math.PI/2;yer.receiveShadow=true;S.add(yer);
const gc=document.createElement('canvas');gc.width=512;gc.height=256;{const c=gc.getContext('2d');c.filter='blur(22px)';c.fillStyle='rgba(30,8,2,.85)';c.fillRect(84,78,344,100)}
const temas=new T.Mesh(new T.PlaneGeometry(EN*1.3,BO*1.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,depthWrite:false,dithering:true}));temas.rotation.x=-Math.PI/2;temas.position.y=.002;S.add(temas);

const donme=new T.Group, paket=new T.Group;donme.add(paket);S.add(donme);
const tuval=()=>{const c=document.createElement('canvas');c.width=2048;c.height=734;return c};
const onT=tuval(), arkaT=tuval(), D={};let onDoku,arkaDoku;

function yuz(G,yon,mat){
  const ny=48,nx=G.length-1,p=[],uv=[],ix=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx,k=(1-Math.cos(j/ny*Math.PI))/2,b=G[i].ust+(G[i].alt-G[i].ust)*k,h=Math.pow(1-Math.pow(Math.abs(2*k-1),3.2),.55)*G[i].z;
    p.push((a-.5)*EN,yon*(KAL*.5*h+.0016*Math.min(1,20*k*(1-k))),(b-.5)*BO);uv.push(a,yon>0?1-b:b)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i,l=k+nx+1;yon>0?ix.push(k,l,k+1,k+1,l,l+1):ix.push(k,k+1,l,k+1,l+1,l)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}

const parlak=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
function zemin(c,bos){const x=c.getContext('2d');x.globalCompositeOperation='source-over';x.drawImage(bos,0,0,2048,734);
  if(durum.renk!=='#ffffff'){x.globalCompositeOperation='multiply';x.fillStyle=durum.renk;x.fillRect(0,0,2048,734);
    x.globalCompositeOperation='screen';x.globalAlpha=.10;x.drawImage(bos,0,0,2048,734);x.globalAlpha=1}
  x.globalCompositeOperation='source-over';return x}
function boya(){
  const kendi=durum.logo||durum.ad, asil=!kendi&&durum.renk==='#ffffff';
  const x=zemin(onT,asil?D.onBaskili:D.onBos);zemin(arkaT,asil?D.arkaBaskili:D.arkaBos);
  if(!asil){
    const b=document.createElement('canvas');b.width=2048;b.height=734;const y=b.getContext('2d');
    if(durum.logo){const l=durum.logo,k=Math.min(1120/l.width,370/l.height);y.drawImage(l,1010-l.width*k/2,368-l.height*k/2,l.width*k,l.height*k)}
    else{const m=durum.ad||'Logonuz';y.fillStyle=parlak(durum.renk)>.55?'#161616':'#fff';y.textAlign='center';y.textBaseline='middle';let s=210;do{y.font=`600 ${s}px Blinker,sans-serif`;s-=6}while(y.measureText(m).width>1240&&s>50);y.fillText(m,1010,372)}
    // baski, filmin kirisigini ve isigini alir
    const g=document.createElement('canvas');g.width=2048;g.height=734;const z=g.getContext('2d');z.filter='brightness(1.16)';z.drawImage(D.onBos,0,0,2048,734);z.filter='none';z.globalCompositeOperation='multiply';z.drawImage(b,0,0);z.globalCompositeOperation='destination-in';z.drawImage(b,0,0);
    if(durum.renk==='#ffffff')x.globalCompositeOperation='multiply';x.drawImage(g,0,0);x.globalCompositeOperation='source-over'}
  onDoku.needsUpdate=arkaDoku.needsUpdate=true;
  $('durum').textContent=asil?'Şu an gerçek bir müşteri paketi görüyorsunuz: Ayasofya Hürrem Sultan Hamamı.':kendi?'Önizlemedir. Baskıdan önce tasarımı birlikte netleştiririz.':'Logonuzu yükleyin ya da adınızı yazın.';
  $('wa').href='https://wa.me/905425699869?text='+encodeURIComponent(kendi||!asil?`Merhaba, rulo paket önizlemenizi denedim${durum.ad?` (${durum.ad})`:''}. Logomu gönderiyorum, bilgi alabilir miyim?`:'Merhaba, 25×30 rulo ıslak havlu için bilgi alabilir miyim?');
  iste()}

// beyaz fonlu logo: kenardan iceri dogru beyazi sil (logonun icindeki beyaz kalir)
function logoHazirla(im){
  const k=Math.min(1,1100/Math.max(im.naturalWidth||1100,im.naturalHeight||1100)),c=document.createElement('canvas');c.width=Math.max(1,Math.round((im.naturalWidth||1100)*k));c.height=Math.max(1,Math.round((im.naturalHeight||1100)*k));
  const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);const W=c.width,H=c.height,d=x.getImageData(0,0,W,H),p=d.data,ak=i=>p[i*4+3]>8&&Math.min(p[i*4],p[i*4+1],p[i*4+2])>232;
  const kose=[0,W-1,(H-1)*W,H*W-1];
  if(kose.filter(ak).length>=3){const q=[],g=new Uint8Array(W*H),it=i=>{if(!g[i]&&ak(i)){g[i]=1;q.push(i)}};
    for(let i=0;i<W;i++){it(i);it((H-1)*W+i)}for(let j=0;j<H;j++){it(j*W);it(j*W+W-1)}
    while(q.length){const i=q.pop(),a=i%W;if(a)it(i-1);if(a<W-1)it(i+1);if(i>=W)it(i-W);if(i<W*(H-1))it(i+W)}
    for(let i=0;i<W*H;i++)if(g[i])p[i*4+3]=0;else if((i%W&&g[i-1])||(i%W<W-1&&g[i+1])||g[i-W]||g[i+W])p[i*4+3]*=.45}
  let a=W,b=H,e=0,f=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(p[(j*W+i)*4+3]>12){a=Math.min(a,i);e=Math.max(e,i);b=Math.min(b,j);f=Math.max(f,j)}
  if(e<=a||f<=b)return null;x.putImageData(d,0,0);const o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;o.getContext('2d').drawImage(c,-a,-b);return o}

// dondurme: paket masada doner, kamera alcalip yukselir
let aci=-.32,hedef=-.32,eg=1,hEg=1,cev=0,hCev=0,hiz=0,tut=null,oynadi=false,bekleyen=0;
function iste(){if(!bekleyen)bekleyen=requestAnimationFrame(kare)}
let son=0;
function kare(t){bekleyen=0;const dt=Math.min(.05,(t-son)/1000||.016);son=t;
  if(!tut){hedef+=hiz*dt;hiz*=Math.exp(-dt*3)}
  const y=1-Math.exp(-dt*(azalt?60:11));aci+=(hedef-aci)*y;eg+=(hEg-eg)*y;
  const u=Math.sign(hCev-cev)*Math.min(Math.abs(hCev-cev),dt*(azalt?99:1.25));cev+=u;const f=cev-Math.floor(cev),s=f*f*(3-2*f),z=Math.sin(s*Math.PI);
  donme.rotation.y=aci;paket.rotation.x=(Math.floor(cev)+s)*Math.PI;paket.position.y=KAL*.5+.001+z*BO*.72;
  temas.rotation.z=aci;temas.material.opacity=1-.85*z;
  const o=sahne.clientWidth/sahne.clientHeight,r=Math.max(1.16/Math.tan(13*Math.PI/180)/o*.86,3.1);
  kam.position.set(0,Math.sin(eg)*r,Math.cos(eg)*r);kam.lookAt(0,.05,0);ciz.render(S,kam);
  if(Math.abs(hedef-aci)>.0005||Math.abs(hEg-eg)>.0005||Math.abs(hiz)>.01||cev!==hCev)iste()}
function boyut(){const w=sahne.clientWidth,h=sahne.clientHeight;if(!w||!h)return;ciz.setSize(w,h,false);kam.aspect=w/h;kam.updateProjectionMatrix();iste()}
const ipucuSil=()=>{if(!oynadi){oynadi=true;$('ipucu').style.opacity=0}};
sahne.addEventListener('pointerdown',e=>{tut={x:e.clientX,y:e.clientY,t:e.timeStamp};hiz=0;sahne.setPointerCapture(e.pointerId)});
sahne.addEventListener('pointermove',e=>{if(!tut)return;const dx=e.clientX-tut.x,dy=e.clientY-tut.y,d=Math.max(8,e.timeStamp-tut.t),g=5.2/sahne.clientWidth;hedef+=dx*g;hiz=.7*hiz+.3*dx*g/d*1000;hEg=Math.min(1.45,Math.max(.34,hEg+dy*.006));tut={x:e.clientX,y:e.clientY,t:e.timeStamp};if(Math.abs(dx)>1)ipucuSil();iste()});
for(const o of['pointerup','pointercancel'])sahne.addEventListener(o,()=>{tut=null;if(azalt)hiz=0;iste()});
sahne.addEventListener('keydown',e=>{const k={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(!k)return;e.preventDefault();hedef+=k[0];hEg=Math.min(1.45,Math.max(.34,hEg+k[1]));iste()});
const one=()=>{if(hCev%2){hCev++;$('cevir').textContent='Arkasını çevir'}};
$('cevir').onclick=()=>{hCev++;$('cevir').textContent=hCev%2?'Önünü çevir':'Arkasını çevir';ipucuSil();iste()};
$('ayar').onsubmit=e=>e.preventDefault();
$('ad').oninput=e=>{durum.ad=e.target.value.trim();if(durum.ad){durum.logo=null;$('dosyaYazi').textContent='Logo yükle';$('logo').value=''}one();boya()};
$('renkler').onchange=e=>{durum.renk=e.target.value;boya()};
$('logo').onchange=async e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);
  try{const l=logoHazirla(await resim(u));if(!l)throw 0;durum.logo=l;durum.ad='';$('ad').value='';$('dosyaYazi').textContent='Logoyu değiştir';one();boya()}
  catch{$('durum').textContent='Bu dosya açılamadı. Logonuzun PNG ya da JPG hâlini deneyin.'}finally{URL.revokeObjectURL(u)}};

try{
  const [a,b,c,d,n1,n2,al,Z]=await Promise.all([...['on_baskili.jpg','on_bos.jpg','arka_baskili.jpg','arka_bos.jpg','on_normal.jpg','arka_normal.jpg','alfa.png'].map(f=>resim('img/'+f)),fetch('govde.json').then(r=>r.json()),document.fonts.load('600 40px Blinker')]);
  Object.assign(D,{onBaskili:a,onBos:b,arkaBaskili:c,arkaBos:d});
  const doku=(i,renk)=>{const t=new T.Texture(i);if(renk)t.colorSpace=T.SRGBColorSpace;t.anisotropy=ciz.capabilities.getMaxAnisotropy();t.needsUpdate=true;return t};
  onDoku=doku(onT,1);arkaDoku=doku(arkaT,1);
  const mal=(m,n,alfa)=>{const q=new T.MeshPhysicalMaterial({map:m,normalMap:doku(n),alphaMap:alfa,alphaTest:.5,roughness:.4,metalness:0,clearcoat:.3,clearcoatRoughness:.2,normalScale:new T.Vector2(1,1)});return q};
  const ters=tuval();{const x=ters.getContext('2d');x.translate(0,734);x.scale(1,-1);x.drawImage(al,0,0,2048,734)}
  paket.add(yuz(Z,1,mal(onDoku,n1,doku(al))),yuz(Z,-1,mal(arkaDoku,n2,doku(ters))));
  // golge de tirtikli kenari izlesin
  paket.children.forEach((m,i)=>m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaMap:m.material.alphaMap,alphaTest:.5}));
  $('bekle').remove();$('ipucu').hidden=false;sahne.append(ciz.domElement);
  const h=window.claude?.hot;h?.snapshot?.(()=>({ad:durum.ad,renk:durum.renk}));
  const ac=d=>{if(d?.ad){$('ad').value=durum.ad=d.ad}const r=RENK.findIndex(x=>x[1]===d?.renk);if(r>0){durum.renk=d.renk;$('renk'+r).checked=true}boya()};h?.ready?h.ready(ac):ac(h?.data);const ro=new ResizeObserver(boyut);ro.observe(sahne);boyut();
}catch(h){console.error(h);$('bekle').textContent='Üç boyutlu paket bu cihazda açılamadı.'}
