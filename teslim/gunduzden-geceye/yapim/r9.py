import cv2,numpy as np
G=lambda a,s,t=None:cv2.GaussianBlur(a,(0,0),s,sigmaY=t or s)
a=cv2.imread('uc/r9.png').astype('f4')/255; m=(cv2.imread('uc/r9_mask.png',0)>127).astype('u1')
# egimi al
y,x=np.where(m); k=np.polyfit(x,y,1)[0]; h,w=m.shape; A=cv2.getRotationMatrix2D((w/2,h/2),np.degrees(np.arctan(k)),1); a=cv2.warpAffine(a,A,(w,h),flags=3,borderMode=1); m=cv2.warpAffine(m*255,A,(w,h))>127
xs=np.where(m.any(0))[0]; x0,x1=xs[0]+1,xs[-1]-1; top=np.array([np.where(m[:,i])[0][0] for i in range(x0,x1+1)],'f4'); bot=np.array([np.where(m[:,i])[0][-1] for i in range(x0,x1+1)],'f4')
s1=lambda v,s:cv2.GaussianBlur(v[None],(0,0),s,borderType=cv2.BORDER_REPLICATE)[0]
e=np.minimum(np.arange(len(top)),np.arange(len(top))[::-1]); f=np.clip(e/70,0,1); top=s1(top,2)*(1-f)+s1(top,14)*f; bot=s1(bot,2)*(1-f)+s1(bot,14)*f
W,H=2600,1100; X=np.linspace(0,len(top)-1,W); T=np.interp(X,range(len(top)),top); B=np.interp(X,range(len(bot)),bot); v=np.linspace(0,1,H)[:,None]
mx=np.repeat((X+x0)[None],H,0).astype('f4'); my=(T+(B-T)*(.018+.964*v)).astype('f4'); c=cv2.remap(a,mx,my,cv2.INTER_CUBIC).clip(0,1)
L=c.mean(2)
# kir noktalarini temizle
k_=(G(L,1.2)-G(L,9)<-.085).astype('u1'); k_=cv2.dilate(k_,np.ones((9,9),'u1')); print('kir',k_.sum()); 
lo=G(L,55); cl=G(c,40); 
det=L/lo; renk=cl/cl.mean(2,keepdims=True); renk=1+(renk/renk.mean((0,1))-1)*.35
det=1+(det-1)*2.1; d=(det[...,None]*renk*np.float32([.905,.915,.915])); d=cv2.inpaint((d.clip(0,1)*255).astype('u1'),k_,7,cv2.INPAINT_TELEA); cv2.imwrite('uc/r9_renk.png',d)
q=d.astype('f4').mean(2)/255; z=G(q,1.6)-G(q,24); print(z.std()); cv2.imwrite('uc/r9_kab.png',(np.clip(.5+z*2.6,0,1)*65535).astype('u2'))
ppc=len(top)/13.; np.savez('uc/r9.npz',R=(B-T)/2/ppc,C=-((T+B)/2-((T+B)/2).mean())/ppc); print('cap',(B-T).max()/ppc,(B-T)[[0,-1]]/ppc)
cv2.imwrite('q5.png',np.vstack([d[:,:1300],cv2.cvtColor((np.clip(.5+z*2.6,0,1)*255).astype('u1'),cv2.COLOR_GRAY2BGR)[:,:1300]]))
