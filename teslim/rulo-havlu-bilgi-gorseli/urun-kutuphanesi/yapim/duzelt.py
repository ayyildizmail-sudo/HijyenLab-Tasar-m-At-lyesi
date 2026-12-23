"""D Resort paketi: kirisiklar giderilir, dalgali kenar toparlanir. Logo bolgesi BUKULMEZ, uc dikisleri fotograftaki gibi kalir."""
import cv2, numpy as np
r=cv2.imread('paket_dresort.png',-1); A=r[...,3]; L,a,b=[c.astype('f4') for c in cv2.split(cv2.cvtColor(r[...,:3],cv2.COLOR_BGR2LAB))]
h,w=L.shape; yy,xx=np.mgrid[0:h,0:w].astype('f4')
ink=((L<135)&(A>200)&(xx>280)&(xx<1000)&(yy>50)&(yy<h-50)).astype('u1')
ink=cv2.dilate(ink,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)))
S=cv2.inpaint(L.clip(0,255).astype('u1'),ink,7,cv2.INPAINT_TELEA).astype('f4'); M=(A>200).astype('f4')
def bl(X,sx,sy): return cv2.GaussianBlur(X*M,(0,0),sigmaX=sx,sigmaY=sy)/np.maximum(cv2.GaussianBlur(M,(0,0),sigmaX=sx,sigmaY=sy),1e-3)
low=bl(S,130,34); D=S-low
sm=lambda t:t*t*(3-2*t)
e=np.minimum(xx-95,w-125-xx); g=sm(np.clip(e/190,0,1))      # 0: dikis, 1: govde
g0=(e>0)*np.clip(e/30,0,1)
soft=bl(np.clip(D,-26,22),9,9)                               # sert cizgi yerine yumusak kivrim
D2=D*(1-g0)+g0*(soft*(.62-.27*g)+(D-soft)*(.32-.12*g))
S2=low+D2+g*5
ratio=np.clip(L/np.maximum(S,1),0,1)                        # logo murekkebi oldugu gibi
N=np.where(ink>0,S2*ratio,S2+(L-S)); N=np.clip(N,0,250)
col=cv2.merge([N,np.where(ink>0,a,128+(a-128)*.5),np.where(ink>0,b,128+(b-128)*.5)])
# kenar: ust ve alt hat puruzsuz egriye oturur; kayma logoya varmadan sifirlanir
X=np.arange(w); ok=(X>45)&(X<w-45); m=A>128
top=np.array([m[:,x].argmax() if m[:,x].any() else 0 for x in X],'f4'); bot=np.array([h-1-m[::-1,x].argmax() if m[:,x].any() else h-1 for x in X],'f4')
u=(X-w/2)/(w/2); tt=np.polyval(np.polyfit(u[ok],top[ok],4),u); tb=np.polyval(np.polyfit(u[ok],bot[ok],2),u)
G=lambda v:cv2.GaussianBlur(v.reshape(1,-1).astype('f4'),(0,0),4)[0]
f=np.clip(np.minimum(X-45,w-45-X)/70,0,1); dt=G((top-tt)*f); db=G((bot-tb)*f); print('en buyuk kenar kaymasi',abs(dt).max(),abs(db).max())
wt=1-sm(np.clip((yy-tt)/42,0,1)); wb=1-sm(np.clip((tb-yy)/60,0,1))
my=(yy+dt*wt+db*wb).astype('f4')
full=np.dstack([cv2.cvtColor(col.clip(0,255).astype('u1'),cv2.COLOR_LAB2BGR),A])
# kenar disi renk tasmasin
q=(A/255.)[...,None].astype('f4'); pm=np.dstack([full[...,:3]*q,A]).astype('f4'); o=cv2.remap(pm,xx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
al=o[...,3:].clip(0,255); rgb=(o[...,:3]/np.maximum(al/255,1e-3)).clip(0,255); o=np.dstack([rgb,al]).astype('u1'); cv2.imwrite('paket_dresort_duz.png',o)
bg=np.full((h*2+20,w,3),(56,82,70),'f4')
for i,x in enumerate((r,o)):
    k=x[...,3:]/255.; y=i*(h+20); bg[y:y+h]=bg[y:y+h]*(1-k)+x[...,:3]*k
cv2.imwrite('chkp.png',bg)
