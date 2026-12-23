/* Kur, fiyat adımına girilince alınır ve müşteri o adımdayken süresi dolmadan arka planda yenilenir. Yurt dışında kullanılmaz. */
const oshiboriRatePanel=document.createElement('div');
oshiboriRatePanel.id='oshiboriRatePanel';oshiboriRatePanel.className='fragrancePriceSummary oshiboriRateSummary';oshiboriRatePanel.hidden=true;
const oshiboriRateText=document.createElement('p'),oshiboriRateRetry=document.createElement('button');
oshiboriRateText.setAttribute('role','status');oshiboriRateRetry.type='button';oshiboriRateRetry.className='outline';oshiboriRateRetry.textContent='TCMB kurunu yeniden dene';
oshiboriRatePanel.append(oshiboriRateText,oshiboriRateRetry);$('pricing').prepend(oshiboriRatePanel);
let oshiboriRateLoading=false;
function syncOshiboriRate(){const active=globalThis.selectedProductId==='OSHIBORI'&&!globalThis.HLI18n?.abroad;oshiboriRatePanel.hidden=!active;if(!active)return;const rate=OshiboriFX.get();oshiboriRateText.textContent=rate?OshiboriFX.note(rate)+' · Ürün satırı toplamı kuruşa yuvarlanır.':oshiboriRateLoading?'TCMB döviz satış kuru alınıyor…':'Güncel TCMB kuru alınmadan fiyat hesaplanmaz.';oshiboriRateRetry.hidden=!!rate;oshiboriRateRetry.disabled=oshiboriRateLoading;}
async function ensureOshiboriRate(){if(globalThis.selectedProductId!=='OSHIBORI'||oshiboriRateLoading)return;syncOshiboriRate();if(OshiboriFX.get()){renewOshiboriRate();return;}oshiboriRateLoading=true;syncOshiboriRate();try{await OshiboriFX.request();if(globalThis.selectedProductId==='OSHIBORI'){invalidateQuote();latest=null;syncCommercialLabels();calculate();}}catch(error){if(globalThis.selectedProductId==='OSHIBORI'){latest=null;invalidateQuote();$('breakdown').textContent=error.message;}}finally{oshiboriRateLoading=false;syncOshiboriRate();}}
// Kur aynıysa ekranda hiçbir şey değişmez; değiştiyse fiyat adımında tutar yeni kurla yazılır. Hazırlanmış teklif değiştirilmez.
async function renewOshiboriRate(){
 if(globalThis.selectedProductId!=='OSHIBORI'||globalThis.HLI18n?.abroad||oshiboriRateLoading||document.hidden||typeof step==='undefined'||step!==2||OshiboriFX.remaining()>60000)return;
 const before=OshiboriFX.get();if(!before)return ensureOshiboriRate();
 try{const rate=await OshiboriFX.request(true);if(rate.rate!==before.rate&&step===2&&globalThis.selectedProductId==='OSHIBORI'){invalidateQuote();latest=null;syncCommercialLabels();calculate();}syncOshiboriRate();}catch{/* bugün alınan kur kullanılmaya devam eder */}
}
if(typeof setInterval==='function')setInterval(renewOshiboriRate,15000);
document.addEventListener?.('visibilitychange',renewOshiboriRate);
oshiboriRateRetry.onclick=()=>ensureOshiboriRate();
syncOshiboriRate();
