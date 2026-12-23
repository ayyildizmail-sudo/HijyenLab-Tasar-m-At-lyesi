from PIL import Image, ImageOps
import cv2, numpy as np, sys
U='/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d/'; A=sys.argv[1]
N={'7c4a312e':'6927_doku_yakin','d1190ed8':'6926_doku_yakin','6443a91f':'6925_doku_bulanik','86507d3d':'6924_havlu_tam_acik','50aa55cc':'6923_havlu_yari_katli','c02bdef8':'6922_havlu_uzun_katli','42335c09':'6919_paket_cemcem','1043eb6e':'6920_paket_inspera','dea47399':'6921_havlu_kapali_katli','d5f37ddc':'6918_paket_cemcem','6cef62e5':'6917_paket_fresko','4bacbb17':'6916_paket_fresko','bd31658c':'6913_paket_yirmibir_arka','703039a3':'6914_paket_meshur_aydin_corbacisi','1b554b0c':'6915_paket_aslanci_gurme','480e9ade':'6912_paket_yirmibir_on'}
for k,n in N.items():
    im=ImageOps.exif_transpose(Image.open(U+k+'-image.jpg')).convert('RGB')
    if im.width>im.height: im=im   # ekranda gorunen yon
    if 'paket' in n and im.width>im.height: im=im.transpose(Image.ROTATE_90)
    im.save(f'{A}/IMG_{n}.jpg',quality=93); im.save(f'k20/{n[:4]}.png'); print(n,im.size)
