import cv2,numpy as np,subprocess,sys
FPS=24; N=216; W,H=1080,1920; Y={k:cv2.imread(f'yz2/{k}.png',-1).astype('f4')/255 for k in('logo','aci','acisiz')}
Z=(('logo',.20,1.85),('aci',6.62,7.62),('acisiz',7.70,99))
ye=lambda u:1-(1-np.clip(u,0,1))**3
G={}
for k,y in Y.items():
    a=y[...,3]; G[k]=np.clip(cv2.GaussianBlur(a,(0,0),26)*1.5,0,.62)+np.clip(cv2.GaussianBlur(a,(0,0),7)*.5,0,.3); G[k]=np.minimum(G[k],.75)
def yaz(o,k,t,a,b):
    if not a<=t<b+.25: return o
    y=Y[k]; u=ye((t-a)/.45); s=1-ye((t-b)/.25); xs=np.where(y[...,3].max(0)>.1)[0]; x0,x1=xs.min(),xs.max(); X=np.arange(W); m=np.clip((x0-60+(x1-x0+180)*u-X)/60,0,1)[None]; dy=(1-u)*26
    M=np.array([[1,0,0],[0,1,dy]],'f4'); al=cv2.warpAffine(y[...,3],M,(W,H))*m*s; g=G[k]*m*s
    r=y[...,:3]; r=np.median(r[y[...,3]>.9],0); o=o*(1-g[...,None]); o=o*(1-al[...,None])+r*al[...,None]
    return o
if __name__=='__main__':
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','/dev/shm/kn_s.mp4'],stdin=subprocess.PIPE)
    for f in range(N):
        o=cv2.imread(f'/dev/shm/fk/{f:04d}.png').astype('f4')/255; t=f/FPS
        for z in Z: o=yaz(o,z[0],t,*z[1:])
        p.stdin.write((np.clip(o,0,1)*255+.5).astype('u1').tobytes())
    p.stdin.close(); p.wait()
