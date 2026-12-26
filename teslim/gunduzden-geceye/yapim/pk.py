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
