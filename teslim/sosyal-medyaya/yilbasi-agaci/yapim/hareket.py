from bisect import bisect_right
def cr(t,P):   # yumusak anahtar (t,deger...) : PCHIP
    T=[p[0] for p in P]; Y=np.array([p[1:] for p in P],'f8'); h=np.diff(T); d=np.diff(Y,axis=0)/h[:,None]; m=np.zeros_like(Y)
    for i in range(1,len(T)-1):
        w1,w2=2*h[i]+h[i-1],h[i]+2*h[i-1]; ok=d[i-1]*d[i]>0; m[i][ok]=(w1+w2)/(w1/d[i-1][ok]+w2/d[i][ok])
    t=min(max(t,T[0]),T[-1]); i=min(max(bisect_right(T,t)-1,0),len(T)-2); u=(t-T[i])/h[i]; return Y[i]*(1+2*u)*(1-u)**2+m[i]*h[i]*u*(1-u)**2+Y[i+1]*u*u*(3-2*u)+m[i+1]*h[i]*u*u*(u-1)
def sil(p): return math.degrees(math.atan2(p[1],p[0])),math.hypot(p[0],p[1]),p[2]
S1,S2,S3,S4=[sil(p) for p in Pd]
def unw(a,r): return r+((a-r+180)%360-180)
# kamera: aci, hedef yaricap, hedef z, genislik, egim, uzaklik
KA=[(0,S1[0]+1,S1[1],S1[2]-.030,.235,2,.62),(4.1,S1[0]-1,S1[1],S1[2]-.030,.215,3,.60),(5.5,S2[0]+1,S2[1],S2[2]-.030,.240,1,.62),(8.5,S2[0]-1,S2[1],S2[2]-.030,.215,2,.60),(9.9,S3[0]+1,S3[1],S3[2]-.020,.275,1,.66),(13.0,S3[0]-1,S3[1],S3[2]-.020,.250,2,.64),(14.4,S4[0]+1,S4[1],S4[2]-.035,.325,1,.72),(16.8,S4[0]-1,S4[1],S4[2]-.030,.305,2,.70),(18.2,205,.10,2.03,.46,-8,.95),(18.8,212,.05,2.03,.50,-7,1.05),(20.7,240,0,1.12,1.28,2,3.2),(23.0,250,0,1.06,1.85,3,3.5),(27,250,0,1.06,1.80,3,3.45)]
TS=(1.25,6.35,10.75,15.0)      # kivilcimin pakete degdigi an
def yer(D_,yan,yuk,on):  # durak cevresi: ekran saga, yukari, kameraya
    a=math.radians(D_[0]); return Vector((math.cos(a)*(D_[1]+on)-math.sin(a)*yan,math.sin(a)*(D_[1]+on)+math.cos(a)*yan,D_[2]+yuk))
KY=[(-.6,yer(S1,-.16,.16,.02)),(0,yer(S1,-.080,.085,.05)),(.7,yer(S1,-.075,.010,.055)),(1.25,yer(S1,-.01,-.050,.05)),(1.8,yer(S1,.080,-.01,.055)),(2.4,yer(S1,.045,.075,.05)),(3.0,yer(S1,-.055,.085,.045)),(3.7,yer(S1,-.03,.125,.05)),(4.4,yer(S1,.12,.14,.05)),(5.3,yer(S2,-.13,.0,.05)),(5.9,yer(S2,-.082,.055,.05)),(6.35,yer(S2,.0,.066,.05)),(6.9,yer(S2,.082,.01,.05)),(7.5,yer(S2,.02,-.055,.05)),(8.1,yer(S2,-.07,.0,.055)),(8.8,yer(S2,.05,.13,.05)),(9.7,yer(S3,-.13,-.02,.06)),(10.3,yer(S3,-.11,.05,.05)),(10.75,yer(S3,-.03,.035,.06)),(11.4,yer(S3,.05,.0,.07)),(12.0,yer(S3,.125,.06,.05)),(12.6,yer(S3,.07,.145,.05)),(13.3,yer(S3,.04,.20,.05)),(14.2,yer(S4,-.17,.10,.06)),(14.7,yer(S4,-.10,.045,.07)),(15.0,yer(S4,-.01,.02,.07)),(15.5,yer(S4,.10,.0,.07)),(16.1,yer(S4,.02,-.06,.07)),(16.7,yer(S4,-.10,-.02,.08)),(17.3,Vector((-.30,-.03,1.75))),(17.9,Vector((-.13,-.17,1.95))),(18.45,Vector((.04,-.12,2.09))),(18.75,Vector((0,-.03,2.10))),(30,Vector((0,-.03,2.10)))]
from numpy import array
def kivc(t):
    T=[k[0] for k in KY]; i=min(max(bisect_right(T,t)-1,0),len(T)-2); p=[np.array(KY[min(max(j,0),len(KY)-1)][1]) for j in(i-1,i,i+1,i+2)]; tt=[KY[min(max(j,0),len(KY)-1)][0] for j in(i-1,i,i+1,i+2)]; h=tt[2]-tt[1]; u=(t-tt[1])/h; m1=(p[2]-p[0])/max(.2,tt[2]-tt[0])*h; m2=(p[3]-p[1])/max(.2,tt[3]-tt[1])*h; 
    if i>=len(KY)-3: m1=m1*0; m2=m2*0
    return p[1]*(1+2*u)*(1-u)**2+m1*u*(1-u)**2+p[2]*u*u*(3-2*u)+m2*u*u*(u-1)
LPn=np.array(LP); ILK=np.full(NL,99.)
for q in np.arange(-.5,18.7,.05): d=np.linalg.norm(LPn-kivc(q),axis=1); k=(d<.24)&(ILK>90); ILK[k]=q+.08+d[k]*2.6
YT=18.75; ILK=np.minimum(ILK,YT+.10+(2.05-LPn[:,2])/1.55*1.35+np.random.default_rng(1).random(NL)*.12)
def sal(K,t,t0,A,w=5.6,c=.75,yon=1):
    u=t-t0; q=A*math.exp(-c*u)*math.sin(w*u)*yon if u>0 else 0; idl=.012*math.sin(t*1.7+t0); return q+idl
IZV=np.zeros(170)
def kare(t):
    P=kivc(t); KV.location=P; KV.hide_render=True
    al_=1-yum(t,18.6,18.9); KISI.location=P+np.array([0,0,0])+np.array(((co.location-Vector(P)).normalized())*.012) if co.location.length>0 else P; KISI.data.energy=.30*al_
    h=cr(t,KA); a=math.radians(h[0]); T=Vector((math.cos(a)*h[1],math.sin(a)*h[1],h[2])); e=math.radians(h[4]); yn=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))); co.location=T+yn*h[5]; co.rotation_euler=(T-co.location).to_track_quat('-Z','Y').to_euler(); cd.sensor_width=36; cd.lens=36/(2*math.tan(math.atan(h[3]/2/h[5]))); cd.dof.focus_distance=h[5]; u=yum(t,18.6,22.8); cd.dof.aperture_fstop=5.0*(1-u)+3.2*u; cd.shift_y=-.06*(1-yum(t,17.2,18.4))+.235*u
    # led
    for i,o in enumerate(LED):
        q=t-ILK[i]; b=0 if q<0 else (1+1.6*math.exp(-q*5))*(.86+.14*math.sin(t*2.1+i*1.7)); o.color=(max(.012,b),0,0,1)
    ta=yum(t,YT,YT+1.6)
    # oda ve yerel isiklar
    bg.inputs[1].default_value=.085+.03*ta
    sg=yn.cross(Vector((0,0,1))).normalized(); 
    ANA.location=T+yn*.45*max(1,h[5]/.62)*.9+Vector((0,0,.40))*max(1,h[5]/1.)-sg*.42*max(1,h[5]/1.); ANA.rotation_euler=(T-ANA.location).to_track_quat('-Z','Y').to_euler(); u2=yum(t,18.2,20.8); ac=max(yum(t,T_,T_+.45)*(1-yum(t,T_+3.0,T_+4.0)) for T_ in TS); ANA.data.energy=(.55+1.9*ac)*(1-u2)+40*u2; ANA.data.size=.5+.7*u2; ANA.data.size_y=.6+.8*u2
    KEN.location=T-yn*.05+sg*.55*max(1,h[5]/.7)+Vector((0,0,.35)); KEN.rotation_euler=(T-KEN.location).to_track_quat('-Z','Y').to_euler(); KEN.data.energy=1.1*(1-u2)+5*u2
    for i,o in enumerate(BOY): z=.5+.33*i; aa=a+(-.7 if i%2 else .7)*(.8); r=rz(z)+.16; o.location=(math.cos(aa)*r,math.sin(aa)*r,z); o.data.energy=1.5*yum(t,YT+.1+(2.05-z)/1.55*1.35,YT+.5+(2.05-z)/1.55*1.35)
    YM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.02+.42*yum(t,18.65,18.9)+2.5*math.exp(-((t-18.85)/.18)**2)
    # paketler
    def koy(K,x,y,z): K.rotation_euler=(x,y,K['yon']+z)
    koy(K1,sal(K1,t,TS[0],.10,5.2),sal(K1,t,TS[0],.13),.10*math.sin(t*.9)+sal(K1,t,TS[0],.25,3.3,.6)); dn=2*math.pi*(1-math.exp(-1.45*max(0,t-TS[1]))*(math.cos(1.0*max(0,t-TS[1])))); koy(K2,.02*math.sin(t*2),sal(K2,t,TS[1],.07),dn+.08*math.sin(t)); koy(K3,sal(K3,t,TS[2],.06),sal(K3,t,TS[2],.17),sal(K3,t,TS[2],.28,3.1,.6)); BT.rotation_euler=(0,0,sal(K3,t,12.0,.5,3)); 
    for K,q in((K4,14.72),(K5,15.45),(K6,16.05)): koy(K,sal(K,t,q,.08),sal(K,t,q,.20),sal(K,t,q,.32,3.4,.6))
    for K,f_ in KD: koy(K,0,.015*math.sin(t*1.6+f_)+sal(K,t,YT+.2+(2.05-K.location.z)*.85,.10),.12*math.sin(t*.8+f_))
    # iz
    for i,o in enumerate(IZ):
        om=.95*IZu[i]+.12; q=((t/om+IZu[(i*7)%170])%1.0)*om; tb=t-q; IZV[i]=float(tb<18.8 and q>.01); o.hide_render=True; b=kivc(tb); y=q/om; j=IZr[i]; o.location=b+j*(.002+.016*y)+np.array([0,0,-.055*q*q]); r=(.00085*(1-y)**1.2+.00008)*(.35+abs(j[0])*.7); o.scale=(r,)*3
    # altin kar taneleri: 1. paketten kopar, sonunda yildizdan yagar
    for i,o in enumerate(KR):
        q=KRr[i]
        if t<9: t0=TS[0]+.15+q[0]*1.1; u=t-t0; o.hide_render=bool(not 0<u<4.2)
        else: t0=18.85+q[0]*1.6; u=t-t0; o.hide_render=bool(u<0)
        if o.hide_render: continue
        if t<9:
            sg_=-1 if i%2 else 1; y=1-math.exp(-1.5*u); L0=yer(S1,sg_*(.044+.014*q[1]),(q[2]-.5)*.05,.012); L1=yer(S1,sg_*(.035+.085*q[3])+.02*math.sin(u*2+i),(q[4]-.42)*.30-.02*u*u*.5,.06+.10*q[5]); p=Vector(L0).lerp(Vector(L1),y); r=.0066*(.6+.8*q[6])*min(1,.5+u)*(1-yum(u,3.2,4.2))+1e-5
        else:
            aa=q[1]*6.283+u*.5; rr=.08+(.25+.65*q[2])*(1-math.exp(-.7*u)); p=Vector((math.cos(aa)*rr,math.sin(aa)*rr,2.10+.28*u*math.exp(-u*1.3)*2-.16*u*(.6+q[3]))); r=.019*(.6+.7*q[6])
        o.location=p; o.scale=(r,)*3; o.rotation_euler=(u*(1+2*q[5])+q[1]*6,u*.7,K1['yon']+u*(q[7]-.5)*3)
