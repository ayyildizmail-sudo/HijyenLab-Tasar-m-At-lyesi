import cv2,numpy as np,sys
D,S=sys.argv[1:];G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
# boş mendil gövdesi
m=cv2.imread(D+'/cut/mendil_beyaz2_hd.png',-1).astype('f4');a=m[...,3];g=m[...,:3].mean(2);H,W=g.shape
x0,x1,y0,y1=int(W*.215),int(W*.79),int(H*.20),int(H*.79)
yy,xx=np.mgrid[:H,:W].astype('f4');M=np.zeros((H,W),bool);M[y0:y1,x0:x1]=1
ring=(~M)&(xx>W*.10)&(xx<W*.90)&(yy>H*.12)&(yy<H*.88)
u,v=(xx/W-.5)*2,(yy/H-.5)*2;B=np.stack([u**i*v**j for i in range(5) for j in range(5-i)],-1)
c,*_=np.linalg.lstsq(B[ring],g[ring],rcond=None);f=B@c
w=G(M.astype('f4'),14);w=np.clip((w-.02)/.5,0,1);w[M]=1
g=g*(1-w)+np.clip(f,200,255)*w;print('govde',g[M].min(),g[M].max(),W,H)
cv2.imwrite('m_bos.png',np.dstack([g,g,g,a]).clip(0,255).astype('u1'))
# logo
p=cv2.imread(S+'/aj/g_po.png',-1).astype('f4');h,w_=p.shape[:2];c=p[int(h*.38):int(h*.62),int(w_*.19):int(w_*.81),:3]
r=c[...,2]-c[...,:2].mean(2);r=cv2.resize(r,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC);k=np.clip((G(r,2.2)-60)/60,0,1);k=np.clip((k-.5)*1.6+.5,0,1)
ys,xs=np.where(k>.5);k=k[ys.min()-6:ys.max()+6,xs.min()-6:xs.max()+6];o=np.zeros(k.shape+(4,),'u1');o[...,:3]=(28,20,211);o[...,3]=k*255;cv2.imwrite('po.png',o);print('logo',o.shape)
# parmak izleri
def iz(seed,W=520,H=700,merk=(.5,.42),egim=.15):
    r=np.random.default_rng(seed);yy,xx=np.mgrid[:H,:W].astype('f4');x=(xx/W-merk[0])*1.25;y=yy/H-merk[1]
    th=.5*(np.arctan2(y+.10,x)-np.arctan2(y-.22,x-egim*.4))+np.pi/2+.2*np.sin(3*y)
    z=r.normal(size=(H,W)).astype('f4');n=16;K=[]
    for i in range(n):
        t=np.pi*i/n;e=np.mgrid[-14:15,-14:15].astype('f4');u=e[1]*np.cos(t)+e[0]*np.sin(t);v_=-e[1]*np.sin(t)+e[0]*np.cos(t)
        q=np.exp(-(u*u+v_*v_)/(2*4.6**2))*np.cos(2*np.pi*v_/12.5);K.append(q-q.mean())
    ix=(np.mod(th,np.pi)/np.pi*n)
    lo=np.floor(ix).astype(int)%n
    for _ in range(9):
        F=np.stack([cv2.filter2D(z,-1,q) for q in K]);z=np.take_along_axis(F,lo[None],0)[0];z=np.tanh(z/(z.std()+1e-6)*1.4)
    rid=np.clip(z*.9+.45,0,1)
    d=np.sqrt(((xx-W/2)/(W*.41))**2+((yy-H/2)/(H*.45))**2);nz=G(r.normal(size=(H,W)).astype('f4'),70);nz/=nz.std();n2=G(r.normal(size=(H,W)).astype('f4'),5);n2/=n2.std()
    pr=np.clip((1.0+.035*nz-d)/.22,0,1)*np.clip(.86+.20*nz+.07*n2,.25,1)
    al=pr*(.30+.70*rid);al=np.flipud(al);return np.dstack([np.full((H,W),255,'u1')]*3+[(al*255).clip(0,255).astype('u1')])
for i,(s,mm,e) in enumerate([(1,(.5,.42),.2),(4,(.46,.45),-.3),(9,(.54,.40),.5),(12,(.5,.46),.1)]):cv2.imwrite(f'iz{i}.png',iz(s,merk=mm,egim=e))
