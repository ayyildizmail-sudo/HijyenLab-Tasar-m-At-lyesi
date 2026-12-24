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



def son2(y): return '<img src="../../logo-beyaz.png" style="left:465px;top:%dpx;width:150px">'%y
A={'sus4':{'a1':h('2027 ağacında',1344,108),'a2':h('yeni süsler var.',1466,108),'g1':h('Tek tek,',1376,92),'g2':h('özenle asıldı.',1486,92),'b1':h('Kırmızısı yılbaşından,',1376,92),'b2':h('imzası sizden.',1486,92),'c1':h('Altın yaldızı',1376,92),'c2':h('sofranıza yakışsın.',1486,92),'d1':h('Her paket misafire küçük bir hediye.',1500,57),'f1':h('Yeni yılda masanızda',1450,60),'f2':h('sizin süsünüz olsun.',1520,60),
'e1':h('2027',1170,180),'e2':h('Mutlu yıllar',1330,76),'e3':p('Yılbaşına ve logonuza özel ıslak havlu',1430,36),'e4':son2(1487),'e5':p('www.hijyenlab.com &nbsp;·&nbsp; WhatsApp 0542 569 98 69',1550,34)}}
json.dump(A,open('yazi_sus4.json','w'),ensure_ascii=False); open('yz_sus4.js','w').write(open('yz_t.js').read().replace('yazi_t.json','yazi_sus4.json'))