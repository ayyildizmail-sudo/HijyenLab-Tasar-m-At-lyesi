# Açık havlunun kumaşı: kendi oshibori rulo fotoğrafımızın ilmekleri, piksel olarak taşınır
import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s);r=np.random.default_rng(5)
m=np.rot90(cv2.imread('osh_rulo.png',-1),-1).copy().astype('f4');g=m[...,:3].mean(2)
bg=G(g,16);hp=g-bg;sd=np.sqrt(G(hp*hp,30));zon=[(slice(246,374),slice(22,1262))]
hed=float(sd[300:372,60:1220].mean());print('ilmek kontrastı',hed)
n=hp/(sd+1.5)
k=1.0;src=[cv2.resize(n[y,x],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC) for y,x in zon]
B,O=84,26;OW,OH=2036,2216;st=B-O;nx,ny=OW//st+2,OH//st+2;out=np.zeros((ny*st+O,nx*st+O),'f4')
def cut(e):
    c=e.copy()
    for i in range(1,len(c)):
        p=np.pad(c[i-1],1,constant_values=1e9);c[i]+=np.minimum(np.minimum(p[:-2],p[1:-1]),p[2:])
    j=int(c[-1].argmin());P=[j]
    for i in range(len(c)-2,-1,-1):
        a=max(0,j-1);j=a+int(c[i][a:j+2].argmin());P.append(j)
    return P[::-1]
q=src[0];son=[]
for j in range(ny):
    for i in range(nx):
        y,x=j*st,i*st;T=out[y:y+B,x:x+B];best=None
        for _ in range(300):
            a,b=int(r.integers(0,q.shape[0]-B)),int(r.integers(0,q.shape[1]-B));fl=r.random()<.5
            X0,X1,Y0=b/k+22,(b+B)/k+22,a/k+250
            if X1>600 and X0<880 and Y0<325:continue  # üçgenin ucu ve gölgesi
            if any(abs(b-d)<90 for c,d in son[-2:]+son[-nx-1:-nx+2]):continue
            p=q[a:a+B,b:b+B];p=p[:,::-1] if fl else p;e=0
            if i:e+=((p[:,:O]-T[:,:O])**2).sum()
            if j:e+=((p[:O]-T[:O])**2).sum()
            if best is None or e<best[0]:best=(e,p,(a,b))
        p=best[1];son.append(best[2]);M=np.ones((B,B),'f4')
        if i:
            for a,c in enumerate(cut((p[:,:O]-T[:,:O])**2)):M[a,:c]=0
        if j:
            for a,c in enumerate(cut(((p[:O]-T[:O])**2).T)):M[:c,a]=0
        M=G(M,.8) if (i or j) else M;out[y:y+B,x:x+B]=T*(1-M)+p*M
t=out[:OH,:OW];t=t-G(t,40);t/=t.std();t=np.where(t<-1.9,-1.9+(t+1.9)*.25,t);t=np.where(t>2.2,2.2+(t-2.2)*.3,t)
yy,xx=np.mgrid[:OH,:OW].astype('f4');f=lambda s:(lambda z:z/z.std())(cv2.resize(G(r.normal(size=(OH//2,OW//2)).astype('f4'),s/2),(OW,OH)))
RR=165;ax=np.minimum(xx,OW-1-xx);ay=np.minimum(yy,OH-1-yy);kn=np.minimum(ax,ay);z=(ax<RR)&(ay<RR);kn=np.where(z,RR-np.hypot(RR-ax,RR-ay),kn)
bo=np.where(z,np.arctan2(RR-ay,RR-ax)*RR,np.where(ax<ay,yy,xx))   # kenar boyunca konum
# 1) overlok: kenarı saran sık, hafif eğik iplikler  2) ilmeksiz düz dokuma bant  3) seyrelerek başlayan ilmekler
sar=np.clip((17-kn)/2.5,0,1);dik=np.sin((bo+kn*.55)*2*np.pi/10.5);kab=np.clip(1-((kn-9)/9.5)**2,0,1)
ko=np.minimum(ax/132.,ay/92.);ko=np.where(z,np.minimum(ko,kn/92.),ko)
ilm=np.clip((ko-1+f(7)*.085+f(24)*.10+t*.035)/.34+.5,0,1);ilm=ilm*ilm*(3-2*ilm)
atk=f(1.0);A=cv2.GaussianBlur(r.normal(size=(OH,OW)).astype('f4'),(0,0),sigmaX=1.3,sigmaY=7);A/=A.std()   # boyuna iplikler
coz=np.sin(xx*2*np.pi/8.2+f(40)*.9)*.75+A*.75+np.sin(yy*2*np.pi/7.4+f(40)*.8)*.30+atk*.25
KON=1.12*hed;du=(1-ilm)*(1-sar)
golge=np.exp(-((ko-1.02)/.10)**2)*(1-sar)*2.0                       # hav başlangıcında ince gölge
alb=234+t*KON*ilm*(1-sar)+du*(3.5+coz*4.2)+f(26)*1.6+f(90)*1.2-golge+sar*(-2+kab*9+dik*9)-np.exp(-((kn-19)/2.4)**2)*12
alb=np.clip(alb,0,253);cv2.imwrite('d_renk.jpg',np.dstack([alb*.990,alb*.996,alb]).astype('u1'),[1,96])
cv2.imwrite('d_ilmek.png',np.clip(234+t*KON+f(26)*1.6,0,253).astype('u1'))
h=G(t,1.6)*ilm*(1-sar)+ilm*2.2+du*coz*.45+sar*(dik*.8+kab*2.4)+f(30)*1.6
gx=cv2.Sobel(h,5,1,0,ksize=3)/8*2.2;gy=cv2.Sobel(h,5,0,1,ksize=3)/8*2.2;nz=1/np.sqrt(1+gx*gx+gy*gy)
cv2.imwrite('d_normal.png',(np.dstack([nz*.5+.5,gy*nz*.5+.5,-gx*nz*.5+.5])*255).astype('u1'))
e=kn-5+dik*1.1+f(2.5)*.7+f(70)*1.8;cv2.imwrite('d_alfa.png',(np.clip(e/2.4+.5,0,1)*255).astype('u1'))
