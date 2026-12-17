#!/bin/bash
# Bir dilin son kapak videosu ve sabit kapağı: bash son_uret.sh <dil>
l=$1; rm -rf fs_$l
HL_DIL=$l HL_BOY=1680x860 python3 ucadim2_dongu.py nane2c fs_$l >/dev/null || exit 1
ffmpeg -loglevel error -y -framerate 25 -i fs_$l/%04d.jpg -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -profile:v high -movflags +faststart -an son/atolye-kapak-$l.mp4
python3 -c "from PIL import Image;Image.open('fs_$l/kapak.png').convert('RGB').save('son/atolye-onizleme-$l.webp',quality=86,method=6)"
rm -rf fs_$l; echo $l bitti
