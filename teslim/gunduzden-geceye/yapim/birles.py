import os,sys,math
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,bpy
from zaman import *
d,cik=sys.argv[1],sys.argv[2]; KA=eval(sys.argv[3]); os.makedirs(cik,exist_ok=True)
def L(a):
    i=bpy.data.images.load(f'{os.getcwd()}/{d}/{a}.exr'); w,h=i.size; b=np.empty(w*h*4,'f4'); i.pixels.foreach_get(b); bpy.data.images.remove(i); return np.nan_to_num(b.reshape(h,w,4)[::-1,:,:3],nan=30,posinf=30,neginf=0).clip(0,30)
lin=lambda h:np.float32([((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(1,3,5)])
sa,ak,ge,ay,us=[L(x) for x in('gok_sabah','gok_aksam','gok_gece','ay','ust')]; M=[L(f'mum{j}') for j in range(len(ALEVLER))]
AL=[L(f'al{j}') for j in range(21)]; ah,aw=AL[0].shape[:2]; fy=np.minimum(np.minimum(np.arange(ah),np.arange(ah)[::-1])/40,1); fx=np.minimum(np.arange(aw)/40,1); FE=np.float32(np.outer(fy,fx))[...,None]
gsa,gak,gge=sa*np.float32([.72,.82,1])*.62,ak*np.float32([.62,.62,.9])*.42,ge*np.float32([.10,.18,.50])*.20
gece=ay*.30*lin('#7fa2ff')+us*lin('#ffc890'); mr=lin('#ff9c45'); H,W=sa.shape[:2]
S=bpy.context.scene; v=S.view_settings; v.view_transform='AgX'; v.look='AgX - Medium High Contrast'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'
I=bpy.data.images.new('k',W,H,alpha=False,float_buffer=True); I.colorspace_settings.name='Linear Rec.709'; px=np.ones((H,W,4),'f4')
def tit(t): return .55*math.sin(t*7.3)+.3*math.sin(t*12.1+1)+.15*math.sin(t*19.7+2)
for n in KA:
    t=n/30; k=ss(t,1.2,4.9); g=ss(t,5.0,7.0); f=gsa*(1-k)+gak*k; f=f*(1-g)+gge*g
    gs=(1-ss(t,5.2,6.75))
    if gs>0 and n<=GUN_SON: r=lin('#ffe9c8')*(1-k)+lin('#ffa04e')*k; r=r*(1-ss(t,5,6.6))+lin('#ff6a30')*ss(t,5,6.6); f=f+L(f'g{n:04d}')*r*(6.2*(1-k)+5.6*k)*gs
    f=f+gece*g
    m=ss(t,6.35,7.35)
    if m>0:
        x=(tit(t)+1)/2*(len(M)-1); i=min(int(x),len(M)-2); w=x-i; ml=M[i]*(1-w)+M[i+1]*w
        q=x*5; c=min(int(q),19); u=q-c; al=AL[c]*(1-u)+AL[c+1]*u; ml[200:200+ah,860:860+aw]=ml[200:200+ah,860:860+aw]*(1-FE)+al*FE
        f=f+ml*mr*m*(1+.05*tit(t*.9+3))
    ex=.15*k*(1-g)+.35*g; z=1+.035*t/SURE
    px[...,:3]=(f*2**ex)[::-1]
    if z>1: A=cv2.getRotationMatrix2D((W/2,H*.44),0,z); px[...,:3]=np.expm1(cv2.warpAffine(np.log1p(px[::-1,:,:3]*8),A,(W,H),flags=cv2.INTER_CUBIC,borderMode=1).clip(0))[::-1]/8
    I.pixels.foreach_set(px.ravel()); I.update(); I.save_render(f'{os.getcwd()}/{cik}/{n:04d}.png',scene=S)
