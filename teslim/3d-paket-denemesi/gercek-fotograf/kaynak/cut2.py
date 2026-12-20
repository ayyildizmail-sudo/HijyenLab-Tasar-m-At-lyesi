import cv2, numpy as np, sys
im = cv2.imread('roll_crop.png')
P = [(40,520),(100,468),(200,398),(300,332),(400,266),(500,198),(600,128),(660,88),(700,66),(745,50),(790,44),(812,62),(800,100),(770,150),(735,195),(700,235),(600,316),(500,390),(400,460),(300,532),(200,604),(150,642),(110,658),(70,650),(44,615),(36,565)]
def chaikin(p, n=3):
    for _ in range(n):
        q = []
        for i in range(len(p)):
            a, b = np.array(p[i], float), np.array(p[(i+1) % len(p)], float)
            q += [a*.75 + b*.25, a*.25 + b*.75]
        p = q
    return np.array(p, np.int32)
poly = chaikin(P)
m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [poly], 255)
m = cv2.GaussianBlur(m, (0,0), 1.6)
out = cv2.cvtColor(im, cv2.COLOR_BGR2BGRA); out[:,:,3] = m
cv2.imwrite('roll_cut.png', out)
prev = im.copy(); cv2.polylines(prev, [poly], True, (0,0,255), 2); cv2.imwrite('poly_prev.png', prev)
