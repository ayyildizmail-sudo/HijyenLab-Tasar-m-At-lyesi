import os
P=os.getcwd(); F='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts'; L='../npmf/lora/package/files/lora-latin'
T={'zeytin':('Açın, serinleyin.<br>Ya da ısıtın.','Rulo ıslak havlu','#fff','#dde2cc','#ecd9a4','#fff','#39422a','logo-beyaz.png'),
 'petrol':('Küçük paket,<br>büyük karşılama.','Rulo ıslak havlu','#fff','#cfe0e2','#f0d3a0','#fff','#143a42','logo-beyaz.png'),
 'kiremit':('Rengi de sizin,<br>logosu da.','Rulo ıslak havlu','#fff','#f6dccd','#ffdfae','#fff','#6b2f1b','logo-beyaz.png')}
K=[('Çapraz doku','nonwoven kumaş'),('25×30 cm','açık ölçü'),('50 mikron OPP','ambalaj filmi'),('Size özel baskı','logonuz ve renginiz')]
O=[('Çapraz doku','nonwoven kumaş'),('25×30 cm','açık ölçü'),('Sıcak ya da soğuk','ısıtıcıda, dolapta'),('Flambeau çiçeği','en çok tercih edilen')]
for t,(h,s,ink,sub,ac,pb,pf,lg) in T.items():
    li=''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in (K if t=='kiremit' else O))
    open(t+'.html','w').write(f'''<!doctype html><meta charset=utf-8><style>
@font-face{{font-family:LX;src:url({L}-ext-500-normal.woff2);unicode-range:U+0100-02FF,U+1E00-1EFF}}@font-face{{font-family:LX;src:url({L}-500-normal.woff2);unicode-range:U+0000-00FF,U+0131,U+2000-206F}}
@font-face{{font-family:B;src:url({F}/Blinker-Regular.ttf);font-weight:400}}@font-face{{font-family:B;src:url({F}/Blinker-SemiBold.ttf);font-weight:600}}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:B;color:{ink}}}.bg{{position:absolute;inset:0}}
.logo{{position:absolute;right:64px;top:60px;width:158px}}.s{{position:absolute;left:66px;top:64px;font-size:32px;font-weight:600;color:{ac}}}
h1{{position:absolute;left:62px;top:122px;font:500 98px/1.06 LX;letter-spacing:-.022em}}
ul{{position:absolute;left:66px;right:58px;top:1122px;display:grid;grid-template-columns:1fr .86fr 1.12fr 1.12fr;list-style:none;gap:18px}}
li b{{display:block;font:600 29px/1.1 B;white-space:nowrap}}li span{{display:block;font-size:23px;color:{sub};margin-top:6px;white-space:nowrap}}
.a{{position:absolute;left:66px;right:64px;bottom:52px;display:flex;justify-content:space-between;align-items:center;font-size:27px;font-weight:600}}.a em{{font-style:normal;background:{pb};color:{pf};padding:13px 28px;border-radius:99px}}
</style><img class=bg src=bg_{t}.png><div class=s>{s}</div><img class=logo src=../{lg}><h1>{h}</h1><ul>{li}</ul><div class=a><span>Tek tek paketli, ambalajında sizin logonuz.</span><em>WhatsApp 0542 569 98 69</em></div>''')
