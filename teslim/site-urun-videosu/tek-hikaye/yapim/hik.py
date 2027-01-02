import bpy,numpy as np,math,sys,json,cv2
from mathutils import Vector
OUT,SMP,PCT,KARE=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];D='/tmp/claude-0/s/063606834060/scratchpad/sitev/is/'
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
src=open(D+'std.py').read();exec(src[src.index('def nod('):src.index('# ---- havlu malzemesi')])
S=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))
# ---------- kumas: ince, isik geciren, delikli
def kumas():
    m,N,L,b=nod('kumas');t=im(N,'hk_r.png');d=im(N,'hk_d.png','Non-Color');h=im(N,'hk_h.png','Non-Color')
    b.inputs['Roughness'].default_value=.8;b.inputs['Specular IOR Level'].default_value=.25;b.inputs['Sheen Weight'].default_value=.25;b.inputs['Sheen Roughness'].default_value=.6
    bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0007;bu.inputs['Strength'].default_value=.9;L.new(h.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);pa=N.new('ShaderNodeBrightContrast');pa.inputs[1].default_value=.055;L.new(t.outputs[0],pa.inputs[0]);L.new(pa.outputs[0],b.inputs['Base Color'])
    tr=N.new('ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=(.95,.95,.94,1);L.new(bu.outputs[0],tr.inputs['Normal'])
    m1=N.new('ShaderNodeMixShader');m1.inputs[0].default_value=.22;L.new(b.outputs[0],m1.inputs[1]);L.new(tr.outputs[0],m1.inputs[2])
    sf=N.new('ShaderNodeBsdfTransparent');m2=N.new('ShaderNodeMixShader');L.new(m1.outputs[0],m2.inputs[1]);L.new(sf.outputs[0],m2.inputs[2])
    # delik + kenar tuylenmesi
    uv=N.new('ShaderNodeUVMap');no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=260;no.inputs['Detail'].default_value=3;L.new(uv.outputs[0],no.inputs['Vector'])
    sep=N.new('ShaderNodeSeparateXYZ');L.new(uv.outputs[0],sep.inputs[0])
    def mat(op,a,c=None):
        q=N.new('ShaderNodeMath');q.operation=op
        for i,v in enumerate((a,c)):
            if v is None:continue
            if isinstance(v,(int,float)):q.inputs[i].default_value=v
            else:L.new(v,q.inputs[i])
        return q.outputs[0]
    ku=mat('SUBTRACT',.5,mat('ABSOLUTE',mat('SUBTRACT',sep.outputs[0],.5)));kv_=mat('SUBTRACT',.5,mat('ABSOLUTE',mat('SUBTRACT',sep.outputs[1],.5)))
    ken=mat('MINIMUM',ku,kv_);tuy=mat('LESS_THAN',ken,mat('MULTIPLY',mat('SUBTRACT',no.outputs[0],.3),.006))
    al=mat('MAXIMUM',mat('ADD',mat('MULTIPLY',d.outputs[0],.42),.012),tuy);L.new(al,m2.inputs[0]);L.new(m2.outputs[0],N['Material Output'].inputs[0]);return m
KM=kumas();nu,nv=560,660;BU,BV=.25,.30            # u: sarilma yonu (25), v: kat yonu (30)
U,V=np.meshgrid(np.linspace(0,BU,nu),np.linspace(-BV/2,BV/2,nv));P3=BV/6;Kt=.0007
def dalga():
    Z=np.zeros_like(U);r=np.random.default_rng(4)
    for k in (-1,0,1):                       # sarilmanin biraktigi izler: her katta ayri faz
        w=S((V-(k*.1-.052))/.006)*S(((k*.1+.052)-V)/.006) if k==0 else (S((V-k*.05)*k/.006) if k else 0)
        w=S((k*V-.049)/.005) if k else S((.051-np.abs(V))/.005)
        x=U+.006*np.sin(38*V+1.3*k)+.004*np.sin(90*V+k)+.05*k*V
        z=0
        for i,c in enumerate(np.cumsum(.014+.0019*np.arange(11))-.004):
            c_=c+r.normal()*.003;ac=r.uniform(-.25,.25);t=(x-c_-ac*(V-k*.1))/(.0038+.0003*i);gu=r.uniform(.25,1)*S((r.uniform(.3,1)+.5*np.sin(60*V+r.uniform(0,6))))
            z=z+gu*np.exp(-np.abs(t)**1.5)
        Z+=w*z*.0027
    d=np.abs(np.abs(V)-.05);Z+=.0026*(1-np.exp(-d/.010))                  # kat izi: kumas katta yere deger
    gu=lambda a,b,se:cv2.resize(np.random.default_rng(se).normal(size=(b,a)).astype('f4'),(nu,nv),interpolation=cv2.INTER_CUBIC)
    Z+=np.maximum(gu(7,8,2),-.4)*.0013+gu(30,34,5)*.00022+gu(80,95,6)*.00007
    Z+=.011*np.clip((U-.222)/.028,0,1)**2*(.7+.3*np.sin(22*V+1))+.005*np.clip((.012-U)/.012,0,1)**2*(.5+.5*np.sin(31*V))   # uclar hafif kalkik
    return Z,gu
ZS,gu=dalga()
def havlu(a,b1,b2,c,R0=.0035,TAK=.0016):
    """a: rulo acilmasi, b1/b2: ust/alt katin yana acilmasi, c: oturma"""
    u=U[0];duz=.002+(BU-.002)*a;sar=BU-duz;Rd=math.sqrt(R0*R0+TAK*sar/math.pi) if sar>1e-5 else 0
    yy=u.copy();zz=np.zeros(nu);n1=np.zeros(nu);n2=np.ones(nu);ang=0;prev=duz
    for i in range(nu):
        if u[i]>duz and Rd:
            r=math.sqrt(R0*R0+TAK*(BU-u[i])/math.pi);ang+=(u[i]-prev)/r;prev=u[i];yy[i]=duz+r*math.sin(ang);zz[i]=Rd-r*math.cos(ang);n1[i]=-math.sin(ang);n2[i]=math.cos(ang)
    X=V.copy();T=np.zeros_like(V);dv=BV/(nv-1);AC=np.ones_like(V)
    for yon,b,lay in((1,b1,2),(-1,b2,1)):
        idx=np.where(yon*V[:,0]>P3)[0];idx=idx if yon>0 else idx[::-1]
        w=(np.arange(len(idx))+1)/len(idx);th=math.pi*(1-S((b*2.1-.9*(1-w)[:,None]-.2*(U[idx]/BU)*np.sin(math.pi*min(b,1)))/1.0))
        X[idx]=yon*(P3+np.cumsum(np.cos(th),0)*dv);do=(1-np.cos(th))/2;T[idx]=np.cumsum(np.sin(th),0)*dv+Kt*lay*do*np.minimum(1,np.arange(len(idx))[:,None]/5);AC[idx]=1-do
    k=S((duz-U)/.05) if sar>1e-5 else 1;Zk=ZS*(k*(.35+.65*c))*np.where(AC>.5,1,.5)
    # rulo silindiri de canli: hafif ezik ve gevsek sarim
    P=np.zeros((nv,nu,3));P[...,0]=X+gu(4,9,7)*.0008+gu(18,3,9)*.00025+(1-k)*gu(26,2,12)*.0012;P[...,1]=-(yy[None]+n1[None]*T)+gu(7,3,8)*.0008;P[...,2]=zz[None]+n2[None]*T+Zk+.0013+(1-k)*gu(10,14,13)*.0004
    return P
# ---------- paket: gercek paketin dokusu, olculmus hatti; acilinca sag agzi kesilir
def paket(acik=0,dolu=1.,KA=.0165):
    g=json.load(open(D+'pk/govde.json'));n=len(g);ny=60;W=.170;H=W*734/2048;ust=np.array([a['ust'] for a in g]);alt=np.array([a['alt'] for a in g]);x=np.linspace(0,1,n);z=np.array([a['z'] for a in g]);ks=.875
    if acik:z=np.maximum(z,S((x-.5)/.2))
    if acik:
        t_=S((x-.60)/.12);ust=ust*(1-t_)+np.interp(.60,x,ust)*t_;alt=alt*(1-t_)+np.interp(.60,x,alt)*t_
    os=[]
    for yon,tex in((1,'pk/on_logo2.png'),(-1,'pk/arka_bos.jpg')):
        m,N,L,b=nod('p');t=im(N,tex);ga=N.new('ShaderNodeGamma');ga.inputs[1].default_value=.85;L.new(t.outputs[0],ga.inputs[0]);L.new(ga.outputs[0],b.inputs['Base Color']);al=im(N,'pk/alfa.png','Non-Color');b.inputs['Roughness'].default_value=.3;b.inputs['Coat Weight'].default_value=.35;b.inputs['Coat Roughness'].default_value=.12
        if yon>0:tn=im(N,'pk/on_normal.jpg','Non-Color');nm=N.new('ShaderNodeNormalMap');nm.inputs[0].default_value=.9;L.new(tn.outputs[0],nm.inputs[1]);L.new(nm.outputs[0],b.inputs['Normal'])
        if acik:
            uv=N.new('ShaderNodeUVMap');sp=N.new('ShaderNodeSeparateXYZ');L.new(uv.outputs[0],sp.inputs[0]);no=N.new('ShaderNodeTexNoise');no.noise_dimensions='1D';no.inputs['Scale'].default_value=3.2;no.inputs['Detail'].default_value=4;L.new(sp.outputs[1],no.inputs['W'])
            q=N.new('ShaderNodeMath');q.operation='MULTIPLY_ADD';q.inputs[1].default_value=.022;q.inputs[2].default_value=ks-.030+(0 if yon>0 else .010);L.new(no.outputs[0],q.inputs[0]);lt=N.new('ShaderNodeMath');lt.operation='LESS_THAN';L.new(sp.outputs[0],lt.inputs[0]);L.new(q.outputs[0],lt.inputs[1]);mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';L.new(lt.outputs[0],mu.inputs[0]);L.new(al.outputs[0],mu.inputs[1]);L.new(mu.outputs[0],b.inputs['Alpha'])
        else:L.new(al.outputs[0],b.inputs['Alpha'])
        v=np.linspace(0,1,ny);P=np.zeros((ny,n,3));UV=np.zeros((ny,n,2));kal=KA*(dolu if not acik else dolu+(1.0-dolu)*S((x-.62)/.25)*.75)
        for i,vv in enumerate(v):
            y=ust+(alt-ust)*vv;k=np.sqrt(np.clip(1-abs(2*vv-1)**2.5,0,1));P[i,:,0]=(x-.5)*W;P[i,:,1]=(.5-y)*H*(1-(.06*S((x-.7)/.18) if acik else 0));P[i,:,2]=(KA/2*z*k*(kal/KA)*(1.0) if yon>0 else -KA/2*z*k*(kal/KA))+yon*.0002;UV[i,:,0]=x;UV[i,:,1]=1-y
        o=izgara('paket',P,UV,m);os.append(o)
    alt_=min(v.co.z for v in os[1].data.vertices);os[1].parent=os[0];return os[0],-alt_
# ---------- ortam
def masa():
    m,N,L,b=nod('masa');tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(3.1,3.1,3.1);mp.inputs['Rotation'].default_value=(0,0,math.radians(4));L.new(tc.outputs['Object'],mp.inputs[0]);t=im(N,'mese.jpg',rep=True);L.new(mp.outputs[0],t.inputs[0]);hs=N.new('ShaderNodeHueSaturation');hs.inputs['Value'].default_value=1.12;hs.inputs['Saturation'].default_value=1.3;L.new(t.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.42;b.inputs['Specular IOR Level'].default_value=.35
    bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0003;bu.inputs['Strength'].default_value=.5;L.new(t.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=4);bpy.context.object.data.materials.append(m)
masa()
su=bpy.data.lights.new('s','SUN');su.energy=4.3;su.angle=math.radians(3.2);su.color=(1,.93,.84);so=bpy.data.objects.new('s',su);s.collection.objects.link(so);so.rotation_euler=Vector((.70,-.50,-.60)).to_track_quat('-Z','Y').to_euler()
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(D+'comfy_cafe.hdr');tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,2.2);L.new(tc.outputs['Generated'],mp.inputs[0]);L.new(mp.outputs[0],e.inputs[0]);hs=N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.35;L.new(e.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=.85
r=np.random.default_rng(8);gv=[];gf=[]
su_y=Vector((.70,-.50,-.60)).normalized()
for dal in range(0):
    b0=Vector((r.uniform(-.30,.26),r.uniform(.12,.26),0));yn=r.uniform(-.6,.5)
    for i in range(9):
        k=b0+Vector((math.cos(yn),math.sin(yn),0))*i*.021;ac=yn+(1 if i%2 else -1)*.9;u_=Vector((math.cos(ac),math.sin(ac),0));v_=Vector((-u_.y,u_.x,0));bo=r.uniform(.036,.052);ge=bo*.19
        n0=len(gv)
        for t in np.linspace(0,1,9):
            g_=ge*math.sin(math.pi*t**.8);gv+= [tuple(k+u_*bo*t+v_*g_-su_y*.30),tuple(k+u_*bo*t-v_*g_-su_y*.30)]
        gf+=[(n0+2*j,n0+2*j+1,n0+2*j+3,n0+2*j+2) for j in range(8)]
me=bpy.data.meshes.new('y');me.from_pydata(gv,[],gf);yo=bpy.data.objects.new('y',me);s.collection.objects.link(yo);yo.visible_camera=False;yo.visible_glossy=False;yo.visible_diffuse=False
# ---------- kareler
A=math.radians(-14);PK=Vector((-.085,.085,0));yon=Vector((math.cos(A),math.sin(A),0))
def hv(a,b1,b2,c,x,y,rz,z=0):
    o=izgara('havlu',havlu(a,b1,b2,c),np.stack([U/BU,V/BV+.5],-1),KM);o.location=(x,y,z);o.rotation_euler=(0,0,rz);return o
if KARE=='1':
    p,h=paket(0,1.,.0185);p.location=PK+Vector((.07,-.05,h));p.rotation_euler=(0,0,A*.6)
if KARE=='2':
    p,h=paket(1,1.,.0280);p.location=PK+Vector((0,0,h));p.rotation_euler=(0,0,A);q=PK+yon*.082;hv(0,0,0,0,q.x,q.y,A,.0008)
if KARE=='3':
    p,h=paket(1,.35,.0165);p.location=PK+Vector((-.02,.01,h));p.rotation_euler=(0,0,A);hv(.62,0,0,0,.085,.075,math.radians(-4))
if KARE=='4':
    p,h=paket(1,.35,.0165);p.location=PK+Vector((-.036,.052,h));p.rotation_euler=(0,0,A);hv(1,1,1,1,.055,.075,math.radians(-5))
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.sensor_width=36
EN_,tx,ty={'1':(.29,.0,.045),'2':(.345,-.005,.05),'3':(.42,.012,.005),'4':(.465,.018,-.010)}[KARE];el=math.radians(46);d=1.0;T=Vector((tx,ty,0));co.location=T+Vector((.06,-d*math.cos(el),d*math.sin(el)));co.rotation_euler=(T-co.location).to_track_quat('-Z','Y').to_euler();c.lens=36*d/EN_
c.dof.use_dof=True;c.dof.focus_distance=(co.location-T).length;c.dof.aperture_fstop=5.6
s.render.engine='CYCLES';s.cycles.samples=SMP;s.cycles.use_denoising=True;s.cycles.transparent_max_bounces=24;s.render.threads_mode='FIXED';s.render.threads=4
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1600,1200,PCT
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.62
s.render.filepath=OUT;bpy.ops.render.render(write_still=True)
