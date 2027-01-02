import cv2,json,subprocess,numpy as np
Y=json.load(open('an/yer.json'))
v=cv2.VideoCapture('www/v/havlu2.mp4');F=[]
while 1:
    o,f=v.read()
    if not o:break
    F.append(np.clip(f.astype('i2')+np.array([2,1,2]),0,255).astype('u1'))
for n,ad in(('tel','Telefonda'),('mas','Bilgisayarda')):
    b=cv2.imread(f'an/b_{n}.png');H,W=b.shape[:2];W-=W%2;H-=H%2;b=b[:H,:W].astype('f4');k=W/(390 if n=='tel' else 1366);x,y,w,h=[int(round(q*k)) for q in Y[n][:4]]
    t=np.linspace(0,1,w);m=(np.clip(t/.07,0,1)*np.clip((1-t)/.05,0,1))[None,:,None];alt=min(H,y+h)
    P=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset fast -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart an/{ad}.mp4'.split(),stdin=subprocess.PIPE)
    for f in F+[F[-1]]*45:
        i=b.copy();g=cv2.resize(f,(w,h),interpolation=cv2.INTER_AREA).astype('f4');i[y:alt,x:x+w]=i[y:alt,x:x+w]*(1-m)+g[:alt-y]*m;P.stdin.write(i.clip(0,255).astype('u1').tobytes())
    P.stdin.close();P.wait();print(ad,W,H)
    print('zemin farki',b[y+5,x-8],F[0][600,100])
