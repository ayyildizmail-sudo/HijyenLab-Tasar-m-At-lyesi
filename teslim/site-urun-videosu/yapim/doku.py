import cv2,numpy as np
a=cv2.imread('ac.png').astype('f4')
P=np.array([(48,40),(250,42),(450,40),(640,33),(760,27),(800,16),(950,12),(1060,5),(1172,4),(1176,80),(1186,130),(1178,220),(1176,340),(1186,420),(1198,495),(1183,560),(1180,700),(1170,830),(1180,930),(1188,1005),(1186,1090),(1195,1200),(1208,1330),(1208,1446),(1000,1441),(800,1438),(500,1433),(250,1426),(80,1423),(76,1250),(71,1080),(67,1000),(57,940),(63,820),(63,650),(66,530),(64,400),(57,250),(50,150)],'i4')
H,W=a.shape[:2];m=np.zeros((H*4,W*4),'u1');cv2.fillPoly(m,[P*4],255);m=cv2.GaussianBlur(cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA),(0,0),3);m=np.clip((m.astype('f4')-118)*9+128,0,255).astype('u1')
# lekeler
g=cv2.cvtColor(a.astype('u1'),cv2.COLOR_BGR2GRAY);bh=cv2.morphologyEx(cv2.GaussianBlur(g,(0,0),1.2),cv2.MORPH_BLACKHAT,np.ones((45,45),'u1'))
k=((bh>34)).astype('u1')*255;k[:,:150]=0;k[:30]=0;k[:,1165:]=0;k[1415:]=0;k[1190:1250,1100:1160]=255
n,l,st,_=cv2.connectedComponentsWithStats(k);k2=np.zeros_like(k)
for i in range(1,n):
    if st[i,2]<75 and st[i,3]<75 and st[i,4]>12:k2[l==i]=255
print('leke',n);k2=cv2.dilate(k2,np.ones((9,9),'u1'));a=cv2.inpaint(a.astype('u1'),k2,6,cv2.INPAINT_TELEA).astype('f4')
# isik duzeltme (maske icinde)
L=a.mean(2);w=(m/255.).astype('f4');bl=lambda x,s:cv2.GaussianBlur(x*w,(0,0),s)/np.maximum(cv2.GaussianBlur(w,(0,0),s),1e-3)
lo=bl(L,38);r=L/lo;ince=r

def yama(x0,x1,y0,y1,dx,dy):
    global r
    f=np.zeros_like(r);f[y0:y1,x0:x1]=1;f=cv2.GaussianBlur(f,(0,0),10);r=r*(1-f)+np.roll(r,(dy,dx),(0,1))*f
yama(1085,1168,1015,1425,95,0);yama(62,135,560,960,-85,0);yama(62,135,120,470,-85,0)
al=np.clip(.90*(1+(r-1)*1.25),0,.98)
t=np.stack([al*.985,al*.995,al],-1)

inc=r/cv2.GaussianBlur(r,(0,0),7);t=np.clip(t*(1+(inc-1)*1.6)[...,None],0,.98)
h=np.clip(.5+(cv2.GaussianBlur(r,(0,0),1.0)-1)*1.6,0,1)
cv2.imwrite('havlu_renk.png',np.dstack([t*255,m]).astype('u1'));cv2.imwrite('havlu_h.png',(((h-.5)*w+.5)*65535).astype('u2'));
# paket
p=cv2.imread('f/0001.jpg').astype('f4')
for i in(2,3):pass
S=np.float32([(168,575),(1112,655),(1085,993),(112,888)])/2.5+[0,130]
TW,TH=1700,600;M=cv2.getPerspectiveTransform(S.astype('f4'),np.float32([(20,12),(TW-20,12),(TW-20,TH-12),(20,TH-12)]))
q=cv2.warpPerspective(p,M,(TW,TH),flags=cv2.INTER_LANCZOS4);cv2.imwrite('paket_duz.png',q)

# paket: maske + yansiz beyaz + isik duzeltme
hsv=cv2.cvtColor(np.clip(q,0,255).astype('u1'),cv2.COLOR_BGR2HSV)
mk=np.full((TH,TW),cv2.GC_PR_FGD,'u1');zem=((q[...,0]>q[...,2]-4)&(q.mean(2)<135));mk[zem]=cv2.GC_PR_BGD;mk[40:-40,70:-70]=cv2.GC_FGD;mk[:3]=mk[-3:]=cv2.GC_BGD;mk[:,:8]=mk[:,-8:]=cv2.GC_BGD
cv2.grabCut(np.clip(q,0,255).astype('u1'),mk,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
pm=np.isin(mk,(1,3)).astype('u1')*255;
xx=np.linspace(-1,1,TW);ic=7+9*np.exp(-((np.abs(xx)-.80)/.10)**2)*0+8*(1-np.abs(xx)**3);yy=np.arange(TH)[:,None]
orta=((yy>26+ic)&(yy<TH-30-ic));pm[:,70:-70]=0;pm=np.where(orta,pm,0).astype('u1');pm[:,60:-60]=np.where(orta[:,60:-60],255,0)
pm=cv2.morphologyEx(pm,cv2.MORPH_OPEN,np.ones((9,9),'u1'));pm=cv2.erode(pm,np.ones((5,5),'u1'));pm=cv2.GaussianBlur(pm,(0,0),2)
ak=np.percentile(q[100:500,200:1400].reshape(-1,3),96,axis=0);print('ak',ak)
d=q/ak*np.array([222,236,243]);us=cv2.GaussianBlur(d,(0,0),2.2);d=d+.9*(d-us);d=np.clip(d,0,250)
cv2.imwrite('paket_renk.png',np.dstack([d,pm]).astype('u1'))
