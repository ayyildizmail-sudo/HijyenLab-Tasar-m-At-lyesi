import sys;sys.argv=['x','yok','0','0'];s=open('film2.py').read().split("if sys.argv[1]=='dene'")[0]
s=s.replace("DON-.15,215" if "DON-.15,215" in s else "KUR-.12,215","KUR-.12,292");exec(s)
kam=lambda t:(0,-12,.80)
o=kare(20.75);cv2.imwrite('kapak.png',o);cv2.imwrite('kapak_bak.png',np.hstack([cv2.resize(o,(540,960)),cv2.resize(cv2.copyMakeBorder(o[240:1680],0,0,0,0,cv2.BORDER_CONSTANT),(540,720))[:720].repeat(1,0) if False else np.vstack([cv2.resize(o[240:1680],(540,720)),np.zeros((240,540,3),'u1')])]))
