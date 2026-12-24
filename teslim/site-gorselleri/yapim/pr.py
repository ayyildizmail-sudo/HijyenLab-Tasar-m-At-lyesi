import cv2,numpy as np
def per(e,yaw,pit,fov,W=2210,H=1473):
    f=W/2/np.tan(np.radians(fov/2)); x,y=np.meshgrid(np.arange(W)-W/2,np.arange(H)-H/2); z=np.full_like(x,f,float); p=np.radians(pit)
    y2=y*np.cos(p)-z*np.sin(p); z2=y*np.sin(p)+z*np.cos(p); lo=np.arctan2(x,z2)+np.radians(yaw); la=np.arctan2(-y2,np.hypot(x,z2)); h,w=e.shape[:2]
    return cv2.remap(e,(((lo/(2*np.pi)+.5)%1)*w).astype('f4'),((.5-la/np.pi)*h).astype('f4'),1,borderMode=cv2.BORDER_REPLICATE)
if __name__=='__main__':
    o=[]
    for n,ys in(('illovo_beach_balcony',(70,100,130,-120)),('glasshouse_interior',(-150,-60,20,80)),('relax_inn_seaview_suite',(-20,30,60,90))):
        e=cv2.imread(f'h_{n}.jpg'); print(e.shape)
        for y in ys:
            a=cv2.GaussianBlur(per(e,y,0,50,560,373),(0,0),5); cv2.putText(a,f'{n[:8]} {y}',(4,18),0,.6,(0,0,255),2); o.append(a)
    cv2.imwrite('s2.jpg',np.vstack([np.hstack(o[i:i+4]) for i in range(0,12,4)]))
    a=cv2.imread('../kaynak/picjumbo_kafede_el.jpg')[760:1440,0:760]
    for i in range(0,760,100): cv2.line(a,(i,0),(i,680),(0,255,0),1); cv2.putText(a,str(i),(i+2,12),0,.42,(0,0,255),1)
    for i in range(0,680,100): cv2.line(a,(0,i),(760,i),(0,255,0),1); cv2.putText(a,str(i+760),(2,i+12),0,.42,(0,0,255),1)
    cv2.imwrite('g.png',cv2.resize(a,None,fx=2,fy=2,interpolation=3))
