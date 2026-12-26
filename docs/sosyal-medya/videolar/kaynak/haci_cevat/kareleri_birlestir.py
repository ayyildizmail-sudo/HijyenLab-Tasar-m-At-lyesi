import cv2,glob,sys,numpy as np
from collections import defaultdict
from multiprocessing import Pool
a,b=sys.argv[1:];g=defaultdict(list)
for p in sorted(glob.glob(a+'/*.jpg')):g[p.split('/')[1][:4]].append(p)
def f(k):
    l=g[k];im=cv2.imread(l[0]) if len(l)==1 else np.mean([cv2.imread(p).astype('f4') for p in l],0).round().astype('u1')
    cv2.imwrite(f'{b}/{k}.jpg',im,[1,95])
with Pool(4) as P:P.map(f,list(g))
