import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { readFileSync,readdirSync,existsSync } from 'node:fs';
import * as productionApi from '../server/lead-service.mjs';
import { COMMERCIAL_RULES } from '../server/commercial-rules.generated.mjs';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
// Explicit trusted SERVER fixture only: preserve DB/idempotency tests without enabling a provider.
// Default production denial/bypass/outage/revision tests live in content-safety.test.mjs.
const testModeration={adapter:{async assess({revision,policyVersion}){return {state:'approved',revision,policyVersion};}}};
const api={...productionApi,handleLeadIngest:(request,env,db,now)=>productionApi.handleLeadIngest(request,env,db,now,testModeration)};
import { renderAdminPage,renderOwnerSetupPage } from '../server/admin-page.mjs';
const origin='https://example.chatgpt.site',now=1800000000000,owner={userId:'site-scoped-fixture-owner'},env={ADMIN_USER_IDS:JSON.stringify([owner.userId]),LEAD_COLLECTION_ENABLED:'true',LEAD_RETENTION_DAYS:'30'};
function database(){const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON');for(const f of readdirSync(new URL('../drizzle/',import.meta.url)).filter(f=>f.endsWith('.sql')).sort())sql.exec(readFileSync(new URL('../drizzle/'+f,import.meta.url),'utf8'));return{sql,prepare(query){return{query,args:[],bind(...args){this.args=args;return this;},async all(){return{success:true,results:sql.prepare(query).all(...this.args)};}};},async batch(statements){sql.exec('BEGIN');try{const result=statements.map(s=>{const statement=sql.prepare(s.query);if(/^SELECT/.test(s.query))return{success:true,results:statement.all(...s.args)};const out=statement.run(...s.args);return{success:true,results:[],meta:{changes:Number(out.changes)}};});sql.exec('COMMIT');return result;}catch(e){sql.exec('ROLLBACK');throw e;}}};}
function req(path,body,method='POST'){return new Request(origin+path,{method,headers:{origin,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});}
function lead(extra={}){return{requestId:randomUUID(),kind:'complete',printMode:'printed',consent:{accepted:true,version:'lead-v1'},productId:'BM12',quantity:5200,fragrance:'lemon',contact:{companyName:'Fixture company',contactName:'Fixture contact',phone:'+90 555 000 00 00',email:'',province:'',district:''},design:{background:'#ffffff',frontInkColors:['#000000'],frontText:'Fixture',frontFont:'sans-serif',rearText:'',rearInkColor:'',qrEnabled:false,qrUrl:''},...extra};}
const ingest=(db,p,e=env)=>api.handleLeadIngest(req('/api/leads',p),e,db,now);
async function expect(response,status){assert.equal(response.status,status);assert.equal(response.headers.get('cache-control'),'private, no-store');return response.json();}
test('capabilities fail closed without explicit owner, flags and retention',()=>{for(const e of [{},{...env,ADMIN_USER_IDS:''},{...env,ADMIN_USER_IDS:'[1]'},{...env,LEAD_RETENTION_DAYS:''},{...env,LEAD_COLLECTION_ENABLED:'false'}])assert.equal(api.capabilities(e).leadEnabled,false);assert.equal(api.capabilities(env).leadEnabled,true);assert.equal(api.ownerAllowed({userId:'wrong',email:owner.userId},env),false);assert.equal(api.ownerAllowed(owner,{}),false);});
test('ambalaj kaplaması (finish) isteğe bağlı: yalnız matte ya da gloss',()=>{const ok=f=>api.validateLead(lead({design:{...lead().design,finish:f}})),dec=f=>api.validateLead(lead({quantity:10000,design:{source:'declared',ground:'colored',inkCount:2,finish:f}}));for(const f of ['matte','gloss'])assert.deepEqual([ok(f),dec(f)],[true,true],f);for(const f of ['','Parlak',null,1,undefined,'toString'])assert.deepEqual([ok(f),dec(f)],[false,false],String(f));});
test('all private reads and writes deny anonymous/non-owner before database access',async()=>{for(const identity of [null,{userId:'outsider'}]){const status=identity?403:401;await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,null,identity),status);await expect(await api.handleAdminStatus(req('/api/admin/leads/x/status',{} ,'PATCH'),env,null,identity,'x'),status);}});
test('explicit complete/partial consent, nullable unknowns, product quantity rules and exact schemas',()=>{assert.equal(api.validateLead(lead()),true);const partial=lead({kind:'contact_request',productId:null,quantity:null,fragrance:null,design:null});assert.equal(api.validateLead(partial),true);for(const p of [lead({quantity:0}),lead({quantity:5199}),lead({quantity:null}),lead({fragrance:null}),lead({productId:'invented'}),lead({consent:{accepted:false,version:'lead-v1'}}),lead({extra:'secret'}),{...partial,quantity:0},{...partial,contact:{...partial.contact,contactName:''}},{...partial,design:{image:'data:secret'}}])assert.equal(api.validateLead(p),false);});
test('lead retries are idempotent, changed payload conflicts, owner lists only metadata',async()=>{const db=database(),p=lead();await expect(await ingest(db,p),201);await expect(await ingest(db,p),200);await expect(await ingest(db,{...p,quantity:6000}),409);const result=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);assert.equal(result.items.length,1);assert.equal(result.items[0].quantity,5200);assert.equal(result.items[0].status,'new');assert.equal('payload_hash' in result.items[0],false);assert.equal('phone_key' in result.items[0],false);});
test('disabled intake, origin, oversized/malformed and extra field rejection never write',async()=>{const db=database();await expect(await ingest(db,lead(),{}),503);for(const change of [r=>r.headers.delete('origin'),r=>r.headers.set('origin','https://evil.example'),r=>r.headers.set('sec-fetch-site','cross-site')]){const r=req('/api/leads',lead());change(r);await expect(await api.handleLeadIngest(r,env,db,now),403);}for(const r of [req('/api/leads',lead({unknown:'x'})),new Request(origin+'/api/leads',{method:'POST',headers:{origin,'content-type':'application/json'},body:' '.repeat(16385)}),req('/api/leads?x=1',lead())])await expect(await api.handleLeadIngest(r,env,db,now),400);assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM leads').get().n,0);});
test('status CAS revision and audit are atomic; rejected edits do not create audit rows',async()=>{const db=database(),p=lead();await ingest(db,p);const patch=v=>api.handleAdminStatus(req('/api/admin/leads/'+p.requestId+'/status',v,'PATCH'),env,db,owner,p.requestId,now);const out=await expect(await patch({status:'contacted',revision:0}),200);assert.equal(out.revision,1);await expect(await patch({status:'closed',revision:0}),409);await expect(await patch({status:'sent_email',revision:1}),400);assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM lead_status_audit').get().n,1);assert.equal(db.sql.prepare('SELECT status FROM leads').get().status,'contacted');});
test('ziyaret adımı sayımı kaldırıldı: sunucu ve rota yok (Madde 18c)',()=>{for(const name of ['handleAnalytics','validateAnalytics','handleAdminStats','EVENTS','ANALYTICS_CONSENT_VERSION'])assert.equal(name in api,false,name);const cap=api.capabilities({...env,ANALYTICS_ENABLED:'true',ANALYTICS_RETENTION_DAYS:'14'});assert.equal('analyticsEnabled' in cap,false);assert.equal('analyticsConsentVersion' in cap,false);for(const route of ['app/api/analytics/route.ts','app/api/admin/stats/route.ts'])assert.equal(existsSync(route),false,route);});
test('expired private data is excluded and purge removes leads, audit and old analytics rows without touching fragrance',async()=>{const db=database(),p=lead();await ingest(db,p);await api.handleAdminStatus(req('/api/admin/leads/x/status',{status:'closed',revision:0},'PATCH'),env,db,owner,p.requestId,now);db.sql.prepare('INSERT INTO lead_analytics_events VALUES (?,?,?,?,?,?,?,?,?)').run(randomUUID(),randomUUID(),'visit',null,'2027-01-15',now-1000,now+86400000,'legacy-row','analytics-v1');db.sql.prepare('INSERT INTO fragrance_preferences VALUES (?,?,?,?)').run('towels',randomUUID(),'lemon',1);await api.purgeExpired(db,now+31*86400000);for(const table of ['leads','lead_status_audit','lead_analytics_events'])assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM '+table).get().n,0);assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM fragrance_preferences').get().n,1);});
test('rate limits are bounded and failures never expose request or database data',async()=>{const db=database();for(let i=0;i<3;i++)await expect(await ingest(db,lead()),201);await expect(await ingest(db,lead()),201);const out=await expect(await ingest(undefined,lead()),503);assert.deepEqual(out,{error:'service_unavailable'});});
test('panel: talep toplama kapalıyken üstte uyarı çıkar, açıkken çıkmaz',()=>{const off=/role="alert"><h2>Talep toplama kapalı<\/h2><p>Atölyeden gelen talepler şu anda kaydedilmiyor\./;assert.ok(!off.test(renderAdminPage(productionApi.capabilities(env))));for(const e of [{...env,LEAD_COLLECTION_ENABLED:'false'},{...env,LEAD_RETENTION_DAYS:''}]){const html=renderAdminPage(productionApi.capabilities(e));assert.match(html,off);assert.ok(html.indexOf('Talep toplama kapalı')<html.indexOf('id="adminApp"'));}});
test('panel: alttaki e-posta yazısı bildirimin gerçek durumunu gösterir',()=>{const on='Yeni talepler e-postayla bildirilir.',off='E-posta bildirimleri yapılandırılmadı.';const a=renderAdminPage({notifyEnabled:true}),b=renderAdminPage({notifyEnabled:false});assert.ok(a.includes(on)&&!a.includes(off));assert.ok(b.includes(off)&&!b.includes(on));assert.match(readFileSync('app/admin/route.ts','utf8'),/notifyEnabled: notifyConfigured\(env\)/);});
test('admin shells never embed records and safely escape caller identity',()=>{assert.ok(!renderAdminPage().includes('Fixture contact'));const html=renderOwnerSetupPage({subject:'<script>alert(1)</script>',email:'"&'});assert.ok(!html.includes('<script>alert'));assert.ok(html.includes('&lt;script&gt;'));});

test('flags never confer admin access and public methods cannot list leads',async()=>{
 const outsider={userId:'fixture-not-owner'};
 for(const config of [{},{...env,ADMIN_USER_IDS:'[]'},{...env,ADMIN_USER_IDS:'[false]'},{...env,ADMIN_USER_IDS:'["fixture-other"]'},{...env,LEAD_COLLECTION_ENABLED:'false'}]){
  await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),config,null,outsider),403);
 }
 await expect(await api.handleLeadIngest(req('/api/leads',undefined,'GET'),env,database(),now),405);
});
test('invalid admin pagination, status origins and atomic database failures remain safe',async()=>{
 const db=database(),p=lead();await ingest(db,p);
 for(const query of ['?limit=100','?offset=-1','?limit=1&limit=2','?email=private','?status=bad']) await expect(await api.handleAdminLeads(req('/api/admin/leads'+query,undefined,'GET'),env,db,owner,now),400);
 const request=req('/api/admin/leads/'+p.requestId+'/status',{status:'closed',revision:0},'PATCH');request.headers.set('origin','https://evil.example');await expect(await api.handleAdminStatus(request,env,db,owner,p.requestId,now),403);
 await assert.rejects(db.batch([db.prepare("UPDATE leads SET status='closed' WHERE id=?").bind(p.requestId),db.prepare('SELECT * FROM absent_fixture_table')]));
 assert.equal(db.sql.prepare('SELECT status FROM leads').get().status,'new');
});

test('explicit unprinted mode accepts only blank carton-multiple requests with normal consent/contact/fragrance',async()=>{
 const db=database();
 for(const [productId,carton] of Object.entries({BM12:400,BM15:500,BM545:625})){
  const p=lead({printMode:'unprinted',productId,quantity:carton,fragrance:'flambau',design:null});
  assert.equal(api.validateLead(p),true);await expect(await ingest(db,p),201);
  for(const quantity of [0,carton-1,carton+1,1000001])assert.equal(api.validateLead({...p,quantity}),false);
  assert.equal(api.validateLead({...p,quantity:carton*2}),true);
  assert.equal(api.validateLead({...p,design:lead().design}),false);
  assert.equal(api.validateLead({...p,fragrance:null}),false);
  for(const fragrance of ['lemon','green_tea','bodrum_mandarin'])assert.equal(api.validateLead({...p,fragrance}),false);
  assert.equal(api.validateLead({...p,consent:{accepted:false,version:'lead-v1'}}),false);
  assert.equal(api.validateLead({...p,contact:{...p.contact,phone:''}}),false);
 }
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);
 assert.equal(list.items.length,3);assert.ok(list.items.every(x=>x.printMode==='unprinted'&&x.design===null));
 const missing=lead();delete missing.printMode;assert.equal(api.validateLead(missing),false);
 assert.equal(api.validateLead(lead({printMode:'automatic'})),false);
 assert.equal(api.validateLead(lead({printMode:'printed',quantity:400,design:null})),false);
 assert.equal(api.validateLead(lead({printMode:'unprinted',kind:'contact_request',productId:null,quantity:null,fragrance:null,design:null})),true);
 assert.equal(api.validateLead(lead({printMode:'unprinted',kind:'contact_request',productId:null,quantity:400,fragrance:null,design:null})),false);
});
test('print mode migration preserves existing printed lead, audit and fragrance inside transaction',()=>{
 const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON');
 const files=readdirSync(new URL('../drizzle/',import.meta.url)).filter(f=>f.endsWith('.sql')).sort();
 for(const file of files.filter(f=>f<'0003'))sql.exec(readFileSync(new URL('../drizzle/'+file,import.meta.url),'utf8'));
 const id=randomUUID();
 sql.prepare("INSERT INTO leads (id,kind,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash) VALUES (?,'complete',1,100,'contacted',1,'BM12',5200,'lemon','{}','{}','5550000000','lead-v1','fixture')").run(id);
 sql.prepare("INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,'fixture-owner',2,'new','contacted',0)").run(id);
 sql.prepare('INSERT INTO fragrance_preferences VALUES (?,?,?,?)').run('towels',randomUUID(),'lemon',3);
 const fragrance=sql.prepare('SELECT * FROM fragrance_preferences').all(),audit=sql.prepare('SELECT * FROM lead_status_audit').all();
 sql.exec('BEGIN');for(const file of files.filter(f=>f.startsWith('0003')))sql.exec(readFileSync(new URL('../drizzle/'+file,import.meta.url),'utf8'));sql.exec('COMMIT');
 // Sonraki migration'lar da (her biri kendi işleminde) aynı verileri korumalı.
 for(const file of files.filter(f=>f>'0003')){sql.exec('BEGIN');sql.exec(readFileSync(new URL('../drizzle/'+file,import.meta.url),'utf8'));sql.exec('COMMIT');}
 assert.deepEqual(sql.prepare('SELECT * FROM fragrance_preferences').all(),fragrance);
 assert.deepEqual(sql.prepare('SELECT * FROM lead_status_audit').all(),audit);
 assert.equal(sql.prepare('SELECT print_mode FROM leads WHERE id=?').get(id).print_mode,'printed');
 assert.equal(sql.prepare('SELECT status FROM leads WHERE id=?').get(id).status,'contacted');
 assert.deepEqual(sql.prepare('PRAGMA foreign_key_check').all(),[]);
 assert.equal(sql.prepare('PRAGMA foreign_keys').get().foreign_keys,1);
 sql.prepare("INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) VALUES (?,'fixture-owner',3,'contacted','closed',1)").run(id);
 assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM lead_status_audit').get().n,2);
});

test('BM21 validation uses wet-wipe carton, printed minimum and fixed unprinted green tea',()=>{
 for(const quantity of [1000,2000,10000])assert.equal(api.validateLead(lead({productId:'BM21',printMode:'unprinted',quantity,fragrance:'green_tea',design:null})),true);
 for(const quantity of [999,1001,1500])assert.equal(api.validateLead(lead({productId:'BM21',printMode:'unprinted',quantity,fragrance:'green_tea',design:null})),false);
 assert.equal(api.validateLead(lead({productId:'BM21',printMode:'unprinted',quantity:1000,fragrance:'flambau',design:null})),false);
 assert.equal(api.validateLead(lead({productId:'BM21',quantity:9999})),false);assert.equal(api.validateLead(lead({productId:'BM21',quantity:10000})),true);
});

test('BM11 and BM13 accept confirmed printed minimum and unprinted full cartons only',()=>{
 for(const productId of ['BM11','BM13']){
  assert.equal(api.validateLead(lead({productId,quantity:5200})),true);
  assert.equal(api.validateLead(lead({productId,quantity:5199})),false);
  for(const quantity of [400,800])assert.equal(api.validateLead(lead({productId,printMode:'unprinted',quantity,fragrance:'flambau',design:null})),true);
  for(const quantity of [0,399,401,600])assert.equal(api.validateLead(lead({productId,printMode:'unprinted',quantity,fragrance:'flambau',design:null})),false);
  assert.equal(api.validateLead(lead({productId,printMode:'unprinted',quantity:400,fragrance:'green_tea',design:null})),false);
 }
});
test('optional towel warmer request: 1–20 units, never with BM21, stored and returned to the owner, outside the quote',async()=>{
 for(const heaterQuantity of [null,1,20])assert.equal(api.validateLead(lead({heaterQuantity})),true,String(heaterQuantity));
 for(const heaterQuantity of [0,21,1.5,'2',-1])assert.equal(api.validateLead(lead({heaterQuantity})),false,String(heaterQuantity));
 assert.equal(api.validateLead(lead({productId:'BM21',quantity:10000,fragrance:'green_tea',heaterQuantity:1})),false,'no warmer with wet wipes');
 assert.equal(api.validateLead(lead({kind:'contact_request',productId:null,quantity:null,fragrance:null,design:null,heaterQuantity:1})),false,'warmer needs a product');
 assert.deepEqual([...api.HEATER_EXCLUDED],['BM21']);
 const db=database(),p=lead({heaterQuantity:3});await expect(await ingest(db,p),201);
 assert.equal(db.sql.prepare('SELECT heater_quantity FROM leads WHERE id=?').get(p.requestId).heater_quantity,3);
 const plain=lead();await expect(await ingest(db,plain),201);assert.equal(db.sql.prepare('SELECT heater_quantity FROM leads WHERE id=?').get(plain.requestId).heater_quantity,null);
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner),200);
 const rows=list.leads||list.items||list;const mine=(Array.isArray(rows)?rows:[]).find(r=>r.id===p.requestId);assert.equal(mine?.heaterQuantity,3);
});

test('per-address brake: sixth lead from one address within ten minutes is refused before any write, other addresses unaffected',async()=>{
 api.resetIpLimit();const db=database();
 const from=(ip,p,t=now)=>{const r=req('/api/leads',p);r.headers.set('cf-connecting-ip',ip);return api.handleLeadIngest(r,env,db,t);};
 for(let i=0;i<5;i++){const p=lead({contact:{...lead().contact,phone:'+90 555 000 00 1'+i}});assert.notEqual((await from('203.0.113.7',p)).status,429);}
 await expect(await from('203.0.113.7',lead({contact:{...lead().contact,phone:'+90 555 000 00 99'}})),429);
 assert.notEqual((await from('198.51.100.9',lead({contact:{...lead().contact,phone:'+90 555 000 00 98'}}))).status,429);
 assert.equal(api.ipAllowed('203.0.113.7',now+api.IP_WINDOW_MS+1),true);
 api.resetIpLimit();
});
test('expired leads are purged when a new lead arrives, without opening the admin panel',async()=>{
 api.resetIpLimit();const db=database(),old=lead();await ingest(db,old);
 const later=now+31*86400000;await api.handleLeadIngest(req('/api/leads',lead({contact:{...lead().contact,phone:'+90 555 111 22 33'}})),env,db,later);
 assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM leads WHERE id=?').get(old.requestId.toLowerCase()).n,0);
 api.resetIpLimit();
});

// Yabancı pazar talebi: fiyat yok, koli sayısı, ülke, e-posta zorunlu, telefon isteğe bağlı, il/ilçe yok.
function foreign(extra={},market={}){return lead({quantity:400*36,contact:{companyName:'Acme GmbH',contactName:'Jane Roe',phone:'',email:'jane@example.com',province:'',district:''},market:{lang:'de',country:'DE',cartons:36,customFragrance:'',...market},...extra});}
test('foreign lead: cartons × carton size, country, required e-mail, optional phone, no province',()=>{
 assert.equal(api.validateLead(foreign()),true);
 assert.equal(api.validateLead(foreign({quantity:400*5},{cartons:5})),true,'tek tasarım 1 koliden başlar; palet karışık olabilir');
 assert.equal(api.validateLead(foreign({contact:{companyName:'Acme',contactName:'Jane',phone:'+49 30 1234567',email:'j@example.com',province:'',district:''}})),true);
 for(const bad of [foreign({quantity:5200}),foreign({},{lang:'xx'}),foreign({},{country:'de'}),foreign({},{country:'DEU'}),foreign({},{cartons:0}),foreign({},{cartons:2001}),
  foreign({contact:{companyName:'Acme',contactName:'Jane',phone:'',email:'',province:'',district:''}}),foreign({contact:{companyName:'Acme',contactName:'Jane',phone:'',email:'jane@example.com',province:'İstanbul',district:''}}),
  foreign({contact:{companyName:'',contactName:'Jane',phone:'',email:'jane@example.com',province:'',district:''}}),{...foreign(),market:{lang:'de',country:'DE',cartons:36}}])assert.equal(api.validateLead(bad),false,JSON.stringify(bad.market)+JSON.stringify(bad.contact));
 // Özel koku: en az 2 palet (72 koli; Oshibori 1 palet), standart koku yerine ad ile, "contact_request" olarak.
 assert.equal(api.validateLead(foreign({kind:'contact_request',fragrance:null,quantity:400*72},{cartons:72,customFragrance:'Vanilla'})),true);
 assert.equal(api.validateLead(foreign({kind:'contact_request',fragrance:null,quantity:400*71},{cartons:71,customFragrance:'Vanilla'})),false);
 // Oshibori: özel koku yurt dışında en az 1 palet (36 koli).
 assert.equal(api.validateLead(foreign({productId:'OSHIBORI',kind:'contact_request',fragrance:null,quantity:250*36},{cartons:36,customFragrance:'Vanilla'})),true);
 assert.equal(api.validateLead(foreign({productId:'OSHIBORI',kind:'contact_request',fragrance:null,quantity:250*35},{cartons:35,customFragrance:'Vanilla'})),false);
 assert.equal(api.customFragranceCartons('OSHIBORI'),36);assert.equal(api.customFragranceCartons('BM12'),72);assert.equal(api.customFragranceCartons('BM21'),72);
 // Türkçe talep değişmedi: telefon zorunlu, en az adet geçerli.
 assert.equal(api.validateLead(lead({contact:{companyName:'A',contactName:'B',phone:'',email:'a@b.co',province:'',district:''}})),false);
 assert.equal(api.validateLead(lead({quantity:400})),false);
});
test('foreign lead is stored with language and market; panel lists them; Turkish leads read as tr',async()=>{
 api.resetIpLimit?.();const db=database(),f=foreign(),t=lead();await expect(await ingest(db,f),201);await expect(await ingest(db,t),201);
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);
 const fr=list.items.find(x=>x.id===f.requestId),tr=list.items.find(x=>x.id===t.requestId);
 assert.equal(fr.lang,'de');assert.deepEqual(fr.market,{country:'DE',cartons:36,customFragrance:''});assert.equal(fr.contact.email,'jane@example.com');
 assert.equal(tr.lang,'tr');assert.equal(tr.market,null);
 // Telefonsuz yabancı talepler e-postaya göre sınırlanır.
 // Telefonsuz yabancı talepler e-postaya göre sayılır; sınırı aşan talep reddedilmez, "tekrar" olarak işaretlenir.
 for(let i=0;i<2;i++)await expect(await ingest(db,foreign()),201);const extra=foreign();await expect(await ingest(db,extra),201);
 const again=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);assert.equal(again.items.find(x=>x.id===extra.requestId).isRepeat,true);assert.equal(again.items.find(x=>x.id===f.requestId).isRepeat,false);
});

// Denetim Y1: aynı telefonla 24 saatte 3'ten fazla talep reddedilmez; "tekrar" olarak kaydedilir.
// Genel tavan (dakikada 20) ve adres freni (10 dakikada 5) yerinde kalır.
test('same phone over 3 per day is stored as repeat, other phones and later days are not; flood is stored quietly, hard cap 429',async()=>{
 api.resetIpLimit?.();const db=database(),phone='+90 555 222 33 44',ids=[];
 for(let i=0;i<5;i++){const p=lead({contact:{...lead().contact,phone}});ids.push(p.requestId);await expect(await api.handleLeadIngest(req('/api/leads',p),env,db,now+i),201);}
 const other=lead({contact:{...lead().contact,phone:'+90 555 222 33 45'}});await expect(await api.handleLeadIngest(req('/api/leads',other),env,db,now+5),201);
 const later=lead({contact:{...lead().contact,phone}});await expect(await api.handleLeadIngest(req('/api/leads',later),env,db,now+86400000+10),201);
 const rows=Object.fromEntries(db.sql.prepare('SELECT id,is_repeat FROM leads').all().map(r=>[r.id,r.is_repeat]));
 assert.deepEqual(ids.map(id=>rows[id]),[0,0,0,1,1]);assert.equal(rows[other.requestId],0);assert.equal(rows[later.requestId],0,'24 saat sonra yeniden normal');
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now+20),200);assert.equal(list.items.find(x=>x.id===ids[4]).isRepeat,true);assert.equal(list.items.find(x=>x.id===ids[0]).isRepeat,false);
 // Aynı talebin yeniden gönderimi yeni kayıt açmaz ve hâlâ 200 döner.
 const replay=db.sql.prepare('SELECT COUNT(*) n FROM leads').get().n;
 const hooks=[];const r=await productionApi.handleLeadIngest(req('/api/leads',lead({contact:{...lead().contact,phone}})),env,db,now+30,testModeration,{onCreated:(v,id,t,meta)=>hooks.push(meta)});assert.equal(r.status,201);assert.deepEqual(hooks,[{repeat:true}]);assert.equal(db.sql.prepare('SELECT COUNT(*) n FROM leads').get().n,replay+1);
 // Denetim maddesi 3: dakikada 20'den sonra gerçek müşteri kilitlenmez; talep kaydedilir ama "tekrar/şüpheli" işaretlenir (e-posta gitmez).
 const cap=database();for(let i=0;i<20;i++)await expect(await api.handleLeadIngest(req('/api/leads',lead({contact:{...lead().contact,phone:'+90 555 300 00 '+String(10+i)}})),env,cap,now),201);
 const late=lead({contact:{...lead().contact,phone:'+90 555 399 99 99'}});await expect(await api.handleLeadIngest(req('/api/leads',late),env,cap,now),201);
 assert.equal(cap.sql.prepare('SELECT is_repeat FROM leads WHERE id=?').get(late.requestId).is_repeat,1);
 // Yalnız aşırı selde (dakikada 200) 429.
 const hard=database(),seed=lead();await expect(await api.handleLeadIngest(req('/api/leads',seed),env,hard,now),201);
 const cols=hard.sql.prepare('PRAGMA table_info(leads)').all().map(c=>c.name).filter(c=>c!=='id');
 for(let i=1;i<api.GLOBAL_HARD_PER_MINUTE;i++)hard.sql.prepare(`INSERT INTO leads (id,${cols.join(',')}) SELECT ?,${cols.join(',')} FROM leads WHERE id=?`).run('00000000-0000-4000-8000-'+String(i).padStart(12,'0'),seed.requestId);
 await expect(await api.handleLeadIngest(req('/api/leads',lead()),env,hard,now),429);
 assert.equal(api.GLOBAL_PER_MINUTE,20);assert.equal(api.GLOBAL_HARD_PER_MINUTE,200);assert.equal(api.PHONE_REPEAT_AFTER,3);assert.equal(api.IP_MAX,5);
});

// Denetim Y3: Türkiye talebinde özel koku ("Diğer") için isteğe bağlı customFragrance (en çok 60 karakter).
// Kural tek kaynaktan, ürüne göre: Oshibori 10.000, diğerleri 20.000 adet (frontend/fragrance.js → commercial-rules.generated.mjs).
test('Turkish custom fragrance: bounded, needs 20,000 units, no standard fragrance, printed only; stored and listed',async()=>{
 api.resetIpLimit?.();const custom=(extra={})=>lead({quantity:20000,fragrance:null,customFragrance:'Lavanta',...extra});
 assert.equal(api.validateLead(custom()),true);assert.equal(api.validateLead(custom({customFragrance:'x'.repeat(60)})),true);
 assert.equal(api.validateLead(lead({customFragrance:''})),true,'boş dize = özel koku yok');
 assert.equal(api.validateLead(custom({kind:'contact_request',quantity:null,productId:null,design:null})),true);
 for(const bad of [custom({quantity:19999}),custom({fragrance:'lemon'}),custom({customFragrance:'x'.repeat(61)}),custom({customFragrance:'Lav\u0001anta'}),custom({customFragrance:42}),custom({customFragrance:null}),lead({fragrance:null,customFragrance:''}),lead({fragrance:null,customFragrance:'   '}),custom({printMode:'unprinted',design:null,quantity:20000}),custom({kind:'contact_request',quantity:5200})])assert.equal(api.validateLead(bad),false,JSON.stringify({q:bad.quantity,f:bad.fragrance,c:bad.customFragrance,m:bad.printMode}));
 assert.equal(api.validateLead({...foreign(),customFragrance:'Lavanta'}),false,'yurt dışında market.customFragrance kullanılır');
 assert.equal(api.validateLead(foreign({},{lang:'tr',country:'DE'})),true,'Türkçe yurt dışı talebi (?teslim=yurtdisi) kabul edilir');
 assert.equal(api.validateLead(foreign({},{lang:'tr',country:'TR'})),true,'Türkiye dışından Türkiye teslimi istenebilir');
 const F=require('../frontend/fragrance.js');
 for(const id of COMMERCIAL_RULES.products){assert.equal(COMMERCIAL_RULES.customFragranceMinimum[id],F.customMinimum(id));assert.equal(COMMERCIAL_RULES.customFragrancePallets[id],F.customPallets(id));}
 assert.equal(COMMERCIAL_RULES.customFragranceMinimum.BM12,20000);assert.equal(COMMERCIAL_RULES.customFragranceMinimum.OSHIBORI,10000);assert.equal(COMMERCIAL_RULES.customFragrancePallets.OSHIBORI,1);
 // Oshibori: özel koku Türkiye'de en az 10.000 adet; diğer ürünler 20.000.
 assert.equal(api.validateLead(custom({productId:'OSHIBORI',quantity:10000})),true);
 assert.equal(api.validateLead(custom({productId:'OSHIBORI',quantity:9999})),false);
 assert.equal(api.validateLead(custom({productId:'BM21',quantity:10000})),false,'BM21 özel kokuda 20.000 kuralı sürer');
 // Baskısız Oshibori'de aynı kural; kokusu sabit olan diğer baskısız ürünlerde ve ürünü belirsiz baskısız talepte yok.
 const blank=(extra={})=>custom({printMode:'unprinted',design:null,productId:'OSHIBORI',quantity:10000,...extra});
 assert.equal(api.validateLead(blank()),true);assert.equal(api.validateLead(blank({quantity:9750})),false);assert.equal(api.validateLead(blank({quantity:10100})),false,'tam koli');
 assert.equal(api.validateLead(blank({productId:'BM21',quantity:20000})),false);assert.equal(api.validateLead(blank({kind:'contact_request',productId:null,quantity:null})),false);
 const abroad=cartons=>foreign({printMode:'unprinted',design:null,productId:'OSHIBORI',kind:'contact_request',fragrance:null,quantity:250*cartons},{cartons,customFragrance:'Vanilla'});
 assert.equal(api.validateLead(abroad(36)),true);assert.equal(api.validateLead({...abroad(72),productId:'BM12',quantity:400*72}),false);
 {const db=database(),p=blank();await expect(await ingest(db,p),201);assert.equal(db.sql.prepare('SELECT custom_fragrance c FROM leads WHERE id=?').get(p.requestId).c,'Lavanta');}
 const db=database(),p=custom({customFragrance:'  Lavanta  '});await expect(await ingest(db,p),201);
 assert.equal(db.sql.prepare('SELECT custom_fragrance FROM leads WHERE id=?').get(p.requestId).custom_fragrance,'Lavanta');
 const t=lead();await expect(await ingest(db,t),201);
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);
 assert.equal(list.items.find(x=>x.id===p.requestId).customFragrance,'Lavanta');assert.equal(list.items.find(x=>x.id===p.requestId).fragrance,null);assert.equal(list.items.find(x=>x.id===t.requestId).customFragrance,null);
 // Veritabanı kısıtı da aynı kuralı korur.
 assert.throws(()=>db.sql.prepare("UPDATE leads SET custom_fragrance=? WHERE id=?").run('x'.repeat(61),p.requestId),/CHECK/);
 assert.throws(()=>db.sql.prepare("UPDATE leads SET custom_fragrance=NULL WHERE id=?").run(p.requestId),/CHECK/,'tam talepte koku ya da özel koku zorunlu');
});

// Denetim Y4: "Görsel yüklemeden fiyat al" (müşteri renk beyanı) akışından tam talep. Görsel/yazı yok;
// design yalnız {source:'declared', ground, inkCount 1–3}. Sahte değer ya da ek alan kabul edilmez.
test('declared (no image) design: exact shape, 1–3 inks, colored ground minimum; stored and listed as declared',async()=>{
 api.resetIpLimit?.();const declared=(design={},extra={})=>lead({design:{source:'declared',ground:'white',inkCount:2,...design},...extra});
 assert.equal(api.validateLead(declared()),true);assert.equal(api.validateLead(declared({ground:'colored'},{quantity:10000})),true);
 assert.equal(api.validateLead(declared({},{kind:'contact_request',quantity:null})),true);
 for(const bad of [declared({inkCount:0}),declared({inkCount:4}),declared({inkCount:'2'}),declared({inkCount:2.5}),declared({ground:'pantone'}),declared({source:'uploaded'}),declared({background:'#ffffff'}),declared({ground:'colored'},{quantity:9999}),declared({},{printMode:'unprinted',quantity:400}),lead({design:{source:'declared'}}),lead({design:{...lead().design,source:'declared'}})])assert.equal(api.validateLead(bad),false,JSON.stringify(bad.design)+' '+bad.quantity);
 const db=database(),p=declared({ground:'colored',inkCount:3},{quantity:10000});await expect(await ingest(db,p),201);
 const list=await expect(await api.handleAdminLeads(req('/api/admin/leads',undefined,'GET'),env,db,owner,now),200);
 assert.deepEqual(list.items.find(x=>x.id===p.requestId).design,{source:'declared',ground:'colored',inkCount:3});
});

// Denetim maddesi 3: kalıcı adres sınırı (Workers Rate Limiting bağlaması env.LEADS_RL).
test('durable per-address limiter blocks with 429; missing or failing binding never blocks a customer',async()=>{
 api.resetIpLimit?.();const db=database();
 const withIp=(p,ip)=>{const r=req('/api/leads',p);r.headers.set('cf-connecting-ip',ip);return r;};
 const keys=[];const limiter={async limit({key}){keys.push(key);return {success:key!=='192.0.2.9'};}};
 await expect(await api.handleLeadIngest(withIp(lead(),'192.0.2.9'),{...env,LEADS_RL:limiter},db,now),429);
 await expect(await api.handleLeadIngest(withIp(lead(),'192.0.2.10'),{...env,LEADS_RL:limiter},db,now),201);
 await expect(await api.handleLeadIngest(withIp(lead(),'192.0.2.11'),{...env,LEADS_RL:{async limit(){throw new Error('x');}}},db,now),201);
 assert.deepEqual(keys,['192.0.2.9','192.0.2.10']);
 api.resetIpLimit?.();
});


// Teklif kodu (0009): yalnız HL-XXXXXX biçimi kaydedilir, geçersiz kod talebi reddettirmez (NULL);
// ön teklif tutarı yalnız Türkiye tam talebinde; panelde yalnız sahip kodla arar, biçim sıkıdır.
test('quote code is stored only in strict form, invalid code becomes null; owner searches leads by code',async()=>{
 api.resetIpLimit?.();const db=database(),list=q=>api.handleAdminLeads(req('/api/admin/leads'+q,undefined,'GET'),env,db,owner,now);
 const good=lead({quoteCode:'HL-AB23CD',quoteTotal:{totalKurus:1234567,plateIncluded:false}}),bad=lead({quoteCode:'HL-AB1OCD'}),weird=lead({quoteCode:{x:1},quoteTotal:{totalKurus:-5,plateIncluded:true}}),none=lead();
 const partial=lead({kind:'contact_request',quoteCode:'HL-ZZ99ZZ',quoteTotal:{totalKurus:500,plateIncluded:true}});
 for(const p of [good,bad,weird,none,partial])assert.equal(api.validateLead(p),true);
 assert.equal(api.validateLead(lead({quoteCodeX:'HL-AB23CD'})),false,'bilinmeyen alan yine reddedilir');
 for(const p of [good,bad,weird,none,partial])await expect(await ingest(db,p),201);
 const rows=Object.fromEntries(db.sql.prepare('SELECT id,quote_code,quote_json FROM leads').all().map(r=>[r.id,r]));
 assert.equal(rows[good.requestId].quote_code,'HL-AB23CD');assert.deepEqual(JSON.parse(rows[good.requestId].quote_json),{totalKurus:1234567,plateIncluded:false});
 for(const p of [bad,weird,none])assert.equal(rows[p.requestId].quote_code,null);
 assert.equal(rows[weird.requestId].quote_json,null);assert.equal(rows[partial.requestId].quote_code,'HL-ZZ99ZZ');assert.equal(rows[partial.requestId].quote_json,null,'kısmi talepte tutar yok');
 const found=await expect(await list('?code=hl-ab23cd'),200);assert.deepEqual(found.items.map(x=>x.id),[good.requestId]);
 assert.equal(found.items[0].quoteCode,'HL-AB23CD');assert.deepEqual(found.items[0].quoteTotal,{totalKurus:1234567,plateIncluded:false});
 assert.deepEqual((await expect(await list('?code=HL-AB23CD&status=closed'),200)).items,[]);
 assert.deepEqual((await expect(await list('?code=HL-QQQQQQ'),200)).items,[]);
 for(const q of ['?code=HL-AB1OCD','?code=','?code=AB23CD','?code=HL-AB23CD&code=HL-AB23CD',"?code=HL-AB23CD'--"])await expect(await list(q),400);
 const all=await expect(await list(''),200);assert.equal(all.items.find(x=>x.id===none.requestId).quoteCode,null);assert.equal(all.items.find(x=>x.id===none.requestId).quoteTotal,null);
 // Yabancı talepte kod kaydedilir, TL tutar yok sayılır.
 const f=foreign({quoteCode:'HL-FFFFFF',quoteTotal:{totalKurus:100,plateIncluded:true}});assert.equal(api.validateLead(f),true);await expect(await ingest(db,f),201);
 assert.deepEqual({...db.sql.prepare('SELECT quote_code,quote_json FROM leads WHERE id=?').get(f.requestId)},{quote_code:'HL-FFFFFF',quote_json:null});
 // Sahip olmayan kodla arayamaz; müşteri tarafında kodla sorgu ucu yoktur.
 await expect(await api.handleAdminLeads(req('/api/admin/leads?code=HL-AB23CD',undefined,'GET'),env,db,{userId:'outsider'},now),403);
 await expect(await api.handleAdminLeads(req('/api/admin/leads?code=HL-AB23CD',undefined,'GET'),env,db,null,now),401);
 // Veritabanı kısıtı da biçimi korur.
 assert.throws(()=>db.sql.prepare("UPDATE leads SET quote_code='HL-abcdef' WHERE id=?").run(good.requestId),/CHECK/);
 assert.throws(()=>db.sql.prepare("UPDATE leads SET quote_json='{' WHERE id=?").run(good.requestId),/CHECK/);
 api.resetIpLimit?.();
});
test('reddedilen talebin gövdesi de okunur (bağlantı sonraki istek için sağlam kalır)',async()=>{
 const env={LEAD_COLLECTION_ENABLED:'true',LEAD_RETENTION_DAYS:'30',HOSTING:'own-cloudflare',ADMIN_USER_IDS:'["x@example.com"]'};
 for(const [headers,status] of [[{origin:'https://evil.example'},403],[{origin:'https://atolye.example'},400]]){
  const r=new Request('https://atolye.example/api/leads',{method:'POST',headers:{'content-type':'application/json',...headers},body:'{"heaterQuantity":99}'});
  assert.equal((await api.handleLeadIngest(r,env,{})).status,status);assert.equal(r.bodyUsed,true);
 }
});
test('tasarımda fiyat dayanağı (quoteGround, inkCount) isteğe bağlıdır ve sınırlıdır',()=>{
 const make=extra=>{const l=lead();return {...l,design:{...l.design,...extra}};};
 for(const ok of [{},{quoteGround:'white'},{quoteGround:'colored',inkCount:3},{inkCount:0},{inkCount:6}])assert.equal(api.validateLead(make(ok)),true,JSON.stringify(ok));
 for(const bad of [{quoteGround:'red'},{quoteGround:null},{inkCount:7},{inkCount:-1},{inkCount:'2'},{inkCount:null},{inkCount:1.5}])assert.equal(api.validateLead(make(bad)),false,JSON.stringify(bad));
});
