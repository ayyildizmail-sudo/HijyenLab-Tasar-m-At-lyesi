import os,bpy,math,sys,numpy as np
out,sx,sy,sp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; D=bpy.data
def lin(h): return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(1,3,5)]+[1]
def paket(ad,EN,KAL,aci,px,py,pz=0):
    z=np.load(f'uc/{ad}.npy'); H,W=z.shape; BO=EN*H/W; nx,ny=520,180     # birim: cm
    v=[];f=[];uv=[]
    for j in range(ny+1):
        for i in range(nx+1):
            a,b=i/nx,j/ny; v.append(((a-.5)*EN,(b-.5)*BO,.04+KAL*float(z[min(H-1,int((1-b)*(H-1))),min(W-1,int(a*(W-1)))]))); uv.append((a,b))
    for j in range(ny):
        for i in range(nx): k=j*(nx+1)+i; f.append((k,k+1,k+nx+2,k+nx+1))
    me=D.meshes.new('p'); me.from_pydata(v,[],f); U=me.uv_layers.new(); li=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',li); U.data.foreach_set('uv',np.float32(uv)[li].ravel()); me.polygons.foreach_set('use_smooth',[True]*len(f))
    P=D.objects.new('p',me); S.collection.objects.link(P); P.rotation_euler=(0,0,math.radians(aci)); P.location=(px,py,pz)
    m=D.materials.new('film'); m.use_nodes=True; T=m.node_tree; N=T.nodes; B=N['Principled BSDF']
    def img(p,cs):
        n=N.new('ShaderNodeTexImage'); n.image=D.images.load(bpy.path.abspath('//')+p if 0 else p); n.image.colorspace_settings.name=cs; n.interpolation='Cubic'; n.extension='EXTEND'; return n
    R=os.getcwd()+'/'
    c=img(R+f'uc/{ad}_renk.png','sRGB'); a=img(R+f'uc/{ad}_alfa.png','Non-Color'); k=img(R+f'uc/{ad}_kabart.png','Non-Color'); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=1.; bu.inputs['Distance'].default_value=.09
    T.links.new(c.outputs[0],B.inputs['Base Color']); T.links.new(a.outputs[0],B.inputs['Alpha']); T.links.new(k.outputs[0],bu.inputs['Height']); T.links.new(bu.outputs[0],B.inputs['Normal'])
    sp_=img(R+f'uc/{ad}_spek.png','Non-Color'); T.links.new(sp_.outputs[0],B.inputs['Specular IOR Level']); B.inputs['Roughness'].default_value=.47; B.inputs['Specular IOR Level'].default_value=.38; me.materials.append(m)
import json
for q in json.loads(os.environ['P']): paket(*q)
def mat(n,h,r):
    q=D.materials.new(n); q.use_nodes=True; b=q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=lin(h); b.inputs['Roughness'].default_value=r; b.inputs['Specular IOR Level'].default_value=.25; return q
g=D.meshes.new('z'); g.from_pydata([(-200,-200,0),(200,-200,0),(200,200,0),(-200,200,0)],[],[(0,1,2,3)]); g.materials.append(mat('kagit',os.environ.get('ZEMIN','#c98f6b'),.85)); S.collection.objects.link(D.objects.new('z',g))
q=g.materials[0].node_tree; no=q.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=9; no.inputs['Detail'].default_value=8; tc=q.nodes.new('ShaderNodeTexCoord'); q.links.new(tc.outputs['Object'],no.inputs['Vector']); bb=q.nodes.new('ShaderNodeBump'); bb.inputs['Strength'].default_value=.16; bb.inputs['Distance'].default_value=.03; q.links.new(no.outputs[0],bb.inputs['Height']); q.links.new(bb.outputs[0],q.nodes['Principled BSDF'].inputs['Normal'])
def isik(n,loc,hed,sx_,sy_,w,h):
    l=D.lights.new(n,'AREA'); l.shape='RECTANGLE'; l.size=sx_; l.size_y=sy_; l.energy=w; l.color=lin(h)[:3]; o=D.objects.new(n,l); o.location=loc; from mathutils import Vector; o.rotation_euler=(Vector(hed)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o)
isik('ana',(-30,13,25),(0,0,0),float(os.environ.get('AN','9')),float(os.environ.get('AN','9')),float(os.environ.get('G','26000')),'#fff3e4'); isik('kenar',(24,16,9),(0,0,1),3,24,5200,'#ffffff'); isik('dolgu',(10,-34,34),(0,0,0),40,30,5200,'#eef3ff')
w=D.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.85,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.12
from mathutils import Vector
ca=D.cameras.new('k'); ca.lens=float(os.environ.get('LENS','84')); ca.sensor_fit='VERTICAL'; ca.sensor_height=36; o=D.objects.new('k',ca); o.location=(0,-30,62); o.rotation_euler=(Vector((0,.2,.4))-o.location).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); S.camera=o
ca.dof.use_dof=True; ca.dof.focus_distance=(o.location-Vector((0,0,1.3))).length; ca.dof.aperture_fstop=float(os.environ.get('F','.09'))
S.render.engine='CYCLES'; C=S.cycles; C.samples=sp; C.use_denoising=True; C.device='CPU'; S.render.resolution_x=sx; S.render.resolution_y=sy; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=float(os.environ.get('E','0')); S.render.filepath=os.getcwd()+'/'+out; bpy.ops.render.render(write_still=True)
