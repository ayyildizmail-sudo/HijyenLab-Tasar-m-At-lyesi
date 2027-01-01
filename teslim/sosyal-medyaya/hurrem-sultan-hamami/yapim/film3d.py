# sahne.py OUT SMP PCT [W H] : mermer tezgah, altin tas, HSH paketi, kubbe isiklari
import sys
OUT,SMP,PCT=sys.argv[1],sys.argv[2],sys.argv[3]; globals().update({k:float(v) for k,v in(a.split('=') for a in sys.argv[4:])}); sys.argv=['x','H',OUT,SMP,PCT]
HS='/tmp/claude-0/s/063606834060/scratchpad/hsh/'
q=open('/tmp/claude-0/s/063606834060/scratchpad/tan/tan.py').read(); exec(q[:q.index("if SH=='1':")]); OL.update(hshr=(.170,.019))
s.render.threads=4
R=np.random.default_rng(7)
# mermer tezgah
m,N,L,b=mt('mermer',(1,1,1),.16,.5); tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/.62,)*3; mp.inputs['Rotation'].default_value=(0,0,.6); mp.inputs['Location'].default_value=(.2,.35,0); L.new(tc.outputs['Object'],mp.inputs[0])
t=im(N,HS+'dl/mermer_yesil.jpg','sRGB'); t.extension='REPEAT'; t.projection='BOX'; t.projection_blend=.1; L.new(mp.outputs[0],t.inputs[0]); L.new(t.outputs[0],b.inputs['Base Color'])
b.inputs['Subsurface Weight'].default_value=.25; b.inputs['Subsurface Scale'].default_value=.006; b.inputs['Subsurface Radius'].default_value=(1,.9,.8)
nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=9; nz.inputs['Detail'].default_value=4; mr=N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.4; mr.inputs['From Max'].default_value=.62; mr.inputs['To Min'].default_value=.07; mr.inputs['To Max'].default_value=.30; L.new(tc.outputs['Object'],nz.inputs['Vector']); L.new(nz.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],b.inputs['Roughness'])
kutu('tezgah',-.9,.9,-.5,.17,-.10,0,m,.007)
# altin tas: burgulu oluk, dovme cicek
def tasm():
    m,N,L,b=mt('altin',(.93,.56,.17),.17,.5); b.inputs['Metallic'].default_value=1; tc=N.new('ShaderNodeTexCoord'); v=N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=150; L.new(tc.outputs['Object'],v.inputs['Vector']); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=60; L.new(tc.outputs['Object'],n.inputs['Vector']); bu=N.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.0006; bu.inputs['Strength'].default_value=.35; L.new(v.outputs['Distance'],bu.inputs['Height']); b2=N.new('ShaderNodeBump'); b2.inputs['Distance'].default_value=.0015; b2.inputs['Strength'].default_value=.25; L.new(n.outputs[0],b2.inputs['Height']); L.new(bu.outputs[0],b2.inputs['Normal']); L.new(b2.outputs[0],b.inputs['Normal']); return m
def tas(x,y,z,R0=.085,H0=.042,rz=0,rx=0,ry=0,su=.80):
    nu,nv=720,90; th=np.linspace(0,2*np.pi,nu); u=np.linspace(0,1,nv); U_,T_=np.meshgrid(u,th,indexing='ij')
    rr=R0*np.where(U_<.30,U_/.30*.36,.36+.64*np.sin((U_-.30)/.70*np.pi/2)**.92); zz=H0*np.where(U_<.30,0.03*np.cos(U_/.30*np.pi/2),np.clip((U_-.30)/.70,0,1)**1.75)
    w=np.clip((U_-.32)/.10,0,1)*np.clip((.93-U_)/.07,0,1); fl=np.abs(np.sin(12*(T_+1.15*U_)))**.55; rr=rr+w*(fl-.5)*.0042*(.4+U_); zz=zz-w*(fl-.5)*.0030
    P=np.stack([rr*np.cos(T_),rr*np.sin(T_),zz],-1); o=izgara('tas',P,tasm(),.0016); o.location=(x,y,z+.002); o.rotation_euler=(rx,ry,math.radians(rz))
    bpy.ops.mesh.primitive_torus_add(major_radius=R0,minor_radius=.0017,major_segments=200,minor_segments=16); k=bpy.context.object; k.data.materials.append(o.data.materials[0]); k.parent=o; k.location=(0,0,H0); bpy.ops.object.shade_smooth()
    if su:
        wm=bpy.data.materials.new('su'); wm.use_nodes=True; N,L=wm.node_tree.nodes,wm.node_tree.links; N.remove(N['Principled BSDF']); tr=N.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.93,.97,.97,1); gs=N.new('ShaderNodeBsdfGlossy'); gs.inputs['Roughness'].default_value=.0; fr=N.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.33; mxs=N.new('ShaderNodeMixShader');  rf=N.new('ShaderNodeBsdfRefraction'); rf.inputs['IOR'].default_value=1.33; rf.inputs['Roughness'].default_value=0; lp=N.new('ShaderNodeLightPath'); mm=N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'],mm.inputs[0]); L.new(rf.outputs[0],mm.inputs[1]); L.new(tr.outputs[0],mm.inputs[2]); L.new(mm.outputs[0],mxs.inputs[1]); ma=N.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=2.2; ma.inputs[2].default_value=.10; L.new(fr.outputs[0],ma.inputs[0]); L.new(gs.outputs[0],mxs.inputs[2]); L.new(ma.outputs[0],mxs.inputs[0]); L.new(mxs.outputs[0],N['Material Output'].inputs[0]); r_=np.linspace(0,1,70); RR,TT=np.meshgrid(r_,np.linspace(2*np.pi,0,240),indexing='ij'); rs=R0*.90*su**.4; X=RR*rs*np.cos(TT); Y=RR*rs*np.sin(TT); d=np.hypot(X-.02,Y-.012); Z=.00022*np.sin(d*620)*np.exp(-d/.035); o2=izgara('su',np.stack([X,Y,Z],-1),wm); o2.parent=o; o2.location=(0,0,H0*su*.86)
    return o
TS=tas(.030,.038,0,rz=20)
# paket
PK=paket('hshr'); BO_=.170*782/2184; AC=math.radians(41); PK.matrix_world=Matrix.Translation((-.008,-.100,.0016))@Matrix.Rotation(math.radians(-4),4,'Z')@Matrix.Rotation(AC,4,'X')@Matrix.Translation((0,BO_/2,0)); PB=PK.data.materials[0].node_tree.nodes['Principled BSDF']; PB.inputs['Roughness'].default_value=.30; PB.inputs['Specular IOR Level'].default_value=.55; PB.inputs['Coat Weight'].default_value=.35; PB.inputs['Coat Roughness'].default_value=.16; [PB.id_data.links.remove(l) for l in list(PB.inputs['Specular IOR Level'].links)+list(PB.inputs['Roughness'].links)]
for _m in PK.data.materials[1:]: _m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.80,.80,.80,1)
_N,_L=PK.data.materials[0].node_tree.nodes,PK.data.materials[0].node_tree.links; _a=PB.inputs['Base Color'].links[0].from_socket; _g=_N.new('ShaderNodeGamma'); _g.inputs[1].default_value=1.0; _L.new(_a,_g.inputs[0]); _L.new(_g.outputs[0],PB.inputs['Base Color'])
# damlalar
dm,N,L,b=mt('dam',(1,1,1),.0,.5); b.inputs['Transmission Weight'].default_value=1; b.inputs['IOR'].default_value=1.33
bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=1); d0=bpy.context.object; d0.data.materials.append(dm); bpy.ops.object.shade_smooth(); d0.hide_render=True; d0.hide_viewport=True
for i in range(0):
    x,y=R.normal(.05,.085),R.normal(-.03,.07)
    if y>.15 or y<-.2 or (abs(x+.018)<.082 and abs(y+.085)<.048) or math.hypot(x-.03,y-.038)<.040: continue
    r_=.0016*R.lognormal(0,.5); o=bpy.data.objects.new('d',d0.data); s.collection.objects.link(o); o.scale=(r_*R.uniform(.9,1.3),r_*R.uniform(.9,1.3),r_*.42); o.location=(x,y,r_*.12)
# arka plan: hamamin kendi fotografi
af=bpy.data.materials.new('af'); af.use_nodes=True; N,L=af.node_tree.nodes,af.node_tree.links; b=N['Principled BSDF']; b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Specular IOR Level'].default_value=0; hx=N.new('ShaderNodeMix'); hx.data_type='RGBA'; hx.blend_type='MULTIPLY'; hx.inputs[0].default_value=1; hx.inputs[7].default_value=(1,.86,.70,1); L.new(im(N,HS+'ref/kurna_t.png','sRGB').outputs[0],hx.inputs[6]); L.new(hx.outputs[2],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=ARKA if 'ARKA' in globals() else .24
WW=1.0; HH=WW*1707/1284; AF=izgara('af',np.array([[[-WW/2,0,0],[WW/2,0,0]],[[-WW/2,0,HH],[WW/2,0,HH]]],'f8'),af); AF.location=(.0,.78,-.74)
# kubbe deliklerinden gunes: delikli levha
SUN=Vector((-.84,-.10,1.0)); HED=Vector((.0,-.04,0))
def gunes(en=215,sz=.0035):
    l=bpy.data.lights.new('g','SPOT'); l.energy=en; l.color=(1,.90,.74); l.shadow_soft_size=sz; l.spot_size=math.radians(34); l.spot_blend=.2; o=bpy.data.objects.new('g',l); s.collection.objects.link(o); o.location=SUN; o.rotation_euler=(HED-SUN).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def levha(delik,uz=.42):
    yon=(HED-SUN).normalized(); C=SUN+yon*uz; rot=yon.to_track_quat('-Z','Y').to_matrix().to_4x4(); gm=mat('gobo',(0,0,0),1.)
    bm=bmesh.new(); W_=.42; vs=[bm.verts.new((a*W_,b_*W_,0)) for a,b_ in((-1,-1),(1,-1),(1,1),(-1,1))]; ed=[bm.edges.new((vs[i],vs[(i+1)%4])) for i in range(4)]
    for hx,hy,hr in delik:
        q=[bm.verts.new((hx+hr*math.cos(2*math.pi*k/40),hy+hr*math.sin(2*math.pi*k/40),0)) for k in range(40)]; ed+=[bm.edges.new((q[k],q[(k+1)%40])) for k in range(40)]
    bmesh.ops.triangle_fill(bm,use_beauty=True,use_dissolve=False,edges=ed); me=bpy.data.meshes.new('gb'); bm.to_mesh(me); me.materials.append(gm); o=bpy.data.objects.new('gb',me); s.collection.objects.link(o); o.matrix_world=Matrix.Translation(C)@rot; o.visible_camera=False; o.visible_diffuse=False; o.visible_glossy=False; o.visible_transmission=False; return o
def hedef_delik(px,py,rw,uz=.42):   # mermerde (px,py) noktasina dusen isik -> levhadaki yer
    yon=(HED-SUN).normalized(); C=SUN+yon*uz; rot=yon.to_track_quat('-Z','Y').to_matrix(); d=(Vector((px,py,.004))-SUN); t_=(C-SUN).dot(yon)/d.dot(yon); p=rot.inverted()@(SUN+d*t_-C); return p.x,p.y,rw*t_
GN=gunes()
D=[(-.005,-.055,.092),(.150,-.06,.030),(-.16,.02,.030),(-.135,-.155,.024),(.12,-.16,.030),(-.06,.095,.026),(.20,.09,.028),(-.23,-.07,.028),(.0,-.215,.02)]
GB=levha([hedef_delik(*d) for d in D])
if 'BUHAR' in globals():
    vm=bpy.data.materials.new('v'); vm.use_nodes=True; N,L=vm.node_tree.nodes,vm.node_tree.links; N.remove(N['Principled BSDF']); vs=N.new('ShaderNodeVolumeScatter'); vs.inputs['Density'].default_value=BUHAR; vs.inputs['Anisotropy'].default_value=.35; L.new(vs.outputs[0],N['Material Output'].inputs['Volume'])
    kutu('hava',-.6,.6,-.45,.5,.0005,.7,vm,0); s.cycles.volume_step_rate=1
for a_ in((-.10,-.36,.98,.80,.09,1.8,(1,.99,.97),(0,-.06,.03)),(.85,-.38,.20,.08,.5,1.0,(1,1,1),(0,-.06,.03))): alan(*a_)
# yumusak dolgu (fotograftaki gibi ustten gun isigi)
alan(.0,.5,.9,1.4,.7,1.3,(1,.97,.93),(0,0,0)); alan(.8,-.5,.7,.7,.7,.5,(.93,.96,1),(0,0,0)); alan(.55,-.95,.75,.5,.5,.9,(1,1,1),(0,-.05,.0)).visible_glossy=False
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; e=N.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(HS+'dl/white_chapel.hdr'); L.new(e.outputs[0],N['Background'].inputs[0]); N['Background'].inputs[1].default_value=.10
s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35
s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=16; s.cycles.caustics_reflective=True; s.cycles.caustics_refractive=True; s.cycles.sample_clamp_indirect=4
c.dof.aperture_fstop=15

s.render.image_settings.file_format='PNG'; s.render.resolution_x,s.render.resolution_y=1080,1920; s.render.use_persistent_data=True
V=int(SAHNE); import time,os
EM=bpy.data.objects.new('e',None); s.collection.objects.link(EM); EM.location=SUN; EM.rotation_mode='XYZ'; bpy.context.view_layer.update()
for o in(GN,GB): m_=o.matrix_world.copy(); o.parent=EM; o.matrix_parent_inverse=EM.matrix_world.inverted(); o.matrix_world=m_
bpy.context.view_layer.update()
su=[o for o in bpy.data.objects if o.name.startswith('su')][0]; me=su.data; P0=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',P0); P0=P0.reshape(-1,3); DX,DY=.012,.006; dd=np.hypot(P0[:,0]-DX,P0[:,1]-DY)
def dalga(t):
    z=np.zeros(len(P0),'f4')
    for t0,a in((-.5,.8),(DUS,1.)):
        u=t-t0
        if u<=0: continue
        on=.075*u; z+=a*.0016*np.sin((dd-on)*520)*np.exp(-((dd-on*.72)/(.010+.018*u))**2)*np.exp(-u*.55)*(1-np.exp(-u*14))
    P=P0.copy(); P[:,2]=z; me.vertices.foreach_set('co',P.ravel()); me.update()
DUS=2.95
dr=bpy.data.objects.new('damla',d0.data); s.collection.objects.link(dr); dr.hide_render=True
e_=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(min(1,max(0,x)))
def don_(dx,dy):    # isigi mermerde (dx,dy) kadar kaydir
    a=(HED-SUN).normalized(); b_=(HED+Vector((dx,dy,0))-SUN).normalized(); EM.rotation_euler=a.rotation_difference(b_).to_euler()
def yasla(x,egim,rz,duz=1.55):
    KA=.019; a=math.radians(egim); R_=Matrix.Rotation(math.radians(rz),4,'Z')@Matrix.Rotation(a,4,'X')@Matrix.Rotation(math.radians(duz),4,'Z')
    V_=np.array([v.co[:] for v in PK.data.vertices]); M3=np.array(R_.to_3x3()); W_=V_@M3.T; z0=-W_[:,2].min()-.0013
    # arka yuz tasin kenarina degene kadar geri it
    tx,ty,rk=TS.location.x,TS.location.y,.0872; P_=W_+[x,0,z0]; k=(np.abs(P_[:,2]-.044)<.0025); dy=min((ty-math.sqrt(max(0,rk**2-(px-tx)**2)))-py for px,py in P_[k][:,:2] if abs(px-tx)<rk*.98); PK.matrix_world=Matrix.Translation((x,dy-.0004,z0))@R_; print('YASLI dy',round(dy,4),'z0',round(z0,4))
def yatik(x,y,rz,rx=0): PK.matrix_world=Matrix.Translation((x,y,.021/2-.0006))@Euler((math.radians(rx),0,math.radians(rz))).to_matrix().to_4x4()
def kur(v,t):
    if v>=11:
        s.render.resolution_y=1350; dalga(3.); GN.data.energy=158.
        if v==11: yasla(-.006,62,-3); kamera(.0,-.06,.033,.225,20,0,.95,kay=.13)
        if v==12: yasla(-.006,68,-3); kamera(.0,-.06,.035,.215,15,5,.95,kay=.13); GN.data.energy=120.
    if v==7:
        PK.hide_render=True; k=e_(t/3.4); kamera(.03,.02,.03,.235-.035*k,40-3*k,-12+6*k,.8,kay=.12); f=e_(t/1.9); don_(-.33*(1-f)+.035,-.02*(1-f)+.03); dalga(t)
        h=TS.location.z+.030+.5*9.81*max(0,DUS-t)**2; dr.hide_render=not(t<DUS and h<.45); dr.location=(TS.location.x+DX*math.cos(TS.rotation_euler.z)-DY*math.sin(TS.rotation_euler.z),TS.location.y+DX*math.sin(TS.rotation_euler.z)+DY*math.cos(TS.rotation_euler.z),h); dr.scale=(.0030,.0030,.0038)
    if v>=8 and v<11: yasla(-.006,62,-3)
    if v==8:
        k=e_(t/4.6); GN.data.energy=158.; kamera(-.004,-.06,.033,.250-.042*k,22-3*k,9-8*k,.85,kay=.10); f=e_((t-.15)/1.9); don_(-.30*(1-f),.03*(1-f)); dalga(t+1.5)
    if v==9: kamera(.0,-.06,.033,.212,18,0,.95,kay=.12); dalga(3.); GN.data.energy=158.
    if v==10: s.render.resolution_y=1350; kamera(.0,-.06,.033,.210,20,0,.95,kay=.15); dalga(3.); GN.data.energy=158.
V0=int(globals().get('BAS',0)); V1=int(globals().get('SON',1)); AD=int(globals().get('ADIM',1)); os.makedirs(OUT,exist_ok=True)
for f in range(V0,V1,AD):
    p=f'{OUT}/{f:04d}.png'
    if os.path.exists(p): continue
    t0=time.time(); kur(V,f/24 if V!=9 else f-1); s.render.filepath=p; bpy.ops.render.render(write_still=True); print('KARE',f,round(time.time()-t0,1),flush=True)
