/* YALNIZ ÖNİZLEME: burada sunucu olmadığı için sabit ÖRNEK kur verir. Kurulum paketinde ve yayın dalında bu dosya yoktur. */
(function(){'use strict';
const real=window.fetch.bind(window);
window.fetch=function(input,init){
 if(String(input&&input.url||input)!=='/api/exchange-rate')return real(input,init);
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 return Promise.resolve(new Response(JSON.stringify({currency:'USD',baseCurrency:'TRY',rateType:'ForexSelling',source:'TCMB',sourceUrl:'https://www.tcmb.gov.tr/kurlar/today.xml',rate:51.5492,rateDate:day,requestedDate:day,fetchedAt:new Date().toISOString(),isPreviousPublication:false}),{headers:{'Content-Type':'application/json'}}));
};
})();
