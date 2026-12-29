# urun.py "a:b:c" CIKTI/ SMP YUZDE   (sahne ani t=kare/24, 6.4 sn)
import sys; KL,CK,SM,YU=sys.argv[1:5]; sys.argv=['x','UR',CK,SM,YU]
q=open('/tmp/claude-0/s/063606834060/scratchpad/kn/kn.py').read(); exec(q[:q.index("if SH in('A','A0')")])
from bpy_extras.object_utils import world_to_camera_view as wc
s.render.use_persistent_data=True; s.cycles.transparent_max_bounces=16; s.cycles.max_bounces=4
def yum(t,a,b): u=min(1,max(0,(t-a)/(b-a))); return u*u*(3-2*u)
def ar(t,*P):
    if t<=P[0][0]: return P[0][1]
    for (a,x),(b,y) in zip(P,P[1:]):
        if t<=b: return x+(y-x)*yum(t,a,b)
    return P[-1][1]
zemin('clay_plaster',.62,'8c120b',3.,1.3,nk=.8,rmin=.35,rmax=.65)
PK=kon('nizam',0,.030,-.0066,-3)
# baskinin belirmesi: bos ve dolu renk karisimi
VM=[]
for m in PK.data.materials:
    N,L=m.node_tree.nodes,m.node_tree.links; B=N['Principled BSDF']
    if B.inputs['Base Color'].is_linked:
        a=B.inputs['Base Color'].links[0].from_socket; t2=N.new('ShaderNodeTexImage'); t2.image=bpy.data.images.load(UC+'nizambos_renk.png'); t2.extension='EXTEND'; mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(t2.outputs[0],mx.inputs[6]); L.new(a,mx.inputs[7]); L.new(mx.outputs[2],B.inputs['Base Color']); VM.append(mx)
rulo(.3,0,-.022,-90)
alan(-.26,.16,.34,.09,.09,2.5,(1,.89,.75),(0,-.05,0)); alan(.22,.12,.20,.12,.05,.55,(1,.50,.22),(.02,-.06,0)); alan(.05,-.42,.42,.35,.25,1.0,(1,.93,.86),(0,-.10,0))
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.90,.84,1); w.node_tree.nodes['Background'].inputs[1].default_value=.05
kl=bpy.data.lights.new('kz','POINT'); kl.color=(1,.34,.09); kl.shadow_soft_size=.03; kz=bpy.data.objects.new('kz',kl); s.collection.objects.link(kz); kz.visible_camera=False
s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGB'; c.dof.aperture_fstop=9
if CK.endswith('son'):
    kl.energy=.05; kz.location=(-.09,.05,.05)
    havlu(.3); HO.scale=(.01,)*3; HO.location=(.018,-.036,0); HO.rotation_euler=(0,0,math.radians(-82)); PK.matrix_world=Matrix.Translation((0,.036,.0002))@Matrix.Rotation(math.radians(-5),4,'Z')
    kamera(0,.0,0,.215,46,0,1.5,kay=.09); s.render.filepath=CK+'.png'; bpy.ops.render.render(write_still=True); sys.exit()
V={}
for f in [int(x) for x in KL.split(':')]:
    t=f/24
    kamera(0,ar(t,(0,.012),(1.5,.010),(3.6,-.098),(9,-.098)),.0,ar(t,(0,.205),(1.5,.215),(3.6,.372),(6.5,.350)),ar(t,(0,38),(1.5,42),(3.6,50),(6.5,52)),ar(t,(0,-7),(3.6,3),(6.5,6)),1.5,kay=ar(t,(0,.0),(1.5,.03),(3.6,.10),(9,.10)))
    for mx in VM: mx.inputs[0].default_value=yum(t,.75,1.15)
    ht=ar(t,(1.55,.30),(2.75,1.06),(3.75,1.90),(9,1.90)); ht=.35+(t-1.60)/1.10*.70 if 1.6<t<2.7 else (1.05+(t-2.7)/1.15*.85 if 2.7<=t<3.85 else (.3 if t<=1.6 else 1.9)); havlu(ht)
    g=yum(t,1.12,1.42); HO.scale=(.01*max(g,.001),)*3; HO.hide_render=t<1.12; HO.location=(0,-.028,.0)
    kz.location=(ar(t,(0,.10),(1.,.0),(1.4,.0),(3.,.05)),ar(t,(0,.02),(1.,.03),(1.35,-.05),(3.,-.1)),.075); kl.energy=ar(t,(0,.22),(.9,.30),(1.35,.26),(2.4,.0))
    bpy.context.view_layer.update(); V[f]=[list(wc(s,co,Vector(p))) for p in((0,.030,.006),(-.013,.030,.006),(.013,.030,.006),(-.05,-.030,.012),(.05,-.030,.012),(0,-.1,.01))]
    s.render.filepath=f'{CK}/{f:04d}.png'; bpy.ops.render.render(write_still=True)
import json; json.dump(V,open(f'{CK}/v_{KL.split(":")[0]}.json','w'))
