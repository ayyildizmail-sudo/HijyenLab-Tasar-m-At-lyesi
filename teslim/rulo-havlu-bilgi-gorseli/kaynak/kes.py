"""Gercek havlu fotograflarindan seffaf zeminli parcalar. Doku ve kivrim fotografindir; yalnizca beyaz ayari yapilir."""
import cv2, numpy as np
from PIL import Image, ImageOps
Z='../zip/HijyenLab_Havlu_Bilgi_Gorseli/1_orijinaller_kullanicidan/'
def rd(p): return cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(p)).convert('RGB')),cv2.COLOR_RGB2BGR)
def white(im,ten=0,gain=1.0,ped=0,renk=.12):
    L,a,b=[c.astype('f4') for c in cv2.split(cv2.cvtColor(im,cv2.COLOR_BGR2LAB))]
    if ten:  # elin kumastan gecen pembeligi: rengi al, genis lekeyi hafifce ac
        s=cv2.GaussianBlur(np.maximum(a-129,0),(0,0),14); L=L+ten*s
    L=np.clip((L-ped)*gain,0,252); a=128+(a-128)*renk*.6; b=128+(b-128)*renk+1.0
    return cv2.cvtColor(cv2.merge([x.clip(0,255).astype('u1') for x in (L,a,b)]),cv2.COLOR_LAB2BGR)
def cut(im,poly,band=16,gc=True,name='x',**k):
    h,w=im.shape[:2]; M=np.zeros((h,w),'u1'); cv2.fillPoly(M,[np.array(poly,'i4')],255)
    if gc:
        ker=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*band+1,)*2); inn=cv2.erode(M,ker,borderValue=255); out=cv2.dilate(M,ker)
        g=np.full((h,w),cv2.GC_BGD,'u1'); g[out>0]=cv2.GC_PR_BGD; g[M>0]=cv2.GC_PR_FGD; g[inn>0]=cv2.GC_FGD
        cv2.grabCut(im,g,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK)
        M=np.where((g==1)|(g==3),255,0).astype('u1')
        n,l,s,_=cv2.connectedComponentsWithStats(M); M=np.where(l==1+s[1:,4].argmax(),255,0).astype('u1')
        M=cv2.threshold(cv2.GaussianBlur(M,(0,0),7 if name[0]=='r' else 1.5),127,255,0)[1]; c,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); M[:]=0; cv2.drawContours(M,c,-1,255,-1)
    if gc and name[:4]=='acik':  # kenardaki koyu kol/arka plan kalintisi
        Lb=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2LAB)[...,0],(0,0),4); dt=cv2.distanceTransform(cv2.copyMakeBorder(M,0,0,0,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[:,:w]
        M[(Lb<150)&(dt<34)]=0; M=cv2.morphologyEx(M,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
    M=cv2.GaussianBlur(cv2.erode(M,np.ones((3,3)),borderValue=255),(0,0),2.2); M=np.clip((M.astype('f4')-128)*3+110,0,255).astype('u1')
    o=white(im,**k); y,x=np.where(M>8); r=np.dstack([cv2.cvtColor(o,cv2.COLOR_BGR2RGB),M])[y.min():y.max()+1,x.min():x.max()+1]
    Image.fromarray(r).save(name+'.png'); print(name,r.shape)
s=1.512
A=rd(Z+'02_IMG_6842.jpg')
P=[(38,730),(60,650),(120,580),(200,525),(300,490),(420,465),(545,442),(562,450),(622,492),(700,482),(760,466),(850,455),(1000,438),(1000,650),(940,690),(895,712),(890,740),(864,745),(858,822),(835,882),(770,855),(735,925),(712,905),(690,930),(560,1010),(530,1030),(450,1100),(380,1080),(280,1010),(170,920),(100,850),(72,780)]
cut(A,[(x*s,y*s) for x,y in P],12,name='acik',ten=1.5,gain=1.13,ped=6)
A2=rd(Z+'04_IMG_6841.jpg')
P2=[(58,885),(60,840),(85,780),(120,710),(155,655),(240,610),(330,570),(395,505),(440,478),(490,480),(560,500),(597,528),(650,500),(700,478),(765,460),(812,480),(860,520),(895,575),(907,640),(905,705),(1000,745),(1000,990),(900,1040),(800,1090),(725,1130),(688,1215),(682,1222),(560,1245),(400,1260),(325,1258),(338,1150),(348,1068),(250,1030),(170,995),(110,930)]
cut(A2,[(x*s,y*s) for x,y in P2],10,name='acik2',ten=1.6,gain=1.12,ped=6)
R=rd('../ham/08_rulo_havlular_foto.jpg')
cv2.imwrite('yigin.png',white(R,gain=1.22,ped=10,renk=.3))
