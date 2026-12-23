from PIL import Image, ImageOps
import sys
U='/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d/'; A=sys.argv[1]
N={'654894a0':'6938_doku_yakin','6cd62365':'6937_doku_yakin_kose','9766e0a0':'6936_doku_yakin_kat_izli','814373ea':'6935_doku_bulanik','27751da6':'6934_mendil_tam_acik','5be70cae':'6933_mendil_tam_acik','7eef2fe0':'6931_mendil_katli','3c7f5c6f':'6932_mendil_uzun_katli','eb4597e9':'6929_paket_sariyer_borekcisi_egik','e50aaf7a':'6928_paket_sariyer_borekcisi'}
for k,n in N.items():
    im=ImageOps.exif_transpose(Image.open(U+k+'-image.jpg')).convert('RGB'); im.save(f'{A}/IMG_{n}.jpg',quality=93); im.save(f'k7/{n[:4]}.png'); print(n,im.size)
