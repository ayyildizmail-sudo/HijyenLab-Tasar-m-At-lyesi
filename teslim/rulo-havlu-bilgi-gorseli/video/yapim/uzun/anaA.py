import cv2,numpy as np
from doku import desen,G
a=cv2.imread('out/kareA.png'); f=a.astype('f4'); H,W=a.shape[:2]; d=desen(); d=np.clip(d,.5,1.22)
P1=[(400,932),(455,872),(520,822),(570,797),(622,812),(655,842),(600,842),(562,838),(552,870),(541,900),(538,940),(560,955),(605,970),(596,1000),(590,1046),(560,1050),(548,1040),(570,1010),(566,985),(520,968),(510,935),(470,921)]
P2=[(368,1360),(370,1325),(440,1255),(500,1215),(540,1170),(537,1130),(560,1075),(575,1085),(600,1105),(648,1122),(657,1180),(692,1270),(709,1360)]
lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(int); beyaz=((lab[...,1]<136)&(lab[...,0]>125)).astype('u1')
def pol(p): m=np.zeros((H,W),'u1'); cv2.fillPoly(m,[np.int32(p)],1); m=m&beyaz; m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9))); m=cv2.erode(m,np.ones((3,3))); return G(m.astype('f4'),1.4)[...,None]
def w(ac,s,ox,oy):
    M=cv2.getRotationMatrix2D((700,480),ac,s); M[0,2]+=ox; M[1,2]+=oy; return cv2.warpAffine(d,M,(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT)[...,None]
o=f
for p,t in((P1,w(30,.55,-240,420)),(P2,w(-6,.55,-200,740))):
    e=pol(p); sh=np.minimum(G(f,3)*.955,240); g=sh.mean(2,keepdims=True); sh=g+(sh-g)*.55; o=o*(1-e)+sh*(1+(t-1)*1.15)*e
o=o.clip(0,255).astype('u1'); cv2.imwrite('in/anaA.png',o); cv2.imwrite('t.jpg',np.hstack([o,cv2.resize(o[780:1360,330:768],(1027,1360))]))
