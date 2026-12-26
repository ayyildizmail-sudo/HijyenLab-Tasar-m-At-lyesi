import cv2,numpy as np,glob,os
from multiprocessing import Pool
def f(i):
    L=sorted(glob.glob(f'kf/{i:04d}_*.jpg'));a=[cv2.imread(q).astype('f4') for q in L];cv2.imwrite(f'ko/{i:04d}.jpg',np.mean(a,0).round().astype('u1'),[1,96]);return len(L)
os.makedirs('ko',exist_ok=True)
with Pool(4) as p:r=p.map(f,range(780),chunksize=8)
print(len(r),set(r))
