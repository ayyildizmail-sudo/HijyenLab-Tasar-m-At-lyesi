/* TCMB USD selling snapshot. Tarayıcıda kur saklanmaz; TCMB'ye ulaşılamazsa sunucu son yayımlanan kuru tarihiyle verir. */
(function(root){'use strict';
let snapshot=null,pending=null;
function today(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
// Kur, alındığı gün (İstanbul) boyunca geçerlidir; hazırlanmış teklif ekranda beklerken düşmez. Tazelemeyi remaining() yönetir.
function valid(value,now=new Date()){
 if(!value||value.currency!=='USD'||value.baseCurrency!=='TRY'||value.rateType!=='ForexSelling'||value.source!=='TCMB'||value.sourceUrl!=='https://www.tcmb.gov.tr/kurlar/today.xml'||!Number.isFinite(value.rate)||value.rate<=0||value.rate>100000||value.requestedDate!==today(now))return false;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value.rateDate)||value.rateDate>value.requestedDate||!Number.isFinite(Date.parse(value.fetchedAt))||today(new Date(value.fetchedAt))!==value.requestedDate||Date.parse(value.fetchedAt)>now.getTime()+60000)return false;
 if(!Number.isFinite(Date.parse(value.rateDate+'T00:00:00Z')))return false;
 if(new Date(value.rateDate+'T00:00:00Z').toISOString().slice(0,10)!==value.rateDate)return false;
 const age=(Date.parse(value.requestedDate)-Date.parse(value.rateDate))/86400000;
 return age>=0&&age<=10&&value.isPreviousPublication===(value.rateDate<value.requestedDate);
}
function get(){return valid(snapshot)?snapshot:null;}
function accept(value){if(!valid(value))throw Error('Güncel TCMB döviz satış kuru doğrulanamadı.');snapshot=Object.freeze({...value});return snapshot;}
// force: kur hâlâ geçerliyken de sunucudan yenisini alır (süre dolmadan arka planda yenileme).
async function request(force=false){if(!force&&get())return get();if(pending)return pending;pending=(async()=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const response=await fetch('/api/exchange-rate',{cache:'no-store',credentials:'same-origin',signal:controller.signal});if(!response.ok)throw Error('TCMB kuru alınamadı. Fiyat oluşturulmadı; yeniden deneyin.');return accept(await response.json());}finally{clearTimeout(timer);}})();try{return await pending;}finally{pending=null;}}
// Yenileme zamanına kalan süre (ms): 5 dakika ya da 15:30 yayını; hangisi önceyse. Kur yoksa 0.
function remaining(now=new Date()){if(!valid(snapshot,now))return 0;const fetched=Date.parse(snapshot.fetchedAt),cutoff=Date.parse(snapshot.requestedDate+'T15:30:00+03:00');return Math.max(0,Math.min(fetched+300000,fetched<cutoff?cutoff:Infinity)-now.getTime());}
function note(value){return value?.source==='TCMB'&&Number.isFinite(value.rate)?'Birim: 1 USD + KDV · TCMB döviz satış: '+value.rate.toLocaleString('tr-TR',{minimumFractionDigits:4,maximumFractionDigits:6})+' TL · Kur tarihi: '+value.rateDate+(value.isPreviousPublication?' (son yayımlanan kur)':''):'';}
const api=Object.freeze({today,valid,get,accept,request,remaining,note});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OshiboriFX=api;
})(typeof globalThis!=='undefined'?globalThis:this);
