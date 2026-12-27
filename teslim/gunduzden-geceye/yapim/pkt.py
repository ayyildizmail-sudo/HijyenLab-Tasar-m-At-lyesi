s=open('h1.py').read(); i=s.index("R=lambda p:cv2"); exec(s[:i]); R=lambda p:cv2.imread(K+p,-1)
yap('bos2',R('paket_d_resort.png'),.30,1.0,lambda c,L:(c.max(2)-c.min(2)>.06)|(L<.62),2.0,True)
b=cv2.imread('uc/bos2_renk.png').astype('f4')/255; L=b.mean(2,keepdims=True); b=L*.9+b*.1; p=np.percentile(b,92); b=(b/p*.93).clip(0,1); cv2.imwrite('uc/bos2_renk.png',(b*255).astype('u1'))
t=open('l1.py').read().replace("'uc/bos_renk.png'","'uc/bos2_renk.png'").replace("uc/{ad}_renk","uc/{ad}2_renk").replace("uc/{ad}_spek","uc/{ad}2_spek"); exec(t)
import shutil
for e in('_alfa.png','_kabart.png','.npy'): shutil.copy('uc/bos2'+e,'uc/divan2'+e)
