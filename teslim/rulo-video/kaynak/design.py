from PIL import Image, ImageDraw, ImageFont
FD='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-'
fB=lambda n:ImageFont.truetype(FD+'Bold.ttf',n); fS=lambda n:ImageFont.truetype(FD+'SemiBold.ttf',n)
P='/tmp/claude-0/s/063606834060/scratchpad/d3/promo/'
LW=Image.open(P+'logo_w.png').convert('RGBA'); LC=Image.open(P+'logo_c.png').convert('RGBA')
COB=(22,56,196); NAVY=(11,22,60)
def repeat(bg, fg, logo, W=1024, H=1024):
    im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
    # fin-seal zones at both web edges (top/bottom = across web), crimp lines
    for y0 in (0,H-70):
        for k in range(0,70,10): d.line([(0,y0+k),(W,y0+k)],fill=tuple(int(c*0.93+ (255 if bg!=(255,255,255) else 0)*0.0) for c in bg),width=3)
    # cut/end-seal zone at left/right (along web)
    for x0 in (0,W-46):
        for k in range(0,46,8): d.line([(x0+k,70),(x0+k,H-70)],fill=tuple(int(c*0.9) for c in bg),width=2)
    l=logo.resize((520,int(520*logo.height/logo.width)),Image.LANCZOS)
    im.paste(l,((W-l.width)//2,380),l)
    t='ISLAK HAVLU'; f=fS(64); w=d.textlength(t,font=f); d.text(((W-w)/2,380+l.height+30),t,font=f,fill=fg)
    t2='Wet Towel · Erfrischungstuch'; f2=fS(34); w2=d.textlength(t2,font=f2); d.text(((W-w2)/2,380+l.height+100),t2,font=f2,fill=fg)
    ink=(20,20,24) if bg==(255,255,255) else (240,242,248)
    # eye mark (photocell mark) at the bottom edge, like real rolls
    d.rectangle([58,H-150,74,H-86],fill=ink)
    # registration crosshairs
    for (cx,cy) in ((W//2,70),(W//2,H-110)):
        d.ellipse([cx-11,cy-11,cx+11,cy+11],outline=ink,width=2); d.line([(cx-18,cy),(cx+18,cy)],fill=ink,width=2); d.line([(cx,cy-18),(cx,cy+18)],fill=ink,width=2)
    # HijyenLab info band (taken from the real printed rolls)
    bm=Image.open('/tmp/claude-0/s/063606834060/scratchpad/rulo/band_mask2.png')
    bw=800; bm=bm.resize((bw,int(bm.height*bw/bm.width)),Image.LANCZOS)
    im.paste(Image.new('RGB',bm.size,ink),((W-bw)//2,150),bm)
    return im
repeat((255,255,255),COB,LC).save('baski_beyaz.png')
repeat(COB,(255,255,255),LW).save('baski_kobalt.png')
repeat((16,16,18),(255,255,255),LW).save('baski_lacivert.png')
