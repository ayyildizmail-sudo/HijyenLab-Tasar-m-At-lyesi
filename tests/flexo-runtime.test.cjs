/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS regression/prototype for legacy browser modules. */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{createCanvas}=require('@napi-rs/canvas');
const PrintInks=require('../frontend/print-inks'),PrintPolicy=require('../frontend/print-policy'),CombinedInks=require('../frontend/combined-inks'),FlexoPolicy=require('../frontend/flexo-policy');
function ramp(){const c=createCanvas(256,64),g=c.getContext('2d'),d=g.createImageData(256,64);for(let y=0;y<64;y++)for(let x=0;x<256;x++)d.data.set([x,Math.round(x*.2),255-x,255],(y*256+x)*4);g.putImageData(d,0,0);return c;}
function blocks(colors){const c=createCanvas(240,80),g=c.getContext('2d');colors.forEach((v,i)=>{g.fillStyle=v;g.fillRect(i*240/colors.length,0,240/colors.length,80);});return c;}
function setup(image,extra={}){const nodes={},ctx={state:{logo:'accepted-original',bg:'#ffffff',text:'',...extra},logoImg:image,prepareLogo:()=>image,PrintInks,PrintPolicy,CombinedInks,FlexoPolicy,$:id=>nodes[id]||(nodes[id]={value:'',textContent:''}),document:{createElement:()=>createCanvas(1,1)},invalidateQuote(){},calculateRaw(){},refresh(){},calculate(){}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('frontend/print-inks-ui.js','utf8'),ctx);return{ctx,nodes};}
test('real native gradient evidence activates adaptation notice without rewriting artwork or pricing',()=>{const image=ramp(),before=Buffer.from(image.getContext('2d').getImageData(0,0,256,64).data),h=setup(image);assert.equal(h.ctx.state.productionCompatibility.adaptationRequired,true);assert.equal(h.ctx.state.productionCompatibility.content,'continuous-gradient');assert.equal(h.nodes.inks.value,'');assert.match(h.nodes.inkEstimateNote.textContent,/renk geçişi var/);assert.match(h.ctx.printPolicyError(),/Logonuzda renk geçişi var/);h.nodes.inks.value='3';assert.match(h.ctx.printPolicyError(),/Logonuzda renk geçişi var/);assert.deepEqual(Buffer.from(image.getContext('2d').getImageData(0,0,256,64).data),before);assert.equal(h.ctx.state.logo,'accepted-original');});
test('real extracted lighting ramp is uncertain but not asserted to be an artwork gradient',()=>{const h=setup(ramp(),{extractionApproximate:true});assert.equal(h.ctx.state.productionCompatibility.adaptationRequired,false);assert.equal(h.ctx.state.productionCompatibility.content,'unknown');assert.doesNotMatch(h.nodes.inkEstimateNote.textContent,/renk geçişi var/);assert.equal(h.nodes.inks.value,'');});
test('ordinary flat estimate keeps existing certainty and known-four contact stays intact',()=>{let h=setup(blocks(['#aa0000','#0000aa']));assert.equal(h.nodes.inks.value,'2');assert.equal(h.ctx.currentPrintPolicy().blocked,false);assert.equal(h.ctx.state.productionCompatibility.adaptationRequired,false);h=setup(blocks(['#dfdfdf','#a0a0a0','#606060','#101010']));assert.equal(h.nodes.inks.value,'4');assert.equal(h.ctx.currentPrintPolicy().blocked,true);h.nodes.inks.value='3';assert.equal(h.ctx.currentPrintPolicy().blocked,true);});
test('real calculate/quote/download handlers honor new production block even manual count',async()=>{const h=setup(ramp()),app=fs.readFileSync('frontend/app.js','utf8');h.nodes.inks.value='2';h.ctx.HijyenContentSafety=require('../frontend/content-safety.js');vm.runInContext(app.slice(app.indexOf('function contentSafetyAssessment('),app.indexOf('function isUnprinted(')),h.ctx);let invalidated=0;Object.assign(h.ctx,{isDeclaredQuote:()=>false,status(){},latest:{subtotal:123},invalidateQuote(){invalidated++;}});vm.runInContext(app.split('\n').find(l=>l.startsWith('function calculateRaw()')),h.ctx);h.ctx.calculateRaw();assert.equal(h.ctx.latest,null);assert.equal(h.nodes.review.disabled,true);assert.match(h.nodes.breakdown.textContent,/Logonuzda renk geçişi var/);vm.runInContext(app.slice(app.indexOf('async function renderQuote(){'),app.indexOf('\nfunction preparePhotoCutout')),h.ctx);await h.ctx.renderQuote();vm.runInContext(app.split('\n').find(l=>l.startsWith("$('downloadQuote').onclick=")),h.ctx);h.nodes.downloadQuote.onclick();assert.equal(invalidated,3);});
test('new modules are loaded before live print UI with no new adaptation screen',()=>{const html=fs.readFileSync('frontend/index.html','utf8');assert(html.indexOf('flexo-policy.js')<html.indexOf('print-inks-ui.js'));assert(html.indexOf('flexo-preview-adapter.js')<html.indexOf('print-inks-ui.js'));assert(!html.includes('id="flexoAdaptationScreen"'));});

test('vertical RGB and interior alpha gradients activate native production block without flattening alpha',()=>{for(const mode of ['vertical-rgb','horizontal-alpha','vertical-alpha']){const c=createCanvas(128,128),g=c.getContext('2d'),d=g.createImageData(128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++)d.data.set(mode==='vertical-rgb'?[40+y,10,20,255]:[0,60,150,mode==='horizontal-alpha'?1+x*2:1+y*2],(y*128+x)*4);g.putImageData(d,0,0);const before=Buffer.from(g.getImageData(0,0,128,128).data),h=setup(c);assert.equal(h.ctx.state.productionCompatibility.adaptationRequired,true,mode);assert.equal(h.nodes.inks.value,'',mode);assert.match(h.ctx.printPolicyError(),/Logonuzda renk geçişi var/);assert.equal(Buffer.compare(Buffer.from(g.getImageData(0,0,128,128).data),before),0);}});
test('thin transparent antialias boundary is not an interior opacity-gradient claim',()=>{const width=128,height=8,d=new Uint8ClampedArray(width*height*4);for(let x=0;x<width;x++)d.set([0,60,150,1+x*2],(4*width+x)*4);const r=PrintInks.estimate(d,width,height,{acceptedArtwork:true});assert.notEqual(r.contentEvidence.content,'continuous-gradient');});

test('renk geçişli logoda uyarı ön yüzde çıkar, onay kartı gizlenir; ertelenmez',()=>{
  const ui=fs.readFileSync('frontend/print-inks-ui.js','utf8'),css=fs.readFileSync('frontend/visibility-guard.css','utf8');
  const h=setup(ramp());h.ctx.state.extractionApprovalRequired=true;h.ctx.state.logo='accepted-original';
  assert.equal(h.ctx.deferUncertainPrintNotice(h.ctx.currentPrintPolicy()),false);
  assert.equal(h.ctx.deferUncertainPrintNotice({blocked:true,count:null}),true,'diğer belirsizliklerde onaydan önce uyarı yok');
  assert(ui.includes("classList?.toggle('hlGradientLogo',gradient)")&&css.includes('body.hlGradientLogo #extractionApproval'));
});
test('dike yakın çizginin yumuşak kenarı renk geçişi sayılmaz; dar gerçek geçiş sayılır',()=>{
  const content=paint=>{const w=192,h=192,c=createCanvas(w,h),g=c.getContext('2d'),d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)d.data.set([...paint(x,y),255],(y*w+x)*4);g.putImageData(d,0,0);return setup(c).ctx.state.productionCompatibility.content;};
  const Y=[255,215,0],R=[200,16,46],mix=t=>Y.map((v,k)=>Math.round(v+(R[k]-v)*Math.max(0,Math.min(1,t))));
  // Kenar 60 satırda bir piksel kayar: tek sütunda yumuşak, komşuları düz renk.
  for(const flip of [false,true])assert.notEqual(content((x,y)=>{const [a,b]=flip?[y,x]:[x,y];return a<40?R:mix(a-(95+b/60));}),'continuous-gradient');
  assert.equal(content((x,y)=>x>=94&&x<98?mix(y/191):R),'continuous-gradient','4 piksellik çizgide gerçek geçiş');
});
test('yavaş ve çapraz renk geçişi tanınır; düz renkler ve hafif gürültü geçiş sayılmaz',()=>{
  const content=(paint,extra)=>{const w=320,h=160,c=createCanvas(w,h),g=c.getContext('2d'),d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)d.data.set([...paint(x,y),255],(y*w+x)*4);g.putImageData(d,0,0);return setup(c,extra).ctx.state.productionCompatibility.content;};
  const mix=t=>[250,200,20].map((v,k)=>Math.round(v+([150,30,140][k]-v)*t)),W=[255,255,255];
  // 20 piksellik parçalar: hiçbir satırda ya da sütunda 32 piksellik kesintisiz geçiş yok.
  const pieces=(x,y)=>x%26<20&&y%26<20?mix((x+y)/480):W;
  assert.equal(content(pieces),'continuous-gradient');
  assert.notEqual(content(pieces,{extractionApproximate:true}),'continuous-gradient','fotoğraftan çıkarılan logoda ışık tonu geçiş sayılmaz');
  const noise=(x,y)=>((x*7+y*13)%5)-2,flat=[[200,16,46],[18,58,140],[255,215,0]];
  assert.notEqual(content((x,y)=>x%26<20&&y%26<20?flat[Math.floor(x/26)%3].map(v=>Math.max(0,Math.min(255,v+noise(x,y)))):W),'continuous-gradient');
});
test('küçükten büyütülmüş bulanık düz logo ton zinciri nedeniyle geçiş sayılmaz',()=>{
  const small=createCanvas(100,50),g=small.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,100,50);g.fillStyle='#0b5d3b';g.beginPath();g.arc(25,25,20,0,7);g.fill();g.fillStyle='#f2a900';g.fillRect(55,15,35,20);
  const big=createCanvas(400,200),b=big.getContext('2d');b.drawImage(small,0,0,400,200);const d=b.getImageData(0,0,400,200).data;
  assert.notEqual(PrintInks.estimate(d,400,200,{acceptedArtwork:true,nativeArtwork:true}).contentEvidence.content,'continuous-gradient');
});
