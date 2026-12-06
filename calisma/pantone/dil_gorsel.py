import sys, numpy as np
from pathlib import Path
from PIL import Image
L=sys.argv[1]; S=Path('/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad')
W=S/'mock2'/('w2' if L=='tr' else f'w_{L}'); sys.path.insert(0,str(W)); import mockup as M; M.BOS=W
AQ=(0x85,0xCE,0xD1)
bos=M.zemin_boya(M.paket('BM12'),AQ,Path(sys.argv[2]).with_suffix('.zemin.png'))
logo=W/'b_rulo.png'; oran=M.oran_hesapla('BM12',logo,hedef_genislik_mm=float(sys.argv[3]) if len(sys.argv)>3 else 118)
bg=Image.open(bos).convert('RGBA'); A=np.array(bg).astype(float); lum=np.array(Image.open(M.paket('BM12')).convert('RGB')).astype(float).mean(2)/255
im=Image.open(logo).convert('RGBA'); im=im.crop(im.getbbox()); _x=np.array(im); _x[...,:3]=(22,56,196); im=Image.fromarray(_x); w=int(bg.width*oran); lg=im.resize((w,int(im.height*w/im.width)),Image.LANCZOS); Lg=np.array(lg).astype(float)
ox=(bg.width-w)//2; oy=(bg.height-lg.height)//2
reg=A[oy:oy+lg.height,ox:ox+w]; sh=np.clip(lum[oy:oy+lg.height,ox:ox+w]/M.REF_LUM,0.82,1.04)[...,None]; a=Lg[...,3:4]/255
reg[...,:3]=reg[...,:3]*(1-a)+np.clip(Lg[...,:3]*sh,0,255)*a; A[oy:oy+lg.height,ox:ox+w]=reg
E=np.array(Image.open(S/'pantone/pantone-2027-aqua-splash-islak-havlu-25x30.png').convert('RGBA')).astype(float)
pk=(A[...,3]>250)&(E[...,3]>250); bgm=pk&(np.abs(A[...,:3]-np.array(AQ)).sum(2)<120)&(np.abs(E[...,:3]-np.array(AQ)).sum(2)<160)
g=np.median(E[bgm][:,:3],0)/np.median(A[bgm][:,:3],0); print('kazanc',g)
A[...,:3]=A[...,:3]*np.where(A[...,3:4]>0,g,1)
Image.fromarray(np.clip(A,0,255).astype('uint8'),'RGBA').save(sys.argv[2])
