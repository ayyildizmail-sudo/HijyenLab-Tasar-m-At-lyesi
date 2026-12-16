import cv2, numpy as np, sys
# Kırmızı paket: doygunlukla; beyaz paket: alt/üst kenarı en güçlü yatay geçişe göre kırp
D='/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/gp/kes/'
def kirmizi(ad):
    im=cv2.imread(D+ad+'.png',cv2.IMREAD_UNCHANGED)
    hsv=cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2HSV)
    m=((hsv[:,:,1]>70)&(im[:,:,3]>0)).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
    n,lb,st,_=cv2.connectedComponentsWithStats(m); k=1+np.argmax(st[1:,4]); m=np.where(lb==k,255,0).astype(np.uint8)
    c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); m=np.zeros_like(m); cv2.drawContours(m,c,-1,255,-1)
    m=cv2.erode(m,np.ones((3,3),np.uint8)); m=cv2.GaussianBlur(m,(5,5),0)
    im[:,:,3]=np.minimum(im[:,:,3],m); cv2.imwrite(D+ad+'.png',im)
def beyaz(ad,bant=70):
    im=cv2.imread(D+ad+'.png',cv2.IMREAD_UNCHANGED)
    a=im[:,:,3]; L=cv2.GaussianBlur(cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2LAB)[:,:,0].astype(np.float32),(5,5),0)
    gy=cv2.Sobel(L,cv2.CV_32F,0,1,ksize=5)
    h,w=a.shape; cols=np.where((a>128).sum(0)>20)[0]; x0,x1=cols[0],cols[-1]
    ust=np.zeros(w,int); alt=np.full(w,h)
    for x in range(x0,x1+1):
        ys=np.where(a[:,x]>128)[0]
        if len(ys)<40: continue
        t,b=ys[0],ys[-1]
        seg=gy[max(b-bant,0):b+1,x]           # alt: paket (açık) -> gölge/zemin (koyu) = negatif
        alt[x]=max(b-bant,0)+int(np.argmin(seg))
        seg=gy[t:t+bant,x]                    # üst: zemin -> paket açık = pozitif
        ust[x]=t+int(np.argmax(seg))
    # uçlardaki dişli kısım (%7) hariç düzgünleştir
    e=int((x1-x0)*0.07); r=slice(x0+e,x1-e)
    for arr in (alt,ust):
        v=arr[r].astype(np.float32); v=cv2.medianBlur(v.reshape(1,-1).astype(np.uint8) if v.max()<256 else v.reshape(1,-1),1).ravel()
        k=61; pad=np.pad(v,(k//2,k//2),mode='edge'); med=np.array([np.median(pad[i:i+k]) for i in range(len(v))])
        arr[r]=med.astype(int)
    m=np.zeros_like(a)
    for x in range(x0+e,x1-e): m[ust[x]+2:alt[x]-1,x]=255
    m[:, :x0+e]=a[:, :x0+e]; m[:, x1-e:]=a[:, x1-e:]
    # uç kısımlar ortadaki bandı fazla aşmasın
    m=cv2.GaussianBlur(m,(5,5),0)
    im[:,:,3]=np.minimum(a,m); cv2.imwrite(D+ad+'.png',im)
for ad in sys.argv[1:]:
    (kirmizi if ad.startswith('mi') else beyaz)(ad)
    im=cv2.imread(D+ad+'.png',cv2.IMREAD_UNCHANGED).astype(np.float32); al=im[:,:,3:]/255
    pv=(im[:,:,:3]*al+np.array([255,0,255])*(1-al)).astype(np.uint8)
    cv2.imwrite(D+ad+'_kontrol.jpg',cv2.resize(pv,None,fx=.3,fy=.3))
