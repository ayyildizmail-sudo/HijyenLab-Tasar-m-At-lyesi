import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
import subprocess
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
f=subprocess.run("fc-list | grep -i -m1 'DejaVuSans.ttf' | cut -d: -f1",shell=True,capture_output=True,text=True).stdout.strip()
W,H=2400,2500; z=np.full((H,W,3),(178,190,198),'f4'); T=[]
def koy(ad,x,y,w,t):
    global z
    o=cv2.imread(ad,-1).astype('f4'); s=w/o.shape[1]; o=cv2.resize(o,None,fx=s,fy=s,interpolation=3); h=o.shape[0]; A=np.zeros((H,W),'f4'); A[y:y+h,x:x+w]=o[...,3]/255
    for d,g,c in((14,16,.3),(3,4,.35)): z*=1-c*G(np.roll(A,(d,d),(0,1)),g)[...,None]
    q=o[...,3:]/255; z[y:y+h,x:x+w]=z[y:y+h,x:x+w]*(1-q)+o[...,:3]*q; T.append((x+w//2,y+h+30,t))
P=[('cemcem','CemCem'),('inspera','İnspera'),('fresko','Fresko Lounge'),('yirmibir','Yirmibir'),('meshur_aydin','Meşhur Aydın Çorbacısı'),('aslanci_gurme','Aslancı Gurme (arka dikişli yüz)')]
for i,(a,t) in enumerate(P): koy(f'paket20_{a}.png',70+(i%3)*770,130+(i//3)*520,720,t)
for a,x,w,t in(('katli_kapali',110,420,'Katlı, paketten çıktığı hâl'),('katli_uzun',650,352,'Bir kat açık'),('katli_yarim_acik',1120,520,'Yarım açık'),('acik',1750,560,'Tam açık (kat izli)')): koy(f'havlu20_{a}.png',x,1300,w,t)
im=Image.fromarray(z.clip(0,255).astype('u1')[...,::-1]); d=ImageDraw.Draw(im); F=lambda n:ImageFont.truetype(f,n)
d.text((70,40),'20×25 katlı havlu: paketler ve havlu hâlleri',font=F(46),fill=(35,35,40))
for x,y,t in T: d.text((x,y),t,font=F(28),fill=(55,55,60),anchor='mt')
im.save('00_genel_bakis_20x25.jpg',quality=93)
