# Yılın renkleri bloğunu 10 dilde baskı bölümünün sonuna ekler (tekrar çalıştırılabilir)
import json,re,sys,os
B=open('pantone/yilin-renkleri-tr.html').read()
B=B.replace('.hl-yr .yr-yeni{position:absolute;top:14px;left:14px;','.hl-yr .yr-yeni{position:absolute;top:14px;inset-inline-start:14px;')
B=B.replace('.hl-yr .yr-kr{grid-column:1/-1}','')
C=json.load(open('pantone/ceviri.json'))
T=C['tr']; IMG='pantone-2027-aqua-splash-islak-havlu-25x30.webp'
GH='https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/hl-gorsel/'
WP='/wp-content/uploads/hijyenlab-ana-sayfa/'
def blok(L,taban):
    b=B
    for k in T: 
        assert b.count(T[k])==1,(k); b=b.replace(T[k],C[L][k])
    b=b.replace(GH+IMG,taban+IMG)
    if L=='ar': b=re.sub(r'<small>([^<]*)</small>',r'<small><bdi dir="ltr">\1</bdi></small>',b)
    dil=f' lang="{L}"'+(' dir="rtl"' if L=='ar' else '')
    b=b.replace('<div class="hl-yr" aria-labelledby="hl-yr-b">',f'<!-- Pantone yılın renkleri -->\n<div class="hl-yr"{dil} aria-labelledby="hl-yr-b">',1)
    return b
def ekle(yol,L,taban):
    t=open(yol).read()
    t=re.sub(r'<!-- Pantone yılın renkleri -->\n<div class="hl-yr".*?\n</div>\s*(?=</div>\s*</section>)','',t,flags=re.S)
    i=t.find('id="baski"'); j=t.find('</section>',i)
    k=t.rfind('</div>',i,j); assert t[k:j].strip()=='</div>',yol
    t=t[:k]+blok(L,taban).rstrip()+'\n'+t[k:]
    open(yol,'w').write(t)
for L in C:
    ekle(f'teslim/hijyenlab-ana-sayfa-{L}.html',L,GH)
    ekle('teslim/hijyenlab-baski-bolumu.html' if L=='tr' else f'teslim/{L}/hijyenlab-baski-bolumu.html',L,WP)
print('ok')
