"""Bilgi gorseli yazi duzeni. python3 tasarim.py -> <tema>.html (1080x1350)"""
import os
P=os.path.dirname(os.path.abspath(__file__)); F=os.environ.get('FONT','/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts')
TEL='0542 569 98 69'
IK={ # ince cizgi ikonlar
 'doku':'<path d="M6 18 30 42M6 30l12 12M18 6l24 24M30 6l12 12M6 6l36 36M42 18 18 42M42 6 6 42M42 30 30 42M30 6 6 30M18 6 6 18"/>',
 'olcu':'<rect x="9" y="6" width="30" height="36" rx="2"/><path d="M16 13v-0M15 20v-6h6M33 28v6h-6M15 14l7 7M33 34l-7-7"/>',
 'isi':'<path d="M14 40V12a5 5 0 0 1 10 0v28M14 40a5 5 0 1 0 10 0M19 18v20M34 8v16M27.500 12l13 8M40.500 12l-13 8"/>',
 'koku':'<circle cx="24" cy="24" r="4.500"/><path d="M24 19.500c-6-5-5-13 0-14 5 1 6 9 0 14ZM28.300 22.600c3-7.200 11-8.700 13.500-4.300 1 5-6 8.700-13.500 4.300ZM26.700 27.600c7.700-1.100 12 5.600 9.200 9.800-4.400 2.600-10-2.700-9.200-9.800ZM21.300 27.600c.8 7.100-4.800 12.400-9.200 9.800-2.800-4.200 1.500-10.900 9.200-9.800ZM19.700 22.600c-7.500 4.400-14.500.7-13.500-4.300 2.500-4.400 10.500-2.900 13.500 4.300Z"/>'}
T={
 'kum':dict(baslik='Rulo Islak Havlu',alt='Misafirinize sıcak bir karşılama.',ink='#33261a',sub='#5f4c3a',ac='#0b2286',logo='logo-kobalt.png',pbg='#0b2286',pfg='#fff',cz='rgba(51,38,26,.28)',al='center'),
 'kobalt':dict(baslik='Açın,<br>ferahlayın.',alt='Rulo ıslak havlu, 25×30 cm',ink='#fff',sub='#d5deff',ac='#fff',logo='logo-beyaz.png',pbg='#fff',pfg='#0b2286',cz='rgba(255,255,255,.35)',al='left'),
 'buz':dict(baslik='Buz gibi ferahlık.',alt='Rulo ıslak havlu, dolaptan servise.',ink='#0b2286',sub='#28446f',ac='#0b2286',logo='logo-kobalt.png',pbg='#0b2286',pfg='#fff',cz='rgba(11,34,134,.28)',al='center')}
OZ=[('doku','Çapraz doku','nonwoven kumaş'),('olcu','25×30 cm','açık ölçü'),('isi','Sıcak ya da soğuk','ısıtıcıda, dolapta'),('koku','Flambau çiçeği','en çok tercih edilen')]
for t,c in T.items():
    L=c['al']=='left'
    oz=''.join(f'<li><svg viewBox="0 0 48 48">{IK[i]}</svg><b>{h}</b><span>{s}</span></li>' for i,h,s in OZ)
    mk=f'<div class="mk"><img src="makro.png"></div>' if 0 else ''
    open(f'{P}/{t}.html','w').write(f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url({F}/Blinker-Regular.ttf);font-weight:400}}@font-face{{font-family:B;src:url({F}/Blinker-SemiBold.ttf);font-weight:600}}@font-face{{font-family:B;src:url({F}/Blinker-Bold.ttf);font-weight:700}}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:B;color:{c['ink']}}}
.bg{{position:absolute;inset:0;width:1080px;height:1350px}}
.logo{{position:absolute;width:158px;top:60px;{'right:64px' if L else 'left:461px'}}}
.t{{position:absolute;left:64px;right:64px;top:{'56px' if L else '148px'};text-align:{c['al']}}}
h1{{font-weight:700;font-size:{'108px' if L else '98px'};line-height:.95;letter-spacing:-.022em}}
.t p{{font-size:34px;color:{c['sub']};margin-top:{'18px' if L else '14px'}}}
ul{{position:absolute;left:56px;right:56px;top:1082px;display:grid;grid-template-columns:repeat(4,1fr);list-style:none}}
li{{text-align:center;padding:0 6px;border-left:1.500px solid {c['cz']}}}li:first-child{{border:0}}
li svg{{width:44px;height:44px;fill:none;stroke:{c['ac']};stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block;margin:0 auto 10px}}
li b{{display:block;font-size:27px;font-weight:700;line-height:1.1;white-space:nowrap}}li span{{display:block;font-size:22px;color:{c['sub']};margin-top:4px}}
.a{{position:absolute;left:64px;right:64px;bottom:50px;display:flex;justify-content:space-between;align-items:center}}
.a p{{font-size:26px;font-weight:600}}.a em{{font-style:normal;background:{c['pbg']};color:{c['pfg']};font-weight:700;font-size:27px;padding:13px 28px 14px;border-radius:99px;white-space:nowrap}}
.mk{{position:absolute;left:64px;top:690px;width:212px;height:212px;border-radius:50%;overflow:hidden;border:4px solid #fff}}.mk img{{width:100%;height:100%;object-fit:cover}}
</style><img class="bg" src="{t}_g.png"><img class="logo" src="../{c['logo']}"><div class="t"><h1>{c['baslik']}</h1><p>{c['alt']}</p></div>{mk}<ul>{oz}</ul>
<div class="a"><p>Tek tek paketli, ambalajında sizin logonuz.</p><em>WhatsApp {TEL}</em></div>''')
