exec(open('../aj/hc4.py').read().split('# şekerci kâğıdı')[0].replace("K='../d25/kat/'","K='../d25/kat/'"))
im=np.zeros((H,W,4),'u1');im[...,3]=(T[y:y+H,x:x+W,0]*255);im[...,:3]=(48,18,109);cv2.imwrite('logo_b.png',im);print(W,H)
