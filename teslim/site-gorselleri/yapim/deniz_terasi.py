# Gercek kadin eli (picjumbo) + gercek rulo havlu (IMG_6889, 13 x 2.8 cm) + deniz manzarali teras (Poly Haven illovo_beach_balcony CC0) + ahsap masa (white_maple_veneer CC0)
import cv2,numpy as np,sys
K='/tmp/claude-0/s/063606834060/scratchpad/kadin/'; DK='/tmp/claude-0/s/063606834060/scratchpad/hf_kur/doku/'; R='../rulo-havlu-bilgi-gorseli/kaynak/ic_havlu/'
sys.path.insert(0,K+'hd'); from pr import per
P=lambda q:np.float32(q); G=lambda i,s:cv2.GaussianBlur(np.float32(i),(0,0),s)
def mk(ps,s,sh):
    m=np.zeros((sh[0]*2,sh[1]*2),'u1'); cv2.fillPoly(m,[np.int32(P(p)*2) for p in ps],255,cv2.LINE_AA); return G(cv2.resize(m,(sh[1],sh[0]),interpolation=cv2.INTER_AREA)/255.,s)
a=(cv2.imread(K+'kaynak/picjumbo_kafede_el.jpg')/255.).astype('f4'); H,W=a.shape[:2]; sh=(H,W); yy,xx=np.mgrid[0:H,0:W].astype('f4')
tel=[(676,1115),(695,1075),(850,908),(1040,692),(1145,572),(1232,476),(1265,460),(1410,458),(1447,505),(1430,552),(1360,632),(1250,755),(1140,875),(1060,955),(970,1065),(890,1170),(835,1222),(800,1230),(765,1222),(684,1158)]
par=[[(1084,905),(1096,884),(1118,867),(1140,866),(1158,880),(1166,900),(1160,935),(1142,985),(1112,1045),(1086,1088),(1074,1060),(1078,1000),(1066,962),(1054,946),(1070,925)],
 [(992,1030),(990,995),(1002,972),(1022,957),(1046,955),(1064,966),(1074,985),(1080,1012),(1086,1045),(1082,1100),(1080,1150),(1055,1190),(985,1216),(968,1130),(980,1080)],
 [(888,1150),(894,1125),(908,1104),(928,1093),(946,1094),(958,1108),(970,1135),(984,1180),(980,1230),(960,1274),(900,1300),(830,1322),(815,1300),(845,1235),(884,1205)]]
kol=[(-20,934),(100,943),(180,948),(250,958),(300,967),(400,977),(450,977),(487,962),(507,938),(550,909),(600,871),(650,840),(705,812),(760,802),(830,788),(880,763),(960,728),(1030,700),(1060,690),(1100,760),(960,1090),(990,1130),(960,1270),(900,1300),(830,1322),(760,1327),(650,1328),(560,1326),(500,1311),(400,1294),(300,1288),(200,1270),(100,1252),(-20,1240)]
bos=[(833,884),(870,864),(905,850),(952,814),(1050,700),(1100,760),(960,900),(850,930),(832,936),(824,912)]     # bas parmakla avuc arasi
on=np.maximum.reduce([mk([p],1.2,sh) for p in par]); on=G(cv2.erode(on,np.ones((5,5))),1.1)
tm=mk([tel],1,sh); t8=cv2.dilate(((tm>.4)&(on<.4)).astype('u1')*255,np.ones((9,9),'u1')); b=cv2.inpaint((a*255).astype('u1'),t8,5,cv2.INPAINT_TELEA).astype('f4')/255
# ten: turuncuyu azalt, aydinlat
def ten(i):
    L=cv2.cvtColor(np.clip(i,0,1),cv2.COLOR_BGR2LAB); l=L[...,0]/100; L[...,0]=100*np.clip(l**.70,0,1); L[...,1]*=.72; L[...,2]=L[...,2]*.66; return np.clip(cv2.cvtColor(L,cv2.COLOR_LAB2BGR),0,1)
sol=np.clip(1-xx/420,0,1); km=mk([kol],1.5,sh)*(1-sol)+mk([kol],5,sh)*sol; km*=1-mk([bos],2.2,sh); km=np.clip(G(km,1.5)*2.4-1.4,0,1)*(1-sol)+km*sol
# rulo yeri: 58 px/cm -> 13 cm = 760 px
B0,B1=P((761,1209)),P((1259,635)); Ln=np.linalg.norm(B1-B0); e=(B1-B0)/Ln; n=P((-e[1],e[0]))
u=((xx-B0[0])*e[0]+(yy-B0[1])*e[1])/Ln; dn=(xx-B0[0])*n[0]+(yy-B0[1])*n[1]
# telefon inceldigi kadar basparmak ve avuc saga uzasin
t=np.clip((dn+520)/(520-62),0,1); s=66*t*t*(3-2*t)*np.clip((u-.10)/.32,0,1)*np.clip((1.05-u)/.2,0,1); s=np.where(dn>-62,66*np.clip((u-.10)/.32,0,1),s).astype('f4')
w=lambda i:cv2.remap(np.float32(i),xx-s*n[0],yy-s*n[1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
el=ten(w(b)); km=np.clip(w(km),0,1); fr=ten(a)
uc=mk([[(1095,905),(1150,838),(1188,814),(1204,814),(1190,840),(1160,872)]],1.6,sh)
# zemin: deniz + mermer masa
ev=cv2.imread(K+'hd/h_illovo_beach_balcony.jpg'); bg=per(ev,62,1.2,46).astype('f4')/255; bg=G(bg**1.4,15)**(1/1.4); bg=1-(1-np.clip(bg,0,1))*.86
mr=cv2.imread(DK+'white_maple_veneer.jpg').astype('f4')/255; mh,mw=mr.shape[:2]; hz=800.; yt=1085.
z=520/np.maximum(yy-hz,60); X=(xx-W/2)*z/520; ms=mw/3.2
msa=cv2.remap(cv2.rotate(mr,cv2.ROTATE_90_CLOCKWISE),((X+1.9)*mh/4.2)%mh,(z*mw/4.2)%mw,cv2.INTER_LINEAR); lo_=G(msa,90); msa=np.clip(P([.71,.80,.88])*(msa/np.maximum(lo_,.05)),0,1)
uz=np.clip((yy-yt)/190,0,1)[...,None]; msa=G(msa,9)*(1-uz)+G(msa,1.6)*uz
yan=G(cv2.flip(bg,0),40); msa=msa*(.80+.10*uz)+yan*.13
tb=np.clip((G((yy>yt).astype('f4'),7)),0,1)[...,None]; z0=bg*(1-tb)+msa*tb
# kolun masaya golgesi
sk=np.maximum(km,on); g1=G(np.roll(sk,14,0),12)*.50+G(np.roll(np.roll(sk,34,0),-16,1),38)*.34; g1*=(yy>yt+20)*np.clip((yy-1180)/60,0,1); z0=z0*(1-g1[...,None]*P([.62,.70,.76]))
# fincan (ayni stok fotografin fincani, renksizlestirildi)
fd=[(1762,722),(1775,708),(1820,700),(1900,694),(2000,691),(2230,692),(2230,1392),(2100,1388),(1980,1378),(1880,1362),(1846,1345),(1836,1324),(1760,1310),(1700,1290),(1650,1262),(1610,1232),(1570,1190),(1535,1150),(1510,1105),(1497,1060),(1490,1010),(1500,970),(1518,932),(1560,880),(1610,842),(1660,818),(1710,803),(1755,795),(1762,770)]
fi=[(1762,868),(1720,870),(1680,882),(1640,908),(1605,945),(1580,980),(1562,1020),(1553,1060),(1555,1100),(1570,1150),(1605,1205),(1650,1240),(1700,1262),(1750,1270),(1792,1262),(1798,1245),(1790,1200),(1778,1140),(1766,1080),(1760,1000),(1758,930)]
fm=np.clip(mk([fd],2.6,sh)-mk([fi],2.6,sh),0,1); fL=a.mean(2); fc=np.clip((.42+.60*fL)[...,None]*P([1.0,.985,.965]),0,1)
fg=G(np.roll(fm,16,0),16)*.42+G(np.roll(np.roll(fm,30,0),-40,1),45)*.34; fg*=np.clip((yy-1200)/90,0,1); z0=z0*(1-fg[...,None]*P([.60,.70,.78])); z0=z0*(1-fm[...,None])+G(fc,1.5)*fm[...,None]
im=z0*(1-km[...,None])+el*km[...,None]; im=im*(1-uc[...,None])+fr*uc[...,None]
# gercek rulo
r=(cv2.imread(R+'IMG_6889_kapali.jpg')/255.).astype('f4'); gg=r.mean(2); k=1400/1400
rp=[(60+x,880+y-304) for x,y in[(40,560),(48,490),(62,446),(82,428),(165,420),(300,408),(450,396),(600,388),(800,382),(1000,382),(1140,379),(1245,375),(1290,384),(1325,412),(1345,460),(1352,520),(1348,585),(1330,624),(1308,638),(1200,642),(1060,654),(900,664),(700,679),(520,692),(350,704),(200,708),(95,709),(68,690),(48,630)]]
rm=G(mk([rp],1,gg.shape),7); rm=np.clip((rm-.5)*4+.5,0,1)
A0,A1=P((60+42,880+568-304)),P((60+1350,880+508-304)); sc=Ln/np.linalg.norm(A1-A0); d1=(A1-A0)/np.linalg.norm(A1-A0); c_,s_=e@d1,d1[0]*e[1]-d1[1]*e[0]; M=np.zeros((2,3),'f4'); M[:,:2]=sc*P([[c_,-s_],[s_,c_]]); M[:,2]=B0-M[:,:2]@A0
wr=lambda i:cv2.warpAffine(cv2.GaussianBlur(np.float32(i),(0,0),.7),M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
gr=wr(gg); al=np.clip(wr(rm),0,1); ic=(al>.97).astype('f4'); lo=G(gr*ic,34)/np.maximum(G(ic,34),1e-3); dk=np.clip(gr/np.maximum(lo,.05),.55,1.2)
wd=np.array([1]);col=al>.5; print('kalinlik cm',col.sum()/Ln/58*1.0,'boy',Ln/58)
v=np.clip(dn/82,-1,1); hac=.875+.10*np.sin(np.clip((v*.8+1.15)/2.1,0,1)*np.pi)-.17*np.clip(-v-.35,0,1)**1.3-.10*np.clip(v-.55,0,1)-.07*np.clip(.35-u,0,1)
ck=np.where(dk<1,1-(1-dk)*.95,1+(dk-1)*.8); c=np.clip((hac*ck)[...,None]*P([.985,.985,.99]),0,1)
sic=np.clip(-v,0,1)*np.clip(.75-u,0,1); c*=1-sic[...,None]*P([.17,.10,.02])                                     # avuctan yansiyan sicaklik
pg=G(np.roll(np.roll(on,-7,1),-6,0),8)*.34+G(np.roll(np.roll(on,-16,1),-14,0),22)*.22; c*=1-pg[...,None]*P([.95,.84,.72])
sg=(G(np.roll(np.roll(al,-8,1),6,0),9)*.42+G(np.roll(al,-18,1),26)*.26)*np.maximum(km,uc); im*=1-sg[...,None]*P([.92,.86,.78])
im=im*(1-al[...,None])+c*al[...,None]; im=im*(1-on[...,None])+fr*on[...,None]
im+=np.random.default_rng(3).normal(0,.004,(H,W,1)); im=np.clip(im,0,1)
o=(im*255).astype('u1')[190:1473,140:2065]; cv2.imwrite(K+'d.png',o); cv2.imwrite('5_hanimefendi_deniz_terasi.jpg',o,[1,92]); cv2.imwrite('5_hanimefendi_deniz_terasi.webp',cv2.resize(o,(1600,1066),interpolation=3),[64,80]); cv2.imwrite(K+'d2.jpg',o[370:1190,420:1320])
