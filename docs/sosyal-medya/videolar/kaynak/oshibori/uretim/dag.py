# mürekkep dağlar (sumi-e) + noren kumaşı
import cv2,numpy as np
r=np.random.default_rng(11);G=lambda z,a,b=None:cv2.GaussianBlur(z,(0,0),a,sigmaY=b or a)
W,H=1700,1300;yy=np.arange(H,dtype='f4')[:,None]
def fb(seed,o,g):
    q=np.random.default_rng(seed);x=np.linspace(0,1,W);z=np.zeros(W)
    for k in range(o,o+8):
        n=2**k;z+=np.interp(x*n,np.arange(n+2),q.normal(size=n+2)) *g**(k-o)
    return z/z.std()
gr=r.normal(size=(H,W)).astype('f4');gr=G(gr,1.2);gr/=gr.std();bl=G(r.normal(size=(H,W)).astype('f4'),45,18);bl/=bl.std()
for i,(tb,am,ko,de,o) in enumerate(((530,82,.30,300,2),(620,104,.50,330,2),(800,85,.78,420,1))):
    z=tb-am*fb(31+i*7,o,.56);z=G(z.astype('f4')[None],1.6)[0];d=yy-z[None]
    ed=np.clip(d/3+.5,0,1);a=ed*(np.exp(-np.maximum(d,0)/(de*(1+.25*bl)).clip(80))*.9+.10*np.clip(1-d/620,0,1))
    a*=ko*(1+.10*gr+.16*bl);a+=ed*np.exp(-((d-5)/6)**2)*.16*ko
    a*=np.clip((H-yy)/260,0,1);im=np.dstack([np.full((H,W),58.),np.full((H,W),34.),np.full((H,W),24.),np.clip(a,0,1)*255]);cv2.imwrite(f'dag_{i}.png',im.astype('u1'))
# noren: kobalt keten
W,H=300,2000;n=lambda a,b:(lambda z:z/z.std())(G(r.normal(size=(H,W)).astype('f4'),a,b))
at=n(.6,14)*.55+n(14,.6)*.75+n(1,1)*.25;xx=np.linspace(0,1,W)[None];k=np.zeros((H,W))
for f,p,a in((1.7,.4,.55),(3.1,1.9,.35),(5.3,.2,.15)):k+=a*np.sin(xx*2*np.pi*f/1.6+p+np.linspace(0,.9,H)[:,None]*f*.4)
k*=np.linspace(.35,1.15,H)[:,None];l=1+k*.17+at*.055;k0=np.minimum(np.arange(W),np.arange(W)[::-1])[None];l*=1-.30*np.exp(-k0/7);l*=1+.12*np.exp(-((k0-13)/2.)**2)
c=np.array([150,44,16.])[None,None]*l[...,None];c+=np.clip(l-1,0,1)[...,None]*np.array([95,75,60.]);cv2.imwrite('noren.png',np.clip(c,0,255).astype('u1'))
