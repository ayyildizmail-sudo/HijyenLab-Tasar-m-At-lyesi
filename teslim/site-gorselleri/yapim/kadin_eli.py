# Gercek kadin eli (picjumbo) + kullanicinin gercek rulo havlusu (IMG_6892): telefonun yerine havlu
import cv2,numpy as np,re
src=open('yapim/yap.py').read(); exec(src[:src.index('# 1) tam acik')])
P=lambda q:np.float32(q)
a=(cv2.imread('yapim/kaynak/picjumbo_kafede_el.jpg')/255.).astype('f4'); H,W=a.shape[:2]
def mk(p,s=1.6): return cok([tuple(x) for x in p],a.shape,s)
tel=[(676,1115),(695,1075),(850,908),(1040,692),(1145,572),(1232,476),(1265,460),(1410,458),(1432,474),(1447,505),(1430,552),(1360,632),(1250,755),(1140,875),(1060,955),(970,1065),(890,1170),(835,1222),(800,1230),(765,1222),(684,1158)]
par=[[(1084,905),(1096,884),(1118,867),(1140,866),(1158,880),(1166,900),(1160,935),(1142,985),(1112,1045),(1086,1088),(1074,1060),(1078,1000),(1066,962),(1054,946),(1070,925)],
 [(992,1030),(990,995),(1002,972),(1022,957),(1046,955),(1064,966),(1074,985),(1080,1012),(1086,1045),(1082,1100),(1080,1150),(1055,1190),(985,1216),(968,1130),(980,1080)],
 [(888,1150),(894,1125),(908,1104),(928,1093),(946,1094),(958,1108),(970,1135),(984,1180),(980,1230),(960,1290),(890,1310),(815,1300),(845,1235),(884,1205)]]
on=np.maximum.reduce([mk(p,1.4) for p in par]); on=G(cv2.erode(on,cv2.getStructuringElement(2,(7,7))),1.1)
t8=((mk(tel)>.4)&(on<.4)).astype('u1')*255; t8=cv2.dilate(t8,np.ones((9,9),'u1'))
b=cv2.inpaint((a*255).astype('u1'),t8,5,cv2.INPAINT_TELEA).astype('f4')/255; tm=G(t8/255.,3)[...,None].astype('f4'); b=a*(1-tm)+(G(b,14)+np.random.default_rng(2).normal(0,.008,a.shape).astype('f4'))*tm
# rulo
r=cv2.imread(R+'kaynak/ic_havlu/IMG_6892_elde_boydan.jpg'); q=1512/1282; rp=[(511,180),(530,160),(570,147),(615,143),(665,149),(715,164),(744,192),(759,222),(753,290),(743,370),(735,440),(724,600),(716,760),(706,880),(701,1010),(696,1120),(688,1143),(650,1161),(580,1171),(520,1163),(470,1148),(438,1128),(438,1080),(456,900),(467,740),(479,560),(491,380),(499,250)]
rm=cok([(x*q,y*q+300) for x,y in rp],r.shape,1.5); rm=np.clip((G(rm,22)-.5)*7+.5,0,1); lk=np.zeros(r.shape[:2],'u1')
for x,y,k in((585,1010,9),(498,902,7)): cv2.circle(lk,(int(x*q),int(y*q)+300),k,255,-1)
r=(cv2.inpaint(r,lk,5,cv2.INPAINT_TELEA)/255.).astype('f4'); g=r.mean(2)
A1,A0=P((628*q,146*q+300)),P((568*q,1168*q+300)); B1,B0=P((1352,508)),P((764,1186))        # ust/alt uclar
s=np.linalg.norm(B1-B0)/np.linalg.norm(A1-A0); th=np.arctan2(*(B1-B0)[::-1])-np.arctan2(*(A1-A0)[::-1]); M=np.zeros((2,3),'f4'); M[:,:2]=s*np.float32([[np.cos(th),-np.sin(th)],[np.sin(th),np.cos(th)]]); M[:,2]=B0-M[:,:2]@A0
al=cv2.warpAffine(rm,M,(W,H),flags=cv2.INTER_AREA); g=cv2.warpAffine(g,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
yy,xx=np.mgrid[0:H,0:W].astype('f4'); e=(B1-B0)/np.linalg.norm(B1-B0); n=P((-e[1],e[0])); u=((xx-B0[0])*e[0]+(yy-B0[1])*e[1])/np.linalg.norm(B1-B0); v=((xx-B0[0])*n[0]+(yy-B0[1])*n[1])/104   # v: -1 sol/ust, +1 sag/alt
gm=(al>.95); dk=g/np.maximum(G(g*gm,60)/np.maximum(G(gm.astype('f4'),60),1e-3),.05); dk=1+np.clip(dk-1,-.22,.12)*1.0
print('v araligi',v[al>.5].min(),v[al>.5].max(),'u',u[al>.5].min(),u[al>.5].max())
# kafe isigi: arkadan/sagdan pencere; sol alt avuc golgesinde, turuncu yansima
hac=.80+.13*np.clip(u,0,1)+.05*np.sin(np.clip((v+1)/2,0,1)*np.pi)-.07*np.clip(-v,0,1)**2-.05*np.exp(-((u-.05)/.2)**2)
hac=hac+.05*np.exp(-((v-.8)/.3)**2)*np.clip(u*1.6-.3,0,1)
ren=P([.875,.94,1.0])*(1-np.clip(u*1.1,0,1))[...,None]+P([.955,.98,1.0])*np.clip(u*1.1,0,1)[...,None]
c=np.clip((hac*dk)[...,None]*ren,0,1)
# parmak ve avuc temas golgeleri havlunun ustunde
pg=G(np.roll(np.roll(on,-6,1),-7,0),9)*.36+G(np.roll(np.roll(on,-16,1),-18,0),26)*.26; c=c*(1-pg[...,None]*P([1.,.84,.66]))
# havlunun avuca dusen golgesi (yalniz sol tarafta, elin ustunde)
el=np.clip((cv2.cvtColor(b,cv2.COLOR_BGR2LAB)[...,1]-8)/10,0,1); el=G(el,3); sg=(G(np.roll(np.roll(al,-10,1),6,0),12)*.55+G(np.roll(al,-22,1),32)*.30)*el; b=b*(1-sg[...,None]*P([.95,.88,.80]))
c=np.where((u>.72)[...,None],c*(1-np.clip((u-.72)/.28,0,1)[...,None]*.6)+G(c,1.6)*np.clip((u-.72)/.28,0,1)[...,None]*.6,c); al=al*(1-np.clip((u-.8)*4,0,1)*.5)+G(al,2.0)*np.clip((u-.8)*4,0,1)*.5
z=b*(1-al[...,None])+c*al[...,None]; z=z*(1-on[...,None])+a*on[...,None]; z=z+np.random.default_rng(3).normal(0,.006,(H,W,1)).astype('f4')*al[...,None]
yaz('4_hanimefendi_kafede',z[:, :]); cv2.imwrite('/tmp/claude-0/s/063606834060/scratchpad/kadin/z.jpg',(np.clip(z[380:1380,300:1700],0,1)*255).astype('u1'))
