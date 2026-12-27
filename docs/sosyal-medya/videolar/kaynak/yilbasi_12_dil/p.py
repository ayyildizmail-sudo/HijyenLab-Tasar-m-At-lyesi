import cv2,numpy as np
b=cv2.imread('w_b.png',-1);s=1.5
B=cv2.resize(b,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC);A=B[...,3];h,w=A.shape
g=B[...,:3].astype('f4').mean(2)/255;g/=np.percentile(g[A>200],70);g=np.clip(g,0,1.04)
y=np.linspace(-1,1,h)[:,None];x=np.linspace(-1,1,w)[None]
hac=1.045-.30*np.clip(np.abs(y+.22)/1.15,0,1)**2.2          # rulonun yuvarlaklığı: üstten yumuşak ışık
uc=np.clip((np.abs(x)-.80)/.10,0,1);hac=hac*(1-uc)+(.97-.05*np.abs(y))*uc
gr=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,(h,w)).astype('f4'),(0,0),.9)*.011
def pak(ad,renk,logo,W,tek=None,gam=1.7,dy=0,maxh=.46):
    D=np.ones((h,w,3),'f4')*np.float32([int(renk[i:i+2],16) for i in(5,3,1)])
    if logo:
        l=cv2.imread('kl/'+logo,-1).astype('f4');yy,xx=np.where(l[...,3]>20);l=l[yy.min():yy.max()+1,xx.min():xx.max()+1]
        n=int(W*w);m=int(n*l.shape[0]/l.shape[1])
        if m>maxh*h:m=int(maxh*h);n=int(m*l.shape[1]/l.shape[0])
        a=l[...,3:]/255;p=cv2.resize(np.dstack([l[...,:3]*a,a]),(n,m),interpolation=cv2.INTER_AREA);a=p[...,3:]
        c=p[...,:3]/np.maximum(a,1e-3)
        if tek:c=np.ones_like(c)*np.float32([int(tek[i:i+2],16) for i in(5,3,1)])
        Y=(h-m)//2+int(dy*h);X=(w-n)//2;D[Y:Y+m,X:X+n]=D[Y:Y+m,X:X+n]*(1-a)+c*a
    L=(g**gam*hac+gr)[...,None]
    R=D*L; R=255-(255-R)*(1-.035*np.clip(1-np.abs(y+.25)*2.2,0,1)[...,None])
    cv2.imwrite(ad,np.dstack([np.clip(R,0,255),A]).astype('u1'))
pak('p0.png','#f6f1e6',None,0)
pak('p1.png','#bf2430',None,0)
pak('p2.png','#dcb568',None,0)
