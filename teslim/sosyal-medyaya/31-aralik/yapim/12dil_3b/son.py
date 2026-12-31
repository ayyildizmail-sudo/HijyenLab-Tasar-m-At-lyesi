# son.py KARE_YOLU T CIKTI ; ya da: son.py film a b ad
import cv2,numpy as np,sys,math,os,subprocess
cv2.setNumThreads(1); sm=lambda x:float(np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)))
def zip_(x,c=1.7): x=float(np.clip(x,0,1)); return 1+(c+1)*(x-1)**3+c*(x-1)**2
T1,AD=2.5,1.18; BOM,KUR,DON,SON=19.44,22.98,24.75,25.93; VUR=[None]+[T1+AD*(i-1) for i in range(1,12)]
XM=os.environ.get('X4'); PY=1435 if XM else 1505; BD=45 if XM else 0   # X4=1: 1080x1350, y 205-1555
O={n:cv2.imread(f'/dev/shm/s12/yz/{n}.png',-1).astype('f4')/255 for n in ['a','m','s','c','n']+[f'l{i}' for i in range(12)]}
lg=cv2.imread('/dev/shm/d12/logo-w.png',-1).astype('f4')/255; lg=cv2.resize(lg,(330,int(lg.shape[0]*330/lg.shape[1])),interpolation=cv2.INTER_AREA); lg[...,:3]=1.; O['g']=lg
YY,XX=np.mgrid[:1920,:1080].astype('f4'); VG=(1-.30*np.clip(np.hypot((XX-540)/900,(YY-960)/1350)-.45,0,1)**1.4)[...,None]; G=np.random.default_rng(1).normal(0,.006,(1984,1144,1)).astype('f4')
def koy(o,n,cy,op,sc=1.,dy=0):
    if op<=.003: return
    P=O[n]; h,w=P.shape[:2]; cy+=dy
    M=np.float32([[sc,0,540-sc*w/2],[0,sc,cy-sc*h/2]]); y0=max(0,int(cy-sc*h/2)-2); y1=min(1920,int(cy+sc*h/2)+3); M[1,2]-=y0
    a=P[...,3:]; Q=cv2.warpAffine(np.dstack([P[...,:3]*a,a]),M,(1080,y1-y0),flags=cv2.INTER_LINEAR if sc!=1 or dy else cv2.INTER_NEAREST)*op; o[y0:y1]=o[y0:y1]*(1-Q[...,3:])+Q[...,:3]
def isle(g,t):
    g=cv2.resize(g.astype('f4')/255,(1080,1920),interpolation=cv2.INTER_LANCZOS4).clip(0,1); g=g+(g-cv2.GaussianBlur(g,(0,0),1.3))*.42; g=g.clip(0,1); l=g**2.2
    L=l.max(2); br=cv2.resize(l*np.clip((l.min(2)-.62)/.3,0,1)[...,None],(270,480),interpolation=cv2.INTER_AREA); gl=sum(cv2.GaussianBlur(br,(0,0),a)*w for a,w in((2.5,.35),(9,.35))); l=(l+cv2.resize(gl,(1080,1920))*np.float32([.45,.75,1.]))*VG
    m=l.mean(2,keepdims=True); l=(m+(l-m)*1.05).clip(0,None); o=np.where(l<.5,l,.5+.42*(1-np.exp(-(l-.5)/.42))).clip(0,1)**(1/2.2); o=o-.055*np.sin(2*math.pi*o)*.9   # hafif karsitlik
    koy(o,'a',330+BD,1-sm((t-.86)/.16))
    koy(o,'n',PY,1-sm((t-2.3)/.18))   # urun adi: ilk 2,4 sn
    for i in range(1,12):
        z=VUR[i]; b=z+AD if i<11 else 15.55; u=(t-z-.22)/.22; koy(o,f'l{i}',PY,sm(u*1.6)*(1-sm((t-b+.02)/.12)),.7+.3*zip_(u))
    u=(t-BOM-.12)/.35; koy(o,'m',325+BD,sm(u*1.8)*(1-sm((t-KUR+.3)/.2)),.6+.4*zip_(u)); u=(t-DON-.15)/.4; koy(o,'s',330+BD,sm(u),1.,24*(1-sm(u)))
    u=(t-SON-.05)/.4; koy(o,'g',650,sm(u),.8+.2*zip_(u)); koy(o,'c',752,sm(u-.3))
    r=np.random.default_rng(int(t*30+.5)); a,b=r.integers(0,64,2); o=o+G[a:a+1920,b:b+1080]
    return (o.clip(0,1)*255+.5).astype('u1')
sys.path.insert(0,'/dev/shm/s12'); from renk import boya
def oku(i): return boya(cv2.imread(f'/dev/shm/s12/k/{i:04d}.png'),cv2.imread(f'/dev/shm/s12/mk/{i:04d}.png',0),'bordo')
if __name__=='__main__':
    if sys.argv[1]!='film': cv2.imwrite(sys.argv[3],isle(cv2.imread(sys.argv[1]),float(sys.argv[2]))[(205 if XM else 0):(1555 if XM else 1920)],[1,95]); sys.exit()
    a,b,ad=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]   # ad: parca harfi; ig-AD.mp4 ve x-AD.mp4 birlikte
    ac=lambda n,b_:subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',b_,'-r','30','-i','-','-c:v','libx264','-preset','veryfast','-threads','1','-qp','8','-pix_fmt','yuv420p',f'{n}-{ad}.mp4'],stdin=subprocess.PIPE)
    f1,f2=ac('ig','1080x1920'),ac('x','1080x1350')
    for i in range(a,b):
        g=oku(i)
        if 30<=i<36: u=sm((i-29)/7); g=cv2.addWeighted(oku(29),1-u,g,u,0)
        PY,BD=1505,0; f1.stdin.write(isle(g,i/30).tobytes()); PY,BD=1435,45; f2.stdin.write(isle(g,i/30)[205:1555].tobytes())
    for f in(f1,f2): f.stdin.close(); f.wait()
