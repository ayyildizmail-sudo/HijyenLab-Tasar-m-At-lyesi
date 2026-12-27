from g_const import C,H
o=H.replace('width:1080px;overflow:hidden','width:1923px;background:none!important')+'<style>body{background:none}#g{background:none!important}.k{position:relative!important;width:1923px;height:870px}.k img{width:100%;height:100%}.k div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap;font:800 300px/1 BG;font-stretch:78%;letter-spacing:-.01em}.y{position:relative!important;width:1080px;height:200px;text-align:center;font:800 84px/1.02 BG;font-stretch:80%;letter-spacing:-.015em;white-space:nowrap;text-shadow:0 2px 22px rgba(3,8,40,.75)}</style><div id=g>'
for i in range(3):
    for j,s in enumerate(('Your logo','Logonuz')):o+=f'<div class=k id=l{i}{j}><img src=q{i}.png><div style="color:{C[i]}">{s}</div></div>'
o+='<div class=y id=ya>Midnight speaks 12 languages.<br>Gece yarısı 12 dil konuşuyor.</div><div class=y id=yb>Let 2027 speak your brand.<br>2027 sizin markanızı konuşsun.</div><div class=y id=yc style="height:60px;font:600 34px/60px BG;letter-spacing:0">Custom wet towel · Logolu ıslak havlu</div></div>'
open('vt.html','w').write(o)
