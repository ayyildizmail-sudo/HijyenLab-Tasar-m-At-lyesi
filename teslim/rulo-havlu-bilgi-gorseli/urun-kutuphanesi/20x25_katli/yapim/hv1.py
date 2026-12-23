import cv2,numpy as np
# (kose noktalari 1000 olcekte, hedef boy en x boy)
C={'6921':([(286,128),(590,118),(607,615),(310,635)],1000,1600),'6922':([(310,36),(526,37),(547,723),(333,735)],760,2300),'6923':([(258,24),(679,26),(688,721),(280,742)],1400,2300),'6924':([(175,54),(678,51),(696,706),(193,726)],1840,2300)}
o=[]
for k,(c,w,h) in C.items():
    im=cv2.imread(f'{k}.png'); m=60; q=np.float32(c)*2.016
    if k=='6921': h=int(w*np.linalg.norm(q[3]-q[0])/np.linalg.norm(q[1]-q[0]))
    else: h=int(w*np.linalg.norm(q[3]-q[0])/np.linalg.norm(q[1]-q[0]))
    M=cv2.getPerspectiveTransform(q,np.float32([(m,m),(m+w,m),(m+w,m+h),(m,m+h)])); r=cv2.warpPerspective(im,M,(w+2*m,h+2*m),flags=cv2.INTER_CUBIC); cv2.imwrite(f'h{k}.png',r); print(k,r.shape)
    g=cv2.createCLAHE(3,(8,8)).apply(cv2.cvtColor(r,6)); z=1200/r.shape[0]; g=cv2.cvtColor(cv2.resize(g,None,fx=z,fy=z,interpolation=3),8)
    for x in range(0,r.shape[1],100): cv2.line(g,(int(x*z),0),(int(x*z),10),(0,0,255),2); cv2.putText(g,str(x),(int(x*z)+3,12),0,.4,(0,0,255),1)
    for y in range(0,r.shape[0],100): cv2.line(g,(0,int(y*z)),(8,int(y*z)),(0,0,255),2); cv2.putText(g,str(y),(10,int(y*z)+4),0,.4,(0,0,255),1)
    o+=[g,np.zeros((1200,8,3),'u1')]
cv2.imwrite('c3.png',np.hstack(o))
