import sys, os, subprocess, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src=open('comp.py').read().split('# build timeline')[0]
exec(src)
from PIL import Image, ImageEnhance
N=200; T0,T1=90,182   # text window shot 1
N2=175; S2=N-XF; T2,T3=S2+38,S2+N2-XF-8
def logo_deep(a, s=0.45):   # deepen logo blue toward Hilton navy (selective, whites untouched)
    r,g,b=a[...,0],a[...,1],a[...,2]
    ch=(b-np.maximum(r,g*0.9))/(b+8)
    m=np.clip((ch-0.10)/0.25,0,1)[...,None]
    tgt=np.stack([r*0.35,g*0.62,b*0.80],-1)
    return a+(tgt-a)*m*s*2.0
def lift(a,g):   # lift the shadowed roll front at the end of shot 1 (black background untouched)
    if g<=1.001: return a
    L=a.mean(2,keepdims=True); w=np.clip((L-22)/40,0,1); w=w*w*(3-2*w)
    return a+(a*g/(1+(g-1)*a/255)-a)*w
def grade_v(p,g=1.0):
    im=Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS)
    a=logo_deep(lift(np.asarray(im).astype(np.float32),g))/255
    a=(a*a*(3-2*a)*0.35+a*0.65)*255
    im=ImageEnhance.Color(Image.fromarray(a.astype(np.uint8))).enhance(1.12)
    a=np.asarray(im).astype(np.float32)
    lum=a.mean(2,keepdims=True)/255
    a=a+(1-lum)*np.array([-2,1,5])+lum*np.array([4,2,-3])   # subtle cool shadows / warm highlights
    a=a*VIG
    return np.clip(a+np.random.default_rng().normal(0,2.0,(H,W,1)),0,255)
endstart=S2+N2-XF; TOTF=endstart+END
out=sys.argv[1]
ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for f in range(TOTF):
    fr_=None
    if f<N:
        img=grade_v(f'frames_hilton/v1/{f+1:04d}.png',1+1.6*min(1,max(0,(f+1-158)/27)))
        if f<10: img=img*(f+1)/10
        k=ease((f-T0)/16)*ease((T1-f)/10)
        if k>0: img=over(img,text_layer('En ince ayrıntısıyla.','Logonuz, 50 mikron OPP filme basılır.',k))
        fr_=img
    if S2<=f<S2+N2:
        img=grade_v(f'frames_hilton/v2/{f-S2+1:04d}.png')
        k=ease((f-T2)/16)*ease((T3-f)/10)
        if k>0: img=over(img,text_layer('Tek tek, kendi paketinde.','Flambeau çiçeği kokusu · nonwoven çapraz doku',k))
        w=min(1,(f-S2+1)/XF)
        fr_=img if fr_ is None else fr_*(1-w)+img*w
    if fr_ is not None: fr_=over(fr_,logo_top(ease(f/14)*ease((endstart+XF-6-f)/8)))
    if f>=endstart:
        e=endcard(f-endstart); w=min(1,(f-endstart+1)/XF)
        fr_=e if fr_ is None else fr_*(1-w)+e*w
    ff.stdin.write(np.clip(fr_,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait()
open('timeline_vitrin.txt','w').write(repr(([0.0,3.6,S2/FPS],endstart/FPS,TOTF/FPS)))
print('frames',TOTF,TOTF/FPS)
