from PIL import Image, ImageOps
import sys
U='/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d/'
N={'37d7e562':'kutu_karisik','5e2c2f0a':'paket_muyessera','7b5057d5':'paket_yan_kalinlik','7ef3196e':'paket_set','9c9827a7':'paket_yan_kalinlik_2','9e19b1a8':'paket_set_yigin','a5ffbfe3':'paket_muyessera_egik','b43caa32':'paket_muyessera_ikili','b6475f5e':'paket_muyessera_ikili_2','bb715945':'paket_set_2','f9711606':'paket_set_yigin_2'}
for k,n in N.items(): ImageOps.exif_transpose(Image.open(U+k+'-image.jpg')).convert('RGB').save(f'{sys.argv[1]}/onceki_{n}.jpg',quality=93)
