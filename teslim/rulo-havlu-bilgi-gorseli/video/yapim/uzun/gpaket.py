"""Dokunulmamis gercek paket fotografi -> gercek kenariyla kesim (gpaket.png)"""
import cv2,numpy as np
a=cv2.imread('/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/kaynak/7x12_islak_mendil/onceki_paket_muyessera.jpg')[540:1340,110:1512]
P=np.float32([(124,67),(180,65),(243,65),(251,75),(264,65),(400,62),(700,59),(900,59),(1100,58),(1165,60),(1196,61),(1241,48),(1247,90),(1256,200),(1272,350),(1288,500),(1301,620),(1311,711),(1200,711),(1000,709),(700,707),(400,705),(205,704),(191,693),(180,705),(38,703),(40,660),(64,480),(90,270),(107,180)])
m=np.zeros((a.shape[0]*4,a.shape[1]*4),'u1'); cv2.fillPoly(m,[np.int32(P*4)],255); m=cv2.resize(m,(a.shape[1],a.shape[0]),interpolation=3)
W,H=1320,770; o=20; M=cv2.getPerspectiveTransform(np.float32([(124,66),(1243,56),(1312,711),(37,704)]),np.float32([(o,o),(W+o,o),(W+o,H+o),(o,H+o)]))
im=cv2.warpPerspective(np.dstack([a,m]),M,(W+2*o,H+2*o),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); al=cv2.warpPerspective(m,M,(W+2*o,H+2*o)); im[...,3]=al; cv2.imwrite('gpaket.png',im)
b=im.astype('f4'); b[...,:3]=np.clip(b[...,:3]*np.float32([1.22,1.20,1.20]),0,255); cv2.imwrite('gpaket_son.png',b.astype('u1'))
