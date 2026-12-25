import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
im=cv2.imread('/root/.claude/uploads/766df3c1-e4dd-53b9-8899-15f76e9a6136/291a3828-image.png')
X0,Y0,X1,Y1=120,132,736,724;a=im[Y0:Y1,X0:X1].copy();h,w=a.shape[:2];f=a.astype('f4')
P=dict(kir=(212,33,66),mor=(120,50,86),kah=(178,108,48),tur=(245,150,48),kre=(253,223,179),pem=(238,208,193),pud=(178,127,132),bey=(233,233,233))
N=list(P);C=np.array([P[n][::-1] for n in N],float)
d=((f[:,:,None]-C)**2).sum(-1);L=d.argmin(-1);dm=np.sqrt(d.min(-1))
bad=(dm>16)|((cv2.dilate(a,np.ones((3,3)))-cv2.erode(a,np.ones((3,3)))).max(-1)>22)
def kutu(x0,y0,x1,y1,l=None):
    s=(slice(y0-Y0,y1-Y0),slice(x0-X0,x1-X0))
    if l is None: bad[s]=True
    else: L[s]=N.index(l);bad[s]=False
kutu(555,220,612,284);kutu(120,664,140,724);kutu(246,396,482,478,'bey');kutu(474,380,612,478,'bey');kutu(366,562,506,640,'kir')
bad|=cv2.dilate((a.max(-1)<95).astype('u1'),np.ones((3,3)))>0
_,lab=cv2.distanceTransformWithLabels(bad.astype('u1'),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
m=np.zeros(lab.max()+1,int);m[lab[~bad]]=L[~bad];L=m[lab].astype('u1')
for _ in range(3):L=cv2.medianBlur(L,9)
W,H=3400,3200;w_=[]
for k in range(len(N)):
    q=cv2.copyMakeBorder((L==k).astype('f4'),12,12,12,12,cv2.BORDER_REPLICATE);q=cv2.resize(q,None,fx=W/w,fy=H/h,interpolation=cv2.INTER_CUBIC);q=G(q,21);px=int(round(12*W/w));py=int(round(12*H/h));w_.append(cv2.resize(q[py:-py,px:-px],(W,H)))
w_=np.stack(w_,-1).clip(1e-4,1)**14;w_/=w_.sum(-1,keepdims=True)
C[N.index('bey')]=(248,247,247)
tam=(w_[...,None]*C).sum(2);cv2.imwrite('art_tam.png',tam.clip(0,255).astype('u1'))
Gr=dict(mor=['mor'],tur=['tur','kah'],krem=['kre','pem'],pud=['pud'],kir=['kir'])
for g,l in Gr.items():
    k=[N.index(n) for n in l];al=w_[...,k].sum(-1);c=(w_[...,k][...,None]*C[k]).sum(2)/np.maximum(al,1e-4)[...,None]
    c=np.where(al[...,None]>.02,c,C[k[0]]);cv2.imwrite(f'art_{g}.png',np.dstack([c,al*255]).clip(0,255).astype('u1'))
    b=(al>.5).astype('u1');b[:880]=0;b[(2790 if g=='kir' else 2330):]=0;n,l2,st,ce=cv2.connectedComponentsWithStats(b);j=1+st[1:,4].argmax();print(g,st[j],(ce[j]/200).round(1))
    b=G(cv2.dilate((l2==j).astype('f4'),np.ones((3,3))),1.2);b=b*np.where(b<.99,1,1);cv2.imwrite(f'uc_{g}.png',np.dstack([c,np.minimum(b,1)*255]).clip(0,255).astype('u1'))
# koyu simge satırı: orijinalden, keskinleştirilmiş
TG=tam.max(-1);Z=lambda x:int(round((x-X0)*W/w));V=lambda y:int(round((y-Y0)*H/h))
def simge(x0,y0,x1,y1,koyu):
    z=im[y0:y1,x0:x1].astype('f4');z=cv2.resize(z,None,fx=W/w,fy=H/h,interpolation=cv2.INTER_CUBIC);g=z.max(-1) if koyu else z.min(-1)
    q=np.clip(((TG[V(y0):V(y0)+g.shape[0],Z(x0):Z(x0)+g.shape[1]]-g)/np.maximum(TG[V(y0):V(y0)+g.shape[0],Z(x0):Z(x0)+g.shape[1]]-45,1)-.32)/.4,0,1) if koyu else np.clip((g-120)/70,0,1);return q
ov=np.zeros((H,W,4),'f4');
def koy(q,x,y,c):
    hh,ww=q.shape;ov[y:y+hh,x:x+ww]=np.dstack([np.full((hh,ww,3),c[::-1],'f4'),q*255])
lo=cv2.imread('../mv/logo-w.png',-1);lw=Z(322)-Z(247);lo=cv2.resize(lo[...,3].astype('f4')/255,(lw,int(lw*lo.shape[0]/lo.shape[1])),interpolation=cv2.INTER_AREA);koy(lo,Z(247),V(226),(38,26,26));koy(simge(328,222,552,254,True),Z(328),V(222),(38,26,26));koy(simge(502,257,552,280,True),Z(502),V(257),(38,26,26));koy(simge(244,257,296,280,True),Z(244),V(257),(38,26,26))
q=im[223:273,558:609].astype('f4');q=cv2.resize(q,None,fx=W/w,fy=H/h,interpolation=cv2.INTER_CUBIC).mean(-1);q=np.clip((q-128)*3+128,20,250);y,x=V(223),Z(558);ov[y:y+q.shape[0],x:x+q.shape[1]]=np.dstack([q,q,q,np.full_like(q,255)])
t=simge(364,566,492,584,False);koy(t,Z(364),V(566),(255,255,255))
cv2.imwrite('art_simge.png',ov.clip(0,255).astype('u1'))
o=tam*(1-ov[...,3:]/255)+ov[...,:3]*ov[...,3:]/255;cv2.imwrite('../b5.png',cv2.resize(o,(1020,960),interpolation=cv2.INTER_AREA))
