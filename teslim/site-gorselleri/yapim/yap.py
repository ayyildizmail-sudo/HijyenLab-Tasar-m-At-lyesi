# Kullanicinin gercek fotograflarindan site gorselleri. Havlu ve el gercek cekim; yalniz isik, leke ve arka plan duzeltilir.
import cv2,numpy as np
R='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/'; D='/tmp/claude-0/s/063606834060/scratchpad/hf_kur/doku/'
from PIL import Image,ImageDraw,ImageFont
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s); F=lambda p,b:ImageFont.truetype('/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/Blinker-%s.ttf'%p,b)
def cok(pts,sh,son=1.6):
    p=np.float32(pts+pts[:1]); t=np.arange(len(p)); u=np.linspace(0,len(p)-1,len(p)*12); q=np.stack([np.interp(u,t,p[:,i]) for i in(0,1)],1)
    m=np.zeros(sh[:2],'f4'); cv2.fillPoly(m,[np.int32(q*16)],1.,cv2.LINE_AA,4); return np.clip((G(m,son)-.35)/.5,0,1)
def yaz(ad,a): cv2.imwrite(ad+'.jpg',(np.clip(a,0,1)*255).astype('u1'),[1,93]); cv2.imwrite(ad+'.webp',(np.clip(a,0,1)*255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,82])
def koy(z,c,al,x,y,w,ac=0,g=1.):
    s=w/c.shape[1]; c=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); al=cv2.resize(al,(c.shape[1],c.shape[0]),interpolation=cv2.INTER_AREA); H,W=z.shape[:2]
    M=cv2.getRotationMatrix2D((c.shape[1]/2,c.shape[0]/2),ac,1); M[:,2]+=[x-c.shape[1]/2,y-c.shape[0]/2]; al=cv2.warpAffine(al,M,(W,H)); c=cv2.warpAffine(c,M,(W,H),borderMode=cv2.BORDER_REPLICATE)
    k=lambda s,dx,dy,q:G(np.roll(np.roll(al,dy,0),dx,1),s)*q*g; gg=1-(1-k(2,2,3,.6))*(1-k(9,8,11,.42))*(1-k(28,20,30,.28)); z=z*(1-gg[...,None]*np.float32([.86,.92,1.])); return z*(1-al[...,None])+c*al[...,None]
def zemin(ad,W,H,px,ox,oy,carp,gam=1.,sat=1.):
    a=cv2.imread(D+ad+'.jpg'); h=px*H//W; a=np.tile(a,(2,2,1))[oy:oy+h,ox:ox+px]; a=(cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)/255.).astype('f4')**gam; m=a.mean(2,keepdims=True); a=(m+(a-m)*sat)*np.float32(carp)
    yy,xx=np.mgrid[0:H,0:W].astype('f4'); return a*(1.10-.24*np.clip(np.hypot((xx-W*.25)/W,(yy-H*.15)/H),0,1.2))[...,None]
# 1) tam acik gercek havlu + paket + rulo, ayni olcek
a=(cv2.imread(R+'kaynak/ic_havlu/IMG_6895_acik_tam.jpg')); lk=np.zeros(a.shape[:2],'u1')
for x,y,r in((1088,1002,9),(1185,948,14),(1632,1222,30),(1525,138,11),(1420,985,9),(1216,1013,11),(1110,1370,9),(1343,1200,8),(1218,1062,8)): cv2.circle(lk,(x,y),r,255,-1)
a=(cv2.inpaint(a,lk,7,cv2.INPAINT_TELEA)/255.).astype('f4')
pts=[(552,42),(551,110),(560,300),(568,500),(567,540),(569,700),(566,880),(558,940),(569,1000),(573,1200),(584,1422),(900,1429),(1300,1439),(1600,1446),(1706,1448),(1697,1250),(1688,1000),(1669,850),(1681,700),(1675,600),(1700,500),(1686,400),(1674,300),(1681,120),(1674,14),(1400,16),(1000,36),(750,47)]
m=cok(pts,a.shape); g=a.mean(2); e=(m>.98).astype('f4'); taban=G(g*e,38)/np.maximum(G(e,38),1e-3); genis=G(g*e,170)/np.maximum(G(e,170),1e-3)
d=g/np.maximum(taban,.05)-1; d=np.clip(d,-.16,.10); f=.925*(1+d*.95)*(1+.35*(taban/np.maximum(genis,.05)-1)); hav=f[...,None]*np.float32([.972,.985,1.0]); s=slice(0,1475); s2=slice(530,1730); hav,m1=hav[s,s2],m[s,s2]
W,H=1600,1100; px=30.3; z=zemin('white_oak_veneer',W,H,5200,300,500,(.98,1.0,1.03),.95,.8)
z=koy(z,np.clip(hav,0,1),m1,520,532,px*25*1200/1130,0)
def png(p): b=cv2.imread(R+'urun-kutuphanesi/'+p,-1).astype('f4')/255; return b[...,:3]*np.float32([.965,.985,1.]),b[...,3]
z=koy(z,*png('paket_d_resort.png'),1255,380,px*17,-3); z=koy(z,*png('rulo_kapali_dogru.png'),1245,700,px*13,2.5); yaz('1_acik_havlu_paket_rulo',z)
p=Image.fromarray((np.clip(z,0,1)*255).astype('u1')[...,::-1]); dr=ImageDraw.Draw(p); K=(24,45,150)
def olcu(x0,y0,x1,y1,t,tx,ty):
    dr.line((x0,y0,x1,y1),fill=K,width=3); v=(y0==y1)
    for x,y in((x0,y0),(x1,y1)): dr.line((x,y-9,x,y+9) if v else (x-9,y,x+9,y),fill=K,width=3)
    f=F('Bold',38); w=dr.textlength(t,font=f); dr.rounded_rectangle((tx-w/2-14,ty-25,tx+w/2+14,ty+25),12,fill=(255,255,255)); dr.text((tx,ty),t,font=f,fill=K,anchor='mm')
olcu(142,1052,898,1052,'25 cm',520,1052); olcu(80,80,80,985,'30 cm',80,532); olcu(992,520,1518,520,'17 cm',1255,520); p.save('1b_acik_havlu_olculu.jpg',quality=93)
# 2) gercek el, gercek rulo: yalniz arka plan sadelesir
a=cv2.imread(R+'kaynak/ic_havlu/IMG_6892_elde_boydan.jpg'); q=1512/1282; rp=[(511,180),(530,160),(570,147),(615,143),(665,149),(715,164),(744,192),(759,222),(753,290),(743,370),(735,440),(724,600),(716,760),(706,880),(701,1010),(696,1120),(688,1143),(650,1161),(580,1171),(520,1163),(470,1148),(438,1128),(438,1080),(456,900),(467,740),(479,560),(491,380),(499,250)]
rp=[(x*q,y*q+300) for x,y in rp]; rm=cok(rp,a.shape,1.5); lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype('f4'); sk=((G(lab[...,1],1.2)-128)>8.5).astype('u1'); trn=np.zeros_like(sk); cv2.fillPoly(trn,[np.int32([(x*q,y*q+300) for x,y in((28,470),(38,425),(60,385),(88,352),(118,350),(120,470))])],1); sk|=trn
sk=cv2.morphologyEx(sk|(rm>.5).astype('u1'),cv2.MORPH_CLOSE,np.ones((9,9),'u1')); cn,_=cv2.findContours(sk,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); el=np.zeros_like(sk); cv2.drawContours(el,[max(cn,key=cv2.contourArea)],-1,1,-1); el=np.clip((G(el.astype('f4'),1.9)-.42)/.46,0,1); al=np.maximum(el,rm)
cv2.imwrite('/tmp/claude-0/s/063606834060/scratchpad/gf/mask.png',al*255)
lk=np.zeros(a.shape[:2],'u1'); cv2.circle(lk,(int(585*q),int(1010*q)+300),9,255,-1); cv2.circle(lk,(int(498*q),int(902*q)+300),7,255,-1); a=cv2.inpaint(a,lk,5,cv2.INPAINT_TELEA); L=cv2.cvtColor((a/255.).astype('f4'),cv2.COLOR_BGR2LAB); r3=rm; L[...,1]=L[...,1]*(.70*(1-r3)+.3*r3); L[...,2]=L[...,2]*(1.22*(1-r3)+.45*r3)+1.2*(1-r3); l=L[...,0]/100; L[...,0]=100*np.clip(np.where(r3>.5,l*1.06,l**.80*1.03),0,.985); c=np.clip(cv2.cvtColor(L,cv2.COLOR_LAB2BGR),0,1)
W,H=1600,1100; yy,xx=np.mgrid[0:H,0:W].astype('f4'); b=np.float32([1.,.972,.945])*(1.0-.13*np.clip(np.hypot((xx-W*.72)/W,(yy-H*.30)/H),0,1.2))[...,None]*.965; b=b*(1-.045*G(((xx*.55+yy)%520<250).astype('f4'),46)[...,None]); b=b+np.random.default_rng(1).normal(0,.006,(H,W,1)).astype('f4')
y0=360; s=H/(2016-y0)
c2=cv2.resize(c[y0:],None,fx=s,fy=s,interpolation=cv2.INTER_AREA); a2=cv2.resize(al[y0:],(c2.shape[1],c2.shape[0]),interpolation=cv2.INTER_AREA); w=c2.shape[1]; C=np.zeros((H,W,3),'f4'); A=np.zeros((H,W),'f4'); C[:,:w]=c2[:H]; A[:,:w]=a2[:H]; b=b*(1-.16*G(np.roll(A,(46,60),(0,1)),60)[...,None]); z=b*(1-A[...,None])+C*A[...,None]; yaz('2_gercek_el_gercek_rulo',z)
# 3) kumas yakindan
a=(cv2.imread(R+'kaynak/ic_havlu/IMG_6898_doku_kenar.jpg')/255.).astype('f4')[250:1350,330:1930]; g=a.mean(2); t=G(g,70); f=.90*(1+np.clip(g/t-1,-.2,.12)*.85)*(1+.45*(t/t.mean()-1)*.5); yaz('3_kumas_yakindan',f[...,None]*np.float32([.968,.984,1.]))
