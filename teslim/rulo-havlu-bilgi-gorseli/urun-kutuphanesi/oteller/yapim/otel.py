"""Gercek paket fotografi taban: eski baski silinir, otel logosu kendi rengi ve bicimiyle konur."""
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
R='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/'; K=R+'rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'; LG=R+'rulo-video/kaynak/logolar/'
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s); FT='/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
# taban, baski kutulari, logo merkezi, en cok en/boy, ust-alt yazi y, punto, ust yazi
U={'rulo_25x30':('paket_four_seasons.png',[(370,30,1040,478)],(690,238),590,245,(66,414),21,'Islak Havlu / Refreshing Towel'),
'katli_20x25':('20x25_katli/paket20_inspera.png',[(350,230,960,700)],(650,356),680,365,(84,636),27,'Islak Havlu / Refreshing Towel'),
'mendil_7x12':('7x12_islak_mendil/paket7_muyessera.png',[(110,150,1210,640),(400,10,960,68),(370,690,960,762)],(660,392),700,390,(37,732),27,'Serinletici Mendil / Refreshing Towel')}
O={'hilton':((0x99,0x4b,0x10),0),'hyatt':((0x52,0x1c,0x0a),0),'marriott':((255,255,255),1)}
def bos(ad,kut):
    o=cv2.imread(K+ad,-1); im=o[...,:3].astype('f4'); al=o[...,3]; lab=cv2.cvtColor(im/255,cv2.COLOR_BGR2LAB); L=lab[...,0]*2.55; ch=np.hypot(lab[...,1],lab[...,2]); h,w=L.shape
    box=np.zeros((h,w),bool); [box.__setitem__((slice(b,d),slice(a,c)),True) for a,b,c,d in kut]
    ref=G(cv2.dilate(G(L,1),np.ones((41,41))),18); m=(((L<ref*.80)|(ch>7))&box&(al>8)).astype('u1')
    if ad.startswith('paket_four'): m[(np.mgrid[0:h,0:w][0]>428)&box]=1
    m=cv2.dilate(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),'u1')),cv2.getStructuringElement(2,(13,13)))*box.astype('u1')
    n=((1-m)*(al>235)).astype('f4'); f=lambda s:G(L*n,s)/np.maximum(G(n,s),1e-3); d=np.where(G(n,12)>.08,f(12),f(55)); d=np.where(m>0,G(d,5),d)
    gr=np.random.default_rng(3).normal(0,1,(h,w)); gr=G(gr,.9)*2.2; a=G(m,2); a[al<2]=0
    L2=L*(1-a)+(d+gr)*a; return L2,al,(ch>14)&~box
def yazi(w,h,t,x,y,p):
    c=Image.new('L',(w*4,h*4),0); ImageDraw.Draw(c).text((x*4,y*4),t,font=ImageFont.truetype(FT,p*4),fill=255,anchor='mm',stroke_width=1,stroke_fill=255); return np.array(c.resize((w,h),Image.LANCZOS)).astype('f4')/255
S={}
for u,(ad,kut,(cx,cy),mw,mh,(ya,yb),p,ust) in U.items():
    L,al,koyu=bos(ad,kut); h,w=L.shape; med=float(np.median(L[al>250])); s=L/med; yy,xx=np.mgrid[0:h,0:w].astype('f4')
    lo=G(s,9); gx,gy=cv2.Sobel(lo,5,1,0),cv2.Sobel(lo,5,0,1)
    for m,(renk,kir) in O.items():
        lg=cv2.imread(LG+m+'.png',-1).astype('f4'); k=min(mw/lg.shape[1],mh/lg.shape[0]); lg=cv2.resize(lg,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,255); lh,lw=lg.shape[:2]; x0,y0=int(cx-lw/2),int(cy-lh/2)
        A=np.zeros((h,w),'f4'); C=np.full((h,w,3),255,'f4'); A[y0:y0+lh,x0:x0+lw]=lg[...,3]/255; C[y0:y0+lh,x0:x0+lw]=lg[...,:3]
        T=np.maximum(yazi(w,h,ust,cx,ya,p),yazi(w,h,'www.hijyenlab.com     0542 569 98 69',cx,yb,p)) if u=='mendil_7x12' else np.zeros((h,w),'f4')   # havlularda bilgi arka dikisin icinde, on yuzde yalniz logo
        wr=lambda z:G(cv2.remap(z,xx+gx*25,yy+gy*25,1),.65)
        rb=np.float32(renk)
        if kir:   # kirmizi film uzerine beyaz logo
            film=np.float32([36,18,148])*np.clip(1+(s-1)*1.7,.3,1.22)[...,None]+np.clip((s-1.025)*3,0,.17)[...,None]*np.float32([190,185,215]); P=wr(np.maximum(A,T))[...,None]
            film=np.where(koyu[...,None],film*.35,film); o=film*(1-P)+np.float32([246,247,248])*np.clip(.975+(s-1)*.9,.5,1.02)[...,None]*P
        else:
            Z=C*A[...,None]+255*(1-A[...,None]); Z=Z*(1-T[...,None])+rb*T[...,None]; Z=np.dstack([wr(Z[...,i]) for i in range(3)])/255
            film=np.dstack([L*.992,L*.997,L]); film=np.where(koyu[...,None],rb*1.05*np.clip(L/110,.6,1.6)[...,None],film)
            pr=1-Z.min(2,keepdims=True); o=film*Z+pr*np.clip((s-1.01)*2.2,0,.22)[...,None]*200+pr*5
        out=np.dstack([o.clip(0,252),al.astype('f4')]).astype('u1'); cv2.imwrite(f'{u}_{m}.png',out); S[u,m]=out
W,H=2700,1500; z=np.full((H,W,3),(178,190,198),'f4'); T=[]
for j,(u,ub) in enumerate((('rulo_25x30','Rulo ıslak havlu 25×30'),('katli_20x25','Katlı ıslak havlu 20×25'),('mendil_7x12','Islak mendil 7×12'))):
    for i,m in enumerate(O):
        o=S[u,m]; ww=800; k=ww/o.shape[1]; o=cv2.resize(o,None,fx=k,fy=k,interpolation=cv2.INTER_AREA).astype('f4'); hh=o.shape[0]; x=75+i*875; y=(115,475,985)[j]; Q=np.zeros((H,W),'f4'); Q[y:y+hh,x:x+ww]=o[...,3]/255
        for d,g,c in((14,16,.3),(3,4,.35)): z*=1-c*G(np.roll(Q,(d,d),(0,1)),g)[...,None]
        q=o[...,3:]/255; z[y:y+hh,x:x+ww]=z[y:y+hh,x:x+ww]*(1-q)+o[...,:3]*q
    T.append((75,(115,475,985)[j]-42,ub))
im=Image.fromarray(z.clip(0,255).astype('u1')[...,::-1]); d=ImageDraw.Draw(im)
for x,y,t in T: d.text((x,y),t,font=ImageFont.truetype(FT,30),fill=(45,45,50))
im.save('00_oteller.jpg',quality=94)
