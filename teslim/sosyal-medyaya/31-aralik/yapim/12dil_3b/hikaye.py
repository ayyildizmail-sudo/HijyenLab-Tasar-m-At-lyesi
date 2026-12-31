# sahne.py TIP(dene|film) KARELER CIKTI SMP YUZDE [zemin]  : yilbasi saati, gercek 3B
import sys,math
MOD,KL_,CKT,SMP_,YUZ=sys.argv[1:6]; ZEM=sys.argv[6] if len(sys.argv)>6 else 'B'
sys.argv=['x','0','x',SMP_,YUZ]
q=open('/tmp/claude-0/s/063606834060/scratchpad/agac/agac.py').read()
def ar(a,b): return q[q.index(a):q.index(b)]
exec(q[:q.index('YER=[]')].replace("D=SC+'agac/d/'","D='/dev/shm/s12/d/'"))
exec(ar('# ---- LED dizisi','NL=600')); exec(ar('# ---- toplar','def dis(')); exec(ar('# ---- paketler','PK={}')); exec(ar('def lam(','ANA='))
k=.409/1080; FPS=30; R=np.random.default_rng(12); pi=math.pi
sm=lambda x:float(np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))); ex=lambda x:1-math.exp(-5*max(x,0))
def zip_(x,c=1.5): x=float(np.clip(x,0,1)); return 1+(c+1)*(x-1)**3+c*(x-1)**2
T1,AD=2.5,1.18; GER=[15.9,17.08,18.26]; BOM=19.44; UC=21.62; KUR=22.98; DON=24.75; SON=25.93; SUR=29.
VUR=[None]+[T1+AD*(i-1) for i in range(1,12)]+[BOM]; VAR=[None]+[VUR[i]+.42 for i in range(1,12)]+[BOM+.12]
RK=392.; kon=lambda i,r=RK:np.array([r*math.sin(math.radians(30*i)),-r*math.cos(math.radians(30*i))])
def P(x,y,d=0.): return Vector((x*k,-d*k,-y*k))     # ekran birimi -> metre; d: izleyiciye dogru
# ---- arka duvar: pilili kagit yelpaze
KIRP=mal('duvar',(.60,.006,.014),.62,0,0)
def yelpaze(n,r0,r1,d,m,ad,gen=9.):
    V=[];F=[]
    for i in range(2*n):
        a=i*pi/n; z=gen if i%2 else -gen
        for r,g in((r0,.15),(r1*.5+r0*.5,.6),(r1,1.)): V.append(tuple(P(r*math.sin(a),-r*math.cos(a),d+z*g)))
    for i in range(2*n):
        j=(i+1)%(2*n)
        for u in(0,1): F.append((i*3+u,i*3+u+1,j*3+u+1,j*3+u))
    return obj(ad,ag(ad,V,F,m,sm=False))
yelpaze(60,40,1900,-95,KIRP,'duvar',26)
# ---- kadran
def disk(r0,r1,d,m,ad,n=256,dalga=0,sa=0):
    V=[];F=[]; rr=np.linspace(r0,r1,2 if not dalga else 24)
    for r in rr:
        for i in range(n): a=2*pi*i/n; V.append(tuple(P(r*math.sin(a),-r*math.cos(a),d)))
    for j in range(len(rr)-1):
        for i in range(n): F.append((j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n))
    return obj(ad,ag(ad,V,F,m))
KD=bpy.data.materials.new('kadran'); KD.use_nodes=True; N,L=KD.node_tree.nodes,KD.node_tree.links; b=N['Principled BSDF']
b.inputs['Base Color'].default_value=(.86,.70,.47,1) if ZEM=='B' else (.60,.006,.014,1); b.inputs['Roughness'].default_value=.36 if ZEM=='B' else .30; b.inputs['Metallic'].default_value=.55 if ZEM=='B' else .25; b.inputs['Coat Weight'].default_value=.5; b.inputs['Coat Roughness'].default_value=.06
tc=N.new('ShaderNodeTexCoord'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sx.inputs[0]); at=N.new('ShaderNodeMath'); at.operation='ARCTAN2'; L.new(sx.outputs[0],at.inputs[0]); L.new(sx.outputs[2],at.inputs[1]); mu=N.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=120; L.new(at.outputs[0],mu.inputs[0]); si=N.new('ShaderNodeMath'); si.operation='SINE'; L.new(mu.outputs[0],si.inputs[0]); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.35; bu.inputs['Distance'].default_value=.0006; L.new(si.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
disk(0,585,-14,KD,'kadran')
def halka(R0,r,d,m,ad,n=220,s_=16):
    V=[];F=[]
    for i in range(n):
        a=2*pi*i/n
        for j in range(s_): h=2*pi*j/s_; q_=R0+r*math.cos(h); V.append(tuple(P(q_*math.sin(a),-q_*math.cos(a),d+r*math.sin(h))))
    for i in range(n):
        for j in range(s_): F.append((i*s_+j,((i+1)%n)*s_+j,((i+1)%n)*s_+(j+1)%s_,i*s_+(j+1)%s_))
    o=obj(ad,ag(ad,V,F,m)); o.data.flip_normals() if o.data.polygons[0].normal.y>0 and False else None; return o
halka(585,17,-6,ALT,'cerceve'); halka(560,4,-10,ALT,'ince'); halka(214,3.2,-11,ALT,'ic')
bpy.ops.mesh.primitive_cube_add(size=1); q0=bpy.context.object; q0.hide_render=True; KUP=q0.data; KUP.materials.append(ALT)
for i in range(60):
    a=2*pi*i/60; L_=24 if i%5==0 else 11; o=obj('cz',KUP); r=560-14-L_/2; o.location=P(r*math.sin(a),-r*math.cos(a),-9); o.scale=((7 if i%5==0 else 3)*k,8*k,L_*k); o.rotation_euler=(0,a,0)
# ---- cam celenk, isik, top
r1.color_ramp.elements[0].color=(.012,.060,.020,1); r1.color_ramp.elements[1].color=(.036,.135,.042,1); r1.color_ramp.elements[2].color=(.075,.205,.062,1)
CEL=[]; nc=250
for i in range(nc):
    a=2*pi*(i+R.random()*.7)/nc; yon=1 if i%2 else -1; tan=i%5!=0; r=R.uniform(622,668) if tan else 640; o=obj('dal',DL[i%6]); CEL.append(o); sc=.27*R.uniform(.8,1.2)
    # dal ekseni +x ; tegete (saat yonu) ya da disa bakar, ucu hep disa kayar
    dis_=math.radians(R.uniform(16,42)) if tan else math.radians(R.uniform(60,110)); a2=a if yon>0 else a+pi; ac=a2-yon*dis_ if yon>0 else a2+dis_
    yn=Matrix.Rotation(ac,4,'Y')@Matrix.Rotation(R.normal(-.10,.16),4,'Z')@Matrix.Rotation(R.uniform(0,6.28),4,'X')
    o.matrix_world=Matrix.Translation(P(r*math.sin(a),-r*math.cos(a),R.uniform(-60,-18)))@yn@Matrix.Scale(sc,4)
LED=[]; pts=[]
for i in range(130):
    a=2*pi*i/130; r=672+40*math.sin(i*1.9)+R.normal(0,14); p=P(r*math.sin(a),-r*math.cos(a),R.uniform(10,34)); pts.append(p); o=obj('led',AMP); o.location=p; o.scale=(.0021,.0021,.0038); o.rotation_euler=tuple(R.normal(0,.8,3)); o.color=(1,1,1,1); LED.append(o)
A_=np.array(pts+pts[:1]); t_=np.linspace(0,130,650); obj('tel',ag('t',*tup(np.stack([np.interp(t_,np.arange(131),A_[:,j]) for j in range(3)],1),.0006,4),TEL))
for i in range(22):
    a=2*pi*(i+.5+R.normal(0,.12))/22; r=R.uniform(640,715); top(P(r*math.sin(a),-r*math.cos(a),R.uniform(4,22)),R.choice([30,24,38,20])*k,['k','a','k','am'][i%4],.01)
# ---- paket agi
PKM={}
def duz(m):
    b=m.node_tree.nodes['Principled BSDF']; [m.node_tree.links.remove(l) for l in list(b.inputs['Alpha'].links)]; b.inputs['Alpha'].default_value=1; return m
_a=bpy.data.images.load(D+'p0_alfa.png'); _w,_h=_a.size; _p=np.array(_a.pixels[:],'f4').reshape(_h,_w,-1)[...,0]>.6; KA=np.array([(np.nonzero(_p[:,j])[0].min()+3)/_h*2-1 if _p[:,j].any() else -.9 for j in range(_w)]); KU=np.array([(np.nonzero(_p[:,j])[0].max()-3)/_h*2-1 if _p[:,j].any() else .9 for j in range(_w)])
def paketag(ad,arka,W):
    ms=[]
    for x in(ad,arka):
        if x not in PKM: PKM[x]=duz(paketm(x)[0])
        ms.append(PKM[x])
    H=W*870/1923; nx,ny=110,40; X,Z=np.meshgrid(np.linspace(-.992,.992,nx),np.linspace(-1,1,ny)); jx=((X[0]+1)/2*1922).astype(int); Zg=np.stack([KA[j]+(KU[j]-KA[j])*(Z[:,0]+1)/2 for j in jx],1); kn=np.clip((1-abs(X))/.20,0,1); dk=np.clip((1-abs(Z))/.36,0,1); T=W*.040*(kn*kn*(3-2*kn))*(1-(1-dk)**2.2)+W*.003; V=[];uv=[]
    for sg in(-1,1): V.append(np.stack([X*W/2,sg*T,Zg*H/2],-1).reshape(-1,3)); uv.append(np.stack([X/2+.5 if sg<0 else .5-X/2,Zg/2+.5],-1).reshape(-1,2))
    F=[(i*nx+j,i*nx+j+1,(i+1)*nx+j+1,(i+1)*nx+j) for i in range(ny-1) for j in range(nx-1)]; n=len(F); F+=[(a+nx*ny,d+nx*ny,c+nx*ny,b+nx*ny) for a,b,c,d in F]
    return ag(ad,np.concatenate(V),F,ms,np.concatenate(uv),[0]*n+[1]*n)
RN=[0,1,3,2]; PL=300.; PAK=[None]
for i in range(1,13):
    o=obj(f'pk{i}',paketag(f'p{i%12}',f'b{(RN[(i%12)%4])}',PL*k)); o.rotation_mode='QUATERNION'; PAK.append(o)
# dev paketin yuzleri: her biri ayri nesne
YUZL=[('p1','b1'),('p2','b3'),('p3','b2'),('y27','b0'),('logonuz','b1')]; DEV=[]
for a,c in YUZL: o=obj('dev',paketag(a,c,930*k)); o.rotation_mode='QUATERNION'; DEV.append(o)
# ---- rulo havlu
RM=bpy.data.materials.new('rulo'); RM.use_nodes=True; N,L=RM.node_tree.nodes,RM.node_tree.links; b=N['Principled BSDF']; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load('/dev/shm/d12/rulo.png'); L.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.85; b.inputs['Sheen Weight'].default_value=.3; bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.5; bu.inputs['Distance'].default_value=.0006; L.new(t.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
UM=mal('uc',(.80,.79,.77),.9)
def rulo(Lg,w,ad):   # x ekseni boyunca, kok 0'da
    nx,ns=60,48; V=[];uv=[];F=[];mi=[]; rr=w/2*k
    for i in range(nx):
        x=i/(nx-1); e=min(x,1-x)*Lg/(w*.18); c=math.sqrt(max(0,1-(1-min(e,1))**2)); rad=rr*(.80+.20*c)*(1+.012*math.sin(x*23))
        for j in range(ns+1): a=2*pi*j/ns; V.append((x*Lg*k,-rad*math.cos(a),rad*math.sin(a))); uv.append((x,a/pi%2/2 if j<ns else 1.))
    m=ns+1
    for i in range(nx-1):
        for j in range(ns): F.append((i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1)); mi.append(0)
    o=obj(ad,ag(ad,V,F,[RM,UM],uv,mi))
    # uclar: sarmal kat
    for uc in(0,1):
        t=np.linspace(0,1,200); a=t*2*pi*5.2; r=rr*(.12+.70*t); S=np.c_[np.full(200,(.4 if uc==0 else Lg-.4)*k),-r*np.cos(a),r*np.sin(a)]; v,f=tup(S,rr*.075,6); c=obj('sr',ag('s',v,f,UM),o)
        v=[((1.2 if uc==0 else Lg-1.2)*k,-rr*.8*math.cos(j*2*pi/32),rr*.8*math.sin(j*2*pi/32)) for j in range(32)]; me=bpy.data.meshes.new('kp'); me.from_pydata(v,[],[list(range(32))]); me.materials.append(UM); obj('kp',me,o)
    return o
AK=rulo(182,44,'akrep'); YE=rulo(232,40,'yelkovan'); SR=rulo(640,132,'sonrulo'); 
bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1); GB=bpy.context.object; bpy.ops.object.shade_smooth(); GB.data.materials.append(ALT); GB.scale=(26*k,14*k,26*k); GB.location=P(0,0,62)
# ---- 2027 altin
fo=bpy.data.fonts.load('/dev/shm/d12/BGW.ttf'); tx=bpy.data.curves.new('t','FONT'); tx.body='2027'; tx.font=fo; tx.size=168*k; tx.extrude=13*k; tx.bevel_depth=3.2*k; tx.bevel_resolution=3; tx.align_x='CENTER'; tx.align_y='CENTER'; YIL=bpy.data.objects.new('yil',tx); C.link(YIL); tx.materials.append(mal('yil',(.96,.56,.14),.16,1.))
SAY=[]
for c_ in '321': t_=tx.copy(); t_.body=c_; t_.size=262*k; o=bpy.data.objects.new('say',t_); C.link(o); SAY.append(o)
# ---- konfeti
KM=[mal('kf%d'%i,c,r,m) for i,(c,r,m) in enumerate([((1,.62,.18),.22,1.),((1,.62,.18),.22,1.),((.75,.01,.02),.28,.4),((.95,.88,.74),.3,.3)])]; KMe=[]
for m in KM:
    V=[(x,.35*(x*x),z) for x in np.linspace(-1,1,6) for z in(-.55,.55)]; F=[(2*i,2*i+2,2*i+3,2*i+1) for i in range(5)]; KMe.append(ag('kf',V,F,m))
KF=[]
def patla(t0,n,x,y,d,v0,v1,up=0,om=3.4):
    for _ in range(n):
        a=R.uniform(0,2*pi); el=R.uniform(-.2,1.2); v=R.uniform(v0,v1); w=np.array([math.cos(a)*math.cos(el),math.sin(a)*math.cos(el)-up,.55*math.sin(el)])*v; o=obj('kf',KMe[int(R.integers(0,4))]); KF.append((o,t0+R.uniform(0,.06),np.array([x,y,d],float),w,R.normal(0,7,3),R.uniform(0,6,3),R.uniform(6,13),om*R.uniform(.7,1.1)))
for i in range(1,12): c=kon(i); n_=len(KF); patla(VAR[i]-.08,30,*c,6,500,1300,.12,1.15); [q_[3].__setitem__(2,20.) for q_ in KF[n_:]]
patla(BOM,560,0,0,60,500,3300,.35,3.6); n_=len(KF); patla(KUR,130,0,0,60,700,2500,.3,2.4); patla(SON,130,0,0,60,900,2600,.35,3.1); [q_[3].__setitem__(2,q_[3][2]*.12) for q_ in KF[n_:]]
YAG=[(obj('kf',KMe[int(R.integers(0,4))]),R.uniform(-600,600),R.uniform(0,1),R.uniform(25,120),R.uniform(90,170),R.uniform(4,9),R.normal(0,3,3),R.uniform(0,6.3)) for _ in range(110)]   # gece yarisindan sonra yavas yagan
# ---- isik
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; bg=N['Background']; ev=N.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load(SC+'agac/d/oda.hdr'); hs=N.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.45; L.new(ev.outputs[0],hs.inputs['Color']); L.new(hs.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.62
def al(e,c,r,p,h): l=lam('AREA',e,c,r); l.location=p; l.rotation_euler=(Vector(h)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return l
al(5.6,(1,.90,.76),.42,(-.50,-.80,.62),(0,0,0)); al(1.7,(1,.82,.62),.5,(.6,-.7,-.1),(0,0,0)); al(1.0,(1,.95,.88),.6,(0,-1.0,-.55),(0,0,-.05))
# ---- kamera
cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); C.link(co); s.camera=co; co.rotation_mode='QUATERNION'; cd.sensor_fit='HORIZONTAL'; cd.sensor_width=36; cd.lens=52; cd.clip_start=.01; cd.dof.use_dof=True; cd.dof.aperture_fstop=5.6
UZ=52/36*.409     # zoom 1 icin uzaklik
def pyon(i): a=30*i-90; return a if i<=6 else a+180     # paket yazisinin acisi (derece, saat yonu +)
def kr(i): a=pyon(i); a=(a+180)%360-180; return a*.62   # kamera donusu: yazi en fazla ~34 derece egik
# t, hedef x, y, zoom, roll, yatis(yaw), egim(pitch)
CK=[(1.13,-20,-60,1.75,-10,-14,16),(2.1,0,-60,1.75,-4,-16,18)]
for i in range(1,12):
    c=kon(i)*.93; g=1 if i%2 else -1; CK+=[(VAR[i]-.10,*c,2.3,kr(i),13*g,15),(VAR[i]+.42,*(c*1.01),2.42,kr(i)*.96,7*g,9)]
CK+=[(15.75,0,-50,.80,0,0,0),(BOM-.05,0,-40,.88,0,0,0),(BOM+.35,0,-50,.79,0,0,0),(UC,0,-50,.82,0,0,0),(KUR-.05,0,-40,.95,0,0,0),(KUR+.3,0,-50,.80,0,0,0),(SUR,0,-50,.83,0,0,0)]
def kam(t):
    for a,b in zip(CK,CK[1:]):
        if t<=b[0]: u=sm((t-a[0])/(b[0]-a[0])); v=[a[j]+(b[j]-a[j])*u for j in range(1,7)]; break
    else: v=list(CK[-1][1:])
    if t<CK[0][0]: v=list(CK[0][1:])
    h=0
    for z in VAR[1:12]:
        if t>z: h+=3*math.exp(-(t-z)*11)
    for z,g in((BOM,15),(KUR,7),(SON,7)):
        if t>z: h+=g*math.exp(-(t-z)*5)
    v[0]+=h*math.sin(t*71)/v[2]; v[1]+=h*math.cos(t*57)/v[2]; return v
def saat(t):
    if t<T1-.42: n=math.floor(t/.42); return -14+2.2*n+2.2*zip_((t/.42-n)/.4,2.2)
    a=-3.
    for i in range(1,12):
        z=VUR[i]; o=a; h=30*i
        if t<z-.42: return o+.7*math.sin(t*3)
        if t<z: return o+(h-o)*zip_((t-z+.42)/.42,1.)
        a=h
    for j,z in enumerate(GER):
        if t>z: a=330+7*(j+zip_((t-z)/.25,2.2))
    if t>BOM-.12: a=351+5*zip_((t-BOM+.12)/.2,1.5)
    return a
from mathutils import Quaternion as Qt
qx=lambda a:Qt((1,0,0),a); qy=lambda a:Qt((0,1,0),a); qz=lambda a:Qt((0,0,1),a)
YALNIZ=[False]
def goster(o,v):
    if not v: o.location=(0,3,0); o.scale=(.0001,)*3
    return v
def kare(t):
    if t<1.13: t2=19.86+t if t<.70 else 22.0+(min(t,1.05)-.70)/.35*.95; (kare_(t2) if t<1.0 else kare_(1.14)); return
    kare_(t)
def kare_(t):
    x,y,zo,ro,ya,eg=kam(t); d=UZ/zo; M=qy(math.radians(ro)); f=M@qz(math.radians(ya))@qx(math.radians(-eg)); hd=P(x,y,18); KM_=(hd+f@Vector((0,-d,0)),f@qx(pi/2),d,4.5+4.5*sm((1.9-zo)/.8))
    if MOD=='film' and not YALNIZ[0]: pass
    else: co.location,co.rotation_quaternion,cd.dof.focus_distance,cd.dof.aperture_fstop=KM_
    if YALNIZ[0]: return
    kay=sm((t-KUR+.25)/.5)   # kadran kapanista geride kalir
    for i in range(1,13):
        o=PAK[i]; a=math.radians(pyon(i)) if i<12 else math.radians(-90); p=kon(i); u=(t-VUR[i]-.02)/(.52 if i<12 else .4); e=zip_(u,1.2); kal=math.sin(pi*np.clip(u,0,1)); fi=pi*(1-e); dd=16+150*kal; sc=1+.05*kal
        # once arka yuz (bos paket), vurusta doner
        if t>UC:
            z=min((t-UC)/(KUR-UC),1.); g=z**2.2; aa=math.radians(30*i)+g*7.5; rr=RK*(1+.08*math.sin(pi*min(z*2.2,1))-z**2.6); p=np.array([rr*math.sin(aa),-rr*math.cos(aa)]); a+=g*7.5; dd=16+190*g+14*i*g; fi=g*2*pi*1.5; sc=1-.55*z**3
            if z>=1: goster(o,False); continue
        elif t>BOM: q_=t-BOM; p=p*(1+.05*math.exp(-q_*4)*math.sin(min(q_*9,3.14))); dd+=10*math.exp(-q_*3)*abs(math.sin(q_*8+i))
        o.location=P(*p,dd); o.scale=(sc,)*3; o.rotation_quaternion=qy(a)@qx(fi)
    z=np.clip((t-UC)/(KUR-UC),0,1); kk=1-z**4*.7; m=saat(t); ks=332+34*np.clip((m+3)/355,0,1)
    for o,aa,dd,L0 in((AK,ks,36,26),(YE,m,74,26)):
        if t>=KUR: goster(o,False); continue
        a=math.radians(aa+1100*z**2.4); u=np.array([math.sin(a),-math.cos(a)]); o.location=P(*(-u*L0*kk),dd-20); o.scale=(kk,)*3; o.rotation_euler=(0,a-pi/2,0)
    if t>=KUR: goster(GB,False)
    else: GB.location=P(0,0,74); GB.scale=(24*k*kk,16*k*kk,24*k*kk)
    if BOM<t<KUR-.02: e=zip_((t-BOM-.08)/.55,2.); YIL.location=P(0,112-30*(1-e)-112*z**2,48+90*z); YIL.scale=(max(.001,e)*kk*(1-z**6),)*3; YIL.rotation_euler=(pi/2,0,(1-e)*-1.4+.10*math.sin((t-BOM)*2.2)+z**2*9)
    else: goster(YIL,False)
    for o,z_ in zip(SAY,GER):
        q_=t-z_
        if not 0<q_<1.12: goster(o,False); continue
        e=zip_(q_/.35,2.2); f_=1-sm((q_-.92)/.2); o.location=P(0,112,60+60*(1-f_)); o.scale=(max(.001,e*f_),)*3; o.rotation_euler=(pi/2,0,(1-e)*-1.2+.08*math.sin(q_*3))
    # dev paket
    V=[KUR,23.57,24.16,DON,SON]; n=0; te=0.
    for i in range(1,5):
        u=(t-(V[i]-.40))/.46
        if u>0:
            e=sm(u); te=pi*e; n=i-1
            if e>=.5: te-=pi; n=i
    for i,o in enumerate(DEV):
        if t<KUR-.02 or i!=n: goster(o,False); continue
        e=zip_((t-KUR+.02)/.42,1.6); S_=.25+.75*e
        for z_,g in((DON,.05),(SON,.07)):
            if t>z_: S_*=1+g*math.exp(-(t-z_)*5)*math.cos((t-z_)*13)
        o.location=P(0,10+4*math.sin(t*1.9),170); o.scale=(S_*1.0,)*3; o.rotation_quaternion=qy(.014*math.sin(t*1.3))@qz(te+.10*math.sin((t-KUR)*1.5))@qx(.10)
    if t>SON-.75: e=zip_((t-SON+.75)/.75,1.); o=SR; o.scale=(1,1,1); o.location=P(-320-1000*(1-e),352+3*math.sin(t*1.6),150); o.rotation_euler=((1-e)*9,0,0)
    else: goster(SR,False)
    for o,t0,p0,v,wr,ph,b_,om in KF:
        q_=t-t0
        if not 0<q_<om: goster(o,False); continue
        dr=2.4; e=(1-math.exp(-dr*q_))/dr; pz=p0+v*e; pz[1]+=170*q_**2*(1 if q_<1 else (2*q_-1)/q_**2); o.location=P(*pz); o.scale=(b_*k*min(1,(om-q_)/.3),)*3; o.rotation_euler=tuple(ph+wr*q_)
    for o,x0,f0,d0,h_,b_,wr,ph in YAG:
        q_=t-BOM-.7
        if q_<0: goster(o,False); continue
        yy=-1150+(f0*1300-1300)+h_*1.6*q_*1.5
        if yy>1200: goster(o,False); continue
        o.location=P(x0+26*math.sin(q_*1.7+ph),yy,d0); o.scale=(b_*k,)*3; o.rotation_euler=tuple(ph+wr*q_*.7)
    gu=1+.35*math.exp(-min([t-z for z in VAR[1:] if t>=z] or [9])*3)
    for i,o in enumerate(LED): g=gu*(.75+.35*math.sin(t*2.4+i*2.1)); o.color=(g,g,g,1)
cy.max_bounces=4; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transparent_max_bounces=8; cy.adaptive_threshold=.06; s.render.threads=2 if MOD=='dene' else int(__import__('os').environ.get('IP','2'))
s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGB'; s.render.image_settings.compression=30
import os,time
if MOD=='film':   # KL_ = bas:son:adim ; kamera once tum kareler icin anahtarlanir (hareket bulanikligi yalniz kamera)
    a,b_,ad=[int(v) for v in KL_.split(':')]; s.render.fps=FPS; s.render.use_motion_blur=True; s.render.motion_blur_shutter=.42; s.render.motion_blur_position='CENTER'; YALNIZ[0]=True; onc=None
    for f in range(max(0,a-1),min(870,b_)+2):
        kare(f/FPS); q_=co.rotation_quaternion.copy(); q_=-q_ if onc and q_.dot(onc)<0 else q_; onc=q_; co.rotation_quaternion=q_
        for h,o in(('location',co),('rotation_quaternion',co),('focus_distance',cd.dof),('aperture_fstop',cd.dof)): o.keyframe_insert(h,frame=f)
    YALNIZ[0]=False
    for f in range(a,b_,ad):
        yol=f'{CKT}/{f:04d}.png'
        if os.path.exists(yol): continue
        open(yol,'w').close(); t0=time.time(); s.frame_set(f); kare(f/FPS); s.render.use_motion_blur=not(f/FPS<1.25); s.render.filepath=yol; bpy.ops.render.render(write_still=True); print('SURE',f,round(time.time()-t0,1),flush=True)
    sys.exit()

kare(20.9)
for o in PAK[1:]+[AK,YE,GB]: goster(o,False)
for c in AK.children_recursive+YE.children_recursive: c.hide_render=True
for o,t0,p0,v,wr,ph,b_,om in KF: goster(o,False)
r_=np.random.default_rng(8); 
for q_ in KF[330:560]:
    o=q_[0]; x=r_.uniform(-520,520); y=r_.uniform(-760,560); d_=r_.uniform(5,60)
    if abs(x)<440 and -400<y<420: d_=-8
    o.location=P(x,y,d_); o.scale=(r_.uniform(6,12)*k,)*3; o.rotation_euler=tuple(r_.uniform(0,6,3))
YIL.location=P(0,-70,70); YIL.scale=(2.15,)*3; [setattr(n.inputs['Roughness'],'default_value',.30) or setattr(n.inputs['Emission Color'],'default_value',(1,.55,.14,1)) or setattr(n.inputs['Emission Strength'],'default_value',.16) for n in [YIL.data.materials[0].node_tree.nodes['Principled BSDF']]]; YIL.rotation_euler=(pi/2-.05,0,-.06)
o=obj('hl',paketag('hlab','b1',790*k)); o.rotation_mode='QUATERNION'; o.location=P(0,215,70); o.rotation_quaternion=qy(-.05)@qz(.05)@qx(.08)
f=fiyonk(2.7); f.data.materials[0]=mal('fyk',(.30,.003,.008),.5,0,.15,sheen=.3); f.location=P(0,-742,85); f.rotation_euler=(.05,.05,0)
hd=P(0,40,0); f_=qz(math.radians(-5))@qx(math.radians(-3)); d=UZ/.80; co.location=hd+f_@Vector((0,-d,0)); co.rotation_quaternion=f_@qx(pi/2); cd.dof.focus_distance=d-.02; cd.dof.aperture_fstop=9
s.render.filepath=CKT; bpy.ops.render.render(write_still=True)
