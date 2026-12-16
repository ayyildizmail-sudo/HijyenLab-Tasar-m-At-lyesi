import cv2, numpy as np, sys, os
U='/root/.claude/uploads/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/'
O=os.path.dirname(os.path.abspath(__file__))+'/kes/'
os.makedirs(O,exist_ok=True)
# ad: (dosya, kırpma y0,y1 ya da None)
P={'dt1':('167b1b23-image.jpg',None),'dt2':('f8e4a16a-image.jpg',(0,830)),
   'mv':('79033221-image.jpg',None),'mi1':('c859267f-image.jpg',(0,790)),
   'mi2':('570d9a48-image.jpg',None)}
for ad,(f,cr) in P.items():
    im=cv2.imread(U+f)
    if cr: im=im[cr[0]:cr[1]]
    h,w=im.shape[:2]; s=0.5
    sm=cv2.resize(im,(int(w*s),int(h*s)))
    L=cv2.cvtColor(sm,cv2.COLOR_BGR2LAB)[:,:,0]
    ed=cv2.Canny(cv2.GaussianBlur(L,(5,5),0),20,50)
    ed=cv2.dilate(ed,np.ones((3,3),np.uint8))
    ed[:6]=0;ed[-6:]=0;ed[:,:6]=0;ed[:,-6:]=0
    n,lb,st,_=cv2.connectedComponentsWithStats(ed)
    big=np.zeros_like(ed)
    j=1+np.argmax(st[1:,4]); X,Y,W_,H_=st[j,:4]
    for i in range(1,n):
        x,y,ww,hh,ar=st[i]
        if (ad in ('dt1','dt2','mi1') and ar>1200) or ar>300 and x>=X-15 and y>=Y-15 and x+ww<=X+W_+15 and y+hh<=Y+H_+15: big[lb==i]=255
    pts=cv2.findNonZero(big); hull=cv2.convexHull(pts)
    ins=np.zeros_like(ed); cv2.fillConvexPoly(ins,hull,255)
    m=np.full(ins.shape,cv2.GC_BGD,np.uint8)
    m[cv2.dilate(ins,np.ones((9,9),np.uint8))>0]=cv2.GC_PR_BGD
    m[ins>0]=cv2.GC_PR_FGD
    m[cv2.erode(ins,np.ones((15,15),np.uint8))>0]=cv2.GC_FGD
    bg=np.zeros((1,65),np.float64); fg=np.zeros((1,65),np.float64)
    cv2.grabCut(sm,m,None,bg,fg,4,cv2.GC_INIT_WITH_MASK)
    a=np.where((m==1)|(m==3),255,0).astype(np.uint8)
    # en büyük parça + delik doldur
    n,lb,st,_=cv2.connectedComponentsWithStats(a)
    k=1+np.argmax(st[1:,4]); a=np.where(lb==k,255,0).astype(np.uint8)
    cnt,_=cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    a=np.zeros_like(a); cv2.drawContours(a,cnt,-1,255,-1)
    a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    a=cv2.resize(a,(w,h),interpolation=cv2.INTER_LINEAR)
    a=cv2.GaussianBlur(a,(5,5),0)
    a=cv2.erode(a,np.ones((3,3),np.uint8))
    x,y,bw,bh=cv2.boundingRect((a>128).astype(np.uint8))
    out=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA); out[:,:,3]=a
    out=out[max(0,y-6):y+bh+6,max(0,x-6):x+bw+6]
    cv2.imwrite(O+ad+'.png',out)
    pv=out.copy().astype(np.float32); al=pv[:,:,3:]/255
    mag=np.array([255,0,255],np.float32)
    pv=(pv[:,:,:3]*al+mag*(1-al)).astype(np.uint8)
    cv2.imwrite(O+ad+'_kontrol.jpg',cv2.resize(pv,None,fx=.3,fy=.3))
    print(ad,out.shape)
