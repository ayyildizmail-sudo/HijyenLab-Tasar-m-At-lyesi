import numpy as np, cv2, sys
from PIL import Image
K=sys.argv[1]
# 1) logo alpha
im=np.array(Image.open('google/kaynak/cut/r_rixos_hd.png').convert('RGB')).astype(np.float32)
cr=im[215:515,320:1305]
bg=cv2.medianBlur(cr.astype(np.uint8),61).astype(np.float32)
a=np.clip((bg[...,2]-cr[...,2])/(bg[...,2]-71),0,1)
a=np.clip((a-0.06)/0.9,0,1)
Image.fromarray((a*255).astype(np.uint8)).save(K+'/pk/rixos_alpha.png')
L=a
ys,xs=np.where(L>0.05); L=L[ys.min():ys.max()+1,xs.min():xs.max()+1]
def logo(ink,w):
    h=int(L.shape[0]*w/L.shape[1]); al=cv2.resize(L,(w,h),interpolation=cv2.INTER_CUBIC).clip(0,1)
    out=np.zeros((h,w,4),np.float32); out[...,:3]=ink; out[...,3]=al; return out
# 2) packages
P={'25x30':'bm12','25x25':'bm15','20x25':'bm545','7x12':'bm21'}
def hx(c): return np.array([int(c[i:i+2],16) for i in (1,3,5)],np.float32)
COL={'beyaz':('#f7f5f0','#b08a48'),'sampanya':('#e6d6b8','#8a6430'),'petrol':('#14524f','#d9b56a'),'bordo':('#6d1f2c','#dcb872')}
for name,(base,ink) in COL.items():
  for sz,f in P.items():
    p=np.array(Image.open('videolar/kaynak/assets/'+f+'.png').convert('RGBA')).astype(np.float32)
    rgb=p[...,:3]; al=p[...,3]
    lum=rgb.mean(-1); ref=np.percentile(lum[al>200],60)
    S=lum/ref
    b=hx(base)/255
    dark=b.mean()<0.5
    shade=np.clip(S,0,1.3)**(1.4 if not dark else 1.8)
    col=b[None,None,:]*shade[...,None]
    hl=np.clip(S-1.0,0,1)[...,None]*(0.9 if dark else 0.6)
    col=np.clip(col+hl,0,1)*255
    # logo placement: center of package body
    H,W=al.shape; ys,xs=np.where(al>200)
    cx=(xs.min()+xs.max())/2; cy=(ys.min()+ys.max())/2
    bw=xs.max()-xs.min()
    lw=int(bw*(0.52 if sz!='7x12' else 0.62))
    lg=logo(hx(ink),lw)
    # modulate logo by shading slightly
    h,w=lg.shape[:2]; y0=int(cy-h/2); x0=int(cx-w/2)
    reg=col[y0:y0+h,x0:x0+w]; sh=np.clip(S[y0:y0+h,x0:x0+w],0.75,1.15)[...,None]
    ink_c=np.clip(lg[...,:3]*sh,0,255)
    A=lg[...,3:4]; col[y0:y0+h,x0:x0+w]=reg*(1-A)+ink_c*A
    out=np.dstack([col,al]).astype(np.uint8)
    Image.fromarray(out).save(f'{K}/pk/{name}_{sz}.png')
print('ok')
