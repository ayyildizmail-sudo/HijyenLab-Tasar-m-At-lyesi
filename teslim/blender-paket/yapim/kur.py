import cv2,numpy as np,subprocess,os,sys
FPS,SON,N=24,220,276
ss=lambda t,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
Z=[('m1',-1,1.9),('m2',2.35,4.2),('m3',4.62,5.72),('m4',6.3,7.25),('m5',8.25,99),('m6',8.85,99)]
M={n:cv2.imread(n+'.png',-1).astype('f4')/255 for n,_,_ in Z}
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
rng=np.random.default_rng(3); G=[rng.normal(0,1.1,(1920,1080,1)).astype('f4') for _ in range(6)]   # hafif kumlanma: renk gecislerinde bant olmasin
for i in range(N):
    a=cv2.imread(f'film/{min(i,SON):04d}.png').astype('f4'); t=i/FPS
    if i>SON: k=1+.0067*(i-SON)/FPS; a=cv2.warpAffine(a,np.float32([[k,0,540*(1-k)],[0,k,960*(1-k)]]),(1080,1920),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    for n,g,c in Z:
        o=ss(t,g,g+.28)*(1-ss(t,c,c+.2)) 
        if o<=0: continue
        dy=(1-ss(t,g,g+.4))*34; m=M[n] if dy<.01 else cv2.warpAffine(M[n],np.float32([[1,0,0],[0,1,dy]]),(1080,1920)); al=m[...,3:]*o; a=a*(1-al)+m[...,:3]*255*al
    p.stdin.write((a+G[i%6]).clip(0,255).astype('u1').tobytes())
p.stdin.close(); p.wait()
