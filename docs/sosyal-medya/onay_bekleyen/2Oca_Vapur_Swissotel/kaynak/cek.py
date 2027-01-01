import sys,numpy as np
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFilter,ImageFont
Z=np.asarray(Image.open('z1.png').convert('RGB'));Y=1210
g1=Image.open('g1.png');g1.load();g2=Image.open('g2.png');g2=g2.resize((int(g2.width*1.12),int(g2.height*1.12)),Image.LANCZOS)
P0=Image.open('paket.png').convert('RGBA');PW=980;PH=int(PW*P0.height/P0.width);pk=P0.resize((PW,PH),Image.LANCZOS)
a=np.asarray(pk).astype(float);yy=np.linspace(0,1,PH)[:,None,None];a[...,:3]*=np.array([1.0,.985,.95])*(1.02-.16*yy**2);a[...,:3]=a[...,:3].clip(0,250);pk=Image.fromarray(a.astype('uint8'))
F=lambda s:ImageFont.truetype('InterDisplay-SemiBold.otf',s)
rng=np.random.default_rng(4)
def oct(w,h):
  o=np.zeros((h,w))
  for s,am in((48,.34),(18,.3),(7,.22),(3,.14)):
    n=rng.random((h//s*3+3,w//s+3));o+=am*np.asarray(Image.fromarray((n*255).astype('uint8')).resize((w,h),Image.BICUBIC))/255
  o=(o-o.mean())/o.std();return o
N1=oct(3000,200);N2=oct(3000,200)
X=np.arange(1080)[None];R=np.arange(Y,1920)[:,None];D=(R-Y)/(1920-Y)
def su(t):
  am=1.5+9*D
  dx=am*(np.sin(R/ (6+26*D)+t*2.1+X/170)+.6*np.sin(X/ (40+110*D)-t*1.6+R/23))
  dy=(.6+5*D)*(np.sin(X/(28+70*D)+t*2.4)+.8*np.sin(X/(17+45*D)-t*1.9+R/(8+20*D)))
  return Z[np.clip(R+dy,Y+1,1919).astype(int),np.clip(X+dx,0,1079).astype(int)]
def kopuk(fr,cx,w,wl,t,burun,k=1.):
  """su hattinda kopuk; burun solda"""
  h=120;x0=cx-w/2-60;xs=np.arange(1080);u=(xs-x0)
  nx=(u-0).astype(int);off=int(t*330)
  ys=np.arange(h)[:,None];c=54
  n=N1[20:20+h][:,(nx-off)%3000]*.6+N2[40:40+h][:,(nx-int(off*.6)+700)%3000]*.45
  arka=np.clip((u-w)/500,0,1);on=np.exp(-np.clip(u-30,0,None)/120.)
  kal=(13+20*on+26*arka)*k*np.clip(1+.45*N2[60][(nx-int(off*.8))%3000],.5,2.1);A=np.exp(-((ys-c-6*arka*2)/kal)**2)*(u>0)*np.clip(u/40,0,1)*(1-arka)**.7
  A=np.clip(A*1.55-.62+n*.42,0,1)*np.clip(A*3,0,1)*.9
  y0=int(wl)-c;r=fr[y0:y0+h];r[:]=r*(1-A[...,None])+np.array([244,249,250])*A[...,None]
def yansi(fr,im,x,wl,t,g=.5,h=230):
  f=im.transpose(Image.FLIP_TOP_BOTTOM).resize((im.width,h)).filter(ImageFilter.GaussianBlur(5));A=np.asarray(f).astype(float)
  L=np.zeros((h,1080,4));x=int(x);s0=max(0,-x);e=min(im.width,1080-x)
  if e<=s0:return
  L[:,x+s0:x+e]=A[:,s0:e];ys=np.arange(h)[:,None];sx=np.clip(X+ (3+ys/9)*np.sin(ys/5.5+t*3+X/130),0,1079).astype(int);L=L[ys,sx]
  a=L[...,3:]/255*g*(1-ys/h)[...,None]**1.1;y0=int(wl);r=fr[y0:y0+h];r[:]=r*(1-a)+ (L[...,:3]*.62+r*.3)*a
def koy(fr,im,x,y):
  x=int(round(x));y=int(round(y));s0=max(0,-x);e=min(im.width,1080-x)
  if e<=s0:return
  A=np.asarray(im)[:,s0:e].astype(float);r=fr[y:y+im.height,x+s0:x+e];a=A[...,3:]/255;r[:]=r*(1-a)+A[...,:3]*a
def yaz(im,y,en,tr,s,al,col=(255,255,255),dy=0):
  L=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(L);f=F(s)
  sh=Image.new('L',im.size,0);ds=ImageDraw.Draw(sh)
  for i,tx in enumerate((en,tr)):
    yy=y+i*s*1.2+dy;d.text((540,yy),tx,font=f,fill=col+(255,),anchor='mt');ds.text((540,yy+3),tx,font=f,fill=150,anchor='mt')
  sh=sh.filter(ImageFilter.GaussianBlur(9));im.paste((10,25,60),(0,0),sh.point(lambda v:int(v*al*.8)));L.putalpha(L.split()[3].point(lambda v:int(v*al)));im.paste(L,(0,0),L)
eo=lambda x:1-(1-min(1,max(0,x)))**3
V=800.;PX0=2490
def px(t):
  if t<1.1: return 1470-25*t
  u=min(1,(t-1.1)/2.3);e=u*u*(3-2*u)*.35+(1-(1-u)**3)*u**.35*.65
  return 1442.5+(540-1442.5)*e-9*max(0,t-3.4)
def sahne1(t,ty,kap=False):
  fr=Z.astype(float).copy();fr[Y:]=su(t)
  x1=-20-V*.9*t;koy(fr,g1,x1,1012+np.sin(t*2)*1.5)
  x2=1010-V*t
  im2=g2;koy(fr,im2,x2,1120+np.sin(t*2.3)*2)
  x=px(t);wl=1560+np.sin(t*1.9)*5
  if x-PW/2<1140:
    rot=np.sin(t*1.5)*.9-.3;p=pk.rotate(rot,Image.BICUBIC,expand=True)
    sh=np.exp(-((np.arange(1480,1640)-1566)/26.)**2)[:,None]*np.clip((X-(x-PW/2+10))/60,0,1)*np.clip((x+PW/2-10-X)/60,0,1)*.5;r=fr[1480:1640];r*=(1-sh[...,None])
    yansi(fr,pk,x-PW/2,wl-4,t)
    # govde: su hatti altini kes
    A=np.asarray(p).copy();top=wl-PH+70-(p.height-PH)/2;ys=top+np.arange(p.height)[:,None];xx=np.arange(p.width)[None]
    cut=wl+4*np.sin(xx/38+t*5)+2.5*np.sin(xx/15-t*7);A[...,3]=A[...,3]*np.clip((cut-ys)/3,0,1)
    koy(fr,Image.fromarray(A),x-p.width/2,top);kopuk(fr,x,PW,wl,t,1)
  im=Image.fromarray(fr.clip(0,255).astype('uint8'))
  for a0,b0,en,tr in((-1,.7,'Ferry.','Vapur.'),(.7,1.4,'Ferry.','Vapur.'),(1.4,3.1,'Wet towel.','Islak havlu.'),(3.1,9,'Made for Swissôtel.','Swissôtel için üretildi.')):
    if kap: a0,b0=(-1,9) if tr=='Islak havlu.' else (9,9)
    if a0<=t<b0:
      u=1 if a0<0 else eo((t-a0)/.18);yaz(im,ty,en,tr,92 if a0<3 else 84,u,dy=(1-u)*26)
  return im

Z2=np.asarray(Image.open('../swiss/film/zemin.jpg').convert('RGB')).astype(float)
pol=[(0,470),(65,470),(90,560),(160,530),(200,600),(240,540),(345,560),(350,630),(410,640),(480,625),(545,690),(605,695),(650,690),(740,725),(755,697),(860,705),(876,712),(871,600),(880,484),(890,484),(898,600),(897,712),(925,714),(924,600),(933,484),(943,484),(951,600),(947,712),(960,700),(985,700),(1000,672),(1030,655),(1060,622),(1090,655),(1120,672),(1135,700),(1150,697),(1167,695),(1170,845),(1230,822),(1300,842),(1660,868),(1660,1300),(0,1300)]
_m=Image.new('L',(1620,1320),0);ImageDraw.Draw(_m).polygon(pol,fill=255);_m=_m.filter(ImageFilter.GaussianBlur(2)).resize((540,440),Image.LANCZOS)
M2=np.zeros((1920,1080));M2[480:920,540:]=np.asarray(_m)/255.;M2[915:]=1;M2[:,:540]=1;M2=M2[...,None]
W2=390;H2=int(W2*P0.height/P0.width);p2=pk.resize((W2,H2),Image.LANCZOS)
LG=Image.open('logo-kobalt.png').convert('RGBA');LG=LG.resize((220,int(220*LG.height/LG.width)),Image.LANCZOS)
def sahne2(t,ty,Xo):
  fr=Z2.copy();cx=835+440*(1-eo((t+.45)/2.9));wl=716+np.sin(t*2)*1.2
  p=p2.rotate(np.sin(t*1.6)*.7,Image.BICUBIC,expand=True);A=np.asarray(p).copy();top=wl-H2+27-(p.height-H2)/2
  cut=wl+1.5*np.sin(np.arange(p.width)[None]/17+t*5);A[...,3]=A[...,3]*np.clip(cut-(top+np.arange(p.height)[:,None]),0,1)
  yansi(fr,p2,cx-W2/2,wl-1,t,.35,70);koy(fr,Image.fromarray(A),cx-p.width/2,top);kopuk(fr,cx,W2,wl,t,1,.42)
  fr=fr*(1-M2)+Z2*M2;im=Image.fromarray(fr.clip(0,255).astype('uint8'))
  z=1.0+.06*min(1,t/3.1);ox,oy=800,800;im=im.transform((1080,1920),Image.AFFINE,(1/z,0,ox-ox/z,0,1/z,oy-oy/z),Image.BICUBIC)
  lg=LG;im.paste(lg if Xo==0 else (255,255,255),(64,245 if Xo==0 else 378),lg)
  u=eo((t-.25)/.3);yaz(im,ty,'Swissôtel’s wet towels are here.','Swissôtel’in ıslak havluları geldi.',60,u,dy=(1-u)*22);return im
def kare(i):
  t=i/30
  for h,t1 in((1920,250),(1350,385)):
    im=sahne1(t,t1) if i<138 else sahne2(t-4.6,1440,0 if h==1920 else 1)
    if h==1350: im=im.crop((0,330,1080,1680))
    im.save(f'f{h}/{i:04d}.jpg',quality=95,subsampling=0)
if __name__=='__main__':
  import os
  if sys.argv[1]=='tum':
    for h in(1920,1350): os.makedirs(f'f{h}',exist_ok=True)
    with Pool(4) as p:p.map(kare,range(231),chunksize=4)
  else:
    for v in sys.argv[1].split(','):
      t=float(v);(sahne1(t,250) if t<5 else sahne2(t-5,1440,0)).save(f's{t}.jpg',quality=92)
