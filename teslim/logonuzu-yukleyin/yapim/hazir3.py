import cv2,numpy as np,json,math
s=open('hazir.py').read().replace("film/a/","tan/a/"); s=s[:s.index("zemin('european")]+s[s.index("def urun("):s.index("for n,v in((")]+s[s.index("# pencere golgeleri"):s.index("pencere(0,")]; exec(s)
T='../tan/'
h2=open('hazir2.py').read(); h2=h2[h2.index("def kaydet("):h2.index("logolu('vom'")].replace('mev/a/','tan/a/'); exec(h2)
L=lambda p:cv2.imread(p,-1).astype('f4')/255
zemin('white_oak_veneer',1000,300,900,(1.16,1.16,1.16),.55,'mese',.9)
zemin('european_walnut_veneer_05',1000,300,900,(.66,.80,1.0),1.15,'ceviz',1.)
zemin('rough_linen',270.7,0,0,(1.02,1.00,.97),.60,'keten',.95)
pencere(0,230,420,300,90,0,1,165); pencere(1,120,1400,1300,0,46,3); pencere(2,260,560,430,640,14,4)
U=K+'20x25_katli/'
f=L(U+'paket20_fresko.png'); b=L(T+'bos_f.png'); kaydet(f,'fresko',900); kaydet(b,'bos',900)
kaydet(L(U+'paket20_inspera.png'),'inspera',900); kaydet(L(U+'paket20_meshur_aydin.png'),'aydin',900); kaydet(L(K+'paket_d_resort.png'),'dresort',900)
y=cv2.imread(K+'7x12_islak_mendil/paket7_sariyer_borekcisi.png',-1); m=np.zeros(y.shape[:2],'u1'); m[8:62,668:890]=1
g=y[...,:3].max(2); bg=cv2.medianBlur(cv2.dilate(g,np.ones((25,25))),41); m&=(g<bg*.80).astype('u1'); m=cv2.dilate(m,np.ones((7,7),'u1')); y[...,:3]=cv2.inpaint(y[...,:3].copy(),m,7,cv2.INPAINT_TELEA); kaydet(y.astype('f4')/255,'sariyer',900)
# ucan logo: gercek paketteki yerinden (900 olcek)
r=L(T+'fresko.png'); print('logo',r.shape); cv2.imwrite('tan/a/logof.png',(cv2.resize(r,None,fx=.7,fy=.7,interpolation=3)*255).astype('u1'))
w=cv2.imread('tan/a/logo-beyaz.png',-1); w[...,:3]=(0x86,0x22,0x0b); cv2.imwrite('tan/a/logo-kobalt.png',w)
for i in(0,1): cv2.imwrite(f'tan/a/e{i}.jpg',cv2.imread(T+f't{i}.png'),[1,93])
# harita
d=json.load(open('../tr/tr-cities-utf8.json')); kx=math.cos(math.radians(39))*60; P=lambda lo,la:((lo-25.6)*kx,(42.2-la)*60); yol=[]; mer=[]
for ft in d['features']:
    G_=ft['geometry']; pol=G_['coordinates'] if G_['type']=='MultiPolygon' else [G_['coordinates']]; D=''; best=(0,0,0)
    for p in pol:
        a=np.float32([P(*q[:2]) for q in p[0]]); ar=cv2.contourArea(a)
        if ar<1.2: continue
        e=cv2.approxPolyDP(a.reshape(-1,1,2),.35,True)[:,0]; D+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in e)+'Z'
        if ar>best[0]: M=cv2.moments(a); best=(ar,M['m10']/M['m00'],M['m01']/M['m00'])
    yol.append(D); mer.append([ft['properties'].get('name'),round(best[1],1),round(best[2],1)])
A=np.array([m[1:] for m in mer]); print(len(yol),sum(map(len,yol)),A.min(0),A.max(0),P(27.43,37.035)); json.dump(dict(y=yol,m=mer,b=[round(q,1) for q in P(27.43,37.035)]),open('harita.json','w'),ensure_ascii=False)
