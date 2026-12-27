from g_const import G,H
B="font:800 170px/220px BG,'Sofia Sans Semi Condensed',Cairo,'Noto Sans SC';font-stretch:80%"
o=H.replace('width:1080px;overflow:hidden','width:1080px;background:none!important')+'<style>body{background:none}#g{background:none!important}.y{position:relative!important;width:1080px;text-align:center;white-space:nowrap;letter-spacing:-.015em}</style><div id=g>'
Z={1:150,2:142,3:140,4:150,5:185,8:165,9:160,10:155,11:146}
for i in range(12):o+=f'<div class=y id=s{i} lang={"ru" if i==3 else "x"} style="height:220px;{B};font-size:{Z.get(i,165)}px">{G[i]}</div>'
AD=['Turkish · Türkçe','English · İngilizce','German · Almanca','Russian · Rusça','Spanish · İspanyolca','Chinese · Çince','Italian · İtalyanca','French · Fransızca','Arabic · Arapça','Romanian · Rumence','Greek · Yunanca','Portuguese · Portekizce']
for i,a in enumerate(AD):o+=f'<div class=y id=d{i} style="height:60px;font:600 40px/60px BG;letter-spacing:0">{a}</div>'
for a in '321':o+=f'<div class=y id=n{a} style="height:220px;{B};font-size:230px">{a}</div>'
o+=f'<div class=y id=hny style="height:220px;font:800 112px/108px BG;font-stretch:80%">Happy New Year!<br>Mutlu yıllar!</div></div>'
open('wt.html','w').write(o)
