exec(open('sahne5.py').read())
sys.path.insert(0,os.getcwd()); from zaman4 import *
im_=S.render.image_settings; im_.file_format='OPEN_EXR'; im_.color_depth='16'; im_.color_mode='RGB'; im_.exr_codec='ZIP'
def kapat():
    gun.data.energy=0; mum.data.energy=0; ust.data.energy=0; dol.data.energy=0; bg.inputs[1].default_value=0; al2.hide_render=True; gun.data.color=mum.data.color=ust.data.color=(1,1,1)
def yon(az,el,an):
    a,e=math.radians(az),math.radians(el); y=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))); gun.data.angle=math.radians(an); gun.rotation_euler=y.to_track_quat('Z','Y').to_euler()
    for ob,m_,kay in((pen,150,(5,2)),(dl,90,(2,5))): ob.rotation_euler=gun.rotation_euler; ob.location=Vector((0,3,0))+y*m_+gun.rotation_euler.to_matrix()@Vector((*kay,0))
def cek(ad,n):
    p=f'{os.getcwd()}/{cik}/{ad}.exr'
    if os.path.exists(p): return
    C.samples=n; S.render.filepath=p; bpy.ops.render.render(write_still=True)
os.makedirs(cik,exist_ok=True)
if IS=='sabit':
    for ad,(az,el,an) in dict(sabah=(155,28,1.4),aksam=(34,22,1.8),gece=(118,40,2.)).items(): kapat(); yon(az,el,an); bg.inputs[1].default_value=1; cek('gok_'+ad,sp*3)
    kapat(); yon(118,40,2.); gun.data.energy=1; cek('ay',sp*2)
    kapat(); ust.data.energy=1700; cek('ust',sp*2)
    m0=mum.location.copy(); z0=[v.co.copy() for v in al2.data.vertices]
    if len(sys.argv)>6:
        S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x=760/1080; S.render.border_max_x=1; S.render.border_min_y=1-420/1920; S.render.border_max_y=1.
        al=[tuple(p*(1-w/5)+q*w/5 for p,q in zip(ALEVLER[n],ALEVLER[n+1])) for n in range(4) for w in range(5)]+[ALEVLER[4]]; on='al'
    else: al=ALEVLER; on='mum'
    for j,(dx,dy,h) in enumerate(al):
        if on=='al' and j%4!=int(sys.argv[6]): continue
        kapat(); yon(118,40,2.); mum.data.energy=6500; al2.hide_render=False; mum.location=m0+Vector((dx*.5,dy*.5,(h-1)*1.2))
        for v,c_ in zip(al2.data.vertices,z0): k=(c_.z/2.5)**1.6; v.co=(c_.x+dx*k,c_.y+dy*k,c_.z*h)
        al2.data.update(); cek(f'{on}{j}',sp*(8 if on=='al' else 3))
else:
    a,b_=map(int,IS.split('/'))
    for n in list(range(0,GUN_SON+1))[a::b_] if len(sys.argv)<7 else eval(sys.argv[6]):
        kapat(); yon(*gunes(n/30)); gun.data.energy=1; cek(f'g{n:04d}',sp)
