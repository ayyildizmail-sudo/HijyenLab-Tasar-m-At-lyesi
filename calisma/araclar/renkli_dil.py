import sys,numpy as np
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageFilter
S,D=Path(sys.argv[1]),Path(sys.argv[2]); YAZI=sys.argv[3]; AR=len(sys.argv)>4 and sys.argv[4]=='ar'; O=S/'osh'; sys.path.insert(0,str(O)); import mockup as M
M.BOS=O; M.DUZLESTIR={}
FR='/usr/share/fonts/opentype/inter/Inter-Regular.otf'; FA='/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/fonts/NotoSansArabic_400Regular.ttf'
logo=Image.open(O/'logo.png').convert('RGBA'); logo=logo.crop(logo.getbbox())
W,H=1400,560; ZEMIN=(22,56,196); YESIL=(159,226,255,255); ACIK=(150,185,255,255)
def art(zeminli):
    a=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(a)
    if zeminli: d.rectangle([0,0,W,H],fill=ZEMIN+(255,))
    for i,yy in enumerate([470,500]):
        d.line([(x,yy+18*np.sin(x/120+i)) for x in range(0,W+1,10)],fill=YESIL,width=16)
    d.ellipse([1180,40,1300,160],outline=YESIL,width=12)
    f=ImageFont.truetype(FA if AR else FR,64); d.text((W/2,395),YAZI,font=f,fill=ACIK,anchor='mm',direction='rtl' if AR else None)
    for x in range(40,W-40,60): d.ellipse([x,40,x+10,50],fill=ACIK)
    lg=logo.resize((int(logo.width*250/logo.height),250),Image.LANCZOS); L=np.array(lg); L[...,:3]=255; lg=Image.fromarray(L)
    a.alpha_composite(lg,((W-lg.width)//2,70))
    a.putpixel((0,0),(255,255,255,1)); a.putpixel((W-1,H-1),(255,255,255,1))
    return a
art(True).save(D/'_tasarim.png')
ek=art(False); ek.save(D/'renkli_art.png')
# tasarım ekranı görseli
t=art(True); t.thumbnail((700,700)); t.save(D/'tasarim-ekran.webp','WEBP',quality=84,method=6)
beyaz=M.paket('BM12')
def seffaf(bos,isik,oran,parlak):
    bg=Image.open(bos).convert('RGBA'); A=np.array(bg).astype(float)
    A[...,3]=np.where(A[...,3]<60,0,A[...,3]); lum=np.array(Image.open(isik).convert('RGB')).astype(float).mean(2)/255
    im=Image.open(D/'renkli_art.png').convert('RGBA'); im=im.crop(im.getbbox())
    w=int(bg.width*oran); lg=im.resize((w,int(im.height*w/im.width)),Image.LANCZOS); L=np.array(lg).astype(float)
    ox=(bg.width-w)//2; oy=(bg.height-lg.height)//2
    reg=A[oy:oy+lg.height,ox:ox+w]; sh=np.clip(lum[oy:oy+lg.height,ox:ox+w]/M.REF_LUM,0.82,1.04)[...,None]; a=L[...,3:4]/255
    reg[...,:3]=reg[...,:3]*(1-a)+np.clip(L[...,:3]*sh,0,255)*a; A[oy:oy+lg.height,ox:ox+w]=reg
    if parlak:
        hi=np.clip(lum-0.93,0,1)[...,None]*900; A[...,:3]=np.clip(A[...,:3]+hi*(A[...,3:4]/255),0,255)
    pk=Image.fromarray(np.clip(A,0,255).astype('uint8'),'RGBA'); pk=pk.crop(pk.getbbox())
    pad=60; Wc,Hc=pk.width+2*pad,pk.height+2*pad
    g=Image.new('L',(Wc,Hc),0); g.paste(pk.split()[3].point(lambda v:int(v*.4)),(pad+4,pad+22)); g=g.filter(ImageFilter.GaussianBlur(20))
    c=Image.new('RGBA',(Wc,Hc),(25,35,55,0)); c.putalpha(g); c.alpha_composite(pk,(pad,pad)); return c
zem=M.zemin_boya(beyaz,ZEMIN,D/'renkli_zemin.png')
# mat: zemin parlamalarını bastır
Z=np.array(Image.open(zem).convert('RGBA')).astype(float); m=Z[...,3]>0
Zl=Z[...,:3].mean(2); Z[...,:3]=np.where(m[...,None],np.minimum(Z[...,:3],np.array(ZEMIN)*1.08+(Zl[...,None]-Zl[m].mean())*0.25),Z[...,:3])
Image.fromarray(np.clip(Z,0,255).astype('uint8'),'RGBA').save(D/'renkli_mat.png')
oran=M.oran_hesapla('BM12',ek)
for ad,bos,parlak in [('baskili',D/'renkli_mat.png',False),('selefonlu',zem,True)]:
    c=seffaf(bos,beyaz,oran,parlak); c.thumbnail((700,700)); c.save(D/f'renkli-{ad}.webp','WEBP',quality=84,method=6); print(ad,c.size)
