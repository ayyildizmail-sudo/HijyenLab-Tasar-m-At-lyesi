import cv2,re,json,numpy as np
for k in '1234':cv2.imwrite(f'www/v/h{k}.webp',cv2.imread(f'hi/b{k}.png'),[cv2.IMWRITE_WEBP_QUALITY,86])
d=json.load(open('stil/calisma/kaynak/stil/paketler.json'))['paketler']['urun-10']
css='\n'.join(re.sub(r'^\s*<style[^>]*>|</style>\s*$','',open('stil/calisma/kaynak/stil/parca/'+f).read()) for f in d)
css+='''
.hk{display:grid;grid-template-columns:36% 1fr;gap:44px;align-items:center}.hk img{display:block;width:100%;height:auto;border-radius:18px}.hk ol{list-style:none;margin:24px 0 0;padding:0}.hk li{padding:12px 0;border-top:1px solid #d9e1f5}.hk li b{display:block;color:#1638c4;font-size:19px}.hk li span{color:#4a5568;font-size:16px}
@media(max-width:760px){.hk{display:flex;flex-direction:column;gap:18px;align-items:stretch}.hk ol{margin-top:0;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;order:3}.hk>div{display:contents}.hk li{border:0;text-align:center;padding:0}.hk li b{font-size:16px}.hk li span{font-size:14px;line-height:1.35;display:block}.hk img{order:2}.hk .ba{order:1}}
'''
S='''<section class="bolum z" id="hv"><div class="ic"><div class="hk"><div><div class="ba"><h2>Küçük paketten büyük havlu</h2><p style="margin:6px 0 0">17 cm'lik paketten 25×30 cm'lik yumuşak bir havlu çıkar.</p></div><ol><li><b>Paketi açın</b><span>Tek tek paketli</span></li><li><b>Ruloyu alın</b><span>Sıcak ya da soğuk</span></li><li><b>Havluyu açın</b><span>25×30 cm</span></li></ol></div><img src="/v/h4.webp" width="1600" height="1200" alt="Açılmış 25×30 cm rulo ıslak havlu ve paketi"></div></div></section>
'''
h=open('rulo.html').read().replace('<section class="koku">',S+'<section class="koku">',1)
open('www/index.html','w').write('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font-family:system-ui,sans-serif}</style><style>'+css+'</style><body>'+h)
