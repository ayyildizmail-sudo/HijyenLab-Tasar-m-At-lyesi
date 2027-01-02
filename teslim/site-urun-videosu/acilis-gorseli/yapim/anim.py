import bpy,numpy as np,math,sys,json,cv2
from mathutils import Vector
OUT,SMP,PCT,MOD=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];D='/tmp/claude-0/s/063606834060/scratchpad/sitev/is/'
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
def nod(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;return m,N,L,N['Principled BSDF']
def im(N,f,cs='sRGB',rep=False):
    t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(D+f,check_existing=True);t.image.colorspace_settings.name=cs;t.extension='REPEAT' if rep else 'EXTEND';t.interpolation='Cubic';return t
def izgara(n,P,UV,m):
    h,w=P.shape[:2];i=np.arange(h*w).reshape(h,w);f=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
    me=bpy.data.meshes.new(n);me.from_pydata(P.reshape(-1,3).tolist(),[],f.tolist());uv=me.uv_layers.new();li=np.empty(len(me.loops),'i4');me.loops.foreach_get('vertex_index',li);uv.data.foreach_set('uv',UV.reshape(-1,2)[li].ravel().astype('f4'));me.materials.append(m);o=bpy.data.objects.new(n,me);s.collection.objects.link(o)
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));return o
def gur(nx,ny,sx,sy,seed):return cv2.resize(np.random.default_rng(seed).normal(size=(sy,sx)).astype('f4'),(nx,ny),interpolation=cv2.INTER_CUBIC)
# ---- havlu malzemesi (gercek fotograf)
def havlum(ad,kuvvet=1.):
    m,N,L,b=nod(ad);t=im(N,'hv_renk.png');hs=N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.3;hs.inputs['Value'].default_value=1.0;L.new(t.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.92;b.inputs['Specular IOR Level'].default_value=.2;b.inputs['Subsurface Weight'].default_value=.35;b.inputs['Subsurface Scale'].default_value=.003;b.inputs['Subsurface Radius'].default_value=(1,.97,.93);b.inputs['Sheen Weight'].default_value=.15
    th=im(N,'hv_h.png','Non-Color');bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0008*kuvvet;bu.inputs['Strength'].default_value=1.;L.new(th.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);return m
def rulo(ad,en,boy,duz,uv,seed=1,dal=.0035,R0=.0032,kal=.0014,tak=.0022):
    """en: havlu eni (x), boy: toplam, duz: acik kalan kisim; gerisi sarili. uv=(u0,u1,v0,v1)"""
    nx,ny=300,900;q=np.linspace(0,boy,ny);sar=boy-duz
    # sarili kisim: disaridan ice spiral
    Rd=math.sqrt(R0*R0+tak*sar/math.pi) if sar>0 else 0
    Y=np.zeros(ny);Z=np.zeros(ny);a=0;th=-math.pi/2
    yy=np.minimum(q,duz);Y[:]=yy
    ys,zs=duz,Rd;ang=0;prev=duz
    for i in range(ny):
        if q[i]>duz:
            kalan=boy-q[i];r=math.sqrt(R0*R0+tak*max(kalan,0)/math.pi);ang+=(q[i]-prev)/max(r,1e-4);prev=q[i]
            Y[i]=duz+r*math.sin(ang);Z[i]=Rd-r*math.cos(ang)
    X=np.linspace(-en/2,en/2,nx);P=np.zeros((ny,nx,3));P[...,0]=X;P[...,1]=Y[:,None];P[...,2]=Z[:,None]
    f=np.clip((duz-q)/.045,0,1)[:,None];f=f*f*(3-2*f)
    w=gur(nx,ny,4,5,seed)*.75+gur(nx,ny,6,4,seed+1)*.35;P[...,2]+=np.maximum(w+.35,-.05)*dal*f
    P[...,2]+=.0008
    # kenar: hafif duzensiz
    P[...,0]+=gur(nx,ny,2,26,seed+3)*.00025+gur(nx,ny,2,5,seed+5)*.0011
    P[...,1]+=(gur(nx,ny,12,2,seed+7)*.0012)*f
    # sarilmis uclar: katlar hafif kaymis
    k=(1-f)*gur(nx,ny,2,14,seed+9)*.0011;P[...,0]+=k
    U,V=np.meshgrid(np.linspace(uv[0],uv[1],nx),np.linspace(uv[3],uv[2],ny));o=izgara(ad,P,np.stack([U,V],-1),HM)
    so=o.modifiers.new('k','SOLIDIFY');so.thickness=kal;so.offset=1;o['Rd']=Rd;return o
HM=havlum('havlu')
def acik(en=.25,boy=.30,kal=.0012):
    nx,ny=420,500;X,Y=np.meshgrid(np.linspace(-.5,.5,nx),np.linspace(-.5,.5,ny));P=np.zeros((ny,nx,3))
    # az sayida genis, yumusak kivrim + ikiye katlanmadan kalan cok hafif iz
    def kv(aci,yer,gen,yuk,u0,u1):
        c,s_=math.cos(aci),math.sin(aci);t=X*c+Y*s_-yer+.03*np.sin(5*(-X*s_+Y*c)+aci);u=-X*s_+Y*c;z=np.clip((u-u0)/.25,0,1)*np.clip((u1-u)/.25,0,1);z=z*z*(3-2*z);return yuk*np.exp(-(t/gen)**2)*z
    Z=kv(.55,-.20,.060,.0125,-.9,.35)+kv(.35,.10,.075,.0105,-.30,.9)+kv(.80,.36,.055,.0115,-.7,.45)+kv(-.5,-.36,.06,.008,-.2,.9)+.0018*np.exp(-(X/.012)**2)+np.maximum(gur(nx,ny,5,5,3),-.3)*.0016
    P[...,0]=X*en+gur(nx,ny,2,6,5)*.0009-.06*Z;P[...,1]=Y*boy+gur(nx,ny,6,2,6)*.0009;P[...,2]=Z+.0008+.005*np.clip((X+Y-.80)/.2,0,1)**2
    o=izgara('r2',P,np.stack([.04+(X+.5)*.92,.04+(Y+.5)*.92],-1),HM);so=o.modifiers.new('k','SOLIDIFY');so.thickness=kal;so.offset=1;return o
# ---- paket (gercek fotograf dokusu + olculmus siluet)
def paket():
    g=json.load(open(D+'pk/govde.json'));n=len(g);ny=60;W=.170;H=W*734/2048;KA=.0155
    ust=np.array([a['ust'] for a in g]);alt=np.array([a['alt'] for a in g]);z=np.array([a['z'] for a in g]);x=np.linspace(0,1,n);os=[]
    for yon,tex,nr in((1,'pk/on_logo.png','pk/on_normal.jpg'),(-1,'pk/arka_bos.jpg',None)):
        m,N,L,b=nod('p');t=im(N,tex);ga=N.new('ShaderNodeGamma');ga.inputs[1].default_value=.80;L.new(t.outputs[0],ga.inputs[0]);L.new(ga.outputs[0],b.inputs['Base Color']);al=im(N,'pk/alfa.png','Non-Color');L.new(al.outputs[0],b.inputs['Alpha']);b.inputs['Roughness'].default_value=.34;b.inputs['Coat Weight'].default_value=.16;b.inputs['Specular IOR Level'].default_value=.38;b.inputs['Coat Roughness'].default_value=.18
        if nr:
            ml=im(N,'pk/lm.png','Non-Color')
            for g_,kk in(('Coat Weight',.16),('Specular IOR Level',.38)):
                mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=kk;L.new(ml.outputs[0],mu.inputs[0]);L.new(mu.outputs[0],b.inputs[g_])
            tn=im(N,nr,'Non-Color');nm=N.new('ShaderNodeNormalMap');nm.inputs[0].default_value=.8;L.new(tn.outputs[0],nm.inputs[1]);L.new(nm.outputs[0],b.inputs['Normal'])
        v=np.linspace(0,1,ny);P=np.zeros((ny,n,3));UV=np.zeros((ny,n,2))
        for i,vv in enumerate(v):
            y=ust+(alt-ust)*vv;k=np.sqrt(np.clip(1-abs(2*vv-1)**2.5,0,1));P[i,:,0]=(x-.5)*W;P[i,:,1]=(.5-y)*H;P[i,:,2]=yon*(KA/2*z*k+.00035*np.clip(k*2,0,1));UV[i,:,0]=x;UV[i,:,1]=1-y
        os.append(izgara('paket',P,UV,m))
    os[1].parent=os[0];return os[0],KA
# ---- ahsap altlik
def altlik(x,y,R=.105,h=.018):
    m,N,L,b=nod('mese');tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(3.2,3.2,3.2);L.new(tc.outputs['Object'],mp.inputs[0]);t=im(N,'mese.jpg',rep=True);t.projection='BOX';t.projection_blend=.15;L.new(mp.outputs[0],t.inputs[0]);hs=N.new('ShaderNodeHueSaturation');hs.inputs['Value'].default_value=1.35;hs.inputs['Saturation'].default_value=1.15;L.new(t.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.5
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=R,depth=h,location=(x,y,h/2));o=bpy.context.object;bv=o.modifiers.new('b','BEVEL');bv.width=.0025;bv.segments=4;bv.limit_method='ANGLE';o.data.materials.append(m);bpy.ops.object.shade_smooth_by_angle(angle=.6);o.rotation_euler=(0,0,.35);return h
# ---- yerlesim
pk,KA=paket();pk.location=(-.238,-.02,KA/2);pk.rotation_euler=(0,0,math.radians(7))
h=altlik(-.036,.0,R=.088)
r1=rulo('r1',.128,.30,0,(.52,.90,.06,.94),seed=11);r1.location=(-.036,-.012,h);r1.rotation_euler=(0,0,math.radians(-9))
r2=acik();r2.location=(.196,.0,0);r2.rotation_euler=(0,0,math.radians(-4))
# zemin yalniz golge tutar: sayfanin rengine karisir
bpy.ops.mesh.primitive_plane_add(size=6);z=bpy.context.object;z.is_shadow_catcher=True
def alan(x,y,z,sx,sy,e,col):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size,l.size_y=sx,sy;l.energy=e;l.color=col;o=bpy.data.objects.new('a',l);s.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
alan(-.9,.75,.85,.55,.55,21,(1,.975,.94));alan(.9,-.6,1.2,1.2,1.2,7,(.93,.97,1))
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.995,.99,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.sensor_width=36
e=math.radians(50);d=1.9;T=Vector((.0,-.005,.0));co.location=T+Vector((0,-d*math.cos(e),d*math.sin(e)));co.rotation_euler=(T-co.location).to_track_quat('-Z','Y').to_euler();c.lens=36*d/.70
s.render.engine='CYCLES';s.cycles.samples=SMP;s.cycles.use_denoising=True;s.render.threads_mode='FIXED';s.render.threads=4;s.render.film_transparent=True
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=2000,880,PCT
s.view_settings.view_transform='Standard';s.view_settings.look='None';s.view_settings.exposure=-.05
if True:
    gr=['r2']
    for o in s.objects:
        if o.type=='MESH' and o!=z and not any(o.name.startswith(g_) for g_ in gr):o.hide_render=True
    r_=s.render;r_.use_border=True;r_.use_crop_to_border=True;r_.border_min_x,r_.border_max_x,r_.border_min_y,r_.border_max_y=.54,1,.04,1.0
s.render.image_settings.color_mode='RGBA';s.render.use_persistent_data=True
S=lambda t:(lambda q:q*q*q*(q*(6*q-15)+10))(np.clip(t,0,1))
EN,BOY=.25,.30;nx,ny=420,500
X,Y=np.meshgrid(np.linspace(-.5,.5,nx),np.linspace(-.5,.5,ny))
def kv(aci,yer,gen,yuk,u0,u1):
    c,s_=math.cos(aci),math.sin(aci);t=X*c+Y*s_-yer+.03*np.sin(5*(-X*s_+Y*c)+aci);u=-X*s_+Y*c;z=np.clip((u-u0)/.25,0,1)*np.clip((u1-u)/.25,0,1);z=z*z*(3-2*z);return yuk*np.exp(-(t/gen)**2)*z
KAT=.0018*np.exp(-(X/.012)**2)
Zs=kv(.55,-.20,.060,.0125,-.9,.35)+kv(.35,.10,.075,.0105,-.30,.9)+kv(.80,.36,.055,.0115,-.7,.45)+kv(-.5,-.36,.06,.008,-.2,.9)+np.maximum(gur(nx,ny,5,5,3),-.3)*.0016+.005*np.clip((X+Y-.80)/.2,0,1)**2
ex=gur(nx,ny,2,6,5)*.0009;ey=gur(nx,ny,6,2,6)*.0009
KL=.0011;R0=.0032;TAK=.0022
def sekil(a,b,c_):
    """a: rulonun acilmasi 0-1, b: yana acilma 0-1, c_: oturma 0-1"""
    q=(.5-Y[:,0])*BOY                      # ust kenardan uzaklik
    duz=.004+(BOY-.004)*a
    yol_y=np.zeros(ny);yol_z=np.zeros(ny);ny_=np.zeros(ny);nz_=np.ones(ny)
    sar=max(BOY-duz,0);Rd=math.sqrt(R0*R0+TAK*sar/math.pi)
    if sar<1e-5:Rd=0
    R=Rd*S(np.array(sar/.03)) if False else Rd
    ang=0;o=np.argsort(q);prev=duz
    for i in o:
        if q[i]<=duz or Rd==0:yol_y[i]=q[i]
        else:
            r=math.sqrt(R0*R0+TAK*max(BOY-q[i],0)/math.pi);ang+=(q[i]-prev)/r;prev=q[i]
            yol_y[i]=duz+r*math.sin(ang);yol_z[i]=Rd-r*math.cos(ang);ny_[i]=-math.sin(ang);nz_[i]=math.cos(ang)
    # son santimlerde rulo ucu yumusakca yatar
    k=S(np.array((a-.93)/.07));yol_z*=1-k;yol_y=yol_y*(1-k)+q*k;nz_=nz_*(1-k)+k;ny_=ny_*(1-k)
    # enine: sag yarim yerde, sol yarim ustune katli; serbest kenardan baslayip yuvarlanarak acilir
    hx=np.abs(X)*EN;sol=X<0
    u=hx/(EN/2);w=.9;gec=.22*(Y+.5)                      # alt taraf biraz geriden gelir
    th=math.pi*(1-S((b*(1+w+.22)-gec-w*(1-u))/1.0))
    d=EN/(nx-1);ic=np.where(sol,1,0)
    L=nx//2
    tx=np.zeros_like(X);tz=np.zeros_like(X);t_=th[:,:L][:,::-1]   # katlama cizgisinden disari
    cx=np.cumsum(np.cos(t_),1)*d-np.cos(t_)*d*.5;cz=np.cumsum(np.sin(t_),1)*d-np.sin(t_)*d*.5
    dolu=(1-np.cos(t_))/2                          # 1: katli
    tx[:,:L]=(-cx)[:,::-1];tz[:,:L]=(cz+KL*dolu*np.clip(np.arange(L)/6,0,1))[:,::-1];tx[:,L:]=X[:,L:]*EN
    # yer cekimi: ust kat havada hafif sarkar
    acik=np.ones_like(X);acik[:,:L]=((1+np.cos(t_))/2)[:,::-1]
    P=np.zeros((ny,nx,3))
    otur=np.where(sol,acik*c_,c_)
    duzl=np.clip((duz-q)/.06,0,1)[:,None];duzl=duzl*duzl*(3-2*duzl)
    sr=.0016*np.maximum(np.sin(9*Y+2.2*np.abs(X)*4+.6)*.6+np.sin(15*np.abs(X)-5*Y),-.2)*duzl*(1-c_)   # serilen serit hafif dalgali
    Z=Zs*otur+sr+KAT*S(np.array(b*3-1.6))
    P[...,0]=tx+ex*acik-.06*Z
    P[...,1]=BOY/2-(yol_y[:,None]+ny_[:,None]*tz)+ey*otur
    P[...,2]=yol_z[:,None]+nz_[:,None]*tz+Z+.0008
    return P
FPS=30;DUR=6.2;N=int(FPS*DUR)
def zaman(f):
    t=f/FPS
    def yay(t,t0,t1):
        x=np.clip((t-t0)/(t1-t0),0,1);return float(x*x*(3-2*x))
    return yay(t,.55,2.95),(lambda x:float(.55*x+.45*x*x*(3-2*x)))(np.clip((t-2.45)/2.55,0,1)),yay(t,2.9,5.9)
if __name__=='__main__':
    ks=sys.argv[5]
    fs=[int(v) for v in ks.split(',')] if ',' in ks else list(range(*[int(v) for v in ks.split(':')]))
    import os
    for f in fs:
        y_=OUT+'%04d.png'%f
        if os.path.exists(y_) and os.path.getsize(y_)>1000:continue
        r2.data.vertices.foreach_set('co',sekil(*zaman(f)).reshape(-1).astype('f4'));r2.data.update();r2.update_tag()
        s.render.filepath=y_;bpy.ops.render.render(write_still=True)
