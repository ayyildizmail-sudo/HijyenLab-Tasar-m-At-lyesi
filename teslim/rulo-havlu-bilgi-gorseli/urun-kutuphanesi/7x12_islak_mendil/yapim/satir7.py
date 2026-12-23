"""Sariyer paketinde alt satir: Set Ambalaj bilgisi yerine HijyenLab bilgisi (kullanici onayi, 23 Aralik 2026)."""
import cv2,numpy as np,subprocess
from PIL import Image,ImageDraw,ImageFont
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s)
o=cv2.imread('paket7_sariyer_borekcisi.png',-1); im=o[...,:3].astype('f4'); h,w=im.shape[:2]
g=im.mean(2); y0,y1,x0,x1=708,756,405,895
d=np.zeros((h,w),'u1'); d[y0:y1,x0:x1]=(g[y0:y1,x0:x1]<105); ys,xs=np.where(d); print('eski satir',xs.min(),xs.max(),ys.min(),ys.max())
lft=ys[xs<xs.min()+60].mean(); rgt=ys[xs>xs.max()-60].mean(); ang=np.degrees(np.arctan2(rgt-lft,xs.max()-xs.min()-60)); cx,cy=(xs.min()+xs.max())/2,(lft+rgt)/2
m=cv2.dilate(d,np.ones((11,11),'u1')); n=(1-m).astype('f4')[...,None]
f=lambda z,s:G(z*n,s)/np.maximum(G(np.repeat(n,3,2),s),1e-3)
dolgu=f(im,9); doku=np.roll((im-f(im,4))*(1-G(cv2.dilate(m,np.ones((5,5),"u1")),1.5)[...,None]),(0,250),(0,1)); a=G(m,1.5)[...,None]
im=im*(1-a)+(dolgu+doku*.6)*a
F=subprocess.run("fc-list | grep -i 'LiberationSans-Regular' | head -1 | cut -d: -f1",shell=True,capture_output=True,text=True).stdout.strip()
t='www.hijyenlab.com     0542 569 98 69'; S=4; c=Image.new('L',(w*S,h*S),0); ft=ImageFont.truetype(F,30*S); ImageDraw.Draw(c).text((cx*S,cy*S),t,font=ft,fill=255,anchor='mm',stroke_width=3,stroke_fill=255)
k=np.array(c.rotate(-ang,Image.BICUBIC,center=(cx*S,cy*S)).resize((w,h),Image.LANCZOS)).astype('f4')/255; k=(G(k,.6)*.97)[...,None]
im=im*(1-k)+np.float32([14,18,18])*k
o[...,:3]=im.clip(0,255).astype('u1'); cv2.imwrite('paket7_sariyer_borekcisi_hijyenlab.png',o)
al=o[...,3:]/255.; v=o[...,:3]*al+180*(1-al); cv2.imwrite('s.png',np.vstack([cv2.resize(v,(1300,770)),cv2.resize(v[640:769,350:950],(1300,280),interpolation=3)]))
