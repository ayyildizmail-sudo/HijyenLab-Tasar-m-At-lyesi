import sys, os, subprocess, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src=open('comp.py').read().split('# build timeline')[0]
exec(src)
from PIL import Image, ImageEnhance
N=200; T0,T1=96,188   # text window
def grade_v(p):
    im=Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS)
    a=np.asarray(im).astype(np.float32)/255
    a=(a*a*(3-2*a)*0.35+a*0.65)*255
    im=ImageEnhance.Color(Image.fromarray(a.astype(np.uint8))).enhance(1.12)
    a=np.asarray(im).astype(np.float32)
    lum=a.mean(2,keepdims=True)/255
    a=a+(1-lum)*np.array([-2,1,5])+lum*np.array([4,2,-3])   # subtle cool shadows / warm highlights
    a=a*VIG
    return np.clip(a+np.random.default_rng().normal(0,2.0,(H,W,1)),0,255)
endstart=N-XF; TOTF=endstart+END
out=sys.argv[1]
ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for f in range(TOTF):
    fr_=None
    if f<N:
        img=grade_v(f'frames_hilton/v1/{f+1:04d}.png')
        if f<10: img=img*(f+1)/10
        k=ease((f-T0)/16)*ease((T1-f)/10)
        if k>0: img=over(img,text_layer('En ince ayrıntısıyla.','Logonuz, 50 mikron OPP filme basılır.',k))
        img=over(img,logo_top(ease(f/14)*ease((N-6-f)/8)))
        fr_=img
    if f>=endstart:
        e=endcard(f-endstart); w=min(1,(f-endstart+1)/XF)
        fr_=e if fr_ is None else fr_*(1-w)+e*w
    ff.stdin.write(np.clip(fr_,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait()
open('timeline_vitrin.txt','w').write(repr(([0.0,3.6],endstart/FPS,TOTF/FPS)))
print('frames',TOTF,TOTF/FPS)
