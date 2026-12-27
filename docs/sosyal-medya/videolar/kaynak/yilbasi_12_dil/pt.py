exec(open('p.py').read().split("pak('p0")[0])
pak('q0.png','#f3ead9',None,0);pak('q1.png','#7f1d2e',None,0);pak('q2.png','#cdaa6d',None,0);pak('q3.png','#1f4b3f',None,0)
from g_const import G,C,H
o=H.replace('width:1080px;overflow:hidden','width:1923px;background:none!important')+'<style>body{background:none}#g{background:none!important}.k{position:relative!important;width:1923px;height:870px}.k img{width:100%;height:100%}.k div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap;font:800 250px/1 BG,"Sofia Sans Semi Condensed",Cairo,"Noto Sans SC";font-stretch:78%;letter-spacing:-.01em}</style><div id=g>'
Z={0:282,1:240,2:214,3:216,4:250,5:300,6:285,7:270,8:300,9:285,10:262,11:250}
for i in range(12):o+=f'<div class=k id=k{i}><img src=q{i%4}.png><div lang={"ru" if i==3 else "x"} style="color:{C[i%4]};font-size:{Z.get(i,262)}px">{G[i]}</div></div>'
open('pt.html','w').write(o+'</div>')
