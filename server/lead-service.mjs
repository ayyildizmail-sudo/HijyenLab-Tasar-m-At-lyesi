import { guardTransmission } from '../lib/content-safety-server.mjs';
import { COMMERCIAL_RULES } from './commercial-rules.generated.mjs';
// Same-Site lead intake and opt-in aggregate analytics. Server authorization is mandatory.
export const LEAD_CONSENT_VERSION='lead-v1',ANALYTICS_CONSENT_VERSION='analytics-v1';
export const EVENTS=Object.freeze(['visit','design_started','design_ready','fragrance_selected','quote_viewed','whatsapp_clicked','phone_clicked']);
export const STATUSES=Object.freeze(['new','contacted','quote_sent','closed']);
// Product ids, scents, minimums and carton sizes come from the catalog (generated copy).
const PRODUCTS=COMMERCIAL_RULES.products,FRAGRANCES=COMMERCIAL_RULES.fragrances;
// Must match frontend/heater-offer.js (checked by tests/heater-offer.test.cjs).
export const HEATER_EXCLUDED=Object.freeze(['BM21']),HEATER_MAX=20;
// Foreign-market requests (?lang≠tr): no TL price, cartons instead of units, country, e-mail required.
export const FOREIGN_LANGS=Object.freeze(['en','de','fr','es','ru','ro','ar','el','bg','it']),PALLET_CARTONS=36,CUSTOM_FRAGRANCE_CARTONS=72,MAX_CARTONS=2000;
// Özel koku alt sınırı ürüne göre (frontend/fragrance.js → commercial-rules.generated.mjs): Oshibori 10.000 adet / 1 palet, diğerleri 20.000 adet / 2 palet.
export function customFragranceMinimum(productId){return COMMERCIAL_RULES.customFragranceMinimum[productId]??COMMERCIAL_RULES.customFragranceMinimum.BM12;}
export function customFragranceCartons(productId){return (COMMERCIAL_RULES.customFragrancePallets[productId]??COMMERCIAL_RULES.customFragrancePallets.BM12)*PALLET_CARTONS;}
// Teklif kodu (frontend/reorder.js): yalnız bu biçim kaydedilir; geçersiz ya da eksik kod talebi reddetmez, NULL yazılır.
// Kodla herkese açık sorgu yoktur; kod yalnız yetkili panelde aranır.
export const QUOTE_CODE=/^HL-[A-HJ-NP-Z2-9]{6}$/,MAX_QUOTE_KURUS=100000000000;
export function quoteCode(value){return typeof value==='string'&&QUOTE_CODE.test(value)?value:null;}
// Müşteri ekranındaki ön teklif tutarı (kuruş, KDV hariç) ve klişenin dahil olup olmadığı. Yalnız Türkiye tam talebinde;
// yurt dışında TL fiyat yoktur. Geçersizse NULL. Sunucu bu tutarı doğrulamaz: panelde "müşteri ekranı" diye gösterilir.
export function quoteTotal(lead){const q=lead?.quoteTotal;return !!lead&&lead.kind==='complete'&&!Object.hasOwn(lead,'market')&&exact(q,['totalKurus','plateIncluded'])&&Number.isSafeInteger(q.totalKurus)&&q.totalKurus>=1&&q.totalKurus<=MAX_QUOTE_KURUS&&typeof q.plateIncluded==='boolean'?{totalKurus:q.totalKurus,plateIncluded:q.plateIncluded}:null;}
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,DAY=86400000;
export function adminIds(env={}){try{const ids=JSON.parse(env.ADMIN_USER_IDS||'[]');return Array.isArray(ids)&&ids.length>0&&ids.length<=10&&ids.every(x=>typeof x==='string'&&x.length>0&&x.length<=256&&x.trim()===x)?ids:[];}catch{return [];}}
const days=(value,max)=>typeof value==='string'&&/^\d+$/.test(value)&&+value>=1&&+value<=max?+value:null;
export function capabilities(env={}){const configured=adminIds(env).length>0,leadRetentionDays=days(env.LEAD_RETENTION_DAYS,365),analyticsRetentionDays=days(env.ANALYTICS_RETENTION_DAYS,90);return {leadEnabled:configured&&env.LEAD_COLLECTION_ENABLED==='true'&&leadRetentionDays!==null,analyticsEnabled:configured&&env.ANALYTICS_ENABLED==='true'&&analyticsRetentionDays!==null,imagesEnabled:false,emailEnabled:false,leadConsentVersion:LEAD_CONSENT_VERSION,analyticsConsentVersion:ANALYTICS_CONSENT_VERSION};}
export function ownerAllowed(identity,env={}){return !!identity&&typeof identity.userId==='string'&&adminIds(env).includes(identity.userId);}
function reply(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'}});}
const error=(code,status)=>reply({error:code},status);
function ownerError(identity,env){return !identity?error('authentication_required',401):!ownerAllowed(identity,env)?error('forbidden',403):null;}
function mutationAllowed(request){return request.headers.get('origin')===new URL(request.url).origin&&(!request.headers.get('sec-fetch-site')||request.headers.get('sec-fetch-site')==='same-origin');}
function exact(value,keys){return !!value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&Object.keys(value).every(k=>keys.includes(k));}
const text=(v,max,min=0)=>typeof v==='string'&&v.length<=max&&v.trim().length>=min&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(v);
const color=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const uuid=v=>typeof v==='string'&&UUID.test(v);
async function body(request,max=16384){if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get('content-type')||''))throw Error('type');const length=request.headers.get('content-length');if(length!==null&&(!/^\d+$/.test(length)||+length>max))throw Error('body');if(!request.body)throw Error('body');const reader=request.body.getReader(),chunks=[];let size=0;try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw Error('body');}chunks.push(value);}}finally{reader.releaseLock();}const data=new Uint8Array(size);let offset=0;for(const chunk of chunks){data.set(chunk,offset);offset+=chunk.length;}return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));}
function consent(value,version){return exact(value,['accepted','version'])&&value.accepted===true&&value.version===version;}
// groundPantone (isteğe bağlı): müşterinin yazdığı zemin Pantone kodu; klişe sayımında zemin rengi olarak kullanılır.
// originalInkCount (isteğe bağlı, 1–12): önizleme için renkleri uyarlanan logonun özgün renk sayısı.
function validateDesign(value){const hasTextStyle=Object.hasOwn(value||{},'frontTextStyle'),hasGroundPantone=Object.hasOwn(value||{},'groundPantone'),hasOriginalInks=Object.hasOwn(value||{},'originalInkCount');return exact(value,['background','frontInkColors','frontText','frontFont','rearText','rearInkColor','qrEnabled','qrUrl',...(hasTextStyle?['frontTextStyle']:[]),...(hasGroundPantone?['groundPantone']:[]),...(hasOriginalInks?['originalInkCount']:[])])&&(!hasOriginalInks||(Number.isInteger(value.originalInkCount)&&value.originalInkCount>=1&&value.originalInkCount<=12))&&(!hasGroundPantone||(text(value.groundPantone,40,1)&&!/[\r\n\t]/.test(value.groundPantone)))&&(!hasTextStyle||(['simple','classic','bold'].includes(value.frontTextStyle)&&value.frontFont===(value.frontTextStyle==='classic'?'serif':'sans-serif')&&text(value.frontText,240,1)))&&color(value.background)&&Array.isArray(value.frontInkColors)&&value.frontInkColors.length<=8&&value.frontInkColors.every(color)&&text(value.frontText,500)&&['sans-serif','serif','monospace','cursive'].includes(value.frontFont)&&text(value.rearText,1000)&&(value.rearInkColor===''||color(value.rearInkColor))&&typeof value.qrEnabled==='boolean'&&text(value.qrUrl,2048);}
// Görselsiz fiyat akışı (müşteri renk beyanı, frontend/declared-quote.js): görsel ve yazı yok;
// yalnız zemin (beyaz/renkli) ve toplam baskı rengi 1–3. Başka alan ya da değer kabul edilmez.
function validateDeclaredDesign(value){return exact(value,['source','ground','inkCount'])&&value.source==='declared'&&['white','colored'].includes(value.ground)&&Number.isInteger(value.inkCount)&&value.inkCount>=1&&value.inkCount<=3;}
const declaredDesign=value=>!!value&&typeof value==='object'&&value.source==='declared';
function validateMarket(value){
 const m=value.market;if(!exact(m,['lang','country','cartons','customFragrance']))return false;
 // Türkçe konuşan yurt dışı müşteri (?teslim=yurtdisi): lang tr olabilir, ülke Türkiye olamaz.
 if(!(FOREIGN_LANGS.includes(m.lang)||m.lang==='tr')||typeof m.country!=='string'||!/^[A-Z]{2}$/.test(m.country)||(m.lang==='tr'&&m.country==='TR')||!text(m.customFragrance,60))return false;
 if(!Number.isSafeInteger(m.cartons)||m.cartons<1||m.cartons>MAX_CARTONS)return false;
 const carton=value.productId===null?null:COMMERCIAL_RULES.cartons[value.productId];if(!carton||value.quantity!==m.cartons*carton)return false;
 if(m.customFragrance.trim()&&(m.cartons<customFragranceCartons(value.productId)||value.fragrance!==null||value.kind!=='contact_request'||value.printMode!=='printed'))return false;
 return true;
}
export function validateLead(value){
 const hasHeater=Object.hasOwn(value||{},'heaterQuantity'),hasMarket=Object.hasOwn(value||{},'market'),hasCustom=Object.hasOwn(value||{},'customFragrance'),hasCode=Object.hasOwn(value||{},'quoteCode'),hasTotal=Object.hasOwn(value||{},'quoteTotal');
 // quoteCode/quoteTotal isteğe bağlıdır ve talebi hiçbir zaman reddettirmez (geçersizse NULL kaydedilir).
 if(!exact(value,['requestId','kind','printMode','consent','productId','quantity','fragrance','contact','design',...(hasHeater?['heaterQuantity']:[]),...(hasMarket?['market']:[]),...(hasCustom?['customFragrance']:[]),...(hasCode?['quoteCode']:[]),...(hasTotal?['quoteTotal']:[])])||!['printed','unprinted'].includes(value.printMode)||!uuid(value.requestId)||!['complete','contact_request'].includes(value.kind)||!consent(value.consent,LEAD_CONSENT_VERSION))return false;
 const partial=value.kind==='contact_request';
 // Türkiye özel koku ("Diğer"): isteğe bağlı, en çok 60 karakter; yurt dışında market.customFragrance kullanılır.
 // Doluysa standart koku boş, baskılı ürün ve (adet biliniyorsa) ürünün özel koku alt sınırı (Oshibori 10.000, diğerleri 20.000 adet); tam talepte adet zorunlu.
 if(hasCustom&&(hasMarket||!text(value.customFragrance,60)))return false;
 const custom=hasCustom?value.customFragrance.trim():'';
 if(custom&&(value.fragrance!==null||value.printMode!=='printed'||(value.quantity!==null&&value.quantity<customFragranceMinimum(value.productId))))return false;
 if(!(PRODUCTS.includes(value.productId)||(partial&&value.productId===null))||!((Number.isInteger(value.quantity)&&value.quantity>=1&&value.quantity<=1000000)||(partial&&value.quantity===null))||!(FRAGRANCES.includes(value.fragrance)||((partial||custom)&&value.fragrance===null))||!(value.printMode==='unprinted'?value.design===null:((declaredDesign(value.design)?validateDeclaredDesign(value.design):validateDesign(value.design))||(partial&&value.design===null))))return false;
 if(value.printMode==='unprinted'&&COMMERCIAL_RULES.unprintedFragrance[value.productId]&&value.fragrance!==null&&value.fragrance!==COMMERCIAL_RULES.unprintedFragrance[value.productId])return false;
 if(value.printMode==='unprinted'&&value.quantity!==null){const carton=COMMERCIAL_RULES.cartons[value.productId];if(!carton||value.quantity<carton||value.quantity%carton!==0)return false;}
 if(hasMarket&&!validateMarket(value))return false;
 if(!hasMarket&&value.printMode==='printed'&&!partial&&value.quantity<COMMERCIAL_RULES.minimumWhite[value.productId])return false;
 // Renkli zemin beyanında renkli zemin alt sınırı uygulanır (beyan edilen zemin ticari bilgidir).
 if(!hasMarket&&!partial&&declaredDesign(value.design)&&value.design.ground==='colored'&&value.quantity<COMMERCIAL_RULES.minimumColored[value.productId])return false;
 // Optional towel warmer request: 1–20 units, never with BM21, never part of the quote total.
 if(hasHeater&&value.heaterQuantity!==null&&(!Number.isSafeInteger(value.heaterQuantity)||value.heaterQuantity<1||value.heaterQuantity>HEATER_MAX||value.productId===null||HEATER_EXCLUDED.includes(value.productId)))return false;
 const c=value.contact;if(!exact(c,['companyName','contactName','phone','email','province','district'])||!text(c.companyName,120,partial&&!hasMarket?0:1)||!text(c.contactName,120,1)||!text(c.email,254)||!text(c.province,80)||!text(c.district,80))return false;
 const phoneOk=text(c.phone,32,1)&&/^\+?[0-9 ()-]+$/.test(c.phone)&&c.phone.replace(/\D/g,'').length>=7&&c.phone.replace(/\D/g,'').length<=15,emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email);
 // Foreign: e-mail required, phone optional, no Turkish province/district. Turkish: phone required, e-mail optional.
 if(hasMarket)return emailOk&&(c.phone===''||phoneOk)&&c.province===''&&c.district==='';
 return phoneOk&&(c.email===''||emailOk);
}
function canonical(value){if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));return value;}
async function digest(value){const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical(value))));return [...new Uint8Array(data)].map(v=>v.toString(16).padStart(2,'0')).join('');}
function successful(results){if(!Array.isArray(results)||results.some(r=>r.success===false))throw Error('database');return results;}
export function handleCapabilities(request,env){if(request.method!=='GET')return error('method_not_allowed',405);return reply(capabilities(env));}
// moderationOptions is server-only dependency injection; routes never populate it from client/env.
// Per-address brake against scripted floods. In-memory per Worker instance, so it is a first line only:
// a Cloudflare WAF rate-limit rule (and optionally Turnstile) is the durable control at go-live.
// The address is kept only in memory for the window and is never stored in the database.
export const IP_WINDOW_MS=10*60*1000,IP_MAX=5;
// Sel durumunda gerçek müşteri kilitlenmesin (denetim maddesi 3): dakikada 20'yi aşan talepler reddedilmez,
// "tekrar/şüpheli" (is_repeat=1) olarak kaydedilir; panelde rozetle görünür, bildirim e-postası gitmez.
// Yalnız dakikada 200'ü aşan aşırı selde 429 (veritabanı kotasını korur). Aynı telefon/e-posta 24 saatte 3'ten fazla gelirse de is_repeat=1.
export const GLOBAL_PER_MINUTE=20,GLOBAL_HARD_PER_MINUTE=200,PHONE_REPEAT_AFTER=3;
// Kalıcı, adres başına sınır: Cloudflare Workers Rate Limiting bağlaması (env.LEADS_RL / env.FRAGRANCE_RL).
// Bağlama yoksa (yerel geliştirme) ya da hata verirse yalnız bellek içi fren kalır; müşteri hiçbir zaman bu yüzden engellenmez.
export async function durableAllowed(limiter,key){if(!limiter||typeof limiter.limit!=='function'||!key)return true;try{const r=await limiter.limit({key:String(key)});return !r||r.success!==false;}catch{return true;}}
const ipHits=new Map();
export function ipAllowed(ip,now=Date.now()){if(!ip)return true;for(const [k,v] of ipHits)if(v.every(ts=>now-ts>=IP_WINDOW_MS))ipHits.delete(k);const hits=(ipHits.get(ip)||[]).filter(ts=>now-ts<IP_WINDOW_MS);if(hits.length>=IP_MAX){ipHits.set(ip,hits);return false;}hits.push(now);ipHits.set(ip,hits);return true;}
export function resetIpLimit(){ipHits.clear();}
export async function handleLeadIngest(request,env,db,now=Date.now(),moderationOptions={},hooks={}){
 if(request.method!=='POST')return error('method_not_allowed',405);if(!capabilities(env).leadEnabled)return error('collection_disabled',503);if(!mutationAllowed(request))return error('origin_not_allowed',403);if(!ipAllowed(request.headers.get('cf-connecting-ip'),now))return error('rate_limited',429);if(!(await durableAllowed(env?.LEADS_RL,request.headers.get('cf-connecting-ip'))))return error('rate_limited',429);if(new URL(request.url).search)return error('invalid_request',400);
 let value;try{value=await body(request);}catch{return error('invalid_request',400);}if(!validateLead(value))return error('invalid_request',400);
 const moderation=await guardTransmission(value,{localOnly:true,...moderationOptions});
 if(!moderation.allowed)return error(moderation.state==='blocked'?'content_blocked':moderation.state==='review_needed'?'content_review_needed':'content_check_unavailable',moderation.state==='blocked'?422:moderation.state==='review_needed'?409:503);
 const id=value.requestId.toLowerCase(),phone=value.contact.phone.replace(/\D/g,'')||'e:'+value.contact.email.trim().toLowerCase(),market=value.market||null,total=quoteTotal(value),expires=now+days(env.LEAD_RETENTION_DAYS,365)*DAY;
 // Expired requests are deleted whenever a new one arrives, not only when the admin panel is opened.
 try{await purgeExpired(db,now);const hash=await digest({...value,requestId:id}),results=successful(await db.batch([
  db.prepare(`INSERT INTO leads (id,kind,print_mode,created_at,expires_at,status,revision,product_id,quantity,fragrance,contact_json,design_json,phone_key,consent_version,payload_hash,heater_quantity,lang,market_json,custom_fragrance,quote_code,quote_json,is_repeat) SELECT ?,?,?,?,?,'new',0,?,?,?,?,?,?,?,?,?,?,?,?,?,?,((SELECT COUNT(*) FROM leads WHERE phone_key=? AND created_at>=?)>=${PHONE_REPEAT_AFTER} OR (SELECT COUNT(*) FROM leads WHERE created_at>=?)>=${GLOBAL_PER_MINUTE}) WHERE (SELECT COUNT(*) FROM leads WHERE created_at>=?)<${GLOBAL_HARD_PER_MINUTE} ON CONFLICT(id) DO NOTHING`).bind(id,value.kind,value.printMode,now,expires,value.productId,value.quantity,value.fragrance,JSON.stringify(value.contact),value.design===null?null:JSON.stringify(value.design),phone,LEAD_CONSENT_VERSION,hash,value.heaterQuantity??null,market?market.lang:'tr',market?JSON.stringify({country:market.country,cartons:market.cartons,customFragrance:market.customFragrance.trim()}):null,(value.customFragrance||'').trim()||null,quoteCode(value.quoteCode),total?JSON.stringify(total):null,phone,now-DAY,now-60000,now-60000),
  db.prepare('SELECT id,payload_hash,expires_at,is_repeat FROM leads WHERE id=?').bind(id)
 ]));const row=results[1].results?.[0];if(!row)return error('rate_limited',429);if(row.payload_hash!==hash)return error('idempotency_conflict',409);if(row.expires_at<=now)return error('request_expired',409);const created=results[0].meta?.changes!==0;
 // Tekrar talep (aynı telefon/e-posta, 24 saatte 3'ten fazla) bildirime 'repeat' işaretiyle iletilir; e-posta gitmez.
 if(created&&typeof hooks.onCreated==='function'){try{await hooks.onCreated(value,id,now,{repeat:row.is_repeat===1});}catch{}}
 return reply({accepted:true,requestId:id},created?201:200);
 }catch{return error('service_unavailable',503);}
}
export function validateAnalytics(value){return exact(value,['eventId','sessionId','consent','event','productId'])&&uuid(value.eventId)&&uuid(value.sessionId)&&consent(value.consent,ANALYTICS_CONSENT_VERSION)&&EVENTS.includes(value.event)&&(value.productId===null||PRODUCTS.includes(value.productId));}
export async function handleAnalytics(request,env,db,now=Date.now()){
 if(request.method!=='POST')return error('method_not_allowed',405);if(!capabilities(env).analyticsEnabled)return error('collection_disabled',503);if(!mutationAllowed(request))return error('origin_not_allowed',403);if(new URL(request.url).search)return error('invalid_request',400);
 let value;try{value=await body(request,1024);}catch{return error('invalid_request',400);}if(!validateAnalytics(value))return error('invalid_request',400);
 const id=value.eventId.toLowerCase(),session=value.sessionId.toLowerCase(),day=new Date(now).toISOString().slice(0,10),key=[day,session,value.event,value.productId||'-'].join('|');
 try{const results=successful(await db.batch([
  db.prepare(`INSERT OR IGNORE INTO lead_analytics_events (event_id,session_id,event_name,product_id,day,occurred_at,expires_at,dedup_key,consent_version) SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM lead_analytics_events WHERE occurred_at>=?)<600 AND (SELECT COUNT(*) FROM lead_analytics_events WHERE session_id=? AND occurred_at>=?)<60`).bind(id,session,value.event,value.productId,day,now,now+days(env.ANALYTICS_RETENTION_DAYS,90)*DAY,key,ANALYTICS_CONSENT_VERSION,now-60000,session,now-60000),
  db.prepare('SELECT event_id,session_id,event_name,product_id,dedup_key FROM lead_analytics_events WHERE event_id=? OR dedup_key=?').bind(id,key)
 ]));const rows=results[1].results||[],existing=rows.find(r=>r.event_id===id);if(existing&&(existing.session_id!==session||existing.event_name!==value.event||existing.product_id!==value.productId||existing.dedup_key!==key))return error('idempotency_conflict',409);if(!rows.some(r=>r.dedup_key===key))return error('rate_limited',429);return reply({accepted:true,eventId:id});
 }catch{return error('service_unavailable',503);}
}
export async function purgeExpired(db,now=Date.now()){return successful(await db.batch([db.prepare('DELETE FROM lead_status_audit WHERE lead_id IN (SELECT id FROM leads WHERE expires_at<=?)').bind(now),db.prepare('DELETE FROM leads WHERE expires_at<=?').bind(now),db.prepare('DELETE FROM lead_analytics_events WHERE expires_at<=?').bind(now)]));}
function leadRow(row){return {id:row.id,kind:row.kind,printMode:row.print_mode,createdAt:row.created_at,expiresAt:row.expires_at,status:row.status,revision:row.revision,productId:row.product_id,quantity:row.quantity,fragrance:row.fragrance,contact:JSON.parse(row.contact_json),design:row.design_json===null?null:JSON.parse(row.design_json),heaterQuantity:row.heater_quantity??null,lang:row.lang??'tr',market:row.market_json?JSON.parse(row.market_json):null,isRepeat:row.is_repeat===1,customFragrance:row.custom_fragrance??null,quoteCode:row.quote_code??null,quoteTotal:row.quote_json?JSON.parse(row.quote_json):null};}
export async function handleAdminLeads(request,env,db,identity,now=Date.now()){
 const denied=ownerError(identity,env);if(denied)return denied;if(request.method!=='GET')return error('method_not_allowed',405);
 const q=new URL(request.url).searchParams;if([...q.keys()].some(k=>!['offset','limit','status','code'].includes(k))||[...q.keys()].length!==new Set(q.keys()).size)return error('invalid_request',400);const offset=q.get('offset')||'0',limit=q.get('limit')||'25',status=q.get('status'),rawCode=q.get('code');
 // Teklif koduyla arama (yalnız yetkili sahip): büyük/küçük harf ve boşluk tolere edilir, biçim sıkıdır.
 const code=rawCode===null?null:quoteCode(rawCode.trim().toUpperCase());if(!/^\d+$/.test(offset)||+offset>10000||!/^\d+$/.test(limit)||+limit<1||+limit>50||(status&&!STATUSES.includes(status))||(rawCode!==null&&!code))return error('invalid_request',400);
 try{await purgeExpired(db,now);const result=await db.prepare('SELECT * FROM leads WHERE expires_at>?'+(status?' AND status=?':'')+(code?' AND quote_code=?':'')+' ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?').bind(now,...(status?[status]:[]),...(code?[code]:[]),+limit+1,+offset).all();if(result.success===false)throw Error('db');const rows=result.results;return reply({items:rows.slice(0,+limit).map(leadRow),nextOffset:rows.length>+limit?+offset+(+limit):null});}catch{return error('service_unavailable',503);}
}
export async function handleAdminStatus(request,env,db,identity,id,now=Date.now()){
 const denied=ownerError(identity,env);if(denied)return denied;if(request.method!=='PATCH')return error('method_not_allowed',405);if(!mutationAllowed(request))return error('origin_not_allowed',403);if(!uuid(id)||new URL(request.url).search)return error('invalid_request',400);
 let value;try{value=await body(request,256);}catch{return error('invalid_request',400);}if(!exact(value,['status','revision'])||!STATUSES.includes(value.status)||!Number.isSafeInteger(value.revision)||value.revision<0||value.revision>=Number.MAX_SAFE_INTEGER)return error('invalid_request',400);
 try{const results=successful(await db.batch([
  db.prepare('INSERT INTO lead_status_audit (lead_id,actor_id,changed_at,from_status,to_status,from_revision) SELECT id,?,?,status,?,revision FROM leads WHERE id=? AND revision=? AND expires_at>?').bind(identity.userId,now,value.status,id,value.revision,now),
  db.prepare('UPDATE leads SET status=?,revision=revision+1 WHERE id=? AND revision=? AND expires_at>?').bind(value.status,id,value.revision,now),
  db.prepare('SELECT id,status,revision FROM leads WHERE id=? AND expires_at>?').bind(id,now)
 ]));const row=results[2].results?.[0];if(!row)return error('not_found',404);if(results[1].meta?.changes!==1)return error('revision_conflict',409);return reply({updated:true,id:row.id,status:row.status,revision:row.revision});}catch{return error('service_unavailable',503);}
}
export async function handleAdminStats(request,env,db,identity,now=Date.now()){
 const denied=ownerError(identity,env);if(denied)return denied;if(request.method!=='GET')return error('method_not_allowed',405);const q=new URL(request.url).searchParams,window=q.get('days')||'30';if([...q.keys()].some(k=>k!=='days')||q.getAll('days').length>1||!/^\d+$/.test(window)||+window<1||+window>90)return error('invalid_request',400);
 try{await purgeExpired(db,now);const results=successful(await db.batch([
  db.prepare('SELECT COUNT(DISTINCT session_id) AS count FROM lead_analytics_events WHERE occurred_at>=? AND expires_at>?').bind(now-(+window)*DAY,now),
  db.prepare('SELECT event_name,COUNT(DISTINCT session_id) AS count FROM lead_analytics_events WHERE occurred_at>=? AND expires_at>? GROUP BY event_name').bind(now-(+window)*DAY,now),
  db.prepare('SELECT day,event_name,COUNT(DISTINCT session_id) AS count FROM lead_analytics_events WHERE occurred_at>=? AND expires_at>? GROUP BY day,event_name ORDER BY day').bind(now-(+window)*DAY,now)
 ]));const counts=Object.fromEntries(EVENTS.map(e=>[e,0])),daily=new Map();for(const row of results[1].results)if(EVENTS.includes(row.event_name))counts[row.event_name]=row.count;for(const row of results[2].results){if(!daily.has(row.day))daily.set(row.day,Object.fromEntries(EVENTS.map(e=>[e,0])));if(EVENTS.includes(row.event_name))daily.get(row.day)[row.event_name]=row.count;}const cap=capabilities(env);return reply({windowDays:+window,retentionDays:days(env.ANALYTICS_RETENTION_DAYS,90),collectionEnabled:cap.leadEnabled,analyticsEnabled:cap.analyticsEnabled,emailEnabled:false,imagesEnabled:false,sessionCount:results[0].results[0].count,counts,byDay:[...daily].map(([day,counts])=>({day,counts})),meaning:'anonymous_session_stage_reach'});}catch{return error('service_unavailable',503);}
}
