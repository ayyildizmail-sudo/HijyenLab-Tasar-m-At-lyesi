from PIL import Image, ImageDraw, ImageFont
import numpy as np
FD='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
band=Image.open('band_mask2.png')
hm=Image.open('hilton_mask.png'); hl=Image.new('RGBA',hm.size,(16,76,151,255)); hl.putalpha(hm); hl.save('logolar/hilton.png')
C={'hilton':(250,250,249),'hyatt':(250,250,249),'marriott':(150,24,42),'novikov':(18,18,20),'rixos':(250,250,249),
   'sheraton':(250,250,249),'kazancilar':(250,250,249),'gurkan_sef':(250,250,249),
   'ramada':(250,250,249),'lvi':(250,250,249),'loft':(250,250,249),'luna':(224,80,44)}
def ink_for(bg): return (24,24,28) if sum(bg)>380 else (240,240,242)
def cross(d,cx,cy,ink):
    d.ellipse([cx-11,cy-11,cx+11,cy+11],outline=ink,width=2); d.line([(cx-18,cy),(cx+18,cy)],fill=ink,width=2); d.line([(cx,cy-18),(cx,cy+18)],fill=ink,width=2)
def fit(lg,maxw,maxh):
    s=min(maxw/lg.width,maxh/lg.height); return lg.resize((int(lg.width*s),int(lg.height*s)),Image.LANCZOS)
for n,bg in C.items():
    ink=ink_for(bg); sub=(95,95,100) if sum(bg)>380 else (205,205,210)
    lg=Image.open(f'logolar/{n}.png').convert('RGBA')
    W=H=1024; im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
    b=band.resize((800,int(band.height*800/band.width)),Image.LANCZOS); im.paste(Image.new('RGB',b.size,ink),((W-800)//2,150),b)
    l=fit(lg,620,330); im.paste(l,((W-l.width)//2,400+(330-l.height)//2),l)
    f=ImageFont.truetype(FD+'SemiBold.ttf',32); t='Serinletici Mendil  ·  Refreshing Towel'; w=d.textlength(t,font=f); d.text(((W-w)/2,770),t,font=f,fill=sub)
    d.rectangle([58,H-150,74,H-86],fill=ink); cross(d,W//2,70,ink); cross(d,W//2,H-110,ink)
    im.save(f'baski_c_{n}.png')
    PW,PH=1400,640; pk=Image.new('RGB',(PW,PH),bg); d=ImageDraw.Draw(pk)
    sh=tuple(max(0,c-18) if sum(bg)>380 else min(255,c+18) for c in bg)
    for k in range(0,44,7):
        for ln in ([(k,0),(k,PH)],[(PW-1-k,0),(PW-1-k,PH)]): d.line(ln,fill=sh,width=3)
    for k in range(0,26,6):
        for ln in ([(0,k),(PW,k)],[(0,PH-1-k),(PW,PH-1-k)]): d.line(ln,fill=sh,width=2)
    l=fit(lg,760,330); pk.paste(l,((PW-l.width)//2,70+(330-l.height)//2),l)
    t='Serinletici Mendil  ·  Refreshing Towel'; f=ImageFont.truetype(FD+'SemiBold.ttf',30); w=d.textlength(t,font=f); d.text(((PW-w)/2,440),t,font=f,fill=sub)
    f2=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',22); t='www.hijyenlab.com     0542 569 98 69'; w=d.textlength(t,font=f2); d.text(((PW-w)/2,PH-62),t,font=f2,fill=ink)
    d.rectangle([PW-70,PH-70,PW-58,PH-34],fill=ink)
    pk.save(f'baski_p_{n}.png')
print('ok')
