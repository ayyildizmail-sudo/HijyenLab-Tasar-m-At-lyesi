import json
def h(t,top,px,x=None,c='#fff'): 
    k='left:0;width:1080px;text-align:center' if x is None else f'left:{x}px'
    return f'<h1 style="{k};top:{top}px;font-size:{px}px;color:{c}">{t}</h1>'
def p(t,top,px,x=None,c='#fff'):
    k='left:0;width:1080px;text-align:center' if x is None else f'left:{x}px'
    return f'<p style="{k};top:{top}px;font:600 {px}px B;color:{c}">{t}</p>'
def son(y): return '<img src="../../logo-beyaz.png" style="left:435px;top:%dpx;width:210px">'%y+p('www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69',y+118,34)
X=84
A={'yel':{'a1':h('Bu yıl elleriniz',1470,108,X),'a2':h('çok çalıştı.',1592,108,X),'b1':h('Ağacı süsledi.',1560,112,X),'c1':h('Sofrayı kurdu.',1560,112,X),'d1':h('Tabakları doldurdu.',1560,104,X),'e1':h('Dilek tuttu.',1560,112,X),
 'f1':h('Şimdi sıra',1470,108,X),'f2':h('ellerinizde.',1592,108,X),'g1':h('Yeni yıla',1470,108,X),'g2':h('tertemiz başlayın.',1592,108,X),'h1':h('Mutlu yıllar',1130,136),'h2':p('Logonuza özel rulo ıslak havlu',1318,46),'h3':son(1500)},
'ysaat':{'a1':h('Gece yarısına',70,104),'a2':h('kim hazır?',186,104),'b1':h('On iki marka',70,104),'b2':h('hazır.',186,104),'c1':h('Mutlu yıllar',860,168),'e1':h('Mutlu yıllar',120,146),'d1':p('Yeni yılda masanızda sizin logonuz olsun',1672,45),'d2':'<img src="../../logo-beyaz.png" style="left:455px;top:1742px;width:170px">'+p('www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69',1840,32)},
'ytom':{'a1':h('Yılbaşı gecesi',150,112),'a2':h('tombala başlasın!',280,112),'b1':h('Birinci çinko',150,124),'b2':p('7×12 ıslak mendil',312,50),'c1':h('İkinci çinko',150,124),'c2':p('20×25 katlı ıslak havlu',312,50),'d1':h('Tombala!',130,160),'d2':p('25×30 rulo ıslak havlu',330,50),'e1':h('Yeni yılda şans',110,112),'e2':h('masanızda olsun.',236,112),'e3':son(420)}}
json.dump(A,open('yazi_yb.json','w'),ensure_ascii=False)
s=open('yz_t.js').read().replace("yazi_t.json","yazi_yb.json"); open('yz_yb.js','w').write(s)
