import cv2,numpy as np
K='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'
W,H=1240,2080; G=lambda a,s:cv2.GaussianBlur(a,(0,0),s); yy,xx=np.mgrid[0:H,0:W].astype('f4')
isik=1.12-.36*np.clip(np.hypot((xx-W*.30)/W,(yy-H*.34)/H*1.25),0,1.1)          # soldan gelen pencere isigi
def zemin(ad,mm,ox,oy,carp,gam,cik,sat=1.,don=False):
    a=cv2.imread(f'doku/{ad}.jpg'); px=int(a.shape[1]*230/mm); h=int(px*H/W)
    if don: a=np.rot90(a)
    a=np.tile(a,(2,2,1))[oy:oy+h,ox:ox+px]; a=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA).astype('f4')/255
    a=a**gam*np.float32(carp); L=a.mean(2,keepdims=True); a=L+(a-L)*sat; a=a+(a-G(a,9))*(1.6 if cik=='keten' else .25); a=a*isik[...,None]
    cv2.imwrite(f'film/a/z_{cik}.jpg',(np.clip(a,0,1)*255).astype('u1'),[1,94])
zemin('european_walnut_veneer_04',1000,300,900,(.74,.80,.90),1.55,'ahsap',1.02)
zemin('fabric_leather_02',500,0,900,(1.02,.98,1.0),1.18,'deri',.80)
zemin('marble_01',1500,300,20,(1.22,1.15,1.09),.82,'mermer',.55)
zemin('rough_linen',270.7,0,0,(.60,.64,.44),1.12,'keten',.85)
def urun(yol,cik,w,cev=None):
    a=cv2.imread(K+yol,-1).astype('f4'); s=w/a.shape[1]; a=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); al=a[...,3:]/255; c=a[...,:3]/255
    if cik!='havlu':
        h,g_=c.shape[:2]; m=np.zeros((h,g_),'f4'); lo=((c.max(2)-c.min(2)>.05)|(c.mean(2)<.72)); m[int(h*.2):int(h*.8),int(g_*.16):int(g_*.84)]=lo[int(h*.2):int(h*.8),int(g_*.16):int(g_*.84)]
        m=(cv2.dilate(m,np.ones((9,9),'u1'))>.5).astype('f4'); mm=G(m,1.5)[...,None]; pay=G((1-m)*1.,14)[...,None]; dol=G(c*(1-m[...,None]),14)/np.maximum(pay,1e-3)
        bos=c*(1-mm)+dol*mm; oran=np.where(mm>.01,c/np.maximum(bos,.05),1.)          # kagit ile logo ayrilir; logo rengi korunur
        if cev=='180': bos=bos[::-1,::-1].copy(); al=al[::-1,::-1].copy()
        if cev=='yan': bos=bos[:,::-1].copy(); al=al[:,::-1].copy()
        g0=bos.mean(2); ic=G(al[...,0],w/22); d0=(g0-G(g0*al[...,0],w/22)/np.maximum(ic,1e-3))[...,None]; bos=np.clip(bos+d0*.8,0,1); c=np.clip(bos*oran,0,1)
    c=c*np.float32([.965,.985,1.])
    e=np.clip(al[...,0]-G(al[...,0],w/160)*.0-np.roll(np.roll(al[...,0],4,0),3,1),0,1); c=c*(1+.10*G(e,1.2)[...,None])   # sol ust kenar isigi
    i=1-.16*np.clip(1-(cv2.distanceTransform((al[...,0]>.5).astype('u1'),2,5)/(w*.03)),0,1)[...,None]**2; c=c*i*np.float32([.97,.985,1.])**(1-i)
    p=90; al=cv2.copyMakeBorder(al,p,p,p,p,0); al=al[...,None] if al.ndim==2 else al; c=cv2.copyMakeBorder(c,p,p,p,p,1); cv2.imwrite(f'film/a/{cik}.png',np.dstack([np.clip(c,0,1)*255,al*255]).astype('u1'))
    m=al[...,0]; k=lambda s,dx,dy,g:G(np.roll(np.roll(m,dy,0),dx,1),s)*g
    g=1-(1-k(1.8,2,3,.85))*(1-k(8,9,13,.62))*(1-k(26,26,38,.42)); cv2.imwrite(f'film/a/{cik}_g.png',np.dstack([np.full(g.shape+(3,),(8,12,20),'f4'),g*255]).astype('u1'))
for n,v in(('akbank',None),('petrol_ofisi','180'),('vestel','yan')): urun(f'musteriler_20x25/katli_20x25_{n}.png',n,900,v)
urun('20x25_katli/havlu20_katli_ayni_kumas.png','havlu',664*900/1301*1.13)
# pencere golgeleri: her sahneye ayri
def pencere(no,egim,ara,kalin,direk,yaprak,tohum,kay=0):
    r=np.random.default_rng(tohum); a=np.zeros((1400,1000),'f4')
    for i in range(-3,9): y=i*ara+kay; cv2.fillPoly(a,[np.int32([[-200,y+egim],[1200,y-egim],[1200,y-egim+kalin],[-200,y+egim+kalin]])],1.)
    if direk: cv2.line(a,(direk,-50),(direk+190,1450),0.,38)
    for _ in range(yaprak):
        x,y=r.uniform(500,1100),r.uniform(-50,900); cv2.ellipse(a,((x,y),(r.uniform(20,40),r.uniform(120,240)),r.uniform(25,65)),0.,-1)
    a=.5*G(a,15)+.5*G(a,36); a=.66+.36*a/a.max(); a=cv2.resize(a,(1500,2200),interpolation=3); cv2.imwrite(f'film/a/pen{no}.png',np.dstack([a*246,a*251,a*255]).clip(0,255).astype('u1'))
pencere(0,230,420,300,90,0,1,165); pencere(1,-330,620,430,0,0,2); pencere(2,120,1400,1300,0,34,3); pencere(3,260,560,430,640,14,4)
