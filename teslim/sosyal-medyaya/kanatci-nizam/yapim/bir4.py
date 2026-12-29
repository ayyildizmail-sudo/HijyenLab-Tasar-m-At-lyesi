import cv2,numpy as np,subprocess,sys
FPS=24; N=696; W,H=1080,1920; Y={k:cv2.imread(f'yz2/{k}.png',-1).astype('f4')/255 for k in('logo','aci','acisiz','elle','emanet','s1','s2')}
Z=(('logo',.20,1.85),('aci',6.62,8.10),('acisiz',8.70,10.25),('elle',14.05,16.10),('emanet',19.35,22.30),('s1',26.10,99),('s2',26.50,99))
ye=lambda u:1-(1-np.clip(u,0,1))**3
G={}
XX=len(sys.argv)>2; HX=1350 if XX else H
OF=((0,320),(6.2,290),(10.95,330),(13.6,190),(16.3,90),(17.15,250),(22.45,450),(24.75,90),(25.4,270))
def ofs(t):
    y=OF[0][1]
    for (a,_),(b,v) in zip(OF,OF[1:]):
        u=np.clip((t-b)/.7,0,1); y=y+(v-y)*u*u*(3-2*u)
    return int(round(y))
for k,y in Y.items():
    a=y[...,3]; G[k]=np.clip(cv2.GaussianBlur(a,(0,0),26)*1.5,0,.62)+np.clip(cv2.GaussianBlur(a,(0,0),7)*.5,0,.3); G[k]=np.minimum(G[k],.75)
def yaz(o,k,t,a,b):
    if not a<=t<b+.25: return o
    y=Y[k]; u=ye((t-a)/.45); s=1-ye((t-b)/.25); xs=np.where(y[...,3].max(0)>.1)[0]; x0,x1=xs.min(),xs.max(); X=np.arange(W); m=np.clip((x0-60+(x1-x0+180)*u-X)/60,0,1)[None]; dy=(1-u)*26+({'s1':50,'s2':-25}.get(k,0) if XX else 0)
    M=np.array([[1,0,0],[0,1,dy]],'f4'); al=cv2.warpAffine(y[...,3],M,(W,H))*m*s; g=cv2.warpAffine(G[k],M,(W,H))*m*s
    r=y[...,:3]; r=np.median(r[y[...,3]>.9],0); o=o*(1-g[...,None]); o=o*(1-al[...,None])+r*al[...,None]
    return o
if __name__=='__main__':
    A,B=map(int,sys.argv[1].split(':'))
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{HX}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',f'/dev/shm/kn_{"x" if XX else "t"}{A:03d}.mp4'],stdin=subprocess.PIPE)
    for f in range(A,B):
        o=cv2.imread(f'kare2/{f:04d}.png' if f<200 else f'/dev/shm/kare3/{f:04d}.png').astype('f4')/255; t=f/FPS
        for z in Z: o=yaz(o,z[0],t,*z[1:])
        if XX: q=ofs(t); o=o[q:q+1350]
        p.stdin.write((np.clip(o,0,1)*255+.5).astype('u1').tobytes())
    p.stdin.close(); p.wait()
