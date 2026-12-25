import cv2,numpy as np,json
G=lambda z,a,b=None:cv2.GaussianBlur(z,(0,0),a,sigmaY=b or a)
W,H=1960,1030
src=np.float32([[20,3],[1933,5],[1977,1030],[6,1028]]);dst=np.float32([[-8,-8],[W+8,-8],[W+8,H+8],[-8,H+8]])
M=cv2.getPerspectiveTransform(src,dst);wa=lambda n:cv2.warpPerspective(cv2.imread(n,-1)[...,:3],M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype('f4')
yy,xx=np.mgrid[:H,:W].astype('f4')
# --- gövde: gerçek kaynak dikişinin profili, iki yana simetrik
b=wa('bos.png').mean(2);SW=170
pr=np.median(b[480:960,W-SW:],0);pr=pr-G(pr[None],40)[0];pr=np.clip(pr,-30,14)
rib=np.zeros(W,'f4');rib[-SW:]=pr*np.clip((np.arange(SW)-8)/14,0,1);rib[:SW]=rib[-SW:][::-1]
rib=rib[None]*(1+.18*np.sin(yy/170+xx/900))
u,v=(xx-W/2)/(W/2),(yy-H/2)/(H/2)
yast=np.clip(1-np.abs(u)**7,0,1)*np.clip(1-np.abs(v)**5,0,1)      # yastık hacmi
S_=.86+.14*yast+.018*np.sin(u*2.1-.6)-.03*v
S_-=.05*np.exp(-((np.abs(xx-W/2)-(W/2-SW-14))/16)**2)               # dikiş dibi gölgesi
sp=.16*np.exp(-((xx*.96+yy*.28-W*.80)/60)**2)*np.exp(-(v/.72)**4)+.07*np.exp(-((xx*.96+yy*.28-W*.27)/110)**2)*np.exp(-(v/.7)**4)
sp+=.10*np.exp(-((v+.93)/.035)**2)*np.clip(1-np.abs(u)**8,0,1)
n=np.random.default_rng(4).normal(0,1,(H,W)).astype('f4');dal=G(n,70,26);dal/=dal.std();S_+=.007*dal
# tırtıklı düz kenar
T=30;dis=np.abs(((yy+T/2)%T)-T/2)/(T/2)*13;al=np.clip(np.minimum(xx-dis-2,W-1-xx-dis-2)+.5,0,1)*np.clip(np.minimum(yy-3,H-4-yy)+.5,0,1)
def boya(c,parla): 
    c=np.broadcast_to(np.float32(c),(H,W,3));o=c*(S_+rib/245)[...,None]+255*(sp*parla)[...,None]+(np.maximum(rib,0)*(parla*1.6))[...,None];return o.clip(0,255)
sv=lambda n,o,a:cv2.imwrite(n,np.dstack([o,a*al*255]).clip(0,255).astype('u1'))
# --- desen: düz renkler
p=wa('son.png');z=(xx>W*.82).astype('f4');z=G(z,6)
L=p.max(2);op=cv2.morphologyEx(L,cv2.MORPH_OPEN,np.ones((1,17)));cz=cv2.morphologyEx(np.clip(L-op,0,255),cv2.MORPH_OPEN,np.ones((75,1)))
cz=cv2.dilate((cz>14).astype('u1'),np.ones((9,5)));cz[:,:int(W*.82)]=0
q=cv2.inpaint(p.clip(0,255).astype('u1'),cz,5,cv2.INPAINT_TELEA).astype('f4');V=G(q.max(2),1.2);sat=G((q.max(2)-q.min(2))/np.maximum(q.max(2),1)*255,1.6)
k=np.clip((132-V)/26+.5,0,1);y=np.clip((sat-(98-42*z))/26+.5,0,1)*(1-k);k=np.where(np.hypot(xx-990,yy-611)<340,np.clip((112-V)/26+.5,0,1),k)
nn,l,st,_=cv2.connectedComponentsWithStats((k<.5).astype('u1'));k=np.where(np.isin(l,np.where(st[:,4]<70)[0]),1,k)
cc=cv2.HoughCircles(cv2.resize(L,None,fx=.5,fy=.5).astype('u1'),cv2.HOUGH_GRADIENT,1,400,param1=120,param2=30,minRadius=150,maxRadius=200);print(cc)
cx,cy=997*W/1983,0;A=cv2.perspectiveTransform(np.float32([[[997,603]]]),M)[0,0];cx,cy=A;r=361
C=np.clip(r-np.hypot(xx-cx,yy-cy)+.5,0,1);print(cx,cy)
SIY,SAR=(24,20,20),(44,165,232)
sv('n_bos.png',boya((243,243,244),.55),np.ones((H,W)))
ys=boya(SAR,.8);ks=boya(SIY,.95);bs=boya((243,243,244),.55)
yo=np.clip(cv2.dilate(y,np.ones((3,3))),0,1)
sv('n_sari.png',ys,yo*(1-C));sv('n_siyah.png',ks,k*(1-C))
lo=ks*k[...,None]+bs*(1-k[...,None]);lo=lo*(1-(y*0)[...,None]);sv('n_logo.png',lo,C)
f=bs*(1-yo[...,None])+ys*yo[...,None];f=f*(1-k[...,None])+ks*k[...,None];f=f*(1-C[...,None])+lo*C[...,None];sv('n_son.png',f,np.ones((H,W)))
R0=(int(cx-r),int(cy-r),2*r);cv2.imwrite('n_para.png',cv2.imread('n_logo.png',-1)[R0[1]:R0[1]+R0[2],R0[0]:R0[0]+R0[2]])
# çiçekler tek tek
a=cv2.imread('n_sari.png',-1);m=(a[...,3]>90).astype('u1');g=cv2.dilate(m,cv2.getStructuringElement(2,(39,39)));n,l,st,ce=cv2.connectedComponentsWithStats(g)
ob=sorted([(int((m*(l==i)).sum()),i) for i in range(1,n)],reverse=True);ob=[o for o in ob if o[0]>60];big=[i for _,i in ob[:9]];lab=np.zeros((H,W),'i4')
for _,i in ob: lab[l==i]=i if i in big else min(big,key=lambda b:np.hypot(*(ce[b]-ce[i])))
J=[]
for j,b_ in enumerate(sorted(big,key=lambda b:ce[b][0]*.6+ce[b][1])):
    q=a.copy();q[...,3]=np.where(lab==b_,q[...,3],0);Y,X=np.where(q[...,3]>0);y0,y1,x0,x1=Y.min(),Y.max()+1,X.min(),X.max()+1
    cv2.imwrite(f'n_c{j}.png',q[y0:y1,x0:x1]);J.append([float(v) for v in(x0/W*100,y0/H*100,(x1-x0)/W*100,(y1-y0)/H*100)])
json.dump(dict(J=J,p=[R0[0]/W*100,R0[1]/H*100,R0[2]/W*100,R0[2]/H*100]),open('n_c.json','w'));print(len(J))
