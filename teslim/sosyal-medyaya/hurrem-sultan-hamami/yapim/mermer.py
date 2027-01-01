import numpy as np,cv2
R=np.random.default_rng(3); n=2048
def nz(b,o=5,sx=1,sy=1,g=.5):
    F=np.zeros((n,n),'f4'); a=1
    for i in range(o):
        k=(max(2,int(b*sy*2**i)),max(2,int(b*sx*2**i))); q=R.normal(0,1,k).astype('f4'); q=np.pad(q,2,mode='wrap'); z=cv2.resize(q,None,fx=n/k[1],fy=n/k[0],interpolation=cv2.INTER_CUBIC); ox,oy=int(2*n/k[1]),int(2*n/k[0]); z=z[oy:oy+n,ox:ox+n]; F+=a*z; a*=g
    return F/F.std()
y,x=np.mgrid[0:n,0:n]/n
w1,w2=nz(2,5),nz(5,5)
band=nz(3,4,.5,2.2); v=np.abs(nz(2,5)+.5*w2); v2=np.abs(nz(4,5,.6,1.6)+.25*w1)
d=.10*np.clip(band,-1,2)+.60*np.exp(-v/.06)*np.clip(.4+.5*w1,0,1)+.34*np.exp(-v/.35)*np.clip(.5+.5*w2,0,1)+.30*np.exp(-v2/.035)*np.clip(.3+.5*w2,0,1)+.02*nz(90,3)
d=np.clip(d,0,1)[...,None]; L=np.float32([.845,.865,.885])[None,None]   # BGR
c=L*(1-d*.62)+np.float32([.47,.45,.43])*d*.62
cv2.imwrite('dl/mermer_ak.jpg',(c.clip(0,1)*255).astype('u1'),[1,95]); cv2.imwrite('dl/m_prev.png',cv2.resize((c*255).astype('u1'),(700,700)))
