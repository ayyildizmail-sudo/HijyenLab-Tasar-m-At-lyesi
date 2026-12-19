import numpy as np, cv2, sys
from PIL import Image
from scipy.ndimage import binary_fill_holes
K=sys.argv[1]
R={'sahan':(600,130,1020,590,'white',True),'gurkan_sef':(470,110,1130,640,'white',True),
   'kazancilar':(370,90,1260,610,'white',False),'novikov':(300,95,1320,590,'red',False)}
for n,(x0,y0,x1,y1,mode,fill) in R.items():
    im=np.array(Image.open(f'google/kaynak/cut/r_{n}_hd.png').convert('RGB')).astype(np.float32)
    cr=im[y0:y1,x0:x1]
    k=np.ones((61,61),np.uint8)
    if mode=='white':
        bg=cv2.GaussianBlur(cv2.dilate(cr,k),(0,0),25)
        a=np.max((bg-cr)/np.maximum(bg,1),axis=-1)
        a=np.clip((a-0.10)/0.7,0,1)
        core=(a>0.4).astype(np.uint8); reg=cv2.dilate(core,np.ones((9,9),np.uint8)).astype(np.float32); a=a*cv2.GaussianBlur(reg,(5,5),0)
        if fill:
            m=binary_fill_holes(a>0.5); a=np.where(m,np.maximum(a,1.0),a)
            # smooth fill edges keep AA outside
        a3=a[...,None]
        ink=np.where(a3>0.02,(cr-bg*(1-a3))/np.maximum(a3,1e-3),255)
        ink=np.where(a3>=0.999,cr,ink)
        ink=np.clip(ink,0,255)
    else:
        bg=cv2.GaussianBlur(cv2.erode(cr,k),(0,0),25)
        a=np.clip((cr[...,1]-bg[...,1])/(255-bg[...,1]),0,1)
        a=np.clip((a-0.1)/0.8,0,1)
        ink=np.full_like(cr,255)
    ys,xs=np.where(a>0.1); pad=4
    sl=(slice(max(ys.min()-pad,0),ys.max()+pad+1),slice(max(xs.min()-pad,0),xs.max()+pad+1))
    out=np.dstack([ink[sl],a[sl]*255]).astype(np.uint8)
    Image.fromarray(out).save(f'{K}/logo/{n}.png'); print(n,out.shape)
