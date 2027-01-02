import bpy,bmesh,math,random,sys
PR=float(sys.argv[1]);CO=float(sys.argv[2]);AD=sys.argv[3]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
L,B=1.74,.60;nx,ny=116,40;fl=.10 # mühür payı
me=bpy.data.meshes.new('paket');bm=bmesh.new();uv=bm.loops.layers.uv.new('u')
X=[-L/2+L*i/nx for i in range(nx+1)];Yy=[-B/2+B*j/ny for j in range(ny+1)]
i0=round(fl/L*nx);i1=nx-i0
top=[[bm.verts.new((X[i],Yy[j],.004 if i0<i<i1 and 0<j<ny else 0)) for j in range(ny+1)] for i in range(nx+1)]
bot={}
for i in range(i0,i1+1):
  for j in range(ny+1):
    bot[i,j]=top[i][j] if i in(i0,i1) or j in(0,ny) else bm.verts.new((X[i],Yy[j],-.004))
def F(vs,mi):
  f=bm.faces.new(vs);f.smooth=True;f.material_index=mi
  for l in f.loops:l[uv].uv=((l.vert.co.x+L/2)/L,(l.vert.co.y+B/2)/B)
for i in range(nx):
  for j in range(ny):F([top[i][j],top[i+1][j],top[i+1][j+1],top[i][j+1]],0)
for i in range(i0,i1):
  for j in range(ny):F([bot[i,j],bot[i,j+1],bot[i+1,j+1],bot[i+1,j]],1)
bm.to_mesh(me);o=bpy.data.objects.new('paket',me);S.collection.objects.link(o)
me.materials.append(bpy.data.materials.new('on'));me.materials.append(bpy.data.materials.new('arka'))
g=o.vertex_groups.new(name='bas');g.add([v.index for v in me.vertices if abs(v.co.x)<L/2-fl-.004],1,'REPLACE')
h=o.vertex_groups.new(name='sert')
for v in me.vertices:
  h.add([v.index],1. if abs(v.co.x)>L/2-fl-.01 else 0.,'REPLACE')
random.seed(3)
for v in me.vertices: v.co.z+=random.uniform(-.002,.002)
# kalinlik siniri
for z in(-.14,.14):
  bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,z+(.1 if z>0 else -.1)));c=bpy.context.object;c.scale=(3,3,.2);bpy.ops.object.transform_apply(scale=True);c.modifiers.new('c','COLLISION');c.collision.thickness_outer=.01;c.collision.cloth_friction=1
pg=o.vertex_groups.new(name='pin');pg.add([v.index for v in me.vertices if abs(v.co.x)>L/2-fl-.002],1,'REPLACE')
o.shape_key_add(name='b');k=o.shape_key_add(name='k')
for v in me.vertices:
  if abs(v.co.x)>L/2-fl-.002:
    sg=1 if v.co.x>0 else -1;k.data[v.index].co.x-=sg*.028;k.data[v.index].co.z+=sg*.006*math.sin(v.co.y*9+sg)+.010*math.cos(v.co.y*14)*sg
k.value=0;k.keyframe_insert('value',frame=1);k.value=1;k.keyframe_insert('value',frame=30)
m=o.modifiers.new('cl','CLOTH');s=m.settings;s.quality=5;s.mass=.12;s.air_damping=1.5;s.tension_stiffness=60;s.compression_stiffness=CO;s.shear_stiffness=25;s.bending_stiffness=.35
s.vertex_group_mass='pin';s.use_pressure=True;s.uniform_pressure_force=PR;s.vertex_group_pressure='bas';s.vertex_group_bending='sert';s.bending_stiffness_max=14;s.effector_weights.gravity=0
m.collision_settings.use_collision=True;m.collision_settings.distance_min=.006;m.collision_settings.collision_quality=2
m.point_cache.frame_end=90
import time;t=time.time()
for f in range(1,61):
  S.frame_set(f)
  if f<6 or f%10==0:print(f,round(time.time()-t,1),flush=True)
print('sim',time.time()-t)
d=bpy.context.evaluated_depsgraph_get();n=bpy.data.meshes.new_from_object(o.evaluated_get(d));
co=[v.co for v in n.vertices];print([ (min(c[k] for c in co),max(c[k] for c in co)) for k in range(3)])
q=bpy.data.objects.new('P',n);
for ob in list(bpy.data.objects):bpy.data.objects.remove(ob) if ob!=q else None
S.collection.objects.link(q);bpy.ops.wm.save_as_mainfile(filepath=AD)
