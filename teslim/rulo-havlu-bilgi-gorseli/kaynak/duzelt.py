"""D Resort paketindeki kirisiklari yumusatir. Bicim, logo ve uc dikisleri fotograftaki gibi kalir."""
import cv2, numpy as np
r=cv2.imread('paket_dresort.png',-1); A=r[...,3]; L,a,b=[c.astype('f4') for c in cv2.split(cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB))]
h,w=L.shape; yy,xx=np.mgrid[0:h,0:w].astype('f4')
ink=((L<135)&(A>200)&(xx>280)&(xx<1000)&(yy>50)&(yy<h-50)).astype('u1')
ink=cv2.dilate(ink,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))
S=cv2.inpaint(L.clip(0,255).astype('u1'),ink,7,cv2.INPAINT_TELEA).astype('f4'); M=(A>200).astype('f4')
def bl(X,s): return cv2.GaussianBlur(X*M,(0,0),s)/np.maximum(cv2.GaussianBlur(M,(0,0),s),1e-3)
low=bl(S,38); mid=bl(S,5)
g=np.clip((xx-95)/60,0,1)*np.clip((w-150-xx)/60,0,1)       # uclarda etkisiz
km=1-g*.66; kf=1-g*.55
D=mid-low; D=np.where(D<0,D*km,D*(km+g*.06))
S2=low+D+(S-mid)*kf+g*4
N=np.clip(L+(S2-S)*np.where(ink>0,np.clip(L/200,0,1),1),0,250)
o=cv2.cvtColor(cv2.merge([x.clip(0,255).astype('u1') for x in (N,a,b)]),cv2.COLOR_LAB2BGR); cv2.imwrite('paket_dresort_duz.png',np.dstack([o,A]))
bg=np.full((h*2+20,w,3),(56,82,70),'u1')
for i,x in enumerate((r[...,:3],o)):
    q=A[...,None]/255.; y=i*(h+20); bg[y:y+h]=bg[y:y+h]*(1-q)+x*q
cv2.imwrite('chk.png',bg)
