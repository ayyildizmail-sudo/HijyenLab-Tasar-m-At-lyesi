import cv2, numpy as np, os, sys
D=os.path.dirname(os.path.abspath(__file__))+'/'
U='/root/.claude/uploads/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/'
W,H=1680,860
rng=np.random.default_rng(11)
SRC={'dt1':('167b1b23',None),'mv':('79033221',None),'mi2':('570d9a48',None),
     'mi1':('c859267f',(0,800)),'dt2':('f8e4a16a',(0,840))}

def hazirla(ad,L):
    f,cr=SRC[ad]
    im=cv2.imread(U+f+'-image.jpg').astype(np.float32)
    m=cv2.imread(D+ad+'_m.png',0).astype(np.float32)/255
    if cr: im=im[cr[0]:cr[1]]; m=m[cr[0]:cr[1]]
    # zemin tahmini (paket boyalı), gerçek gölge oranı
    R=(cv2.dilate((m>.05).astype(np.uint8),np.ones((151,151),np.uint8))*255)
    k=8; sm=cv2.resize(im,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA).astype(np.uint8)
    rm=cv2.resize(R,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST)
    bg=cv2.GaussianBlur(cv2.inpaint(sm,rm,15,cv2.INPAINT_TELEA),(0,0),6)
    bg=cv2.resize(bg,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    Lm=cv2.GaussianBlur(im.mean(2),(0,0),4); Lb=cv2.GaussianBlur(bg.mean(2),(0,0),4)
    ratio=np.clip(Lm/(Lb+1),0.3,1.0)
    ring=cv2.GaussianBlur(cv2.dilate((m>.05).astype(np.float32),np.ones((101,101),np.uint8)),(0,0),20)
    ratio=1-(1-ratio)*ring*(1-m)        # paket üstünde 1
    # beyaz ayarı: kumaşın ortalamasını nötr kabul et, sonra paketin parlaklarını beyaza çek
    bgm=im[(R==0)].mean(0); im=im*(bgm.mean()/bgm)
    pk=im[m>.9]; lum=pk.mean(1)
    hi=np.percentile(lum,98.5); lo=np.percentile(lum,1)
    beyaz=ad.startswith(('dt','mv'))
    g=(252 if beyaz else 238)/hi; im=np.clip((im-lo*0.25)*g/(1-lo*0.25/hi),0,255)
    im=255*np.power(im/255,0.80 if beyaz else 0.95)
    if beyaz:  # hafif soğuk inci beyazı, gri değil
        im*=np.array([1.01,1.0,0.985],np.float32)
    ys,xs=np.where(m>.05); y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max()
    pad=220; y0,x0=max(y0-pad,0),max(x0-pad,0); y1,x1=min(y1+pad,im.shape[0]),min(x1+pad,im.shape[1])
    s=L/(xs.max()-xs.min())
    rs=lambda a,i=cv2.INTER_AREA: cv2.resize(a[y0:y1,x0:x1],None,fx=s,fy=s,interpolation=i)
    return rs(im),rs(m),rs(ratio)

def dondur(a,ang,bv=0):
    h,w=a.shape[:2]; M=cv2.getRotationMatrix2D((w/2,h/2),ang,1)
    c,s_=abs(M[0,0]),abs(M[0,1]); nw,nh=int(h*s_+w*c),int(h*c+w*s_)
    M[0,2]+=nw/2-w/2; M[1,2]+=nh/2-h/2
    return cv2.warpAffine(a,M,(nw,nh),flags=cv2.INTER_CUBIC,borderValue=bv)

def fon(renk,sicak):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    c=np.array(renk,np.float32)[::-1]
    # sol üstten sıcak pencere ışığı, sağ alta doğru serin düşüş
    d=np.sqrt(((xx-W*.18)/W)**2+((yy+H*.25)/H)**2)
    ish=1.16-0.42*np.clip(d,0,1.4)
    img=c[None,None]*ish[...,None]
    warm=np.clip(1-d,0,1)[...,None]*np.array([-.04,.02,.07])*sicak   # BGR
    img*=1+warm
    # kağıt dokusu
    n=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.2)*3.5
    n+=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),40)*25
    return img+n[...,None]

def sahne(ad,renk,duzen,sicak=1.0,isik_aci=(14,22)):
    img=fon(renk,sicak)
    for pk,cx,cy,L,ang in duzen:
        p,m,r=hazirla(pk,L)
        p,m,r=dondur(p,ang),dondur(m,ang),dondur(r,ang,1.0)
        h,w=m.shape; X=int(cx-w/2); Y=int(cy-h/2)
        ys,xs=max(Y,0),max(X,0); ye,xe=min(Y+h,H),min(X+w,W)
        if ye<=ys or xe<=xs: continue
        sl=(slice(ys,ye),slice(xs,xe)); ss=(slice(ys-Y,ye-Y),slice(xs-X,xe-X))
        cs=np.ones_like(m)
        dx,dy=isik_aci
        for (sx,sy,bl,op) in [(1,2,2.5,.55),(dx*.35,dy*.35,9,.28),(dx,dy,26,.22)]:
            M=np.float32([[1,0,sx],[0,1,sy]])
            cs*=1-op*cv2.warpAffine(cv2.GaussianBlur(m,(0,0),bl),M,(w,h))
        sh=(r*cs)[ss][...,None]
        # gölge rengi: fonun koyu, hafif mavi-mor tonu
        img[sl]=img[sl]*sh + (1-sh)*np.array([30,10,5],np.float32)*0.0
        a=m[ss][...,None]
        # paket kenarına fondan hafif yansıma (ortak ışık)
        edge=np.clip(a-cv2.erode(a[...,0],np.ones((7,7),np.uint8))[...,None],0,1)
        pp=p[ss]*(1-0.10*edge)+img[sl]*0.10*edge
        img[sl]=img[sl]*(1-a)+pp*a
    # ortak sıcak ton + gren
    img[...,2]*=1.02; img[...,0]*=0.985
    img+=rng.normal(0,2.0,(H,W))[...,None]
    out=np.clip(img,0,255).astype(np.uint8)
    cv2.imwrite(D+'s3_'+ad+'.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,93])

L=600; A=-14
D1=[('mi2',470,265,L,A),('dt1',1210,240,L,A),('mv',650,600,L+20,A),('mi1',1390,620,L,A)]
sahne('mavi',(58,98,178),D1)
sahne('lacivert',(24,44,96),D1)
sahne('buz',(170,205,226),D1,sicak=1.2)
print('ok')
