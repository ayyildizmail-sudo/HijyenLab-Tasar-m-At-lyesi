# kullanim: film.py plan bas son adim ornek yuzde klasor
import sys,os,math,time
pl,ba,so,ad_,orn_,yz=map(int,sys.argv[1:7]);kl=sys.argv[7]
sys.argv=['sahne.py','x.png',str(orn_),str(yz)]
src=open('sahne_f.py').read();exec(src[:src.index("if __name__=='__main__'")])
cy.adaptive_threshold=.06;cy.max_bounces=5;cy.diffuse_bounces=3;cy.glossy_bounces=3;cy.transparent_max_bounces=4;S.render.fps=24;S.render.use_persistent_data=True;S.render.use_motion_blur=(pl==1);S.render.motion_blur_shutter=.35
kut=[o for o in D.objects if o.data and o.type=='MESH' and any(m and m.name.startswith('tas') for m in o.data.materials)]
dest=min(kut,key=lambda o:abs(o.location.y-.84));tep=[o for o in kut if o is not dest][0];hav=D.objects['rulo'];arkah=D.objects['rulo_arka']
def yum(t):t=max(0,min(1,t));return t*t*t*(t*(6*t-15)+10)
def kam(f,loc,hed,fo,lens,fs):
  co.location=loc;co.rotation_euler=(Vector(hed)-Vector(loc)).to_track_quat('-Z','Y').to_euler();ca.lens=lens;ca.dof.focus_distance=(Vector(fo)-Vector(loc)).length;ca.dof.aperture_fstop=fs
  co.keyframe_insert('location',frame=f);co.keyframe_insert('rotation_euler',frame=f);ca.keyframe_insert('lens',frame=f);ca.dof.keyframe_insert('focus_distance',frame=f);ca.dof.keyframe_insert('aperture_fstop',frame=f)
def ara(a,b,t):return [x+(y-x)*t for x,y in zip(a,b)]
if pl==1:
  N=56
  for o in(dest,hav,arkah,st):o.hide_render=True
  # agir cekim dusus: 1 birim 10 cm, yercekimi 98; paket zipkin degil, oturur
  import numpy as np
  from mathutils import Matrix,Euler
  V=np.array([v.co for v in P.data.vertices]);UST=.063;AV=6.5;TE=27
  def aci(f):
    u=min(1,max(0,(f-TE)/8));ry=-9*(1-u*u) if f>TE else -9+1.5*math.sin(f*.05)
    rx=10*(1-u*u) if f>TE else 10
    if f>TE+8:g=f-TE-8;ry=2.2*math.exp(-g/7)*math.sin(g*.55);rx=1.0*math.exp(-g/7)*math.sin(g*.48)
    return Euler((math.radians(rx),math.radians(ry),math.radians(9-5*yum(f/(TE+14)))))
  def taban(e):return UST-(V@np.array(e.to_matrix()).T)[:,2].min()
  zt=taban(aci(TE));g=98/(24*AV)**2;v0=.010;h0=zt+v0*(TE-1)+.5*g*(TE-1)**2
  for f in range(-1,N+3):
    e=aci(f);z0=h0-v0*(f-1)-.5*g*max(0,f-1)**2
    P.rotation_euler=e;P.location=(.0+.04*yum(f/40),.03,max(z0,taban(e)));P.keyframe_insert('location',frame=f);P.keyframe_insert('rotation_euler',frame=f)
  print('yukseklik',h0)
  for f in range(1,N+1,3):
    t=f/N;kam(f,ara((.55,-3.75,3.75),(.35,-3.45,3.45),t),ara((0,.10,.42),(0,.04,.22),yum(t*1.5)),(0,.0,.22),82,1.1)
if pl==2:
  N=76;hav.hide_render=True;arkah.hide_render=True;st.hide_render=True
  W.node_tree.nodes['Background'].inputs[1].default_value=.11
  for o in D.objects:
    if o.type=='LIGHT' and o.data.type=='AREA':o.data.energy*=.38
  L=alan((-2.4,-1.1,1.9),(0,.4,.35),(.30,1.8),125,(1,.96,.90))
  for f in range(1,N+1,3):
    t=f/N;kam(f,ara((-1.35,-1.95,.92),(.15,-3.55,1.42),yum(t*1.05)),ara((-.34,.36,.35),(0,.36,.36),yum(t*1.05)),ara((-.3,.36,.38),(0,.36,.38),yum(t*1.05)),ara((80,),(75,),t)[0],1.3)
    u=yum((t-.12)/.76);L.location=(-2.5+5.0*u,-1.1,1.9);L.rotation_euler=(Vector((-.9+1.8*u,.4,.35))-L.location).to_track_quat('-Z','Y').to_euler();L.keyframe_insert('location',frame=f);L.keyframe_insert('rotation_euler',frame=f)
if pl==3:
  N=130;st.hide_render=True
  st.location=(0,-.20,1.0);st.scale=(1.35,1.75,1);st.rotation_euler=(math.radians(80),0,math.radians(4))
  al.node.inputs[1].default_value=1.0;e_=[n for n in D.materials['buhar'].node_tree.nodes if n.type=='EMISSION'][0];e_.inputs[1].default_value=.9
  ak=D.materials['buhar'].node_tree.nodes;ak['akis'].inputs['Scale'].default_value=(1.7,.75,1);ak['duman'].inputs['Roughness'].default_value=.35;ak['duman'].inputs['Distortion'].default_value=1.1;ak['duman'].inputs['Detail'].default_value=2
  ak=D.materials['buhar'].node_tree.nodes
  for f in(1,N):
    ak['akis'].inputs['Location'].default_value=(0,-f*.011,0);ak['akis'].inputs['Location'].keyframe_insert('default_value',frame=f);ak['duman'].inputs['W'].default_value=f*.010;ak['duman'].inputs['W'].keyframe_insert('default_value',frame=f)
  for ac in D.actions:
    for lay in ac.layers:
      for sp in lay.strips:
        for cb in sp.channelbags:
          for fc in cb.fcurves:
            if 'default_value' in fc.data_path:
              for k in fc.keyframe_points:k.interpolation='LINEAR'
  for f in range(1,N+1,3):
    t=yum((f-2)/62);d=0
    kam(f,ara((-.35,-2.75,1.18),(.75-d,-4.3,1.95),t),ara((-.16,-.25,.20),(0,.15,.45),t),ara((-.10,-.42,.18),(0,.02,.32),t),ara((88,),(88,),t)[0],ara((1.5,),(1.7,),t)[0])
os.makedirs(kl,exist_ok=True)
for f in range(ba,min(so,N)+1,ad_):
  y=f'{kl}/p{pl}_{f:03d}.png'
  if os.path.exists(y):continue
  S.frame_set(f);S.render.filepath=os.path.abspath(y)[:-4]+'_y.png';z=time.time();bpy.ops.render.render(write_still=True);os.replace(S.render.filepath,y);print('kare',pl,f,round(time.time()-z,1),flush=True)
