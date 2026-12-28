CSS='''<meta charset=utf-8><style>
@font-face{font-family:BG;src:url(bricolage-grotesque-latin-ext-standard-normal.woff2);font-weight:200 800;font-stretch:75%% 100%%;unicode-range:U+0100-0130,U+0132-02FF,U+1E00-1EFF}
@font-face{font-family:BG;src:url(bricolage-grotesque-latin-standard-normal.woff2);font-weight:200 800;font-stretch:75%% 100%%;unicode-range:U+0000-00FF,U+0131,U+2000-206F}
*{margin:0;box-sizing:border-box}#g{position:relative;width:1080px;height:%dpx;overflow:hidden;color:#0b2286;background:linear-gradient(180deg,#f4d3a0 0,#e9b973 %d%%,#d79c50 %d%%,#e2ae68 100%%)}#g>*{position:absolute}
.i{inset:0;background:radial-gradient(circle at 28%% 12%%,rgba(255,244,220,.75),transparent 55%%)}
.gren{inset:0;background:url(gren.webp);mix-blend-mode:overlay;opacity:.35}
h1{font:800 124px/.97 BG;font-stretch:80%%;letter-spacing:-.012em;white-space:nowrap}h1 b{font-weight:800}
.s{font:600 34px/1.3 BG;letter-spacing:-.01em;white-space:nowrap}.g{border-radius:50%%;background:#4a2806;filter:blur(16px)}
</style><div id=g><div class=i></div><div class=gren></div>'''
def isi(tip,x,y,w):
    if tip=='k':
        h=w*1760/2068;return f'<div class=g style="left:{x+w*.08}px;top:{y+h*.895}px;width:{w*.84}px;height:44px;opacity:.55"></div><img src=kapali.png style="left:{x}px;top:{y}px;width:{w}px">'
    h=w*1078/1806
    return (f'<div class=g style="left:{x+w*.08}px;top:{y+h*.775}px;width:{w*.52}px;height:40px;opacity:.6;transform:rotate(-5deg)"></div><div class=g style="left:{x+w*.5}px;top:{y+h*.93}px;width:{w*.45}px;height:34px;opacity:.22"></div>'
     f'<img src=acik.png style="left:{x}px;top:{y}px;width:{w}px">'
     f'<div style="left:{x+w*.134}px;top:{y+h*.175}px;width:{w*.412}px;height:{h*.525}px;background:radial-gradient(ellipse at 50% 45%,#ff9a2e 20%,transparent 72%);mix-blend-mode:soft-light;opacity:.75"></div>')
def pk(x,y,w,r):
    return f'<div class=g style="left:{x+w*.05}px;top:{y+w*.36}px;width:{w*.92}px;height:{w*.1}px;opacity:.5;transform:rotate({r}deg)"></div><img src=paket.png style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)">'
logo='<img src=logo-kobalt.png style="left:64px;top:%dpx;width:138px">'
son='<div class=s style="right:64px;top:%dpx;text-align:right;font-size:27px;line-height:1.26">Towel warmer · Islak havlu ısıtıcısı<br>WhatsApp +90 542 569 98 69</div>'
S1=lambda alt:f'<h1 style="left:60px;top:58px">What’s in the oven?<br><b>Fırında ne var?</b></h1>'+isi('k',60,322,960)+alt
S2=lambda w=0:'<h1 style="left:60px;top:58px">Towels. Served hot.<br><b>Havlu. Sıcak sıcak.</b></h1>'+isi('a',18,345,1050)+pk(330,985,400,-5)+logo%1240+son%1238
V={'1':(1350,60,60.3,S1(logo%1240+'<div class=s style="right:64px;top:1226px;text-align:right;line-height:1.2">Swipe to open the door →<br>Kaydırın, kapağı açın →</div>')),
'2':(1350,58,58.3,S2()),
'x':(1350,58,58.3,S2().replace('Towels. Served hot.','Fresh from the oven?').replace('Havlu. Sıcak sıcak.','Yok, havlu. Sıcak.')),
's':(1920,56,56.2,'<h1 style="left:60px;top:240px">Not bread. Towels.<br><b>Ekmek değil. Havlu.</b></h1>'+isi('a',18,560,1050)+pk(320,1200,430,-5))}
for k,(H,a,b,g) in V.items():open(k+'.html','w').write(CSS%(H,a,b)+g+'</div>')
