# kurgu.py CIKTI [kare kare ...] : 24 kare/sn, 1080x1920
import cv2,numpy as np,sys,subprocess,glob,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H,FPS,SURE=1080,1920,24,28.2; cv2.setNumThreads(2)
e=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(float(min(1,max(0,x))))
K=[0,3.15,6.4,9.6,11.3,12.9,14.8,18.3,22.5,SURE]
FOTO=[('tabela_t',.50),('kubbe',.44),('revak',.66),('kapi_t',.50),('tas_t',.56),('kurna_t',.34)]
ZB=[(1.02,1.12,560,960),(1.14,1.02,575,760),(1.02,1.12,600,660),(1.12,1.03,600,700),(1.02,1.10,575,1010),(1.10,1.02,560,1120)]
def ac(ad,px):
    im=cv2.imread(f'ref/{ad}.png')[:,:,:3]; h,w=im.shape[:2]; s=max(W/w,H/h); S2=1.14; im=cv2.resize(im,None,fx=s*S2,fy=s*S2,interpolation=cv2.INTER_LANCZOS4); im=cv2.addWeighted(im,1.35,cv2.GaussianBlur(im,(0,0),1.6),-.35,0)
    return im.astype('f4')/255,S2,(w*s-W)*px,(h*s-H)*.5
IM=[ac(*f) for f in FOTO]
yy,xx=np.mgrid[0:H,0:W].astype('f4')
SEP=np.float32([.80,.915,1.])  # BGR sicak ton
def foto(i,t):
    im,S2,ox,oy=IM[i]; a,b,cx,cy=ZB[i]; u=(t-K[i]+.3)/(K[i+1]-K[i]+.6); z=a+(b-a)*u
    M=np.float32([[S2/z,0,(cx+ox)*S2-cx*S2/z],[0,S2/z,(cy+oy)*S2-cy*S2/z]])
    if i==4:   # tastaki suyun kirilmasi: yalniz tasin icinde, el disarida
        d=np.hypot((xx-575)/z,(yy-985)/z); g=np.clip((330-d)/70,0,1)*np.clip((xx-300)/60,0,1); r=d/17
        dx=g*(2.6*np.sin(r-t*9)+1.6*np.sin(yy/23+t*7)); dy=g*(2.6*np.cos(r*1.1-t*8)+1.4*np.sin(xx/19-t*6))
        mx=M[0,0]*(xx+dx)+M[0,2]; my=M[1,1]*(yy+dy)+M[1,2]; return cv2.remap(im,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
# tek isigin yolu: (t,x,y,r)
Y=[(0,470,985,330),(1.5,565,960,470),(2.75,590,930,480),(3.6,560,420,430),(5.8,585,900,500),(6.75,700,520,470),(9.1,610,690,510),(9.95,600,560,430),(10.9,600,760,490),(11.6,575,1000,500),(12.6,580,1015,525),(13.2,545,1060,470),(14.1,570,1120,500),(14.9,-700,1500,480)]
def isik(t):
    for a,b in zip(Y,Y[1:]):
        if a[0]<=t<=b[0]: k=(t-a[0])/(b[0]-a[0]); k=k*k*(3-2*k); return [a[j]+(b[j]-a[j])*k for j in(1,2,3)]
    return Y[-1][1:]
GR1=np.clip(np.maximum((.30*H-yy)/(.18*H),(yy-.76*H)/(.16*H)),0,1)[...,None]
def sahne_foto(t):
    i=max(j for j in range(6) if K[j]<=t or j==0); im=foto(i,t)
    if i==0: im=im*(1-GR1)+np.float32([.047,.067,.09])*GR1
    for j,s in((i+1,-1),):
        if j<6 and K[j]-t<.28: w=.5+.5*np.clip((t-K[j])/.28,-1,0)*1.0; w=e(w); im=im*(1-w)+foto(j,t)*w
    if i>0 and t-K[i]<.28:
        w=e(.5+.5*(t-K[i])/.28); o=foto(i-1,t)
        if i==1: o=o*(1-GR1)+np.float32([.047,.067,.09])*GR1
        im=foto(i,t)*w+o*(1-w)
    x,y,r=isik(t); d=np.hypot(xx-x,(yy-y)/1.02)/r; m=np.clip((1-d)/.22,0,1); m=(m*m*(3-2*m))[...,None]
    hale=np.exp(-np.maximum(d-.8,0)*3.2)[...,None]; im=im*SEP
    gri=im.mean(2,keepdims=True); kar=(gri*.25+im*.75)*(.27+.13*hale); ay=np.clip((im-.5)*1.06+.5,0,1)*.97+np.float32([.0,.012,.025])
    return kar*(1-m)+ay*m
def uc(ad,f):
    L=sorted(glob.glob(ad+'/*.png')); p=f'{ad}/{f:04d}.png'
    if not os.path.exists(p): p=min(L,key=lambda q:abs(int(q[-8:-4])-f))
    im=cv2.imread(p); 
    if im.shape[1]!=W: im=cv2.resize(im,(W,H),interpolation=cv2.INTER_LANCZOS4); im=cv2.addWeighted(im,1.3,cv2.GaussianBlur(im,(0,0),1.8),-.3,0)
    return im.astype('f4')/255
S9=cv2.imread('s8son/0110.png').astype('f4')/255
KOYU=lambda f:.50+.50*e((f-14)/22)
def sahne3(t):
    if t<K[7]: return uc('s7',int(round((t-K[6])*FPS)))
    if t<K[8]: fn=11+int(round((t-K[7])*FPS)); im=uc('s8',min(fn,107))*KOYU(fn)
    if t>K[8]-.45:
        uu=(t-K[8]+.45)/6.2; z=1+.055*uu*uu*(3-2*uu); M=np.float32([[1/z,0,540*(1-1/z)],[0,1/z,1050*(1-1/z)]]); s=cv2.warpAffine(S9,M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
        w=e((t-K[8]+.45)/.45); im=s if w>=1 else im*(1-w)+s*w
    return im
F=lambda b:ImageFont.truetype('dl/Marcellus-Regular.ttf',b)
KREM,ALTIN=(250,238,218),(244,206,140)
XB=os.environ.get('X')=='1'
def yazi(L):   # L: (metin,y_orta,boy,renk) ; golgeli katman
    k=Image.new('RGBA',(W,H),(0,0,0,0)); g=Image.new('L',(W,H),0); d,dg=ImageDraw.Draw(k),ImageDraw.Draw(g)
    L=[(m,y+(45 if y<700 else -52)*XB,b,c) for m,y,b,c in L]
    for m,y,b,c in L: d.text((540,y),m,font=F(b),fill=c+(255,),anchor='mm'); dg.text((540,y+4),m,font=F(b),fill=255,anchor='mm')
    gg=np.asarray(g.filter(ImageFilter.GaussianBlur(16)),'f4')/255*1.15+np.asarray(g.filter(ImageFilter.GaussianBlur(5)),'f4')/255*.4; a=np.asarray(k,'f4')/255
    return a[...,2::-1],a[...,3:4],np.clip(gg,0,.85)[...,None]
lg=Image.open('ref/hl_beyaz.png').convert('RGBA'); lg=lg.resize((int(1400*122/534),122),3); lk=Image.new('RGBA',(W,H),(255,255,255,0)); lk.paste(lg,((W-lg.width)//2,1420-52*XB)); la=np.asarray(lk,'f4')[...,3:4]/255
T=[(.25,2.95,yazi([("1556’da başlayan",1470,104,KREM),("bir hikâye",1580,104,KREM)])),
(3.55,6.2,yazi([('Yaptıran',1350,58,ALTIN),('Hürrem Sultan',1450,122,KREM)])),(6.8,9.4,yazi([('Mimarı',1350,58,ALTIN),('Mimar Sinan',1450,122,KREM)])),
(9.8,11.2,yazi([('Başrolde',1350,58,ALTIN),('Işık',1460,140,KREM)])),(11.45,12.8,yazi([('Başrolde',310,58,ALTIN),('Su',420,140,KREM)])),(13.05,14.6,yazi([('Başrolde',310,58,ALTIN),('Mermer',420,140,KREM)])),
(15.1,17.6,yazi([('Bu bölümde',400,100,KREM),('bir konuk var',515,100,KREM)])),
(20.1,99,yazi([('Konuk oyuncu',300,58,ALTIN),('Islak havlu',425,156,KREM)])),(24.0,99,yazi([('Islak havlusu',1384,50,ALTIN)])),(25.7,99,yazi([('Sizin logonuzla da hazırlarız',1588,68,KREM)]))]
UST=np.clip(1-yy/(.44*H),0,1)[...,None]; UST=UST*UST*(3-2*UST); ALT=np.clip((yy-.665*H)/(.07*H),0,1)[...,None]
RNG=np.random.default_rng(1); GREN=[cv2.GaussianBlur(RNG.normal(0,1,(H+64,W+64)).astype('f4'),(0,0),.8)*1.9 for _ in range(4)]
def kare(n):
    t=n/FPS
    if t<K[6]-.3: im=sahne_foto(t)
    elif t<K[6]+.2: w=e((t-K[6]+.3)/.5); im=sahne_foto(min(t,K[6]-.01))*(1-w)+uc('s7',max(0,int(round((t-K[6])*FPS))))*w
    else: im=sahne3(t)
    if abs(t-K[7])<.3: im=im*(.10+.90*e(abs(t-K[7])/.3))
    g=.55*e((t-15)/.6)*(1-e((t-17.5)/.4))+.70*e((t-19.8)/.8); im=im*(1-g*UST**.7) if g>0 else im
    g=.86*e((t-23.4)/.9); im=im*(1-g*ALT)+np.float32([.02,.03,.04])*g*ALT if g>0 else im
    for a,b,(r,al,gl) in T:
        if a<=t<b+.25:
            o=e((t-a)/.55)*(1-e((t-b)/.25)); dy=int(round(14*(1-e((t-a)/.8))))
            if dy: r,al,gl=[np.roll(q,dy,0) for q in(r,al,gl)]
            im=im*(1-gl*o*.75); im=im*(1-al*o)+r*al*o
    if t>=24.15: o=e((t-24.15)/.55); im=im*(1-la*o)+la*o
    if t>SURE-.35: im=im*(1-.0*e((t-SURE+.35)/.35))
    ox,oy=(n*29)%64,(n*47)%64; im=im*255+GREN[n%4][oy:oy+H,ox:ox+W,None]
    return np.clip(im+.5,0,255).astype('u1')
if __name__=='__main__':
    c=sys.argv[1]
    if len(sys.argv)>3 and sys.argv[2]!='aralik':
        fs=[kare(int(float(x)*FPS)) for x in sys.argv[2:]]; w=360; cv2.imwrite(c,np.vstack([np.hstack([cv2.resize(f,(w,640),interpolation=cv2.INTER_AREA) for f in (fs+[fs[-1]*0]*6)[i:i+6]]) for i in range(0,len(fs),6)]))
    else:
        a,b=int(sys.argv[3]),int(sys.argv[4]); p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -crf 12 -preset veryfast -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf {"crop=1080:1350:0:270," if XB else ""}scale=out_color_matrix=bt709:out_range=tv {c}'.split(),stdin=subprocess.PIPE)
        for n in range(a,b): p.stdin.write(kare(n).tobytes())
        p.stdin.close(); p.wait()
