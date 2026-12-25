import cv2,numpy as np
from scipy.interpolate import RBFInterpolator as RBF
t=cv2.imread('tam.png',-1).astype('f4');OX,OY,W,H,Q=60,400,380,420,4
C=np.array([(-5,412),(84,424),(140,450),(225,472),(300,481),(300,800),(-5,800)],np.int32)
cut=np.zeros((800,1200),'u1');cv2.fillPoly(cut,[C],255)
PB=np.array([182,195,228.]);MV=np.array([127,127,164.]);KY=np.array([47,38,67.])
al=np.minimum(t[...,3],cut);dm=np.abs(t[...,:3]-MV).sum(2);dp=np.abs(t[...,:3]-PB).sum(2);mv=((dm<dp)&(al>127)).astype('f4')*255
def kont(m,mn=60):
    m=cv2.resize(m[:, :420].astype('f4'),None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);m=cv2.GaussianBlur(m,(0,0),3)
    c,h=cv2.findContours((m>127).astype('u1'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);return [(x[:,0].astype('f8')[::3]+.5)/4 for x in c if cv2.contourArea(x)>mn*16]
sil=max(kont(al),key=len);mk=kont(mv);goz=[c for c in mk if 130<c[:,0].mean()<165 and 620<c[:,1].mean()<660 and len(c)<200];mk=[c for c in mk if not any(c is g for g in goz)];print(len(mk),len(goz),[len(c) for c in mk])
from scipy.ndimage import gaussian_filter1d as gf
sil=gf(sil,3,axis=0,mode='wrap');mk=[gf(c,3,axis=0,mode='wrap') for c in mk];goz=gf(goz[0],2,axis=0,mode='wrap')
P=[((8,462),(-26,468)),((5,490),(-20,492)),((25,540),(38,520)),((57,490),(60,462)),((75,488),(84,450)),((36,517),(24,486)),((36,562),(41,545)),((31,600),(42,585)),((52,650),(57,636)),((68,700),(70,682)),((78,745),(66,712)),((88,782),(76,746)),((120,796),(126,768)),((160,788),(174,750)),((176,755),(186,716)),((183,730),(181,692)),((205,680),(194,640)),((220,620),(207,585)),((212,565),(209,548)),((226,530),(228,522)),((265,502),(265,502)),((300,492),(300,492)),((300,481),(300,481)),((225,472),(225,472)),((262,476),(262,476)),((112,437),(112,437)),((100,428),(100,428)),
 ((172,472),(246,466)),((175,495),(236,492)),((158,530),(206,518)),((140,552),(181,535)),((130,506),(176,470)),((100,507),(130,462)),((150,582),(163,565)),((122,650),(148,640)),((122,735),(148,698)),((150,750),(172,712)),((159,770),(178,734)),((130,764),(128,742)),((131,794),(140,767))]
A=np.array([p[0] for p in P],float);B=np.array([p[1] for p in P],float);f=RBF(A,B-A,kernel='thin_plate_spline',smoothing=2)
sd=f(sil);kes=np.array([cv2.pointPolygonTest(C.astype('f4').reshape(-1,1,2),tuple(map(float,p)),True) for p in sil]);ust=(kes<2)&(sil[:,1]<485);sd[ust]=0
md=[f(c) for c in mk];yA=np.array([(20,545),(20,565),(20,600),(40,650),(58,700),(70,742)],float);yB=np.array([(46,528),(80,545),(90,588),(100,640),(102,690),(62,706)],float)
def egri(p):
    from scipy.interpolate import CubicSpline
    s=np.linspace(0,1,len(p));return CubicSpline(s,p)(np.linspace(0,1,60))
def ciz(k,kp=0,yon=0):
    M=lambda:np.zeros((H*Q,W*Q),'u1');ac=np.deg2rad(-4*k);R=np.array([[np.cos(ac),-np.sin(ac)],[np.sin(ac),np.cos(ac)]])
    def yer(p,don=True):
        w=np.clip((262-p[:,0])/70,0,1)[:,None] if don else 1
        q=(p-[215,490])@R.T+[215,490];p=p*(1-w)+q*w;return ((p+[OX,-OY])*Q*16).round().astype(np.int32)
    s=M();cv2.fillPoly(s,[yer(sil+sd*k)],255,cv2.LINE_8,4)
    o=np.zeros((H*Q,W*Q,3),'f4')+PB;m=M();cv2.fillPoly(m,[yer(c+d*k) for c,d in zip(mk,md)],255,cv2.LINE_8,4);o[m>0]=MV
    y=M();e=egri(yA+(yB-yA)*k);cv2.fillPoly(y,[yer(np.vstack([e,[(-90,e[-1,1])],[(-90,e[0,1])]]))],255,cv2.LINE_8,4);o[y>0]=PB
    r=np.linspace(0,1,1)
    gc=goz.mean(0);aci=np.arctan2(goz[:,1]-gc[1],goz[:,0]-gc[0]);ye=np.c_[12*np.cos(aci),16*np.sin(aci)]
    kk=np.clip(k*1.25,0,1);gs=(goz-gc)*(1-kk)+ye*kk;gs[:,1]*=(1-kp*.9);renk=MV*(1-kk)+KY*kk
    sag=gc+(np.array([181,584])-gc)*k;sol=np.array([8,612.])+(np.array([68,584])-[8,612])*k
    def goz_(c,sx):
        g=M();cv2.fillPoly(g,[yer(c+gs*[sx,1])],255,cv2.LINE_8,4);o[g>0]=renk
        if kk>.3 and kp<.4:
            h=M();a=np.linspace(0,6.283,40);cv2.fillPoly(h,[yer(c+[3.5*sx,-6]+np.c_[4.2*sx*np.cos(a),4.2*np.sin(a)]*min(1,(kk-.3)/.5))],255,cv2.LINE_8,4);o[h>0]=255
    goz_(sag,1);goz_(sol,.35+.65*k)
    if k>.35:
        b=min(1,(k-.35)/.5)
        for x in(101,152):
            n=M();a=np.linspace(0,6.283,40);cv2.fillPoly(n,[yer(np.array([x,722.])+np.c_[6*np.cos(a),9*np.sin(a)]*b)],255,cv2.LINE_8,4);o[n>0]=KY*.45+MV*.55
    am=s.copy();am[(m>0)&(np.arange(W*Q)[None,:]>(190+OX)*Q)]=255
    am=am.astype('f4')/255;pm=np.dstack([o*am[...,None],am*255]);pm=cv2.resize(pm,(W,H),interpolation=cv2.INTER_AREA);aa=np.maximum(pm[...,3:]/255,1e-3);pm[...,:3]/=aa;return pm.clip(0,255).astype('u1')
if __name__=='__main__':
    N=30;L=[ciz(i/N) for i in range(N+1)]+[ciz(1,k) for k in(.35,.7,1)]
    sh=np.zeros((H*5,W*7,4),'u1')
    for i,x in enumerate(L):sh[i//7*H:i//7*H+H,i%7*W:i%7*W+W]=x
    cv2.imwrite('../ru/bas_don.png',sh)
    v=[]
    for i in(0,5,10,15,20,25,30,33):
        x=L[i].astype('f4');bg=np.zeros((H,W,3),'f4')+[50,100,60]
        gv=t.copy();c2=np.zeros((800,1200),'u1');cv2.fillPoly(c2,[np.array([(-5,430),(84,442),(140,468),(225,490),(300,491),(300,800),(-5,800)],np.int32)],255);gv[...,3]=np.where(c2>0,0,gv[...,3]);g=gv[OY:OY+H,0:W-OX];g=cv2.copyMakeBorder(g,0,H-g.shape[0],OX,0,cv2.BORDER_CONSTANT)
        for l in(g,x):a=l[...,3:]/255;bg=bg*(1-a)+l[...,:3]*a
        v.append(bg)
    cv2.imwrite('b.png',np.vstack([np.hstack(v[:4]),np.hstack(v[4:])]))
