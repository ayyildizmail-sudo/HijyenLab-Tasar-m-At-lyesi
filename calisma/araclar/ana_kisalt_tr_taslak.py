import re,sys
src,dst=sys.argv[1],sys.argv[2]
t=open(src).read()
def cut(t,start_pat,end_marker_after=None):
    return t
# --- Ürünler ---
i=t.find('<div class="hl-koku2"'); j=t.find('<div class="hl-ozel">',i)
assert i>0 and j>0; t=t[:i]+t[j:]
# Oshibori+BM41 kartlarını ızgaraya taşı, hl-ozel bloğunu kaldır
o=t.find('<div class="hl-ozel">'); 
a1=t.find('<article class="hl-kart hl-buyuk"',o); 
oe=t.find('<div class="hl-osk">',o); oe_end=t.find('</div></div>',oe)+len('</div></div>')
# hl-ozel kapanışı: osk sonrası "\n  </div>"
close=t.find('</div>',oe_end)+len('</div>')
arts=t[a1:t.rfind('</div>',a1,oe)]  # hl-ozel-izgara içeriği
arts=arts.replace(' hl-buyuk','')
t=t[:o]+t[close:]
g=t.find('<div class="hl-izgara">'); ge=t.find('\n  </div>',g)
t=t[:ge]+'\n'+arts+t[ge:]
t=t.replace('<div class="hl-izgara">','<div class="hl-izgara hl-kisa">',1)
s=t.find('id="urunler"'); e=t.find('</section>',s)
seg=t[s:e]
seg=re.sub(r'\s*<ul class="hl-ozellik">.*?</ul>','',seg,flags=re.S)
seg=re.sub(r'\s*<details class="hl-teknik">.*?</details>','',seg,flags=re.S)
seg=re.sub(r'\s*<a class="hl-az"[^>]*>.*?</a>','',seg,flags=re.S)
seg=re.sub(r'\s*<p class="hl-sart">.*?</p>','',seg,flags=re.S)
seg=re.sub(r'<p class="hl-olcu">Ölçüler: .*?</p>','<p class="hl-olcu">Ölçüler: 25×25 · <b>25×30</b> · 30×30 · 30×35 cm</p>',seg,flags=re.S)
seg=seg.replace('<p>Logolu ıslak mendil, cebe sığan paketiyle masada ve paket serviste markanızı müşterinizin yanına taşır; promosyon ürünü olarak da çok tercih edilir.</p>','<p>Cebe sığan paketiyle markanızı müşterinizin yanına taşır; promosyonda da çok tercih edilir.</p>')
seg=re.sub(r"<p>60–70 paketli ıslak havluyu.*?</p>","<p>Islak havluyu termostatla 70–80°C'de sıcak tutar.</p>",seg,flags=re.S)
seg=re.sub(r'(<a class="hl-detay"[^>]*>)[^<]*(</a>)',r'\1Ürün sayfası →\2',seg)
seg=seg.replace('<span class="hl-etiket">Ayrıca satılır</span>','<span class="hl-etiket">Isıtıcı · ayrıca satılır</span>')
# alt satır: tek "daha az" bağlantısı
seg=seg.replace('<div class="hl-izgara hl-kisa">','<div class="hl-izgara hl-kisa">',1)
k=seg.find('<div class="hl-izgara hl-kisa">'); ke=seg.find('\n  </div>',k)+len('\n  </div>')
seg=seg[:ke]+'\n  <p class="hl-kisa-alt"><a href="#baskisiz">Daha az mı lazım? Baskısız: en az 1 koli →</a> · <a href="/oshibori/">Oshibori kimler için?</a> · Dört koku seçeneği ürün sayfalarında</p>'+seg[ke:]
t=t[:s]+seg+t[e:]
CSS='''<style id="hl-kisaltma">
#urunler .hl-izgara.hl-kisa{grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
#urunler .hl-kisa .hl-kart,#urunler .hl-kisa .hl-kart.hl-genis{grid-column:auto;flex-direction:column}
#urunler .hl-kisa .hl-gorsel,#urunler .hl-kisa .hl-genis .hl-gorsel{height:150px;padding:10px;flex:none}
#urunler .hl-kisa .hl-gorsel img{width:auto;max-width:100%;max-height:100%;height:auto}
#urunler .hl-kisa .hl-rozet{transform:scale(.7);transform-origin:top left}
#urunler .hl-kisa .hl-govde{padding:14px 14px 16px;gap:6px}
#urunler .hl-kisa h3{font-size:20px;margin:0}
#urunler .hl-kisa p{font-size:15px;line-height:1.4;margin:0}
#urunler .hl-kisa .hl-etiket{font-size:12px}
#urunler .hl-kisa .hl-kart-buton{font-size:15px;padding:10px 14px;margin-top:auto}
#urunler .hl-kisa .hl-adet{display:block}
#urunler .hl-kisa .hl-adet svg{margin-right:6px;vertical-align:-2px}
#urunler .hl-kisa .hl-adet small{display:block;font-size:12.5px}
#urunler .hl-kisa-alt{text-align:center;margin:18px 0 0;font-size:15.5px;color:#4a5560}
#urunler .hl-kisa-alt a{color:#1638c4;font-weight:600}
@media(max-width:1100px){#urunler .hl-izgara.hl-kisa{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:700px){
#urunler .hl-izgara.hl-kisa{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#urunler .hl-kisa .hl-kart.hl-genis{grid-column:1/-1}
#urunler .hl-kisa .hl-gorsel,#urunler .hl-kisa .hl-genis .hl-gorsel{height:110px;padding:8px}
#urunler .hl-kisa .hl-genis .hl-gorsel{height:140px}
#urunler .hl-kisa .hl-govde{padding:10px 10px 12px}
#urunler .hl-kisa h3{font-size:17px}
#urunler .hl-kisa p{font-size:14px}
#urunler .hl-kisa .hl-kart:not(.hl-genis) .hl-govde>p:not(.hl-olcu):not(.hl-adet){display:none}
#urunler .hl-kisa .hl-etiket{display:none}
#urunler .hl-kisa .hl-kart-buton{font-size:14px;padding:9px 10px;align-self:stretch;text-align:center}
}
#urunler .hl-kisa #hl-isitici .hl-gorsel{height:150px;padding:10px}
#urunler .hl-kisa #hl-isitici .hl-gorsel img{width:auto;max-height:100%}
#baski .hl-yr .yr-iz{align-items:flex-start}
#baski .hl-yr .yr-c.yr-on .yr-r{min-height:0;height:56px;padding:6px 10px 4px;flex:none}
#baski .hl-yr .yr-c.yr-on img{height:46px;width:auto}
#baski .hl-yr .yr-c.yr-on .yr-m{border-top-width:4px;padding:8px 12px 10px}
#baski .hl-yr .yr-c.yr-on .yr-m strong{font-size:16px}
#baski .hl-yr .yr-yeni{position:static;display:none}
@media(max-width:700px){#urunler .hl-kisa #hl-isitici .hl-gorsel{height:110px}}
/* Baskı */
#baski .hl-ist .hl-g{height:120px}
#baski .hl-hat::before{top:52px}
#baski .hl-ist p{font-size:15px}
#baski .hl-yr{padding:20px 22px 16px;margin-top:34px}
#baski .hl-yr .yr-bas{margin-bottom:12px}
#baski .hl-yr .yr-bas p{display:none}
#baski .hl-yr h3{font-size:22px}
#baski .hl-yr .yr-iz{display:flex;overflow-x:auto;gap:10px;scroll-snap-type:x mandatory;padding-bottom:6px}
#baski .hl-yr .yr-c{flex:0 0 150px;scroll-snap-align:start}
#baski .hl-yr .yr-c.yr-on{flex-basis:220px}
#baski .hl-yr .yr-r{height:44px}
#baski .hl-yr .yr-on .yr-r{height:44px;overflow:hidden}
#baski .hl-yr .yr-on .yr-r img{height:44px;width:auto;object-fit:contain}
#baski .hl-yr .yr-m small{display:none}
#baski .hl-yr .yr-not{font-size:12px;margin-top:8px}
@media(max-width:700px){
#baski .hl-hat{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#baski .hl-ist .hl-g{height:80px}
#baski .hl-ist h3{font-size:17px;margin:4px 0}
#baski .hl-ist p{font-size:13.5px;line-height:1.35}
#baski .hl-yr{padding:16px 14px 12px}
#baski .hl-yr .yr-c{flex-basis:120px}#baski .hl-yr .yr-c.yr-on{flex-basis:170px}
}
/* Baskısız: telefonda yana kayan raf */
@media(max-width:700px){
#baskisiz .hl-raf{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px 12px 0;gap:10px}
#baskisiz .hl-raf li{flex:0 0 46%;scroll-snap-align:start}
#baskisiz .hl-raf .hl-p{height:90px}
#baskisiz .hl-raf .hl-yazi{padding:10px 2px 14px}
}
</style>
'''
t=CSS+t
open(dst,'w').write(t)
print('ok',len(t))
