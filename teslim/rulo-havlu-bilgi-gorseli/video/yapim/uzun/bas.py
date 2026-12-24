"""Musteri logosunu gercek 20x25 paket fotografina kendi rengiyle basar -> mp/<ad>.png"""
import re,sys,cv2,numpy as np
s=open('/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/oteller/yapim/otel.py').read(); exec(s[:s.index("S={}")])
ad,kut,(cx,cy),mw,mh,*_=U['katli_20x25']; L,al,koyu=bos(ad,kut); h,w=L.shape; med=float(np.median(L[al>250])); s=L/med; yy,xx=np.mgrid[0:h,0:w].astype('f4'); lo=G(s,9); gx,gy=cv2.Sobel(lo,5,1,0),cv2.Sobel(lo,5,0,1)
def bas(yol,cikis):
    lg=cv2.imread(yol,-1); ys,xs=np.where(lg[...,3]>20); lg=lg[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('f4'); lg[...,:3]*=lg[...,3:]/255
    k=min(mw/lg.shape[1],mh/lg.shape[0],np.sqrt(150000/(lg.shape[0]*lg.shape[1]))); lg=cv2.resize(lg,None,fx=k,fy=k,interpolation=3 if k<1 else 2).clip(0,255); lh,lw=lg.shape[:2]; x0,y0=int(cx-lw/2),int(cy-lh/2)
    Z=np.full((h,w,3),255,'f4'); Z[y0:y0+lh,x0:x0+lw]=lg[...,:3]+255*(1-lg[...,3:]/255); wr=lambda z:G(cv2.remap(z,xx+gx*25,yy+gy*25,1),.65); Z=np.dstack([wr(Z[...,i]) for i in range(3)])/255
    film=np.dstack([L*.992,L*.997,L]); pr=1-Z.min(2,keepdims=True); o=film*Z+pr*np.clip((s-1.01)*2.2,0,.22)[...,None]*200+pr*5; cv2.imwrite(cikis,np.dstack([o.clip(0,252),al.astype('f4')]).astype('u1'))
D='lg/gercek_logolar/'; E='lg/kurumsal_logolar/'
LS=[('Cotto',D+'cotto'),('Ajlan',D+'ajlan'),('Kazancılar',D+'kazancilar'),('Kültür Sofrası',D+'kultur_sofrasi'),('Sarıhan',D+'sarihan'),('VOM',D+'vom'),('Zehra Bora',D+'zehra_bora'),('Salonika',D+'salonika'),('Orkun Group',D+'orkun'),('Garson Şükrü',E+'garson_sukru'),('Gürkan Şef',E+'gurkan_sef'),('7 Mehmet',E+'yedi_mehmet'),('Şahan',E+'sahan'),('Lacivert',E+'lacivert'),('Divan',E+'divan'),('Mövenpick',E+'movenpick'),('Barut Hotels',E+'barut'),('Rixos',E+'rixos'),('Sheraton',E+'sheraton'),('Swissotel',E+'swissotel'),('Titanic Hotels',E+'titanic'),('Four Seasons',E+'fourseasons'),('DoubleTree',E+'doubletree'),('Mandarin Oriental',E+'mandarin'),('TUI Magic Life',E+'tui'),('Vestel',E+'vestel')]
K20=K+'20x25_katli/paket20_'
GP=[('Fresko',K20+'fresko.png'),('CemCem',K20+'cemcem.png'),('Yirmibir',K20+'yirmibir.png'),('Meşhur Aydın Çorbacısı',K20+'meshur_aydin.png'),('Aslancı Gurme',K20+'aslanci_gurme.png')]
if __name__=='__main__':
    from PIL import Image,ImageDraw,ImageFont
    A=[]
    for t,y in LS: c='mp/'+y.split('/')[-1]+'.png'; bas(y+'.png',c); A.append((t,c))
    A+=GP; n=len(A); W_,cw,rh=1290,410,300; rows=-(-n//3); z=np.full((190+rows*rh+30,W_,3),(214,220,224),'f4'); P=[]
    for i,(t,c) in enumerate(A):
        o=cv2.imread(c,-1).astype('f4'); k=375/o.shape[1]; o=cv2.resize(o,None,fx=k,fy=k,interpolation=3); x=40+(i%3)*cw; y=190+(i//3)*rh; hh,ww=o.shape[:2]; Q=np.zeros(z.shape[:2],'f4'); Q[y:y+hh,x:x+ww]=o[...,3]/255; r=slice(max(y-30,0),y+hh+50); z[r]*=1-.33*G(np.roll(Q,(7,5),(0,1))[r],8)[...,None]; q=o[...,3:]/255; z[y:y+hh,x:x+ww]=z[y:y+hh,x:x+ww]*(1-q)+o[...,:3]*q; P.append((x,y+hh+10,i+1,t))
    im=Image.fromarray(z.clip(0,255).astype('u1')[...,::-1]); d=ImageDraw.Draw(im); B=FT.replace('Regular','Bold')
    d.text((40,42),'Koku videosu için paket seçin',font=ImageFont.truetype(B,54),fill=(11,34,134)); d.text((40,115),'4 numara yazmanız yeterli. 27–31 sizin çektiğiniz gerçek paketler.',font=ImageFont.truetype(FT,31),fill=(60,62,70))
    for x,y,i,t in P: d.text((x,y),str(i),font=ImageFont.truetype(B,40),fill=(11,34,134)); d.text((x+(34 if i<10 else 56),y+9),t,font=ImageFont.truetype(FT,28),fill=(45,45,50))
    im.save('secim.jpg',quality=93)
