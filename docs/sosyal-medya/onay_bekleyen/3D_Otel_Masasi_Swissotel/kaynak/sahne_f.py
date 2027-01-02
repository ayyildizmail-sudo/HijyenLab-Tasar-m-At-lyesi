import bpy,math,random,sys
from mathutils import Vector
arg=sys.argv[1:];ad=arg[0];orn=int(arg[1]);olc=int(arg[2])
bpy.ops.wm.open_mainfile(filepath='paket.blend');S=bpy.context.scene;D=bpy.data;P=D.objects['P']
def mat(n):
  m=D.materials.get(n) or D.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial');b=t.nodes.new('ShaderNodeBsdfPrincipled');t.links.new(b.outputs[0],o.inputs[0]);return m,t,b
def img(t,f,cs='sRGB',uvs=None):
  n=t.nodes.new('ShaderNodeTexImage');n.image=D.images.load('//'+f if 0 else bpy.path.abspath('//')+f,check_existing=True);n.image.colorspace_settings.name=cs
  if uvs:
    c=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=uvs;t.links.new(c.outputs['UV'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs[0])
  return n
# --- paket filmi: mat OPP
for n,on in(('on',1),('arka',0)):
  m,t,b=mat(n)
  if on:t.links.new(img(t,'a/on.png').outputs[0],b.inputs['Base Color'])
  else:b.inputs['Base Color'].default_value=(.84,.84,.83,1)
  b.inputs['Roughness'].default_value=.5;b.inputs['Specular IOR Level'].default_value=.3;b.inputs['Coat Weight'].default_value=.05;b.inputs['Coat Roughness'].default_value=.3;b.inputs['Subsurface Weight'].default_value=.06;b.inputs['Subsurface Radius'].default_value=(.05,.05,.05)
  t.links.new(img(t,'a/alfa.png','Non-Color').outputs[0],b.inputs['Alpha'])
  k=t.nodes.new('ShaderNodeBump');k.inputs['Distance'].default_value=.006;k.inputs['Strength'].default_value=.9;t.links.new(img(t,'a/kabar.png','Non-Color').outputs[0],k.inputs['Height'])
  ns=t.nodes.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=7;ns.inputs['Detail'].default_value=3;k2=t.nodes.new('ShaderNodeBump');k2.inputs['Distance'].default_value=.012;k2.inputs['Strength'].default_value=.25;t.links.new(ns.outputs[0],k2.inputs['Height']);t.links.new(k.outputs[0],k2.inputs['Normal']);t.links.new(k2.outputs[0],b.inputs['Normal'])
sm=P.modifiers.new('sm','SMOOTH');sm.factor=.5;sm.iterations=2
sb=P.modifiers.new('sb','SUBSURF');sb.levels=0;sb.render_levels=2
# --- rulo havlu: gercek sarmal
def rulo(loc,rz,R=.135,Lr=1.26,th=.021,sar=5):
  nx=150;pts=[];n=sar*56;r0=.03
  for i in range(n+1):
    a=i/56*2*math.pi;r=r0+(R-r0)*i/n;pts.append((a,r))
  vs=[];fs=[];us=[];random.seed(5);uz=sum(2*math.pi*r/56 for a,r in pts);acc=0;from mathutils import noise
  for i,(a,r) in enumerate(pts):
    for j in range(nx+1):
      x=-Lr/2+Lr*j/nx;kn=.007*noise.noise(Vector((a*.35,x*3,0)))+ .0025*noise.noise(Vector((a*1.1,x*7,3)))
      x2=x+.018*noise.noise(Vector((a*.7,0,9)))*(1 if abs(x)>Lr*.3 else 0);rr=r+kn
      vs.append((x2,rr*math.cos(a),rr*math.sin(a)*.94));us.append((x*1.35,acc*1.35))
    acc+=2*math.pi*r/56
  for i in range(n):
    for j in range(nx):q=i*(nx+1)+j;fs.append((q,q+1,q+nx+2,q+nx+1))
  me=D.meshes.new('rulo');me.from_pydata(vs,[],fs);ul=me.uv_layers.new(name='UVMap')
  for l in me.loops:ul.data[l.index].uv=us[l.vertex_index]
  me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=D.objects.new('rulo',me);S.collection.objects.link(o)
  s=o.modifiers.new('k','SOLIDIFY');s.thickness=th;s.offset=0;s.use_rim=True
  m,t,b=mat('havlu');b.inputs['Base Color'].default_value=(.93,.93,.93,1);b.inputs['Roughness'].default_value=.85;b.inputs['Sheen Weight'].default_value=.35;b.inputs['Subsurface Weight'].default_value=.25;b.inputs['Subsurface Radius'].default_value=(.04,.035,.03)
  h=img(t,'a/kabarcik.png','Non-Color');h.extension='REPEAT';k=t.nodes.new('ShaderNodeBump');k.inputs['Strength'].default_value=1;k.inputs['Distance'].default_value=.010;t.links.new(h.outputs[0],k.inputs['Height'])
  v=t.nodes.new('ShaderNodeTexNoise');v.inputs['Scale'].default_value=130;v.inputs['Detail'].default_value=5;k2=t.nodes.new('ShaderNodeBump');k2.inputs['Strength'].default_value=.5;k2.inputs['Distance'].default_value=.006;t.links.new(v.outputs[0],k2.inputs['Height']);t.links.new(k.outputs[0],k2.inputs['Normal']);t.links.new(k2.outputs[0],b.inputs['Normal'])
  me.materials.append(m)
  m,t,b=mat('havlu_uc');b.inputs['Base Color'].default_value=(.95,.95,.95,1);b.inputs['Roughness'].default_value=.9;b.inputs['Sheen Weight'].default_value=.4;b.inputs['Subsurface Weight'].default_value=.6;b.inputs['Subsurface Radius'].default_value=(.06,.055,.05)
  v=t.nodes.new('ShaderNodeTexNoise');v.inputs['Scale'].default_value=160;v.inputs['Detail'].default_value=6;tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],v.inputs['Vector']);k=t.nodes.new('ShaderNodeBump');k.inputs['Strength'].default_value=.35;k.inputs['Distance'].default_value=.004;t.links.new(v.outputs[0],k.inputs['Height']);t.links.new(k.outputs[0],b.inputs['Normal'])
  me.materials.append(m);s.material_offset_rim=1
  s2=o.modifiers.new('yum','BEVEL');s2.width=.006;s2.segments=2;s2.limit_method='ANGLE';s2.angle_limit=math.radians(50)
  o.location=loc;o.rotation_euler=(.5,0,rz);return o
# --- masa
bpy.ops.mesh.primitive_plane_add(size=16,location=(0,2,0));T=bpy.context.object;m,t,b=mat('mermer');T.data.materials.append(m);us=(1.7,1.7,1)
ns=t.nodes.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=9;ns.inputs['Detail'].default_value=8;cr=t.nodes.new('ShaderNodeMapRange');cr.inputs[3].default_value=.010;cr.inputs[4].default_value=.030;t.links.new(ns.outputs[0],cr.inputs[0]);t.links.new(cr.outputs[0],b.inputs['Base Color'])
n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=40;n2.inputs['Detail'].default_value=6;mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=.13;mr.inputs[4].default_value=.27;t.links.new(n2.outputs[0],mr.inputs[0]);t.links.new(mr.outputs[0],b.inputs['Roughness'])
# --- mum bardagi
def mum(x,y,s=1):
  import bmesh
  prof=[(.0,.02),(.19,.02),(.22,.06),(.235,.5),(.222,.5),(.205,.09),(0,.09)];n=64;vs=[(r*math.cos(2*math.pi*k/n),r*math.sin(2*math.pi*k/n),z) for r,z in prof for k in range(n)]
  fs=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(prof)-1) for k in range(n)];me=D.meshes.new('b');me.from_pydata(vs,[],fs);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=D.objects.new('bardak',me);S.collection.objects.link(o);o.scale=(s,)*3;o.location=(x,y,0)
  m,t,b=mat('cam');b.inputs['Base Color'].default_value=(.9,.62,.34,1);b.inputs['Roughness'].default_value=.25;gc=t.nodes.new('ShaderNodeTexCoord');sx=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(gc.outputs['Object'],sx.inputs[0]);cr=t.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.02;e[0].color=(.10,.018,.003,1);e[1].position=.5;e[1].color=(.55,.17,.04,1);q=e.new(.30);q.color=(1,.36,.08,1);t.links.new(sx.outputs[2],cr.inputs[0]);t.links.new(cr.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.7;me.materials.append(m)
  bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=.17*s,depth=.2*s,location=(x,y,.2*s));w=bpy.context.object;m,t,b=mat('mum');b.inputs['Base Color'].default_value=(.93,.86,.74,1);b.inputs['Subsurface Weight'].default_value=.8;b.inputs['Subsurface Radius'].default_value=(.2,.12,.06);w.data.materials.append(m)
  bpy.ops.mesh.primitive_uv_sphere_add(radius=.022*s,location=(x,y,.385*s));f=bpy.context.object;f.scale=(1,1,2.6);m=D.materials.new('alev');m.use_nodes=True;t=m.node_tree;t.nodes.clear();e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(1,.48,.13,1);e.inputs[1].default_value=90;q=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(e.outputs[0],q.inputs[0]);f.data.materials.append(m)
mum(-1.0,1.75,1.25);mum(1.15,2.6,1.25)
for x,y in((-1.0,1.75),(1.15,2.6)):
  l=D.lights.new('m','POINT');l.energy=9;l.color=(1,.5,.18);l.shadow_soft_size=.05;q=D.objects.new('m',l);S.collection.objects.link(q);q.location=(x,y,.62)
# --- isik
W=D.worlds.new('w');S.world=W;W.use_nodes=True;t=W.node_tree;e=t.nodes.new('ShaderNodeTexEnvironment');e.image=D.images.load(bpy.path.abspath('//')+'a/warm_restaurant_night.hdr');mp=t.nodes.new('ShaderNodeMapping');c=t.nodes.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,math.radians(200));t.links.new(c.outputs['Generated'],mp.inputs[0]);t.links.new(mp.outputs[0],e.inputs[0]);h=t.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=.6;t.links.new(e.outputs[0],h.inputs['Color']);t.links.new(h.outputs[0],t.nodes['Background'].inputs[0]);t.nodes['Background'].inputs[1].default_value=.16
def alan(loc,hed,sz,w,col):
  l=D.lights.new('a','AREA');l.shape='RECTANGLE';l.size,l.size_y=sz;l.energy=w;l.color=col;o=D.objects.new('a',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(hed)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
alan((-2.6,1.5,2.6),(0,0,.2),(1.6,.6),85,(1,.90,.78));alan((2.6,1.9,1.5),(0,0,.2),(.5,1.6),34,(.72,.83,1));alan((0,-2.5,3.2),(0,.2,0),(2.8,1.4),66,(.93,.97,1))
# bokeh: sehir ve salon isiklari
random.seed(8)
for i in range(95):
  x=random.uniform(-9,9);z=random.choice([random.uniform(.5,2.2),random.uniform(1,6)]);y=random.uniform(11,17);col=random.choice([(1,.55,.2),(1,.62,.28),(1,.75,.45),(1,.5,.18),(.75,.85,1)]);bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(.02,.055),subdivisions=2,location=(x,y,z));o=bpy.context.object;m=D.materials.new('i');m.use_nodes=True;t=m.node_tree;t.nodes.clear();e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*col,1);e.inputs[1].default_value=random.uniform(60,260);q=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(e.outputs[0],q.inputs[0]);o.data.materials.append(m)

def kutu(loc,dim,rz,rough=.35):
  bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=(0,0,rz));o=bpy.context.object;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);v=o.modifiers.new('b','BEVEL');v.width=.018;v.segments=4;m,t,b=mat('tas');b.inputs['Base Color'].default_value=(.012,.012,.014,1);b.inputs['Roughness'].default_value=rough;o.data.materials.append(m);return o
eg=math.radians(64);rz=math.radians(4)
P.rotation_euler=(eg,0,rz);P.location=(0,.50,.335)
bpy.context.view_layer.update();ev=P.evaluated_get(bpy.context.evaluated_depsgraph_get());zz=min((ev.matrix_world@v.co).z for v in ev.data.vertices);P.location.z+=.062-zz;print('zmin',zz)
kutu((.0,.84,.20),(.95,.22,.30),rz)
kutu((.0,.06,.03),(1.86,1.42,.06),math.radians(0))
rulo((.0,-.28,.06+.137),math.radians(-27))
# buhar
bpy.ops.mesh.primitive_plane_add(size=1,location=(.05,.95,1.0),rotation=(math.radians(82),0,0));st=bpy.context.object;st.scale=(1.7,1.7,1);st.name='buhar'
m=D.materials.new('buhar');m.use_nodes=True;t=m.node_tree;t.nodes.clear();N=t.nodes.new;c=N('ShaderNodeTexCoord');mp=N('ShaderNodeMapping');mp.name='akis';mp.inputs['Scale'].default_value=(3.2,1.15,1);t.links.new(c.outputs['UV'],mp.inputs[0]);ns=N('ShaderNodeTexNoise');ns.noise_dimensions='4D';ns.name='duman';ns.inputs['Scale'].default_value=1.5;ns.inputs['Detail'].default_value=3;ns.inputs['Roughness'].default_value=.45;ns.inputs['Distortion'].default_value=1.9;t.links.new(mp.outputs[0],ns.inputs['Vector'])
ra=N('ShaderNodeMapRange');ra.inputs[1].default_value=.5;ra.inputs[2].default_value=.85;t.links.new(ns.outputs[0],ra.inputs[0]);sx=N('ShaderNodeSeparateXYZ');t.links.new(c.outputs['UV'],sx.inputs[0])
def M(op,a,b=None):
  n=N('ShaderNodeMath');n.operation=op
  for k,v in enumerate((a,b)):
    if v is None:continue
    if isinstance(v,(int,float)):n.inputs[k].default_value=v
    else:t.links.new(v,n.inputs[k])
  return n.outputs[0]
ex=M('POWER',M('SINE',M('MULTIPLY',sx.outputs[0],math.pi)),1.6);ey=M('MULTIPLY',M('POWER',M('SUBTRACT',1.,sx.outputs[1]),1.3),M('MINIMUM',M('MULTIPLY',sx.outputs[1],7.),1.));al=M('MULTIPLY',M('MULTIPLY',M('MULTIPLY',ra.outputs[0],ex),ey),.32)
e=N('ShaderNodeEmission');e.inputs[0].default_value=(1,.93,.86,1);e.inputs[1].default_value=.55;tr=N('ShaderNodeBsdfTransparent');mx=N('ShaderNodeMixShader');t.links.new(al,mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(e.outputs[0],mx.inputs[2]);q=N('ShaderNodeOutputMaterial');t.links.new(mx.outputs[0],q.inputs[0]);st.data.materials.append(m);st.visible_shadow=False;st.visible_glossy=False
ca=D.cameras.new('k');co=D.objects.new('k',ca);S.collection.objects.link(co);S.camera=co;ca.lens=88;ca.sensor_width=36;ca.sensor_fit='HORIZONTAL'
co.location=(.75,-4.3,1.95);hed=Vector((0.0,.15,.45));co.rotation_euler=(hed-co.location).to_track_quat('-Z','Y').to_euler();ca.dof.use_dof=True;ca.dof.focus_distance=(Vector((0,.35,.45))-co.location).length;ca.dof.aperture_fstop=.8
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.samples=orn;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=8;cy.sample_clamp_indirect=6;cy.caustics_reflective=False;cy.caustics_refractive=False
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.7
S.render.resolution_x=1080;S.render.resolution_y=1920;S.render.resolution_percentage=olc;S.render.image_settings.file_format='PNG';S.render.filepath=bpy.path.abspath('//')+ad
if __name__=='__main__':
  import time;z=time.time();bpy.ops.render.render(write_still=True);print('sure',time.time()-z)
