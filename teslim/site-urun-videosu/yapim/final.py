import bpy,numpy as np,math,sys
from mathutils import Vector
OUT,SMP,PCT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);D='/tmp/claude-0/s/063606834060/scratchpad/sitev/is/'
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
R=np.random.default_rng(4)
def nod(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;return m,N,L,N['Principled BSDF']
def im(N,f,cs='sRGB',rep=False):
    t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(D+f);t.image.colorspace_settings.name=cs;t.extension='REPEAT' if rep else 'EXTEND';t.interpolation='Cubic';return t
def izgara(n,X,Y,Z,m,kal=0):
    h,w=X.shape;v=np.stack([X,Y,Z],-1).reshape(-1,3);i=np.arange(h*w).reshape(h,w);f=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
    me=bpy.data.meshes.new(n);me.from_pydata(v.tolist(),[],f.tolist());uv=me.uv_layers.new();U=np.stack(np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h)),-1).reshape(-1,2)
    li=np.empty(len(me.loops),'i4');me.loops.foreach_get('vertex_index',li);uv.data.foreach_set('uv',U[li].ravel().astype('f4'));me.materials.append(m);o=bpy.data.objects.new(n,me);s.collection.objects.link(o)
    for p in me.polygons:p.use_smooth=True
    return o
import cv2
# --- kumas zemin
m,N,L,b=nod('zemin');tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(3.2,3.2,3.2);L.new(tc.outputs['Object'],mp.inputs[0])
t=im(N,'keten.jpg',rep=True);L.new(mp.outputs[0],t.inputs[0]);bw=N.new('ShaderNodeRGBToBW');L.new(t.outputs[0],bw.inputs[0]);cr=N.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.25;cr.color_ramp.elements[0].color=(.014,.015,.019,1);cr.color_ramp.elements[1].position=.85;cr.color_ramp.elements[1].color=(.115,.118,.135,1);L.new(bw.outputs[0],cr.inputs[0]);L.new(cr.outputs[0],b.inputs['Base Color'])
bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0009;bu.inputs['Strength'].default_value=.8;L.new(bw.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);b.inputs['Roughness'].default_value=.95;b.inputs['Sheen Weight'].default_value=.25;b.inputs['Specular IOR Level'].default_value=.2
g=np.linspace(-1.2,1.2,160);X,Y=np.meshgrid(g,g);izgara('z',X,Y,0*X,m)
# --- havlu: gercek fotograf + fotograftan kabartma
h=cv2.imread(D+'havlu_h.png',-1).astype('f4')/65535;h=(h[...,0] if h.ndim==3 else h)
W=.25*1300/1135;H=W*1480/1300;nx,ny=780,888
kb=cv2.resize(cv2.GaussianBlur(h,(0,0),3),(nx,ny),interpolation=cv2.INTER_AREA)[::-1]-.5;ge=cv2.resize(cv2.GaussianBlur(h,(0,0),14),(nx,ny))[::-1]-.5
def gur(sx,sy,seed):
    r=np.random.default_rng(seed).normal(size=(sy,sx)).astype('f4');return cv2.resize(r,(nx,ny),interpolation=cv2.INTER_CUBIC)
X,Y=np.meshgrid(np.linspace(-W/2,W/2,nx),np.linspace(-H/2,H/2,ny))
v=(Y/H+.5);kat=sum(np.exp(-((v-c)/.007)**2)*a for c,a in((1-522/1480,.0011),(1-995/1480,.0013)))
Z=.0022+kb*.0036+ge*.010+gur(5,6,3)*.00055+gur(12,9,8)*.00022+kat
ke=np.minimum.reduce([X+W/2-.010,W/2-.018-X,Y+H/2-.006,H/2-.006-Y]);Z=np.maximum(Z,.0009)+np.exp(-np.clip(ke,0,1)/.006)*.0008*(1+.9*gur(9,11,5))
m,N,L,b=nod('havlu');t=im(N,'havlu_renk.png');L.new(t.outputs[0],b.inputs['Base Color']);L.new(t.outputs[1],b.inputs['Alpha']);b.inputs['Roughness'].default_value=.88;b.inputs['Specular IOR Level'].default_value=.25
b.inputs['Subsurface Weight'].default_value=.18;b.inputs['Subsurface Scale'].default_value=.002
th=im(N,'havlu_h.png','Non-Color');bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.0012;bu.inputs['Strength'].default_value=1.0;L.new(th.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal'])
hv=izgara('havlu',X,Y,Z,m);hv.location=(.014,.055,.0);hv.rotation_euler=(0,0,math.radians(-3))
# --- paket: gercek cekimden
pw,ph=.170*1700/1640,.060*600/560;nx,ny=520,190;X,Y=np.meshgrid(np.linspace(-pw/2,pw/2,nx),np.linspace(-ph/2,ph/2,ny))
u=np.abs(X)/(.170/2);vv=np.abs(Y)/(.060/2);prof=np.clip((.90-u)/.16,0,1);prof=prof*prof*(3-2*prof);ku=np.sqrt(np.clip(1-np.clip(vv,0,1)**2.4,0,1))
Z=.0014+.0155*prof*ku+prof*ku*(gur(9,5,21)*.0007+gur(20,6,22)*.0003)+(1-prof)*(.0009*np.sin(X*2*math.pi/.0017)*(u>.90)*(u<.965)*.25+gur(3,7,9)*.0007+.0008)
al=cv2.resize(cv2.imread(D+'paket_renk.png',-1)[...,3],(nx,ny))[::-1]
m,N,L,b=nod('paket');t=im(N,'paket_renk.png');gm=N.new('ShaderNodeGamma');gm.inputs[1].default_value=1.35;hs=N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=1.12;L.new(t.outputs[0],gm.inputs[0]);L.new(gm.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],b.inputs['Base Color']);L.new(t.outputs[1],b.inputs['Alpha']);b.inputs['Roughness'].default_value=.38;b.inputs['Specular IOR Level'].default_value=.5
pk=izgara('paket',X,Y,Z,m);pk.location=(.014,-.158,.0004);pk.rotation_euler=(0,0,math.radians(4))
# --- isik: sol ust pencere
def alan(x,y,z,sx,sy,e,col):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size,l.size_y=sx,sy;l.energy=e;l.color=col;o=bpy.data.objects.new('a',l);s.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
alan(-.95,.75,.62,.45,.55,24,(1,.965,.90));alan(.7,-.5,1.3,1.2,1.2,6,(.92,.96,1))
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.95,.97,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.22
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.lens=70;c.sensor_width=36;c.sensor_fit='HORIZONTAL'
co.location=(0,-.16,1.02);co.rotation_euler=(Vector((0,-.006,0))-co.location).to_track_quat('-Z','Y').to_euler();c.lens=36*co.location.length/.415
s.render.engine='CYCLES';s.cycles.samples=SMP;s.cycles.use_denoising=True;s.render.threads_mode='FIXED';s.render.threads=4
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1440,1800,PCT
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.35
s.render.filepath=OUT;bpy.ops.render.render(write_still=True)
