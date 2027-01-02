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
# --- paket ve rulo: onayli "Gunduzden geceye" (Divan) modelleri, gercek urun fotograflarindan
import numpy as np,os
GY=os.path.abspath('../gun/uc')+'/'
def tx(t,f,cs='sRGB',vec=None):
  n=t.nodes.new('ShaderNodeTexImage');n.image=D.images.load(GY+f,check_existing=True);n.image.colorspace_settings.name=cs;n.interpolation='Cubic';n.extension='EXTEND'
  if vec:t.links.new(vec,n.inputs[0])
  return n
def tum(t,h,mes,gu,b,onc=None):
  n=t.nodes.new('ShaderNodeBump');n.inputs['Distance'].default_value=mes*.1;n.inputs['Strength'].default_value=gu;t.links.new(h,n.inputs['Height'])
  if onc:t.links.new(onc,n.inputs['Normal'])
  t.links.new(n.outputs[0],b.inputs['Normal']);return n.outputs[0]
def paket_mesh(EN=1.74,KAL=.162):
  z=np.load(GY+'p.npy');H,W=z.shape;BO=EN*H/W;nx,ny=520,180;a=np.linspace(0,1,nx+1);b=np.linspace(0,1,ny+1);A,B=np.meshgrid(a,b)
  Z=.004+KAL*z[np.minimum(H-1,((1-B)*(H-1)).astype(int)),np.minimum(W-1,(A*(W-1)).astype(int))];v=np.stack([(A-.5)*EN,(B-.5)*BO,Z],-1).reshape(-1,3);uv=np.stack([A,B],-1).reshape(-1,2)
  f=[(j*(nx+1)+i,j*(nx+1)+i+1,j*(nx+1)+i+nx+2,j*(nx+1)+i+nx+1) for j in range(ny) for i in range(nx)]
  me=D.meshes.new('pk');me.from_pydata(v.tolist(),[],f);U=me.uv_layers.new(name='UVMap');li=np.empty(len(me.loops),'i4');me.loops.foreach_get('vertex_index',li);U.data.foreach_set('uv',uv.astype('f4')[li].ravel());me.polygons.foreach_set('use_smooth',[True]*len(f));return me
P.modifiers.clear();P.animation_data_clear();P.data=paket_mesh();P.scale=(1,1,1)
if P.data.shape_keys:P.shape_key_clear()
m,t,b=mat('film');t.links.new(tx(t,'p_renk.png').outputs[0],b.inputs['Base Color']);t.links.new(tx(t,'p_alfa.png','Non-Color').outputs[0],b.inputs['Alpha']);tum(t,tx(t,'p_kabart.png','Non-Color').outputs[0],.075,1.,b)
b.inputs['Roughness'].default_value=.46;b.inputs['Specular IOR Level'].default_value=.28;b.inputs['Coat Weight'].default_value=.10;b.inputs['Coat Roughness'].default_value=.26;b.inputs['Coat IOR'].default_value=1.45;P.data.materials.clear();P.data.materials.append(m)
def rulo(loc,rz):
  rng=np.random.default_rng(4);m,T,b=mat('havlu');b.inputs['Sheen Weight'].default_value=.22;b.inputs['Sheen Roughness'].default_value=.35;b.inputs['Specular IOR Level'].default_value=.45;b.inputs['Subsurface Weight'].default_value=.55;b.inputs['Subsurface Radius'].default_value=(.42,.40,.37);b.inputs['Subsurface Scale'].default_value=.055
  c=T.nodes.new('ShaderNodeTexCoord');uvn=c.outputs['UV'];co_=c.outputs['Object'];T.links.new(tx(T,'r9_renk.png','sRGB',uvn).outputs[0],b.inputs['Base Color'])
  def gur(sc,det,vec):
    n=T.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;T.links.new(vec,n.inputs['Vector']);return n.outputs[0]
  mp=T.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(26,5,5);T.links.new(co_,mp.inputs[0]);ln=gur(1.6,6,mp.outputs[0]);mr=T.nodes.new('ShaderNodeMapRange')
  for k,q in((1,.32),(2,.68),(3,.30),(4,.74)):mr.inputs[k].default_value=q
  T.links.new(ln,mr.inputs[0]);T.links.new(mr.outputs[0],b.inputs['Roughness'])
  on=tum(T,tx(T,'r9_kab.png','Non-Color',uvn).outputs[0],.05,.8,b);on=tum(T,ln,.012,.7,b,on);tum(T,gur(42,4,co_),.006,.6,b,on)
  q9=np.load(GY+'r9.npz');RR,CC=q9['R'],q9['C'];KB=D.images.load(GY+'r9_kab.png',check_existing=True);wk,hk=KB.size;px=np.empty(wk*hk*4,'f4');KB.pixels.foreach_get(px);KB_=px.reshape(hk,wk,4)[...,0];ort=float(KB_.mean())
  LX=13.;nu,nt=900,560;xi=np.linspace(0,1,nu+1);rx=np.interp(xi,np.linspace(0,1,len(RR)),RR);cx=np.interp(xi,np.linspace(0,1,len(CC)),CC);ph=np.linspace(-np.pi/2,1.5*np.pi,nt+1);us=.5+.5*np.sin(ph);XX=(xi-.5)*LX
  ix=np.clip((xi*(wk-1)).astype(int),0,wk-1);iy=np.clip((us*(hk-1)).astype(int),0,hk-1);dz=(KB_[iy][:,ix].T-ort)*.085*np.minimum(1,np.minimum(xi,1-xi)/.02)[:,None]
  r_=rx[:,None]*(1+.012*np.sin(ph*3+XX[:,None]*.6)+.008*np.sin(ph*5-XX[:,None]*1.1))+dz;yy=r_*np.sin(ph)[None]+cx[:,None];zz=r_*np.cos(ph)[None]
  v=np.stack([np.repeat(XX[:,None],nt+1,1),yy,zz],-1);uv=np.stack([np.repeat(xi[:,None],nt+1,1),np.repeat(us[None],nu+1,0)],-1)
  def uc(i,yon):
    H0=v[i];rs_=[];us_=[]
    for t in np.linspace(0,1,26)[1:]:
      k_=1-.97*t;ad_=.10*math.sin(min(1,t*3)*math.pi/2)-.42*max(0,t-.18)+.07*math.cos(t*2*math.pi*3.2)*(t>.2);sp=.07*np.cos(2*np.pi*(t*3.6)-ph)*(t>.15);rs_.append(np.stack([np.full(nt+1,XX[i])+yon*(ad_+sp),cx[i]+(H0[:,1]-cx[i])*k_,H0[:,2]*k_],-1));us_.append(np.stack([np.full(nt+1,abs((0 if i==0 else 1)-(.02+.1*t))),us],-1))
    return np.array(rs_),np.array(us_)
  a1,b1=uc(0,-1);a2,b2=uc(nu,1);v=np.concatenate([a1[::-1],v,a2]);uv=np.concatenate([b1[::-1],uv,b2]);ns=len(v)
  e_=math.radians(EGIM);c_,s2=math.cos(e_),math.sin(e_);v=np.stack([v[...,0],v[...,1]*c_+v[...,2]*s2,-v[...,1]*s2+v[...,2]*c_],-1);v[...,2]*=.95;zt=v[...,2].min();v[...,2]=np.maximum(v[...,2],zt+.11+.02*np.sin(v[...,0]*2))
  V=v.reshape(-1,3);f=[(i*(nt+1)+j,(i+1)*(nt+1)+j,(i+1)*(nt+1)+j+1,i*(nt+1)+j+1) for i in range(ns-1) for j in range(nt)]
  def ob(ad,V,f,m,uv=None):
    me=D.meshes.new(ad);me.from_pydata(np.asarray(V).tolist(),[],f);me.polygons.foreach_set('use_smooth',[True]*len(f));me.materials.append(m)
    if uv is not None:
      U=me.uv_layers.new();li=np.empty(len(me.loops),'i4');me.loops.foreach_get('vertex_index',li);U.data.foreach_set('uv',np.float32(uv)[li].ravel())
    o=D.objects.new(ad,me);S.collection.objects.link(o);o.scale=(.1,)*3;o.location=(loc[0],loc[1],loc[2]-.1*V0);o.rotation_euler=(0,0,rz);return o
  V0=float(V[:,2].min());import bmesh;o=ob('rulo',V,f,m,uv.reshape(-1,2));bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free()
  lv=[];lf=[]
  for _ in range(5200):
    i=int(rng.integers(26,ns-26)) if rng.random()<.72 else int(rng.choice([rng.integers(14,34),rng.integers(ns-34,ns-14)]));j=int(rng.integers(2,nt-2));p=v[i,j].copy();t1=v[min(i+1,ns-1),j]-v[i-1,j];t2=v[i,j+1]-v[i,j-1];n=np.cross(t2,t1);n/=np.linalg.norm(n)+1e-9
    if n@np.array([0,p[1],p[2]])<0:n=-n
    if p[2]<V0+.3:continue
    y_=rng.normal(size=3);y_-=n*(y_@n);y_/=np.linalg.norm(y_);L=min(.32,.05+rng.exponential(.05));e=n*rng.uniform(.25,1)+y_*rng.uniform(.3,1.2);e/=np.linalg.norm(e);w_=rng.uniform(.0011,.002);yan=np.cross(e,n);yan/=np.linalg.norm(yan)+1e-9;kv=rng.normal(size=3)*.35;c0=len(lv)
    for s_ in range(6):q_=p+e*L*s_/5+kv*L*(s_/5)**2-n*L*.35*(s_/5)**2;lv+=[q_-yan*w_,q_+yan*w_]
    lf+=[(c0+2*s_,c0+2*s_+1,c0+2*s_+3,c0+2*s_+2) for s_ in range(5)]
  ml,_,bl=mat('lif');bl.inputs['Roughness'].default_value=.4;bl.inputs['Base Color'].default_value=(.9,.9,.89,1);l=ob('rulo_arka',lv,lf,ml);l.visible_shadow=False;return o
EGIM=-62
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
alan((-2.6,1.5,2.6),(0,0,.2),(1.6,.6),85,(1,.90,.78));alan((2.6,1.9,1.5),(0,0,.2),(.5,1.6),34,(.72,.83,1));alan((-.5,-2.5,3.2),(0,.2,0),(2.8,1.4),92,(1,.965,.92))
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
rulo((.0,-.31,.061),math.radians(5))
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
co.location=(.75,-4.3,1.95);hed=Vector((0.0,.15,.45));co.rotation_euler=(hed-co.location).to_track_quat('-Z','Y').to_euler();ca.dof.use_dof=True;ca.dof.focus_distance=(Vector((0,.02,.32))-co.location).length;ca.dof.aperture_fstop=1.7
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.samples=orn;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=8;cy.sample_clamp_indirect=6;cy.caustics_reflective=False;cy.caustics_refractive=False
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.7
S.render.resolution_x=1080;S.render.resolution_y=1920;S.render.resolution_percentage=olc;S.render.image_settings.file_format='PNG';S.render.filepath=bpy.path.abspath('//')+ad
if __name__=='__main__':
  import time;z=time.time();bpy.ops.render.render(write_still=True);print('sure',time.time()-z)
