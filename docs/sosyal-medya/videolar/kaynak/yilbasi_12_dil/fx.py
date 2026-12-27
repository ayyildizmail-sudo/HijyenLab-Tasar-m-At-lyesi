import cv2,numpy as np,math,sys
from PIL import Image,ImageDraw,ImageFont
S=2;W=1080*S
def olustur(ad,H,cy,seed=7):
    H*=S;cx,cy=W/2,cy*S;R=np.random.default_rng(seed)
    yy,xx=np.mgrid[0:H,0:W].astype('f4');d=np.hypot(xx-cx,yy-cy)/S
    bg=np.zeros((H,W,3),'f4')                                        # BGR doğrusal ışık
    k=np.exp(-(d/520)**1.5)[...,None];bg+=np.float32([.022,.0085,.0068])*(1-k)+np.float32([.066,.027,.024])*k
    n=np.zeros((H,W),'f4')                                          # ışıklı duman
    for o,a in((5,1),(10,.55),(22,.3),(48,.14)):n+=a*cv2.resize(R.normal(0,1,(o*H//W+2,o)).astype('f4'),(W,H),interpolation=cv2.INTER_CUBIC)
    n=np.clip((n+.5)/2.2,0,1)**1.6;bg+=(n*np.exp(-(d/430)**2))[...,None]*np.float32([.036,.026,.030])
    def iz(N,r0,r1,kal,guc,yer=.10):
        L=np.zeros((H,W,3),'f4')
        for _ in range(N):
            a=R.uniform(0,2*math.pi);b0=R.uniform(*r0);b1=R.uniform(*r1);g=yer*R.uniform(.5,1.3);m=26
            t=np.linspace(0,1,m);r=b0+(b1-b0)*(1-(1-t)**1.7)
            x=cx+S*r*np.sin(a);y=cy-S*r*np.cos(a)+S*g*(b1*t**2)*.55
            f=R.uniform(.35,1)*guc
            for j in range(m-1):
                u=t[j];c=np.float32([.26,.66,1.])*(1-u)**1.2+np.float32([.020,.27,.95])*u
                e=f*(.35+.65*R.random())*(1-.55*u)
                cv2.line(L,(int(x[j]*8),int(y[j]*8)),(int(x[j+1]*8),int(y[j+1]*8)),(c*e).tolist(),kal,cv2.LINE_AA,3)
            if R.random()<.55:cv2.circle(L,(int(x[-1]),int(y[-1])),int(R.integers(2,5)),(np.float32([.35,.72,1.])*f*2.4).tolist(),-1,cv2.LINE_AA)
        return L
    def isi(L,g=((3,.55),(12,.5),(40,.5))):
        o=L.copy()
        for s,k in g:
            q=4 if s>8 else 1;l=cv2.resize(L,None,fx=1/q,fy=1/q,interpolation=cv2.INTER_AREA);l=cv2.GaussianBlur(l,(0,0),s*S/q);o+=k*cv2.resize(l,(W,H))
        return o
    uz=760 if H>1500*S else 700
    arka=iz(560,(130,250),(400,uz),2,.8)+iz(80,(120,200),(520,uz+110),3,1.1);arka*=np.clip((d-120)/110,0,1)[...,None]**1.5
    im=bg+isi(arka)
    im+=(np.exp(-(d/95)**1.25))[...,None]*np.float32([.10,.34,.62])*.55
    ON=np.zeros((H,W),'f4')
    # paketler: merkezden izleyiciye doğru açılan perspektif
    for i in range(12):
        P=cv2.imread(f'kp{i}.png',-1).astype('f4')/255;h,w=P.shape[:2]
        a=math.radians(i*30);u=np.float32([math.sin(a),-math.cos(a)]);v=np.float32([-u[1],u[0]])   # v: saat yönü
        r0,r1,w0,w1=236,531,106,152
        q=lambda r,s:(np.float32([cx,cy])+S*(r*u+s*v))
        ic1,ic2,d1,d2=q(r0,-w0/2),q(r0,w0/2),q(r1,-w1/2),q(r1,w1/2)
        D=np.float32([ic1,d1,d2,ic2]) if i<6 else np.float32([d2,ic2,ic1,d1])
        M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),D)
        P=cv2.GaussianBlur(P,(0,0),.9);A0=P[...,3:];pm=np.dstack([P[...,:3]**2.2*A0,A0])
        T=cv2.warpPerspective(pm,M,(W,H),flags=cv2.INTER_LINEAR);A=T[...,3:]
        g=cv2.GaussianBlur(A[...,0],(0,0),16*S)[...,None];im*=1-.62*g*(1-A)                      # paketi ışıktan ayıran gölge
        rr=np.clip((d-r0)/(r1-r0),0,1)[...,None];isik=np.float32([.60,.82,1.04])*1.34*(1-rr)**1.4+np.float32([.86,.86,.88])*(1-(1-rr)**1.4)
        im=im*(1-A)+T[...,:3]*isik*.96
        kn=np.clip(cv2.GaussianBlur(A[...,0],(0,0),2.2*S)-0,0,1);ken=np.clip(A[...,0]-kn,0,1)*np.exp(-np.clip(d-r0,0,None)/120)
        im+=ken[...,None]*np.float32([.35,.75,1.])*1.5;ON=np.maximum(ON,A[...,0])
    # kıvılcımla yazılmış 2027
    F=ImageFont.truetype('BG.ttf',128*S)
    try:F.set_variation_by_axes(AX)
    except Exception as e:print('eksen',e)
    m=Image.new('L',(W,H));dr=ImageDraw.Draw(m);bb=dr.textbbox((0,0),'2027',font=F);dr.text((cx-(bb[0]+bb[2])/2,cy+62*S-bb[1]),'2027',font=F,fill=255)
    m=np.array(m,'f4')/255;im*=1-.72*cv2.GaussianBlur(m,(0,0),13*S)[...,None]
    im=im*(1-m[...,None])+m[...,None]*np.float32([.88,.97,1.02])*1.0
    im+=.9*cv2.GaussianBlur(m,(0,0),9*S)[...,None]*np.float32([.10,.45,1.])
    # akrep ve yelkovan: gerçek rulo havlular
    K=cv2.imread('ru_k.png',-1).astype('f4')/255
    for ang,L,kay in((1,178,0),(-15,214,0)):
        h,w=K.shape[:2];a=math.radians(ang);u=np.float32([math.sin(a),-math.cos(a)]);v=np.float32([-u[1],u[0]]);t=L*h/w
        q=lambda r,s:(np.float32([cx,cy+24*S])+S*(r*u+s*v));r0=-24
        D=np.float32([q(r0,-t/2),q(r0+L,-t/2),q(r0+L,t/2),q(r0,t/2)]);M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),D)
        pm=np.dstack([K[...,:3]**2.2*K[...,3:],K[...,3:]]);T=cv2.warpPerspective(pm,M,(W,H),flags=cv2.INTER_AREA);A=T[...,3:]
        g=cv2.GaussianBlur(np.roll(A[...,0],(5*S,3*S),(0,1)),(0,0),7*S)[...,None];im*=1-.6*g*(1-A)
        im=im*(1-A)+T[...,:3]*np.float32([.90,.98,1.05])*1.03
    on=isi(iz(46,(200,420),(520,uz),2,.75,.14),((2,.5),(9,.5)))      # önden geçen birkaç kıvılcım
    im+=on*(1-ON[...,None])
    im=np.where(im<.75,im,.75+.25*(1-np.exp(-(im-.75)/.25)))
    o=np.clip(im,0,1)**(1/2.2);o=cv2.resize(o,(W//S,H//S),interpolation=cv2.INTER_AREA);o+=np.random.default_rng(1).normal(0,.006,o.shape[:2])[...,None]
    cv2.imwrite(ad,(np.clip(o,0,1)*255).astype('u1'))
AX=None
if __name__=='__main__':
    f=ImageFont.truetype('BG.ttf',40);ax=f.get_variation_axes();print([(a.get('name'),a['minimum'],a['maximum']) for a in ax])
    AX=[{'Optical':a['maximum'],'Weight':800,'Width':80}.get(next((k for k in('Optical','Weight','Width') if k in str(a.get('name'))),''),a['default']) for a in ax];print(AX)
    if sys.argv[1]=='g':olustur('fx_g.png',1350,806)
    else:olustur('fx_s.png',1920,984)
