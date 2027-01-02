import cv2,numpy as np,glob
K=[cv2.imread(p) for ad in('paket','ac','rulo','doku','sil') for p in sorted(glob.glob(f'k/{ad}_*.png'))]
S=cv2.imread('son.png').astype('f4')
n=75
def son(i):
    u=i/(n-1);u=1-(1-u)**2;z=1.035-.03*u+.006;w,h=720/z*2,900/z*2
    M=np.float32([[z/2,0,360-720*z/2],[0,z/2,450-900*z/2]]);return cv2.warpAffine(cv2.GaussianBlur(S,(0,0),.55),M,(720,900),flags=cv2.INTER_AREA if 0 else cv2.INTER_LINEAR)
g=9;L=K[:-g];
for i in range(n):
    f=son(i)
    if i<g:
        a=(i+1)/(g+1);a=a*a*(3-2*a);f=K[len(K)-g+i].astype('f4')*(1-a)+f*a
    L.append(np.clip(f,0,255).astype('u1'))
import subprocess
p=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 720x900 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast ara.mkv'.split(),stdin=subprocess.PIPE)
for f in L:p.stdin.write(f.tobytes())
p.stdin.close();p.wait();print(len(L)/30)
cv2.imwrite('ilk.png',L[0])
