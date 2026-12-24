import json
def h(t,top,px,x=None,c='#fff'): 
    k='left:0;width:1080px;text-align:center' if x is None else f'left:{x}px'
    return f'<h1 style="{k};top:{top}px;font-size:{px}px;color:{c}">{t}</h1>'
def p(t,top,px,x=None,c='#fff'):
    k='left:0;width:1080px;text-align:center' if x is None else f'left:{x}px'
    return f'<p style="{k};top:{top}px;font:600 {px}px B;color:{c}">{t}</p>'
def son(y): return '<img src="../../logo-beyaz.png" style="left:435px;top:%dpx;width:210px">'%y+p('www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69',y+118,34)
X=84
X=84

A={'sus':{'a1':h('Bu yıl ağaçta',1520,108),'a2':h('yeni süsler var.',1642,108),'b1':h('Kırmızısı yılbaşından,',1540,92),'b2':h('imzası sizden.',1650,92),'c1':h('Altın yaldızı',1540,92),'c2':h('sofranıza yakışsın.',1650,92),'d1':h('Her paket',1560,92),'d2':h('misafire küçük bir hediye.',1670,80),'f1':h('Bu yıl masanızda',1540,92),'f2':h('sizin süsünüz olsun.',1650,92),
'e1':h('Mutlu yıllar',1420,146),'e2':p('Yılbaşına ve logonuza özel ıslak havlu',1604,44),'e3':son(1698)}}
json.dump(A,open('yazi_sus.json','w'),ensure_ascii=False); open('yz_sus.js','w').write(open('yz_t.js').read().replace('yazi_t.json','yazi_sus.json'))