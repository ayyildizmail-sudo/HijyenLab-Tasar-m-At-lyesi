/* Explicit mode switch. Printed source/design stays in memory only while browsing blank products. */
let printedModeMemory=null;
const printedDesignHeading=document.querySelector('#design h1').textContent;
const printedQuoteNote=document.querySelector('.simpleQuoteNote').textContent;
const printedProductReview=document.querySelector('#productReview p').textContent;
globalThis.selectedPrintMode='printed';
const modePicker=document.createElement('fieldset');modePicker.className='printModePicker';modePicker.innerHTML='<legend>Nasıl istersiniz?</legend><label><input type="radio" name="printMode" value="printed" checked> Logolu / Baskılı</label><label><input type="radio" name="printMode" value="unprinted"> Baskısız</label><p id="unprintedInfo" class="hint" hidden>Beyaz, baskısız ambalaj · Flambeau kokulu · Klişe bedeli yok. En az 1 koli.</p>';
document.querySelector('.productPicker').append(modePicker);
const cartonLabel=document.createElement('label');cartonLabel.id='cartonQtyField';cartonLabel.hidden=true;cartonLabel.append('Koli sayısı');const cartonInput=document.createElement('input');cartonInput.id='cartonQty';cartonInput.type='number';cartonInput.min='1';cartonInput.step='1';cartonInput.value='1';cartonLabel.append(cartonInput);$('qty').closest('label').before(cartonLabel);
const cartonNote=document.createElement('p');cartonNote.id='cartonQtyNote';cartonNote.className='hint';cartonNote.setAttribute('aria-live','polite');cartonLabel.after(cartonNote);
const maxCartons=()=>Math.floor(productRules().maxQuantity/productRules().unitsPerBox);
/* Kutudaki sayı ile fiyatlanan adet hep aynı olmalı: geçersiz değer fiyata yansımaz, kutudan çıkınca geçerli koliye düzeltilir. */
cartonInput.oninput=()=>{const raw=cartonInput.value,n=raw===''?NaN:Number(raw),max=maxCartons();
 if(Number.isInteger(n)&&n>=1&&n<=max){cartonNote.textContent='';state.requestedQuantity=n*productRules().unitsPerBox;invalidateQuote();calculate();return;}
 cartonNote.textContent=Number.isFinite(n)&&n>max?'En fazla '+max.toLocaleString('tr-TR')+' koli seçilebilir.':'Koli sayısı 1 veya daha büyük bir tam sayı olmalıdır.';};
function fixCartons(){const raw=cartonInput.value,n=raw===''?NaN:Number(raw),max=maxCartons();if(Number.isInteger(n)&&n>=1&&n<=max)return;
 const fixed=!Number.isFinite(n)||n<1?1:n>max?max:Math.ceil(n);cartonInput.value=String(fixed);
 cartonNote.textContent=(raw===''?'Koli sayısı boş bırakılamaz':raw.replace('.',',')+' koli geçerli değil')+'; '+fixed.toLocaleString('tr-TR')+' koli olarak düzeltildi.';
 state.requestedQuantity=fixed*productRules().unitsPerBox;invalidateQuote();calculate();}
cartonInput.addEventListener('change',fixCartons);cartonInput.addEventListener('blur',fixCartons);
function syncUnprintedUI(){
 const blank=isUnprinted(),rules=productRules(),oshibori=globalThis.selectedProductId==='OSHIBORI',fixedLabel=oshibori?(fragranceSnapshot()?.label||'Yeşil çay'):globalThis.selectedProductId==='BM21'?'Yeşil çay':'Flambeau';const customScent=oshibori&&fragranceSnapshot()?.id==='other'?fragranceSnapshot().customName:'';
 // Özel kokuda en az koli, ürünün özel koku alt sınırıdır (Oshibori 10.000 adet = 40 koli).
 const least='En az '+(customScent?(fragranceOrderMinimum()/rules.unitsPerBox).toLocaleString('tr-TR'):'1')+' koli';$('unprintedInfo').textContent='Beyaz, baskısız ambalaj · '+(customScent?'Özel koku: '+customScent:fixedLabel+' kokulu')+(oshibori?' · Dört kokudan birini seçebilirsiniz':'')+(globalThis.HLI18n?.abroad?' · Klişe bedeli yok · en az 1 palet (36 koli)':' · Klişe bedeli yok. '+least+'.');document.querySelector('#design h1').textContent=blank?'Baskısız ürününüz':printedDesignHeading;document.querySelector('.simpleQuoteNote').textContent=blank?'Baskısız üründe klişe bedeli yoktur.':printedQuoteNote;document.body.dataset.printMode=blank?'unprinted':'printed';document.body.classList.toggle('unprintedMode',blank);
 document.querySelector('#productReview p').textContent=blank?'Ürün görseli yüklenemedi. Yeniden yükleyin.':printedProductReview;
 modePicker.querySelectorAll('input').forEach(input=>{input.checked=input.value===(blank?'unprinted':'printed');});$('unprintedInfo').hidden=!blank;cartonLabel.hidden=!blank;{const note=document.getElementById&&document.getElementById('cartonQtyNote');if(note)note.hidden=!blank;}$('qty').closest('label').hidden=blank;
 // Baskısız üründe tasarım yoktur; geri düğmesi "Tasarıma dön" demez.
 {const back=$('back'),label=blank?'← Baskısız ürüne dön':'← Tasarıma dön';if(back&&back.textContent!==label)back.textContent=label;}
 $('next').textContent=blank?'Fiyatı gör →':typeof isReferencePreview==='function'&&isReferencePreview()?'Koku seçimine geç →':'Onayla ve arka yüze geç →';
 if(!blank){if(typeof isDeclaredQuote==='function'&&isDeclaredQuote()){$('next').textContent='Koku seçimine geç →';$('previewCaption').textContent='Boş ambalaj referansı · Logo ve zemin tonu uygulanmamıştır';document.querySelector('.simpleQuoteNote').textContent='Müşteri renk beyanına göre ön teklif; görsel kontrolü yapılmamıştır.';}return;}
 cartonInput.max=String(Math.floor(rules.maxQuantity/rules.unitsPerBox));const q=state.requestedQuantity===null?rules.unitsPerBox:state.requestedQuantity;if(document.activeElement!==cartonInput)cartonInput.value=Number.isFinite(q)?String(q/rules.unitsPerBox):'';
 $('previewCaption').textContent='Baskısız · Beyaz ambalaj · '+fixedLabel+' kokulu';$('minimumNote').textContent=(globalThis.HLI18n?.abroad?'En az 1 palet (36 koli) · ':least+' · ')+rules.unitsPerBox.toLocaleString('tr-TR')+' adet / koli · '+fixedLabel+' kokulu';
 for(const el of document.querySelectorAll('[data-commercial-prices]'))el.textContent=oshibori?'Baskısız beyaz ürün: 1 USD + KDV/adet; TCMB döviz satış kuru ile TL hesaplanır.':'Baskısız beyaz ürün: '+money(rules.whiteUnitKurus)+'/adet.';
 for(const el of document.querySelectorAll('[data-commercial-quantities]'))el.textContent=least+' ve tam koli katları · '+cartonContentLabel(rules)+'. Klişe bedeli yok. Bodrum teslimatı ücretsiz; diğer adreslerde koli başına '+money(rules.freightPerBoxKurus)+' kargo.';
 for(const el of document.querySelectorAll('[data-commercial-delivery]'))el.textContent=customScent?'Teslim tarihi sipariş aşamasında teyit edilir;':'Teslim süresi yaklaşık 5 gündür;';
 $('inks').value='0';$('fragrancePriceValue').textContent='Koku: '+fixedLabel+(oshibori?'':' · Baskısız ürünlerde sabit');
}
async function setPrintMode(mode){
 if(!['printed','unprinted'].includes(mode))throw Error('Geçersiz baskı seçimi.');if(mode===globalThis.selectedPrintMode){syncUnprintedUI();return;}
 if(typeof isDeclaredQuote==='function'&&isDeclaredQuote())clearDeclaration();
 if(mode==='unprinted')printedModeMemory={state:{...state},history:[...history],logoImg,photoImg,lastUploadedFile,productId:globalThis.selectedProductId};
 cancelCurrentProcessing('print-mode-change');rearPreviewGeneration++;hideRearPreview();hideFragrance();resetRegionEditor();
 globalThis.selectedPrintMode=mode;resetFragrance();latest=null;approvedDesignFingerprint=null;history=[];if(typeof future!=='undefined')future=[];if(typeof syncRedoButton==='function')syncRedoButton();
 if(mode==='unprinted'){state={...initial,requestedQuantity:productRules().unitsPerBox,productAssetPending:state.productAssetPending,productAssetFailure:state.productAssetFailure};logoImg=null;photoImg=null;lastUploadedFile=null;}
 else if(printedModeMemory){const saved=printedModeMemory,pending=state.productAssetPending,failure=state.productAssetFailure;state={...saved.state,productAssetPending:pending,productAssetFailure:failure};history=saved.history;logoImg=saved.logoImg;photoImg=saved.photoImg;lastUploadedFile=saved.lastUploadedFile;state.designProcessing=false;state.extractionApprovalRequired=!!(state.logo||state.photoLayout);state.productReviewRequired=saved.productId!==globalThis.selectedProductId&&!!(state.logo||state.photoLayout);if(state.processingResult)restoreProcessingResult(state.processingResult);state.extractionApprovalRequired=!!(state.logo||state.photoLayout);printedModeMemory=null;}
 else{state={...initial};logoImg=null;photoImg=null;}
 processedLogo=null;processedKey=null;tintedMaterialCache=null;invalidateQuote();refresh();syncProductLabels();syncCommercialLabels();syncUnprintedUI();go(1);window.dispatchEvent(new CustomEvent('hijyenlab:print-mode-change',{detail:{printMode:mode}}));
}
globalThis.HijyenLabPrintMode=Object.freeze({get:()=>globalThis.selectedPrintMode,set:setPrintMode});
modePicker.addEventListener('change',event=>{if(event.target.name==='printMode')setPrintMode(event.target.value);});
const refreshBeforeUnprinted=refresh;refresh=function(){const result=refreshBeforeUnprinted();syncUnprintedUI();return result;};
const calculateBeforeUnprinted=calculate;calculate=function(){const result=calculateBeforeUnprinted();syncUnprintedUI();return result;};
syncUnprintedUI();
