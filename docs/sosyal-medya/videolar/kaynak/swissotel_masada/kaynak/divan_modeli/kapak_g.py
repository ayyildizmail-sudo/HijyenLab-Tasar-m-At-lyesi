import runpy,sys
sys.argv=['k'];m=runpy.run_path('kur_g.py',run_name='y')
import numpy as np
from PIL import Image,ImageFilter
x,w=m['ton'](m['ham'](3,66))
im=Image.fromarray((x*255+.5).astype('uint8')).resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,45,2))
x=np.asarray(im).astype(np.float32)/255
yy=m['yy'];e=m['ease'];x=x*(1-(.42*e((yy-150)/120)*e((790-yy)/200))[...,None])
B='InterDisplay-Bold'
T=m['kat'](m['yazi']([('Wet towels',B,92,104),('with your logo.',B,92,138),('Logonuza özel',B,92,104),('ıslak havlu.',B,92,90)],262,0,0))
x=m['bas'](x,T,1)
g=m['lg'];li=Image.new('L',(1080,1920),0);li.paste(g.getchannel('A'),((1080-g.width)//2,1490));x=m['bas'](x,m['kat'](li),1)
Image.fromarray((np.clip(x,0,1)*255+.5).astype('uint8')).save('son/kapak.jpg',quality=95,subsampling=0)
