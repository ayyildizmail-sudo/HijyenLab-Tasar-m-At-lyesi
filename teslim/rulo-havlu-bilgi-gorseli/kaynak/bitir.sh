cd "$(dirname "$0")"; python3 - <<'P'
from PIL import Image, ImageEnhance
import numpy as np
for t in ('kum','kobalt','buz'):
    a=np.asarray(Image.open(t+'.png').convert('RGB').resize((1080,1350),3)).astype('f4')/255
    a=a*.7+a*a*(3-2*a)*.3; g=a.mean(2,keepdims=True); a=g+(a-g)*(.86 if t=='kum' else 1); a+=np.random.default_rng(1).normal(0,.004,a.shape[:2])[...,None]
    Image.fromarray((a.clip(0,1)*255).astype('u1')).save(t+'_g.png')
P
python3 tasarim.py; for t in kum kobalt buz; do node shot.js $PWD/$t.html $PWD/son_$t.png 1080 1350 & done; wait
