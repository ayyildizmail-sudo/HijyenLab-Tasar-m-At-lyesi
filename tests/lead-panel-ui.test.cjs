'use strict';
// DOM-contract tests only; this harness does not claim real-browser or live-service QA.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
class Element {
  constructor(tag) { this.tagName=tag;this.children=[];this.value='';this.textContent='';this.checked=false;this.disabled=false;this.hidden=false;this.listeners={};this.attrs={}; }
  append(...nodes) { for(const n of nodes){n.parent=this;this.children.push(n);} }
  before(n) { this.parent.children.splice(this.parent.children.indexOf(this),0,n);n.parent=this.parent; }
  replaceChildren(...nodes) { this.children=[];this.append(...nodes); }
  setAttribute(k,v) { this.attrs[k]=v; }
  getAttribute(k) { return this.attrs[k]; }
  addEventListener(k,fn) { (this.listeners[k]??=[]).push(fn); }
  fire(k,e={}) { for(const fn of this.listeners[k]||[])fn(e); }
  focus() { this.focused=true; }
  showModal() { this.open=true; }
  close() { this.open=false;this.fire('close'); }
  set innerHTML(value) { this.html=value;for(const m of value.matchAll(/<(\w+)\b[^>]*\bid="([^"]+)"[^>]*>/g)){const n=new Element(m[1]);n.id=m[2];this.append(n);} }
}
function find(root,id) { if(root.id===id)return root;for(const n of root.children){const found=find(n,id);if(found)return found;}return null; }
function fixture(admin=false) {
 const body=new Element('body'),main=new Element('main'),footer=new Element('footer');body.append(main);main.append(footer);
 const add=(id,parent=main)=>{const n=new Element('div');n.id=id;parent.append(n);return n;};
 if(admin) for(const id of ['adminApp','adminStatus','adminRefresh','adminStatusFilter','adminLoadMore','adminLeads'])add(id);
 else { add('summary');add('contactHelp'); }
 const doc={body,createElement:t=>new Element(t),getElementById:id=>find(body,id),querySelector:s=>s==='main'?main:s==='footer'?footer:null,listeners:{},addEventListener(k,fn){(this.listeners[k]??=[]).push(fn);}};
 return {doc,get:id=>doc.getElementById(id)};
}
const id='11111111-1111-4111-8111-111111111111';
function load(file,extras={}) { const sandbox={module:{exports:{}},ProductCatalog:require('../frontend/product-catalog.js'),AbortController,setTimeout,clearTimeout,queueMicrotask,crypto:{randomUUID:()=>id},MutationObserver:class{observe(){}},addEventListener(){},...extras};vm.runInNewContext(fs.readFileSync('frontend/'+file,'utf8'),sandbox);return {api:sandbox.module.exports,root:sandbox}; }
const ok=data=>({ok:true,json:async()=>data});
const bad=status=>({ok:false,status});
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const partial=()=>({kind:'contact_request',printMode:'printed',productId:null,quantity:null,fragrance:null,contact:{companyName:'',contactName:'Test kişi',phone:'05001234567',email:'',province:'',district:''},design:null});
const lead=()=>({id,kind:'contact_request',printMode:'printed',createdAt:1000,expiresAt:2000,status:'new',revision:0,productId:null,quantity:null,fragrance:null,contact:{companyName:'<script>test</script>',contactName:'Test kişi',phone:'05001234567'},design:null});

test('capabilities fail closed for absent, false, malformed, and unsupported consent versions',()=>{
 const {api}=load('visitor-requests.js');
 for(const value of [undefined,null,{}, {leadEnabled:'true'}, {leadEnabled:true,leadConsentVersion:'future'}])assert.equal(api.capabilities(value).leadEnabled,false);
 assert.equal(api.capabilities({leadEnabled:true,leadConsentVersion:'lead-v1'}).leadEnabled,true);
 // Madde 18c: ziyaret adımı sayımı kaldırıldı; yetenek nesnesinde ölçüm alanı yok.
 assert.deepEqual(Object.keys(api.capabilities({leadEnabled:true,leadConsentVersion:'lead-v1',analyticsEnabled:true,analyticsConsentVersion:'analytics-v1'})),['leadEnabled']);assert.equal('createAnalytics' in api,false);
 const f=fixture();api.mount(f.doc,api.capabilities(null));assert.equal(f.get('requestContact'),null);
});
test('lead form is explicit, partial unknowns stay null, retry reuses id, edits revoke consent, pending close/repeat is blocked',async()=>{
 const f=fixture(),sent=[];let response,context=partial();const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,fetch:async(path,opts)=>{sent.push(JSON.parse(opts.body));return new Promise(resolve=>{response=resolve;});}});
 api.mount(f.doc,{leadEnabled:true});api.mount(f.doc,{leadEnabled:true});
 f.get('requestContact').onclick();assert.equal(f.get('requestConsent').checked,false);assert.equal(f.get('requestSend').disabled,true);assert.match(f.get('requestPreview').textContent,/Adet: Belirtilmedi/);
 await f.get('requestSend').onclick();assert.equal(sent.length,0);
 f.get('requestConsent').checked=true;f.get('requestConsent').onchange();const pending=f.get('requestSend').onclick();await f.get('requestSend').onclick();assert.equal(sent.length,1);assert.equal(sent[0].quantity,null);assert.equal(sent[0].productId,null);assert.equal(sent[0].fragrance,null);
 assert.equal(f.get('requestCancel').disabled,true);let prevented=false;f.get('visitorRequestDialog').fire('cancel',{preventDefault(){prevented=true;}});assert.equal(prevented,true);
 response(bad(503));await pending;assert.equal(f.get('requestSend').disabled,false);assert.match(f.get('requestStatus').textContent,/doğrulanamadı/);
 const retry=f.get('requestSend').onclick();assert.equal(sent[1].requestId,sent[0].requestId);response(ok({accepted:true,requestId:id}));await retry;assert.match(f.get('requestStatus').textContent,/kaydedildi/);assert.equal(f.get('requestSend').disabled,true);
 f.get('requestName').value='Yeni kişi';f.get('requestName').oninput();assert.equal(f.get('requestConsent').checked,false);assert.equal(f.get('requestSend').disabled,true);
 assert.match(f.get('visitorRequestDialog').html,/Görsel dosyanız ve JPG teklif gönderilmez/);
});
test('lead form refuses changed delivery/design and does not infer success from unverified replies',async()=>{
 const f=fixture();let context=partial(),calls=0;const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,fetch:async()=>{calls++;return ok({accepted:true,requestId:'wrong'});}});
 api.mount(f.doc,{leadEnabled:true});f.get('requestContact').onclick();f.get('requestConsent').checked=true;
 context={...context,contact:{...context.contact,province:'İstanbul'}};await f.get('requestSend').onclick();assert.equal(calls,0);assert.match(f.get('requestStatus').textContent,/değişti/);
 f.get('requestCancel').onclick();f.get('requestContact').onclick();f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.equal(calls,1);assert.match(f.get('requestStatus').textContent,/doğrulanamadı/);
 assert.match(api.requestError(null),/adını/);assert.match(api.requestError({...partial(),contact:{...partial().contact,phone:'a05001234567'}}),/Geçerli/);
});
test('owner UI renders empty/zero truthfully and purges private rows on auth loss',async()=>{
 const f=fixture(true);let deny=false;const {api}=load('admin-panel.js',{fetch:async(path)=>deny?bad(403):ok({items:[],nextOffset:null})});
 const panel=api.mount(f.doc);await tick();assert.match(f.get('adminLeads').children[0].textContent,/henüz talep yok/);assert.equal(f.get('adminLoadMore').hidden,true);
 deny=true;await panel.load();assert.equal(f.get('adminLeads').children.length,0);assert.match(f.get('adminStatus').textContent,/yetkiniz/);
});
test('owner status is revision checked, uses /status, never optimistic, handles conflicts, deduplicates pages',async()=>{
 const f=fixture(true),calls=[];let resolvePatch,offset=0;const row=lead();const {api}=load('admin-panel.js',{fetch:async(path,opts)=>{calls.push({path,opts});if(opts.method==='PATCH')return new Promise(resolve=>{resolvePatch=resolve;});return ok({items:[{...row}],nextOffset:offset++===0?25:null});}});
 const panel=api.mount(f.doc);await tick();let article=f.get('adminLeads').children[0];assert.equal(article.children[0].children[0].textContent,'<script>test</script>');
 let actions=article.children.at(-1),select=actions.children[0].children[1],save=actions.children[1],feedback=actions.children[2];select.value='contacted';const pending=save.onclick();assert.equal(article.children[0].children[1].textContent,'Yeni');await save.onclick();assert.equal(calls.filter(c=>c.opts.method==='PATCH').length,1);assert.equal(calls.at(-1).path,`/api/admin/leads/${id}/status`);assert.equal(JSON.parse(calls.at(-1).opts.body).revision,0);
 resolvePatch(bad(409));await pending;assert.equal(select.value,'new');assert.match(feedback.textContent,/başka bir işlemde/);assert.equal(article.children[0].children[1].textContent,'Yeni');
 select.value='contacted';const next=save.onclick();resolvePatch(ok({updated:true,id,status:'contacted',revision:1}));await next;assert.equal(article.children[0].children[1].textContent,'İletişime geçildi');assert.match(feedback.textContent,/e-posta gönderilmedi/);
 await panel.load(true);assert.equal(f.get('adminLeads').children.length,1);assert.equal(f.get('adminLoadMore').hidden,true);
});
test('owner load serializes requests and malformed/denied responses never display stale data',async()=>{
 const f=fixture(true);let resolveList,calls=0;const {api}=load('admin-panel.js',{fetch:async(path)=>{calls++;return new Promise(resolve=>{resolveList=resolve;});}});
 const panel=api.mount(f.doc);await panel.load();assert.equal(calls,1);resolveList(ok({items:[lead()],nextOffset:-1}));await tick();assert.equal(f.get('adminLeads').children.length,0);assert.match(f.get('adminStatus').textContent,/doğrulanamadı/);assert.equal(f.get('adminRefresh').disabled,false);
});
test('real application provider preserves unknown partials and reuses existing contact fields without images or price',()=>{
 const source=fs.readFileSync('frontend/app.js','utf8'),start=source.indexOf('globalThis.getHijyenLabLeadRequestContext=function'),end=source.indexOf('\n};\n',start)+3;
 const sandbox={isUnprinted:()=>false,UnprintedFlow:{validQuantity:(q,r)=>Number.isSafeInteger(q)&&q>=r.perCarton&&q%r.perCarton===0},productRules:()=>({perCarton:400}),state:{requestedQuantity:null,text:'',logo:null,photoLayout:null,bg:'#ffffff',font:'sans-serif'},rearContent:{},leadValues:()=>({customer:'İşletme',contact:'Yetkili',phone:'05001234567',province:'',district:''}),fragranceSnapshot:()=>null,currentProduct:()=>({id:'BM12'}),getHijyenLabSummaryHelpContext:()=>null};
 vm.runInNewContext(source.slice(start,end),sandbox);let p=sandbox.getHijyenLabLeadRequestContext('contact_request');
 assert.equal(p.quantity,null);assert.equal(p.fragrance,null);assert.equal(p.design,null);assert.equal(p.contact.contactName,'Yetkili');assert.equal(p.contact.email,'');assert.equal(sandbox.getHijyenLabLeadRequestContext('complete'),null);
 sandbox.state.logo='sensitive-image';sandbox.state.text='Displayed text';sandbox.state.recolorApplied=true;sandbox.state.color='#123456';sandbox.rearContent={extra:'Rear text',qrEnabled:false};p=sandbox.getHijyenLabLeadRequestContext('contact_request');
 assert.equal(p.design.frontText,'Displayed text');assert(!JSON.stringify(p).includes('sensitive-image'));assert(!('price' in p));assert.equal(p.quantity,null);
 sandbox.getHijyenLabSummaryHelpContext=()=>({quantity:5200});sandbox.fragranceSnapshot=()=>({id:'lemon'});p=sandbox.getHijyenLabLeadRequestContext('complete');assert.equal(p.quantity,5200);assert.equal(p.fragrance,'lemon');assert.equal(p.printMode,'printed');
 sandbox.isUnprinted=()=>true;sandbox.fragranceSnapshot=()=>({id:'flambau'});sandbox.getHijyenLabSummaryHelpContext=()=>({quantity:400});p=sandbox.getHijyenLabLeadRequestContext('complete');assert.equal(p.printMode,'unprinted');assert.equal(p.design,null);assert.equal(p.quantity,400);assert.equal(p.fragrance,'flambau');assert(!JSON.stringify(p).includes('Displayed text'));assert(!JSON.stringify(p).includes('Rear text'));
 sandbox.state.requestedQuantity=401;p=sandbox.getHijyenLabLeadRequestContext('contact_request');assert.equal(p.quantity,null);assert.equal(p.design,null);
});
test('owner unverified status response does not mutate local persisted badge',async()=>{
 const f=fixture(true);const {api}=load('admin-panel.js',{fetch:async(path,opts)=>ok(opts.method==='PATCH'?{updated:true,id,status:'closed',revision:0}:{items:[lead()],nextOffset:null})});
 api.mount(f.doc);await tick();const article=f.get('adminLeads').children[0],actions=article.children.at(-1),select=actions.children[0].children[1];select.value='closed';await actions.children[1].onclick();assert.equal(article.children[0].children[1].textContent,'Yeni');assert.equal(select.value,'new');assert.match(actions.children[2].textContent,/doğrulanamadı/);
});
test('unprinted request requires explicit mode and whole cartons, null design is valid, preview is exact',async()=>{
 const f=fixture(),sent=[];let context={...partial(),kind:'complete',printMode:'unprinted',productId:'BM545',quantity:625,fragrance:'flambau',contact:{...partial().contact,companyName:'Test işletme'}};
 const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,fetch:async(path,opts)=>{const p=JSON.parse(opts.body);sent.push(p);return ok({accepted:true,requestId:p.requestId});}});
 assert.equal(api.requestError(context),'');assert.match(api.requestError({...context,fragrance:'lemon'}),/Flambeau/);assert.match(api.requestError({...context,printMode:undefined}),/Baskılı veya baskısız/);assert.match(api.requestError({...context,quantity:626}),/tam koli/);assert.match(api.requestError({...context,design:{frontText:'stale'}}),/tasarım bilgisi gönderilmez/);
 for(const [productId,quantity] of [['BM12',400],['BM15',500],['BM545',625]])assert.equal(api.requestError({...context,productId,quantity}),'');
 assert.equal(api.requestError({...context,kind:'contact_request',productId:null,quantity:null,fragrance:null}),'');
 api.mount(f.doc,{leadEnabled:true});f.get('requestComplete').onclick();assert.match(f.get('requestPreview').textContent,/Baskı seçimi: Baskısız/);assert.match(f.get('requestPreview').textContent,/Baskısız; klişe uygulanmaz/);assert(!f.get('requestPreview').textContent.includes('Henüz yok'));
 f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.equal(sent[0].printMode,'unprinted');assert.equal(sent[0].design,null);assert.equal(sent[0].quantity,625);
 f.get('requestCancel').onclick();f.get('requestComplete').onclick();f.get('requestConsent').checked=true;context={...context,printMode:'printed'};await f.get('requestSend').onclick();assert.equal(sent.length,1);assert.match(f.get('requestStatus').textContent,/değişti/);
});
test('owner unprinted enquiry is labeled explicitly, not as absent design, and legacy mode stays unknown',async()=>{
 const f=fixture(true),row={...lead(),printMode:'unprinted',productId:'BM15',quantity:500,design:null};const {api}=load('admin-panel.js',{fetch:async(path)=>ok({items:[row,{...lead(),id:'legacy',printMode:undefined}],nextOffset:null})});
 api.mount(f.doc);await tick();const [article,legacy]=f.get('adminLeads').children;assert.equal(article.children[0].children[2].textContent,'Baskısız');assert(article.children.some(n=>n.textContent==='Baskısız; klişe uygulanmaz'));assert.equal(legacy.children[0].children[2].textContent,'Baskı seçimi belirtilmedi');
});
// Denetim Y1: aynı telefondan 24 saatte 3'ten fazla gelen talep panelde "Tekrar" rozetiyle görünür.
test('owner panel marks repeat leads with a Tekrar badge only when the server says so',async()=>{
 const f=fixture(true);const {api}=load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),isRepeat:true},{...lead(),id:'normal',isRepeat:false},{...lead(),id:'legacy'}],nextOffset:null})});
 api.mount(f.doc);await tick();const [repeat,normal,legacy]=f.get('adminLeads').children;const badges=a=>a.children[0].children.map(n=>n.textContent);
 assert(badges(repeat).includes('Tekrar'));assert(!badges(normal).includes('Tekrar'));assert(!badges(legacy).includes('Tekrar'));
});
// Denetim Y1: sunucu yoğunluk freni (429) dönerse müşteri açık bir mesaj ve WhatsApp ile devam bağlantısı görür.
test('rate-limited lead shows a clear busy message and a WhatsApp continue link built by the contact helper',async()=>{
 const f=fixture(),messages=[];let status=429;const context={...partial(),kind:'complete',printMode:'unprinted',productId:'BM545',quantity:625,fragrance:'flambau',contact:{...partial().contact,companyName:'Test işletme'}};
 const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,HijyenLabContactHelp:{messageLink:m=>{messages.push(m);return 'https://wa.me/905425699869?text='+encodeURIComponent(m);}},fetch:async(path,opts)=>{const p=JSON.parse(opts.body);return status===200?ok({accepted:true,requestId:p.requestId}):bad(status);}});
 api.mount(f.doc,{leadEnabled:true});f.get('requestComplete').onclick();assert.equal(f.get('requestWhatsApp').hidden,true);
 f.get('requestConsent').checked=true;await f.get('requestSend').onclick();
 assert.equal(f.get('requestStatus').textContent,api.BUSY_MESSAGE);assert.match(api.BUSY_MESSAGE,/WhatsApp/);assert.equal(f.get('requestWhatsApp').hidden,false);assert.match(f.get('requestWhatsApp').href,/^https:\/\/wa\.me\/905425699869\?text=/);
 assert.match(messages[0],/formdan gönderemedim/);assert.match(messages[0],/Adet: 625/);assert(!messages[0].includes('Test kişi'),'mesaja ad eklenmez');
 // Pencere yeniden açılınca bağlantı gizlenir; sunucu hatasında yeniden çıkar, kayıt başarılı olunca kaybolur.
 status=503;f.get('requestCancel').onclick();f.get('requestComplete').onclick();assert.equal(f.get('requestWhatsApp').hidden,true);f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.equal(f.get('requestWhatsApp').hidden,false);assert.match(messages[1],/Adet: 625/);assert.match(f.get('requestStatus').textContent,/doğrulanamadı/);assert.equal(f.get('requestSend').disabled,false);
 status=200;await f.get('requestSend').onclick();assert.equal(f.get('requestWhatsApp').hidden,true);assert.match(f.get('requestStatus').textContent,/kaydedildi/);
});
// Logo dosyası formla gitmez: baskılı talep kaydedilince müşteri logosunu WhatsApp'tan göndermeye çağrılır.
test('saved printed lead asks for the logo by WhatsApp; no such note without artwork of the customer',async()=>{
 const design={background:'#ffffff',frontInkColors:[],frontText:'',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:''},printed={...partial(),kind:'complete',printMode:'printed',productId:'BM12',quantity:10000,fragrance:'lemon',design,contact:{...partial().contact,companyName:'Test işletme'}};
 const run=async(context,extra={})=>{const f=fixture(),messages=[];const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,HijyenLabReorder:{code:()=>'HL-ABC234'},HijyenLabContactHelp:{messageLink:m=>{messages.push(m);return 'https://wa.me/1?text=x';}},fetch:async(path,opts)=>ok({accepted:true,requestId:JSON.parse(opts.body).requestId}),...extra});api.mount(f.doc,{leadEnabled:true});f.get('requestComplete').onclick();f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.match(f.get('requestStatus').textContent,/kaydedildi/);return {f,messages,api};};
 const {f,messages,api}=await run(printed);assert(f.get('requestStatus').textContent.endsWith('. '+api.LOGO_MESSAGE));assert.equal(f.get('requestWhatsApp').hidden,false);assert.equal(f.get('requestWhatsApp').textContent,'Logomu WhatsApp’tan gönder');
 assert.match(messages[0],/Logo dosyamı bu mesaja ekliyorum/);assert.match(messages[0],/Teklif kodu: HL-ABC234/);assert(!messages[0].includes('Test kişi'),'mesaja ad eklenmez');
 f.get('requestCompany').oninput();assert.equal(f.get('requestWhatsApp').hidden,true,'bilgi değişince eski talebin düğmesi kalkar');
 for(const [context,extra] of [[{...printed,printMode:'unprinted',design:null,productId:'BM545',quantity:625,fragrance:'flambau'}],[printed,{state:{textDesign:{style:'simple'}}}],[printed,{state:{logoDesign:{name:'X'}}}]]){const r=await run(context,extra);assert.equal(r.f.get('requestWhatsApp').hidden,true);assert(!r.f.get('requestStatus').textContent.includes('Logo dosyanız'));}
});
// Denetim Y2: yabancı dilde "Bana ulaşın" düğmesi yok (yurt dışı müşteri yalnız yurt dışı teklif formunu kullanır);
// Türkçede (ya da çok dil katmanı yokken) düğme eskisi gibi var.
test('contact-me button is hidden in a foreign market (also Turkish ?teslim=yurtdisi) and kept for Türkiye delivery',()=>{
 for(const [extras,expected] of [[{HLI18n:{foreign:true,abroad:true,lang:'en'}},false],[{HLI18n:{foreign:false,abroad:true,lang:'tr'}},false],[{HLI18n:{foreign:false,abroad:false,lang:'tr'}},true],[{},true]]){
  const f=fixture();const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>partial(),...extras});api.mount(f.doc,{leadEnabled:true});
  assert.equal(!!f.get('requestContact'),expected,JSON.stringify(extras));assert.ok(f.get('requestComplete'),'tam talep düğmesi etkilenmez');
 }
});
// Denetim Y3: özel kokulu Türkiye talebi tam talep olarak gönderilebilir; panelde "Özel koku" satırı görünür.
test('custom fragrance: provider sends a bounded customFragrance with 20,000+ units; dialog previews it; owner sees the row',async()=>{
 const source=fs.readFileSync('frontend/app.js','utf8'),start=source.indexOf('globalThis.getHijyenLabLeadRequestContext=function'),end=source.indexOf('\n};\n',start)+3;
 const sandbox={isUnprinted:()=>false,UnprintedFlow:{validQuantity:()=>false},productRules:()=>({}),state:{requestedQuantity:20000,text:'Marka',logo:'x',photoLayout:null,bg:'#ffffff',font:'sans-serif'},rearContent:{},leadValues:()=>({customer:'İşletme',contact:'Yetkili',phone:'05001234567',province:'',district:''}),fragranceSnapshot:()=>({id:'other',label:'Diğer: Lavanta',customName:'Lavanta'}),currentProduct:()=>({id:'BM12'}),Fragrance:{CUSTOM_MINIMUM:20000},getHijyenLabSummaryHelpContext:()=>({quantity:20000})};
 vm.runInNewContext(source.slice(start,end),sandbox);let p=sandbox.getHijyenLabLeadRequestContext('complete');
 assert.equal(p.kind,'complete');assert.equal(p.fragrance,null);assert.equal(p.customFragrance,'Lavanta');assert.equal(p.quantity,20000);
 sandbox.getHijyenLabSummaryHelpContext=()=>({quantity:19999});assert.equal(sandbox.getHijyenLabLeadRequestContext('complete'),null,'20.000 altı tam talep olmaz');
 sandbox.state.requestedQuantity=5200;p=sandbox.getHijyenLabLeadRequestContext('contact_request');assert.equal(p.customFragrance,'Lavanta');assert.equal(p.quantity,null,'kural dışı adet uydurulmaz');
 sandbox.fragranceSnapshot=()=>({id:'lemon'});sandbox.getHijyenLabSummaryHelpContext=()=>({quantity:5200});p=sandbox.getHijyenLabLeadRequestContext('complete');assert(!('customFragrance' in p),'standart kokuda alan yok');
 const f=fixture(),sent=[];const context={...partial(),kind:'complete',productId:'BM12',quantity:20000,fragrance:null,customFragrance:'Lavanta',design:{background:'#ffffff',frontInkColors:[],frontText:'Marka',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:''},contact:{...partial().contact,companyName:'Test işletme'}};
 const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,fetch:async(path,opts)=>{const b=JSON.parse(opts.body);sent.push(b);return ok({accepted:true,requestId:b.requestId});}});
 assert.equal(api.requestError(context),'');assert.match(api.requestError({...context,quantity:19999}),/20\.000/);assert.match(api.requestError({...context,fragrance:'lemon'}),/Özel koku/);assert.match(api.requestError({...context,customFragrance:'x'.repeat(61)}),/60/);
 api.mount(f.doc,{leadEnabled:true});assert.equal(f.get('requestComplete').disabled,false);f.get('requestComplete').onclick();assert.match(f.get('requestPreview').textContent,/Koku: Özel koku: Lavanta/);
 f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.equal(sent[0].customFragrance,'Lavanta');assert.equal(sent[0].fragrance,null);assert.match(f.get('requestStatus').textContent,/kaydedildi/);
 const g=fixture(true);const panel=load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),kind:'complete',productId:'BM12',quantity:20000,customFragrance:'Lavanta'},{...lead(),id:'plain'}],nextOffset:null})}).api;
 panel.mount(g.doc);await tick();const [withCustom,plain]=g.get('adminLeads').children;const rows=a=>{const dl=a.children.find(n=>n.tagName==='dl');return dl.children.map(n=>n.textContent);};
 const o=fixture(true);load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),kind:'complete',productId:'OSHIBORI',quantity:10000,customFragrance:'Nane'},{...lead(),id:'om',kind:'contact_request',productId:'OSHIBORI',quantity:9000,lang:'en',market:{lang:'en',country:'GB',cartons:36,customFragrance:'Mint'}}],nextOffset:null})}).api.mount(o.doc);await tick();
 const or=rows(o.get('adminLeads').children[0]),om=rows(o.get('adminLeads').children[1]);assert.equal(or[or.indexOf('Koku')+1],'Özel koku: Nane (en az 10.000 adet)','Oshibori özel koku 10.000');assert.equal(om[om.indexOf('Koku')+1],'Özel koku: Mint (en az 1 palet = 36 koli)');
 const F=require('../frontend/fragrance.js'),adminSource=fs.readFileSync(require('node:path').join(__dirname,'../frontend/admin-panel.js'),'utf8');assert.match(adminSource,new RegExp('minimum: '+F.CUSTOM_MINIMUM+', pallets: '+F.CUSTOM_PALLETS+', OSHIBORI: \\{ minimum: '+F.customMinimum('OSHIBORI')+', pallets: '+F.customPallets('OSHIBORI')+' \\}'),'panel özel koku kuralı fragrance.js ile aynı');
 assert.match(api.requestError({...context,productId:'OSHIBORI',quantity:9999})||'',/10\.000/);assert.equal(api.requestError({...context,productId:'OSHIBORI',quantity:10000}),'');
 const r=rows(withCustom);assert.equal(r[r.indexOf('Koku')+1],'Özel koku: Lavanta (en az 20.000 adet)','özel kokuda "Belirtilmedi" yazmaz');assert(!rows(plain).some(v=>/Özel koku/.test(v)));assert.equal(rows(plain)[rows(plain).indexOf('Koku')+1],'Belirtilmedi');
 const m=fixture(true);load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),kind:'contact_request',productId:'BM12',quantity:72000,lang:'de',market:{lang:'de',country:'DE',cartons:72,customFragrance:'Vanille'}}],nextOffset:null})}).api.mount(m.doc);await tick();
 const mr=rows(m.get('adminLeads').children[0]);assert.equal(mr[mr.indexOf('Koku')+1],'Özel koku: Vanille (en az 2 palet = 72 koli)');assert.equal(mr[mr.indexOf('Özel koku')+1],'Vanille');
});
// Denetim Y4: görselsiz fiyat (müşteri renk beyanı) akışından tam talep; panelde "Görsel yok · müşteri renk beyanı" rozeti.
test('declared quote: provider sends declared ground and ink count, dialog previews it, owner sees the badge',async()=>{
 const source=fs.readFileSync('frontend/app.js','utf8'),start=source.indexOf('globalThis.getHijyenLabLeadRequestContext=function'),end=source.indexOf('\n};\n',start)+3;
 const sandbox={isUnprinted:()=>false,isDeclaredQuote:()=>true,declarationIssue:()=>false,UnprintedFlow:{validQuantity:()=>false},productRules:()=>({}),state:{requestedQuantity:10000,text:'',logo:null,photoLayout:null,bg:'#ffffff',font:'sans-serif',declaration:{version:'declared-inks-v1',ground:'colored',count:2}},rearContent:{},leadValues:()=>({customer:'İşletme',contact:'Yetkili',phone:'05001234567',province:'İstanbul',district:''}),fragranceSnapshot:()=>({id:'lemon'}),currentProduct:()=>({id:'BM12'}),getHijyenLabSummaryHelpContext:()=>({quantity:10000})};
 vm.runInNewContext(source.slice(start,end),sandbox);let p=sandbox.getHijyenLabLeadRequestContext('complete');
 assert.deepEqual(JSON.parse(JSON.stringify(p.design)),{source:'declared',ground:'colored',inkCount:2});assert.equal(p.kind,'complete');assert.equal(p.quantity,10000);assert.equal(p.fragrance,'lemon');
 sandbox.declarationIssue=()=>true;assert.equal(sandbox.getHijyenLabLeadRequestContext('complete'),null,'geçersiz beyanla tam talep yok');
 sandbox.declarationIssue=()=>false;sandbox.isDeclaredQuote=()=>false;assert.equal(sandbox.getHijyenLabLeadRequestContext('complete'),null,'beyan yoksa ve görsel yoksa eskisi gibi pasif');
 const f=fixture(),sent=[];const context={...partial(),kind:'complete',productId:'BM12',quantity:10000,fragrance:'lemon',design:{source:'declared',ground:'colored',inkCount:2},contact:{...partial().contact,companyName:'Test işletme'}};
 const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>context,fetch:async(path,opts)=>{const b=JSON.parse(opts.body);sent.push(b);return ok({accepted:true,requestId:b.requestId});}});
 assert.equal(api.requestError(context),'');api.mount(f.doc,{leadEnabled:true});assert.equal(f.get('requestComplete').disabled,false);f.get('requestComplete').onclick();
 const preview=f.get('requestPreview').textContent;assert.match(preview,/Görsel yok · müşteri renk beyanı/);assert.match(preview,/Ambalaj zemini: Renkli/);assert.match(preview,/Toplam baskı rengi \(beyanınız\): 2/);
 f.get('requestConsent').checked=true;await f.get('requestSend').onclick();assert.deepEqual(sent[0].design,{source:'declared',ground:'colored',inkCount:2});
 const g=fixture(true);const panel=load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),kind:'complete',productId:'BM12',quantity:10000,fragrance:'lemon',design:{source:'declared',ground:'colored',inkCount:2}},{...lead(),id:'other'}],nextOffset:null})}).api;
 panel.mount(g.doc);await tick();const [dec,plain]=g.get('adminLeads').children;const badges=a=>a.children[0].children.map(n=>n.textContent);
 assert(badges(dec).includes('Görsel yok · müşteri renk beyanı'));assert(!badges(plain).includes('Görsel yok · müşteri renk beyanı'));
 const details=dec.children.find(n=>n.tagName==='details');const dl=details.children.find(n=>n.tagName==='dl').children.map(n=>n.textContent);assert.deepEqual(dl,['Ambalaj zemini','Renkli','Beyan edilen baskı rengi','2 renk']);
});
// Denetim Y5/Y6: zemin Pantone kodu ve uyarlanan logonun özgün renk sayısı panelin tasarım ayrıntısında görünür.
test('owner panel shows ground Pantone code and original ink count of an adapted logo',async()=>{
 const g=fixture(true),design={background:'#0032a0',frontInkColors:[],frontText:'',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:'',groundPantone:'286 C',originalInkCount:4};
 const panel=load('admin-panel.js',{fetch:async(path)=>ok({items:[{...lead(),kind:'complete',productId:'BM12',quantity:10000,fragrance:'lemon',design}],nextOffset:null})}).api;
 panel.mount(g.doc);await tick();const [row]=g.get('adminLeads').children;
 const dl=row.children.find(n=>n.tagName==='details').children.find(n=>n.tagName==='dl').children.map(n=>n.textContent);
 assert.equal(dl[dl.indexOf('Zemin Pantone kodu')+1],'286 C');assert.equal(dl[dl.indexOf('Özgün logo renk sayısı')+1],'4 renk (önizleme için uyarlandı)');
});
// Teklif kodu (0009): talep penceresi kodu ve ekrandaki ön teklif tutarını gönderir; görsel yok. Panel kodla arar ve kodu gösterir.
test('lead dialog sends quote code and on-screen quote total; owner panel searches by code and shows it',async()=>{
 const f=fixture(),sent=[];const context={...partial(),kind:'complete',productId:'BM12',quantity:10000,fragrance:'lemon',design:{source:'declared',ground:'white',inkCount:1},contact:{...partial().contact,companyName:'Test işletme'}};
 let code='HL-AB23CD';
 const {api}=load('visitor-requests.js',{HijyenLabReorder:{code:()=>code},getHijyenLabQuoteTotalSnapshot:()=>({totalKurus:1234567,plateIncluded:false}),getHijyenLabLeadRequestContext:()=>context,fetch:async(path,opts)=>{const b=JSON.parse(opts.body);sent.push(b);return ok({accepted:true,requestId:b.requestId});}});
 api.mount(f.doc,{leadEnabled:true});f.get('requestComplete').onclick();
 const preview=f.get('requestPreview').textContent;assert.match(preview,/Teklif kodu: HL-AB23CD/);assert.match(preview,/Ön teklif \(KDV ve klişe hariç\): 12\.345,67 TL/);
 f.get('requestConsent').checked=true;await f.get('requestSend').onclick();
 assert.equal(sent[0].quoteCode,'HL-AB23CD');assert.deepEqual(sent[0].quoteTotal,{totalKurus:1234567,plateIncluded:false});assert(!/data:image|base64/.test(JSON.stringify(sent[0])));
 // Geçersiz kod ya da yurt dışı: kod gönderilmez / TL tutar gönderilmez.
 code='HL-AB1OCD';assert.deepEqual(JSON.parse(JSON.stringify(api.quoteExtras('complete'))),{quoteTotal:{totalKurus:1234567,plateIncluded:false}});
 assert.deepEqual(JSON.parse(JSON.stringify(api.quoteExtras('contact_request'))),{});
 const abroad=load('visitor-requests.js',{HLI18n:{abroad:true},HijyenLabReorder:{code:()=>'HL-AB23CD'},getHijyenLabQuoteTotalSnapshot:()=>({totalKurus:5,plateIncluded:true})}).api;
 assert.deepEqual(JSON.parse(JSON.stringify(abroad.quoteExtras('complete'))),{quoteCode:'HL-AB23CD'});
 // Panel: kod sütunu ve kodla arama.
 const g=fixture(true),paths=[];for(const id of ['adminCodeForm','adminCodeSearch','adminCodeSubmit','adminCodeClear'])g.doc.getElementById('adminApp').append(Object.assign(new Element('div'),{id}));
 const panel=load('admin-panel.js',{fetch:async(path)=>{paths.push(path);return ok({items:path.includes('code=')?[{...lead(),quoteCode:'HL-AB23CD',quoteTotal:{totalKurus:1234567,plateIncluded:false}}]:[{...lead(),quoteCode:'HL-AB23CD'},{...lead(),id:'old'}],nextOffset:null});}}).api;
 panel.mount(g.doc);await tick();const [withCode,old]=g.get('adminLeads').children;const badges=a=>a.children[0].children.map(n=>n.textContent);const dl=a=>a.children.find(n=>n.tagName==='dl').children.map(n=>n.textContent);
 assert(badges(withCode).includes('Kod: HL-AB23CD'));assert.equal(badges(withCode)[1],'Yeni','durum rozeti yerinde kalır');assert.equal(dl(withCode)[1],'HL-AB23CD');assert.equal(dl(old)[1],'Yok (kod gönderilmedi)');
 g.get('adminCodeSearch').value='  hl-ab1ocd ';g.get('adminCodeForm').onsubmit({preventDefault(){}});await tick();assert.match(g.get('adminStatus').textContent,/HL- ile başlar/);assert(!paths.some(p=>p.includes('code=')),'geçersiz kodla istek atılmaz');
 g.get('adminCodeSearch').value=' hl-ab23cd ';g.get('adminCodeForm').onsubmit({preventDefault(){}});await tick();
 assert(paths.some(p=>p.startsWith('/api/admin/leads?')&&p.includes('&code=HL-AB23CD')));assert.equal(g.get('adminCodeSearch').value,'HL-AB23CD');assert.equal(g.get('adminCodeClear').hidden,false);
 const [hit]=g.get('adminLeads').children;assert.equal(g.get('adminLeads').children.length,1);assert.equal(dl(hit)[3],'12.345,67 TL (KDV ve klişe hariç) · müşteri ekranındaki ön teklif, doğrulanmadı');assert.match(g.get('adminStatus').textContent,/Arama: HL-AB23CD/);
 g.get('adminCodeClear').onclick();await tick();assert.equal(g.get('adminCodeClear').hidden,true);assert(!paths.at(-1).includes('code='));assert(!paths.some(p=>p.includes('/stats')),'panel özet istemez');
 assert.equal(panel.normalizeCode('hl-zz99zz'),'HL-ZZ99ZZ');assert.equal(panel.normalizeCode('HL-ZZ99Z'),null);assert.equal(panel.quoteTotalText(null),null);
});
test('quote total snapshot: only current Turkish summary, integer kuruş, plate flag; null abroad or without summary',()=>{
 const source=fs.readFileSync('frontend/app.js','utf8'),start=source.indexOf('globalThis.getHijyenLabQuoteTotalSnapshot=function'),end=source.indexOf('// Explicit request payload',start);
 const run=(latest,summary=true,abroad=false)=>{const sandbox={latest,HLI18n:{abroad},getHijyenLabSummaryHelpContext:()=>summary?{quantity:1}:null};sandbox.globalThis=sandbox;vm.runInNewContext('var latest=this.latest;'+source.slice(start,end),sandbox);return sandbox.getHijyenLabQuoteTotalSnapshot();};
 assert.deepEqual({...run({subtotal:1234567.4,plateUnknown:true})},{totalKurus:1234567,plateIncluded:false});
 assert.deepEqual({...run({subtotal:500,plateUnknown:false})},{totalKurus:500,plateIncluded:true});
 assert.equal(run({subtotal:500},false),null);assert.equal(run({subtotal:500},true,true),null);assert.equal(run(null),null);assert.equal(run({subtotal:NaN}),null);assert.equal(run({subtotal:0}),null);
});
test('talep, fiyatın dayandığı zemini ve baskı rengi sayısını taşır',()=>{
 const source=fs.readFileSync('frontend/app.js','utf8'),from=(a,b)=>{const i=source.indexOf(a);assert(i>=0);return source.slice(i,source.indexOf(b,i)+b.length);};
 let inks='3',ground='#1e6b3a';
 const sandbox={$:()=>({value:inks}),effectiveBackground:()=>ground,isUnprinted:()=>false,UnprintedFlow:{validQuantity:()=>false},productRules:()=>({}),state:{requestedQuantity:10000,text:'Marka',logo:'x',photoLayout:null,bg:'#1e6b3a',font:'sans-serif'},rearContent:{},leadValues:()=>({customer:'İşletme',contact:'Yetkili',phone:'05001234567',province:'',district:''}),fragranceSnapshot:()=>({id:'lemon'}),currentProduct:()=>({id:'BM12'}),getHijyenLabSummaryHelpContext:()=>({quantity:10000})};
 vm.runInNewContext(from('function quoteBasis(){','\n')+from('globalThis.getHijyenLabLeadRequestContext=function','\n};\n'),sandbox);
 const design=()=>{const d=sandbox.getHijyenLabLeadRequestContext('complete').design;return [d.quoteGround,d.inkCount];};
 assert.deepEqual(design(),['colored',3]);
 inks='';ground='#ffffff';assert.deepEqual(design(),['white',undefined],'sayı belirsizse uydurulmaz');
 sandbox.isUnprinted=()=>true;assert.equal(sandbox.getHijyenLabLeadRequestContext('contact_request').design,null);
});
test('a saved request closes the send button for the same quote and says so; a changed quote or a failed send does not',async()=>{
 const f=fixture(),notice=new Element('div'),summary=f.get('summary');notice.textContent='✓ Teklif önizlemesi hazır. Gönderim yapılmadı.';summary.append(notice);summary.querySelector=s=>s==='.notice'?notice:null;
 let status=503,quantity=10000,posts=0,listener;const context=()=>({...partial(),kind:'complete',productId:'BM12',quantity,fragrance:'lemon',design:{source:'declared',ground:'white',inkCount:1},contact:{...partial().contact,companyName:'Test işletme'}});
 const {api}=load('visitor-requests.js',{addEventListener:(k,fn)=>{if(k==='hijyenlab:quote-state')listener=fn;},getHijyenLabLeadRequestContext:()=>context(),fetch:async(path,opts)=>{posts++;const p=JSON.parse(opts.body);return status===200?ok({accepted:true,requestId:p.requestId}):bad(status);}});
 api.mount(f.doc,{leadEnabled:true});const button=f.get('requestComplete'),send=async()=>{button.onclick();f.get('requestConsent').checked=true;await f.get('requestSend').onclick();};
 await send();assert.equal(button.disabled,false);assert.match(notice.textContent,/Gönderim yapılmadı/);f.get('requestCancel').onclick();
 status=200;await send();assert.equal(button.disabled,true);assert.equal(button.textContent,'Talebiniz iletildi');assert.equal(notice.textContent,'✓ Talebiniz iletildi. Talep numarası: '+id);f.get('requestCancel').onclick();assert.equal(notice.focused,true);
 quantity=20000;listener();assert.equal(button.disabled,false);assert.equal(button.textContent,'Talebimi HijyenLab’a ilet');assert.match(notice.textContent,/Gönderim yapılmadı/);
 quantity=10000;listener();assert.equal(button.disabled,true);assert.equal(posts,2);
});
test('the request list names the requested heater quantity only when there is one',()=>{
 for(const heaterQuantity of [2,null]){const f=fixture();const {api}=load('visitor-requests.js',{getHijyenLabLeadRequestContext:()=>({...partial(),heaterQuantity})});api.mount(f.doc,{leadEnabled:true});f.get('requestContact').onclick();
  assert.equal(/\nIsıtıcı: 2 adet\n/.test(f.get('requestPreview').textContent),heaterQuantity===2);assert.equal(/Isıtıcı/.test(f.get('requestPreview').textContent),heaterQuantity===2);}
});
