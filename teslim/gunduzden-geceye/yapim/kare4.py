exec(open('sahne4.py').read())
H={'sabah':(155,28,3.9,'#ffeed8',1.4,(.98,1,1.03),.28,0,0,.38),'aksam':(34,22,3.6,'#ffb478',1.8,(1.,.94,.88),.30,0,0,.25),'gece':(118,40,.05,'#9db4ff',2.,(.75,.78,.82),.11,6500,1700,.6)}
for h in sys.argv[6].split(','):
    az,el,gu,re,an,gr,gg,mu_,us_,ex=H[h]; a,e=math.radians(az),math.radians(el); y=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)))
    gun.data.energy=gu; gun.data.color=lin(re)[:3]; gun.data.angle=math.radians(an); gun.rotation_euler=y.to_track_quat('Z','Y').to_euler(); dol.data.energy=0
    for ob,m_,kay in((pen,150,(5,2)),(dl,90,(2,5))): ob.rotation_euler=gun.rotation_euler; ob.location=Vector((0,3,0))+y*m_+ob.rotation_euler.to_matrix()@Vector((*kay,0))
    ren.inputs[1].default_value=gr; bg.inputs[1].default_value=gg; mum.data.energy=mu_; mum.data.color=lin('#ffcf9f')[:3]; ust.data.energy=us_; ust.data.color=lin('#ffeacf')[:3]; al2.hide_render=not mu_
    S.view_settings.exposure=ex
    if len(sys.argv)>7: x0,x1,y0,y1=map(float,sys.argv[7].split(',')); S.render.use_border=S.render.use_crop_to_border=True; S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=x0,x1,1-y1,1-y0
    S.render.filepath=f'{os.getcwd()}/{cik}_{h}.png'; bpy.ops.render.render(write_still=True)
