import cv2,numpy as np,sys
K=sys.argv[1]
a=cv2.imread('n92.png').astype('f4')
# logodaki kirmizi figuru yeniden tam gucte goster
m=cv2.imread(K+'/horoz_maske.png',0)
d=140; s=cv2.resize(m,(d,d),interpolation=cv2.INTER_AREA).astype('f4')/255
x,y=int(533.5-d/2+.5),int(1443.5-d/2+.5)
M=np.zeros(a.shape[:2],'f4'); M[y:y+d,x:x+d]=s
a=a*(1-.88*M[...,None])+np.float32([16,8,160])*.88*M[...,None]
# paketi biraz aydinlat
yy,xx=np.mgrid[:1920,:1080]
p=np.clip(1-np.maximum(abs(xx-541)/300.,abs(yy-1442)/104.)**8,0,1)
a*=1+.3*cv2.GaussianBlur(p.astype('f4'),(0,0),3)[...,None]
z=.88
# kenarlarda aynalama olmasin diye yalniz dis serit hafifce genisletilir
u=np.arange(1080)-539.5; c=390/z; v=abs(u)
sx=541+np.sign(u)*np.where(v<390,v/z,c+(537-c)*((v-390)/150.))
sy=(np.arange(1920)-262)/z+245
b=cv2.remap(np.clip(a,0,255).astype('u1'),np.tile(sx.astype('f4'),(1920,1)),np.tile(sy.astype('f4')[:,None],(1,1080)),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
h=1-.55*np.clip((yy-1420)/120.,0,1)
cv2.imwrite('../zemin.png',np.clip(b*h[...,None],0,255).astype('u1'))
