import cv2, numpy as np, os, sys
G=os.path.dirname(os.path.abspath(__file__)); K=G+'/kes/'
U='/root/.claude/uploads/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/'
SC=0.40; W,H=1680,860
rng=np.random.default_rng(7)

def tam_alfa(ad,f,cr):
    im=cv2.imread(U+f);
    if cr: im=im[cr[0]:cr[1]]
    p=cv2.imread(K+ad+'.png',cv2.IMREAD_UNCHANGED)
    r=cv2.matchTemplate(im,p[:,:,:3],cv2.TM_SQDIFF); _,_,mn,_=cv2.minMaxLoc(r)
    a=np.zeros(im.shape[:2],np.uint8); x,y=mn
    a[y:y+p.shape[0],x:x+p.shape[1]]=p[:,:,3]
    return im,a

def golge_orani(im,a):
    # paket+çevresi maskelenir, zemin tahmin edilir; oran = gerçek gölge
    R=cv2.dilate((a>10).astype(np.uint8)*255,np.ones((161,161),np.uint8))
    k=8; sm=cv2.resize(im,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA)
    rm=cv2.resize(R,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST)
    bg=cv2.inpaint(sm,rm,15,cv2.INPAINT_TELEA)
    bg=cv2.GaussianBlur(bg,(0,0),6)
    bg=cv2.resize(bg,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    L=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32); Lb=cv2.cvtColor(bg.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
    ratio=np.clip(cv2.GaussianBlur(L,(0,0),3)/(cv2.GaussianBlur(Lb,(0,0),3)+1),0.35,1.0)
    # yalnızca çevre halkada geçerli, dışa doğru 1'e yumuşa
    ring=cv2.dilate((a>10).astype(np.uint8)*255,np.ones((121,121),np.uint8)).astype(np.float32)/255
    ring=cv2.GaussianBlur(ring,(0,0),25)
    return 1-(1-ratio)*ring

def kumas(src,w,h):
    # aynı kumaştan yama dikişiyle büyük zemin (tam çözünürlükte), sonra ölçekle
    im=cv2.imread(U+src)[20:330,60:1940].astype(np.float32)
    # düşük frekanslı ışığı düzle
    low=cv2.GaussianBlur(im,(0,0),60); im=im/low*low.mean((0,1))
    ps=300; ov=80; st=ps-ov
    out=np.zeros((h+ps,w+ps,3),np.float32); wt=np.zeros((h+ps,w+ps,1),np.float32)
    win=np.ones((ps,ps),np.float32); r=np.linspace(0,1,ov)
    win[:ov]*=r[:,None]; win[-ov:]*=r[::-1][:,None]; win[:,:ov]*=r[None]; win[:,-ov:]*=r[::-1][None]
    for y in range(0,h+1,st):
        for x in range(0,w+1,st):
            sy=rng.integers(0,im.shape[0]-ps); sx=rng.integers(0,im.shape[1]-ps)
            pt=im[sy:sy+ps,sx:sx+ps]
            out[y:y+ps,x:x+ps]+=pt*win[...,None]; wt[y:y+ps,x:x+ps]+=win[...,None]
    return (out/np.maximum(wt,1e-3))[:h,:w]

def dondur(img,ang,ic=cv2.INTER_CUBIC,bv=0):
    h,w=img.shape[:2]; M=cv2.getRotationMatrix2D((w/2,h/2),ang,1)
    c,s=abs(M[0,0]),abs(M[0,1]); nw,nh=int(h*s+w*c),int(h*c+w*s)
    M[0,2]+=nw/2-w/2; M[1,2]+=nh/2-h/2
    return cv2.warpAffine(img,M,(nw,nh),flags=ic,borderValue=bv)

PAK={'dt1':('167b1b23-image.jpg',None),'mv':('79033221-image.jpg',None),'mi2':('570d9a48-image.jpg',None),
     'dt2':('f8e4a16a-image.jpg',(0,830)),'mi1':('c859267f-image.jpg',(0,790))}

def sahne(duzen,renk=None,ad='x'):
    fw,fh=int(W/SC),int(H/SC)
    plate=kumas('570d9a48-image.jpg',fw+600,fh+600)[300:300+fh,300:300+fw]
    # yumuşak doğal ışık düşüşü (sol üstten pencere ışığı)
    yy,xx=np.mgrid[0:fh,0:fw].astype(np.float32)
    plate*= (1.04-0.10*(xx/fw)*0.6-0.10*(yy/fh))[...,None]
    shade=np.ones((fh,fw),np.float32)
    packs=[]
    for (pk,cx,cy,ang) in duzen:
        im,a=tam_alfa(pk,*PAK[pk])
        ratio=golge_orani(im,a)
        ys,xs=np.where(a>10); y0,y1,x0,x1=ys.min()-260,ys.max()+260,xs.min()-260,xs.max()+260
        y0,x0=max(y0,0),max(x0,0); y1,x1=min(y1,im.shape[0]),min(x1,im.shape[1])
        imc,ac,rc=im[y0:y1,x0:x1],a[y0:y1,x0:x1],ratio[y0:y1,x0:x1]
        # paketin rengini zeminine göre dengele (beyaz ayarı)
        bgm=imc[ac<5].reshape(-1,3).astype(np.float32).mean(0)
        ref=plate.reshape(-1,3).mean(0)
        imc=np.clip(imc.astype(np.float32)*(ref/bgm),0,255)
        imr=dondur(imc,ang); ar=dondur(ac,ang); rr=dondur(rc,ang,bv=1.0)
        X=int(cx/SC-imr.shape[1]/2); Y=int(cy/SC-imr.shape[0]/2)
        packs.append((X,Y,imr,ar,rr))
    if renk is not None:   # kumaşı yeniden renklendir, ışığı koru
        Lp=plate.mean(2,keepdims=True)/plate.mean()
        plate=Lp*np.array(renk,np.float32)[None,None,::-1]
    img=plate.copy()
    for X,Y,imr,ar,rr in packs:
        h,w=ar.shape; ys,xs=max(Y,0),max(X,0); ye,xe=min(Y+h,fh),min(X+w,fw)
        sl=(slice(ys,ye),slice(xs,xe)); ss=(slice(ys-Y,ye-Y),slice(xs-X,xe-X))
        af=ar.astype(np.float32)/255
        cs=np.ones_like(af)
        for (dx,dy,bl,op) in [(4,8,8,.30),(18,34,40,.22)]:
            M=np.float32([[1,0,dx],[0,1,dy]])
            sh=cv2.warpAffine(cv2.GaussianBlur(af,(0,0),bl),M,(w,h))
            cs*=1-op*sh
        img[sl]*=(rr[ss]*cs[ss])[...,None]
        al=af[ss][...,None]
        img[sl]=img[sl]*(1-al)+imr[ss]*al
    img=cv2.resize(np.clip(img,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA)
    # ince film grenı + hafif sıcaklık
    f=img.astype(np.float32); f+=rng.normal(0,2.2,f.shape[:2])[...,None]
    f[...,2]*=1.03; f[...,0]*=0.985
    cv2.imwrite(G+'/s2_'+ad+'.jpg',np.clip(f,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])

D1=[('mi2',560,250,4),('dt1',1080,430,-3),('mv',620,640,2)]
sahne(D1,None,'krem')
sahne(D1,(70,105,170),'mavi')
print('ok')
